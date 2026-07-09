# Handoff — Changes from Naman's Session

## For Ryan's Claude Code session: read this whole file first

This document describes every change made to this site since the commit `9262db4`
("site: add 12px glass circle cursor globally across all pages") — the point where
Naman's working session (a separate clone of this repo) branched off from your copy.

**How to use this doc:**
1. Read the whole thing first so you have full context before touching anything.
2. Walk Ryan through the summary below in plain language and confirm he wants to proceed.
3. Apply the changes **one at a time, in the order listed** (later ones sometimes touch
   code introduced by earlier ones). After each change, pause and ask Ryan to check it in
   his own browser before moving to the next — don't batch multiple changes and then test
   at the end.
4. Several values throughout are explicitly marked as **placeholders** — first guesses
   that were never fully tuned. Point these out to Ryan as you go; he may want to adjust
   them by feel rather than treat them as final.
5. If anything here doesn't match what you find in the actual code (different line
   numbers, missing elements, function names that don't exist), stop and describe the
   discrepancy rather than guessing and patching around it.

**Files touched across this whole set of changes:** `products.html`, `index.html`,
`flaus-project.html`, `pax-project.html`, and a new file `page-transition.js`.

---

## Summary of changes (in apply order)

1. Cursor system rebuild on the Work page (double-cursor bug, click-matches-cursor model, dead-zone gap clicks, keyboard-nav staleness, frame cursor behavior, pixel-alpha hover detection)
2. Stale text-selection highlight fix (Work page grid titles)
3. Bottom fade/blur effect ported to the Work page (catalogue + Project view)
4. Sidebar info panel rebuilt as a continuous scroll-scrubbed "openness" value (Flaus/Pax project pages)
5. Arrow cursor now rotates smoothly between directions instead of swapping characters
6. Site-wide cursor morph — the small dot cursor smoothly grows into a text pill instead of hard-swapping between two separate elements
7. Page-to-page transition system (new shared file, `page-transition.js`)
8. Bugfix: browser back-button grey screen (bfcache issue in the transition system)
9. Bugfix: Project-view flash-of-wrong-content on page load

---

## Change 1 — Cursor system rebuild (Work page, zoomed-in object view)

**PROBLEM:** Hovering/clicking a product in the zoomed-in single-object view was unreliable: the custom cursor sometimes showed alongside the real OS pointer at once (double-cursor), a fast double-click could accidentally launch a case study even when the cursor was showing "back out" (×), dead-end products (no case study) did nothing on click instead of backing out like everything else, and the cursor could freeze on stale info if the mouse stopped moving right as you zoomed in/out. Separately, clicking anywhere in the gap between grid cards did nothing instead of zooming into the nearest card, and the "View Project" cursor could trigger over empty transparent space around a product image rather than the actual visible object.

**FIX:** Click behavior now always matches whatever cursor is currently visible — no separate hit-testing, no timers. The `×` cursor means "back to the grid" everywhere, including dead-end products. A real invisible `<a>` link sitting on top of each product (which could still fire its own navigation even when the intent was to back out) is now explicitly blocked via `e.preventDefault()`. The cursor re-checks itself shortly after zooming in/out even if the mouse never moves, instead of freezing on stale state. The catalogue grid's click-to-zoom now zooms into the *nearest* card even when the click lands in a gap. Pixel-level alpha hit-testing (`isOverOpaquePixel`, `preloadAlphaMasks`) restricts "View Project" to the actual visible product pixels plus a small fuzzy margin, with the gap/title-text area below each image also counting as part of the same hoverable unit (some product PNGs have transparent padding baked into the file itself). The gray frame (`#bl`/`#br`/`#nav`/`#footer`) now shows the custom circle cursor over empty space but the native pointer over actual links (Work/About/party-toggle) — controlled by a shared `NATIVE_CURSOR_SELECTOR` constant.

**Placeholders to know about:**
- `PILL_DELAY_MS` (200ms) — normal hover-intent delay before the pill appears. Confirmed working, no need to touch.
- `ZOOM_IN_PILL_DELAY_MS` (350ms) — longer delay specifically right after zooming into a card, giving a beat before a real click can navigate.
- `ALPHA_FUZZ_PX` (10) and `ALPHA_THRESHOLD` (10) — pixel-alpha hit-test margin/sensitivity.
- `TITLE_ZONE_START_FRAC` (0.6) — fraction of the image's own height below which hovering always counts as "over the object" (no pixel check needed). This may need per-image tuning if some products have much more transparent padding than others.

