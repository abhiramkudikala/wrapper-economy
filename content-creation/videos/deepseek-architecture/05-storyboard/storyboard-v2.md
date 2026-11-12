# DeepSeek architecture — storyboard v2 (rebuild)

**Film:** 83.7 s, 9:16, 1080×1920, 30 fps. **VO:** same Kokoro placeholder (248 words, timings from `03-assets/audio/words.json`). **Script unchanged** — the voice/script is clear; the visuals were the problem. **Style:** explainer-video — cream `#F4EBCE`, heavy black titles, orange `#FF6416` active-word captions.

## What v1 got wrong (his feedback, 2026-11-08 13:24 IST)

1. **"The Wrapper Economy" brand mark on every frame — remove it.** No brand mark during the film. End card is just "Follow for more AI, explained simply."
2. **Same orange wipe on every screen change — boring.** Vary the transitions (see below); the wipe is used at most twice, never twice in a row.
3. **No camera movement.** Every shot now has a real camera move (zoom in/out, pan) that moves TOWARD the object the voice is talking about.
4. **The brain looked like dots, not a brain.** The brain is now a proper vector shape (SVG brain silhouette with gyri), not a dot grid.
5. **Only dots is too limited.** Where the concept demands a proper visual, build a proper one (a real brain, a hospital room, a notebook with a spiral binding, a worksheet).
6. **Sync was off — the visuals appeared BEFORE the voice.** The v1 helper dot popped at 30.00 s; the voice says "helper" at 32.48 s. Every display is now timed to the exact word start (film time, from words.json), never before. If in doubt, +0.1 s after the word.
7. **The first 3 seconds must be a showstopper that catches anyone.** New dedicated hook design below.
8. **The visuals must match the script.** I can understand the script but not the visuals — the visuals are the problem, fix them.

## The first 3 seconds (the showstopper)

- **0.0 s:** A proper brain shape (dark grey, huge, filling the frame) with ONE region glowing orange and pulsing. Camera slowly zooming in on the glow. No text yet — the image alone.
- **0.8 s:** "DEEPSEEK" slams in (scale-pop, big, black) above the brain.
- **1.5 s:** The title "A GIANT BRAIN. ONLY A TINY PART AWAKE." appears.
- **3.06 s** (on the word "tiny"): the glowing region pulses brighter (chime).
- The hook is the paradox made visible: a real brain, mostly dark, one part glowing. Camera zoom + glow + big word = the catch.

## Transitions (varied — never the same twice in a row)

| Boundary | Transition |
|---|---|
| S01 → S02 | Hard cut (the contrast IS the transition: dark brain → fully-lit brain) |
| S02 → S03 | Orange wipe + whoosh |
| S03 → S04 | Zoom-through (camera zooms INTO the 671B number; the grid is revealed) |
| S04 → S05a | Hard cut |
| S05a → S05b | Slide (hospital card slides in from the right) |
| S05b → S06 | Orange wipe + whoosh |
| S06 → S07 | Hard cut |
| S07 → S08 | Zoom-out (pull back to reveal the three cards) |
| S08 → S09 | Fade to cream |

## Shots (10) — v2

