# QA: The leaderboard is branding (kayn.-style, Hypit)
Date: 2026-11-14 ~02:40 IST. Build: `bld_20261113T203623316Z_04746FA0A0`
(900 frames rasterized in ~67s, single headless Chromium, $0).

## Deliverable
- `out/final-silent.mp4` — 720x1280, 30fps, 30.000s, 218,948 bytes,
  h264 + AAC. **SILENT render: the audio track is digital silence**
  (volumedetect mean/max -91.0 dB). This is NOT `final.mp4`.
- Source: `productions/leaderboard/leaderboard.svml` + `look.svs` +
  `leaderboard.svrun`; bars rendered by `prep_bars.py` (PIL, Inter 800).

## What was built
5 beats, 900 frames, Gate A script verbatim (75 words):
1. Hook 0-4s, white, black type: "One number decides / which AI looks smartest."
2. Thesis 4-8s, black card (red corner starbursts), red type, one line at a
   time: "The Intelligence Index." / "Nine tests, one score." /
   "That score is the status."
3. Proof 8-16s, white, REBUILT bar component (not the dense source chart):
   bars tick in one by one: Fable 65, then Carbon 60 + Opus 59, then
   Hydrogen 54 with the green arrow. Text above the bars carries the VO.
4. Counter 16-25s, white: "But the top score never / wins every test.",
   "Hydrogen beats Argon / on the index,", then red numbers
   "Claude 63.9 vs Hydrogen 57.0" with "Terminal-Bench. / OSWorld. /
   Science tests." popping in one by one below.
5. Close 25-30s, black end card, white type, no wordmark, no brand name:
   "The leaderboard is branding." / "The product is the proof." /
   small "Follow for more."

Text measured with the real Inter 800 font before sizing: longest line
494px ("The leaderboard is branding.") in a 634px frame, so nothing wraps.
All wraps at word boundaries. No brand name, no source text on any frame.

## VO status: PENDING (memory)
Chatterbox default needs ~4.5 GB free. At build start: **481 MB available**
(142 MB free). After the build: 1,144 MB available. Still far short.
No fallback was used (per the brief: no silent Kokoro substitution).
Visual timing is locked to the script at ~150-180 wpm per beat; a final
sync pass against real Chatterbox word times is required once the VO exists.
Loudness (-14 LUFS, TP < -1.0 dBTP) applies to that final VO mix, not to
this silent render.

## Frame-by-frame verdict (all PASS)
- t=2s (hook): both lines whole words, clean, well inside margins. PASS.
- t=3.9s (wipe1 mid-sweep): crisp black 4-point star entering bottom-left,
  sweeping diagonally across white; hook text untouched above it. PASS.
- t=4.1s (thesis card): black card, red corner starbursts; wipe star
  invisible on black by design (same as v13 v3). PASS.
- t=6s (thesis): "Nine tests, one score." red, whole words, centred. PASS.
- t=12s (proof, bars-2): "Gemini Carbon" above; bars Fable 65, Carbon 60,
  Opus 59, sharp, numbers correct and readable. PASS.
- t=14.5s (proof, bars-3): all four bars 65/60/59/54, green arrow marking
  the Hydrogen row, "That gap is the whole story." PASS.
- t=20s (counter): "Hydrogen beats Argon", whole words. PASS.
- t=22.5s (counter numbers): "Claude 63.9 vs Hydrogen 57.0" red, centred,
  numbers correct. PASS.
- t=24.5s (counter names): numbers plus all three test names stacked,
  no overlap, no garble. PASS.
- t=28s (close): both close lines white on black, inside margins. PASS.
- t=29.5s (close end): both lines + "Follow for more.", nothing clipped. PASS.
- No mid-word breaks anywhere. No duplicate labels. No stray artifacts.

## Notes / deviations (honest)
- Counter numbers carry the names ("Claude 63.9 vs Hydrogen 57.0") instead
  of the bare "63.9 vs 57.0", so the beat reads on mute (sound-off rule).
  The exact numbers are present, in order, correct.
