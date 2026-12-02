# Sitewide Design System Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Apply fluid typography, modular scales, grid/aspect-ratio rules, and an 8-point spacing rhythm across the complete website.

**Architecture:** Add a small token layer at the root of `style.css`, then replace high-impact fixed sizes with tokens and `clamp()` values. Preserve existing component ownership and behavior while harmonizing panels, cards, controls, and results.

**Tech Stack:** Existing CSS, HTML, vanilla JavaScript; no new dependencies.

## Global Constraints

- Preserve current functionality and responsive behavior.
- Keep text readable in Spanish and English.
- Avoid introducing page-level overflow or nested scroll regressions.

## Review Focus

- Filter, pattern, pair, and card panels share the same type and spacing rhythm.
- Buttons and tabs have consistent height and readable labels.
- Results/table layout retains usable density at desktop and mobile widths.
- Existing mini-scroll regions remain bounded without creating whole-page overflow.

### Task 1: Establish tokens and fluid scale

**Files:** `style.css`

- Add root typography, spacing, radius, and layout tokens.
- Define a modular type scale and fluid body/control sizes with `clamp()`.
- Map existing global text and spacing primitives to the tokens.

### Task 2: Harmonize panels and controls

**Files:** `style.css`

- Apply tokenized padding, gaps, button heights, tabs, filter controls, and card headers across all panels.
- Preserve existing panel-specific layouts while removing obvious size drift.

### Task 3: Harmonize results grid and responsive behavior

**Files:** `style.css`

- Apply grid, aspect-ratio, and bounded-width rules to results/table/toolbars.
- Verify desktop and mobile layouts, including no page-level scrollbar regressions.

### Task 4: Verify and commit

- Run syntax/diff checks.
- Run focused browser snapshots at desktop and mobile widths.
- Commit the sitewide design-system pass.
