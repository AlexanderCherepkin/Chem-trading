import json
import time
from pathlib import Path

def get_cache_path() -> Path:
    cache_dir = Path.home() / ".notebooklm-mcp"
    cache_dir.mkdir(exist_ok=True)
    return cache_dir / "auth.json"

def main():
    print("=== Manual Authentication for NotebookLM MCP ===")
    print("Automated authentication failed (ChromeDriver issue). Please follow these steps:")
    print("1. Open Chrome and go to https://notebooklm.google.com/")
    print("2. Log in if necessary.")
    print("3. Open Developer Tools (F12 or Ctrl+Shift+I).")
    print("4. Go to the 'Network' tab.")
    print("5. Refresh the page.")
    print("6. Click on the first request to 'notebooklm.google.com' (usually the top one).")
    print("7. Scroll down to 'Request Headers' section.")
    print("8. Find the 'Cookie' header.")
    print("9. Right-click on the value of the Cookie header and select 'Copy value'.")
    print("\nPaste the cookie string below and press Enter:")
    
    cookie_str = input("Cookie string: ").strip()
    
    cookies = {}
    if cookie_str:
        # Parse cookie string: name=value; name2=value2
        parts = cookie_str.split(';')
        for part in parts:
            if '=' in part:
                name, value = part.strip().split('=', 1)
                cookies[name] = value
    else:
        print("\nNo cookie string provided. You can enter key cookies manually.")
        REQUIRED = ["SID", "HSID", "SSID", "APISID", "SAPISID"]
        for name in REQUIRED:
            val = input(f"{name}: ").strip()
            if val:
                cookies[name] = val
    
    if not cookies:
        print("No cookies provided. Exiting.")
        return

    # Basic validation
    missing = [c for c in ["SID", "HSID"] if c not in cookies]
    if missing:
        print(f"Warning: Missing critical cookies: {missing}. Auth might fail.")
    
    tokens = {
        "cookies": cookies,
        "csrf_token": "",
        "session_id": "",
        "extracted_at": time.time()
    }
    
    cache_path = get_cache_path()
    with open(cache_path, "w") as f:
        json.dump(tokens, f, indent=2)
        
    print(f"\nSUCCESS! Tokens saved to {cache_path}")
    print("You can now restart the AI assistant and use NotebookLM tools.")

if __name__ == "__main__":
    main()
