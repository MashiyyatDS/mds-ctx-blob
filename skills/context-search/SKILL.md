---
name: context-search
description: Search context-blob contexts by keyword, tag, type, or directory pattern.
user_invocable: true
---

# context-search

Search saved contexts by keyword, tag, type, or directory.

## Instructions

1. **Parse the search query.** The user provides a search term (e.g. `/context-blob:context-search auth`). If no query is provided, ask what they'd like to search for.

2. **Find all context files.** Use Glob to find all `contexts/*.json` files in the project root.

3. **Handle empty state.** If no context files exist, tell the user:
   - "No contexts found. Use `/context-blob:context-save` to create your first context."
   - Then stop.

4. **Read and search each context file.** For each context JSON file, check if the search query matches any of:
   - `name` (substring match, case-insensitive)
   - `description` (substring match, case-insensitive)
   - `tags` array (exact match on any tag, case-insensitive)
   - `type` (exact match, case-insensitive)
   - `directory` (substring match, case-insensitive)
   - `content` (substring match, case-insensitive)

5. **Display results** as a table of matching contexts:

   | Name | Type | Tags | Match Found In |
   |------|------|------|----------------|
   | auth-patterns | knowledge | auth, api | name, tags |

6. **Show result count:** "Found {n} context(s) matching '{query}'."

7. **If no results**, suggest:
   - "No contexts match '{query}'. Try a different search term or use `/context-blob:context-list` to see all contexts."
