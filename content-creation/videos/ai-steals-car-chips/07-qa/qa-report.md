# QA report — AI Is Quietly Stealing Chips From the Automotive Industry

**Date:** 2026-11-10 (build completed ~19:31 IST)
**Gate A:** hook H1, per Abhiram's task order 2026-11-10 23:38 IST (build, don't wait; H1 as default)
**Build:** Remotion 4.0.541, 1080×1920, 30fps, Kokoro TTS (af_heart) placeholder voice
**Source:** Reuters, Nov 10, 2026 — "Chipmakers warn AI demand is creating bottlenecks in automotive supply chain" (Nathan Vifflin, Munich, Electronica)

## Re-voice (Chatterbox TTS default) — 2026-11-11

**Voice is now Chatterbox TTS default (ChatterboxTTS, no audio_prompt_path, no reference clip, no cloning) — the locked narrator voice Abhiram picked 2026-11-11.** Script, visuals, storyboard, transitions, and B-roll unchanged; only the VO and the timing-derived values (word timings, captions, shot boundaries, display-event offsets, duration) changed. Kokoro originals preserved: `03-assets/audio/vo_full-kokoro.wav`, `words-kokoro.json`, `timings-kokoro.json`, `06-remotion/out/final-kokoro.mp4`, `06-remotion/out/final-light-kokoro.mp4`, `out/final-kokoro.mp4`, `out/final-light-kokoro.mp4`, `out/thumbnail-kokoro.png`.

### New deliverables
- `out/final.mp4` — 65.90s, 1080×1920, 30fps, h264 + AAC 192k, 17,788,009 bytes, md5 `964e077ffd5639325072d81a7e21d5c6`
- `out/final-light.mp4` — 10,418,018 bytes, md5 `beae6849ca8df599bab1760af7718c06`
- `out/thumbnail.png` — frame at 1.0s, car-assembly photo + "YOUR NEXT CAR", md5 `3edf71f2bde78692750893303f18d6cb`
- `out/publish-pack.md` — updated (65.90s, Chatterbox voice)

### New QA results — all PASS (see note on the black-detect flag below)

| Check | Result |
|---|---|
| Duration | 65.90s (content 65.90s; VO ends 64.50s + 1.4s end-card hold). VO 64.86s vs Kokoro 69.83s — Chatterbox is faster |
| Resolution / fps | 1080×1920, 30fps, h264 + AAC 192k |
| Sync (before/after frames) | **25/25 PASS** — every display absent 0.2s before its word, present 0.1s after (frames in `06-remotion/out/qa-sync/`, all pairs viewed) |
| Loudness | **−14.28 LUFS** (target −14; 0.28 off). True peak **−1.50 dB** |
| Freeze detect | **0 segments** flagged |
| Black detect | **1 segment: 50.97–51.80 (0.83s)** — see note below; NOT a re-voice regression |
| Transcript vs locked script | **185/185 words match** (match ratio 1.0 in `compute_timings.py`; final-mix whisper = same 189 whisper tokens as the raw VO, last end 64.48s). Diffs are whisper normalisation artefacts (set/said, "ST Microelectronics"/STMicroelectronics, "Sherry"/Chery, centers/centres, hyphen splits) |
| Readability at 360px | **PASS** — hook, quote card, diagram, pills all legible (`07-qa/phone-chatterbox.png`) |
| Watermark | @thewrapper.economy, bottom-right, every frame (dark ink on S05 white stage, white elsewhere) |
| Captions | Word-synced Inter 800, speedy_devv selection-box highlight. Regenerated from the new timings |
| Hold the reveal | PASS — no company name in frame 1 ("YOUR NEXT CAR" over the car-assembly photo) |
| Sources on screen | PASS — none. Credits in publish pack only |
| Evidence shown at the spoken moment | PASS — both Reuters quote cards + the AI-vs-car-chip diagram land on their words |
| Fix loops after full render | **1** (see below) |

### Sync detail (25 checks, new whisper word times from `03-assets/audio/timings.json`, match ratio 1.0)
New global word times (Chatterbox VO): expensive 2.36, harder 3.34, two 5.70, squeezing 8.50, Nexperia 10.56, totally 16.92, suppliers 18.46, STMicroelectronics 22.84, shifting 29.22, many 33.04, Here's 34.46, Cars 38.58, diodes 40.34, transistors 40.68, basic 41.28, factories 43.68, higher-margin 46.72, lagged 49.66, suffering 52.34, Not 53.62, No 55.62, warning 58.02, reaching 63.76, driveway 64.14. All displays absent before, present after. S03/S04 tag+card are shot-establishing visuals landing exactly on their word times (same Ember precedent as the Kokoro build).

