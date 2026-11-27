# Design skills adaptation — verification notes (2026-11-10)

Same job as the Dumble 12-skills adaptation (2026-11-09): inspect each one, install/adapt what fits, reject the rest with a stated reason, verify what was installed actually works here. $0 spent, no accounts created. Node v24.22.1, Python 3.12.3. Work done sequentially; the speedy_devv breakdown coordinator (fe5919a5) was running rea-video on the same box, so no heavy render/transcription ran in parallel with it.

Upstream sources live in `~/workspace/tools/` (benjitaylor-skills, impeccable, dimensional-drawing, oil-ui, emilkowalski-skills, taste-skill, brand-identity, awwwards-mcp). Installed/adapted skills live in `~/workspace/custom-skills/`.

## Verdicts (one line each)

| # | Skill | Verdict | Repo (resolved) |
|---|---|---|---|
| 1 | Stageshow (@benjitaylor) | **ADAPT** — faux product-UI stills/bento grids for video product shots; reframed for 9:16, filmed via chrome-headless-shell | https://github.com/benjitaylor/skills (skill `stageshow`, MIT, v1.1.1) |
| 2 | Impeccable (@pbakaus) | **ADAPT** — deterministic detector as QA gate + design vocabulary; telemetry off; Inter rule exempted for video captions | https://github.com/pbakaus/impeccable (Apache 2.0, v4.8.2, 106K stars) |
| 3 | Dimensional Drawing (@enesozturkdev) | **ADAPT** — monochrome spec sheets as evidence/diagram beats; rendered via Playwright Firefox; motion companion included | https://github.com/enesozturk/dimensional-drawing (MIT) |
| 4 | Oil UI (oil-oil) | **ADAPT (direction layer only)** — 3 direction cards, grey-first, independent review; Pro upsell + update-check + image credits stripped | https://github.com/oil-oil/oil-ui (v0.33.2, MIT) |
| 5 | Emil Kowalski's skills | **ADAPT (decision framework only)** — frequency test, purpose, easing, durations, review-table format, translated to video frames | https://github.com/emilkowalski/skills (19 skills; core: emil-design-eng, animate, review-animations) |
| 6 | Taste Skill (@Leonxlnx) | **ADAPT (dials + variety rules only)** — the three dials + "never two beats share a layout" + one dealt moment; website-builder machinery rejected | https://github.com/Leonxlnx/taste-skill (v2.5.1) |
| 7 | Brand Identity (@fatihaydost) | **ADAPT** — logo + type + palette as one mechanism, measured colour; compacted from a 16–20-turn flow; browser renders blocked here (see gaps) | https://github.com/fatihaydost/brand-identity-skill (MIT — NOTE: the repo is `brand-identity-skill`, NOT `brand-identity`; the `brand-identity` path 404s and git prompts for credentials) |
| 8 | Awwwards MCP (@INSANE0777) | **NOT INSTALLED** — server builds and lists tools, but reference-pull calls hang in this environment; and there is no Claude Code CLI here to run `claude mcp add` | https://github.com/INSANE0777/Awwwards-mcp (v1.18.0, MIT) |

No skill was rejected outright as useless — 7 of 8 installed/adapted (3 as full copies with adaptation headers, 3 as distilled rewrites, 1 as a partial). The 8th (Awwwards MCP) is the only non-install, for environment reasons, not quality reasons.

## Per-skill evidence

### 1. Stageshow — ADAPTED
- Installed: `~/workspace/custom-skills/stageshow/` (3.1M, full copy minus node_modules; SKILL.md + references + kit + examples + scripts). Adaptation header added: 9:16 reframing, chrome-headless-shell filming, our bans.
- Tests: `npm install` (76 packages, 8s) + `npm run typecheck` PASS. Dev server serves on `stageshow.localhost:1355`. Filmed the `hero-demo` gold still: `tests/stageshow-hero-demo.png` (44,970 bytes, md5 `db11183d3d8e6b7329d14ec1b0bd5ac9`), film output `no-issues-detected`, visually checked — browser window, "Maya's Dashboard", annotation markers 1–2, cursor, terminal satellite.
- Gotcha found: system Chrome (`/opt/meta-chromium/chrome`) will NOT start here — "Hatch WebGL domain policy is required for browser startup". Filming works with the Remotion chrome-headless-shell (`CHROME_PATH=$HOME/.remotion/chrome-headless-shell/linux64/chrome-headless-shell-linux64/chrome-headless-shell`).

