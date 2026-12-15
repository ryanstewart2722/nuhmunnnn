---
type: shared
cluster: shared
universe: live
status: verified
entity: index.html
description: Sitewide look: the four fixed grey strips, ABC Areal font, and image/text rules
---

# Frame, font and look rules

Not one file: rules every page repeats in its own `<style>` (there's no shared CSS file).

## Why this shape
The grey frame is the site's signature. Each page carries its own copy, so a change has to be made on every page.

## Shape
- Four fixed grey (`#D9D9D9`) strips: `#bl` / `#br` 15px sides, `#nav` / `#footer` 28px top/bottom. Visible on every screen size; never hidden in media queries. e.g. `index.html:52`, `about.html:52`
- Font: ABC Areal, from [fonts/ABCArealSuperfamilyVariable.woff2](../../../fonts/ABCArealSuperfamilyVariable.woff2), `@font-face` at the top of each page, e.g. `index.html:15`
- Image rules (Ryan's memory note `feedback_image_rules`): every image crops to its block's shape (only Behind the Scenes keeps its own); transparent PNGs on white, never grey; no paragraph indents; long captions scroll sideways

Exact frame CSS (moved here from CLAUDE.md):
```css
#bl { position: fixed; top:0; left:0; bottom:0; width:15px; background:#D9D9D9; z-index:950; pointer-events:none; }
#br { position: fixed; top:0; right:0; bottom:0; width:15px; background:#D9D9D9; z-index:950; pointer-events:none; }
#nav    { position: fixed; top:0; left:0; right:0; height:28px; background:#D9D9D9; z-index:200; }
#footer { position: fixed; bottom:0; left:0; right:0; height:28px; background:#D9D9D9; z-index:200; }
```
with `<div id="bl"></div>` and `<div id="br"></div>` in each page's body.

## Connected to
- **joins:** every page

## If you change this
- **Hits:** every page separately: index, products, project, about, admin (and the leftovers)
- **Does not hit:** content

## Surfaces
| Surface | Role |
|---|---|
| every page | repeats it |

## See
- Source: the `<style>` block at the top of each page
