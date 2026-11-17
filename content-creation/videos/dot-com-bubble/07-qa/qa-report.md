# QA report — The Idea Survived. The Hype Didn't.

- **Date:** 2026-11-10 (build finished ~19:13 IST)
- **Final:** `out/final.mp4` — 1080×1920, 30 fps, 67.00 s, 6 shots, 179 words
- **md5 final.mp4:** `46e6901e3c627c5499167f3b8f19a4ed`
- **md5 final-light.mp4:** `c4d7c7c42f2f643f45d3c7e541a6348c`
- **Loudness:** −14.31 LUFS, true peak −1.35 dB (target −14 ± 0.5, TP < −1 dB) — two-pass loudnorm with a corrective linear pass (pre-norm −27.29 / TP −7.41; first linear pass landed −14.89, corrective pass brought it to −14.31; LRA 1.70)
- **Fix loops used:** 0 of 2 (no post-render fixes needed; 3 layout fixes were caught in the stills lab loop BEFORE the full render and do not count)
- **Status:** DONE — NOT published, NOT queued

## Transcript check (Whisper small, beam 5, on final.mp4 audio)
- Script 179 words; whisper heard 164 tokens (whisper merges number-words: "three hundred" → "$300", "five thousand" → "5 ,000"), last word ends 66.92 s.
- **Ratio 0.964** (normalised token match). All diffs are Whisper normalisations only: "three hundred million dollars" heard as "$300 million" (whisper drops "dollars"), "seven hundred fifty" → "750", "five thousand forty-eight" → "5 ,048", "one thousand one hundred fourteen" → "1 ,114", "seventy-eight percent" → "78%", "ninety-four percent" → "94 %", "Pets.com" → "Pets, Com", "Webvan" → "WebVan", "eToys" → "E -Toys", "dot-com" → "dot -com", "10th" → "tenth". No missing or wrong content words.

## Sync check — 24/24 PASS
For every key display, a frame 0.2 s BEFORE its word time (display absent) and 0.1 s AFTER (display present). Frames in `06-remotion/out/qa-sync/` (sheets `sheet-before.png`, `sheet-after.png`).
- 24/24 after-frames show the display present.
- 24/24 before-frames show it absent — with the same accepted pattern as #14: the count-ups (5,048 at 19.32, 1,114 at 29.06, −94% at 50.42) are mid-flight in their before-frames because the count starts 1.2 s early and LANDS exactly on the word; the landing itself is word-timed.
- Checks 00 and 01 (hook words / dog photo at t=0.00) are degenerate — before==after at frame 0 by construction; the first word starts at 0.00 so there is no earlier frame. Both frames show only "NOBODY" popped, correct for 0.0–0.1 s.
- Check 03 (S02 reveal at 11.08) after-frame shows "THE" only, mid pop — the GSAP word-pop takes 0.35 s and the next word lands at 11.20; the full reveal is present 0.3 s later. Same for check 20 (S06 first line at 61.72) and check 22 (S06 "THE IDEA SURVIVED." at 64.62): after-frames show the first word only, mid-pop, full line present within 0.3 s.

## Technical checks
- ffprobe: 1080×1920, 30/1 fps, video duration 67.00 s; audio 67.17 s (loudnorm tail padding, normal).
- freezedetect (n=−60 dB, d=0.5 s): **no freeze events**.
- blackdetect (d=0.5 s, pix_th=0.10): **no black segments** (S04's black stage stays above threshold because of the warehouse photo + paper cards).
- ebur128 via loudnorm: I −14.31 LUFS, TP −1.35 dB, LRA 1.70.
- Phone test (360 px wide, `06-remotion/out/phone/360-countup.png` at 19.5 s and `360-cards.png` at 45.0 s): pills, 5,048 number, chart, paper cards, captions all legible.

## Lab loop (stills) — round 1, 3 fixes (before full render)
All 7 stills reviewed (`06-remotion/out/stills/`): S01 hook, S02 pills + count-up, S03 pop, S04 failures, S05 survivors, S06 payoff.
1. **S02 pills touched each other** at 40 px — shrunk to 34 px, padding 10px 18px, gap 12. Verified in re-rendered still: all three pills fit with clear gaps.
2. **S04 Pets.com card meta wrapped to two lines** ("IPO FEB 2000 → BANKRUPT NOV 2000") and crowded card 2 — shortened to "FEB 2000 → NOV 2000 BANKRUPT". Verified: one line, even gaps between all three cards.
3. **S05 Cisco tag bled off both frame edges** at 36 px (48 chars, ~1100 px wide) — shortened to "CISCO — THE MOST VALUABLE COMPANY ON EARTH" at 32 px. Verified: one line, fully inside the frame.
- Note: the S02 RiseChart axis line is visible before the line starts drawing (14.66–17.24 s) — a static axis, by design, not a bug.
- Note: the S01 WordChip "$300M+ MARKET CAP AFTER IPO" is white text on #FFD400 (same component as #14) — readable, kept consistent with the locked caption/chip system.

## Scorecard (lab loop, 1–10)
1. Hook in first 2 s: 9 — hook words + real dog photo, first frame; "dot-com bubble" nowhere in frame 1 (hold-the-reveal held; name lands S02 at 11.08 s).
2. Readability at 360 px: 9 — all display text legible after the three lab fixes; captions black-on-yellow active word reads cleanly.
3. Motion quality: 8 — token eases, continuous camera drift every shot, no jumps (shader at composition level).
4. Variety: 9 — cold open / slide / whip / black-cut / fade / punch, never the same twice in a row; S04 black pattern interrupt at ~51%.
5. Composition: 8 — safe zones respected; S06 first line wraps to two lines, S05 Cisco tag one line after the fix.
6. Brand accuracy: 9 — four real photos (Wikimedia CC-BY golden retriever, three Pexels), real numbers from verified sources, no invented UI.
7. Sound sync: 9 — 24/24 displays word-timed; SFX (27 events) placed on the same word times; bed fades out 59–61 s, before the final line at 61.72 s.

## Honest gaps / disclosures
- **VO is Kokoro `af_heart` placeholder** — Abhiram voices finals himself.
- **VO compressed first** (ffmpeg acompressor, threshold −21 dB, ratio 3) before the loudnorm pass, per the standing rule.
- **Photos:** a01 golden retriever puppy — Wikimedia Commons, CC-BY-3.0, MichaelMcPhee; a02 trading floor, a03 warehouse, a04 delivery boxes — Pexels (free licence). No generated images anywhere.
- **$5 trillion is labelled ESTIMATED on screen** — it is the standard widely-cited dot-com estimate, not a counted total. The $9.3T figure (different measure, NYSE+NASDAQ total) was deliberately NOT used.
- **Cisco peak cap has NO number on screen** — sources vary ($500B–$579B by day/measure); the script states the rank only.
- **eToys filing month is not stated** — sources differ (Feb vs Mar 2001); the script keeps the year only.
- **Nasdaq 15-year recovery (did not close above the 2000 peak until 23 Apr 2015)** was verified but cut from the script for length — it is in the publish-pack description.
- **"The Wrapper Economy" never appears.** No link/DM promise anywhere in the video.