### 2. Impeccable — ADAPTED
- Installed: `~/workspace/custom-skills/impeccable/` (2.3M, the `.claude/skills/impeccable/` distribution: SKILL.md + reference/ + scripts/). Adaptation header added: detector-as-QA-gate, telemetry off, Inter exception, Modes mapping.
- Tests: detector runs from its new home on a deliberate slop page (`tests/slop.html`, md5 `d93b671e23987cf3176cfeb569c2f616` — purple gradient hero, Inter everywhere, nested cards, grey text on colour): **10 anti-patterns found** — gray-on-color, low-contrast 1.4:1 and 2.3:1, icon-tile-stack, overused-font (Inter), nested-cards ×2, ai-color-palette. Telemetry set OFF (`~/.impeccable/config.json`, verified).
- Conflict recorded: the detector flags Inter as overused. Our video captions are LOCKED to Inter 800 by Abhiram's one-caption-system rule — the detector's font rule applies to web/artifact UI only, never to video captions.
- Note: our existing `local-frontend-design` skill IS Anthropic's frontend-design skill — the base Impeccable grew out of. Impeccable is an upgrade (24 commands + deterministic detector + hooks), not a duplicate.

### 3. Dimensional Drawing — ADAPTED
- Installed: `~/workspace/custom-skills/dimensional-drawing/` (120K: drawing skill + `motion/` subfolder with dimensional-drawing-motion). Adaptation header added: 9:16 framing as a diagram layer on a solid stage, Firefox render, motion-skill caveat (Remotion/GSAP untested by the author).
- Tests: rendered the bundled `card-sheet.html` example with Playwright Firefox at 1800px: `tests/dim-card-sheet.png` (314,255 bytes, md5 `0fb39418214e859d2b830bf017e1ac50`), visually checked — title block, notes, shadow envelope, exploded view, plan view, radius details, variable tables, all correct.
- Companion to the anatomy skill: dimensional-drawing when the beat wants a spec sheet, anatomy when it wants the machine itself.

### 4. Oil UI — ADAPTED (direction layer only)
- Installed: `~/workspace/custom-skills/oil-directions/SKILL.md` (distilled, 46 lines, English). Upstream is a full website-design workflow written in Chinese; only the direction layer was taken: north star → grey structure → 3 direction cards → independent review → verify against the real render.
- Stripped deliberately: the Pro upsell prompts (oil-ui-pro is paid — the skill tells the agent to pitch it once per conversation), the `check_update.sh` version-check phone-home, the `oiloil-image.mjs` credit system (not available here; images come from asset-hunter instead).
- Tests: ran the direction workflow on meme-page v3 → `tests/oil-meme-v3-directions.md` (md5 `622ffa43f5ea45bbbf4905d127c95fda`): 3 cards (A broadsheet shout — recommended, B field + voice, C annotated margin) with dials noted. This is the v3 engine; Abhiram picks A/B/C.

### 5. Emil Kowalski — ADAPTED (decision framework only)
- Installed: `~/workspace/custom-skills/emil-motion/SKILL.md` (distilled, 78 lines). Taken: the 4-question framework (should it animate → purpose → easing → duration), the frequency table, custom easing curves, the sub-300ms rule, springs-as-damping-ratio, never-scale-from-0, origin-aware popovers, interruptibility, and the Before/After/Why review-table format. Translated to video: durations in ms AND frames at 30fps, Remotion `spring()` / GSAP seekable timelines.
- NOT installed as separate skills: `animate` (recipes), `review-animations` (full audit method), `animation-vocabulary` — their rules are folded into this file; the repo stays in `~/workspace/tools/emilkowalski-skills/` (19 skills total).
- Tests: audited the AI-bubble video's motion against the framework → `tests/emil-audit-ai-bubble.md` (md5 `00cbdd2a25513d7b0fe01c5ec4456edc`): 3 findings — storyboard names no easing per move; per-shot camera drift must be labelled AMBIENT (it passes the frequency test only as ambient motion under 5% travel); "slide" used twice but not consecutively (OK, noted). Transitions, hero-move discipline, and no-ease-in already compliant.
- Note: our video-design-system already has easings/durations/springs from Florence's Motion Lab. Emil's addition is the DECISION GATE ("should it animate at all") and the review format — not the numbers.

