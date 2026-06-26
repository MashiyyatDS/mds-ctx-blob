---
name: context-list
description: List all saved context-blob contexts in a formatted table.
user_invocable: true
---

# context-list

Show all saved contexts in a readable table format.

## Instructions

1. **Find all context files.** Use Glob to find all `contexts/*.json` files in the project root.

2. **Handle empty state.** If no context files are found, tell the user:
   - "No contexts found. Use `/context-blob:context-save` to create your first context."
   - Then stop.

3. **Read each context file** using the Read tool. Parse the JSON from each file.

4. **Display as a table** with the following columns:

   | Name | Type | Tags | Directory | Updated |
   |------|------|------|-----------|---------|
   | auth-patterns | knowledge | auth, api | src/api | 2026-06-26 |
   | react-template | template | react, ui | * | 2026-06-25 |

5. **Show summary** below the table:
   - Total number of contexts
   - Breakdown by type (e.g. "3 knowledge, 1 template, 1 snapshot")

6. **Tip:** Remind the user they can use `/context-blob:context-load <name>` to load a specific context.
