# QA Report — #17 Nvidia what's-wrong — "The Chips Didn't Break. Something Else Did."

- **Delivered:** 2026-11-10 (IST), after 2 fix loops. NOT published, NOT queued.
- **Hook (H1):** "The world's most valuable chipmaker lost a fifth of its value in a month. The chips didn't break. Something else did."

## Files (verified from disk)
- `out/final.mp4` — 62.30 s, 1080×1920, 30 fps, 1869 frames, 19,605,172 bytes, md5 `bc21220bbfef1b9e5ebea4510fe25512`
- `out/final-light.mp4` — 9,859,028 bytes, md5 `3202ec27bf92ad8c85a20753dcf3b4ad`
- `out/thumbnail.png` — 164,969 bytes, md5 `0260f3eaa4ec24d0015bc06d3654d8e5`
- Script: 161 words, 7 shots (S01–S07). VO: Kokoro af_heart (placeholder), 62.30 s.

## Loudness
- **−14.20 LUFS, true peak −1.49 dB, LRA 1.70** (two-pass loudnorm; corrective pass used). VO compressed first (ffmpeg acompressor, threshold −21 dB, ratio 3) before loudnorm. PASS (target −14 LUFS).

## Sync check — 34/34 PASS
- `06-remotion/out/qa-sync/` — 34 displays × before/after pairs, all viewed. Every display is absent in the before-frame and present in the after-frame, landing on its word.
- Count-ups land exactly on their words (accepted pattern: count runs up and LANDS on the word): −22.6% lands 12.24 on "six"; $96.2B lands 55.12 on "two".
- Note: the $96.2B LANDS check was missing from the first sync run (its storyboard string had no `(at …)` time) — fixed the storyboard string and re-ran; 34 checks total. No re-render needed (storyboard text only, video unchanged).
- Watermark `@thewrapper.economy` visible bottom-right on every frame, small, no box, never over captions.

## Transcript — ratio 0.980 PASS
- Whisper (small, word timestamps) on the final audio: 153/153 tokens after number/punctuation normalisation. All diffs are Whisper normalisations only ("$229" vs "two hundred twenty-nine", "5th" vs "fifth", "%" vs "percent", trailing punctuation). No missing or wrong content words.

## Freeze / black
- **Black: 0 events** (blackdetect d=0.5, pix_th=0.10). PASS.
- **Freeze: 1 event — 43.40–43.90 (0.50 s, exactly at the d=0.5 threshold), S06 opening.** Root cause: S06 opens with only the thin red mono label "PARODY JOKE — NOT REAL" on the flat dark stage; the punch transition + camera drift move too few pixels for the detector's −60 dB floor in the 0.72 s before the first chip pops at 43.96. To the eye it is a normal 0.4 s title-card hold, not a frozen video. Fix loops exhausted (see below); left as a known issue.

## Fix loops used: 2 (max)
- **Loop 1:** S05 HQ photo banner added at shot start; "ALLEGED TARGETING" chip dropped (stamp carries it); S07 $96.2B count-up starts at shot start; camera drift strengthened on all shots (scale 1.10–1.12, translate ±16–18). Result: black 0, freeze 1 (43.40–43.90).
- **Loop 2:** `@thewrapper.economy` watermark component added (composition-level, Inter 700) per his 2026-11-10 03:40 IST permanent order; S06 camera drift strengthened (scale 1.14, translate x 24 / y −16). Result: black 0, freeze still 1 (same 0.50 s window — the thin-label opening is detector-bound, drift cannot clear it).

## Known issues (remaining after 2 loops — listed, not hidden)
1. **Freeze 0.50 s at 43.40–43.90** (see above). Detector-bound title-card hold; visually a normal pause before the first chip.
2. **S06 bottom chip pill runs off the frame edges (cosmetic).** The WordChip "PARODY JOKE, NOT A REAL SPLIT" (top 920, at 5.4) is ~1010 px wide, so its rounded pill border is clipped at both edges — verified at 49.5 s (settled state): the TEXT is fully legible, only the pill border runs off-frame. During the 0.22 s pop-in (scale 1.35→1) the final "T" is briefly cut (visible in `out/qa-sync/27_S06_NOT_A_REAL_SPLIT_chip_after.png`, taken at +0.1 s mid-pop). The parody labelling is intact throughout — the top-of-shot label "PARODY JOKE — NOT REAL" is fully visible for the whole shot, and the VO says "It's a parody joke, not a real split." **One-line fix if a loop 3 is approved:** shorten the chip text to "NOT A REAL SPLIT" (fits; the top label already says PARODY JOKE).

## Rules compliance
- Hold the reveal: frame 1 is hook words + falling chart only; "NVIDIA" lands S02 at 7.62. PASS.
- Static minimal backgrounds only; no ShaderBackground/Pixelfx. PASS.
- Captions: word-synced, speedy_devv selection-box grammar (bold white keyword, thin blue corner-dotted box), never yellow flood. PASS.
- No "The Wrapper Economy" name in the video. No source/credit text on any frame. PASS.
- Alice Huang NEVER named or shown; only the CEO role is named; "alleged — not proven" stamp on screen. PASS.
- Parody joke labelled on screen for the whole shot + in VO; never a real split. PASS (with the chip-clip caveat above).
- Physical heroes are real photos: H100 (Geekerwan, CC-BY-3.0), data centre (BalticServers, CC-BY-SA-3.0), NVIDIA HQ (CC BY-SA 4.0). PASS.

## Lab scorecard (stills round, pre-render)
Hook 9, readability 8, motion 8, variety 9, composition 8, brand 9, sound sync pending → now verified by sync/transcript QA above.
