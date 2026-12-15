---
type: content
cluster: content
universe: live
status: verified
entity: cms.js
description: Case studies: SITE.projects[slug] (title, info, blocks, card, hidden) and projectOrder
---

# Projects (Case Studies)

Each case study: title, year, client, description, credits, awards, `blocks` (the page layout), `card` (its Next Project card), `alsoLike`, `hidden`.

## Why this shape
Part of the one `SITE` object so the editor saves it in one go.

## Shape
- `SITE.projects / SITE.projectOrder`

## Connected to
- **owned-by:** [site-content-store](site-content-store.md)
- **joins:** [project-page](../pages/project-page.md), [work](../pages/work.md) (links), [featured](featured.md)

## If you change this
- **Hits:** case study pages, Next Project cards on other projects, Work page links
- **Does not hit:** the homepage

## Surfaces
| Surface | Role |
|---|---|
| editor Case Studies tab | writes |

## See
- Source: [cms.js](../../../cms.js) (`cmsNormalize`)
