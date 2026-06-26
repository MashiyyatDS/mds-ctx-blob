---
name: context-load
description: Load a context-blob context by name and display its content for use in the current session.
user_invocable: true
---

# context-load

Load a saved context by name and apply it to the current session.

## Instructions

1. **Parse the context name.** The user should provide a context name as an argument (e.g. `/context-blob:context-load auth-patterns`). If no name is provided, list available contexts and ask the user to pick one.

2. **Find the context file.** Look for `contexts/{name}.json` in the project root using Glob.
   - If not found, use Glob to list all `contexts/*.json` files and suggest close matches.

3. **Read and parse the context file** using the Read tool.

4. **Validate the JSON structure.** Ensure it has the required fields: `name`, `description`, `type`, `content`, `createdAt`, `updatedAt`.

5. **Display the context** to the user in a clear format:

   ```
   ## Context: {name}
   **Type:** {type} | **Updated:** {updatedAt}
   **Tags:** {tags joined by ", "}
   **Scope:** {directory}
   **Description:** {description}

   ---

   {content}
   ```

6. **Apply the context.** After displaying, tell the user:
   - "This context is now active for this session. I'll follow these guidelines in my responses."
   - Then internalize the content as instructions for the remainder of the conversation.
