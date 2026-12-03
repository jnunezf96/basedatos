# Homogeneous Controls Design

**Intent:** make every visible control use the same compact visual language as the results card.

**Goals:** shared typography, control heights, radii, padding, focus states, and spacing across filters, tabs, panels, pagination, study/pair controls, menus, and row actions; preserve semantic color and icon differences.

**Non-goals:** changing labels, behavior, data, layout hierarchy, or responsive breakpoints.

**Approach:** use the existing CSS token system and a final scoped normalization layer in `style.css`; special controls may keep shape/color, but inherit the same compact metrics.

**Acceptance:** all visible buttons/selects/text inputs have the same base font token and compact height family; icon-only controls remain square; mobile controls remain usable; no control introduces a new page scrollbar.
