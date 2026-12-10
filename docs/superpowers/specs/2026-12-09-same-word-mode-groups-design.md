# Same-word condition groups by match mode

## Intent

Let users express mixed Boolean logic over one word, such as “starts with des AND (ends with ar OR er OR ir)”. Conditions remain atomic: each keeps its match mode (`realMode`) and include/exclude setting (`realNegative`).

## Current behavior

A condition search stores a flat condition list with one `innerLogic` value. The client and API already have recursive same-word expression evaluators for `wordGroup`, but the condition editor and URL representation do not expose or preserve that structure.

## Chosen approach

For **Word** searches, organize condition chips under the fixed mode headings Exact, Starts with, Contains, and Ends with. Each mode group has its own Y/O control for conditions within it. A separate Y/O control combines the non-empty mode groups. Evaluate the resulting expression against one word token, preserving each condition's mode and negation. This makes the requested example read as Starts with `des` (Y) Ends with (`ar` O `er` O `ir`).

For Phrase and Cell searches, preserve their current condition behavior. Existing saved query links must continue to load; new links must preserve mode-group logic and condition negation.

## Approaches considered

- **Group chips by match mode (chosen):** the grouping follows the actual condition mode and keeps this use case visible. Requires preserving nested logic in saved links and API payloads.
- **Arbitrary parenthesized groups:** more flexible, but asks users to manage extra grouping structure that is not needed to express this request.
- **Independent searches:** does not guarantee that conditions match the same word, so it fails the core requirement.

## Goals and constraints

- Maintain same-word matching across mode groups in the browser and server results.
- Preserve each condition's include/exclude behavior inside its mode group.
- Keep existing chips and draft/edit flows; show mode-group and between-group logic in the condition row.
- Preserve compatibility with existing shared query URLs and saved searches.

## Non-goals

- Arbitrarily nested user-created groups.
- Changing Phrase or Cell search semantics.
- Treating separate searches as same-word constraints.

## Implementation remains

Represent the condition-group expression explicitly; render and edit conditions under stable mode headings with per-mode and between-mode logic controls; serialize/parse the expression compatibly; evaluate it consistently in `filters.js` and `resources/search_service.py`.
