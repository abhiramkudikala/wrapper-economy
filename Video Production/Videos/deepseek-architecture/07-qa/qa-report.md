# QA report — DeepSeek architecture explainer (Remotion + GSAP)

**Date:** 2026-11-08
**Film:** DeepSeek architecture, explained simply — 10 shots, 83.72 s, 9:16
**Master:** `06-remotion/out/final.mp4` (12.7 MB)
**Light copy:** `06-remotion/out/final-light.mp4` (7.7 MB, crf 23)
**Pre-norm master:** `06-remotion/out/final-prenorm.mp4` (12.7 MB, VO + SFX, before loudnorm)
**SFX track:** `06-remotion/out/sfx.wav` (97 events, synthesised locally, numpy + soundfile)
**SFX script:** `06-remotion/make_sfx.py`

## Checks

| Check | Result | Verdict |
|---|---|---|
| Format | H.264, 1080×1920, 30 fps, AAC, 83.73 s video / 83.80 s audio | PASS |
| Loudness | **−14.05 LUFS**, true peak **−1.48 dB**, LRA 2.20 (target −14 ±0.5, peak ≤ −1 dB) | PASS |
| Frozen frames | **0** (freezedetect n=−60dB, d=0.5) | PASS (after 1 fix loop) |
| Black frames | **0** (blackdetect) — the inter-beat gaps are cream, not black | PASS |
| Transcript | 245/245 words, word order exact; only 2 whisper normalisations (see below) | PASS |
| Frames viewed | 10 frames at ~1, 6, 17, 30, 38, 47, 56, 68, 76, 82 s — all match the storyboard | PASS |
| Numbers on screen | 671B, 37B, 256, 8, MLA, R1 — every one maps to a verified claim in `02-claims/claims.json` | PASS |
| Source/credit text on frames | None — no source, credit, or URL text appears on any frame | PASS |
| Brand mark | "THE WRAPPER ECONOMY" on every frame (bottom-centre) | PASS |
| Captions | Word-by-word from `words.json`, active word in a solid orange box, no dark pill | PASS |

## Loudness detail (two-pass loudnorm, ffmpeg)

- Pre-norm mix measured: I −20.96 / TP −3.72 / LRA 2.20 / thresh −31.35.
- Linear pass: `loudnorm=linear=true:I=-14:TP=-2.0:LRA=11:measured_I=-20.96:measured_TP=-3.72:measured_LRA=2.20:measured_thresh=-31.35:offset=0.19`.
- First attempt used TP −1.5 and verified at −0.98 dB true peak (0.02 dB over the −1 dB limit, AAC overshoot); re-ran with TP −2.0 → verified **−14.05 LUFS, TP −1.48 dB**.
- Mix: VO at 0.8 gain, SFX at 0.45 gain (VO peak 0.835, SFX peak 0.7, SFX RMS ~1/3 of VO RMS) — VO stays dominant, SFX quiet and consistent.

## Transcript diff (whisper `small`, en, prob 1.0 — full text in `~/.qa-tmp/qa-transcript.txt`)

- Script: 245 words. Transcript: 245 words. Sequence ratio 0.9918. Word order exact.
- Only 2 differences, both whisper normalisations, not VO errors:
  1. Script "practises" → transcript "practice" (homophone; `vo.txt` and `words.json` both confirm the VO says "practises").
  2. Script "explained" → transcript "explain" (whisper dropped the lightly-pronounced "-ed"; `vo.txt` and `words.json` both confirm the VO says "explained").
- Numbers all match: "671 billion", "256", "eight", "37 billion", "MLA", "R1".

## Frames viewed (from `out/final.mp4`, in `out/qa-frames/`)

| Frame | Time | Shot | What it shows | Match |
|---|---|---|---|---|
| qa-01 | 1.0 s | S01 Hook | DEEPSEEK wordmark huge, brain dots building, caption "DeepSeek is a giant brain." | ✓ |
| qa-02 | 6.0 s | S02 Problem | Brain fully lit (orange wave sweeping down), EFFORT bar empty, caption "Most AI brains work like" | ✓ |
| qa-03 | 17.0 s | S03 | "671B" landed in orange, "BILLION PARTS", COST bar empty, caption "DeepSeek has 671 billion" | ✓ |
| qa-04 | 30.0 s | S04 Pivot | 16×16 grid of 256 experts spread, "256 EXPERTS", caption "256 tiny experts, each good" | ✓ |
| qa-05 | 38.0 s | S05a Router | "What is 2 + 2?" on one line, 8 blue experts lit, HELPER dot + label, caption "8 experts — the right" | ✓ |
| qa-06 | 47.0 s | S05b Hospital | 1 orange AWAKE doctor + 3 grey ASLEEP doctors, caption "Like a hospital: you do" | ✓ |
| qa-07 | 56.0 s | S06 Notebook | Notebook shrunk to small, "A SHORT SUMMARY" label | ✓ |
| qa-08 | 68.0 s | S07 Practice | "17 × 3 = ?", steps "17 + 17 = 34" and "34 + 15 = 49", "TRIES: 1", caption "doing sums: try, check, and" | ✓ |
| qa-09 | 76.0 s | S08 Payoff | Three cards (8 EXPERTS / TINY NOTEBOOK / PRACTICE) | ✓ |
| qa-10 | 82.0 s | S09 CTA | LIKE / SAVE / SHARE icons + "Follow for more AI, explained simply." | ✓ |