- Wipe star is black, so it is invisible during the black half of the two
  white-to-black transitions; the visible sweep happens on the white side.
  Same behaviour as the v13 v3 test render.
- No @thewrapper.economy watermark in this render (matches the v13 v3
  style reference); add it at the publish step if the publish pipeline
  requires it.
- The v13 v4 polish (serif wordmark + two-size text) is still PARKED.

## Next step to finish the video
Render the Chatterbox default VO in a quiet window (MemAvailable >= 4.5 GB),
get word times (faster-whisper small), re-time the SVML text windows to the
real word times, swap `silent.wav` for the VO, rebuild, loudnorm to -14 LUFS
(TP < -1.0 dBTP), re-QA, save as `out/final.mp4`.

## FINISHED — final render with Kokoro VO (2026-11-14 ~02:50 IST)
Abhiram approved Kokoro explicitly 02:11 IST Nov 14 ("Go with korako voice").
No Chatterbox, no am_michael, no other voice used.

### VO details
- Voice: **Kokoro af_heart** ONLY, local kokoro_onnx (`~/kokoroenv`),
  model `~/.cache/hyperframes/tts/models/kokoro-v1.0.onnx`, speed 1.0,
  lang en-us. Single full-script render, clean first try (no chunking needed).
- File: `out/vo_full-kokoro.wav` — 27.26s, 24 kHz, 73 words (~161 wpm),
  peak 0.5475, RMS 0.0739. Script verbatim from `01-script/spoken.txt`.
  Render script: `render_vo_kokoro.py`.
- Word times: `out/words.json` (faster-whisper `small`, CPU int8,
  `~/whispenv`; 76 tokens incl. "5"/".2" split). Transcript matches the
  script except two ASR mishearings of proper nouns ("Argonne" for Argon,
  "Rose" for rows) — timings used, spellings not trusted. Note: the first
  whisper run failed on the malformed proxy vars (httpx InvalidURL);
  fixed with `env -u no_proxy -u NO_PROXY -u NODE_USE_ENV_PROXY
  -u http_proxy -u https_proxy -u HTTP_PROXY -u HTTPS_PROXY
  HF_HUB_DISABLE_XET=1` (same fix as AGENTS.md voice-note note).
- Timeline RE-TIMED to the real word times (SVML windows, all frame-exact):
  beats now cut on each first word's onset — hook 78f, thesis 135f,
  proof 219f, counter 291f, close 135f; **total 858f = 28.6s** (was 30.0s;
  the VO runs faster than the 150 wpm estimate, so the 30s layout had
  ~1.5s of dead air per beat boundary). Every text window starts on its
  phrase's first-word onset; bars tick in on the spoken numbers
  (Fable 65 at "Claude" 223f, Carbon 60 + Opus 59 at "Gemini" 334f,
  Hydrogen 54 at "That gap" 386f). VO padded with silence to 28.6s
  (`productions/leaderboard/assets/vo-kokoro.wav`) so the audio spans
  the full timeline. Build: `bld_20261113T204550338Z_F09483D82E`
  (858 frames, ~66s), exported to `productions/leaderboard/runs/final-vo.mp4`.

### Loudness (measured on the delivered file, loudnorm re-analysis)
- **-14.16 LUFS, true peak -1.21 dBTP, LRA 4.6.** Target met.
- Two-pass loudnorm (I=-14, TP=-1.0, LRA=11; measured I -22.59, TP -8.13,
  LRA 4.70, thresh -33.05, offset 0.07). First pass-2 (TP=-1.0) re-measured
  at TP -0.67 dBTP after AAC encoding, so pass 2 was redone with TP=-1.5
  headroom; final file re-measures -14.16 LUFS / -1.21 dBTP. Audio verified
  real: volumedetect mean -17.4 dB, max -1.2 dB (silent render was -91 dB).
- Video stream exactly 28.600s / 858 frames; audio stream 28.700s
  (0.1s AAC encoder padding, trailing silence, harmless).

