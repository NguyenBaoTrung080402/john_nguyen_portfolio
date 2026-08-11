---
name: frontend-ui-architecture-skill
description: Use when implementing or reviewing frontend code structure in CBTD-like apps. Keeps TSX files clean, interfaces centralized, constants reusable, and UI components aligned with repo conventions.
---

# Frontend UI Architecture Skill

Use this when the task is to implement UI code without breaking the repo's architecture.

## Rules

- Keep `.tsx` files focused on rendering and behavior.
- Do not declare `type` or `interface` inline inside `.tsx` files.
- Do not export interfaces unnecessarily; keep them local unless another file truly needs them.
- Put component contracts in `interfaces/` or the repo's matching type location.
- Keep base contracts in the shared base interface files.
- Use `utils/constants` for values reused in more than one place.
- Avoid hardcoded repeated strings, tokens, spacing, and labels when a shared constant exists.
- Reuse existing component patterns instead of inventing new ones.
- Prefer small, composable UI pieces over one-off page-specific markup.
- Keep validation, form handling, and display concerns separated.

## Component expectations

- UI components should have a stable, minimal public API.
- If a component exposes imperative behavior, define the handle interface in the proper type file.
- If a component is meant to wrap children and provide UI feedback, keep its props narrow and reusable.
- If a pattern repeats across screens, extract it before duplicating it.
- Prefer ambient/local interface definitions over broad exports unless the interface is part of a public shared contract.

## Code review checklist

- Does the implementation match the repo's existing style?
- Are interfaces kept out of `.tsx`?
- Are interfaces exported only when they truly need to be public/shared?
- Are constants reused instead of duplicated?
- Is the component API small and understandable?
- Did the change avoid unnecessary abstractions?
- Is the code easy to extend without rewriting it later?

## What to avoid

- Inline type clutter in UI files.
- Exporting interfaces by default when the contract is only used locally.
- One-off hardcoded labels or tokens when the same thing is reused.
- UI logic mixed directly into random presentational markup.
- New patterns that duplicate existing ones.
- Over-abstracting before the feature proves it needs reuse.
