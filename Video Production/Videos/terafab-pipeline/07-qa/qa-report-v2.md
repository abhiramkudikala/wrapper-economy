# TeraFab v2 — QA report (Remotion + GSAP rebuild)

Date: 2026-11-08 ~12:07 IST. Build: `06-remotion/` (Remotion 4.0.541 +
GSAP, frame-seeked timelines). Fix loop 1 of max 2 used.

## Source files
- Master (pre-norm): `06-remotion/out/final-v2-prenorm.mp4` (31.5 MB)
- Deliverable: `06-remotion/out/final-v2.mp4` (30.6 MB, loudnormed)
- Light copy: `06-remotion/out/final-v2-light.mp4` (11.0 MB, crf 23)
- Publish pack: `06-remotion/out/publish-pack-v2.md`

## Checks
- **Format:** H.264 1080×1920, 30fps, AAC, 49.75s. PASS.
- **Loudness:** render measured −19.54 LUFS → loudnorm (linear, measured
  I −19.54 / TP −2.81 / LRA 3.20) → **−14.21 LUFS, peak −1.28 dB**. PASS
  (target −14; 0.21 LUFS off, inaudible).
- **Black frames:** 5 detections — 4.50–4.63, 14.70–15.03, 24.37–24.53,
  33.17–33.37, 43.60–43.80. All five are the intentional inter-shot gaps
  from the locked storyboard (0.13–0.33s dark beats). By design, not a
  defect. PASS.
- **Freeze:** 0 frozen frames after fix loop 1. (First render flagged 5
  static holds on the three evidence-card shots — 6.97–9.47, 17.97–19.47,
  30.0–30.87. Fixed by a continuous 1.0→1.03 slow zoom on every evidence
  card, same lesson as v1.) PASS.
- **Transcript diff** (whisper small on the rendered audio vs locked
  script): word order exact. All diffs are whisper normalisations:
  "TSMC's 3-nanometre"→"TSMC three-nanometer", "2-nanometre"→
  "two-nanometer", "Ten"→"10", "Giga Texas"→"gigatexas", "a hundred and
  nineteen"→"$119", "a hundred thousand"→"100000", "forty"→"40". PASS.
- **Frames viewed** (stills + frames extracted from the rendered MP4):
  hook EVERYONE WAITS., Musk + strip, c2 card + TSMC logo, timeline
  graphic (2028 lit), length bar, footprint 10×, c5 card + money bar,
  dot grid 72K, equal bars, 40 YEARS, TERAFAB closer. All match the
  verified stills. PASS.
- **Numbers:** every on-screen number maps to a verified claim (10×,
  2.5 miles, $119B / Phase 1 $16.8B, 100K, 40 years). PROPOSED pill kept
  on the $119B claim. PASS.
- **No source text on frames:** verified in every viewed frame — no
  photo credits, no publisher mastheads, no Source footers, no strip
  suffixes. All attribution lives in the description. PASS.

## Known gaps (carried from v1)
- No music, no SFX (VO-only mix).
- No motion B-roll (photos + graphics only).
- Voiceover is the Kokoro placeholder; his own voice is the plan for finals.
