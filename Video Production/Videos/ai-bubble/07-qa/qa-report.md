# QA report — Bubbles Pop. The Internet Didn't.

- **Date:** 2026-11-10 (build finished ~20:20 IST)
- **Final:** `out/final.mp4` — 1080×1920, 30 fps, 62.70 s video / 62.88 s audio, 7 shots, 165 words
- **md5 final.mp4:** `f5a462d17053e2ce6b7ee503c8bc3ea0`
- **md5 final-light.mp4:** `fc843ce34ae4b89ba7594432cf78472d`
- **Loudness:** −14.33 LUFS, true peak −1.58 dB (target −14 ± 0.5, TP < −1 dB) — two-pass loudnorm with a corrective linear pass (pre-norm −27.71 / TP −9.04 / LRA 2.40; first linear pass landed −14.87, corrective pass brought it to −14.33; LRA 1.90)
- **Fix loops used:** 2 of 2 (loop 1: S04 fix + upload-77 re-cut; loop 2: caption grammar corrected to the specified v20 SelectionBox — see Re-cut below)
- **Status:** DONE — NOT published, NOT queued

## Transcript check (Whisper small, beam 5, on final.mp4 audio)
- Script 165 words; whisper heard 145 tokens (whisper merges number-words: "seven hundred" → "$700", "four hundred eleven" → "$411"), last word ends 62.58 s.
- **Ratio 0.953** (normalised token match). All diffs are Whisper normalisations only: "seven hundred billion dollars" heard as "$700 billion" (whisper drops "dollars"), "one point two five" → "$1 .25", "sixty-five percent" → "65%", "seventy-eight percent" → "78%", "ninety-four percent" → "94 %", "two thousand" → "2000", "centres" → "centers", "ChatGPT" → "chat GPT", "Nasdaq" → "NASDAQ". No missing or wrong content words.
- Re-run against the final render (audio unchanged across all renders): identical transcript, same ratio.

## Sync check — 26/26 PASS (final render)
For every key display, a frame 0.2 s BEFORE its word time (display absent) and 0.1 s AFTER (display present). Frames in `06-remotion/out/qa-sync/` (sheets `sheet-before.png`, `sheet-after.png`).
- 26/26 after-frames show the display present.
- 26/26 before-frames show it absent — with the same accepted pattern as #14/#15: the count-ups ($216B at 27.30, 1B at 42.84, −78% at 47.58) are mid-flight in their before-frames because the count starts early and LANDS exactly on the word; the landing itself is word-timed. The S04 $216B count starts at shot start (24.58) and lands at 27.30 — its before-frame at 27.10 shows "$143B" mid-count. Check 11 was re-verified at full size on the final render: "$216B" landed at 27.40 (the sheet thumbnail downscale had made it look like "$167B").
- Checks 00 and 02 (hook words / data-centre photo at t=0.00) are degenerate — before==after at frame 0 by construction; the first word starts at 0.00 so there is no earlier frame. Both frames show only "SEVEN" popped, correct for 0.0–0.1 s.
- Check 04 (2024 bar at 6.32) and check 13 (NVIDIA 24× bar at 32.68): after-frames show the bar mid-grow — the grow takes 0.8 s and the label lands at +0.6 s; the display is present and growing on the word.
- Check 06 (2026 bar at 13.22) was re-verified at full size: the before-frame at 13.02 shows only the dashed outline, no "$700B+" label — the sheet thumbnail had made the outline look solid. PASS.
- Sync was run from scratch on all three renders (first, re-cut, final); all three scored 26/26 — the timings never changed, only the visuals.

