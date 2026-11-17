# QA report — DeepSeek architecture explainer, v2

**Master:** `06-remotion/out/final-v2.mp4` (16.6 MB)
**Light copy:** `06-remotion/out/final-v2-light.mp4` (10.7 MB, crf 23)
**Pre-norm master:** `06-remotion/out/final-v2-prenorm.mp4` (VO + SFX, before loudnorm)
**SFX track:** `06-remotion/out/sfx-v2.wav` (90 events, synthesised locally, numpy + soundfile)
**SFX script:** `06-remotion/make_sfx.py`
**Thumbnail:** `06-remotion/out/thumbnail-v2.png` (frame at 1.0 s — DEEPSEEK wordmark + the mostly-asleep brain, one orange region glowing)
**Publish pack:** `06-remotion/out/publish-pack-v2.md`
**Sync-check frames:** `06-remotion/out/qa-v2/pair-*.png` (before/after per display) + `pair-671-recheck.png`
**Visual-check frames:** `06-remotion/out/qa-v2/vis-*.png` + `recheck-6.png` + `recheck-70.0.png`
**v1 untouched:** `06-remotion/out/final.mp4` (12.7 MB, md5 a4c0a78962b76609efb916ad2f11d530, timestamp 07:36 — never rewritten)

## Checks

| Check | Result | PASS |
|---|---|---|
| ffprobe | H.264 1080×1920, 30 fps, 83.70 s video / 83.85 s audio, AAC, 1.58 Mbps | PASS |
| Loudness | **−14.17 LUFS, true peak −1.82 dB**, LRA 2.10 (two-pass loudnorm, TP −2.0; first linear pass verified −14.66, corrective linear pass landed −14.17) | PASS |
| Frozen frames | `freezedetect=n=-60dB:d=0.5` — **0 freeze events** | PASS |
| Black frames | `blackdetect` — **0 black frames** | PASS |
| Transcript | Whisper `small`, en, prob 1.0 — script 245 words, transcript 245 words, ratio 0.9959, word order exact (1 whisper normalisation: "8" heard as "eight") | PASS |
| "Wrapper Economy" text | No `BrandMark` component; the string appears only in 3 code comments documenting its removal; 15+ frames viewed, none show it | PASS |
| Source / credit text on frames | None on any viewed frame; credits live in the publish pack only | PASS |
| Transitions | Hard cut, wipe, zoom-through, hard cut, slide, wipe, hard cut, zoom-out, fade — wipe used twice, never twice in a row, never the same twice in a row | PASS |
| Camera movement | Every shot has a continuous camera move (no flat scale/translate segment — see fix loop 1) | PASS |
| Script / claims | Unchanged from v1; every number on screen maps to `02-claims/claims.json` (671B/37B, 256 experts, 8 picked, MLA, R1) | PASS |
| Captions | Word-by-word from `words.json`, active word in a solid orange box, no dark pill | PASS |

## Loudness detail (two-pass loudnorm, ffmpeg)

