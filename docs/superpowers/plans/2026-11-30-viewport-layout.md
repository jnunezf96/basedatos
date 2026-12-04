# Viewport Layout Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Fit the desktop database composition in one viewport with local scroll areas.

**Architecture:** CSS constrains the desktop shell and divides its height between the filter panel and flexible results panel. Existing table and Comentario scrolling remain in place. The mobile breakpoint keeps its current screen system.

**Tech Stack:** Static HTML/CSS/JavaScript

**Spec:** `docs/superpowers/specs/2026-11-30-viewport-layout-design.md`

## Global Constraints

- Preserve full-width ordering and mobile navigation.
- Keep filter actions and table controls reachable.

## Review Focus

- Short desktop viewport: filter and results must remain usable.
- Open Comentario: table must retain usable height.
- Filter tour: focused controls must scroll into view.
- Phone breakpoint: no additional page scrollbar.
- Browser zoom: controls must not be clipped.

### Task 1: Desktop height allocation

**Files:** Modify `style.css`; modify `index.html` cache query; modify `sw.js` cache version.

- [ ] Constrain the desktop shell to the dynamic viewport and cap the filter panel at a reasonable portion of it.
- [ ] Keep filter actions accessible and give results the remaining height.
- [ ] Verify document scroll height, filter scroll, table scroll, and Comentario at desktop dimensions in the local preview.
- [ ] Verify the phone CSS rules still take precedence and perform syntax/diff checks.
