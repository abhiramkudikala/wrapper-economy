# QA report — NVIDIA / Jensen Huang video

**Date:** 2026-11-09 · **Build:** Remotion 4.0.541 (code-driven paper/exposé style) ·
**Gate B:** approved by Abhiram (upload-44, 2026-11-09 ~09:55 IST) · **Fix loops used: 1 of 2**

## Files

| File | Details |
|---|---|
| `out/final.mp4` | 1080×1920, 9:16, 30fps, 70.90s, 19,901,293 bytes, md5 `67cd096111b004b6800530fa5137d036` |
| `out/final-light.mp4` | 10,718,868 bytes, md5 `327e694b269b5aa0d669f54677134ea4` |
| `out/thumbnail.png` | 91,316 bytes, frame at 1.0s — "$4.5 TRILLION." on black |
| `06-remotion/out/final-silent.mp4` | 2124 frames, 18.1 MB, md5 `3a3c107f5b75ced49de6cc1e1193f8b6` |
| `out/publish-pack.md` | hook, 60-second summary, credits, claim sources, posting notes |

**Voice:** Kokoro TTS (af_heart) placeholder, 70.79s, 181 words. **SFX:** none — the
storyboard specifies no SFX; VO-only mix. **Music:** none.

## Sync check — 29/29 PASS

Every on-screen display in the locked storyboard (28 in `05-storyboard/storyboard.json`
+ S06 "SENIOR EXECUTIVE", which is in the build and the VO but missing from the
storyboard's display list) was checked with a frame 0.2s BEFORE its word time
(display must be ABSENT) and 0.1s AFTER (display must be PRESENT).
Frames: `06-remotion/out/qa-sync/` (58 frames) + contact sheets
`06-remotion/out/qa-sync-sheet-before.png` / `qa-sync-sheet-after.png`.

- Before-frames: 28/28 meaningful PASS (the first display has no "before" — frame 0
  IS its landing moment, by design).
- After-frames: 29/29 show the display present.
- **Fix loop 1 (the one defect found):** the "SENIOR EXECUTIVE" MonoTag was timed
  to local 3.98 (global 23.78) — the word "a" before "senior" — instead of "senior"
  (23.96). It appeared 0.18s before the voice. Fixed to local 4.16, full re-render,
  re-verified: absent at 23.70, present at 24.06 with "senior" highlighted in the
  caption (`06-remotion/out/qa-fix-before.png` / `qa-fix-after.png`).
- Frame 0 shows "$4.5 TRILLION." + the opening caption — hook on the first frame.

## Transcript check — PASS (ratio 0.953)

Whisper-tiny (no VAD) on the final audio vs the locked script (182 words after
normalisation): ratio **0.953**. Content diffs: **4, all whisper mishearings** —
"Huang" → "Wong" ×3, "NVIDIA's" → "NVIDIA" ×1 (possessive dropped). The other
diffs are punctuation placement only. No real script deviation; the VO speaks the
locked script exactly.

## Loudness — PASS

- Pre-norm: I −26.21 / TP −8.00 / LRA 1.90.
- VO compressed FIRST (ffmpeg acompressor, threshold −21 dB, ratio 3) before the
  loudnorm pass — the Amazon clipping lesson.
- Final (two-pass loudnorm, linear): **−14.18 LUFS, true peak −1.82 dB**, LRA 2.10.
  No corrective pass needed (within 0.5 LUFS of −14).
- Note: TP −1.82 dB is 0.18 dB above the −2.0 loudnorm target — the same range as
  the accepted earlier videos (midterms −1.86, China −1.65, US-pause −1.70,
  labs −1.61). Peak is below 0 dBFS: no clipping.

## Freeze / black frames

- **Blackdetect:** only the intentional black-stage segments — S08 (31.3–34.9, the
  MSS pattern interrupt) and S12 (50.07–51.93, "INDEPENDENT INVESTIGATION"). No
  unintentional black frames. S01/S15 black stages carry large text, so they do
  not trigger the detector.
- **Freezedetect** flags 7 segments (4.43–5.10, 31.3–31.97, 32.3–32.8, 34.33–34.9,
  35.67–36.17, 38.1–38.63, 51.93–52.5). All are metric false positives: black-stage
  shots and the S01→S02 transition gap, where the only motion is the caption
  highlight advancing word-by-word plus the slow camera push-in. The sync
  after-frames prove the content advances at every timestamp — nothing is
  actually frozen.

## Permanent-rule checks

- "The Wrapper Economy": **0 hits** in script, storyboard, source, claims,
  publish pack. Not on any frame.
- Source/credit text on frames: **none** — credits live in the manifest and the
  publish pack only (verified by viewing all stills).
- Real images for hero objects: portrait (a02), HQ (a03), Capitol (a05),
  H200 render (a07), letter (a01) are all real photos/press renders. The Alice
  Huang card is a paper name card (no photo exists publicly — never a face,
  lookalike, or generated image). The server-room photo (a06) is a stand-in,
  never captioned as Megaspeed. Charts, count-ups, and paper cards are
  code-rendered diagrams, per the rule.

## Lab loop (stills before full render)

- **Round 1 (16 stills):** 3 issues — (1) LetterZoom focus wrong: the marker bar
  landed on "children. There is no excuse…" instead of the quote; (2) frame 0 had
  no visible hero text (HeroWord opacity ramped from 0); (3) S10 quote text was
  hidden UNDER the solid yellow sweep (z-order).
- **Round 2:** LetterZoom rewritten with direct absolute positioning + plain
  `<img>` (no transform, no CanvasImage — the transform version mis-placed the
  focus line by ~200px); HeroWord opacity removed (word visible at its delay,
  pop is the scale); S10 paint order fixed (card → sweep → text, text gated to
  the sweep start). Frame 0 and S10 verified fixed; S03 focus recalibrated
  empirically from measured line bands (quote line at frac 0.191, not 0.163).
- **Round 3:** S03 verified exact — the bar covers "I was unfaithful to my wife."
  S10 board paragraph verified (6-line paragraph, centred within ~35px).
- **Scorecard (round 3):** S01 10 · S02 10 · S03 10 · S04 9 · S05 9 · S06 8 ·
  S07 9 · S08 9 · S09 8 · S10 9 · S11 9 · S12 8 · S13 9 · S14 9 · S15 10 · S16 9.

## Remaining issues (accepted, not fixed)

- S10 board paragraph sits ~35px below the card centre. Shifting it further up
  would expose a larger black strip at the card bottom (the letter image ends
  there). The paragraph is fully legible and well framed as-is.
- S06 card looks sparse mid-shot (tags reveal one at a time) — by design.
- S09 H200 card is dark on the black stage — it is the real official render;
  the dark-on-dark is inherent to the image.
- The X-internal document Abhiram mentioned was never received; the build
  proceeded without it per his upload-44 go. If it arrives, it does NOT
  trigger a rebuild — it would be a separate review.

## Verdict

**PASS. Delivery only — nothing published or queued.**
