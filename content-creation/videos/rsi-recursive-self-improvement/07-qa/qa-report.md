# QA report — RSI: Recursive Self-Improvement, explained

- **Date:** 2026-11-09 (build finished ~08:15 IST; fix loop 1 re-render ~08:30 IST)
- **Final:** `out/final.mp4` — 1080×1920, 30 fps, 76.60 s, 16 shots, 215 words
- **md5 final.mp4:** `c31e816edb632e91b0640f7d7fb0951d`
- **md5 final-light.mp4:** `ae474530e825e13c45317a23adeeaf2f`
- **Loudness:** −14.22 LUFS, true peak −1.35 dB (target −14 ± 0.5, TP < −1 dB) — two-pass loudnorm (linear pass −14.63, corrective pass −14.22)
- **Fix loops used:** 1 of 2 (S07 marker-sweep defect, found in QA, fixed, re-rendered, re-verified)
- **Status:** DONE — NOT published, NOT queued

## Fixes ordered by the task — all applied and verified in the final file
- **(a)** "AlphaEvolve — 23 percent faster training" → "a kernel 23 percent faster". Heard in final audio (Whisper): "AlphaEvolve, a kernel 23 % faster". ✓
- **(b)** "China open-sourced everything" → "China open-sourced its best models". No transcript diff at that line (exact match). ✓
- **(c)** Newer phone photo: `03-assets/images/a06-smartphone-new.jpg` — four Apple iPhone 15 Pro (2023), 1920×1440, CC-BY-SA-4.0, Wikimedia Commons; hero crop `a06-smartphone-hero.jpg` (560×1250). 2016 Pixel XL (a05) superseded, not used. ✓
- **(d)** Hook H1 locked: "What if the best AI in the world ran on your phone?" ✓
- **(e)** Duration 76.60 s (was 76.21 s; +3 words from the two fixes, nothing trimmed). ✓

## Transcript check (Whisper small, beam 5, on final.mp4 audio)
- Script 215 words (214 after punctuation normalisation) vs 205 heard, last word ends 76.32 s.
- **Ratio 0.946.** All diffs are Whisper normalisations only: "I.J." → "IJ", "ReST" → "ReSD", "AlphaEvolve" → "Alpha Evolve", "Tencent's" → "Tencents", "at Anthropic" → "Adanthropic", "%" for "percent", numerals (90/12/14/25) for spelled-out numbers, one inserted "our" before "RSI". No missing or wrong content words. Both wording fixes heard correctly.

## Sync check — 29/29 PASS
For every key display, a frame 0.2 s BEFORE its word time (display absent) and 0.1 s AFTER (display present). Frames in `06-remotion/out/qa-sync/` (`contact_after.png`, `contact_before_crit.png`, `contact_before_rest.png`, `final_s07_sheet.png`).
- 29/29 after-frames show the display present (count-ups mid-flight at +0.1 s read as 4%/12%/5 DAYS/1GB — correct, they count up from the word).
- 29/29 before-frames show it absent. One before-frame needed a pixel check: S02 MODEL v2 node at 4.56 s — 0 bright pixels in the node region (absent), 40 px at 4.86 s (fading in), 1967 px at 5.20 s (in). The thumbnail had suggested otherwise; the pixel test settles it.
- S12 "RIVALS WIN ROWS" line is a static label under the table from shot start (no `at` prop, by design) — not a word-timed display; recorded here so the check list is not misread later.

## Technical checks
- ffprobe: 1080×1920, 30/1 fps, video duration 76.57 s; audio 76.79 s (loudnorm tail padding, normal).
- freezedetect (n=−60 dB, d=0.5 s): **no freeze events**.
- blackdetect (d=0.5 s, pix_th=0.10): **no black segments** (S12's black stage stays above threshold because of the white table + text).
- ebur128 via loudnorm: I −14.22 LUFS, TP −1.35 dB, LRA 1.60.

## Lab loop (stills) — round 1, 7 fixes, all verified in round 2
1. S02/S13 LoopMachine "SMARTER EACH LOOP" label unhidden (counter block moved left 400 / top 180).
2. MarkerSweep `mixBlendMode: multiply` — yellow tints text instead of washing it out (S10 lineup lines now read as highlighted text on black).
3. S12 rival line shortened to "RIVALS WIN ROWS — ASTRA 65.5% · OPUS 87.2%", 28 px, top 1145; loop tag 28 px, top 1195.
4. S12 table sweep narrowed to the AA Index row only (top 330, height 32; measured yellow band 321–353 px in the still).
5. S12 NO GUARDRAILS stamp moved to top 1020.
6. Pixelfx bursts moved BEHIND the big numbers, width 380 (S06 top 550, S08 top 190, S14 top 550, S15 top 390) — sparkle behind digits, no dirt on the numbers.
7. S14 BigNumber `from={1}` (no "0 BILLION" flash); GlowRing moved to top 980, left 700 (clear of the PARAMETERS label).

## Fix loop 1 (post-render) — S07 floating marker-sweep
- **Found in QA:** at 26.64 s a solid olive square floated mid-frame. Cause: the PaperFan MarkerSweep started at local 0.4 s, but the Memory Beyond Recall card only faded in at local 0.7 s — the multiply sweep wiped across empty dark background.
- **Fix:** fan stagger 0.15 s → 0.1 s per card; sweep `at` 0.4 → 0.6 (starts exactly when the MBR card starts fading in).
- **Verified in stills (frames 800, 870) and in the re-rendered final file (26.54/26.74/27.00/29.00):** no square; all three paper cards fan in, the sweep highlights the MBR title, the 8-layer memory stack builds underneath.
- Full re-render + re-mix + re-norm after the fix; loudness unchanged (−14.22 LUFS); new md5 above.

## Scorecard (lab loop, 1–10)
1. Hook in first 2 s: 9 — hook words + crystal art + aurora, first frame.
2. Readability at 360 px: 8 — all display text legible; the benchmark table / lineup card are evidence artefacts (small by nature, key rows rebuilt as components).
3. Motion quality: 8 — token eases, continuous camera drift every shot, no jumps (shader at composition level).
4. Variety: 9 — slide/whip/fade/punch/black-cut vary, never the same twice in a row; S12 black pattern interrupt.
5. Composition: 8 — safe zones respected; S02 label, S12 stamp/line collisions fixed.
6. Brand accuracy: 9 — real assets throughout (official table, real phone photo, real paper titles).
7. Sound sync: 9 — 29/29 displays word-timed; SFX (37 events) placed on the same word times; bed fades out before the final line.

## Honest gaps / disclosures
- **Anatomy Figure replaced by the specced Remotion-native fallback:** the RSI-loop machine is three nodes (MODEL v1 → EVALUATOR → MODEL v2) with a travelling pulse dot and a 1.0×→1.5× counter — same mechanism, built in code, not the anatomy SVG machine. The storyboard specced this fallback.
- **Paper-card serif is the Georgia stack** (Fraunces/Playfair not bundled locally).
- **S13 phone lead-in is a sliver** at the right edge by design; the full phone hero is S14.
- **Hydrogen / Krypton are X-reported, never officially announced** — shown via the lineup image as the report itself, with "let's see what it is" on Krypton. Carbon claims are from Google's official Oct 28, 2026 blog (vendor-run scores; Fairwind-only; rivals win rows).
- **VO is Kokoro `af_heart` placeholder** — Abhiram voices finals himself.
- S07's first ~0.4 s is a near-empty aurora (fan starts at 0.4 s local) — transient, by design of the fan entrance.
- The S12 rival line appears with the table at shot start (static annotation), not on a spoken word — see sync note above.