| Shot | Time | Camera | What you see (proper visuals, not dots) |
|---|---|---|---|
| S01 Hook | 0.00–4.80 | Slow zoom IN on the glowing region (1.0→1.15) | A proper brain shape (SVG, gyri), dark, huge; one region glows orange and pulses. "DEEPSEEK" slams in at 0.8 s. Title at 1.5 s. Glow pulses brighter on "tiny" (3.06 s). |
| S02 Problem | 5.22–14.56 | Zoom OUT from the brain to reveal the effort bar | The same brain, now FULLY glowing orange + a "2 + 2 = ?" card + an effort bar filling to full. |
| S03 Naive fails | 15.36–24.20 | Zoom IN on the 671B number as it counts up | BigNumber count-up 0 → 671B (orange, 284 px) landing on "671" (16.04 s) + a red cost bar growing. |
| S04 Pivot | 24.90–33.86 | Zoom OUT as the dots spread into the grid | The brain SPLITS into a 16×16 grid of 256 expert cards (each with a tiny icon: word, number, code, book) + 1 helper card (always lit, green). "256 EXPERTS" pops on "256" (28.92 s). Helper lights on "helper" (32.48 s — NOT 30.00 s). |
| S05a Router | 34.52–45.92 | Pan from the question card to the grid, then zoom IN on the 8 lit dots | Question card "What is 2 + 2?" + a pointer sweeping the grid, lighting 8 expert cards blue one by one (on "eight", 37.20 s). Compare bar: tiny blue 37B vs huge grey 671B (671B on 41.56 s, 37B on 44.02 s). |
| S05b Hospital | 45.92–49.10 | Zoom IN on the awake doctor | A proper flat hospital room: a bed, one doctor standing (lit, orange) + three sleeping figures (dim, "Zzz"). Card slides in from the right. |
| S06 Notebook | 49.58–63.24 | Follow the shrink (zoom IN on the small notebook) | A proper notebook (spiral binding, ruled pages, "EVERY WORD") shrinking into a small one ("A SHORT SUMMARY"). "MLA" pops on "MLA" (62.82 s). |
| S07 Practice | 63.86–73.76 | Pan DOWN the thinking steps as they appear | A proper worksheet: "17 × 3 = ?" handwritten-style → steps written out one by one → wrong "49" gets a red X stamp (buzz) → steps adjust → right "51" gets a green check (ding); tries counter 1 → 2. |
| S08 Payoff | 74.12–80.46 | Zoom OUT to reveal the three cards, then zoom IN on the wordmark | Three cards (8 EXPERTS / TINY NOTEBOOK / PRACTICE) pop in, slide together into the DeepSeek wordmark; the brain shows only its glowing region. |
| S09 CTA | 81.12–83.46 | Gentle zoom-out | Like / save / share icons + "Follow for more AI, explained simply." No brand mark, no brand name. |

## Word-timed display triggers (film time, from words.json — NEVER before the word)

| Display | Word | Time |
|---|---|---|
| Brain glow pulses brighter | "tiny" | 3.06 s |
| Count-up lands on 671B | "671" | 16.04 s |
| "256 EXPERTS" pops | "256" | 28.92 s |
| Helper card lights | "helper" | 32.48 s |
| 8 expert cards light blue | "eight" | 37.20 s |
| Compare bar 671B segment | "671" | 41.56 s |
| Compare bar 37B segment | "37" | 44.02 s |
| Hospital card slides in | "Like" | 45.92 s |
| "MLA" label pops | "MLA" | 62.82 s |
| R1 mention | "R1" | 72.58 s |

## Typography (minimalistic — unchanged)

Titles: heavy black grotesque, 108 px, all caps, 2 lines max. Big numbers: orange, ~284 px. Captions: 77 px, one short phrase at a time, active word in a solid orange rounded box, centred y 86–91%. No dark pill. No brand mark.

## SFX (unchanged — reuse the v1 SFX track, re-timed to the v2 display times)

Pop on every entrance · ding on the right answer and the 671B landing · buzz on the wrong answer · whoosh on every wipe/zoom/slide transition and every big move · tick on the count-up, the compare bar and the tries counter · typing ticks on the sum · chime on the helper, the doctor and the wordmark. One sound per entrance, never two.

## Build stack

Remotion + GSAP (same as v1). Reuse the v1 project (`06-remotion/`) — replace the components, keep the fonts, the GSAP-seek pattern, the VO and the SFX script (re-time the SFX events to the v2 display times). Final loudness −14 LUFS. QA per the video-qa-gate skill, PLUS a sync check (below).

## QA (v2 — the sync check is new and mandatory)

- ffprobe, loudness −14 LUFS, 0 frozen frames, transcript exact (as v1).
- **Sync check:** for EACH display in the table above, extract the frame at (word_time − 0.2 s) and at (word_time + 0.1 s). The display must be ABSENT in the first frame and PRESENT in the second. If any display appears early, the build is wrong — fix the timing and re-render.
- **Visual check:** view frames at ~1, 6, 17, 30, 38, 47, 56, 68, 76, 82 s and confirm: the brain looks like a brain (not dots); the hospital looks like a hospital; the notebook looks like a notebook; the camera is moving in every shot; no two consecutive transitions are the same; no "Wrapper Economy" text anywhere.
- Max 2 QA fix loops.
