# QA Report — Meta's comeback (The Wrapper Economy)

**Date:** 2026-11-11 · **Build:** Remotion 4.0.541, 1080×1920, 30fps, 2062 frames
**Final file:** `out/final.mp4` — md5 `7f7472be8d10fb601fd7c5f90422d389`, 10,929,064 bytes
**Duration:** 68.74s (ffprobe 68.80s incl. container rounding) · **Voice:** Chatterbox TTS (default — locked narrator voice)
**Fix loops used:** 0 of 2 max (no issues found in re-voice QA)

## Verdict: PASS — with 1 remaining nit (carried over from the Kokoro build, listed below)

Re-voice of the 2026-11-10 Kokoro build: script, visuals, storyboard, transitions, and B-roll unchanged. Only the voiceover (now Chatterbox TTS default, rendered sentence-by-sentence in `03-assets/audio/vo_full.wav`, 67.59s), word timings, captions, and timing-derived composition values changed. The Kokoro version is preserved as `out/final-kokoro.mp4` (md5 `6fb92592a60f3d1ac9c588e16734d862`) and `out/final-light-kokoro.mp4`.

## Checks

| Check | Result | Evidence |
|---|---|---|
| Format | PASS | 1080×1920, 30fps, h264 + AAC, 68.74s |
| Loudness | PASS | **−14.08 LUFS** (target −14, tol ±0.5), true peak **−1.42 dB** (under −1), LRA 2.00 |
| Transcript vs locked script | PASS | Whisper re-transcription of final audio: all 191 script words present, in order (181/186 canonical units matched; the 5 unmatched are "dollars"/"percent" normalised to $/% by whisper). Diffs are whisper normalisation only ("Adry built." / "A3 built" for "It rebuilt.", "3 .64", "$64.6", "26%", "$34.9"). Last word ends 67.36s |
| Sync — 19 display events | PASS | Before/after frame pairs extracted from final.mp4 for all 19 events (S01 FALLEN/AI?/GAME, S02 LLAMA tag, S03 3.64B count-up + Monetization chip, S04 mark + Ohio, S05 $64.6B + UP 26% + AD +14%, S06 bars + FCF, S07 highlight + $22.88B, S08 COMEBACK + underline, S09 mark + OWN). Every display absent in the before-frame, present in the after-frame, landing on the spoken word — all 19 viewed |
| Frame 1 / hold the reveal | PASS | Frame 1: big blue "?" + captions only. No hero, logo, wordmark, or Meta name. Meta mark first appears S04 on "Muse" |
| Watermark | PASS | "@thewrapper.economy" bottom-right on every sampled frame; dark ink on the white S07 stage, white 55–65% elsewhere |
| No source/credit text on frames | PASS | No source line on any frame. "META — Q3 2026 RESULTS" on the S07 evidence card is an in-frame source label on a rebuilt card (house grammar, not a credit line) |
| No moving background | PASS | All stages static solid colours / still photos with slow camera drift only |
| Caption system | PASS | Inter 800 word-synced, bold keyword + selection-style box (thin corner-dotted outline) throughout |
| Black detect | PASS (false positives) | 3 segments flagged: 36.83–37.57 (S06 pre-bar gap), 53.1–54.1 (S08 start gap), 64.57–65.27 (S09 gap before kinetic words). All are intentional dark-stage VO pauses — verified visually, not black frames (header/mark/captions visible in each window) |
| Freeze detect | PASS (false positives) | 6 segments flagged: 27.27–28.03, 29.33–29.83, 30.40–30.90 (S05 VO pauses between number words), 36.83–37.57, 54.67–55.20, 64.57–65.27 (same gaps as black detect). All are intentional holds with slow camera drift below the detector's −60 dB noise floor; captions change through the windows |
| Phone readability (360px) | PASS | 15-frame contact sheet at 360px wide: hook, HQ photo, diagram, and captions all legible |

## Fix loops

None — no real issues found in the re-voice QA. (Original Kokoro build used 2 of 2 loops: mark transparency + S07 label; S01 kinetic collision. Those fixes carry over unchanged.)

## Remaining nit (not fixed — carried over from the Kokoro build, cosmetic only)
- **S03 empty top zone:** for the first ~3s of S03 (11.63–14.60s) the top ~40% of the frame is empty black before the 3.64B count-up starts at 14.60s. The four asset chips sit mid-frame. Acceptable — captions carry the beat — but a future build could start the count-up earlier or raise the chips.

## Known gaps (from build, not QA)
- No archival setback footage exists for the S01 opening; the "?" + kinetic type treatment stands in (recorded, not a blocker).
- Data-centre photo is a generic CC-BY-SA-3.0 stock photo (BalticServers.com), NOT a Meta facility — credited as such in the publish pack.
- SEC 10-Q link returned HTTP 403 via the text fetcher and was not re-attempted; no script figure depends on the 10-Q alone (all from the T1 press release).
- Re-voiced 2026-11-11 with Chatterbox TTS default, the locked narrator voice (picked 2026-11-11 10:08 IST after the blind test). SFX and bed re-timed to the new VO (`06-remotion/regen_sfx_chatterbox.py`); bed fade-out now 60.7–62.7s, ending 0.26s before the final line.

## Files
- `out/final.mp4` — deliverable (10.9 MB)
- `out/final-light.mp4` — light encode (crf 23)
- `out/thumbnail.png` — frame at 1.0s
- `out/publish-pack.md` — caption, sources, credits, title options
- `out/final-kokoro.mp4` / `out/final-light-kokoro.mp4` — previous Kokoro version, preserved
- `06-remotion/out/qa-sync-chatterbox/` — 19 before/after sync pairs + frame1 + black-window frames + phone.png
- `06-remotion/out/qa-final-words.json` — whisper transcript of the final audio
