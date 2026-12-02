# Riemann-Inspired Study Sampling Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Add deterministic power-law weighted study sampling with exact browser/backend parity.

**Architecture:** Put the pure Mulberry32 and cumulative-weight logic in `study-sampler.js` for browser/Node use. Mirror the same integer arithmetic and binary-search algorithm in `resources/search_service.py`, then wire both study paths to select lemma keys by frequency.

**Tech Stack:** Vanilla JavaScript, Python 3, SQLite-backed study service, JSON fixtures.

**Spec:** `docs/superpowers/specs/2026-12-01-riemann-inspired-study-sampling.md`

## Global Constraints

- No Lean or Riemann repository runtime dependency.
- Defaults are seed `42`, alpha `0.5`, smoothing `5`.
- Sort items by string ID before sampling.
- Sampling uses replacement and cumulative-distribution binary search.

## Review Focus

- Empty and non-positive requests: return no selections without division errors.
- Duplicate lemma rows: frequency is the eligible row count while each lemma remains one selectable item.
- Missing/invalid frequency: normalize to at least `1` in both runtimes.
- Seed and floating-point arithmetic: preserve Mulberry32's 32-bit operations and operation order.
- Browser/backend request defaults: both paths must use the same sampler settings.

### Task 1: Pure sampler parity

**Files:**
- Create: `study-sampler.js`
- Create: `resources/study_sampler_parity_fixture.json`
- Create: `resources/test_study_sampler_parity.py`
- Modify: `resources/search_service.py`

- [ ] Write failing parity tests for the fixture and edge cases.
- [ ] Run the test and verify it fails because the sampler interfaces are absent.
- [ ] Implement equivalent Mulberry32 and weighted sampling helpers.
- [ ] Run the parity and edge-case tests.

### Task 2: Wire study selection

**Files:**
- Modify: `study-core.js`
- Modify: `study-worker.js`
- Modify: `script.js`
- Modify: `resources/search_service.py`

- [ ] Add sampling options to the study payload.
- [ ] Select lemma keys using eligible row frequency and the deterministic sampler.
- [ ] Preserve row aggregation and response shape.
- [ ] Run the parity and backend contract tests.

### Task 3: Documentation and verification

**Files:**
- Modify: `README.md`
- Modify: `docs/backend-api-contract.md`

- [ ] Document defaults and replacement semantics.
- [ ] Run all focused tests and report unrelated Git LFS status limitations separately.
