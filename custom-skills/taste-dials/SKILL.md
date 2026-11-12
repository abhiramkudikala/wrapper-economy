---
name: taste-dials
description: Three dials for layout variety, motion, and density — plus the variety rules that stop every video and poster looking the same. Use when a storyboard, poster, or page feels templated, when two beats/sections share a layout, or when deciding how loud a video should be. Distilled from Leonxlnx/taste-skill v2.5 (the dials + house rules only); the upstream is a full website builder with deal scripts and a browser gate — that machinery is NOT installed here, it builds 1440px websites, not 9:16 video.
---

# Taste dials — variety is a decision, not an accident

> ## House rules outrank this skill (Abhiram's orders — apply to every video build)
> - **Static solid backgrounds ONLY in video** (upload-77, 2026-11-10): white / black / one solid colour per beat. NO ShaderBackground, Pixelfx backdrop, animated gradient, particles, or drifting texture as a video background. Camera movement lives on the photo/diagram layer, never the backdrop.
> - **Captions:** ONE system everywhere — Inter 800 word-synced; active word = BOLD + restrained selection-style box (thin corner-dotted outline), NEVER the black-on-#FFD400 yellow flood box (banned). (upload-77)
> - **Watermark on all NEW video builds:** "@thewrapper.economy", bottom-right, Inter 700 ~30px, white 55–65% opacity, no box/animation, never over faces/captions. (2026-11-10 03:40)
> - **Hold the reveal** (upload-69): never show the hero in the opening frame of a video.
> - **B-roll = real evidence** (2026-11-10 04:36): real source material on screen as B-roll at the moment the VO talks about it; never just zoom a screenshot — rebuild its text as our own readable component.
> - **NEVER "The Wrapper Economy" name in a video; no source/credit text on any video frame** (credits in description only); **originality** — style/format/grammar only, never copy a reference creator's topic/title/hook/script.
> - **No-rebuild rule** (upload-73): delivered videos are NOT rebuilt for minor feedback; these rules apply to future videos only.
> - **This skill's note:** the upstream deals shader grounds and scroll scenes for tech pages — those are **BANNED as video backgrounds here (upload-77)**; no dial setting (not even MOTION_INTENSITY 10) ever means "animate the background". Variety in video comes from layout, camera, and solid-to-solid colour flips, never from a moving backdrop.

A model builds the average of everything it has seen: a centred headline, three icon cards, a soft gradient. This skill replaces those defaults with decisions, made explicit before building.

## The three dials
Set all three before designing. Every layout, motion, and density decision below is gated by them. Baseline **8 / 6 / 4** — use it unless the brief overrides it.

| Dial | 1 | 10 | Baseline |
|---|---|---|---|
| `DESIGN_VARIANCE` | Perfect symmetry | Artsy chaos | **8** |
| `MOTION_INTENSITY` | Static | Cinematic / physics | **6** |
| `VISUAL_DENSITY` | Art gallery / airy | Cockpit / packed data | **4** |

Dial inference (read the brief, then set):
- "minimalist / clean / calm / editorial / Linear-style" → variance 5–6, motion 3–4, density 2–3.
- "bold / loud / maximalist / Gen-Z poster" → variance 8–9, motion 6–8, density 5–7.
- "data-heavy / evidence / benchmark video" → variance 6–7, motion 4–5, density 6–7 (numbers need room, not decoration).
- "story / cinematic / person special" → variance 7–8, motion 7–8, density 3–4.

For video, cap `MOTION_INTENSITY` by our permanent rules: camera movement lives on the photo/diagram layer, backgrounds are static solids, one hero move per shot. A dial of 10 never means "animate the background".

## Variety rules (house rules, adapted to 9:16)
1. **Never two beats share a layout.** Neighbouring beats must not use the same composition — if beat 3 is a centred number, beat 4 is a left-aligned chart, a full-bleed photo, or a split. Check the storyboard for repeated layouts before building.
2. **One dealt moment per video, two at most.** A "moment" is the one beat the viewer remembers (the giant number, the exploded diagram, the reveal). Everything else supports it. Our pattern interrupt at ~50% is one of the two slots.
3. **One section per screen.** In video terms: one idea per shot, max 8 words on screen per moment (video-design-system). No second idea peeking in.
4. **Equal edges.** Text stays inside the safe zones (top 220 / bottom 380 / left 60 / right 120). A frame that crowds one edge is a layout failure.
5. **Real photographs where they fit; real product UI, never a drawn one.** A hero object gets a real photo or press-render PNG. Small diagram visuals in cards (a hub with branches, one input, three parallel lanes, pulses along the lines) are for diagrams only.
6. **No caption or description under any image.** Licence credits go in the publish pack only — never on a frame.
7. **Every visual renders, never an empty ground.** A beat with a missing image is not a beat — fix the asset before the build.
8. **Hover/micro-motion is the video equivalent of the entrance:** one entrance per element, once. Repeats get no entrance (see emil-motion).

## What is NOT installed (and why)
The upstream taste-skill is a website builder: `start.mjs` deals palettes/type/layouts for 1440px pages, `inspect.mjs` checks them in headless Chrome, and the finish gate enforces the rules. That machinery builds company websites — our stack builds 9:16 video frames in Remotion and posters in Canva. The deal scripts were verified working here (2026-11-10: `start.mjs deal --page tech` dealt 3 palettes + 3 type pairings), but their output is web-shaped. What we took is the decision layer: the dials, the variety rules, the "one dealt moment" discipline. The full repo stays in `~/workspace/tools/taste-skill/` if a website is ever needed.

## Adaptation notes (our stack)
- **Meme page:** dials are the v3 lever — a loud poster is variance 8–9 / density 5–6; the v2 failure (too minimal, then over-complicated) was a dials problem: variance too low in v1, density too high in v2. Set the dials in writing before the next template.
- **Video:** set the three dials per video at Gate A (in the target), and check the storyboard against rule 1 (no repeated layouts) at Gate B.
- **Our bans outrank everything here:** static solid backgrounds (the upstream deals shader grounds and scroll scenes for tech pages — BANNED here, upload-77); no purple/blue gradients; no "The Wrapper Economy" as on-screen text.
