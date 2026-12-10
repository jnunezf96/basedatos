# Same-Word Mode Groups Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Allow a Word search to combine conditions grouped by match mode while evaluating the full expression against one word.

**Architecture:** Extend `conditionGroup` with a Boolean group mode and per-mode join settings. Convert those settings to the existing expression-tree shape for same-word evaluation in the browser and Python service. Render stable mode sections in the condition rail and encode the new structure in a versioned URL group format while retaining legacy parsing.

**Tech Stack:** Vanilla JavaScript, Python search service, hash-route serialization.

**Spec:** `docs/superpowers/specs/2026-12-09-same-word-mode-groups-design.md`

## Global Constraints

- Word mode groups and their outer join must be evaluated against one token.
- Each condition retains its own mode and include/exclude (negation).
- Phrase and Cell semantics remain unchanged.
- Existing C: query links remain readable.
- Do not add or run tests unless the user asks; use syntax checks, diff checks, and live behavior review only.

## Review Focus

- Legacy C: links with AND and OR still recover their old flat semantics.
- Mixed mode groups evaluate predicates against one token, not different tokens.
- Excluded conditions are negated before their mode and outer joins are applied.
- Draft and edit previews appear in the correct mode section.
- Empty mode sections do not change evaluation or display misleading joins.

## Files and responsibilities

- `real-filter.js`: draft/group shape, mode-group joins, chip rendering, transitions and legacy restoration.
- `filters.js`: client-side expression compilation and same-word evaluation.
- `resources/search_service.py`: server-side expression compilation and same-token matching.
- `script.js`: versioned share-link encoding and backward-compatible parsing.
- `style.css`: compact mode-section presentation in the existing condition rail.

### Task 1: Query model, matching, and URL compatibility

**Files:** Modify `real-filter.js`, `filters.js`, `resources/search_service.py`, and `script.js`.

- [x] Add a deterministic mode order (`exact`, `starts`, `any`, `ends`), `groupLogic`, and `modeLogic` settings to Word condition groups; normalize legacy `innerLogic` to equivalent joins when restoring old C: links.
- [x] Compile Word condition groups to expression trees whose leaves preserve `mode`, `value`, and `negate`; evaluate that tree per word token in the client and Python service.
- [x] Encode new Word condition groups as `M:<outer>:<field>:<scope>:<mode-joins>:<inputs>` with mode join letters ordered exact/starts/any/ends; retain the current C: format for Phrase/Cell and continue parsing old C: URLs.
- [x] Inspect changes for stable empty-group defaults and legacy behavior without adding or running automated tests.

### Task 2: Mode-group condition rail

**Files:** Modify `real-filter.js` and `style.css`.

- [x] Render non-empty mode sections in Exact, Starts with, Contains, Ends with order; keep condition chips and remove controls, and show each section's inner Y/O plus an outer Y/O between sections.
- [x] Route each join control to its own mode setting or `groupLogic` without changing the meaning of unrelated joins.
- [x] Place draft and edited condition previews under the mode selected by `realMode`; preserve their current commit/cancel behavior and stable condition ordinals.
- [x] Check JS syntax and `git diff --check`; review the running server in the browser for a same-word query, old-link restoration, and draft/edit flows.
