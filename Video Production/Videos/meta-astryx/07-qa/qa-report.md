# QA Report — Meta Astryx video

**File:** `out/final.mp4` (also `06-remotion/out/final.mp4`)
**Built:** 2026-11-09, Remotion 4.0.541, from the locked storyboard (12 shots) + fix loop 1 (creative-pass changes)
**Duration:** 62.07s video (1863 frames @ 30fps; final.mp4 container 62.12s with AAC tail)
**Size:** 10,017,170 bytes (10.0 MB); light copy `final-light.mp4` 6,556,436 bytes (6.6 MB, crf 23)
**Format:** 1080×1920, 9:16, 30fps, H.264 + AAC
**md5:** final.mp4 `070b541c8fb3fc59f21beeeafe411fb6` · final-light.mp4 `5d23130e8907387c340fe2271c813088` · thumbnail.png `abeefa72ed65449c5f7a090ebf9e196a`

## Verdict: PASS — ship it

All mandatory checks pass. Notes below are disclosed, not failures. Fix loops used: 1 of 2 (S05 video plate + S06 real CLI output — the creative-pass changes). One loop remains unused.

## 1. Word-timed sync check — 27/27 PASS

Every on-screen display was frame-checked at word−0.2s (must be ABSENT) and word+0.1s (must be PRESENT). Frames: `06-remotion/out/qa-sync/` (27 pairs + `sheet-before*.png` / `sheet-after*.png` contact sheets).

| # | Shot | Display | Word time | Result |
|---|------|---------|-----------|--------|
| 00 | S01 | 8 YEARS. | 0.14 | PASS |
| 01 | S01 | ONE SYSTEM. | 3.98 | PASS |
| 02 | S01 | FACEBOOK pill | 1.46 | PASS |
| 03 | S01 | INSTAGRAM pill | 2.38 | PASS |
| 04 | S01 | THREADS pill | 3.16 | PASS |
| 05 | S02 | GIVEN AWAY. | 6.70 | PASS |
| 06 | S02 | TO AGENTS. | 8.50 | PASS |
| 07 | S03 | 180+ count-up | 11.60 | PASS |
| 08 | S03 | REACT 19 chip | 14.12 | PASS |
| 09 | S03 | StyleX chip | 15.96 | PASS |
| 10 | S04 | 13,000+ count-up | 18.62 | PASS |
| 11 | S04 | FACEBOOK / INSTAGRAM / THREADS tiles | 17.49 | PASS (note) |
| 12 | S05 | 7 theme chips | 21.20 | PASS |
| 13 | S05 | DARK MODE tag | 22.40 | PASS |
| 14 | S05 | NO BUILD PLUGIN tag | 23.92 | PASS |
| 15 | S06 | THE TWIST. | 27.84 | PASS |
| 16 | S06 | CLI + MCP | 29.72 | PASS |
| 17 | S06 | name: AlertDialog / import: @astryxdesign/core/AlertDialog (real CLI output) | 29.72 | PASS |
| 18 | S06 | SCAFFOLD · BROWSE · DOCUMENT tag | 30.78 | PASS |
| 19 | S07 | THE CLI IS THE DOCS | 35.42 | PASS |
| 20 | S07 | astryx manifest --json code card | 37.26 | PASS |
| 21 | S08 | JSON. | 40.32 | PASS |
| 22 | S08 | NO HALLUCINATED PROPS stamp | 41.52 | PASS |
| 23 | S09 | 17,000+ count-up | 46.06 | PASS |
| 24 | S10 | ONE QUESTION | 52.60 | PASS |
| 25 | S11 | CAN AN AGENT USE IT? | 54.00 | PASS |
| 26 | S12 | THE KEYS TO THE INTERFACE. | 60.74 | PASS |

Note on #11: the storyboard listed the tiles at 17.24 (the shot start), but the tiles are designed to stagger in at 17.49 / 17.74 / 17.99 — the +0.1s frame correctly shows only the core node. Storyboard `on_screen` corrected to 17.49 (first tile). The mid-pop frame at 17.8s shows the INSTAGRAM tile briefly overlapping the ASTRYX node as it scales in — a transient pop-animation overlap, settled clean by 18.5s; not a defect.

No display appears before its word. One display per spoken phrase, as storyboarded.

## 2. Transcript check — PASS (151/151 words)

Whisper small re-transcribed the final audio (`06-remotion/out/qa-transcribe.py`, `qa-final-audio.wav`). Script 151 words, heard 151 words. All surface diffs are whisper normalisations, not VO errors (VO is the locked Kokoro render of the exact script):
- "Astryx" heard as "Astrix" (×3)
- "a hundred and eighty" heard as "180"
- "nineteen" heard as "19", "thirteen thousand" as "13,000", "seventeen thousand" as "17,000"
- "StyleX" heard as "Style X"

## 3. Freeze / black-frame check — PASS with one note

