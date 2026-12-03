# Homogeneous Controls Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** normalize all visible controls to the established compact results-card system.

**Architecture:** extend existing CSS tokens, then add a scoped normalization layer in `style.css` for controls not covered by the results toolbar rules. No JavaScript or markup changes.

**Tech Stack:** static HTML/CSS site.

**Spec:** `docs/superpowers/specs/2026-12-02-homogeneous-controls-design.md`

## Global Constraints

- Preserve existing behavior, labels, semantic colors, and responsive breakpoints.
- Keep icon-only controls square and accessible.
- Do not add a whole-page scrollbar.

## Review Focus

- Filter inputs and action buttons retain usable focus and disabled states.
- Tabs and segmented controls remain distinguishable while matching metrics.
- Study, pair, source, export, and tour controls do not retain oversized one-off dimensions.
- Row/comment controls remain square and centered.
- Mobile controls remain readable without horizontal page overflow.

### Task 1: Normalize control metrics

**Files:** Modify `style.css`.

- [ ] Define compact control tokens for font, height, radius, inline padding, and focus ring.
- [ ] Apply them to visible buttons, selects, text inputs, segmented controls, menus, and helper actions while exempting hidden inputs.
- [ ] Preserve square dimensions for icon-only controls and existing semantic colors.
- [ ] Run focused browser/style checks at desktop and mobile widths.
- [ ] Commit the CSS-only change.
