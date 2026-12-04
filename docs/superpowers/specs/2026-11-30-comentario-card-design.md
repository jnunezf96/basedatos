# One Comentario card below results

## Intent

Show Comentario as detail for a selected result, following the Gran Diccionario Náhuatl pattern. Readers should see the main fields in the table and one readable comment below it.

## Approaches

- **Chosen: card inside the results panel, below the scrolling table.** The table gives up some height while a comment is open. This keeps the card reachable on desktop and in the mobile results screen.
- Card below the entire results panel. This follows GDN's page placement more literally, but the current viewport sized panel and clipped mobile shell would put the card out of reach.

## Behavior

- Keep Comentario as the fixed, narrow action column at the right of the table. It remains outside Columnas and has no sort option.
- A row's comment button selects that row and opens one card below the table. Selecting another row replaces the card contents; selecting the same row again closes it.
- The card identifies its source row using the visible entry and source, then shows the full existing Comentario content with the current text highlighting. It has a close button and an accessible heading.
- Remove the header's Expand all comment control. Its many open rows conflict with one shared card.
- When a new page, result set, or view removes the selected row, close the card. Keep table scrolling and horizontal header alignment intact.
- On mobile, keep the single card below the result list in the results screen. It must be reachable without opening a hidden row detail or covering the bottom navigation.

## Checks

Verify opening, replacing, and closing the card; selecting a different result; page and view changes; mobile reachability; and that Comentario remains fixed and unsortable.