### 6. Taste Skill — ADAPTED (dials + variety rules only)
- Installed: `~/workspace/custom-skills/taste-dials/SKILL.md` (distilled, 43 lines). Taken: the three dials (`DESIGN_VARIANCE` / `MOTION_INTENSITY` / `VISUAL_DENSITY`, baseline 8/6/4), dial inference, "never two beats share a layout", "one dealt moment per video", "one idea per shot", equal edges, real photographs, no caption under any image.
- REJECTED (the machinery, not the ideas): the website-builder scripts (`start.mjs` deal, `inspect.mjs` Chrome gate, finish gate) build 1440px company websites — wrong medium for 9:16 video. The deal scripts were still verified working here: `start.mjs deal --page tech` dealt 3 palettes (white-signal-red, paper-grey-brass, soot-pale-lime) + 3 type pairings (IBM Plex Sans, Archivo, Manrope) with rationale. The repo stays in `~/workspace/tools/taste-skill/` if a website is ever needed.
- Tests: dials applied to the Fable 5.2 video → `tests/taste-dials-fable.md` (md5 `03f1007e112b491ce29797e3143c6103`): variance 7 / motion 5 / density 6, 7-beat layout-variety table, beat 7 (AA verdict) as the dealt moment.
- Note: the upstream's shader grounds and scroll scenes for tech pages are BANNED here (upload-77 static-background rule) — the dials never override that.

### 7. Brand Identity — ADAPTED
- Installed: `~/workspace/custom-skills/brand-identity/` (4.4M, full skill folder: SKILL.md + references/ + scripts/ + templates/ + assets/). Adaptation header added: compact flow for channel/poster scale, gaps, colour-must-be-measured rule, our bans.
- Tests: `brand.py check` — fontTools + brotli OK; `brand.py init "Testbrand"` created a working folder (`tests/brand-identity/testbrand/` with brief.json, sets.json, sets/A + sets/B identity.json); `brand.py fonts search --class sans` returned 757 families with metrics (weight ranges, x-height, contrast).
- Gaps (verified, not assumed): `uharfbuzz` + `pathops` MISSING (kerned wordmark outlines, boolean shapes — install via the venv line `check` prints if a wordmark needs them); NO Chrome-family browser found by `check` (renders need Chrome/Edge/Brave; system Chrome is policy-blocked, chrome-headless-shell is not detected) — `logos`/`build` renders that need a browser will fail here until a browser is wired. `init` + `fonts search` work today.
- Resolution of the truncated URL: the real repo is `fatihaydost/brand-identity-skill`. The pasted `github.com/fatihaydost/br…` does NOT resolve to `brand-identity` — that path 404s (git prompts for credentials on a missing repo). Found via the GitHub users API repo list.

### 8. Awwwards MCP — NOT INSTALLED
- Source: `~/workspace/tools/awwwards-mcp/` (v1.18.0, MIT, Node ≥22.13). `npm install` (82 packages) + `npm run build` (tsc) PASS. MCP server starts over stdio: `initialize` OK, `tools/list` returns the full tool set, `list_categories` returns real data (195 filters, 27 colours) from the local index (522 sites in `~/.awwwards-mcp/cache.db`, built by a previous session on 2026-11-09).
- **Blocker 1 — reference-pull calls hang:** `search_sites` never returned in 3 attempts (60s, 90s, 150s timeouts — exit 124 on the last), with and without filters, with and without the index lock cleared. `get_site_details` also never returned in 60s. awwwards.com itself IS reachable (200 in 4s), so this is not a network block — the hang is inside the server's live top-up/fetch path. Each killed run orphans an `index:lock` row in the SQLite cache (30-min stale window; cleared manually twice; the lock pid was dead both times).
- **Blocker 2 — no MCP host here:** there is no `claude` CLI in this environment (`which claude` → nothing), so the install command `claude mcp add awwwards -- npx -y awwwards-mcp` cannot run. Muse has no MCP-server config slot for this.
- **What works instead:** the local index is queryable directly — `sqlite3 ~/.awwwards-mcp/cache.db "SELECT slug, title FROM sites …"` returns real award-winning sites, and `list_categories` works through the MCP server. The skill's reference-pulling workflow (search → details → structure → motion DNA → rebuild) cannot run end-to-end here until the search hang is fixed upstream or a host exists.
- Verdict: evaluated, not installed. Do not retry the `claude mcp add` path; if Abhiram wants Awwwards references, the honest route is direct SQLite queries against the cached index + the existing reference library.

