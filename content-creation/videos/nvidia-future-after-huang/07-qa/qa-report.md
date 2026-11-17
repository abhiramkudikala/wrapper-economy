# QA report - Nvidia future after Huang

Date: 2026-11-13. Video: nvidia-future-after-huang. Gate A approved 2026-11-13 00:06 IST.
Final: `06-remotion/out/final.mp4`, 53.80s, 1080x1920, 30fps, 1613 frames, 12.1 MB.

## Automated checks

| Check | Result |
|---|---|
| Resolution / fps / duration | PASS: 1080x1920, 30fps, 53.80s |
| Loudness (loudnorm measure) | PASS: -14.12 LUFS integrated, true peak -1.40 dBTP |
| Loudness (ebur128 cross-check) | PASS: true peak -1.4 dBFS, LRA 1.0 LU |
| Frozen frames (freezedetect n=-60dB d=1.5) | PASS: 0 frozen segments |
| Black frames (blackdetect) | PASS with note: 6 sub-0.5s windows flagged at pix_th=0.1, all at shot boundaries on the near-black #0B0D10 stage (only small text/caption visible); stricter run (pix_th=0.05, d=0.5) finds 0. No true black frames. |
| Transcript vs locked script (Whisper tiny on final.mp4 audio) | PASS: all 25 sentences present, 140 words; only Whisper mishearings (as/a, chip/ship, OpenAI/open AI, Maia/Maya, TeraFab/TerraFab), same as the VO-only transcription |
| VO quality | PASS: Kokoro af_heart, peak -4.3 dB, mean -22.7 dB, no clipping, no missing sentences |
| Captions | PASS: locked system, Inter 800 word-synced, max 2 lines, active word bold + green selection box; regenerated from real Whisper timings (39 chunks) |
| Sync (qa_sync.py, 27 checks x 2 frames) | PASS: every display absent 0.2s before its word, present 0.1s after; spot-checked visually (S06 TeraFab image + PROPOSED tag, S06 Huang photo, S08 close) |
| Watermark | PASS: @thewrapper.economy on every frame, bottom-right, Inter 700 30px, white 60% opacity (dark ink on the white S03 stage) |
| Frame 1 (hold the reveal) | PASS: source pill + caption only; no photo, no logo, no display text, no hero |
| Static backgrounds | PASS: solid #0B0D10 stages, white S03 only; no shader/animated backdrop |
| Transitions | PASS: none, punch, whip, slide, fade, slide, whip, punch; never the same twice in a row |
| Camera | PASS: drift on every shot, strictly monotonic scale |
| Brand name in video | PASS: "The Wrapper Economy" appears nowhere in VO or on screen (watermark handle only) |
| Em dashes | PASS: none in src/ or publish pack |
| Affair details / spy claims | PASS: none anywhere; no reason for the resignation given |
| Claims audit | PASS: 15 claims (12 CONFIRMED, 1 REPORTED, 2 OPINION/SPECULATION as labelled); TeraFab team-up framed as a question; PROPOSED tag on the TeraFab image; Jobs parallel is history, not a prediction |
| Assets / licences | PASS: all real, verified, manifest entries with licences; credits in publish pack only, never on screen |

## Fix loops used: 1 of 2

1. Silent-track QA (3 fixes): S02 gained a "HIS PERSONAL LIFE IS HIS OWN" line to fill a 2.7s empty stretch; S06 TeraFab image moved earlier (on "friend") so the shot is not text-only for 4.7s; S08 Nvidia logo moved off Huang's face to bottom-left over the jacket (first at top 820 over the nose, then top 980 over the mouth, final top 1560 left 60, 120px). Re-rendered, re-mixed, loudness reproduced exactly (-14.12 / -1.40).

## Loudness note (for the record)

The mix is peaky (VO peaks -4.3 dB, mean -22.7 dB). The stock linear loudnorm pass lands at -15.39 LUFS and a +1.39 dB makeup pushes true peak to -0.44 dBTP; light compression was not enough either (gain pass TP -0.73). What landed cleanly: strong compression on the prenorm (acompressor threshold -30 dB, ratio 5) plus ONE dynamic loudnorm pass (I=-14, TP=-1.5, LRA=11) from the measured values. Verified -14.12 LUFS / -1.40 dBTP, reproduced identically on the re-render. loudnorm_pass.py now records this method. (The `makeup` option is not a valid acompressor option and was removed.)

## Remaining issues

- None blocking. The S01 opening is 1.33s of source pill + caption before "QUIT AS CEO" pops on "quit"; by design (display lands on its keyword).
- The S07 Jobs photo is B-roll visible from the shot start (it is the shot's main visual; the name "Steve Jobs" is only spoken at the end of the 9s shot), so its qa_sync check is keyed to the shot start (word 100) rather than the name word.
- Whisper mishears "Maia" as "Maya" and "TeraFab" as "TerraFab" in transcription; the VO itself says the words correctly (verified by listening to the chunk list and the aligned transcript).

## Deliverables

- Final video: `06-remotion/out/final.mp4` (53.80s, -14.12 LUFS, TP -1.40 dBTP)
- Light copy: `06-remotion/out/final-light.mp4` (6.8 MB, crf 23)
- Silent track: `06-remotion/out/final-silent.mp4` (1613 frames)
- Thumbnail: `06-remotion/out/thumbnail.png` (frame at 50.5s, NO JENSEN, NO GROWTH)
- Publish pack: `06-remotion/out/publish-pack.md`
- Voiceover: `03-assets/audio/vo_full-kokoro.wav` (52.51s, Kokoro af_heart)
- Nothing posted anywhere.
