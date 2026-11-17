# QA report — The Internet Isn't Dead. It's Just Crowded.

- **Date:** 2026-11-09 (build finished ~18:41 IST)
- **Final:** `out/final.mp4` — 1080×1920, 30 fps, 61.27 s, 6 shots, 168 words
- **md5 final.mp4:** `bd31b93f8afabba7ae3a259d709af88a`
- **md5 final-light.mp4:** `c9c80b360c1f5cfb794eb218001d94f4`
- **Loudness:** −14.30 LUFS, true peak −1.52 dB (target −14 ± 0.5, TP < −1 dB) — two-pass loudnorm with a corrective linear pass (first pass landed −14.82, corrective pass brought it to −14.30)
- **Fix loops used:** 0 of 2 (no post-render fixes needed)
- **Status:** DONE — NOT published, NOT queued

## Transcript check (Whisper small, beam 5, on final.mp4 audio)
- Script 168 words vs 168 heard, last word ends 60.48 s.
- **Ratio 0.982.** All 3 diffs are Whisper normalisations only: "percent" heard as "%" (×3 — "Fifty-one percent", "Thirty-seven percent", "ninety percent"). No missing or wrong content words.

## Sync check — 22/22 PASS
For every key display, a frame 0.2 s BEFORE its word time (display absent) and 0.1 s AFTER (display present). Frames in `06-remotion/out/qa-sync/` (sheets `sheet1.png`, `sheet2.png`).
- 22/22 after-frames show the display present.
- 22/22 before-frames show it absent — with two noted exceptions of the same accepted pattern as the harness build: the count-ups (51% at 24.78, 35% at 32.68) are mid-flight in their before-frames because the count starts 1.2 s early and LANDS exactly on the word; the landing itself is word-timed.
- Check 00 (hero text at t=0.00) is degenerate — before==after at frame 0 by construction; the first word starts at 0.00 so there is no earlier frame. Both frames show only "HALF" popped, correct for 0.0–0.1 s.
- Check 13 (S05 question at 41.60) after-frame shows "BUT" only, mid fade-in — the 0.4 s fade transition is still lifting at +0.1 s; the full question is present 0.3 s later.

## Technical checks
- ffprobe: 1080×1920, 30/1 fps, video duration 61.27 s; audio 61.37 s (loudnorm tail padding, normal).
- freezedetect (n=−60 dB, d=0.5 s): **no freeze events**.
- blackdetect (d=0.5 s, pix_th=0.10): **no black segments** (S04's black stage stays above threshold because of the 35% number + photo + chips).
- ebur128 via loudnorm: I −14.30 LUFS, TP −1.52 dB, LRA 1.60.
- Phone test (360 px wide, `07-qa/phone.png` at 26.0 s): hero number, split bar, tags, captions all legible.

## Lab loop (stills) — round 1, 0 fixes
All 12 stills reviewed (`06-remotion/out/stills/`): S01 hook, S02 paper card + reveal, S03 split bar + 51%, S04 black stage + 35% + 90% chip, S05 stamp + chips + banner, S06 payoff + closer. No collisions, no clipping, no unreadable text. One cosmetic note, not fixed: the S06 closer "IS A HUMAN STILL LISTENING?" wraps to two lines and its second line sits close to the caption band — no overlap, legible at 360 px. One transient note: the S03 pixelfx burst speckles the "OF ALL WEB TRAFFIC" label for ~1 s mid-flight (behind the number, by design) — same pattern as the harness build.

## Scorecard (lab loop, 1–10)
1. Hook in first 2 s: 9 — hook words + real phone photo, first frame; theory name nowhere in frame 1 (hold-the-reveal held).
2. Readability at 360 px: 9 — all display text legible; captions black-on-yellow active word reads cleanly.
3. Motion quality: 8 — token eases, continuous camera drift every shot, no jumps (shader at composition level).
4. Variety: 9 — cold open / slide / whip / black-cut / fade / punch, never the same twice in a row; S04 black pattern interrupt at ~48%.
5. Composition: 8 — safe zones respected; S02 reveal wraps to two lines, S06 closer wraps to two lines — both legible.
6. Brand accuracy: 9 — three real Pexels photos, real numbers from primary sources, no invented UI.
7. Sound sync: 9 — 22/22 displays word-timed; SFX (24 events) placed on the same word times; bed fades out before the final line.

## Honest gaps / disclosures
- **VO is Kokoro `af_heart` placeholder** — Abhiram voices finals himself.
- **VO compressed first** (ffmpeg acompressor, threshold −21 dB, ratio 3) before the loudnorm pass, per the standing rule.
- **Photos are Pexels stock** (free licence, no attribution required): hand + phone (a01), Instagram feed on phone (a02), server racks (a03). The a02 photo's background monitor shows a portrait photo on screen — part of the stock photo, not a presenter face.
- **Paper card (S02) is a rebuild** of the Agora Road post's title as our own component — the forum post itself was never screenshotted or zoomed (per the rebuild rule).
- **Caption active word is BLACK text on the #FFD400 box** (not white) — white on yellow fails contrast; black on yellow is the readable form of the locked system.
- **Europol 90% is labelled PREDICTION on screen** — it is a 2022 forecast, not a measurement. The 53% bot figure (2025 data) was deliberately NOT used, to avoid mixing years with the 51% (2024) figure.
- **"The Wrapper Economy" never appears.** No link/DM promise anywhere in the video.
