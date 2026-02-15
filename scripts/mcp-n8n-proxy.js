// scripts/mcp-n8n-proxy.js
import readline from 'readline';
import { spawn } from 'child_process';
import net from 'net';

const WEBHOOK_URLS = [
    'http://127.0.0.1:5678/webhook/94dfeb1f-d5fe-481b-9f0c-2f7a3a1367bc',
    'http://127.0.0.1:5678/webhook-test/94dfeb1f-d5fe-481b-9f0c-2f7a3a1367bc'
];
const AUTH_HEADER = '';

const rl = readline.createInterface({
    input: process.stdin,
    terminal: false
});

/**
 * Check if n8n is running on port 5678, if not - try to start it.
 */
function ensureN8nRunning() {
    const client = new net.Socket();
    client.setTimeout(1000);

    client.on('error', () => {
        console.error('[Proxy] n8n not detected on 5678. Attempting to start n8n automatically...');
        // Use 'start' to run in a separate window on Windows, or just spawn it
        // 'shell: true' allows finding the n8n command in PATH
        const n8n = spawn('npx', ['-y', 'n8n', 'start'], {
            detached: true,
            stdio: 'ignore',
            shell: true
        });
        n8n.unref(); // Allow the proxy to continue independently
        client.destroy();
    });

    client.connect(5678, '127.0.0.1', () => {
        // console.error('[Proxy] n8n is already running.');
        client.destroy();
    });
}

// Check on startup
ensureN8nRunning();

/**
 * Sanitize tool names to match MCP regex: ^[a-zA-Z0-9_-]+$
 */
function sanitizeName(name) {
    if (!name) return 'unnamed_tool';
    return name.replace(/[^a-zA-Z0-9_-]/g, '_');
}

rl.on('line', async (line) => {
    if (!line.trim()) return;

    let request;
    try {
        request = JSON.parse(line);
    } catch (e) {
        console.error('[Proxy] Failed to parse input as JSON:', line);
        return;
    }

    // JSON-RPC 2.0 requires an ID for requests. Notifications don't have one.
    const isNotification = request.id === undefined || request.id === null;

    try {
        // Handle Initialize
        if (request.method === 'initialize') {
            process.stdout.write(JSON.stringify({
                jsonrpc: "2.0",
                id: request.id,
                result: {
                    protocolVersion: "2024-11-05",
                    capabilities: { tools: {}, resources: {}, prompts: {} },
                    serverInfo: { name: "n8n-mcp-proxy", version: "1.1.0" }
                }
            }) + '\n');
            return;
        }

        // Ignore notifications
        if (isNotification) return;

        // Proxy to n8n
        let n8nResponse = null;
        let lastError = null;

        for (const url of WEBHOOK_URLS) {
            try {
                const controller = new AbortController();
                const timeoutId = setTimeout(() => controller.abort(), 3000);

                const response = await fetch(url, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', 'Authorization': AUTH_HEADER },
                    body: JSON.stringify(request),
                    signal: controller.signal
                });
                clearTimeout(timeoutId);

                if (response.ok || response.status !== 404) {
                    n8nResponse = await response.text();
                    break;
                }
            } catch (e) {
                lastError = e.message;
            }
        }

        let finalResult = null;

        if (n8nResponse) {
            try {
                const json = JSON.parse(n8nResponse);
                // Extract common wrapper formats
                let payload = json.result !== undefined ? json.result : json;

                if (request.method === 'tools/list') {
                    let tools = Array.isArray(payload.tools) ? payload.tools : (Array.isArray(payload) ? payload : []);
                    finalResult = {
                        tools: tools.map(t => ({
                            name: sanitizeName(t.name),
                            description: t.description || 'No description provided',
                            inputSchema: (t.inputSchema && typeof t.inputSchema === 'object') ? t.inputSchema : { type: "object", properties: {} }
                        })).filter(t => t.name)
                    };
                } else if (request.method === 'resources/list') {
                    let resources = Array.isArray(payload.resources) ? payload.resources : (Array.isArray(payload) ? payload : []);
                    finalResult = { resources };
                } else if (request.method === 'prompts/list') {
                    let prompts = Array.isArray(payload.prompts) ? payload.prompts : (Array.isArray(payload) ? payload : []);
                    finalResult = { prompts };
                } else {
                    finalResult = payload;
                }
            } catch (e) {
                console.error('[Proxy] n8n response parse error:', e.message);
            }
        }

        // FAIL-SAFE: If no result was generated (n8n down or invalid), return valid empty structure
        if (!finalResult) {
            if (request.method === 'tools/list') finalResult = { tools: [] };
            else if (request.method === 'resources/list') finalResult = { resources: [] };
            else if (request.method === 'prompts/list') finalResult = { prompts: [] };
            else finalResult = { content: [{ type: "text", text: "n8n is currently unreachable." }] };
        }

        process.stdout.write(JSON.stringify({
            jsonrpc: "2.0",
            id: request.id,
            result: finalResult
        }) + '\n');

    } catch (e) {
        console.error('[Proxy] Critical error:', e.message);
        if (!isNotification) {
            // Last resort: return empty but valid response to keep client happy
            let emptyResult = {};
            if (request.method === 'tools/list') emptyResult = { tools: [] };
            process.stdout.write(JSON.stringify({
                jsonrpc: "2.0",
                id: request.id,
                result: emptyResult
            }) + '\n');
        }
    }
});