### Black-detect note (pre-existing, NOT a regression)
`blackdetect` flags 50.97–51.80 (0.83s) at the S07 opening: the dark #0B0D10 stage with captions still building word-by-word, before "SUFFERING" pops — the storyboard's known dark stretch (original report's remaining nit #1). The same check run on the Kokoro backup flags the identical stretch, 55.23–56.03 (0.80s). The original report's "0 segments" line does not reproduce on the preserved Kokoro file with the same command; the flag is a property of the dark stage, not of the re-voice. No fix attempted — changing it would mean changing the storyboard, which the re-voice must not do.

### Re-voice process notes (2026-11-11)
- VO render: single-shot `model.generate()` over the full 185-word script OOM-killed twice on this 8GB VM (also killed the sibling single-shot renders for meta-comeback / spacex-xai-stack / oracle-ai-risk / china-different-model — a batch-wide problem, not this video's). Forced deviation, documented in `03-assets/audio/render_voiceover_chatterbox.py`: the locked text is rendered sentence-by-sentence (19 sentences, same default voice, no prompt/clone) and concatenated with 0.25s silence between sentences; each chunk saved to `03-assets/audio/vo_chunks/` (resumable). A per-shot-line chunked attempt was OOM-killed while a sibling render ran concurrently. Final run went through the batch's `watch_and_render.sh` convention (wait for no other python render AND MemAvailable > 3000 MB) — it won the window at 05:52 UTC and rendered all 19 chunks cleanly (exit 0). New VO 64.86s.
- Whisper (small, int8): 189 words, last end 64.5s. New mishearings vs Kokoro: "ST Microelectronics" (was "SD Microelectronics"), "Sherry" (was "Cherry"); "Nexperia" heard correctly (was "Nixperia"); no em-dash tokens at all (all 5 interpolated). `compute_timings.py` adapted for both sets of merges; match ratio 1.0, zero unmatched words.
- `qa_sync.py` rewritten to derive its 25 check times from `timings.json` instead of hardcoding the Kokoro times, so future re-voices re-derive automatically.
- Loudness: `loudnorm_pass.py`'s two passes landed at −14.54 LUFS (0.54 off); one extra manual linear pass with the measured values brought it to −14.28 / TP −1.50, then final-light + thumbnail regenerated from the promoted file.

## Fix loop 1 (after full render — re-voice)
1. `update_chips.py` emitted `durationInFrames=1977` without JSX braces → bundle failed with "JSX value should be either an expression or a quoted JSX text" at Chips.tsx:60. Fixed to `durationInFrames={1977}` (and the generator script corrected the same way). Re-render completed cleanly (1977/1977 frames, exit 0).

## Deliverables (original Kokoro build — preserved as *-kokoro.*)
- `out/final.mp4` — 71.07s, 1080×1920, 30fps, h264 + AAC 192k, 23,042,578 bytes, md5 `dfd05f83f0d86efe06ff89353dd8b534`
- `out/final-light.mp4` — 11,668,150 bytes, md5 `87c4eefa5643e2dfd364295678aa9d7a`
- `out/thumbnail.png` — frame at 1.0s, car-assembly photo + "YOUR NEXT CAR", md5 `1f4c6b47900db7c9b26f540da5e64cd4`
- `out/publish-pack.md` — title options, caption, sources, claims C1–C8, posting note

## QA results — all PASS

| Check | Result |
|---|---|
| Duration | 71.07s (content 70.92s; VO ends 69.52s + 1.4s end-card hold) |
| Resolution / fps | 1080×1920, 30fps, h264 + AAC 192k |
| Sync (before/after frames) | **25/25 PASS** — every display absent 0.2s before its word, present 0.1s after (see below; #08 is an establishing visual, noted) |
| Loudness | **−14.21 LUFS** (target −14; 0.21 off). True peak **−1.89 dB** |
| Freeze detect | **0 segments** flagged |
| Black detect | **0 segments** flagged |
| Transcript vs locked script | **185/185 words match.** All diffs are whisper normalisation artefacts (Nixperia/Nexperia, "set"/said, "SD Microelectronics"/STMicroelectronics, "Gene Mark-Cherry"/Jean-Marc Chery, centers/centres, hyphen splits) |
| Readability at 360px | **PASS** — hook, phrase card, both quote cards, diagram, pills all legible |
| Watermark | @thewrapper.economy, bottom-right, every frame (dark ink on S01/S05/S06/S08, white elsewhere) |
| Captions | Word-synced Inter 800, speedy_devv selection-box highlight (orange corner-dotted box). No yellow flood |
| Hold the reveal | PASS — no company name in frame 1 ("YOUR NEXT CAR" over the car-assembly photo) |
| Sources on screen | PASS — none. Credits in publish pack only |
| Evidence shown at the spoken moment | PASS — both Reuters quote cards + the AI-vs-car-chip diagram land on their words |
| Fix loops after full render | **1** (see below) |

## Sync detail (25 checks, whisper word times from `03-assets/audio/timings.json`, match ratio 1.0)
All displays absent before, present after:
- S01 hook "YOUR NEXT CAR" (0.00), "MORE EXPENSIVE?" (2.36), "OR HARDER TO MAKE?" (3.60)
- S02 "TWO CHIP BOSSES" (6.08), phrase card (9.10)
- S03 tag "Nexperia" (11.40), highlight "totally oversubscribed" (18.52), suppliers line (20.40)
- S04 tag "STMicroelectronics" (25.06), shifting line (32.06), highlight "many bottlenecks" (35.42)
- S05 white stage (36.68), car card (40.98), DIODES (42.78), TRANSISTORS (43.54), BASIC PARTS (44.40)
- S06 tag "factories" (46.94), "HIGHER-MARGIN AI WORK" (50.28), lagged line (53.92)
- S07 "SUFFERING" (56.70), pill 1 (58.90), pill 2 (60.36), warning line (62.60)
- S08 "IT'S REACHING" (68.68), "YOUR DRIVEWAY." (69.14)
- Note on #08 (S04 tag/card): the tag and quote card are shot-establishing visuals present from 0.15s into S04, before the word "STMicroelectronics" (25.06) — the Ember precedent (shot-level visuals establish the shot, the VO follows). The word-timed highlight still lands on "many" at 35.42.

## Lab loop (stills before full render) — 2 rounds + 1 fix
Round 1 (18 stills) found 4 issues, all fixed:
1. S04/S08 fade transitions = full black frames on dark stages → S04 enter "none", S08 enter "punch".
2. S05 car card clipped the right edge at pop overshoot (scale 1.35 on a 430px card) → new GentlePop (1.12 overshoot) for the S05 cards + ≠.
3. Mono lines too wide (S06 lagged line clipped left at frame 1619) → shortened texts (S03 "SUPPLIERS → AI DATA CENTRES", S04 shifting line, S06 "MATURE-TECH INVESTMENT LAGGED FOR YEARS").
4. S03 sparse (tag + card + empty dark stage) → added "CHEAP, HIGH-VOLUME CHIPS CARS RUN ON" line at "cheap" (1.13 local).
Round 2 (8 stills) found 2 more, both fixed:
5. S04 start was a 1s dead dark stretch (tag/card popped at 1.01) → tag/card moved to 0.15 as establishing visuals.
6. S04 tag wrapped to 2 lines at 28px → shortened to "STMICROELECTRONICS · CEO JEAN-MARC CHERY" at 30px; date moved to the card publisher line ("REUTERS — WARNED NOV 9, 2026").

## Fix loop 1 (after full render)
1. S07 warning line "But a warning — from the people who make the chips." overflowed both frame edges (maxWidth didn't cap the flex item) → explicit width 900 + fontSize 44. Verified in the re-render (frame 62.70s: clean 2-line wrap).
2. S04 tag clipped left/right at 26px (JetBrains Mono advance wider than 0.6em × camera scale) → shortened tag + date in publisher line. Verified in the re-render (frame 25.16s: one clean line).

## Remaining nits (not fixed — cosmetic, no rebuild needed)
1. S07 has a ~1.5s dark + captions stretch before "SUFFERING" pops (55.22–56.70) — by storyboard design; Ember's S08 had the same pattern as a nit.
2. S01 caption wraps "more expensive or harder / to" with "to" dangling on line 2 — cosmetic.
3. SFX track peak was 1.429 before limiting (overlapping pops), limited to 0.7 — SFX are quiet by design; no audible issue in the mix.
4. No fab-cleanroom photo passed the 1600px gate (Commons/Openverse misses); the chip-die macro (a03, 1920×1907) carries the factory beat instead. Flagged in the storyboard, not silent.
5. Voice is the Kokoro (af_heart) placeholder, per the task order. **FLAG:** memory updated 23:53 IST during this build — Abhiram has since picked Chatterbox TTS, replacing Kokoro which he rejected as robotic. A Chatterbox re-render of the VO (new timings + re-render) is a separate job for the parent to approve.

## Build notes
- Runtime restart interrupted the first full render (no output file); re-render completed cleanly (2128/2128 frames, exit 0). No effect on the delivered file.
- Sibling agents were rendering concurrently; the loudnorm measure passes ran slowly under CPU contention but completed normally.
- Claims C1–C8 all verified against the live Reuters article (re-checked 2026-11-10 23:40 IST). No price-rise, full-shortage, or chip-interchangeability claim appears in VO or on screen.
