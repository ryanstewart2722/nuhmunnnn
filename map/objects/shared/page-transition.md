---
type: shared
cluster: shared
universe: live
status: verified
entity: page-transition.js
description: page-transition.js: fade + blur between pages, and the back-button fix
---

# Page transition (`page-transition.js`)

Fades and blurs the page out before navigating and in on load, so page changes feel like one motion.

## Why this shape
It's a multi-page site, so a true cross-fade isn't possible; this fakes it. Ryan said to keep it after it was once removed by mistake.

## Shape
- 320 ms timing: `page-transition.js:6`
- `goTo(url)` used by pages with custom clicks: `page-transition.js:23`
- Back-button (bfcache) fix: `page-transition.js:34`
- Catches plain internal links: `page-transition.js:45`

## Connected to
- **joins:** [home](../pages/home.md), [work](../pages/work.md), [project-page](../pages/project-page.md), [about](../pages/about.md)

## If you change this
- **Hits:** every page change on the site; the back button
- **Does not hit:** the homepage ink flash (separate)

## Surfaces
| Surface | Role |
|---|---|
| all public pages | load it |

## See
- Source: [page-transition.js](../../../page-transition.js)