## Technical checks
- ffprobe: 1080×1920, 30/1 fps, video duration 62.70 s; audio 62.88 s (loudnorm tail padding, normal).
- freezedetect (n=−60 dB, d=0.5 s): **no freeze events** (was 2 events in S04 on the first render — 28.77–29.30 s and 29.47–30.03 s — fixed by the count-up starting at shot start + stronger camera drift 1→1.12 with translate).
- blackdetect (d=0.5 s, pix_th=0.10): **2 segments, both verified false positives — content visible** (see below). The first render had 1 real segment (24.57–26.30 s, empty black S04 opening) — fixed by the count-up starting at shot start.
  - 5.70–6.33 s (0.63 s): frame shows "THE AI BUBBLE" title + "BIG FOUR CAPEX · $ BILLION" header + the three bar baselines — a title beat before the first bar grows at 6.32 s. Verified in `06-remotion/out/qa-black-6s.png`.
  - 26.00–26.57 s (0.57 s): frame shows "$138B" mid-count, large and bright. Verified in `06-remotion/out/qa-black-26s.png`.
  - Why they trip the detector: the new static stage is #0B0D10 (luma ~0.04, below pix_th 0.10) and the visible content covers <10% of pixels in those two moments — and no caption is active in either window (both fall in inter-chunk caption gaps: 5.68–6.32 s and 25.98–26.54 s). This is structural to the solid-dark stage Abhiram ordered (upload-77) — brightening the stage or adding filler would contradict the order. No fix loop spent; documented here.
- ebur128 via loudnorm: I −14.33 LUFS, TP −1.58 dB, LRA 1.90.
- Phone test (360 px wide, `06-remotion/out/phone-sheet.png`, 8 frames across all 7 shots): hook text, bars, $216B, +65% chip (dark text on yellow now), $13B card, 1B, −78%, payoff lines, captions all legible. The blue SelectionBox reads cleanly at 360 px (corner dots visible; no wrap break — "hundred" boxes cleanly on line 2 of the 2-line caption). The "≈ $5 TRILLION LOST · ESTIMATED" chip is edge-to-edge at 360 px but fully readable (same as round 1 at full res).

## Lab loop (stills) — round 1 (before first full render), 1 fix
All 7 stills reviewed (`06-remotion/out/stills/`): S01 hook, S02 bars, S03 loop, S04 black, S05 users, S06 mirror, S07 payoff.
1. **S02 $700B+ label overlapped the "BIG FOUR CAPEX" header** (tallest bar column 554 px > 470 px flex height) — shrank bar heights (156/255/434 → 130/210/350), split the 2026 year label into "2026" / "GUIDANCE" two lines, raised flex height 470 → 520. Verified in re-rendered still: clean, no overlap.

## Re-cut (fix loops 1 + 2) — what changed vs the first full render
Ordered mid-build by Abhiram's voice note upload-77 (2026-11-10 01:17 IST, permanent rule — see `04-design/banned.md`, `05-storyboard/storyboard.md`, and `own-style.md` §5d/§5e):
1. **ShaderBackground / Pixelfx REMOVED** — the teal/magenta animated wash irritated him. The component files were DELETED from the build tree (`src/ShaderBackground.tsx`, `src/PixelfxEffect.tsx` — nothing imported them anymore). Backgrounds are now static solid colours: #0B0D10 dark stage, S04 pure black. Camera movement lives on the photo/diagram layer only (slow push-in/drift), never on the backdrop.
2. **Caption grammar changed to the v20/v23 SelectionBox** (studied in `own-style.md` §5e keyword-typeface device + `ref-batch-2026-11-08/breakdowns/v20-reel-Dd6U-v6MMiY/`): the active word is a BOLD WHITE keyword inside a thin BLUE corner-dotted selection box — #2E6BFF outline + 4 corner handle dots, dark-blue fill `rgba(46,107,255,0.25)` on the dark stage. The Figma-style text-selection device. NO yellow flood, NO yellow active word. Word-synced Inter 800, max 2 lines unchanged; inactive words stay #F5F5F2.
   - Correction inside the re-cut (loop 2): the first re-cut attempt used a restrained yellow tint (`rgba(255,212,0,0.16)`, yellow text, no outline) — restrained but still yellow and NOT the specified device. It was built, QA'd (26/26, 0 freeze, same loudness), and then superseded BEFORE delivery when the HOLD task cited the exact v20 grammar (blue corner-dotted box). The final render uses the true SelectionBox. Neither intermediate render was delivered.
