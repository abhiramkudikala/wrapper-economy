# QA report — Nvidia Huang board video, v2 FINAL (Kokoro af_heart VO)

Date: 2026-11-12, ~21:50 IST. Video: `out/final.mp4` (66.40s, 1080x1920, 30fps, h264 + AAC, 14.7 MB).
Voice: Kokoro af_heart (the old voice model, per Abhiram 2026-11-12 21:28 IST).
Script: v2, 175 words, 18 sentences, approved 21:00 IST Nov 12.

## Automated checks — PASS

- ffprobe: 1080x1920, 30fps, duration 66.40s, h264 + AAC. PASS.
- Loudness (loudnorm measure): -14.32 LUFS, true peak -1.11 dB, LRA 1.70.
  ebur128 cross-check: integrated -14.4 LUFS, true peak -1.1 dBFS. PASS
  (band -14.5 to -13.5 LUFS, TP < -1.0 dBTP).
- freezedetect (n=-60dB, d=1.5): 0 frozen segments. PASS.
- blackdetect (d=0.1, pix_th=0.1): 8 dark segments, 0.4-0.8s each, all at shot
  boundaries (2.07, 9.47, 12.87, 22.27, 31.23, 31.70, 34.43, 57.93). These are
  the bare dark stage before the first display of the shot pops on its word.
  By design: displays land exactly on their word, never before. Same class as
  v1 and Harbor, accepted.
- Transcript check: Whisper re-transcription of the finished VO matches the
  locked script at 0.961. The only diffs are Whisper artifacts ("Colette
  Cress" for Kress, "8%" for "8 percent"). The VO was generated from the exact
  script text (assert 175 words at render). PASS.

## Sync — 31/31 PASS (after 2 fix loops)

qa_sync.py before/after pairs reviewed for all 31 displays. Every display is
absent 0.2s before its word and present 0.1s after. Fix loops used: 2 of 2.

- Loop 1: S08 captions rendered near-white on the white stage. Cause:
  `STAGE_RANGES` in components.tsx still used the v2 DRAFT timings
  (white 34.00-40.67) while the locked Kokoro timings moved S08 to
  41.40-48.14, so stageAt() returned "dark" and captions used near-white ink
  on white. Fix: STAGE_RANGES updated to locked timings (dark 0-41.40, white
  41.40-48.14, dark 48.14-66.30). Verified at 44.5s: dark ink on white, fully
  legible, active word in the green selection box. The watermark also now
  renders dark on the white stage.
- Loop 2: S08 stock chart popped 0.30s BEFORE its word. Cause: the chart
  GentlePop was at={0} while lock_timings put it at shot-local 0.30 (word
  "The", 41.70). One missed value in the 51-edit re-time. Fix: at={0.3}.
  Verified numerically: at 41.50 the frame is pure white (mean 254.8, 0.0%
  dark pixels, chart absent); at 41.80 the chart is present (mean 183.6,
  28.9% dark pixels).

## Audit — PASS

- Claims: every on-screen number, name, and quote maps to a CONFIRMED or
  REPORTED claim in 02-claims/claims.json (15 claims, 9 cannot-claim items).
  Resignation, Kress interim CEO, Jones first-ever Chair, permanent-CEO
  search: Nvidia's own GlobeNewswire announcement, 12 Nov 2026. Market fall
  -8.6%: Finnhub/Nasdaq (close $173.73, after-hours $158.81, Nov 11).
  No Polymarket, no affair details, no em dashes, no brand name. PASS.
- Hook: frame 0 is "THE MAN WHO BUILT THE AI BOOM" text only. No hero, no
  name, no logo, no answer in frame 1. PASS.
- Watermark @thewrapper.economy on every frame (dark on the white stage). PASS.
- Backgrounds: static solid colours only (dark #0B0D10, white S08). No moving
  backdrop, no shader, no particles. PASS.
- Captions: locked system, Inter 800 word-synced, active word bold + restrained
  selection-style box (green outline, corner dots). No flood box. PASS.
- Photos: real press portraits (Huang, Kress), both credited in the manifest.
  Kress licence verified 2026-11-12 21:21 IST: CC BY 3.0, SiliconANGLE theCUBE.
  Chart is our own matplotlib rebuild from real Finnhub data. PASS.
- Transitions: none, punch, slide, whip, fade, slide, punch, whip, slide,
  punch. No repeats. Camera drifts on every shot. PASS.
- S04 count-up "33" verified mid-count in the after-frame (shows "4" at
  +0.1s, lands on 33). PASS.

## Remaining nits (not fails)

- S10 "WITHOUT JENSEN HUANG" fits edge-to-edge at settled scale (~10px
  margins). The Pop 1.35x overshoot clips the W and G for ~0.2s at pop onset;
  settled frame is fully legible.
- S06 has a 0.8s bare dark stage before "does" (by design, display lands on
  its word).

## Verdict: PASS, ready to post.