**PROMPT FOR RYAN:**
Before making changes, confirm your understanding, state your plan, and give an honest assessment of how likely this is to succeed given your copy of the codebase.

In `products.html`, inside `updateCursor()` (the main mousemove handler) and the `clip.addEventListener('click', ...)` handler: implement click-matches-cursor-state logic (pill showing → navigate or back-out for confidential; `×` showing → always back out), call `e.preventDefault()` before deciding, remove the old geometry-only rejection in the catalogue click handler so gap-clicks zoom into the nearest card, add `preloadAlphaMasks()`/`isOverOpaquePixel()` for pixel-level hover detection using the focused card's *real* `getBoundingClientRect()` (not hand-computed math from `zoomLevel`/`GAP` — that repeatedly caused subtle bugs this session since it can silently drift from actual rendered layout), and add the `NATIVE_CURSOR_SELECTOR` constant (`'#view-toggle, #nav a, #party-toggle'`) used consistently everywhere cursor-exclusion is checked.

Verify by: zooming into a product with a case study and confirming the pill appears after ~200ms when hovering the object, the gap below it, and the title text; fast-double-clicking a product with a case study (should zoom in then immediately back out, never navigate); clicking a dead-end product (should back out, not sit inert); clicking in the gaps between grid cards (should zoom into the nearest card); hovering the Work/About nav links and empty frame space (links → native pointer only, empty space → custom circle, never both at once).

**DEPENDENCIES:** None.

---

## Change 2 — Stale text-highlight fix (Work page grid titles)

**PROBLEM:** Clicking into an object view then navigating back could leave earlier grid titles visually highlighted/selected, as if text had been selected during the click.

**FIX:** Added `user-select: none; -webkit-user-select: none;` to `.card-meta` (the title/year/client row) — it already existed on the cursor overlay elements but was missing from the actual card text.

**PROMPT FOR RYAN:** In `products.html`, find the `.card-meta` CSS rule and add `user-select: none; -webkit-user-select: none;` if not already present. Verify by click-dragging slightly on a grid title, navigating into an object and back, and confirming no lingering text selection highlight.

**DEPENDENCIES:** None.

---

## Change 3 — Bottom fade/blur port (Work page)

**PROBLEM:** The bottom-edge fade/blur effect used on the Flaus/Pax project pages didn't exist on the Work page's catalogue grid or Project view.

**FIX:** Ported the same `#scroll-blur` element/technique. Built with a mode switch so the *behavior itself* is undecided and easy to change: `SCROLL_BLUR_MODE` is either `'always'` (constant blur, current default) or `'scroll-pulse'` (fades in on scroll, fades back out after — closer to the original project-page effect). Hidden entirely in the zoomed-in individual object view; visible in the catalogue grid and Project view.

**Placeholders:** `SCROLL_BLUR_OPACITY` (0.6, used in `'always'` mode) and the whole set of `SCROLL_BLUR_*` constants used in `'scroll-pulse'` mode (intensity, max, decay/fade timing, min-delta). Not sure yet which mode reads better — worth trying both.

**PROMPT FOR RYAN:** In `products.html`, add the `#scroll-blur` element (matching the one already on `pax-project.html`/`flaus-project.html`) plus `setScrollBlurVisible()`/`pulseScrollBlur()` and the `SCROLL_BLUR_MODE` switch, called from `zoomToGallery()` (hide), `zoomToCatalogue()` (show), and `setPvMode(true)` (show). Verify the blur shows in both Product and Project views and disappears when zoomed into an individual object.

**DEPENDENCIES:** None.

---

## Change 4 — Sidebar scroll-scrub rebuild (Flaus/Pax project pages)

**PROBLEM:** The info sidebar (`#glass-card`) only had a binary open/closed click toggle — no connection to scroll position at all.