Notes on exact-boundary frames (not defects):
- qa-02 (6.00 s): the "2 + 2 = ?" card pops at exactly 6.00 s, so it is at opacity 0 in this frame and appears in the next frames.
- qa-04 (30.00 s): the green helper dot + "HELPER" label pop at exactly 30.00 s; verified visible in the 30.5 s still.
- qa-06 (47.00 s): the "Zzz" labels pop at exactly 47.00 s; verified visible in the 48 s still.
- qa-08 (68.00 s): the red "49" + red X stamp land at exactly 68.00 s; verified visible in the 69 s still.
- qa-10 (82.00 s): the big brand mark pops at 82.50 s; verified visible in the 83 s still.

## QA fix loop 1 (the only loop used)

**Problem found in the first render:** freezedetect reported 13 freezes.
- 6 were the inter-beat gaps (0.5–0.8 s of static cream + brand mark, no Sequence active).
- 7 were inside shots S04 (1), S06 (5), S07 (1) — the graphic was static and only the SlowZoom was running. Measured MAD between consecutive frames in S06 was 0.0007, just under freezedetect's −60 dB floor (0.001): the old 1 → 1.025 zoom was too slow to register.

**Fix (in `src/components.tsx` + `src/DeepseekExplainer.tsx`):**
- SlowZoom strengthened to 1 → 1.06 with a slow horizontal/vertical drift (−8→+8 px, −5→+5 px) — roughly triples the per-frame pixel change.
- Each Sequence now runs to the NEXT shot's start (not its own storyboard end), so the inter-beat gaps are a hold of the previous shot with the zoom still running instead of a static cream frame. Every shot still starts at its locked storyboard time; only the gap's visual changes (held frame instead of cream-only).

**Re-render result:** freezedetect 0 frozen frames. No further fix loop needed.

## Other fixes made during the build (before QA)

- **Notebook shrink never happened:** the GSAP pop-in transform on the notebook element overrode the React shrink scale (same element). Fixed by nesting: an outer wrapper carries the React shrink scale, an inner div carries the GSAP pop-in.
- **"What is 2 + 2?" card wrapped to two lines** and overlapped the expert grid: widened the card (400 → 480 px) and reduced the font (52 → 48 px). Now one line, clear of the grid.
- **Hospital card had ~220 px of empty space** at the bottom: reduced height 560 → 440 px, moved top 560 → 600.
- **HospitalCard "Zzz" bug:** the fade was applied to the awake doctor (wrong element). The "Zzz" labels are now a separate layer over the three sleeping doctors, and the awake doctor lights up (grey → orange) at 0.28 s.

## Deviations from the storyboard

1. **Inter-beat gaps are holds, not cream-only.** The storyboard's shot times are preserved (every shot starts at its locked time), but the gap between shots now shows the previous shot's final frame (slowly zooming) instead of plain cream + brand mark. Done to eliminate the frozen frames the static cream gaps caused. The film still has no black frames.
2. **S03 title is "ALL AWAKE, EVERY TIME" (no subtitle).** The storyboard lists the title as "671 BILLION PARTS" with subtitle "ALL AWAKE, EVERY TIME", but the BigNumber "671B" + "BILLION PARTS" label already carries the 671 figure, so the title is the subtitle line and the number is the graphic. No claim is changed.
3. **S09 has no section title.** The storyboard's "LIKE SAVE SHARE" title would duplicate the three icon labels; the shot shows the icons + "Follow for more AI, explained simply." instead.
4. **Light copy is 7.7 MB** (crf 23), not ~11 MB — the 83 s film compresses smaller than the 49 s TeraFab light copy at the same crf. Same encode settings.

## Files

- `06-remotion/out/final.mp4` — master (12.7 MB)
- `06-remotion/out/final-light.mp4` — light copy (7.7 MB)
- `06-remotion/out/final-prenorm.mp4` — pre-norm master (VO + SFX)
- `06-remotion/out/sfx.wav` — synthesised SFX track
- `06-remotion/out/thumbnail.png` — frame at 1.0 s (thumbnail pick)
- `06-remotion/out/qa-frames/qa-01.png` … `qa-10.png` — the 10 QA frames
- `06-remotion/make_sfx.py` — SFX synthesis script
- `06-remotion/out/publish-pack.md` — publish pack
