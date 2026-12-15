---
type: content
cluster: content
universe: live
status: verified
entity: cms.js
description: Work page Project view items: SITE.featured (image, project, column, row, width)
---

# Featured (Project view)

Images placed on the Project view's 12-column grid: image, project, column, row, width, alignment. Kept in sync with case studies.

## Why this shape
Part of the one `SITE` object so the editor saves it in one go.

## Shape
- `SITE.featured`

## Connected to
- **owned-by:** [site-content-store](site-content-store.md)
- **joins:** [work](../pages/work.md), [projects](projects.md)

## If you change this
- **Hits:** Project view layout
- **Does not hit:** Object view

## Surfaces
| Surface | Role |
|---|---|
| editor Project view tab | writes |

## See
- Source: [cms.js](../../../cms.js) (`cmsNormalize`)
