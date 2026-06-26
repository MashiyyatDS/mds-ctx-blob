# context-blob

Lightweight context management plugin for [Claude Code](https://claude.ai/code). Store and reuse project-specific knowledge, prompt templates, and architectural snapshots across sessions.

## Install

```bash
npm install context-blob
```

This will:
- Create a `contexts/` directory for your context files
- Register the plugin with Claude Code
- Make slash commands available

## Commands

| Command | Description |
|---------|-------------|
| `/context-blob:context-save` | Create or update a context |
| `/context-blob:context-load <name>` | Load a context into the current session |
| `/context-blob:context-list` | List all saved contexts |
| `/context-blob:context-delete <name>` | Delete a context |
| `/context-blob:context-search <query>` | Search contexts by keyword, tag, type, or directory |

## Context Types

- **knowledge** - Conventions, patterns, rules (e.g., "Always use JWT for auth")
- **template** - Reusable prompt templates (e.g., "Create a REST endpoint for...")
- **snapshot** - Point-in-time architectural documentation

## Auto-Loading

Contexts with a `directory` field are automatically loaded when you're working in a matching directory. Set `directory` to `"*"` to load everywhere, or use a relative path like `"src/api"` to scope it.

## Context File Format

Contexts are stored as JSON in `contexts/`:

```json
{
  "name": "auth-patterns",
  "description": "Authentication conventions for this project",
  "type": "knowledge",
  "tags": ["auth", "api", "jwt"],
  "directory": "src/api",
  "content": "Always use JWT tokens with RS256 signing...",
  "createdAt": "2026-06-26",
  "updatedAt": "2026-06-26"
}
```

## Uninstall

```bash
npm uninstall context-blob
```

The plugin registration is removed, but your `contexts/` directory is preserved.

## License

MIT
