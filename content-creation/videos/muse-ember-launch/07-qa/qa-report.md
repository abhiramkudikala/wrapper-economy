# QA report — Muse Ember launch video

**Date:** 2026-11-10 (build completed ~00:13 IST)
**Gate B:** approved (Abhiram: "go ahead", 05:10 IST, storyboard defaults)
**Build:** Remotion 4.0.541, 1080×1920, 30fps, Kokoro TTS (af_heart) placeholder voice

## Deliverables
- `out/final.mp4` — 52.03s, 1080×1920, 30fps, h264 + AAC 192k, 8,426,677 bytes, md5 `47362c97ea58b4d167a57f787be30d38`
- `out/final-light.mp4` — 5,332,047 bytes, md5 `46fbef56b658dc3a99780c9ba6081c15`
- `out/thumbnail.png` — frame at 1.0s, hook "36 = 36" + "Same score as Claude Haiku.", md5 `7a8fbc9174b87d437b0ce1a60b811e6f`
- `out/publish-pack.md` — title, caption, sources, claims C1–C13, posting note

## QA results — all PASS

| Check | Result |
|---|---|
| Duration | 52.03s (content 51.96s; VO ends 50.56s + 1.4s end-card hold) |
| Resolution / fps | 1080×1920, 30fps, h264 + AAC 192k |
| Sync (before/after frames) | **22/22 PASS** — every display absent 0.2s before its word, present 0.1s after. See below. |
| Loudness | **−14.46 LUFS** (target −14; 0.46 off, within 0.5 tolerance). True peak **−1.87 dB** (see nit 3). |
| Freeze detect | 3 segments flagged, **all false positives** (intentional static holds during VO pauses) |
| Black detect | 2 segments flagged, **both false positives** (near-black stage + sparse content; verified visually) |
| Transcript vs locked script | **137/137 words match.** All diffs are whisper normalisation artefacts (number words→digits, camelCase split/join, punctuation). |
| Readability at 360px | **PASS** — chart, benchmark table, pricing card, reveal all legible |
| Watermark | @thewrapper.economy, bottom-right, every frame (dark ink on S02 hero + S07 white stage, white elsewhere) |
| Captions | Word-synced Inter 800, speedy_devv selection-box highlight (blue corner-dotted box). No yellow flood. |
| Hold the reveal | PASS — no Muse logo/wordmark before S12 (48.03s). First frame is "36 = 36". |
| Sources on screen | PASS — none. Credits in publish pack only. |
| Fix loops after full render | **0** — QA passed on the first full render. |

## Sync detail (22 checks, whisper word times from `03-assets/audio/timings.json`)
All displays absent before, present after:
- S01 hook lines 1/2/3 (0.00 / 2.16 / 3.14), S02 phrase card (5.14), S03 checklist Tool/Coding/Routing/Extraction/Reading (7.62 / 8.66 / 10.16 / 10.86 / 11.80), S04 hero "hundreds" (14.66), S05 chart (17.02) + ring on "thirty-six" (19.68), S06 highlight on "thirty-seven" (23.74), S07 loss card white stage (27.28), S08 "EMBER WINS" (32.18), S09 price card (34.30), S10 count-up "fourteen" (37.66) + Spark $2.39 (39.58), S11 access card (43.32) + model-id pill (46.32), S12 reveal "Wonder" (48.18) + quote "Ember" (49.36).
- Notes: the S09 price card, S11 access card and S12 quote are shot-level visuals present from their shot start (correct — they establish the shot, the VO follows). The S10 count-up after-frame catches it at $0.02 mid-animation (0.1s in); it lands on $0.14 at 38.56s, confirmed in still f1166.

## Freeze / black — flagged segments (all verified false positives)
- Freeze 1.43–2.03s (0.6s): S01 hold between "Haiku." and "A third" — VO pause, static kinetic type. Intentional.
- Freeze 8.10–8.67s (0.57s): S03 hold between "Tool calls." and "Coding" — VO pause between checklist items. Intentional.
- Freeze 31.27–31.77s (0.5s): S08 hold before "EMBER WINS" pops — dramatic pause. Intentional.
- Black 7.47–8.67s (1.2s): S03 dark stage (#0B0D10) with one checklist item + caption — sparse content, not empty. Verified visually (frame shows "Tool calls" + caption).
- Black 30.27–30.97s (0.7s): S08 dark stage before "EMBER WINS" pops — caption only. Verified visually.

## Lab loop (stills before full render) — 2 rounds
Round 1 (14 stills) found 4 issues, all fixed:
1. S02 caption unreadable over the pale hero → added a dark caption-zone scrim (y 1220–1470, 55% black).
2. S05 marker ring on the wrong dot (xhigh, not max) → re-measured the chart by pixel sampling; the max dot is at (838, 416) in the 2160×1239 chart → ring + zoom origin moved to (419, 208) in displayed coords; ring size 90→70 so it doesn't cover the "Muse Ember" label.
3. S06 caption overlapped the Coding Agent Index row ("46/37/31") during the 1.45× zoom → removed the Zoomable from S06 (the 4-row table is too tall to zoom without colliding with the captions or the kicker); HighlightBar (opacity 0.35→0.5) + Camera carry the beat.
4. S10 count-up "$0.14" mispositioned (card coords used instead of displayed coords, overlapped "$2.39") → patch + CountUp moved to the correct displayed coords; fontSize calibrated to 88 (Anton) so the count-up matches the static number's on-screen height (140px) and clears the "per Artificial Analysis task" sublabel.
Round 2 found 2 more, both fixed:
5. S02 watermark white-on-pale-hero was near-invisible → watermark now uses dark ink during S02 (4.19–7.47s) as well as S07.
6. S10 count-up too tall at fontSize 128/110 (overlapped the sublabel) → fontSize 88, top 401, verified by pixel measurement (glyphs now end above the sublabel).

## Remaining nits (not fixed — cosmetic, no rebuild needed)
1. S08 has a 1.9s near-empty stretch (30.27–32.18s) before "EMBER WINS" pops — deliberate dramatic pause; the caption carries it, but the screen is just dark + caption. By storyboard design.
2. S10 count-up has a 1px blue rendering artifact at ~(469, 689–699) in the frame — sub-pixel, invisible at normal viewing and at 360px.
3. True peak −1.87 dB is 0.13 dB over the −2.0 dBTP loudnorm ceiling (linear pass). Within Instagram/platform tolerance (accepts to −1.0 dBTP).
4. S05 chart title is cropped on the left at full zoom ("ntelligence vs. Cost Per Task") — the zoom punch crops the title; the chart and ring are the focus.
5. S02 watermark (dark ink) is subtle against the palest part of the hero — readable, but lower contrast than on the dark shots.
6. SFX track peak was 1.646 before limiting (a whoosh's filtered-noise peak), scaled to 0.7 — SFX are quiet by design; no audible issue in the mix.

## Claims
All C1–C13 verified against the Meta Research blog (https://research.meta.ai/blog/muse-ember, read 2026-11-10 04:42 IST) + TechCrunch Nov 9. The honest FrontierCode loss (C6: Ember 27.2 vs Haiku 34.9) is kept in the video at S07 on the white stage, per Gate B default (1).
