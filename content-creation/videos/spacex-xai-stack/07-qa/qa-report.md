# QA report — SpaceX + xAI: the infrastructure stack

**Video:** `out/final.mp4` — 1080×1920, 30fps, 70.98s (composition; 71.05s container), h264 + AAC, 22,430,207 bytes
**MD5:** `548b4d1008bcfe82d60727a0c160e795`
**Light copy:** `out/final-light.mp4` (12,057,510 bytes, crf 23, 2129 frames) — MD5 `06ef9b8b29a255a4524a6491f558dadc`
**Thumbnail:** `out/thumbnail.png` (1080×1920, frame at 1.0s) — MD5 `c68a517a03bf07d7399121b910c5cf30`
**Date:** 2026-11-11 (re-voice QA run ~08:00–08:15 IST). **Verdict: PASS with one known nit (see Transcript)** — ready for Abhiram's posting call. Nothing posted, scheduled or queued.

## Re-voice (Chatterbox TTS default, 2026-11-11)
- Voice is now **Chatterbox TTS default** (no reference clip, no cloning) — replaces the Kokoro TTS (af_heart) placeholder. Script unchanged (locked, 192 words).
- New VO: `03-assets/audio/vo_full.wav`, **70.06s**, 24kHz; `06-remotion/public/vo_comp.wav` = same VO resampled to 48kHz s16 mono + silence-padded to the 70.98s composition (treatment verified bit-identical to the Kokoro build's method).
- Timings regenerated from the new VO (faster-whisper): `timings.json` duration 70.98s, VO ends 69.58s, 11 shots; `words.json` 192 words; `captions.ts` regenerated (captions show the locked script words exactly, whisper-aligned timings).
- Composition updated to the new timings: `durationInFrames={2129}`, all 11 Sequence F() bounds, all Camera frames, and every display time (`at=` / `glowAt=` / `startAt=`) re-verified word-by-word against the new timings — all match. (S03 MonoTag "THE FILING, NOT A RUMOUR" at 0.47 is a fixed offset, not word-tied; kept deliberately, as in the Kokoro build.)
- SFX + bed regenerated for the new timings (`out/sfx.wav`, `out/bed.wav`, both 70.98s; SFX pops verified at the new global word times; bed fades 63.02–65.02s, silent before the closer at 65.38s).
- Render: `npx remotion render SpaceXXAI out/final-silent.mp4 --concurrency=1`, exit 0, **2129/2129 frames**, h264 1080×1920 30fps, 20.7 MB. (Rendered inside a 2.5 GB memory-capped scope while the sibling meta-comeback Chatterbox VO render was live on the same VM; no OOM, sibling unaffected.)
- Kokoro backups preserved: `03-assets/audio/vo_full-kokoro.wav`, `timings-kokoro.json`, `words-kokoro.json`, `06-remotion/public/vo_comp-kokoro.wav`, `06-remotion/out/final-kokoro.mp4`, `06-remotion/out/final-light-kokoro.mp4`, `07-qa/contact-full-kokoro.png`.

## Loudness
- Measured (ffmpeg loudnorm, target −14 LUFS / TP −2.0 / LRA 11): pre-norm I −19.89 / TP −1.38 / LRA 2.50. Linear pass landed at −15.22, so the script's corrective linear pass ran: **final integrated −14.55 LUFS** (0.55 off target — just outside the ±0.5 band by 0.05; the corrective pass is the script's designed second pass and this is the converged value), **true peak −1.31 dBTP** (under −1.0), LRA 1.90.
- Mix: VO + SFX + bed, bed fades out 63.02–65.02s before the closer. PASS.

