# Comentario Card Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Show one selected result's Comentario in a card beneath the scrolling results table.

**Architecture:** Retain the existing row comment buttons and text rendering. Replace per-row detail `<tr>` elements and the multi-open set with one selected row ID and one card in `.data-panel` after `.table-scroll`. Keep mobile's existing result screen and table scroll.

**Tech Stack:** Static HTML, CSS, and JavaScript; local SQLite preview for browser verification.

**Spec:** `docs/superpowers/specs/2026-11-30-comentario-card-design.md`

## Global Constraints

- Comentario stays fixed at the right edge and outside Columnas sorting and movement.
- Only one comment card is visible; table scrolling and header alignment remain intact.
- Mobile card must remain inside the visible results screen and above its bottom navigation.

## Review Focus

- Selecting another row replaces the first card and updates both row buttons.
- Pagination or filtering that removes the selected row closes the card.
- A long comment remains readable without covering navigation or losing the table.
- A row without Comentario has no open action.
- The card remains understandable with screen readers and can be closed by keyboard.

---

### Task 1: Shared comment selection and card

**Files:** Modify `index.html`, `script.js`, `style.css`, `sw.js`.

**Interfaces:** `renderComentarioCard(row)`, `closeComentarioCard()`, `syncComentarioSelection(rows)`; selected row ID is the sole state owner.

- [ ] Add one hidden card after `.table-scroll`, with an accessible heading, source label, body, and close button.
- [ ] Replace per-row comment detail insertion with shared card rendering; row buttons select, replace, or close one comment.
- [ ] Remove the header's Expand all comment button and its handler; preserve the lemma action.
- [ ] Clear selection when the selected row leaves the rendered page or view.
- [ ] Style the card as a bounded, readable panel on desktop and mobile.
- [ ] Verify open, replace, close, filtering, pagination, mobile reachability, and keyboard close in the local preview.
- [ ] Run syntax and diff checks.
