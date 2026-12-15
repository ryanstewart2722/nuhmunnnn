# How to walk and keep the map

## Walk
1. Start at [AGENTS.md](AGENTS.md). For a change, go to [effects/CONTEXT.md](effects/CONTEXT.md).
2. Open only the notes named. Each note says what it is, why, where in the code, and what a change **Hits / Does not hit**.
3. Follow the **See** link to the real file. If the code and a note disagree, the code wins: fix the note.

## Labels (`universe:` in each note)
- **live**: in use on the site. Build against these.
- **leftover**: still in the folder, not the main path (old pages, redirects). Touch only if asked.
- **ghost**: named but not wired up. Don't build against these.

## Keep it fresh (run from the site folder)
- After adding or changing notes: `python3 -I map/_tools/index.py map/objects/pages map/objects/shared map/objects/content`
- Check every link still works: `python3 -I map/_tools/links.py map`
- Rebuild the picture: `python3 -I map/_tools/links.py map --graph map/graph.jsonl && python3 -I map/_tools/viz.py map/graph.jsonl -o map/viz.html`

A note is `status: verified` only with a date, a commit and line citations. Otherwise `stub` or `stale`.

## Not on the live site
`map/` is listed in `.vercelignore`, so it never deploys.
