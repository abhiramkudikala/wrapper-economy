# QA Report — Midterms × AI Race video

**File:** `out/final.mp4` (also `06-remotion/out/final.mp4`)
**Built:** 2026-11-09, Remotion 4.0.541 + GSAP, from the locked Gate B storyboard (17 shots)
**Duration:** 68.98s (video 68.77s / 2064 frames @ 30fps; 0.19s AAC tail)
**Size:** 14,910,097 bytes (14.9 MB); light copy `final-light.mp4` 8,949,378 bytes (8.9 MB, crf 23)
**Format:** 1080×1920, 9:16, 30fps, H.264 + AAC

## Verdict: PASS — ship it

All mandatory checks pass. Two notes below are disclosed, not failures.

## 1. Word-timed sync check — 28/28 PASS

Every on-screen display was frame-checked at word−0.2s (must be ABSENT) and
word+0.1s (must be PRESENT), with accurate seeking (`-ss` after `-i`;
fast seek proved unreliable on this file). Frames: `06-remotion/out/qa-sync/`
(28 pairs + `qa2-sheet-*.jpg` contact sheets).

| # | Shot | Display | Word time | Result |
|---|------|---------|-----------|--------|
| 00 | S01 | NOT CHINA. | 0.26 | PASS |
| 01 | S01 | SINGAPORE. | 1.84 | PASS |
| 02 | S02 | NOV 3 tag | 3.02 | PASS |
| 03 | S02 | NEW REFEREE | 6.18 | PASS |
| 04 | S03 | HOUSE 228 count-up | 9.84 | PASS |
| 05 | S04 | SENATE 54 count-up | 12.20 | PASS |
| 06 | S04 | 7 SEATS FLIPPED | 13.14 | PASS |
| 07 | S05 | PRICES chip | 17.22 | PASS |
| 08 | S05 | TARIFFS chip | 17.96 | PASS |
| 09 | S05 | AI DATA CENTERS chip | 18.62 | PASS |
| 10 | S05 | IRAN WAR chip | 20.10 | PASS |
| 11 | S06 | AI WAS ON THE BALLOT | 21.22 | PASS |
| 12 | S07 | 2022 tag | 23.16 | PASS |
| 13 | S07 | BANNED stamp | 25.24 | PASS |
| 14 | S09a | SINGAPORE node | 30.28 | PASS |
| 15 | S09a | MALAYSIA node | 31.08 | PASS |
| 16 | S09a | THAILAND node | 31.90 | PASS |
| 17 | S09b | NO US RULES HERE | 32.46 | PASS |
| 18 | S10 | $4.5B WRITE-OFF count-up | 38.94 | PASS |
| 19 | S11 | 600,000 CHIPS STUCK count-up | 41.76 | PASS |
| 20 | S11 | HONG KONG label | 44.54 | PASS |
| 21 | S11 | UNSOLD. stamp | 45.48 | PASS |
| 22 | S12 | HUAWEI 812,000 count-up | 47.16 | PASS |
| 23 | S13 | BIPARTISAN | 54.20 | PASS |
| 24 | S14 | TOGETHER pill merge | 56.68 | PASS |
| 25 | S14 | 2 GENERATIONS BEHIND | 58.40 | PASS |
| 26 | S15 | THE GAP IS THE STORY | 62.98 | PASS |
| 27 | S16 | SINGAPORE. (loop) | 66.24 | PASS |

No display appears before its word. One display per spoken phrase, as storyboarded.

## 2. Transcript check — PASS (175/175 words, ratio 0.966)

Whisper small re-transcribed the final audio (`out/qa-transcript.txt`).
Script 175 words, heard 175 words. The 3 diffs are all whisper mishearings,
not VO errors (VO is the locked Kokoro render of the exact script):
- "centers" heard as "center" (plural dropped)
- "six hundred thousand h200" heard as "600 000 h 200" (digits + split)
- "huawei" heard as "hubei" (classic whisper error on "Huawei")

## 3. Freeze / black-frame check — PASS with notes