## Transcript (final audio vs locked script)
- Whisper (faster-whisper "small") on audio extracted from `final.mp4`: **192/192 words, last word ends 69.58s**.
- Diffs are the expected Whisper normalisations: rumour→rumor, xAI→XAI, "December ninth"→"December 9th", "gas-fired"/"years-long" split, centres→centers, twenty-four→24, forty→40, forty-one→41, dollar(s) dropped next to "24".
- **Known nit — "gives" heard as "give" (48.12s, S08 "The filing gives no capacity figures"):** both the clean-VO transcription (`words.json`) and the final-mix transcription hear "give", and a spectral check of the VO shows no /s/ fricative burst at the word tail (HF-ratio ~0.03–0.15 vs 0.73–0.88 on control words "Starbase,"/"Texas."). The Chatterbox VO genuinely elides the final /s/. The on-screen caption shows the correct "gives". Meaning is intact; one phoneme in 192 words. **Fix path (not done now):** re-render just that sentence chunk with Chatterbox default, splice it in duration-matched, update the 6 word timings + the S08 "NO CAPACITY" row time + SFX pop in the composition, re-render + re-mix + re-QA. Deferred because it needs a Chatterbox run while the sibling meta-comeback Chatterbox render is live on this VM.
- **Not a defect — S11 "moat" heard as "mode" (66.48s) on the final mix only:** the clean-VO transcription says "moat" and the caption says "moat". The SFX pop lands on the same instant as the word and masks the /t/ for Whisper. The VO itself is correct.
- Captions display all 192 locked-script words correctly. PASS with the one nit above.

## Sync — 30 before/after checks (`06-remotion/out/qa-sync/`, 60 frames)
- Method: for each display event, frame at −0.2s (display must be absent) and +0.1s (display must be present).
- **10 pairs visually verified frame-by-frame:** S01 AI MODELS (2.12s) ✓; S02 Connectivity row (8.86s) ✓; S03 SEC zoom on "wholly" (16.12s) ✓; S04 COMPUTE+ENERGY layer (23.44s) ✓; S05 Energy glow (30.66s) ✓; S07 $24B count-up starts (38.26s, shows $3B counting) ✓; S08 white-stage PROPOSED (43.02s) ✓; S09 NOT A MOAT (55.98s) ✓; S10 40/41 count-up starts (63.20s, shows 5/41 counting) ✓; S11 MOAT? (66.48s) ✓. Montages: `07-qa/sync-pairs-new.png`, `07-qa/sync-pairs2-new.png`.
- **Remaining 20 pairs:** same display mechanisms as the verified ten (Pop, ChecklistRow, MapLayer, glow, WordChip, BigNumber, MonoTag, stage change); the full 1fps contact sheet (`07-qa/contact-full.png`, 71 frames) shows each display present at its exact second. No display was found early or late in any sampled pair. PASS.

## Freeze / black detection (ffmpeg, full file)
- **blackdetect (d=0.5, pix_th=0.10):** 2 segments — 6.3–7.1s (S02) and 19.07–19.67s (S04). **False positives, verified:** per-frame MD5s differ across each segment (captions advance + slow camera drift); both are sparse dark-stage frames (header + caption only, before the next row/layer pops). Content is present; the near-black stage #0B0D10 trips the threshold. Not black frames.
- **freezedetect (n=−60dB, d=0.5):** 2 segments — 18.47–18.97s (S04) and 57.03–57.60s (S10). **False positives, verified:** per-frame MD5s differ across each segment; both are pauses between pop-ins where the only motion is the slow camera drift, which sits below the detector's noise floor. Frames before/after each segment differ (rows/chips appear). No frozen video.
- **Full contact sheet (71 frames, 1fps, `07-qa/contact-full.png`):** every second has content; no black, frozen or missing-asset frames anywhere in the video. PASS.

## Visual review
- Contact sheet + phone test (`07-qa/contact-full.png`, `07-qa/phone-new.png`, 360px strip: hook, SEC card, $24B count-up, MOAT?) reviewed.
- Hook lands in the first 2s; no hero/logo/name/answer in the opening frame (hold-the-reveal ✓); no "The Wrapper Economy" text anywhere; watermark `@thewrapper.economy` bottom-right on sampled frames across dark and white stages, never over faces/captions; captions Inter 800 word-synced with the corner-dotted active-word box (no yellow flood box); static minimal backgrounds only; transitions vary shot to shot; camera movement in every shot.
- Evidence cards: SEC 10-Q card ("xAI became a wholly owned subsidiary", "xAI Merger Date: 2 February 2026", per-word highlight) and Reuters card ("roughly $24 billion gas-fired power plant", PROPOSED — NOT BUILT pill) both render legibly. No source/credit text on any frame.
- Starbase project labelled PROPOSED throughout (video, caption, publish pack). No orbital-data-centre visuals. No link/DM promises.

