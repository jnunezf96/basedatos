# GitHub Pages Deployment Repair Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Ensure GitHub Pages publishes every browser asset required by `index.html`, including the real filter and study sampler, and fail the build when a referenced script is omitted.

**Architecture:** Keep the existing static Pages assembly. Extend its explicit asset list with the two newly introduced scripts and add a shell assertion immediately before upload that checks every local `<script src>` target exists in `_site`.

**Tech Stack:** GitHub Actions YAML, POSIX shell, Node/Python existing checks, GitHub Pages.

**Spec:** Deployment consistency diagnosis from the Explore Riemann-based model optimization timeline.

## Global Constraints

- Preserve the existing static Pages deployment and service-worker strategy.
- Do not alter application behavior or data assets in this repair.
- The build must fail before artifact upload when a referenced local script is absent.

## Review Focus

- Newly introduced `real-filter.js` is present in the artifact and executable by fresh visitors.
- Newly introduced `study-sampler.js` is present in the artifact.
- Query strings on script URLs are stripped when resolving artifact paths.
- Existing copied assets remain unchanged.

### Task 1: Repair Pages asset assembly

**Files:**
- Modify: `.github/workflows/pages.yml`
- Create: `docs/superpowers/plans/2026-12-02-github-pages-deployment-repair.md`

- [ ] Add `real-filter.js` and `study-sampler.js` to the `_site` copy list.
- [ ] Add a build-time loop that extracts local script paths from `index.html`, strips query strings, and asserts each corresponding `_site` file exists.
- [ ] Run YAML/source checks and the equivalent asset assertion locally.
- [ ] Commit and push the deployment repair to `main`.

### Task 2: Verify the published artifact

- [ ] Confirm the GitHub Actions run for the new commit succeeds.
- [ ] Open a cache-busted GitHub Pages session and confirm both scripts load.
- [ ] Reproduce the filter journey with `Editado → Palabra → Exacto → nahuatl → Añadir → Buscar` and confirm a visible applied search and changed result set.
- [ ] Confirm no new console errors occur.
