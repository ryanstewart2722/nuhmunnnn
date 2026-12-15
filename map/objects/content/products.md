---
type: content
cluster: content
universe: live
status: verified
entity: cms.js
description: Work page Object view items: SITE.products (name, year, client, image, hover image, linked project)
---

# Products

Each product on the Object view: name, year, client, image, hover image, and which project it opens (dropdown in the editor).

## Why this shape
Part of the one `SITE` object so the editor saves it in one go.

## Shape
- `SITE.products`

## Connected to
- **owned-by:** [site-content-store](site-content-store.md)
- **joins:** [work](../pages/work.md)

## If you change this
- **Hits:** Object view grid and its links
- **Does not hit:** Project view (that's [featured](featured.md))

## Surfaces
| Surface | Role |
|---|---|
| editor Product view tab | writes |

## See
- Source: [cms.js](../../../cms.js) (`cmsNormalize`)