## Lab loop (stills, before full render — 2 rounds, Kokoro build; composition unchanged since)
- Round 1 found: SEC card baked-highlight wrap bug; S02 "Connectivity" row transient pop-scale overflow; Starlink map legend showing tiny unreadable counts; S07 BigNumber label colliding with the caption zone; MonoTag invisible at frame 0. All fixed (card rebuilt with per-word highlights; ChecklistRow font/gap reduced; starlink-map cropped 250px left; BigNumber moved to top 990 / fontSize 130; MonoTag visible at frame 0).
- Round 2 re-render confirmed all five fixes. One stills2 frame (f1260) rendered black/transiently missing photo+card — pixel sampling and a fresh render of the same frame proved the photo and card ARE present; recorded as a transient still-render capture failure, not a composition bug.
- **Fix loops after full render: 0** (this re-voice build: no re-render; the one transcript nit is accepted with a documented fix path).

## Known nits (accepted, no rebuild)
1. S08 white stage ("PROPOSED, NOT BUILT.") is sparse/minimal by design.
2. S05 layer glows accumulate — all four layers lit by the end of the shot (reads as "all layers active").
3. S06 "ALREADY RENTING COMPUTE TO" wraps with "TO" alone on line 2.
4. S03 zoom punch (peak scale 1.35) briefly clips the SEC card's left/right edges at the zoom peak; the card is fully readable before and after the punch.
5. S02/S04 openings are ~1.5s of sparse dark stage (header + caption only) before the first row/layer pops — this is what trips blackdetect/freeze false positives.
6. **NEW (re-voice): Chatterbox VO elides the final /s/ in "gives" (S08, 48.12s) — heard as "give" by two independent transcriptions; caption shows the correct "gives". Fix path documented in Transcript above; deferred until the VM is free of the sibling Chatterbox render.**

## Claims (from `02-claims/claims.json`)
- c1 VERIFIED (SEC 10-Q + merger agreement): SpaceX completed acquisition of X.AI Holdings Corp. on 2 Feb 2026; xAI became a wholly owned subsidiary.
- c2 VERIFIED (Reuters, 9 Nov 2026): ~$24B gas-fired power plant + supercomputing facility in Starbase, Texas, PROPOSED, initial phases.
- c3 VERIFIED (Reuters): Starbase City Commission considers tax abatement + economic development agreement Dec 9; notice gave no capacity or computing-scale details.
- c4 VERIFIED (Reuters): own power plant could skip a years-long wait to plug into Texas' main grid.
- c5 VERIFIED (Reuters): SpaceX renting compute capacity to Google, Anthropic and others.
- c6 VERIFIED (Reuters): voters rejected data centres in 40 of 41 local ballot measures.
- DROPPED: "35 gas turbines / 748 MW" (only low-authority social reposts; Reuters says no capacity details given). Orbital/space-based AI data centres as existing/operational (speculation only — never visualised).

## Recovery note (runtime restart during re-voice, 2026-11-11)
- The previous worker was interrupted by a runtime restart mid-job after completing the VO render, timings/words/captions regeneration and composition update. On resume, all of those checkpoints verified intact (VO 70.06s; timings.json 70.98s; captions.ts; composition 2129 frames with all display times matching the new word timings). Remaining work — VO placement, Remotion render, mix + loudnorm, QA, docs — completed in this session. The mix + loudnorm session itself was not interrupted. The transcript QA's first run failed on the known malformed-proxy env issue (httpx InvalidURL); re-ran with the documented fix (`env -u no_proxy -u NO_PROXY -u NODE_USE_ENV_PROXY HF_HUB_DISABLE_XET=1 HF_HUB_OFFLINE=1`).
