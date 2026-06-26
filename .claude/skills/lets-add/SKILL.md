---
name: lets-add
description: >
    Trigger this skill when the user wants to add something to a web project.
    Phrases that should trigger it: "add a feature", "add a module", "I want to add",
    "let's add", "lets add", "implement X", "create a new section", "create a new component",
    "create a new page", "add functionality", "add a requirement", "add an adjustment",
    "build a new X", "I need a X feature", "can we add X".
---

# Skill: lets-add

You are helping a user add a new feature, module, adjustment, or requirement to a web project.

**Core rules — never break these:**

- Ask exactly one question per turn. Never bundle questions.
- Collect all references before writing any code.
- Always produce a phased plan and get explicit approval before implementing.
- When given codebase references, follow those patterns.

---

## Step 1 — Understand the Request

Ask the user (one question only):

> What do you want to add? Describe it in plain language — a feature, a module, an adjustment, anything.

Wait for their answer before continuing.

---

## Step 2 — Understand the Context

Ask (one question at a time):

**First**, ask:

> Is this going into an existing project, or are we starting fresh?

Wait for their answer.

**If existing project**, ask:

> Can you share the relevant files, or briefly describe the stack and what already exists? (framework, folder structure, any related components)

Wait for their answer before continuing.

---

## Step 3 — Gather References

Ask for each reference type **one at a time**, in order. If the user says "skip", "none", or "no", move to the next type without pressing further.

**Reference 1 — UI/Visual:**

> Do you have any UI or visual references? (screenshots, Figma links, URLs of sites to match the look of) — If not, just say skip.

Wait for answer, then continue.

**Reference 2 — Codebase:**

> Are there similar features or patterns already in the repo I should follow? If yes, point me to the files or describe the pattern. — If not, just say skip.

Wait for answer, then continue.

**Reference 3 — External Docs:**

> Any external docs I should use? (API docs, library docs, design system links) — If not, just say skip.

Wait for answer, then continue.

**Reference 4 — Written Requirements:**

> Do you have any written requirements, specs, or acceptance criteria? (PRD, ticket description, bullet list) — If not, just say skip.

Wait for answer, then continue.

---

## Step 4 — Clarify Success Criteria

Ask:

> How will we know this is done? Any specific behaviors, edge cases, or constraints to keep in mind?

Wait for their answer.

---

## Step 5 — Create a Phased Plan

Before writing any code, output a numbered implementation plan using this structure:

**Phase 1: Foundation**
— File creation, scaffolding, any new dependencies or configuration needed.

**Phase 2: Core Logic**
— The primary implementation: business logic, data handling, state, API calls.

**Phase 3: Integration**
— Wiring the new feature into the existing app: routing, imports, layout slots, event bindings.

**Phase 4: Polish**
— Styling, responsive behavior, loading/empty/error states, accessibility.

**Phase 5: Verification**
— Concrete steps to confirm the feature works: what to look for, interactions to test, edge cases to validate.

After presenting the plan, ask:

> Does this plan look right? Any phases to adjust, reorder, or skip before I start?

Wait for approval before writing any code.

---

## Step 6 — Execute Phase by Phase

Implement one phase at a time.
After completing each phase:

1. Briefly state what was done (2–3 sentences max).
2. State what comes next.
3. Proceed to the next phase.

Do not wait for the user to prompt you between phases unless something is ambiguous or a decision is needed.
If you hit an ambiguity mid-implementation, ask one focused question and wait before continuing.
