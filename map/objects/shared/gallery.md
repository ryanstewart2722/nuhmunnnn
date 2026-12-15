---
type: shared
cluster: shared
universe: live
status: verified
entity: gallery.js
description: gallery.js: full-screen gallery / lightbox on case study pages
---

# Gallery (`gallery.js`)

The full-screen image gallery opened from the bottom-right pill on a case study.

## Why this shape
Kept as its own file and loaded only when needed. It reads `window.GALLERY_IMAGES`, which [project-page](../pages/project-page.md) builds from its blocks.

## Shape
- Input: `window.GALLERY_IMAGES = [{src, caption, w, h}]`: `gallery.js:3`
- Phone sizing (smaller filmstrip, swipe): `gallery.js:13`
- Overlay sits inside the frame: `position:fixed; top:28px; bottom:28px; left:15px; right:15px; z-index:900`
- Background images must use quoted URLs (`url("…")`), because file names have spaces
- `window.galleryIsOpen()` tells a page the gallery is showing (case study uses it so Escape closes only the gallery).

## Connected to
- **owned-by:** [project-page](../pages/project-page.md)

## If you change this
- **Hits:** the gallery on every case study (desktop + mobile)
- **Does not hit:** the Work page zoom (different code)

## Surfaces
| Surface | Role |
|---|---|
| project.html | loads it |

## See
- Source: [gallery.js](../../../gallery.js)
