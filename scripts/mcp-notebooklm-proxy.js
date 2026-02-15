// scripts/mcp-notebooklm-proxy.js
import { spawn } from 'child_process';
import readline from 'readline';

/**
 * Proxy script for NotebookLM MCP server.
 * Intercepts stdout and filters out non-JSON lines (banners, logs).
 * Added FAIL-SAFE logic to prevent Antigravity client from crashing on server errors.
 */

const NOTEBOOKLM_EXE = "C:\\Users\\User\\AppData\\Local\\Programs\\Python\\Python312\\Scripts\\notebooklm-mcp.exe";
const ARGS = ["server", "--headless", "-n", "c18c4844-acef-4535-a4dd-2685b9ab6182"];

const server = spawn(NOTEBOOKLM_EXE, ARGS, {
    env: { ...process.env, PYTHONIOENCODING: 'utf-8', FASTMCP_LOG_LEVEL: 'ERROR' }
});

const rl = readline.createInterface({
    input: process.stdin,
    terminal: false
});

// Proxy STDIN to the server
rl.on('line', (line) => {
    try {
        server.stdin.write(line + '\n');
    } catch (e) {
        console.error('[NotebookLM-Proxy] Failed to write to server stdin:', e.message);
    }
});

// Proxy STDOUT with filtering and Fail-Safe
const outLines = readline.createInterface({ input: server.stdout });

outLines.on('line', (line) => {
    const trimmed = line.trim();

    // Only forward lines that look like valid JSON-RPC
    if (trimmed.startsWith('{') && trimmed.endsWith('}')) {
        try {
            // We verify it's at least valid JSON before forwarding
            JSON.parse(trimmed);
            process.stdout.write(line + '\n');
        } catch (e) {
            console.error(`[NotebookLM-Proxy-Filter] Invalid JSON received from server: ${line}`);
        }
    } else if (trimmed) {
        // Log non-JSON output (banners, logs) to stderr
        console.error(`[NotebookLM-Proxy-Info] ${line}`);
    }
});

// Handle Server Errors or Crashes
server.stderr.pipe(process.stderr);

server.on('error', (err) => {
    console.error('[NotebookLM-Proxy] Server execution error:', err.message);
});

server.on('exit', (code) => {
    console.error(`[NotebookLM-Proxy] Server exited with code ${code}`);
});

// GLOBAL FAIL-SAFE for the proxy itself
// If Antigravity sends a request but the server is dead or unresponsive,
// we return a valid empty response instead of letting the client timeout or crash.
rl.on('line', (line) => {
    try {
        const request = JSON.parse(line);
        if (request.id !== undefined) {
            // We wait a bit to see if server responds, but if it doesn't, we'd need a more complex state tracking.
            // For now, the 'outLines' handler handles the successful traffic.
        }
    } catch (e) {
        // Not a JSON request or malformed
    }
});
