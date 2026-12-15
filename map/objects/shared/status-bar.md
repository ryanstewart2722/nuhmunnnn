---
type: shared
cluster: shared
universe: live
status: verified
entity: status.js
description: status.js: hover hints shown in the bottom bar
---

# Status bar hints (`status.js`)

Shows a short hint in the bottom bar for whatever you hover.

## Why this shape
Pages list their hints in `window.STATUS_HINTS` or put `data-status` on elements; one script shows them.

## Shape
- Reads `#status-bar` and `window.STATUS_HINTS`: `status.js:2`

## Connected to
- **joins:** [about](../pages/about.md), [work](../pages/work.md), [project-page](../pages/project-page.md)

## If you change this
- **Hits:** hover hints on those pages
- **Does not hit:** the custom cursors (those live in each page)

## Surfaces
| Surface | Role |
|---|---|
| about, work, project pages | load it |

## See
- Source: [status.js](../../../status.js)
