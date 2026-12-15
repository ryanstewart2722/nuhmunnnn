---
type: page
cluster: pages
universe: live
status: verified
entity: about.html
description: About page: bio + sections card, Canvas drawing, Emoji Collage, camera capture
---

# About (`about.html`)

Bio and info sections in a card, over a play area: **Canvas** (draw), **Emoji Collage**, and a camera **Capture**.

## Why this shape
The About page doubles as a toy so it feels like Naman, not a CV.

## Shape
- Card built from `SITE.about` (bio + sections, each with a layout): `about.html:501`
- Credits display rules (labels renamed to Site Design / Development, Ryan Stewart first + linked, typeface link) live in code, not content: `about.html:527`
- Canvas / Emoji mode switch (also closes the About card): `about.html:624`
- Emoji keys: D duplicate, `[` `]` layer, Shift for front/back: `about.html:1862`
- Camera: `about.html:1883`
- Phone toolbar: slightly smaller buttons so Capture clears the edge; on very narrow phones camera + Capture wrap to a second line and the panels/card move up: `about.html:2133`

## Connected to
- **owned-by:** [about-content](../content/about-content.md)
- **joins:** [status-bar](../shared/status-bar.md), [page-transition](../shared/page-transition.md), [frame-and-font](../shared/frame-and-font.md)
- **looks-like-but-is-not:** `about-camera.html`, `emoji.html` ([leftover](leftover-pages.md) earlier versions)

## If you change this
- **Hits:** Canvas, Emoji, camera and the card all share one page script; mobile layout
- **Does not hit:** the editor's saved Credits labels (the page renames them on display)

## Surfaces
| Surface | Role |
|---|---|
| visitors | read, draw, capture |
| editor About tab | writes `SITE.about` |

## See
- Source: [about.html](../../../about.html)
