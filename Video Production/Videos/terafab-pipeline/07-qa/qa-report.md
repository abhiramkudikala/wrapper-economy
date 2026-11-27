# TeraFab pipeline — QA report (video-qa-gate)

Film: `out/final.mp4` (master, 49.4 MB) + `out/final-light.mp4` (9.6 MB, WhatsApp copy).
Voice: Kokoro af_heart placeholder (his own voice is the plan for finals).
Build: `06-build/` (HyperFrames 0.9.20, `render.sh` reproduces). Check: `npm run check` = ok.

## Checks (all pass)

| Check | Result |
|---|---|
| ffprobe | H.264 1080×1920, 30fps, AAC, 49.73s |
| Loudness (ebur128) | **-14.0 LUFS** integrated, peak -1.4 dB (target -14 ±1, peak < -1 dBTP) |
| Black frames | 0 |
| Frozen frames | 0 (freezedetect n=0.003, d=1) |
| Transcript vs locked script | Word order exact. Diffs are whisper number-normalization only ("a hundred and nineteen" → "119", "forty" → "40", "2-nanometre" → "two-nanometer"); no reordering, no missing phrases. |
| Numbers vs claims.json | Every on-screen number maps to a verified claim: $796.4B (c1), booked to 2028 (c2), no external customers (c3), 2.5 miles + 10× Giga Texas (c4), $119B (c5), 100K wafers/month (c7) |
| Qualifiers | PROPOSED pill on $119B + "largest building on Earth"; "as of Nov 2026" on richest-man claim |
| Source tags | All real: Forbes Nov 6 2026, Tech Insider Aug 7 2026, vlsi.kr Oct 23 2026, AustinIO Oct 2026, Realty Today Oct 12 2026, Taiwan News Oct 14 2025 |
| Frames viewed | Hook 0.5s (EVERYONE WAITS. + wafer), Musk + Forbes strip 2.5s, evidence cards 7.5/18.5/29.5s, Beat 3 scale 25.5s, count-up 34.5s, closer 45/48.5s (TERAFAB + Earth) |
| Sync rule | Every display/logo lands exactly on its spoken word (whisper timings); no beat-timed displays |

## Fix loop 1 (2 issues found, both fixed, re-rendered)

1. **Loudness -19.4 LUFS** (5.4 dB under target). Fixed with ffmpeg
   loudnorm (linear, measured I -19.54 / TP -2.77 / LRA 3.20) → **-14.0 LUFS**.
   Pre-norm render kept as `out/final-prenorm.mp4`.
2. **Freeze 1.33s at 7.7–9.03s** (evidence card hold was fully static after
   the zoom punch). Fixed by making the card zoom continuous (1.0→1.12 over
   the card's whole life instead of a punch + static hold). Re-rendered;
   freezedetect now 0.
3. **Evidence cards rebuilt as HTML quote cards** (found at snapshot review,
   before the fix loop): the captured screenshots were unreadable at 900px
   wide (~10px body text) and their bboxes landed on the wrong lines. Cards
   now show publisher + headline + verbatim key sentence + marker sweep +
   source tag. The PNGs stay in `03-assets/evidence/` as the verification
   artifact; every card quote is verbatim from its screenshot.

## Known gaps (not failures)

- No music, no SFX (VO-only mix). The design system wants music ~20 dB under
  VO + whoosh/tick/impact — no music/SFX assets were sourced for this build.
- No motion B-roll video (stills + push-ins only).
- Captions use the design system's active-word accent (yellow word). Abhiram
  disliked the v1 yellow karaoke background highlight; this is text-colour
  only, much subtler — flag it to him; one-line revert to plain white if he
  hates it.
- c7's card cites Taiwan News (Oct 14, 2025) — fallback; the EDN/TweakTown
  original timed out on capture. Same 100k figure.
- c2's card wording ("already full into 2028") is the article's phrasing,
  not the VO's — the card proves the booking status, not the exact phrase.

## Retention review

Hook in frame 1 (wafer + EVERYONE WAITS.); pattern interrupt at 24.52s
(zoom punch + scale jump, ~50%); evidence card every ~8s; count-up at
33.38s; closer echoes the hook (Earth pull-back + TERAFAB). Longest static
hold is the 3.3s evidence card, now with a continuous zoom. No dead spots
left by the freeze check.
