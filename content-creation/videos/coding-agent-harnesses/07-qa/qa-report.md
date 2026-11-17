# QA report — The Model Isn't the Agent. The Harness Is.

- **Date:** 2026-11-09 (build finished ~19:46 IST)
- **Final:** `out/final.mp4` — 1080×1920, 30 fps, 65.50 s, 6 shots, 184 words
- **md5 final.mp4:** `923729281920855c328f50776ee86f5a`
- **md5 final-light.mp4:** `bb2aa7e41f3bc7c80e983791c1657c4e`
- **Loudness:** −14.19 LUFS, true peak −1.75 dB (target −14 ± 0.5, TP < −1 dB) — two-pass loudnorm (linear pass −14.60, corrective pass −14.19)
- **Fix loops used:** 0 of 2 (no post-render fixes needed)
- **Status:** DONE — NOT published, NOT queued

## Transcript check (Whisper small, beam 5, on final.mp4 audio)
- Script 184 words (179 after punctuation normalisation; 6 em-dashes are not spoken) vs 177 heard, last word ends 64.90 s.
- **Ratio 0.933.** All 8 diffs are Whisper normalisations only: "$9" for "nine dollars", "$200" for "two hundred dollars", "Lang chain" for "LangChain", "66%" for "66 percent", "Clawed" for "Claude", "Open code" for "OpenCode", "DeepSeq" for "DeepSeek", "links" for "link's". No missing or wrong content words.

## Sync check — 35/35 PASS
For every key display, a frame 0.2 s BEFORE its word time (display absent) and 0.1 s AFTER (display present). Frames in `06-remotion/out/qa-sync/` (`contact_after.png`, `contact_before.png`).
- 35/35 after-frames show the display present (count-up mid-flight at +0.1 s reads 53.9% — correct, it counts up from the word; S06 title shows "HARNESS" only at +0.1 s after "harness" — "ENGINEERING" pops on its own word 0.3 s later).
- 35/35 before-frames show it absent. Check 00 (hook text at t=0.00) is degenerate — before==after at frame 0 by construction; the first word starts at 0.00 so there is no earlier frame. One before-frame was verified individually at full res: check 20 (TERMINAL-BENCH 2.0 tag, 32.62 s) shows the S03 cards with no tag; check 21 (count-up, 36.32 s) shows the black stage with the tag but the number still at opacity 0.
- S04 "TOP 30 → TOP 5" reads dim in a still 0.04 s after its pop (mid-fade-in) — transient, full opacity 0.1 s later.

## Technical checks
- ffprobe: 1080×1920, 30/1 fps, video duration 65.50 s; audio 65.69 s (loudnorm tail padding, normal).
- freezedetect (n=−60 dB, d=0.5 s): **no freeze events**.
- blackdetect (d=0.5 s, pix_th=0.10): **no black segments** (S04's black stage stays above threshold because of the yellow 66.5% number + text).
- ebur128 via loudnorm: I −14.19 LUFS, TP −1.75 dB, LRA 1.60.
- Phone test (360 px wide, `07-qa/phone.png`): hero text, photo, chips, captions all legible.

## Lab loop (stills) — round 1, 6 fixes, all verified in round 2
1. S04 pixelfx burst moved BEHIND the big number (was covering the DEEPAGENTS-CLI label).
2. S06 pixelfx burst moved BEHIND the repo card (was covering the card title/logo).
3. S06 stats (14 LECTURES / 8 PROJECTS) rebuilt as in-flow `Timed` pops — the nested absolute Pops had rendered at the card's top-left, over the logo, and the stats were invisible.
4. S05 T3 phone thumb rebuilt as an in-flow `Timed` flex child — the absolute Pop had landed on the row's top-left, over the T3 logo, covering the tag text.
5. White circle behind every logo mark (dark Anthropic/walkinglabs marks were unreadable on the dark stage).
6. T3 row text sizes reduced (name 52, tag 28, sub 22) — the "CONTROL SURFACE — NOT A HARNESS" sub-line was clipping at the row's bottom edge.
- Thumbnail re-extracted at 2.0 s (the 1.0 s frame had only half the hook text popped in).

## Scorecard (lab loop, 1–10)
1. Hook in first 2 s: 9 — hook words + real arcade photo, first frame.
2. Readability at 360 px: 9 — all display text legible; captions black-on-yellow active word reads cleanly.
3. Motion quality: 8 — token eases, continuous camera drift every shot, no jumps (shader at composition level).
4. Variety: 9 — cold open / slide / whip / black-cut / slide / punch, never the same twice in a row; S04 black pattern interrupt at ~50%.
5. Composition: 8 — safe zones respected; S05/S06 collisions fixed in round 2.
6. Brand accuracy: 9 — real logos throughout (GitHub org avatars), real arcade photo, real phone photo.
7. Sound sync: 9 — 35/35 displays word-timed; SFX (34 events) placed on the same word times; bed fades out before the final line.

## Honest gaps / disclosures
- **VO is Kokoro `af_heart` placeholder** — Abhiram voices finals himself.
- **Logos are GitHub org avatars**, not the products' standalone brand marks (Anthropic, OpenAI, SST, DeepSeek, pingdotgg, walkinglabs) — used for commentary/identification; Codex avatar is only 200 px, displayed at 92 px.
- **The harness diagram (S02) and comparison cards (S03) are code-built components**, not screenshots — the numbers are real; no screenshot was zoomed (per the rebuild rule).
- **Caption active word is BLACK text on the #FFD400 box** (not white) — white on yellow fails contrast; black on yellow is the readable form of the locked system.
- **$9 / $200 figures** are the course README's reading of Anthropic's cost/time table, consistent with Anthropic's own "over 20x more expensive" (200/9 ≈ 22x) — provenance in the publish pack, not on screen.
- S04 count-up starts at 52.8% (the measured deepagents-cli baseline), not 0 — it counts 52.8 → 66.5.
