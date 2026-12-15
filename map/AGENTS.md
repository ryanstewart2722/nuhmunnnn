# Naman Nanda site map

A map of the site's parts, so anyone (or any agent) can see what each part is and what else moves before changing it. The site code stays the source of truth; these notes point at it.

## Where things live

| Folder | What it holds |
|---|---|
| [objects/pages/](objects/pages/_index.md) | one note per page a visitor or editor opens |
| [objects/shared/](objects/shared/_index.md) | scripts and rules several pages share |
| [objects/content/](objects/content/_index.md) | the editable content and where it's stored |
| [processes/](processes/CONTEXT.md) | how things move: editing → publishing, page load, going live |
| [effects/](effects/CONTEXT.md) | "I'm changing X: open these notes first" |
| [_meta/schema.md](_meta/schema.md) | note types and the live / leftover / ghost labels |
| `_templates/`, `_tools/` | blank note starters; scripts (links, index, picture) |

## Route by task

| If | Go to |
|---|---|
| about to change anything | [effects/CONTEXT.md](effects/CONTEXT.md), then the notes it names |
| "what is X?" | the cluster index above, then one note |
| "how does content get from the editor to the site?" | [processes/publish-content.md](processes/publish-content.md) |
| finished a change | update the notes it touched, then run the checks in [CONTEXT.md](CONTEXT.md) |
| want the picture | open `map/viz.html` in a browser (rebuild: see [CONTEXT.md](CONTEXT.md)) |

## Names that disagree

Work page = `products.html`. Object view / Product view = the zoomed grid on that page. Project view = the other mode of the same page. Case Studies (editor) = project pages = `project.html` at `/p/<slug>`. Editor / CMS / backend = `admin.html` at `/admin`.

## The one rule

Read the notes a change hits before making it; update them after.