### Watermark
- `@thewrapper.economy`, Inter 700, 30px, white 60% opacity, no box,
  bottom-right (24px right margin, baseline ~1244). Rendered as a
  transparent PNG (`out/watermark.png`, `make_watermark.py`) and overlaid
  with ffmpeg on the Hypit render before loudnorm (`out/final-wm.mp4`
  intermediate). Visible on the black beats; white-on-white on the white
  beats by design (standing rule: white watermark). Never covers any
  caption or number (lowest on-screen text ends ~y1075; watermark ~y1214+).

### Deliverable
- `out/final.mp4` — **720x1280, 30fps, 28.600s, 648,808 bytes, h264 + AAC,
  -14.16 LUFS, TP -1.21 dBTP.** `out/final-silent.mp4` untouched
  (218,948 bytes, 30.000s). sha256 `2ae729b8c8bbdde1…`.

### Frame-by-frame verdict, final render (all PASS)
Checked at the new sync points (frames read with my own eyes):
- f3 (0.1s, "One" onset): "One number decides", whole words. PASS.
- f27 (0.9s, "which" onset): both hook lines, clean. PASS.
- f90 (3.0s): thesis card, "The Intelligence Index." red, corner
  starbursts crisp, watermark visible, not covering text. PASS.
- f135 (4.5s): "Nine tests, one score." red. PASS.
- f175 (5.8s): "That score is the status." red. PASS.
- f223 (7.43s, "Claude" onset): "Claude Fable 5.2" + bars-1 (Fable 65)
  tick in exactly on the word. PASS.
- f270 (9.0s, "sits" onset): both proof lines + bar 65. PASS.
- f334 (11.13s, "Gemini" onset): "Gemini Carbon" + bars-2 (65/60/59)
  tick in exactly on the word. PASS.
- f390 (13.0s, "That gap" onset): all four bars 65/60/59/54, green
  arrow on Hydrogen, "That gap is the whole story." PASS.
- f435 (14.5s, "But" onset): counter line appears on the word; the wipe
  star's trailing edge clips the not-yet-spoken word "never" for its
  last ~3 frames (see note below). Spoken word "But" fully visible. PASS.
- f440 (14.67s): "But the top score never" fully clean, whole words. PASS.
- f513 (17.1s, "Hydrogen" onset): "Hydrogen beats Argon", clean. PASS.
- f575 (19.17s, numbers onset): "Claude 63.9 vs Hydrogen 57.0" red,
  centred, numbers correct. PASS.
- f640 (21.33s): numbers + "Terminal-Bench." PASS.
- f700 (23.33s): numbers + all three test names stacked, no overlap. PASS.
- f731 (24.37s, close onset): "The leaderboard is branding." white on
  black, inside margins, watermark in place. PASS.
- f785 (26.17s): both close lines. PASS.
- f830 (27.67s): both lines + "Follow for more." PASS.
- f850 (28.33s, end hold): all three lines + watermark, nothing clipped. PASS.
- Wipe mid-sweeps checked: f75 (wipe1) star enters bottom-left, hook text
  untouched; f80 black card opens 5f before "The" (wipe completing, no
  text yet — correct); f216 (wipe2) star sweeps over bars-1, text starts
  4f after the wipe ends. Starbursts crisp throughout. PASS.
- No mid-word breaks anywhere. Numbers 65/60/59/54/63.9/57.0 all
  readable and correct. No duplicate labels. No stray artifacts.

### Notes / deviations (honest)
- Total is 28.6s, not 30.0s: the real VO (27.26s) is faster than the
  150 wpm estimate the silent layout used. Beats were re-cut to the real
  word onsets rather than padding with dead air.
- At f435 the wipe star's trailing edge briefly crosses the unspoken word
  "never" (3 frames, 0.1s) while "But" is being spoken; the full line is
  clean from f438, 20 frames before "never" is spoken (458f). Same wipe
  behaviour as the v13 v3 test render; no spoken word is ever obscured.
- The thesis card opens text-free for 5 frames (78-82f) while wipe1
  completes; "The" lands exactly on its onset at 83f.
- Watermark is invisible on white beats (white on white) and visible on
  black beats, per the standing white-watermark rule.
- v13 v4 polish (serif wordmark + two-size text) still PARKED.