- **freezedetect** (`n=-60dB:d=0.5`) flags 5 segments totalling ~3.1s:
  10.93–11.53, 11.60–12.17 (S04), 31.10–31.90 (S09a), 54.67–55.27,
  57.17–57.70 (S13/S14). Pixel-diff analysis of the same spans shows the
  frames ARE changing (0.15–0.48% of pixels move by >5 levels, max deltas
  152–248): the camera drifts in every shot, but on sparse black/white
  stages the drift is below freezedetect's −60 dB threshold. **No truly
  frozen frames.** The caption active-word is also changing in every span,
  so nothing reads as dead to a viewer.
- **blackdetect** (`d=0.5, pix_th=0.10`) flags 4 segments: 41.07–41.80 (S11
  opening), 54.67–55.43 and 57.17–57.70 (S14), 60.70–63.00 (S15 pre-hero).
  All are storyboarded black-stage shots: each contains visible content
  (caption + small card / route diagram / pills) but under 10% non-black
  pixels. Expected per the locked storyboard, not defects. The S15 span is
  the payoff route diagram before the hero lands at 62.98.

## 4. Loudness — PASS

Two-pass loudnorm (TP −2.0): pre-norm −23.75 LUFS → linear pass −14.91 →
corrective linear pass **−14.37 LUFS integrated, true peak −1.86 dB**.
Within ±0.5 of the −14 LUFS target.

## 5. Permanent rules

- **"The Wrapper Economy"** — nowhere in the video. The string appears only
  in `04-design/style-spec.json`'s forbidden list (the rule itself).
  Grep over `src/`, scripts, storyboard and design: clean.
- **Transitions** — built exactly per the locked storyboard: hard cut
  default; whips at S06 and S12 only (not consecutive); stage flips at the
  four act-change boundaries (S01→S02, S09b→S10, S12→S13, S13→S14).
  No non-default transition repeats consecutively.
- **Camera movement** — every shot has a strictly-monotonic drift
  (1.00→1.03–1.08) or a push-in; verified by pixel-diff in the flagged
  spans (see §3). No flat plateaus.
- **S12 Ascend photo** — the 2019 Ascend 910 launch photo, used for the
  Ascend line as a whole. No caption identifies the chip model anywhere;
  the on-screen text is "HUAWEI 812,000" (the IDC shipment figure).
  Disclosure: the photo's own launch-slide backdrop reads "Ascend 910" —
  that is the photo's content, not an added caption, and it is the correct
  model for the photo (it is not the 910C, and nothing calls it 910C).
- **S08** — the unstoryboarded "STRAIGHT TO BEIJING?" tag added during the
  build was REMOVED; the bend is the visual, as storyboarded.
- **S15 route labels** — fixed at build: Malaysia/Thailand labels no longer
  collide (Thailand drops to a second row), Beijing label no longer clips
  at the right edge (end-anchored), "THE GAP IS THE STORY" reduced to
  100px so it fits the safe zone.
- **No source/credit text on any frame** — credits live in the publish pack
  only. The two Beat-3 stills from Joe Tegtmeyer's aerial video were NOT
  used; all photos are Wikimedia/NVIDIA/Huawei-press as listed in the
  manifest.

## 6. Build fixes applied (no fix loops consumed on the final render)

1. `Easing` import added to `diagrams.tsx` (tsc error, fixed pre-render).
2. Route node/label layout fix (overlap + right-edge clip).
3. S15 hero font 118→100px (safe-zone fit).
4. S08 tag removal (unstoryboarded text).
5. S08 node visibility fix (hub nodes hidden until S09a reveals them).
6. A03 data-center photo swapped at build: UNC exterior-wall photo →
   BalticServers server room (CC BY-SA 3.0) — the UNC file did not look
   like a data center. Manifest updated; UNC file deleted from both
   locations.

## Files

- `out/final.mp4` — master (14.9 MB)
- `out/final-light.mp4` — light copy, crf 23 (8.9 MB)
- `out/thumbnail.png` — frame at 1.0s (hook: gold chip + "NOT CHINA.")
- `out/publish-pack.md` — credits + caption-ready text
- `06-remotion/out/final-silent.mp4` — silent Remotion master (13.2 MB)
- `06-remotion/out/final-prenorm.mp4` — pre-loudnorm mix (14.1 MB)
- `06-remotion/out/qa-transcript.txt` — whisper-small transcript of the final
- `06-remotion/out/qa-sync/` — 28 before/after frame pairs + contact sheets
- `06-remotion/out/sfx.wav`, `out/bed.wav` — SFX (80 events) + ambient bed
