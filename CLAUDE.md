# Naman Nanda Portfolio — Claude Working Instructions

Naman Nanda's portfolio. Vanilla HTML/CSS/JS, no framework, no build step. Content is edited in the editor at `/admin` (Supabase); code goes live by pushing `main`.

## Before starting ANY task

Always lead with a plan:
1. **What I'm going to do** — specific steps
2. **Likelihood of success** — honest assessment per step
3. **Alternatives** — flag if there's a simpler/safer approach I haven't considered
4. **Questions** — ask anything that would change the approach before touching code

Do this even for small changes. Skip it only if the user explicitly says to just go ahead.

## Site map: read before changing anything

`map/AGENTS.md` is the map of the site: every page, shared script and kind of content, and what a change hits. Before a change, open `map/effects/CONTEXT.md` and the notes it names. After a change, update those notes and run `python3 -I map/_tools/links.py map`. `map/` never goes live (`.vercelignore`).

## Always include a preview link

After every code change, include the relevant localhost link(s) (preview port from `.claude/launch.json`; the dev server is `server.js`, port 8090, or 56218 in preview):
- http://localhost:56218/index.html
- http://localhost:56218/products.html
- http://localhost:56218/p/flaus (case studies: `/p/<slug>`)
- http://localhost:56218/about.html
- http://localhost:56218/admin

## Files (detail in the map)
- `index.html` — homepage: `map/objects/pages/home.md`
- `products.html` — Work page (Object / Project view): `map/objects/pages/work.md`
- `project.html` — every case study at `/p/<slug>`: `map/objects/pages/project-page.md`
- `about.html` — about page: `map/objects/pages/about.md`
- `admin.html` — the editor: `map/objects/pages/editor.md`
- `cms.js`, `content/` — content loading and storage: `map/objects/shared/content-loader.md`
- `gallery.js`, `page-transition.js`, `status.js` — shared scripts: `map/objects/shared/`
- `flaus-project.html`, `pax-project.html`, `about-camera.html`, `emoji.html` — leftovers: `map/objects/pages/leftover-pages.md`
- No shared CSS file; each page has inline `<style>`

## Frame — all 4 gray strips, always fixed
Every page has `#bl`, `#br`, `#nav`, `#footer` in grey `#D9D9D9`, visible on ALL screen sizes. Never hide them in media queries. Exact CSS: `map/objects/shared/frame-and-font.md`.

## Gallery
Each page sets `window.GALLERY_IMAGES` before loading `gallery.js`. Always quote URLs in CSS background-image: `url("` + src + `")`, because file names have spaces. Detail: `map/objects/shared/gallery.md`.

## New case studies
Add them in the editor (`/admin` → Case Studies), not as new HTML files. `project.html` draws every one from content. (The old way, copying `flaus-project.html`, is retired: those files are now redirects.)
