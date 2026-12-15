---
type: page
cluster: pages
universe: live
status: verified
entity: index.html
description: Homepage: full-screen images with the ink-flash threshold; click/tap enters Work
---

# Home (`index.html`)

The landing page: one big image at a time, swapped with the WebGL ink-flash ("threshold") effect. Clicking anywhere goes to Work.

## Why this shape
It's a mood piece before the work. The flash takes its colours from each image so every swap feels like that image's ink, which is why colour sampling is shared with the editor's Auto swatch.

## Shape
- Slides come from `SITE.home` (image, label, optional `hex` / `hex2` ink overrides): `index.html:177`
- WebGL threshold shader + canvas: `index.html:92`, `index.html:218`
- Ink colour sampling is NOT here: it calls `cmsSampleInk` in [cms.js](../../../cms.js) (`index.html:323`)
- Every swap is the full flash at the same length, never a fast-mouse dissolve: `index.html:442`
- Phones/touch: autoplay one image a second, pill "Tap Anywhere to Enter": `index.html:542`, `index.html:546`
- Click → `goTo('products.html')`: `index.html:536`

## Connected to
- **owned-by:** [home-slides](../content/home-slides.md) (what it shows)
- **joins:** [content-loader](../shared/content-loader.md) (SITE + ink sampler), [page-transition](../shared/page-transition.md), [frame-and-font](../shared/frame-and-font.md)
- **looks-like-but-is-not:** [index-threshold.html](leftover-pages.md) (an uncommitted experiment)

## If you change this
- **Hits:** the editor's Home tab preview (it previews this page), mobile autoplay, the Work page entrance
- **Does not hit:** project pages, the About page; ink sampling logic (that's in cms.js: change it there and the editor's Auto swatch changes too)

## Surfaces
| Surface | Role |
|---|---|
| visitors | read |
| editor Home tab | writes `SITE.home` |

## See
- Source: [index.html](../../../index.html)
- Rules: Ryan's memory note `feedback_homepage_threshold`
