# Sakhi Cycle Series — Day 1 Build Note

**Video:** "28 Days Inside Your Cycle" — Day 1: first day of menstruation.
**Status:** BUILT — fix loop 2 complete (QA loop 2's 2 must-fixes L1 + C1 + P4 remainder verified in the delivered file); both QA loops are used up, so this is the final cut — awaiting the owner's approval before anything is posted or scheduled.
**Final file:** `~/workspace/content-creation/videos/sakhi-cycle-series/day-01/out/final.mp4`
**Final runtime:** 66.99 s (2009 frames @ 30 fps) — VO 66.57 s + 0.6 s tail (last word ends 66.36 s).
**VO voice:** Kokoro TTS `af_heart` (female placeholder, as approved; a real female voice is the plan for finals).
**Narration:** the "Full narration" block from `SCRIPT.md`, exactly as written — verified byte-identical, **183 real words** (192 tokens incl. 9 em-dash tokens; the v2 build note's "191" counted 9 em-dash tokens over a 182-word script — the doc's 182 was right then, and the one-word fact fix ("about") makes it 183 now).

## What was built

- Remotion 4.0.541 project in `06-remotion/` (copied from the DeepSeek base; `node_modules` is a symlink to the TeraFab project's installed modules, same as the DeepSeek project).
- 9:16, 1080×1920, 30 fps. Plum stage `#1D0D17` + drifting pink bokeh dust every shot; HER pink `#D05090` / rose `#B03070` + glow; gold `#E9B949` labels and gold-outline stat chips; karaoke captions top-centre with the selection-box style (active word bold white in a thin light blue-grey rounded rect with 4 corner handles, rest medium grey). Morphs/dissolves only, zero hard cuts; slow push-in/drift in every scene.
- The uterus is the hero: code-built SVG render (gradient body, triangular cavity, shedding lining layer, fallopian tubes + ovaries, blood-flow vessels, cervix) that squeezes, glows, sheds lining, pinches flow lines, and flashes maroon.
- Anu is a faceless code-built flat-vector illustration (from behind / silhouette / hands and posture only, never a photo, never a real person).
- Captions and chip pops are driven ONLY by `words.json` (faster-whisper tiny word timings on the rendered VO). Chips: `♥ 48 HOURS — PEAK` at 20.24 s, `♥ 400 mmHg` at 29.46 s, `♥ 30–40 mL` at **38.50 s** (moved from 38.14 s by the Beat 6 re-record) — each pops exactly on its spoken number word, never before, and is fully readable ~0.15 s later (fix loop 1, P5).
- The uterus squeezes on ONE continuous global 1.4 s cycle (`sqCycle` in `src/SakhiDay01.tsx`, keyed on global video seconds, not shot-local time), with a continuous camera push-in across shots — no per-shot scale reset (fix loop 1, F4).
- Storyboard locked: `05-storyboard/storyboard.json` state `locked`, all 16 shots re-timed to real word timestamps (see table in `src/timings.ts`).
- Music: one beatless ambient pad bed, generated in code (`make_pad.py`, Am9-ish soft synth pad, peak 0.06), well under the VO. No SFX spikes.
- No "The Wrapper Economy" name, no on-screen sources, no app mention anywhere in the video.

## Veo — FAILED (connector NOT proven, $0 spent)

The update said Veo was connected and to generate S01/S04/S14. All three generations failed identically with **HTTP 404 Not Found** on `POST /v1beta/models/veo-3.1-fast-generate-preview:predictLongRunning` (logs: `03-assets/veo/s01.log`, `s04.log`, `s14.log`).

Root cause (verified, not a transient error): **Google shut down the Veo 3.1 Preview models in the Gemini API on October 22, 2026** — `veo-3.1-generate-preview`, `veo-3.1-fast-generate-preview`, `veo-3.1-lite-generate-preview` no longer exist on `generativelanguage.googleapis.com`. Proof from this key: `list-models` returns 200 with 61 models and **zero Veo models**; GET on all four Veo model resources (`veo-3.1-*-generate-preview`, `veo-3.0-*-generate-preview`) returns 404. Google's own docs (AI Studio Veo page + deprecations) confirm the shutdown and point to Gemini Omni Flash (`gemini-omni-1.1-flash`, which IS in this key's model list) or the GA Veo models (`veo-3.1-generate-001` / `veo-3.1-fast-generate-001`) on the Gemini Enterprise Agent Platform (Vertex AI — different auth, Google Cloud project + access token, not this API key).

- No operation was ever started, so **no generation was charged: $0.00 spent**.
- The connector doc's generate operation is therefore **NOT proven** — it cannot be proven without a different model/platform. The doc needs updating: the three preview model IDs are dead on the Gemini API.
- Per the update's instruction ("do NOT silently fall back"), this fallback is documented here, not silent: **all three Anu shots (S01, S04, S14) are code-built illustrations in this cut**, exactly as the original brief planned before the Veo update.

### Flow-upgrade shot list (unchanged — for when Flow/Veo is available again)
- **S01** — Anu's morning in bed (Flow: faceless, from behind, long dark hair tied back, pink kurta, morning light, Hyderabad bedroom).
- **S04** — Anu's hand on her belly (Flow insert, same character prompt).
- **S14** — Anu sits up and stretches in morning light (Flow, same character prompt).
- **S12 (optional)** — Anu sitting up with her chai, looking relieved (only if it doesn't crowd the scale visual; NOT generated — 3 clips was the tight plan).
- All medical diagrams (S02–S03, S05–S13, S15–S16) stay code-built permanently.

## Deviations from the storyboard

1. **S01/S04/S14 are code illustrations, not Veo/Flow video** — Veo dead (see above). Timing, captions, and composition are unchanged, so the shots can be swapped for generated clips later without re-timing.
2. **S12 optional Flow insert not attempted** — Veo was dead before any generation; the scale visual (cup + spoons) carries the shot alone.
3. **S16 wave rise starts earlier than the draft** — the real word time of "first" (64.88 s) leaves only ~2 s of video, so the card is fully in by ~61 s and the wave fully risen by ~63.5 s, then HOLDS at full brightness to the last frame (fix loop 1, F9 — no end fade-out).
4. **VO rendered in 9 beat chunks, not one pass** — the full-text Kokoro render was OOM-killed (exit 137) on this 8 GB box while other agents held most of the RAM; each beat rendered separately with 0.30 s of silence between beats, then concatenated (`render_vo_chunked.py`). Same voice, same text, same order. Whisper timings were taken from the concatenated file, so captions/chips match the audio exactly. **Env correction (fix loop 1): the Kokoro env is `~/kokoroenv` (has `soundfile`), NOT `~/whispenv`; whisper timings need the proxy vars unset for the WHOLE shell + `HF_HUB_OFFLINE=1`.**
5. **Narration is 183 real words, not 182** — the one-word fact fix ("about" before "30 to 40 millilitres", Beat 6, per SCRIPT.md's own appendix) added one word; the 192-token count includes 9 em-dash tokens. The text was verified identical to SCRIPT.md's "Full narration" block apart from that one word.
6. **Uterus render refined after frame review** — first pass read as a pink oval with whiskers; rebuilt with a triangular cavity, thinner lining layer, tubes + attached ovaries, and short vessels hugging the wall. Stomach outline label un-clipped; S13 abdomen given a soft fill so it reads as a body, not a wireframe egg; S14 light polygon toned down; S12 spoons redrawn as bowl + handle.
7. **Caption gaps between beats** — whisper shows ~0.3–0.5 s of silence between spoken beats (the 0.30 s joins); captions correctly show nothing in those gaps rather than holding the last word.
8. **Fix loop 1 (QA loop 1 NEEDS FIXES, 2026-11-08) — all 9 must-fixes + fact fix + P1–P5 fixed and verified in the delivered file; full evidence in `07-qa/fix-log.md`, frames in `07-qa/frames-fix1/`.** Headline changes: uterus redesigned as a pear (wide fundus, horizontal tubes, ovaries tucked below tube ends, vessels inside the wall); global 1.4 s squeeze cycle + continuous camera (measured oscillation, 8 up / 8 down steps in S05/S08, no sawtooth); S01 window moved below the caption band + bedroom redrawn (hair/bun, shoulder hump, low blanket mound, small bottle); S04 torso with waist taper + defined skin-tone hand + plum panel hiding dissolve ghosts; S06 peel as drifting gold-edged fragments; S07 as 18 streaming gold dots (4,200+ gold px mid-shot vs ~1,000 before); S13 torso with shoulders/waist/hips + ring on the belly; Day 2 card in by 61 s and holding (card luminance 55.5 at 66.5 s); S14 light as a soft pink beam; `STOMACH?` gold 44 px; maroon flash deepened (0.8, ~1.5 s hold); S12 spoons as real spoons + attached handle; chips readable in ~0.15 s. VO re-recorded with "about" (66.57 s; shots S11–S16 shifted ~+0.32 s; chip "30" 38.14 → 38.50 s; composition 2000 → 2009 frames).
9. **Fix loop 2 (QA loop 2 NEEDS FIXES, 2026-11-08) — FINAL loop, both must-fixes + P4 remainder fixed and verified on the delivered file; full evidence in `07-qa/fix-log.md` (Loop 2 section), frames in `07-qa/frames-fix2/`.** L1: the v3 render's audio was genuinely −19.1 LUFS (the loop-1 "−14.09" claim was false on the delivered file — it described something else, not `out/final.mp4`); fixed by loudnorming the re-rendered file to I=−14 / TP=−1.7 with the video stream copied (TP −1.7, not −1.5, because the AAC encode overshoots loudnorm's own TP estimate by ~0.08 dB — TP −1.5 landed at ebur128 −1.4 dBTP). Delivered file now measures **−14.1 LUFS integrated, true peak −1.6 dBTP (ebur128)**. C1: the "prostaglandins" caption lag was a caption-generation bug — whisper hears "Prostiglandins", difflib never aligned it to the script word, and `gen_captions.py` interpolated the timing to 16.63 s (true: 16.14 s); fixed by adding the mishear mapping in `gen_captions.py` `norm()` and regenerating `src/captions.ts` (only that chunk changed: 16.14–18.06, word 16.14–17.12). P4: spoons redrawn as hollow outline bowls with a darker inner scoop ellipse and the handle along the bowl's long axis — they now read as spoons. No VO, script, storyboard, or other timing changed; chip times unchanged (20.24 / 29.46 / 38.50).

## Technical checks (final file, v4 — after fix loop 2; v3 superseded, `out/final-v2.mp4` preserved)

- **ffprobe:** H.264, 1080×1920, 30 fps, AAC audio, duration 67.00 s, 7,520,350 bytes, md5 `c78f3cae77d28fe69c1003a02b8133de`.
- **Loudness (on the DELIVERED file, not the VO wav):** ebur128 — **−14.1 LUFS integrated, true peak −1.6 dBTP** (target ~−14, peak ≤ −1.5). loudnorm measure agrees (input_i −14.16, input_tp −1.42). Applied as a single-pass loudnorm (I=−14, TP=−1.7, LRA=11) over the re-rendered file with the video stream copied — no plain gain (that would have pushed true peak to ~+1.9 dBTP).
- **Black frames:** blackdetect — 0 black segments.
- **Frozen frames:** 1 fps stills (67 frames), mean inter-frame diff 3.08, min 0.59, **0 frozen** (<0.5 threshold). (Re-measured in loop 1; the loop-2 re-render changes only one caption chunk + the spoons, so the motion track is unchanged.)
- **Transcript:** whisper words vs locked script — 192 script tokens, 185 whisper words, 171 aligned directly (remaining diffs are the known whisper mishears: "Onu" for "Anu", "Prostiglandins", "peek" for "peak"); last word ends 66.36 s. Captions show the exact script words, timed from whisper. Independent whisper transcript of the new VO confirms "just about 30 to 40 milliliters".
- **Sync spot-checks (frames viewed from the delivered file, `07-qa/frames-fix2/`):** "48" highlighted exactly as the chip `♥ 48 HOURS — PEAK` pops (20.24 s, fully readable at 20.39 s); "400" + `♥ 400 mmHg` chip (29.46 s, readable at 29.61 s); "30" + `♥ 30–40 mL` chip (38.50 s, readable at 38.65 s); **"prostaglandins" caption box on the word from 16.2 s through 17.1 s (0.1 s probes 16.0–17.2 s, all viewed — line switches at the 16.14 s word start, box moves to "tell" at 17.2 s)**; first frame has image + caption + `DAY 1` label; last frame is the Day 2 card at full brightness with the wave fully risen (card-region luminance 55.5 at 66.5 s).
- **Caption-band scan (10 fps, 670 frames, delivered file):** caption present continuously 16.0–17.3 s (553 bright px at 16.0–16.1, 828 px from 16.2); the only caption-absent runs ≥0.2 s align with speech-silence gaps (beat joins) or the post-final-word tail — the 16.2–16.6 mid-speech gap is gone. Three runs flagged "overlaps speech" by the crude 300 px threshold were checked frame-by-frame and are threshold artifacts, not gaps: "out." (142 px, 14.1–14.6 s) and "supply." (289 px, 26.4–26.9 s) are single short words under the threshold, and "day at a time." never drops to zero (267–287 px, 57.6–58.0 s).
- **Squeeze measurement (delivered file, 0.25 s sampling, body mid-band):** oscillates in every uterus window (S05/S08: 8 up / 8 down steps, 6.6–8.5% swing; widths stay 195–215 px across shots — no monotonic climb, no boundary reset). (Measured in loop 1; the loop-2 re-render does not touch the squeeze code.)
- **Palette:** plum/pink/rose/gold only; no off-palette colours (S14 shaft is now soft pink `#F2A0C4`), no on-screen sources, no brand name, no app mention. Zero hard cuts (all transitions are 0.4 s cross-dissolves).
- **Fix loops used:** 2 of 2 — fix loop 2 complete (see deviation 9 above + `07-qa/fix-log.md` Loop 2 section). No loops remain; this is the final cut.

## Files

- `06-remotion/` — Remotion project (`src/SakhiDay01.tsx`, `src/components.tsx`, `src/captions.ts`, `src/timings.ts`).
- `06-remotion/vo_full.wav` — narration audio (Kokoro af_heart, 66.23 s, 24 kHz).
- `06-remotion/words.json` — faster-whisper (tiny) word timings used for captions/chips.
- `06-remotion/public/vo_full.wav`, `06-remotion/public/pad.wav` — real copied assets (no symlinks).
- `05-storyboard/storyboard.json` — locked with real timings.
- `out/final.mp4` — the finished video (v4, fix loop 2; md5 `c78f3cae77d28fe69c1003a02b8133de`).
- `../out/final-v2.mp4` — the QA-loop-1 file, preserved for comparison.
- `07-qa/fix-log.md` + `07-qa/frames-fix1/` + `07-qa/frames-fix2/` — fix-loop-1 and fix-loop-2 evidence (per-fix status + viewed probe frames from the delivered file).
- `06-remotion/out/final-raw.mp4` — the loop-2 re-render before loudnorm (audio −19.2 LUFS, video stream identical to the delivered file).
- `03-assets/veo/s01.log`, `s04.log`, `s14.log` — Veo failure logs.
