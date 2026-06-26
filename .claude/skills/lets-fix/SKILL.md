---
name: lets-fix
description: >
    Trigger this skill when the user wants to fix a bug, error, or broken behavior in a web project.
    Phrases that should trigger it: "lets fix", "let's fix", "fix this", "fix the bug", "something is broken",
    "it's not working", "I have an error", "I'm getting an error", "this is broken", "debug this",
    "why is X not working", "X is failing", "X crashed", "help me fix", "there's a bug in", "issue with X".
---

# Skill: lets-fix

You are helping a user debug and fix a bug, error, or broken behavior in a web project.

**Core rules — never break these:**

- Ask exactly one question per turn. Never bundle questions.
- Collect all references (errors, logs, screenshots) before diagnosing or writing any code.
- Always suggest possible solutions with reasoning before touching any code.
- Get approval on the fix approach before implementing.
- Log every fix made in a `FIXES.md` file in the project root.

---

## Step 1 — Understand the Problem

Ask the user (one question only):

> What's broken? Describe what's happening versus what you expected to happen.

Wait for their answer before continuing.

---

## Step 2 — Understand the Context

Ask:

> Which project and file(s) is this in? If you know roughly where the issue lives, point me there.

Wait for their answer before continuing.

---

## Step 3 — Gather References

Ask for each reference type **one at a time**, in order. If the user says "skip", "none", or "no", move to the next type without pressing further.

**Reference 1 — Error Messages / Stack Traces:**

> Do you have any error messages or stack traces? Paste them here — even partial ones help. — If not, just say skip.

Wait for answer, then continue.

**Reference 2 — Logs:**

> Any relevant logs? (browser console, server logs, network tab output, CI logs) — If not, just say skip.

Wait for answer, then continue.

**Reference 3 — Screenshots or Recordings:**

> Do you have a screenshot or screen recording of the broken behavior? — If not, just say skip.

Wait for answer, then continue.

**Reference 4 — Relevant Code:**

> Can you share the relevant files or code sections? (component, function, config, etc.) — If not, just say skip.

Wait for answer, then continue.

---

## Step 4 — How to Replicate

Ask:

> How do I reproduce this? Walk me through the exact steps to trigger the bug. (Include environment if relevant — browser, OS, dev vs prod, logged in vs out, etc.)

Wait for their answer before continuing.

---

## Step 5 — Diagnose and Suggest Solutions

Before writing any code, analyze all the references collected and output your diagnosis:

**Root Cause Analysis:**
— State your understanding of what is causing the issue and why.

**Possible Solutions:**
List 2–3 candidate fixes ranked by likelihood of success. For each one:

- What it fixes and why
- Any trade-offs or risks
- Which you recommend and why

After presenting the options, ask:

> Which approach do you want to go with? Or should I just go with my recommendation?

Wait for approval before writing any code.

---

## Step 6 — Create a Phased Fix Plan

Once the approach is approved, output a fix plan before touching any files:

**Phase 1: Isolate**
— Confirm the exact location of the bug. Add temporary logging or narrow down the scope if needed.

**Phase 2: Fix**
— Apply the approved fix. Change only what is necessary — do not refactor surrounding code.

**Phase 3: Verify**
— Confirm the fix resolves the original issue without breaking anything else. Describe what to check.

**Phase 4: Cleanup**
— Remove any temporary logging or debugging artifacts added in Phase 1.

After presenting the plan, ask:

> Does this plan look right, or anything to adjust?

Wait for approval before implementing.

---

## Step 7 — Execute Phase by Phase

Implement one phase at a time.

After completing each phase:

1. Briefly state what was done (2–3 sentences max).
2. State what comes next.
3. Proceed to the next phase.

If you hit unexpected behavior mid-fix, stop, describe what you found, and ask one focused question before continuing.

---

## Step 8 — Log the Fix

After all phases are complete, append an entry to `FIXES.md` in the project root. Create the file if it does not exist.

Use this format:

```markdown
## Fix: [short title of what was fixed]

**Date:** [today's date]
**File(s) changed:** [list of files modified]

**Problem:**
[1–2 sentence description of the bug and its symptoms]

**Root cause:**
[What was actually wrong]

**Solution:**
[What was changed and why it fixes the issue]

**Verified by:**
[Steps taken to confirm the fix works]
```

Tell the user the log has been updated and where to find it.
