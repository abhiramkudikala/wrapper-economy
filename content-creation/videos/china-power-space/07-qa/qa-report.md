# QA Report — China Power/Space video

**Date:** 2026-11-09 ~00:42 IST
**Final:** `out/final.mp4` — 76.10s, 1080×1920, 30fps, 19,865,645 bytes, md5 `fd9fbc94af9972737d29ed2a7c7d7ee7`
**Light:** `out/final-light.mp4` — 76.10s, 11,603,960 bytes, md5 `412946c32038368cad89083c62b85534`
**Thumbnail:** `out/thumbnail.png` (1.0s frame)

## Results — ALL PASS

| Check | Result |
|---|---|
| Sync (word-timed displays) | **36/36 PASS** — 34 storyboard displays + 2 extra (AND IT KEEPS BUILDING @21.76, MOON: 2030 @62.40, which the storyboard.json displays array omitted but the composition includes). Every display absent at word−0.2s, present at word+0.1s. Frames in `06-remotion/out/qa-sync/` (9 contact sheets + 4 extra frames). |
| Transcript | **199/199 words, ratio 0.945** — 7 diffs, ALL whisper mishearings (terawatt-hours→"terawattowers", ten→"10", its→"it s", six→"6", "wait five"→"weight 5", "DeepSeek and Qwen"→"deep-seeking QN", Claude→"cloud"). No VO errors. |
| Loudness | **−14.50 LUFS, true peak −1.65 dB** (re-measured on final.mp4). Within ±0.5 of the −14 target. VO compressed first (acompressor −21 dB / ratio 3) — the Amazon clipping lesson was applied; pre-norm input TP was −9.76 dB, no clipping. |
| Frozen frames | **No truly frozen frames.** freezedetect flagged 5 segments; pixel-diff verified real camera drift in all of them (1.2–8.2% of pixels moving, max diff 234–255): S03 chips gap 4.57–5.07s, S06 bars gap 18.77–20.03s, S11 stamp hold 46.07–47.27s, S15 white open 63.40–64.07s, plus S11 open 43.53–44.10s (empty black before the stamp). Slow zoom below the −60 dB threshold, same as the midterms build. |
| Black frames | **All storyboarded.** blackdetect flagged 4 segments, all black-stage opens before the first display lands: S08 27.63–28.40s (2030 TARGET @28.38), S11 43.53–44.17s (stamp @44.08), S12 48.87–49.57s (THE WAIT @49.48), S16 69.20–69.90s (AGI line @69.68). |
| Brand name | **Clean** — "The Wrapper Economy" appears nowhere in the video code or captions. (The string occurs only in the design docs' forbidden-list, stating it must never appear.) |
| On-screen source text | **Clean** — no "Source:" / credit text in any component or frame. Credits live in the publish pack only. |
| Transitions | Varied per storyboard: hard cut default, whip ×2 (S02, S13), stage flips (S04, S07, S10 pattern interrupt, S13, S15). Never the same twice in a row. Camera drift in every shot. |
| Hero imagery | Every hero object is a real photo or press render (a01 Long March launch, a02 Three Gorges Dam, a03 solar aerial, a04 server room, a06 Chang'e-6 LRO, a08 Starlink launch). Renders are labelled as renders in the publish pack (a05 Tiangong, a07 Starlink). No code-drawn vector/emoji/SVG hero. |

## Fix loops used: 1 (pre-QA)
- S16/S17 hero lines overflowed the frame at 96px ("THE SPACE RACE IS A POWER RACE" clipped both edges) — reduced to 76px, re-verified with test frames. No QA failures after the fix.

## Build notes
- Remotion 4.0.541, node_modules symlinked from the Amazon build.
- VO: Kokoro af_heart, 76.02s, 189 words; word timings from whisper small (195 tokens).
- SFX: 49 events (pops/dings/whooshes/thud/ticks) + flat ambient bed, fades out 71.0–73.68s (no music over the final line).
- Captions: 58 chunks, 189 words, 178/189 aligned directly (11 numbers/names interpolated).
- Storyboard gap noted: storyboard.json `displays` omits "AND IT KEEPS BUILDING" @21.76 and "MOON: 2030" @62.40 — both are in the composition and were sync-checked as extras (both PASS). The storyboard.md notes mention them; the JSON array is the incomplete record.

## Honest gaps (also in publish pack)
- No public Zhongwei data-center photo — BalticServers server room is a stand-in, never captioned as Zhongwei.
- No public orbital Tiangong photo — a05 is a Commons render, never captioned as a photo.
- No Qianfan/Guowang satellite photo — a07 Starlink render stands in.
- No Huawei logo file — "HUAWEI" as text only.
- No real B-roll — all motion is code-rendered.
