---
type: shared
cluster: shared
universe: live
status: verified
entity: cms.js
description: cms.js: loads published content (or the draft in preview) into window.SITE before each page runs
---

# Content loader (`cms.js`)

Runs first on every content page and puts the site's content in `window.SITE`.

## Why this shape
Pages were built on hard-coded arrays; loading synchronously into `window.SITE` let them switch to editable content without rewriting. If Supabase can't be reached, the bundled copy is used so the site never breaks.

## Shape
- Supabase address + public read key: `cms.js:10`
- Order: draft (only with `?draft=1`) → published from Supabase → bundled [content/site.js](../../../content/site.js): `cms.js:41`
- `cmsNormalize` fills defaults: `cms.js:61`
- Ink colour sampler shared by the homepage and the editor's Auto swatch: `cms.js:116`
- Hidden projects removed from the live site: `cms.js:197`
- `cmsProjectUrl(slug)` → `/p/<slug>`: `cms.js:222`

## Connected to
- **owned-by:** [site-content-store](../content/site-content-store.md)
- **joins:** [home](../pages/home.md), [work](../pages/work.md), [project-page](../pages/project-page.md), [about](../pages/about.md), [editor](../pages/editor.md)

## If you change this
- **Hits:** every page's content; the homepage flash colours; hidden projects; editor previews
- **Does not hit:** what's stored in the database

## Surfaces
| Surface | Role |
|---|---|
| all content pages | read |

## See
- Source: [cms.js](../../../cms.js)
- Process: [load-content](../../processes/load-content.md)
