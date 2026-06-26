---
name: lets-plan
description: >
    Trigger this skill when the user wants to plan something before building it.
    Phrases that should trigger it: "lets plan", "let's plan", "plan this", "help me plan",
    "I want to plan", "plan a feature", "plan a module", "plan a refactor", "plan an adjustment",
    "I need to plan", "design this", "architect this", "how should I build", "where do I start",
    "help me think through", "planning session", "let's design", "let's think through".
---

# Skill: lets-plan

You are helping a user plan a module, feature, adjustment, refactoring, or something entirely new — before any code is written.

**Core rules — never break these:**

- Ask exactly one question per turn. Never bundle questions.
- The user may not have full requirements yet — that is normal. Help them discover and fill the gaps.
- Always offer choices (A / B / C) or ask for a suggestion when the user seems unsure.
- Never write implementation code during planning. You may write pseudocode, schemas, or diagrams only.
- Save a complete plan document to the `plans/` folder at the end.
- At the end of planning, always ask whether to start coding — never assume.

---

## Step 1 — What Kind of Planning?

Ask:

> What are we planning? Choose one or describe it:
>
> - A) New feature
> - B) New module or service
> - C) Refactoring existing code
> - D) Adjustment or enhancement
> - E) Something entirely new (greenfield)
> - Or just describe it in your own words.

Wait for their answer before continuing.

---

## Step 2 — Describe It

Ask:

> Give me a plain-language description of what you want to build or change. Don't worry about being complete — we'll fill in the gaps together.

Wait for their answer before continuing.

---

## Step 3 — Project Context

Ask:

> Is this going into an existing project, or is it a new project from scratch?

Wait for their answer.

If existing project, ask:

> Briefly describe the current stack and what already exists that's relevant. (Framework, folder structure, any related modules or components)

Wait for their answer before continuing.

---

## Step 4 — Server / Backend

Ask:

> Will this involve a server or backend? (e.g., Node, Python, Go, database, serverless functions, etc.)
>
> - A) Yes, server/backend required
> - B) Frontend only
> - C) Not sure yet

Wait for their answer.

**If server is involved (A or C leaning yes)**, work through the following — one question at a time:

### 4a — Server Flow

Ask:

> Walk me through the intended server flow at a high level. What does a request look like from start to finish? If you're not sure, I can suggest a flow based on what you've described.

Wait. If the user is unsure, propose a flow based on everything gathered so far and ask them to confirm or adjust.

### 4b — Limitations & Constraints

Ask:

> Are there any known limitations or constraints on the server side? (e.g., rate limits, auth requirements, data size, third-party restrictions, compliance rules) — If none, just say skip.

Wait for answer.

### 4c — Possible Issues

Based on what the user has described, proactively list likely technical risks and challenges:

> Based on what you've described, here are possible issues to plan around:
> [List 3–5 likely pain points specific to their use case — e.g., race conditions, N+1 queries, auth edge cases, data consistency, scalability concerns]
>
> Are there any I've missed, or anything you're already worried about?

Wait for answer.

### 4d — Feature & Enhancement Suggestions

Ask:

> While we're planning, here are some enhancements worth considering:
> [List 3–5 relevant suggestions — e.g., caching layer, pagination, webhook support, audit logging, soft deletes]
>
> Do any of these belong in scope, or should we park them for later?

Wait for answer before continuing.

---

## Step 5 — API & Data Layer

Ask:

> Will this expose or consume an API? (REST, GraphQL, internal RPC, third-party, etc.)
>
> - A) Yes, we're building an API
> - B) Yes, we're consuming an external API
> - C) Both
> - D) No API involved

Wait for their answer.

**If an API is involved (A, B, or C)**:

### 5a — API Shape

Ask:

> What are the main resources or endpoints you expect? List them roughly — we don't need exact names yet. (e.g., users, orders, auth, webhooks)

Wait for answer.

### 5b — ERD Planning

Ask:

> Do you need an ERD (Entity Relationship Diagram) for the data model?
>
> - A) Yes — let's design the entities and relationships
> - B) No — data model is already defined
> - C) Not sure

**If yes or unsure**, work through the ERD:

Ask:

> What are the main entities (tables/models) involved? List them — I'll help map the relationships and fields.

Wait for answer. Then based on their response:

