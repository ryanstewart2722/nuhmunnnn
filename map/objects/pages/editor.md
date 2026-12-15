---
type: page
cluster: pages
universe: live
status: verified
entity: admin.html
description: The editor / CMS (admin.html at /admin): tabs for Case Studies, Project view, Product view, Home, About
---

# Editor (`admin.html`, at `/admin`)

Where Naman (and Ryan) change the site. Also called the CMS or "the backend".

## Why this shape
Everything edits one JSON object (`SITE`), saved as a **draft** and copied to **published** on Publish, so nothing goes live by accident.

## Shape
- Tabs: Case Studies, Project view, Product view, Home, About: `admin.html:258`
- Sign-in is two steps: email first, then the password, or (first time) **Set password** with the setup code. Only emails in the `editors` table get past step 1; the editor never creates accounts and Supabase sign-ups are off. Database side: [supabase/editor-signin.sql](../../../supabase/editor-signin.sql) (`editor_status`, `editor_set_first_password`, `editor_mark_password_set`). Email links still work but Supabase's built-in email only sends a few per hour
- Each signed-in editor sets their own password with the **Set password** button: `admin.html:1342`
- `/admin?view=1`: view-only, shows the live (published) content with no sign-in; nothing saves: `admin.html:398`
- Save draft / Publish / Discard write `site_content` rows: `admin.html:357`, `admin.html:361`, `admin.html:365`
- Uploads to the `media` bucket: `admin.html:371`
- Block types offered: `admin.html:617` (`TYPES`)
- Live preview = the real page in an iframe with `?draft=1`: `admin.html:676`
- Hide a case study without deleting it: `admin.html:749`
- `/admin?local=1` uses the local dev server instead of Supabase: `admin.html:376`

## Connected to
- **owns:** writes to [site-content-store](../content/site-content-store.md)
- **joins:** every page (previews them), [content-loader](../shared/content-loader.md)
- **looks-like-but-is-not:** the Supabase dashboard (that's the database itself)

## If you change this
- **Hits:** what Naman can edit; shape of saved content (pages must still read it)
- **Does not hit:** the live site until someone publishes

## Surfaces
| Surface | Role |
|---|---|
| Naman, Ryan (desktop) | write |

## See
- Source: [admin.html](../../../admin.html)
- Process: [publish-content](../../processes/publish-content.md)
