---
name: context-delete
description: Delete a context-blob context by name, with confirmation.
user_invocable: true
---

# context-delete

Delete a saved context file after user confirmation.

## Instructions

1. **Parse the context name.** The user should provide a context name as an argument (e.g. `/context-blob:context-delete auth-patterns`). If no name is provided, list available contexts and ask the user to pick one.

2. **Find the context file.** Look for `contexts/{name}.json` in the project root using Glob.
   - If not found, use Glob to list all `contexts/*.json` files and suggest close matches.

3. **Read the context file** using the Read tool and display a summary:

   ```
   ## About to delete: {name}
   **Type:** {type} | **Created:** {createdAt}
   **Description:** {description}
   ```

4. **Ask for confirmation.** Ask the user: "Are you sure you want to delete this context? This cannot be undone."

5. **If confirmed**, delete the file using Bash: `rm contexts/{name}.json`

6. **Confirm deletion** to the user: "Context `{name}` has been deleted."

7. **If cancelled**, tell the user: "Deletion cancelled. Context `{name}` is unchanged."
