# Corrections — Meta Astryx (re-verified 2026-11-09, before scripting)

Three corrections to the task brief's "verified facts" — all from the primary source (GitHub README, facebook/astryx, read 2026-11-09):

1. **Repo is `meta/astryx` — the brief was right, my first correction was wrong.** The GitHub page crawl (Oct 27) and API both showed `facebook/astryx`, but the live repo page screenshotted 2026-11-09 shows `meta / astryx` with 17.6k stars: the repo was transferred from the `facebook` org to the `meta` org (the old URL redirects). Script/publish pack use `meta/astryx`.
2. **SEVEN themes, NOT ten.** The brief said 10 themes. The README (T1) says: "Seven ready-made, fully customizable themes (neutral, butter, chocolate, matcha, stone, gothic, y2k)". Secondary sources saying 10 appear to count default/dark variants. Script says "Seven themes" with the seven names on screen.
3. **Stars: 17,577 (Nov 9, 2026), NOT ~15,000.** GitHub API live check 2026-11-09 06:14 UTC: 17,577 stars, 1,381 forks. (The Oct 27 page crawl showed 13,769 — the count moved fast.) Script says "Seventeen thousand stars".

Confirmed as briefed (no change): announced June 18, 2026 (official blog "Introducing Astryx by Meta"); public beta; MIT licence; 150+ accessible components; React 19+; StyleX compile-time CSS engine; 8 years inside Meta; 13,000+ apps; CLI + MCP server for agents; `astryx manifest --json`.

One softening: the "180+ components" figure on ProductCool (Nov 7) is a T3 aggregator and conflicts with the README's 150+ — script uses the README's 150+.

**UPDATE (2026-11-09, after screenshots): the live official docs homepage (astryx.atmeta.com, screenshotted today) says "Over 180 components".** The README still says 150+. Both are official Meta sources; the docs site is the current one, so the script now says "a hundred and eighty" (c5 updated to the docs homepage as T1, README kept as second source). The homepage screenshot is the on-screen evidence.

**UPDATE (2026-11-09, creative pass — real CLI run):** ran the real CLI (`npx @astryxdesign/cli`, v0.7.11) — `component --list` prints "Components (174)" with records like `name: AlertDialog / import: @astryxdesign/core/AlertDialog`. The docs homepage says "Over 180 components" and the README says 150+ — three official counts that differ by counting method (CLI lists 174 named components; the homepage count is higher). The video keeps "a hundred and eighty" because that is the figure on the official docs homepage shown as on-screen evidence (the "Over 180 components" card). The S06 terminal now shows REAL CLI output (the AlertDialog record), never invented output.
