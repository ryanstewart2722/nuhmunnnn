---
type: page
cluster: pages
universe: live
status: verified
entity: project.html
description: Case study page (project.html at /p/<slug>): info card + blocks rendered from SITE.projects
---

# Project page (`project.html`, served at `/p/<slug>`)

Every case study is this one file, filled from `SITE.projects[slug]`. The editor calls them **Case Studies**.

## Why this shape
One template + content means Naman adds a project in the editor without anyone writing a new HTML file. (Old advice to copy `flaus-project.html` is out of date: that file is now a redirect.)

## Shape
- Reads the slug from `/p/<slug>` (rewrite in [vercel.json](../../../vercel.json)) or `?p=`: `project.html:614`
- Blocks rendered in order: `project.html:757` (`renderBlocks`). Types: single, two, stagger, full, single-slideshow, full-slideshow, strip (Behind the Scenes), carousel, video, text, label, next
- Full-width image and full-width slideshow share one taller shape, 1398:906 (about 3:2), desktop, phone and editor tiles alike (Ryan, 2026-12-15): `project.html:685`
- Info card + "You may also like": `project.html:791` (`renderCard`)
- Next Project card auto-fills from the target project's first wide image: `project.html:742`
- Gallery: builds `window.GALLERY_IMAGES` from the blocks, then loads [gallery.js](../../../gallery.js): `project.html:1072`, `project.html:1085`
- Mobile block layout: `project.html:1184`
- Talks to the editor preview by `postMessage` (`cms-ready`, `cms-scroll`): `project.html:1321`
- Escape leaves the case study: back to where you came from, or to the Work page if opened directly. If the gallery is open, Escape only closes the gallery (asks `galleryIsOpen()` from gallery.js). Off in the editor preview (`CMS_DRAFT`).

## Connected to
- **owned-by:** [projects](../content/projects.md)
- **joins:** [gallery](../shared/gallery.md), [content-loader](../shared/content-loader.md), [frame-and-font](../shared/frame-and-font.md), [page-transition](../shared/page-transition.md)
- **looks-like-but-is-not:** `flaus-project.html` / `pax-project.html` ([leftover](leftover-pages.md) redirects to `/p/flaus`, `/p/pax`)

## If you change this
- **Hits:** every case study at once; changing a block's shape re-crops every image in it; the editor's Case Studies preview; image cropping rules; the gallery
- **Does not hit:** the Work page grid (separate code), the homepage

## Surfaces
| Surface | Role |
|---|---|
| visitors | read |
| editor Case Studies tab | writes `SITE.projects[slug]` |

## See
- Source: [project.html](../../../project.html)
