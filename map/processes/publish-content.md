---
type: process
status: verified
description: Editor saves a draft, Publish copies it to the published row, live pages read it on next load
consumes: [../objects/pages/editor.md]
produces: [../objects/content/site-content-store.md]
---

# publish-content

Naman's edits go from draft to live without a code push.

## Input → Movement → Output
Edits in the editor save to the `draft` row. Publish copies the whole draft to the `published` row. Live pages read `published` on their next load: no deploy needed.

## Why this shape
Content changes never need git or Vercel, so Naman can't break code by editing.

## Steps
1. Sign in with an email link: `admin.html:332`
2. Edits save the draft: `admin.html:357`
3. Publish writes `published`: `admin.html:361` (Discard copies published back over the draft: `admin.html:365`)
4. Pages load it: [load-content](load-content.md)

## If you change this
- **Hits:** what's live; the editor's buttons
- **Does not hit:** page code, git, Vercel

## Surfaces
| Surface | Role |
|---|---|
| Naman, Ryan | run it |

## See
- Objects: [editor](../objects/pages/editor.md), [site-content-store](../objects/content/site-content-store.md)
- Source: [admin.html](../../admin.html)