- Pre-norm mix measured: I −23.87 / TP −3.53 / LRA 2.10 / thresh −34.28.
- Linear pass: `loudnorm=linear=true:I=-14:TP=-2.0:LRA=11:measured_I=-23.87:measured_TP=-3.53:measured_LRA=2.10:measured_thresh=-34.28:offset=1.01` → verified −14.66 / TP −1.79 (same undershoot as v1's first attempt).
- Corrective linear pass with the intermediate's measured values (I −14.66 / TP −1.79 / LRA 2.20 / thresh −25.02 / offset 0.30) → verified **−14.17 LUFS, TP −1.82 dB**.
- Mix: VO at 0.8 gain, SFX at 0.45 gain (same as v1) — VO stays dominant, SFX quiet and consistent.

## Transcript diff (whisper `small`, en, prob 1.0 — full text in `~/.qa-tmp/qa-transcript-v2.txt`)

- Script: 245 words. Transcript: 245 words. Sequence ratio 0.9959. Word order exact.
- Only difference: script "8" → transcript "eight" (whisper normalisation, not a real difference).

## Sync check (mandatory, v2) — frame at (word_time − 0.2 s) vs (word_time + 0.1 s)

Display must be ABSENT in the first and PRESENT in the second.

| Display | Word | Time | −0.2 s frame | +0.1 s frame | Result |
|---|---|---|---|---|---|
| Brain glow pulses brighter | "tiny" | 3.06 s | Glow dim (base) | Glow clearly brighter orange | PASS (brightness peak) |
| Count-up lands on 671B | "671" | 16.04 s | 353B (mid-count) | **671B** | PASS (after fix loop 2) |
| "256 EXPERTS" pops | "256" | 28.92 s | No label | Label popping in | PASS |
| Helper card lights | "helper" | 32.48 s | No helper card | Green check + "HELPER / ALWAYS ON" | PASS — the v1 bug (30.00 s) is fixed |
| 8 expert cards light blue | "eight" | 37.20 s | No blue cards | First card lit blue | PASS |
| Compare bar 671B segment | "671" | 41.56 s | No bar | Grey track + labels fading in | PASS |
| Compare bar 37B segment | "37" | 44.02 s | Grey track only | Small blue fill at the left edge | PASS |
| Hospital card slides in | "Like" | 45.92 s | S05a grid only | Room sliding in from the right | PASS |
| "MLA" label pops | "MLA" | 62.82 s | No label | Orange MLA pill popping in | PASS |
| R1 pill pops | "R1" | 72.58 s | No pill | Orange R1 pill at the worksheet's top-right | PASS |

**10/10 pass.** The first sync run caught 1 failure (count-up landed at 16.34 s, not 16.04 s — `BigNumber` dur was 0.68 s; the word is at 0.68 s local but the count-up starts at 0.30 s local, so dur must be 0.38 s). Fixed in loop 2 and re-verified: at 16.14 s the number reads 671B.

## Visual check — frames viewed

| Time | Shot | Verdict |
|---|---|---|
| 1.0 s | S01 hook | DEEPSEEK slams in huge; proper brain shape (dome + gyri + cerebellum with striations + brainstem), one orange region glowing. Reads as a brain, not dots. |
| 6.0 s | S02 problem | Dark brain (lights on "all" at 9.00 s), "ONE BIG BRAIN / ALL OF IT, EVERY TIME", empty effort bar (fills 9.00–14.14 s). Camera zoomed out from the hook. |
| 17.0 s | S03 | Count-up landed on 671B; red cost bar growing. |
| 30.0 s | S04 | 16×16 grid of expert cards with glyphs (Aa / 7 / </> / ≡), "256 EXPERTS" up; helper NOT yet lit (correct — it lights at 32.48 s). |
| 38.0 s | S05a | 8 expert cards lit blue, question card "What is 2 + 2?", helper card lit at the top-right. |
| 47.0 s | S05b | Hospital room: red-cross sign, orange doctor "AWAKE", three beds with sleeping figures (pillow + tan head + blue-grey blanket). |
| 56.0 s | S06 | Big notebook: spiral binding (8 rings), red margin line, ruled pages, "EVERY WORD" — reads as a notebook. |
| 68.0 s | S07 | Worksheet: "17 × 3 = ?", step 1 "17 + 17 = 34" popping in, "TRIES: 1", red margin line. Reads as a worksheet. |
| 70.0 s | S07 (re-check) | Wrong step "34 + 15 = 49" crossed out with the red X stamp; "TRIES: 2". Frame catches the 0.26 s crossfade to the corrected step — see deviations. |
| 76.0 s | S08 | Three cards: "8 EXPERTS" / "TINY NOTEBOOK" / "PRACTICE" — clean, readable. |
| 82.0 s | S09 CTA | LIKE / SAVE / SHARE icons + "Follow for more AI, explained simply." No brand mark, no brand name. |

**Brain / hospital / notebook all read as the thing they represent. Camera moving in every shot. No two consecutive transitions the same.**

## Fix loops used: 2 of 2

1. **Freeze (loop 1).** First render: 15 freeze segments (0.5–0.87 s) in S05a, S06, S08 — the Camera scaleStops had flat plateaus (constant scale for long stretches). Fix: every camera now drifts continuously (S05a 1.12→1.16, S06 1.0→1.08 then 1.25→1.30, S08 1.0→1.06 then 1.12→1.16). Re-render → 0 freezes.
2. **Count-up land time + effort bar (loop 2).** Sync check caught the count-up landing 0.30 s late (dur 0.68 → 0.38). Also re-timed the S02 effort bar to fill 3.78→8.92 s local (on "all" → "small question", per the v2 derived fix) with the SFX effort ticks spread across the fill (9.00–13.90 s). Re-render → sync 10/10, freeze 0, loudness −14.17.

## Deviations from storyboard-v2.md

1. **Worksheet crossfade (70.0 s frame).** The wrong step → corrected step swap is a 0.26 s crossfade (6.00–6.26 s local). A still taken mid-crossfade shows both steps semi-transparent and the fading red X overlapping the corrected step. At playback speed it reads as a quick swap; the X is fully on the wrong step 5.34–6.00 s and gone after 6.26 s. Not a sync failure.
2. **Effort-bar fill window.** The storyboard doesn't pin the effort bar's fill window and it isn't in the sync table. It fills 3.78→8.92 s local (on "all" → "small question"), per the v2 derived fix; the SFX ticks are spread across the same window.
3. **Brain construction.** The brain is one cerebrum path (lumpy top edge, maze-like gyri, central sulcus) + a cerebellum lobe and brainstem merged by overlap, rather than a single outline path. Verified at 1 s / 6 s and in the thumbnail: reads as a brain at a glance.
4. **Helper card placement.** The helper card sits at the grid's top-right, slightly outside the 16×16 grid (left 850, top 30) so it reads as a separate, always-awake card. Fully on-frame.

## Build log

- `npx tsc --noEmit` — clean (0 errors) on the final source.
- Render: `TMPDIR=$HOME/workspace/.hyperframes-tmp npx remotion render DeepseekExplainer out/final-v2-silent.mp4` (2512 frames, ~4 min per render; 3 renders total: initial, loop 1, loop 2).
- Mix: VO (0.8) + SFX v2 (0.45) → `out/final-v2-prenorm.mp4`; two-pass loudnorm (TP −2.0) → `out/final-v2.mp4`; light copy crf 23 → `out/final-v2-light.mp4`.
- SFX: `make_sfx.py` re-timed to the v2 display times (90 events; helper chime 30.00 → 32.48, shrink whoosh 55.00 → 56.94, X buzz 68.00 → 69.20, effort ticks spread 9.00–13.90).
- Gotcha hit: system python3 has no `soundfile` — the SFX script must run under `~/workspace/.hyperframes-tts-venv/bin/python` (as in v1).
