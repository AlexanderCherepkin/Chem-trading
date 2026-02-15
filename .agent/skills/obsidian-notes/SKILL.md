---
name: obsidian-notes
description: Tool for creating and managing Obsidian notes. Use this skill when the user wants to create a new markdown note, journal entry, or any type of obsidian-compatible record. PREREQUISITE: All new notes MUST be created in the "new" folder.
---

# Obsidian Notes

This skill provides specialized procedures for creating and organizing notes within an Obsidian vault structure.

## Core Mandate: The "new" Folder

> [!IMPORTANT]
> **STRICT PATH REQUIREMENT**
> All new documents created via this skill **MUST** be placed in the `/new/` directory relative to the vault root.
> 
> Example: `/new/Meeting-Notes-2024-05-20.md`

## Workflow: Creating a New Note

1. **Information Gathering**: Determine the title and content of the note.
2. **Standard Formatting**:
   - Every note should include standard Obsidian properties (YAML frontmatter).
   - Expected properties: `date`, `tags`, `author`.
3. **Path Construction**: Ensure the filename is constructed as `new/[Title].md`.
4. **Creation**: Write the file to the specified path.

## Template Pattern

When creating a note, use the following structure:

```markdown
---
date: {{date}}
tags:
  - note
  - inbox
author: Артемий
---

# {{Title}}

{{Content}}
```

## Resources

### scripts/create_note.py
A helper script to ensure the `new` folder exists and write the note content.
