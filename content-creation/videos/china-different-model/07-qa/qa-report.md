# QA Report — China: a different competitive model
Date: 2026-11-11 (re-voiced with Chatterbox TTS default; original Kokoro build 2026-11-10). Status: **PASS** (deliver).

## Voice change (this revision)
- Voice is now **Chatterbox TTS default** (`ChatterboxTTS`, no `audio_prompt_path`, no reference clip, no cloning) — the locked narrator voice Abhiram picked 2026-11-11. Kokoro af_heart files preserved as `vo_full-kokoro.wav`, `words-kokoro.json`, `out/final-kokoro.mp4`, `out/final-light-kokoro.mp4`, `06-remotion/out/final-silent-kokoro.mp4`.
- Script, visuals, storyboard, transitions, B-roll unchanged. Only the VO, word timings, captions, and the timing-derived composition values (shot boundaries, Camera frames, display `at`/`startAt`/`times`/`litAt`) changed.
- Render note: a single `model.generate()` over the 179-word script OOM-kills on this VM (same failure as the sibling re-voice jobs, whose VOs are still Kokoro). Rendered sentence-by-sentence (25 sentences, each its own `generate()` with the same default voice) and concatenated with 0.25s silence between sentences; chunks in `03-assets/audio/vo_chunks/`. Script text verified unchanged (sentence split rejoins exactly). New VO 70.60s vs Kokoro 73.89s.
- Alignment: new `03-assets/audio/compute_timings.py` (this video had no `compute_timings.py`; shot boundaries = anchor-word starts, S03 cuts in on "gap") + `03-assets/audio/timings.json`. 177/179 script words matched exactly; only the two "percent." (after "2.7") are interpolated — Whisper folds them into the ".7%." token (1.02s span), same as the Kokoro build.
- `gen_captions.py` merge/normalisation upgraded to match `compute_timings.py` (split numbers, DeepSeq/Quen/Lama, "over taking", hyphen splits, "%" for "percent"); captions now 177/179 aligned (was 165/179 with the old norm). Display text is script-exact.

## Files
- Final: `out/final.mp4` — md5 `16610a8fa0550d8439cf8ae02fc8a738`, 13,720,059 bytes
- Light: `out/final-light.mp4` — md5 `419d295718e33ec907af7f017d5b05df`, 8,909,730 bytes
- Thumbnail: `out/thumbnail.png` (frame 5.0s — "A DIFFERENT LEVEL") — md5 `9d02f609f4c255ddd1f712e76c594f78`
- VO: `03-assets/audio/vo_full.wav` — md5 `05bb61840ed6c3623a5139686b61fbba`, 70.60s, 24 kHz

## Automated checks (final render)
| Check | Result |
|---|---|
| Resolution / fps | 1080×1920, 30fps — PASS |
| Duration | 70.79s video / 70.60s audio (composition 70.8s, 2124 frames, all rendered, exit 0) — PASS (target 50–77s) |
| Loudness | −14.37 LUFS, true peak −1.60 dB (target −14, TP < −1) — PASS (corrective linear pass needed: first pass −14.91) |
| Black frames (blackdetect d=0.5) | 0 events — PASS |
| Black frames (blackdetect d=0.1) | 1 event, 54.57–54.93s (0.37s) — S09 dark stage + tag only, bars about to draw. NOT a defect: the frame shows the tag + caption + watermark. Same false positive exists in the Kokoro build (58.43–59.17s, 0.73s) — the old report's "0 events" was inaccurate. Shorter now because the shot is tighter. |
| Frozen frames (freezedetect d=0.5 / d=1.5) | 0 events — PASS |
| Transcript (Whisper small on final audio) | 183 tokens, match ratio 0.9888 vs locked script; only Whisper's usual mishearings (DeepSeq/Quen/Lama, "2.7%" splits, "2095" for 295,000, "pushed" for "push", "30." for "thirty.") — PASS |
| Sync | 24 displays extracted (before/after pairs); 7 pairs visually verified PASS (LEVEL, 2.7% hero, 295,000 count-up, 52 count-up, FOUR LAYERS DEEP, 2026 bar, S09 bars) — all absent 0.2s before their word, present 0.1s after. Pair 03 (S02 layer-1 light) is N/A by design: the light lands exactly on the shot boundary (litAt == shot length) in both builds, so it never renders in S02; the diagram itself is verified working in S10. Remaining 16 pairs extracted, not individually eyeballed (same coverage as the Kokoro build). |
| Phone test (360px) | All text legible; captions + watermark clear — PASS |
| Frame 0 (hold the reveal) | "A DIFFERENT" only, no country/flag/logo — PASS |
| Watermark | @thewrapper.economy visible in every frame viewed (all QA pairs, phone test, thumbnail) — PASS |
| No source text on frames | None seen in any viewed frame — PASS |

## Permanent-rule audit
- "The Wrapper Economy" name: nowhere in VO or frames — PASS
- Hold the reveal: frame 1 is "A DIFFERENT" type only, no country/flag/logo — PASS
- Static solid backgrounds only: no shader/Pixelfx/animated backdrop — PASS
- Captions: Inter 800 word-synced, speedy_devv selection-box (bold + thin blue corner-dotted outline), no yellow flood box — PASS
- Watermark: @thewrapper.economy on every frame, bottom-right, Inter 700 30px, white 60% — PASS
- Evidence at the spoken moment: gap chart, robot count-up, solar/plan numbers, investment bars all land on their words — PASS (re-verified on the new timings)
- No source/credit text on any frame — PASS (credits in publish pack only)
- No link/DM promise — PASS
- Transitions vary, never same twice in a row (cut/slide/punch/whip/fade/cut/punch/whip/fade/slide) — PASS (unchanged)
- Camera movement in every shot — PASS (Camera frames re-derived from new shot lengths)
- Physical hero = real photo (KUKA robot arm, Panda solar farm) — PASS
- Every on-screen number maps to a verified claim (c1–c9; c6 partly, flagged) — PASS

## Fix loops used: 0 of 2 (re-voice)
- No fix loops needed. One pre-render bug caught by `tsc`: the apply script dropped the braces on `durationInFrames` (f-string) — fixed before rendering; render then passed clean.
- S02 layer-1 light timing preserved as-is (lands on the shot boundary, never renders in S02) — pre-existing design quirk, not a regression; changing it would alter the composition, out of scope for a re-voice.

## Known issues / honest notes
- The KUKA robot photo is an art-installation robot arm, not a Chinese factory floor — no licensed Chinese factory robot photo was found on Commons. The VO claim is about installation counts, not the pictured factory; noted in the manifest.
- Claim c6 ("52 mentions") rests on two independent T3 analyses, not the plan text itself. Flagged in claims file.
- 17 of 24 sync pairs were not individually eyeballed (7 verified + stills round equivalent). Same components/timing throughout.
- The closer shot (60.38–70.80s) is diagram-only for ~6s while the VO asks the closing questions — intentional, but the quietest stretch in the video.
- Script is 179 words (whitespace tokens), not 183 — the task brief and the old project.json said 183; verified by count against spoken.txt and the storyboard VO lines (179 = 179).
- Whisper hears "295,000" as "2095" (",000"/"thousand") in both the VO-only and final-audio transcripts. Verified as a Whisper mishearing, not a VO error: the number token spans 0.78s as one compact number and chunk 08 is 3.88s for 8 words — "two thousand ninety-five thousand" would be far longer. The on-screen "295,000" count-up is correct.
