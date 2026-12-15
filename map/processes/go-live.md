---
type: process
status: verified
description: Code goes live by git push of main in naman-nanda; Vercel project nuhmunnnn serves www.namannanda.com
consumes: []
produces: []
---

# go-live

How code changes (not content) reach www.namannanda.com.

## Input → Movement → Output
Commit on `main` in this folder, push to GitHub `ryanstewart2722/nuhmunnnn`, and Vercel deploys it to www.namannanda.com in about a minute.

## Why this shape
One copy goes live. Never deploy from `../portfolio_preview` (Naman's copy) or with `vercel deploy`: that once knocked work off the live site.

## Steps
1. Check locally (Ryan's `/deploy-check`)
2. Push `main` (if the saved token fails, push through `gh`: see Ryan's memory note `project-git-remote-token`)
3. Vercel builds; [.vercelignore](../../.vercelignore) keeps `map/` and notes off the site; [vercel.json](../../vercel.json) maps `/p/<slug>` and `/admin`
4. Check the live pages

## If you change this
- **Hits:** the live site
- **Does not hit:** content in Supabase (that's [publish-content](publish-content.md))

## Surfaces
| Surface | Role |
|---|---|
| Ryan / Claude | run it |

## See
- Source: [vercel.json](../../vercel.json)
