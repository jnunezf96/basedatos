# Riemann-Inspired Study Sampling Specification

## Intent

Improve study-card exposure for the Nahuatl database's long-tail lemma distribution without adding a Lean or Riemann runtime dependency.

## Behavior

- Sort eligible lemma items by string ID before sampling.
- Use Mulberry32 with unsigned 32-bit arithmetic and seed `42` by default.
- Use replacement sampling with weights `1 / ((freq + smoothing) ** alpha)`.
- Default to `alpha = 0.5` and `smoothing = 5`.
- Preserve uniform sampling when `alpha = 0`.
- Keep browser and backend implementations bit-for-bit compatible for the same fixture.

## Scope

The change applies to study-card lemma selection. It does not import Lean, assert that the Riemann Hypothesis proves the heuristic, or add model training.

## Acceptance

- A shared fixture produces the same 100-item ID sequence in JavaScript and Python for seed `42`, `alpha = 0.5`, and `smoothing = 5`.
- Existing study behavior remains valid when no eligible items exist or the requested count is non-positive.
- The study API accepts optional `seed`, `alpha`, and `smoothing` values and returns the selected rows/cards as before.