3. **S04 fix** (the QA failure from the first render): $216B count-up now starts at shot start (startAt 0, dur 2.72, LANDS exactly on the word at 27.30) instead of starting at 1.52 s; the "NVIDIA REVENUE · FISCAL 2026" label is a separate MonoTag landing on the "Nvidia" word at 26.54.
4. **Camera drift strengthened on all 7 shots** (scale 1.08–1.12 + ±8–16 px translate, strictly monotonic) — the drift is now the motion source since the shader is gone; freezedetect went from 2 events to 0.
5. **WordChip accent text #FFFFFF → #111111** (dark on yellow).
- Lab verification of the final grammar (`06-remotion/out/stills/v2-box-f*.png`): the box reads exactly like the v20 device at full size — mid-line ("over" in a 2-line caption), line-end ("last"), and on the black stage. No collisions with neighbouring words, no wrap breaks. 0 fixes needed.
- Side effect: final.mp4 shrank 18.2 MB → 11.7 MB (static frames compress far better than the animated shader).

## Scorecard (lab loop, 1–10)
1. Hook in first 2 s: 9 — hook words + real data-centre photo, first frame; "AI bubble" nowhere in frame 1 (hold-the-reveal held; name lands S02 at 5.50 s).
2. Readability at 360 px: 9 — all display text legible; blue SelectionBox reads cleanly at small size; $5T chip edge-to-edge but readable.
3. Motion quality: 8 — continuous camera drift every shot, no jumps; bars/counts/diagrams move on word times; no animated background by order.
4. Variety: 9 — cold open / slide / whip / black-cut / fade / slide / punch, never the same twice in a row; S04 black pattern interrupt at ~39%.
5. Composition: 9 — safe zones respected; S02 bar fix held; S04 label sits cleanly under the number; storyboard stays very clear on solid stages.
6. Brand accuracy: 9 — three real photos (Wikimedia CC-BY data centre, CC-BY H100 GPUs, Pexels trading floor), real numbers from verified sources, no invented UI.
7. Sound sync: 9 — 26/26 displays word-timed; SFX (24 events) placed on the same word times; bed fades out 54–56 s, before the final line at 56.70 s.

## Honest gaps / disclosures
- **VO is Kokoro `af_heart` placeholder** — Abhiram voices finals himself. **Voice-change question OPEN:** upload-77 says he wants the voice changed for future projects; what to change it to (his own voice vs a different AI voice) was asked 2026-11-10 and is unanswered — Kokoro kept for this video, do not switch unilaterally.
- **VO compressed first** (ffmpeg acompressor, threshold −21 dB, ratio 3) before the loudnorm pass, per the standing rule.
- **Photos:** a01 data centre — Wikimedia Commons, CC-BY-SA-3.0, BalticServers; a02 H100 GPUs — Wikimedia Commons, CC-BY-3.0, Geekerwan (top 100 px cropped to remove the channel logo); a03 trading floor — Pexels photo 5833757, Pexels Licence, **reused as a real copy from dot-com-bubble** (fresh Pexels fetch failed, Commons alternatives were wrong subjects). No generated images anywhere.
- **OpenAI $1.25T is labelled REPORTED on screen** (card: "REPORTED · FIRST CLOSE $11B"; VO: "reportedly") — Bloomberg Nov 6 2026, unnamed sources, OpenAI declined to comment; round not closed.
- **$5 trillion dot-com loss is labelled ESTIMATED on screen** — the standard widely-cited estimate, not a counted total.
- **Nvidia P/E ~24× is labelled AS OF NOV 6, 2026** — a market snapshot, not a permanent figure.
- **$411B / $700B+ are total Big Four capex** (data centres + chips ~60%), not 100% AI spend — labelled "BIG FOUR CAPEX" on screen; VO says "on data centres".
- **blackdetect 2 segments are threshold artefacts** (see Technical checks) — both frames verified to show their intended content.
- **"The Wrapper Economy" never appears.** No link/DM promise anywhere in the video.
