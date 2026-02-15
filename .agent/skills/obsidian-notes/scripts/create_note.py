import os
import sys
from datetime import datetime

def create_note(title, content, vault_root="."):
    """
    Creates a new Obsidian note in the 'new' folder.
    """
    # Ensure the 'new' directory exists
    target_dir = os.path.join(vault_root, "new")
    if not os.path.exists(target_dir):
        os.makedirs(target_dir)
        print(f"Created directory: {target_dir}")

    # Sanitize title for filename
    safe_title = "".join([c for c in title if c.isalnum() or c in (' ', '-', '_')]).strip()
    filename = f"{safe_title}.md"
    file_path = os.path.join(target_dir, filename)

    # Check if file already exists
    if os.path.exists(file_path):
        timestamp = datetime.now().strftime("%Y%m%d%H%M%S")
        filename = f"{safe_title}_{timestamp}.md"
        file_path = os.path.join(target_dir, filename)

    try:
        with open(file_path, "w", encoding="utf-8") as f:
            f.write(content)
        print(f"Successfully created note: {file_path}")
        return file_path
    except Exception as e:
        print(f"Error creating note: {e}")
        return None

if __name__ == "__main__":
    if len(sys.argv) < 3:
        print("Usage: python create_note.py <title> <content>")
        sys.exit(1)
    
    title = sys.argv[1]
    content = sys.argv[2]
    create_note(title, content)
