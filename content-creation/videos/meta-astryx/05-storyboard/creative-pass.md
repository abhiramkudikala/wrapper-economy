# Creative-team pass — Meta Astryx (WORKFLOW.md step 6, done 2026-11-09 ~12:10 IST)

**Intake classification:** explainer — concept/product explainer, AI-explainer niche, v20 (@speedy_devv) style family. Style segregated by niche; no blending with other niches. House style base: `own-style.md` — cream paper + ink, one accent (orange #FF6416), Inter 800 word-synced captions with the active word on a solid accent box (LOCKED system), Anton hero, JetBrains Mono data, kinetic type + word-chip diagrams + stage flip at the twist, no brand name, no on-screen sources, camera movement in every shot, no AI video for temporal motion.

**Note on timing:** this pass ran while the full silent render was already in flight (the batch order is "do not stop"). Findings below are applied as fix-loop 1 where they land cleanly; anything that doesn't land is recorded as a gap, not forced.

## Per-beat pass

| Beat | Plot point | Verdict | Treatment |
|---|---|---|---|
| S01 hook (0–5.38) | One secret system, 8 years, 3 apps | Code-built motion graphics. The reveal is the wordmark + the app names landing on their words. Stock phone footage would dilute the "secret" — no video demanded. | Wordmark scale-pop (Camera push-in) + app pills popping on Facebook/Instagram/Threads. |
| S02 giveaway (5.38–9.96) | Meta gives it away | Storyboard-type concept: the announcement itself IS the evidence. Rebuilt card (rule 3), not a zoomed screenshot. No video demanded. | Rebuilt announcement card + "GIVEN AWAY. / TO AGENTS." kinetic hero. Orange wipe in. |
| S03 what it is (9.96–17.24) | 180 accessible components | **DEMANDS VIDEO — attempted, REJECTED on quality.** Recorded a real scroll of the components library (a11) but most preview cards were still blank grey boxes in the recording, so the static 180-card (a02, real badges/toggles/buttons/search) is stronger evidence. Card + count-up stand. | Real 180-card + count-up + REACT 19 / StyleX chips. |
| S04 scale (17.24–21.20) | Same kit, 13,000 apps | Diagram IS the argument (v20): one core node feeding three app tiles, count-up proves the number. No video demanded. | Core node pop + tiles staggered + 13,000 count-up. |
| S05 themes (21.20–27.22) | Seven themes, dark mode, no build plugin | **DEMANDS VIDEO — USED.** Real theme-switch recording (a10): the actual docs homepage flips light → dark, trimmed so the flip starts exactly on the spoken word "dark" (22.40). Chips stay as the name labels below the plate. | Real theme-switch video plate + 7 theme chips + DARK MODE / NO BUILD PLUGIN tags. |
| S06 twist (27.22–32.20) | CLI + MCP server | Storyboard-type concept: the terminal IS the story (agent's home). The command `astryx component --list` is real (README). **FIXED in the pass: the terminal now shows REAL CLI output** — ran `npx @astryxdesign/cli component --list` (v0.7.11) and used its real first record (`name: AlertDialog` / `import: @astryxdesign/core/AlertDialog`). The invented "180 components · ready" and "mcp server · ready" lines are gone. (Side note: the real CLI lists "Components (174)" vs the docs homepage's "Over 180" — different counts by counting method; the video keeps 180 because that is the figure on the official docs homepage shown as on-screen evidence; noted in `02-claims/corrections.md`.) | Real CLI output in the terminal + stage flip + zoom punch. |
| S07 agent flow (32.20–38.46) | Agent asks the CLI, gets a JSON manifest | Diagram IS the mechanism (v20 word-chip flow): AGENT → CLI → JSON, nodes popping on their words. No video demanded. | Node pops in sequence + "THE CLI IS THE DOCS" + real `astryx manifest --json` code card. |
| S08 JSON (38.46–44.54) | No hallucinated props | Storyboard-type concept: the manifest card filling line by line, then the stamp. Commands in the card are real (`init`, `search`, `component`, `build` — official CLI blog). No video demanded. | JSON lines fill + "JSON." hero + NO HALLUCINATED PROPS stamp slam. |
| S09 reception (44.54–49.46) | 17,000+ stars | Rebuilt repo card + count-up. The number IS the proof. No video demanded. | Rebuilt repo identity card + 17,000 count-up + as-of tag. |
| S10 question (49.46–53.60) | One question judges every system after this | Minimal by design — the question IS the visual. No video demanded. | Giant "?" + "ONE QUESTION" hero. |
| S11 answer (53.60–57.02) | Can an agent use it? | Hero question on the ink stage (pattern-interrupt echo). No video demanded. | "CAN AN AGENT / USE IT?" hero, stage flip. |
| S12 closer (57.02–62.07) | Handed agents the keys | Wordmark echo of S01 — the loop closes on the logo. No video demanded. | Wordmark + "THE KEYS TO / THE INTERFACE." hero. Orange wipe in. |

## Effects inventory (one per beat, no repeats in a row)
- Kinetic pop (hero words, every beat), count-up (S03/S04/S09), chip pops (S01/S04/S05), stage flip cream→ink (S06) + ink→cream (S07) + cream→ink (S11) + ink→cream (S12), orange wipe (S02/S07/S12), slide (S09), whip (S06/S11), stamp slam (S08), terminal typing (S06), node-flow pops (S07), JSON line fills (S08).
- Transitions used: cut, orange wipe, cut, slide, cut, whip, orange wipe, cut, slide, cut, whip, orange wipe — never the same twice in a row.

## Tools reality (per WORKFLOW.md — checked, not assumed; CORRECTED 2026-11-09 ~12:12 IST)
- **Built-in media video generation: BLOCKED for Abhiram's account in India (region restriction, verified 2026-11-09, lasting — DO NOT retry).** Veo API: dead (404s). Runway: NOT connected — not used, do not block on it. Meta Imagine: no access — not used.
- **Video where a beat demands it: REAL stock / B-roll footage only.** For Astryx: real screen recordings via Playwright Firefox (`recordVideo`) of the actual Astryx docs site — real footage, no generation needed for this topic. No AI-generated video used (also a house rule: no AI video for temporal motion; AI stills + Ken Burns only, and this video needs neither).
- Still images: real media first as always; **Canva generate-image (now connected) is the fallback for images only, never for video.**

## House-style compliance check (own-style.md)
- One accent (orange #FF6416) rationed to hero punchlines; colour code never breaks (cream = human/explainer, ink = agent/twist, blue only inside real Astryx assets).
- Captions: LOCKED system (Inter 800, top band, active word solid orange box, max 2 lines) — unchanged from midterms/Amazon/China/US-pause/labs.
- No brand name, no on-screen sources/credits (credits in publish pack only).
- No faces, no presenter; no AI video; every figure claim-verified (02-claims/claims.json, 10/10 verified).
- Camera movement in every shot (push-in 1.00–1.06+ per shot); nothing still > 1.2s (captions + camera drift).
- Hook in first 3s (wordmark + "8 YEARS." at 0.14s); re-hook at the midpoint (S06 twist at 27.22s, 44%).
