---
name: context-save
description: Create or update a context-blob context interactively. Saves project-specific knowledge, templates, or architectural snapshots to a JSON file in the contexts/ directory.
user_invocable: true
---

# context-save

Save a new context or update an existing one in the `contexts/` directory.

## Instructions

1. **Locate the contexts directory.** Use Glob to find a `contexts/` directory in the project root. If it doesn't exist, create it with a `.gitkeep` file.

2. **Gather context details from the user.** If the user provided arguments after the command, parse them. Otherwise, ask for:
   - **name** (required): kebab-case identifier, e.g. `auth-patterns`. Must be 2-64 chars, lowercase alphanumeric and hyphens only.
   - **description** (required): Brief description of the context (max 256 chars).
   - **type** (required): One of `knowledge`, `template`, or `snapshot`.
     - `knowledge` — conventions, patterns, rules
     - `template` — reusable prompt templates
     - `snapshot` — point-in-time architectural documentation
   - **tags** (optional): Comma-separated keywords for searching.
   - **directory** (optional): Relative path pattern for auto-loading (e.g. `src/api`). Default `*` matches everywhere.
   - **content** (required): The actual context content. This can be multi-line instructions, code patterns, templates, etc.

3. **Check for existing context.** Use Glob to check if `contexts/{name}.json` already exists.
   - If it exists, read the existing file and ask the user if they want to **overwrite** or **cancel**.
   - If overwriting, preserve the original `createdAt` date.

4. **Build the context object:**
   ```json
   {
     "name": "<name>",
     "description": "<description>",
     "type": "<type>",
     "tags": ["<tag1>", "<tag2>"],
     "directory": "<directory or *>",
     "content": "<content>",
     "createdAt": "<today's date YYYY-MM-DD>",
     "updatedAt": "<today's date YYYY-MM-DD>"
   }
   ```

5. **Write the file** to `contexts/{name}.json` using the Write tool.

6. **Confirm to the user** with a summary:
   - Context name and type
   - File path written
   - Tags and directory scope
   - Whether it was created new or updated
