# Local Search Removal Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Move “Quitar búsqueda” from the global middle-card action row into each expanded search group.

**Architecture:** Render a per-group removal button alongside that group’s conditions. Reuse the existing owner-based removal behavior so deleting a search preserves the remaining groups and result state.

**Tech Stack:** Vanilla JavaScript, existing real-filter renderer, browser verification.

**Spec:** User-approved recommendation in the conversation.

## Global Constraints

- The removal action must identify the specific search it removes.
- Empty searches must still disappear and hide the middle card.
- Existing search order and Y/O logic must remain intact.

## Review Focus

- One expanded search: local removal deletes that search.
- Multiple searches: local removal deletes only the selected search.
- Final search: local removal clears the middle card and URL state.
- Collapsed search: removal is not shown until that search is opened.

### Task 1: Localize search removal

**Files:**
- Modify: `real-filter.js`

- [ ] Render a per-group “Quitar búsqueda” button only inside the selected, expanded search group.
- [ ] Route the button through the existing owner-removal behavior.
- [ ] Remove the global removal button from the middle-card action row or keep it hidden and unused.
- [ ] Run browser checks for the four review-focus states.
- [ ] Run `node --check real-filter.js` and `git diff --check`.
- [ ] Commit the implementation.
