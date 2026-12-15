---
type: page
cluster: pages
universe: live
status: verified
entity: products.html
description: Work page (products.html): Object view grid + Project view, switched by the bottom pill
---

# Work (`products.html`)

The "Work" page. Two modes on one page, switched by the pill: **Object** view (a zoomable grid of products) and **Project** view (featured images placed on a 12-column grid).

## Why this shape
One page with two lenses on the same work, so switching is an animation, not a page load.

## Shape
- Object view items from `SITE.products`; a product links to a project only if that project exists and isn't confidential: `products.html:501`
- Project view items from `SITE.featured` (col/row/width from the editor): `products.html:518`
- Grid build / zoom: `products.html:707` (`buildGrid`), `products.html:853` (`zoomToGallery`), `products.html:888` (`zoomToCatalogue`)
- Mode pill `#view-toggle` (Project / Object): `products.html:481`
- Mobile: "−" zoom-out bubble `#m-zoom-out`: `products.html:480`
- Project links use `cmsProjectUrl(slug)` → `/p/<slug>`
- Names too long for their space scroll sideways (marquee, same motion as gallery captions), in every mode: `products.html:1728`
- Escape in Object view zooms back out to the grid (desktop: `zoomToCatalogue`; narrow screens: the zoom-out button). Does nothing in Project view or when already zoomed out.

## Connected to
- **owned-by:** [products](../content/products.md), [featured](../content/featured.md)
- **joins:** [project-page](project-page.md) (links into it), [content-loader](../shared/content-loader.md), [status-bar](../shared/status-bar.md), [page-transition](../shared/page-transition.md)
- **looks-like-but-is-not:** the editor's "Product view" / "Project view" tabs (they edit this page's data, they aren't this page)

## If you change this
- **Hits:** name scrolling (re-checks whenever a name's box changes size); both modes (shared grid + cursor code), mobile zoom bubble, the editor's Product/Project view previews
- **Does not hit:** project pages themselves; the homepage

## Surfaces
| Surface | Role |
|---|---|
| visitors | read |
| editor Product view / Project view tabs | write `SITE.products` / `SITE.featured` |

## See
- Source: [products.html](../../../products.html)
- Note: there is no minimap on the zoomed-in view. Ryan decided (2026-12-15) it's gone for good; don't add it back.
