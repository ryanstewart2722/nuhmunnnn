---
type: content
cluster: content
universe: live
status: verified
entity: cms.js
description: Homepage slides: SITE.home (image, label, optional ink colours)
---

# Home slides

Each homepage image: image, label, and optional ink colours (`hex`, `hex2`); Auto picks them from the image.

## Why this shape
Part of the one `SITE` object so the editor saves it in one go.

## Shape
- `SITE.home`

## Connected to
- **owned-by:** [site-content-store](site-content-store.md)
- **joins:** [home](../pages/home.md)

## If you change this
- **Hits:** the homepage and its flash colours
- **Does not hit:** other pages

## Surfaces
| Surface | Role |
|---|---|
| editor Home tab | writes |

## See
- Source: [cms.js](../../../cms.js) (`cmsNormalize`)
