---
type: process
status: verified
description: Page load: cms.js fetches published (or draft in preview), falls back to the bundled copy, normalises, hides hidden projects
consumes: [../objects/content/site-content-store.md]
produces: [../objects/shared/content-loader.md]
---

# load-content

What every content page does before drawing anything.

## Input → Movement → Output
The page loads `content/site.js` (backup), then `cms.js` swaps in the published content from Supabase (or the draft with `?draft=1`). The page then draws from `window.SITE`.

## Why this shape
Synchronous on purpose: pages read `SITE` straight away like the old hard-coded arrays.

## Steps
1. Bundled backup loads: e.g. `index.html` script `content/site.js`
2. Draft if `?draft=1` and signed in: `cms.js:41`
3. Else published: `cms.js:49`
4. Normalise, remove hidden projects: `cms.js:194`, `cms.js:197`

## If you change this
- **Hits:** every page's content and the editor preview
- **Does not hit:** stored content

## Surfaces
| Surface | Role |
|---|---|
| every content page | runs it |

## See
- Objects: [content-loader](../objects/shared/content-loader.md)
- Source: [cms.js](../../cms.js)
