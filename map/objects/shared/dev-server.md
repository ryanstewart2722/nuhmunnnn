---
type: shared
cluster: shared
universe: live
status: verified
entity: server.js
description: server.js: the local preview server (port 8090) and local-mode editor saving
---

# Local dev server (`server.js`)

Runs the site on your computer for previews. Not used on the live site.

## Why this shape
Lets the editor save to files with `/admin?local=1` when Supabase isn't wanted.

## Shape
- Port 8090: `server.js:5` (preview uses [.claude/launch.json](../../../.claude/launch.json))
- `/api/draft`, `/api/publish`, `/api/upload`: `server.js:46`. Publish writes `content/site.json` and `content/site.js`: `server.js:69`

## Connected to
- **joins:** [editor](../pages/editor.md) (local mode), [site-content-store](../content/site-content-store.md) (bundled copy)

## If you change this
- **Hits:** local previews only
- **Does not hit:** the live site

## Surfaces
| Surface | Role |
|---|---|
| Claude / Ryan previews | run it |

## See
- Source: [server.js](../../../server.js)
