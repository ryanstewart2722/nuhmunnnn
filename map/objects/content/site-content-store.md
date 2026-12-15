---
type: content
cluster: content
universe: live
status: verified
entity: cms.js
description: Where content is stored: Supabase site_content draft + published rows, media bucket, and the bundled backup copy
---

# Content store

All editable content is one JSON object (`SITE`), kept in two rows: **draft** and **published**.

## Why this shape
Draft/publish lets Naman work without changing the live site. The bundled copy keeps the site up if Supabase is down.

## Shape
- Supabase project "Naman-Portfolio" (Naman's org; Ryan is Owner). Managed in the supabase.com dashboard, not through Claude's Supabase tool (that's connected to another account)
- Table `site_content`: rows `draft`, `published` (jsonb). Table `editors`: allowed emails. Bucket `media`: uploads (public read)
- Visitors can read `published` only
- Bundled backup: [content/site.js](../../../content/site.js) and [content/site.json](../../../content/site.json) (older than the database: Naman's edits live only in Supabase)

## Connected to
- **owns:** [projects](projects.md), [products](products.md), [featured](featured.md), [home-slides](home-slides.md), [about-content](about-content.md)
- **joins:** [editor](../pages/editor.md) writes, [content-loader](../shared/content-loader.md) reads

## If you change this
- **Hits:** every page's content
- **Does not hit:** page code. Editing `content/site.js` by hand doesn't change the live site while Supabase is up

## Surfaces
| Surface | Role |
|---|---|
| editor | writes |
| every page | reads published |

## See
- Source: [cms.js](../../../cms.js), [admin.html](../../../admin.html)
- Ryan's memory note `project_cms`
