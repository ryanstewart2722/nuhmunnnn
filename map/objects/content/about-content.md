---
type: content
cluster: content
universe: live
status: verified
entity: cms.js
description: About page content: SITE.about (bio + sections with layouts)
---

# About content

The bio and sections (Clients, Awards, Contact, Press, Experience, Credits), each with rows and a layout. Credits labels are renamed by the page on display.

## Why this shape
Part of the one `SITE` object so the editor saves it in one go.

## Shape
- `SITE.about`

## Connected to
- **owned-by:** [site-content-store](site-content-store.md)
- **joins:** [about](../pages/about.md)

## If you change this
- **Hits:** the About card
- **Does not hit:** Credits display rules (in about.html code)

## Surfaces
| Surface | Role |
|---|---|
| editor About tab | writes |

## See
- Source: [cms.js](../../../cms.js) (`cmsNormalize`)