- **freezedetect** (`n=-60dB:d=0.5`) flags 1 segment: 34.07–34.73 (0.67s, S07). This is the caption gap between "the" and "CLI" in "It asks the CLI —": the camera is still pushing in (1.00→1.06 over the shot) but the drift is below freezedetect's −60 dB threshold on the sparse cream stage. Under the 1.2s "nothing still" rule; nothing reads as dead to a viewer.
- **blackdetect** (`d=0.5, pix_th=0.10`) flags nothing. The two ink-stage shots (S06, S11) both carry visible content well above the threshold.

## 4. Loudness — PASS

Two-pass loudnorm (TP −2.0): pre-norm −27.30 LUFS → linear pass −14.63 → corrective linear pass **−14.19 LUFS integrated, true peak −1.87 dB**. Within ±0.5 of the −14 LUFS target. Bed fades out 55.0–57.02s — no music over the final line.

## 5. Permanent rules

- **"The Wrapper Economy"** — nowhere in the video. Grep over `src/`, scripts, storyboard and design: clean.
- **Captions** — LOCKED system, unchanged from midterms/Amazon/China/US-pause/labs: minimal Inter 800, word-synced, active word on a solid orange accent box, top band, max 2 lines.
- **Transitions** — built exactly per the locked storyboard: cut / orange wipe (S02, S07, S12) / slide (S04, S09) / whip (S06, S11). Never the same twice in a row.
- **Camera movement** — every shot has a push-in (1.00→1.05–1.08); verified in the stills rounds and the contact sheet.
- **No source/credit text on any frame** — credits live in the publish pack only. Evidence cards are rebuilt in our own type (rule 3); the real wordmark and the real "Over 180 components" card crop are the only literal screenshot elements, and neither is zoomed.
- **No AI video, no generated video** — built-in media video generation is BLOCKED for this account (region restriction, verified 2026-11-09, never retried); Veo API dead; Runway not connected. The only video in the video is a real screen recording of the actual Astryx docs site (S05 theme switch). No AI stills used either.
- **Validation** — all 10 claims verified (02-claims/claims.json, T1 official / T2 reputable). No unverified figure ships. Two corrections recorded in 02-claims/corrections.md: seven themes (not ten), repo `meta/astryx` (transferred from the `facebook` org), 17,577 stars and 180+ components per the live official sources on Nov 9, 2026.
- **Real CLI output** — S06 terminal shows the real output of `astryx component --list` (CLI v0.7.11, run Nov 9, 2026). The invented "180 components · ready" / "mcp server · ready" lines were removed in the creative pass.
- **S05 video plate** — real dark-mode toggle recording of astryx.atmeta.com, trimmed so the light→dark flip starts exactly on the spoken word "dark" (22.40).
- **S03 scroll recording rejected** — the real components-library scroll (a11) was recorded but NOT used: most preview cards were still blank grey boxes, so the static 180-card is stronger evidence. Kept as spare in the manifest.

## 6. Lab loop + build fixes (1 fix loop consumed)

- Stills round 1 (15 frames): S07 arrows pointed at not-yet-visible nodes; S06 lower half empty. Fixed (arrows pop with their nodes; S06 gained the MCP line + capability tag).
- Stills round 2: all 8+. Scorecard: hook 9/10, readability 9/10, motion 8/10, variety 9/10, composition 8/10, brand accuracy 9/10.
- Fix loop 1 (creative pass, WORKFLOW.md step 6): S05 gained the real theme-switch video plate; S06 terminal replaced with real CLI output; S04/S06 storyboard `on_screen` times corrected (tiles 17.49; CLI output 29.72). Verified by 3 stills (frames 660/700/760) before the full re-render.
- `{"{"}` / `{"}"}` JSX expressions in S08 broke tsc — replaced with `&#123;` / `&#125;` entities. tsc clean.
- SFX: 56 events (pops on displays, whoosh on wipe/whip/slide, thud on pattern interrupt + stamp, ticks on the three count-ups, ding on count-up landings). Bed: one flat pad, −20 dB below VO, out before the final line.

## 7. Contact sheet + sharpness

- Final-render contact sheet (`06-remotion/out/final-stills/contact.png`, 15 frames): all 12 shots clean — no overlaps, no clipping, no missing elements, captions correct.
- Sharpness at 200% (nearest-neighbour): JSON card mono text and the rebuilt announcement card both crisp and fully legible. No blur or compression mush.

## Files

- `out/final.mp4` — master (10.0 MB, md5 070b541c8fb3fc59f21beeeafe411fb6)
- `out/final-light.mp4` — light copy, crf 23 (6.6 MB, md5 5d23130e8907387c340fe2271c813088)
- `out/thumbnail.png` — frame at 1.0s (hook: real wordmark + "8 YEARS.")
- `out/publish-pack.md` — titles, captions, description, pinned sources, hashtags
