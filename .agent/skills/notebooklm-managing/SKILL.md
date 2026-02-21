---
name: notebooklm-managing
description: Manages Google NotebookLM notebooks, sources, research, and content generation via the notebooklm MCP server. Use when the user mentions NotebookLM, notebooks, research notebooks, audio overviews, deep research, study guides, flashcards, quizzes, mind maps, infographics, slide decks, or any NotebookLM-related task. Triggers on keywords like "notebook", "NotebookLM", "deep research", "audio overview", "source", "flashcards", "quiz", "mind map", "infographic", "slide deck", "report", "briefing doc".
---

# NotebookLM MCP Skill

Orchestrate Google NotebookLM via the `notebooklm` MCP server. All tools are MCP calls prefixed with `mcp_notebooklm_`.

## Safety Rules

> [!CAUTION]
> **Destructive operations** require `confirm=True` and explicit user approval:
> `notebook_delete`, `source_delete`, `studio_delete`, `source_sync_drive`

> [!IMPORTANT]
> - Always call `refresh_auth` first if auth errors occur.
> - `notebook_query` is for **existing** sources only. For finding **new** sources, use `research_start`.
> - All `*_create` studio tools require `confirm=True`.

## Tool Groups

### 1. Authentication
| Tool | Purpose |
|------|---------|
| `refresh_auth` | Reload auth tokens. Call on auth errors or after `notebooklm-mcp-auth` CLI. |
| `save_auth_tokens` | Fallback: save cookies manually if CLI auth fails. |

### 2. Notebook CRUD
| Tool | Purpose | Key Args |
|------|---------|----------|
| `notebook_list` | List all notebooks | `max_results` (default: 100) |
| `notebook_create` | Create notebook | `title` (optional) |
| `notebook_get` | Get details + sources | `notebook_id` |
| `notebook_describe` | AI summary + topics | `notebook_id` |
| `notebook_rename` | Rename | `notebook_id`, `new_title` |
| `notebook_delete` | **IRREVERSIBLE** delete | `notebook_id`, `confirm=True` |
| `chat_configure` | Set chat goal/length | `notebook_id`, `goal`, `response_length` |

### 3. Source Management
| Tool | Purpose | Key Args |
|------|---------|----------|
| `notebook_add_url` | Add web/YouTube source | `notebook_id`, `url` |
| `notebook_add_text` | Add pasted text | `notebook_id`, `text`, `title` |
| `notebook_add_drive` | Add Google Drive doc | `notebook_id`, `document_id`, `title`, `doc_type` |
| `source_describe` | AI summary of source | `source_id` |
| `source_get_content` | Raw text (fast, no AI) | `source_id` |
| `source_list_drive` | List sources + freshness | `notebook_id` |
| `source_sync_drive` | Sync stale Drive sources | `source_ids`, `confirm=True` |
| `source_delete` | **IRREVERSIBLE** delete | `source_id`, `confirm=True` |

### 4. Querying
| Tool | Purpose | Key Args |
|------|---------|----------|
| `notebook_query` | Ask AI about existing sources | `notebook_id`, `query`, `source_ids`, `conversation_id` |

> [!TIP]
> Use `conversation_id` from a previous query response for follow-up questions.

### 5. Research Pipeline
Three-step workflow: **start → poll → import**.

```
research_start(query, source="web|drive", mode="fast|deep", notebook_id)
    ↓
research_status(notebook_id, task_id, max_wait=300)
    ↓  (wait until status="completed")
research_import(notebook_id, task_id, source_indices)
```

| Mode | Time | Sources | Notes |
|------|------|---------|-------|
| `fast` | ~30s | ~10 | Web or Drive |
| `deep` | ~5min | ~40 | Web only |

### 6. Studio Content Generation
All require `confirm=True`. Check status with `studio_status`.

| Tool | Formats / Options |
|------|-------------------|
| `audio_overview_create` | format: `deep_dive\|brief\|critique\|debate`, length: `short\|default\|long` |
| `video_overview_create` | format: `explainer\|brief`, visual_style: `classic\|whiteboard\|kawaii\|anime\|watercolor\|retro_print\|heritage\|paper_craft` |
| `infographic_create` | orientation: `landscape\|portrait\|square`, detail_level: `concise\|standard\|detailed` |
| `slide_deck_create` | format: `detailed_deck\|presenter_slides`, length: `short\|default` |
| `report_create` | report_format: `Briefing Doc\|Study Guide\|Blog Post\|Create Your Own` |
| `flashcards_create` | difficulty: `easy\|medium\|hard` |
| `quiz_create` | `question_count` (default: 2), difficulty |
| `data_table_create` | `description` (required), language |
| `mind_map_create` | `title` (optional) |
| `studio_status` | Check generation progress, get URLs |
| `studio_delete` | **IRREVERSIBLE** delete artifact |

Common optional args: `source_ids`, `language` (BCP-47: en, es, fr, de, ja, ru), `focus_prompt`.

## Common Workflows

### Create notebook and populate with sources
```
1. notebook_create(title="My Research")
2. notebook_add_url(notebook_id, url="https://...")
3. notebook_add_text(notebook_id, text="...", title="Notes")
4. notebook_query(notebook_id, query="Summarize key findings")
```

### Deep research on a topic
```
1. research_start(query="quantum computing 2025", source="web", mode="deep")
2. research_status(notebook_id, max_wait=300)  # poll until completed
3. research_import(notebook_id, task_id, source_indices=[0,1,2,5])
4. notebook_query(notebook_id, query="What are the breakthroughs?")
```

### Generate study materials
```
1. notebook_get(notebook_id)  # verify sources exist
2. flashcards_create(notebook_id, difficulty="medium", confirm=True)
3. quiz_create(notebook_id, question_count=10, difficulty="hard", confirm=True)
4. studio_status(notebook_id)  # check when ready
```

### Sync and refresh Drive sources
```
1. source_list_drive(notebook_id)  # identify stale sources
2. source_sync_drive(source_ids=[...], confirm=True)
```

## Error Handling

- **Auth errors** → call `refresh_auth`. If that fails → run `notebooklm-mcp-auth` in terminal → call `refresh_auth` again. Last resort: `save_auth_tokens` with cookies from DevTools.
- **Timeout on query** → increase `timeout` parameter (default: 120s).
- **Research not completing** → use `research_status` with `max_wait=0` for single poll to check current state.

## References

- [Tool API Details](references/api-reference.md) — full parameter specs for all 32 tools.