## Meme-page coverage map (the three areas from upload-55)

| Area | Covered by | How |
|---|---|---|
| **Typography** | brand-identity | Type pinned per set (display carries the voice, text carries the reading; variable axes pinned; OFL fonts preferred; `fonts search`/`fonts audit` measure real families) + oil-directions (type is part of each direction card) + taste-dials (type pairing is a dealt decision) |
| **Colour psychology** | brand-identity | Palette built WITH the type and logo as one mechanism; colour = hue + chroma + lightness + ground; every colour claim measured (contrast, colour-blindness) or labelled judgement; the reflex test ("would I propose this for another brand?") kills generic palettes |
| **Layout / design** | taste-dials + oil-directions | Dials (variance/motion/density) + "never two sections share a layout" + "one dealt moment"; oil-directions' grey-first structure + 3 direction cards + independent review |

**All three areas are now covered.** What is still missing for the meme-page v3 rebuild:
1. **Abhiram's pick** — the 3 direction cards exist (`tests/oil-meme-v3-directions.md`); he picks A/B/C. Nothing builds before the pick.
2. **The exact wording of the two example posts** — still unconfirmed (asked twice, unanswered). No real posts until he types them.
3. **A browser for brand-identity renders** — `logos`/`build` contact sheets need a Chrome-family browser; the Canva path (v1/v2 were built in Canva) works around this today.
4. **uharfbuzz + pathops** — only if a wordmark with kerned outlines / boolean shapes is needed; install on demand, not now.

## Wiring done
- `~/workspace/custom-skills/video-design-system/SKILL.md` — new "Design skills in this stack" section pointing at all 7 installed skills, with the rule that they adapt to the video rules, never override them.
- `~/workspace/content-creation/meme-page/MEME-PAGE-IDEA.md` — new "v3 — the three design skills are installed" section with the coverage map pointer and the next step (pick A/B/C).
- Dev server stopped after the stageshow test (no stray processes left running).

## Test evidence index (all under `tests/`)
- `slop.html` (md5 `d93b671e23987cf3176cfeb569c2f616`) — Impeccable detector input; 10 findings.
- `dim-card-sheet.png` (314,255 bytes, md5 `0fb39418214e859d2b830bf017e1ac50`) — dimensional-drawing render, visually checked.
- `stageshow-hero-demo.png` (44,970 bytes, md5 `db11183d3d8e6b7329d14ec1b0bd5ac9`) — stageshow film, visually checked.
- `oil-meme-v3-directions.md` (md5 `622ffa43f5ea45bbbf4905d127c95fda`) — 3 meme v3 direction cards.
- `emil-audit-ai-bubble.md` (md5 `00cbdd2a25513d7b0fe01c5ec4456edc`) — motion audit table.
- `taste-dials-fable.md` (md5 `03f1007e112b491ce29797e3143c6103`) — dials on the Fable target.
- `awwwards-search.json` (2,180 bytes — initialize response only; the search call never returned), `awwwards-search2.json` (same), `awwwards-cat.out` (md5 `59b77ee37f72f4f8d3807a842e6f51ae` — list_categories, 195 filters).
- `brand-identity/testbrand/` — `brand.py init` output (brief.json, sets.json, sets/A + sets/B).
- `stageshow-dev.log`, `awwwards-index.log`, `awwwards-stderr.log` — run logs.
