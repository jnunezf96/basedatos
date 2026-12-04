# Viewport layout design

## Intent

Make the desktop database page behave like GDN's single-screen composition: the page itself fits the viewport, while dense controls and results scroll within their own regions.

## Design

- Keep the existing full-width vertical order: filter controls, results toolbar and table, shared Comentario card.
- Cap the desktop filter panel height and scroll its contents internally. Keep the filter action row reachable at its bottom.
- Give the results panel the remaining viewport height. Its table body and Comentario body retain their separate scroll areas.
- Keep the existing phone screen navigation and viewport sizing.
- At unusually short desktop heights, allow the regions to shrink without clipping controls; each region remains scrollable.

## Approaches

- Side-by-side panels would shrink the results columns and diverge from the requested GDN arrangement.
- Collapsing filters would hide controls. The chosen approach keeps both main regions visible, with local scrolling.

## Acceptance

At ordinary desktop dimensions, document scroll height does not exceed viewport height. The filter, table, and an open Comentario remain usable, and the mobile screen layout is unaffected.