**FIX:** Rebuilt around one continuous `openness` value (0 = closed, 1 = open), recalculated every frame, driving `max-height`/opacity/pointer-events together so they're always in sync. Mapped to the *actual rendered* position/height of the hero block (`#m-hero`'s `offsetTop`/`offsetHeight` — not hardcoded pixel values), so it works regardless of viewport size. Critically: when scroll-driven, `openness` is set **directly** from the scroll formula every frame with no additional easing (since the page's own scroll position is already smoothed elsewhere — adding a second lerp on top just made it feel laggy/disconnected). Only the manual click-to-pin case eases (`OPENNESS_MANUAL_LERP`). Any scroll input clears the manual pin, handing control back to scroll. Removed a CSS `transition: max-height` that was fighting the continuous JS updates, and removed a binary `#glass-card:not(.open) #card-body { opacity: 0 }` rule that conflicted with driving opacity continuously.

Also: added `border-radius: 20px` to `#glass-card` (it already had glass styling — blur, translucency, border — just no rounded corners). Both Credits and Awards sections now default to **collapsed** (matching "You Might Also Like," which already defaulted collapsed) — click to expand.

**Known non-issue, intentionally left as-is:** if "You Might Also Like" is expanded and the sidebar's total content exceeds the visible area, the newly-revealed content can look cut off — it's actually reachable via the sidebar's own internal scroll (hidden scrollbar), just not obvious. An auto-scroll-into-view fix was tried and explicitly rejected as unwanted — left for Ryan to decide how (or whether) to address.

**Placeholders:** `OPENNESS_MANUAL_LERP` (0.06), `border-radius` (20px).

**PROMPT FOR RYAN:** In both `flaus-project.html` and `pax-project.html`, replace the binary `isOpen` toggle with the continuous `openness` model described above, hooked into the existing `tick()`/scroll-position system. Remove the CSS `transition: max-height` on `#glass-card` and the binary `#card-body` opacity rule. Add `border-radius: 20px` to `#glass-card`. Set Credits/Awards sections' `.s-body`/`.rot-x` to start with `collapsed`/`closed` classes, matching "You Might Also Like." Verify by scrolling down through the hero on both pages (sidebar should shrink smoothly in lockstep, fully closed by the next content block) and scrolling back up (should reopen proportionally), then clicking to manually pin open/closed and confirming a subsequent scroll releases the pin.

**DEPENDENCIES:** None.

---

## Change 5 — Rotating arrow cursor (Work page)

**PROBLEM:** The `+`/`×` cursor already rotated smoothly as one glyph, but the directional arrows (shown near grid edges in the zoomed view) swapped between different Unicode arrow characters (←↑→↓↖↗↘↙) — a browser can't animate between two different glyphs, so direction changes snapped instead of transitioning.

**FIX:** One arrow glyph (`↑`) now rotates via `transform` to represent all 8 directions, using shortest-path rotation (continuous, unwrapped degree tracking, `shortestRotationTo()`) so it never spins the long way around.

**Placeholder:** `#cat-cursor.arrow-mode { font-size: 26px; }` — the arrow glyph reads bigger than `+`/`×` at the same font-size, so it's reduced slightly; not fully tuned.

**PROMPT FOR RYAN:** In `products.html`, replace the `ARROW_CHARS` character-swap lookup with a single rotated glyph, tracking continuous rotation degrees (not wrapped to 0-360) so transitions always take the shorter path. Verify by hovering near different edges/corners of the zoomed view and confirming the arrow rotates smoothly between adjacent directions rather than jumping.

**DEPENDENCIES:** None.

---

## Change 6 — Site-wide cursor morph (dot → pill)

**PROBLEM:** The small circle cursor and the text pill ("View Project →" / "Confidential" / slideshow "Prev"/"Next") were separate DOM elements that hard-swapped via `display: none`/`block` — an instant cut, not a transition.

**FIX:** On the Work page, merged the dot and pill into one `#glass-cursor` element that smoothly resizes (width/height/padding) and fades/scales via CSS transitions between a 12px dot and a pill containing text — driven by `showGlassDot()`/`showGlassLabel()`/`hideGlassCursor()`. `index.html`, `flaus-project.html`, and `pax-project.html` got a lighter version of the same treatment: their existing text cursors now crossfade+scale against the glass dot via a shared `.visible` class instead of hard-swapping `display`. Also fixed: the pending pill now always lands at the mouse's current position instead of a stale one, and stopped flickering back to `×` while hovering steadily near a product's silhouette edge.

**Note for Ryan:** this was iterated on live and pushed already in the session that built it — if you (Naman) found it too large / off-center / jumpy in an earlier attempt, this is a rebuilt version with several follow-up fixes on top (flicker, tracking, timing). Worth checking fresh in the browser before assuming it still has the same problems.

**PROMPT FOR RYAN:** Apply the `#glass-cursor` merge in `products.html` (dot and pill are now one element — see `showGlassDot`/`showGlassLabel`/`hideGlassCursor`) and the lighter crossfade treatment (shared `.visible` class, CSS transition on opacity/transform) to the existing text cursors in `index.html`, `flaus-project.html`, `pax-project.html`. Verify by hovering into/out of a product on the Work page (should smoothly grow/shrink between dot and pill, not snap) and check the same crossfade on the home page's zone-hover cursor and the project pages' slideshow Prev/Next cursor.

**DEPENDENCIES:** None functionally, but review Change 1 first since it touches the same cursor-state code in `products.html`.

---

## Change 7 — Page-to-page transition system (new file: `page-transition.js`)

**PROBLEM:** Every page navigation on the site was an instant, jarring hard cut (`window.location.href`) — no transition at all.

**FIX:** New shared file `page-transition.js`, loaded on every page (`index.html`, `products.html`, `about.html`, `about-camera.html`, `emoji.html`, `flaus-project.html`, `pax-project.html`). Fades + blurs the current page out (`body.page-transitioning`), waits for that to finish, then navigates — timed to read as one continuous motion. Generically intercepts plain `<a href="...">` clicks site-wide so every nav link gets the transition without editing each tag by hand; pages with their own custom click handling (like `products.html`'s cursor-driven clicks) call `e.preventDefault()` themselves first, so this script skips those via `e.defaultPrevented` instead of double-handling. Exposes `window.goTo(url)` for any custom navigation call sites to use directly.

**Placeholder:** `DURATION_MS` (320ms) — the fade/blur duration, not fully tuned.

**PROMPT FOR RYAN:** Add `page-transition.js` (full contents in the repo) and a `<script src="./page-transition.js"></script>` tag near the end of `<body>` on every page. Verify by clicking between pages and confirming a smooth fade+blur transition instead of an instant cut, on both plain `<a>` links and any custom click-driven navigation (e.g. products.html's product cards).

**DEPENDENCIES:** None, but see Change 8 immediately below — don't ship this without it, the bfcache bug is a real regression on its own.

---

## Change 8 — Bugfix: grey screen on browser back-button (bfcache)

**PROBLEM:** After Change 7 shipped, using the browser's back button to return to a previous page could show a plain grey screen instead of the actual page content.

**ROOT CAUSE:** `goTo()` adds `page-transitioning` (opacity 0, blurred) to `<body>` before navigating away. Many browsers restore a previous page instantly from back/forward cache (bfcache) instead of reloading it — coming back frozen in the exact DOM state it left in, still blurred/invisible, since a bfcache restore never re-runs the script that would otherwise fade it back in.

**FIX:** Added a `pageshow` listener checking `event.persisted` (true specifically on a bfcache restore) that forces `page-transitioning` off immediately when detected.

**PROMPT FOR RYAN:** In `page-transition.js`, add: `window.addEventListener('pageshow', function(e) { if (e.persisted) document.body.classList.remove('page-transitioning'); });`. Verify by navigating to a new page, then using the browser's actual back button (not a link) — the previous page should reappear immediately, not stay grey/blurred.

**DEPENDENCIES:** Requires Change 7 to already be in place.

---

## Change 9 — Bugfix: Project-view flash on page load

**PROBLEM:** Loading the Work page briefly flashed the zoomed-out catalogue/object view before settling on Project view (the actual default).

**ROOT CAUSE:** Project view is the default, but its overlay (`#pv-overlay`) uses a 0.4s opacity fade to appear. Since the canvas sits directly underneath it in the DOM, that fade-in window let the canvas show through semi-transparently for a moment.

**FIX:** The very first time the overlay appears (page load only) it's applied instantly with the transition temporarily disabled for that one frame (`pvOverlayShownOnce` flag). Subsequent user-triggered toggles between Object/Project still fade normally.

**PROMPT FOR RYAN:** In `products.html`'s `setPvMode()`, add a `pvOverlayShownOnce` flag; on the first call where `on` is true, set `overlay.style.transition = 'none'`, add the `visible` class, force a reflow (`overlay.offsetHeight`), then clear the inline transition override. Verify by hard-reloading the Work page several times and confirming no flash of the object/catalogue view before Project view appears.

**DEPENDENCIES:** None.

---

## After all changes are applied

Once everything above is in place and Ryan has confirmed each one works on his copy, let him know this document was generated from a real diff between his original commit and the final state of Naman's session — if anything looks inconsistent with what's actually in his repo, that's a sign his copy has diverged somewhere along the way and worth flagging back rather than silently reconciling.
