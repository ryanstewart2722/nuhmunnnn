# Note types

| type | What it is | Lives in | Colour in the picture |
|---|---|---|---|
| page | a page a visitor or editor opens | `objects/pages/` | its own colour |
| shared | a script or rule several pages lean on | `objects/shared/` | its own colour |
| content | a kind of editable content and where it's stored | `objects/content/` | its own colour |
| process | a movement that actually happens: publish, page load, go live | `processes/` | its own colour |

page, shared and content notes are object cards, copied from `_templates/object.md` with `type:` set to their cluster, so the picture colours them apart.

Frontmatter: `type`, `cluster`, `universe` (live / leftover / ghost), `status` (stub / verified / stale), `entity` (the owning file), `description`.
