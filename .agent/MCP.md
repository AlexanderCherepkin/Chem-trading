# MCP Configuration Manifest

This file contains the persistent settings for MCP servers used in this project. 
Antigravity should use these settings to ensure stable connections upon restart.

## 1. NotebookLM MCP
- **Server Name**: `notebooklm`
- **Config File**: `notebooklm-config.json`
- **Proxy Script**: `scripts/mcp-notebooklm-proxy.js`
- **Fixed Settings**:
    - `chrome_version`: 144
    - `headless`: true
- **Startup Command**: `node scripts/mcp-notebooklm-proxy.js`

## 2. n8n MCP
- **Server Name**: `n8n-mcp`
- **Proxy Script**: `scripts/mcp-n8n-proxy.js`
- **Webhook Connection**: `http://127.0.0.1:5678/webhook/94dfeb1f-d5fe-481b-9f0c-2f7a3a1367bc`
- **Auto-start**: The proxy script automatically attempts to start n8n via `npx -y n8n start` if port 5678 is closed.

## 3. Supabase MCP
- **Server Name**: `supabase`
- **Verification Script**: `scripts/check-supabase.js`
- **Connection Logic**: Uses environment variables from `.env`.
- **Status**: Currently connected via agent-level configuration. 

> [!IMPORTANT]
> **Persistence**: If the Chrome version on this machine is updated to 145+, the `chrome_version` in `notebooklm-config.json` must be updated or set to `null` to allow auto-detection to take over again.