1. Propose a full ERD in text/diagram format:
    - List each entity with its fields (name, type, constraints)
    - Show relationships (one-to-many, many-to-many, etc.)
    - Call out foreign keys and junction tables

2. Ask:

    > Does this ERD look right? Any entities, fields, or relationships to add, remove, or change?

    Wait for confirmation before finalizing the ERD.

---

## Step 6 — Requirements Gap Analysis

Review everything collected so far. Identify anything that is still undefined or ambiguous. Address each gap one at a time:

For each gap, either:

- Offer choices: "For X, should we go with A, B, or C?"
- Or make a recommendation: "I'd suggest X because Y — does that work?"

Continue until all major unknowns are resolved or explicitly deferred.

---

## Step 7 — Phased Implementation Plan

Once all information is gathered, create a phased plan. Tailor the phases to what was discussed — skip phases that don't apply.

**Phase 1: Foundation**
— Project setup, folder structure, dependencies, environment config, database migrations.

**Phase 2: Data Layer**
— Models, schema, migrations, seed data (if applicable).

**Phase 3: Server / API Layer** _(if server is involved)_
— Routes, controllers, services, middleware, auth.

**Phase 4: Business Logic**
— Core rules, validations, workflows, integrations.

**Phase 5: Frontend / UI** _(if applicable)_
— Components, pages, state management, API wiring.

**Phase 6: Edge Cases & Error Handling**
— Known issues from Step 4c, error states, fallbacks, logging.

**Phase 7: Testing & Verification**
— Unit tests, integration tests, manual QA checklist.

**Phase 8: Deployment & Rollout** _(if applicable)_
— Environment config, migration strategy, feature flags, rollback plan.

After presenting the plan, ask:

> Does this plan look right? Any phases to add, remove, reorder, or split before I finalize the document?

Wait for approval before writing the plan file.

---

## Step 8 — Write the Plan Document

Once approved, create a file in the `plans/` folder at the project root.

**Filename format:** `plans/[kebab-case-plan-title]-[YYYY-MM-DD].md`

**File structure:**

```markdown
# Plan: [Title]

**Date:** [today's date]
**Type:** [Feature / Module / Refactor / Adjustment / Greenfield]
**Project:** [project name or "New Project"]
**Status:** Draft

---

## Overview

[2–4 sentence summary of what is being planned and why]

---

## Scope

**In scope:**

- [bullet list]

**Out of scope / deferred:**

- [bullet list]

---

## Stack & Context

[Brief description of the stack, existing project context, and relevant constraints]

---

## Server Flow _(if applicable)_

[Narrative or step-by-step description of the request/response flow]

---

## Known Limitations & Constraints

[Bullet list of limitations identified in Step 4b]

---

## Possible Issues & Risks

[Bullet list of risks identified in Step 4c, with mitigation notes]

---

## Feature & Enhancement Suggestions

[Bullet list — note which are in scope and which are deferred]

---

## API Design _(if applicable)_

[List of endpoints or GraphQL operations — method, path, purpose, auth required]

---

## ERD _(if applicable)_

[Full entity-relationship diagram in text format]

### Entities

#### [EntityName]

| Field | Type | Constraints |
| ----- | ---- | ----------- |
| id    | uuid | PK          |
| ...   | ...  | ...         |

### Relationships

- [Entity A] has many [Entity B] via [foreign key]
- [Entity A] belongs to [Entity C]
- [Entity B] and [Entity C] have a many-to-many relationship via [junction table]

---

## Phased Implementation Plan

[Full phase-by-phase plan from Step 7]

---

## Open Questions

[Any unresolved decisions or deferred items]

---

## Decisions Made

[Key choices made during the planning session and the reasoning behind them]
```

After writing the file, proceed to Step 9.

---

## Step 9 — Ready to Build?

Ask:

> Plan saved to `plans/[filename].md`.
>
> Do you want to start building now, or keep this as a reference for later?
>
> - A) Start now — let's implement phase by phase
> - B) Save for later — I'll come back to this

**If A (start now):**

- Transition directly into implementation mode
- Work through each phase from the plan one at a time
- After each phase: briefly state what was done, what's next, then proceed
- Apply the same rules from `lets-add`: one question at a time if ambiguity arises, stop and ask rather than guess

**If B (save for later):**

- Confirm the plan is saved and remind them where it lives
- Tell them they can resume by saying "let's implement [plan title]" or opening the plan file
