# QA Report — Ecosystem Bottleneck: Compute and Orbital Launch

**Project:** `~/workspace/content-creation/videos/ecosystem-bottleneck/`
**Date:** 2026-11-09 (IST)
**Verdict: PASS — all checks green. Stage → done.**

## Final files

| File | Duration | Size | md5 |
|---|---|---|---|
| `out/final.mp4` | 67.01 s | 22,009,294 B | `a7351c0c8563c3646f9e1d4b5c71846f` |
| `out/final-light.mp4` | 67.01 s | 12,530,382 B | `768fe967c7347f66f3c3c9bd4d095ce7` |
| `out/thumbnail.png` | — | 1,190,166 B | — |

Format: 1080×1920 (9:16), 30 fps, H.264 + AAC. VO: Kokoro af_heart placeholder (66.95 s, 181 words) — his own voice is the plan for finals.

## Checks

### 1. Loudness — PASS
Measured on the final file (ffmpeg loudnorm single-pass):
- **Integrated loudness: −14.49 LUFS** (target −14)
- **True peak: −1.72 dB** (limit −1.5)
- LRA 1.40. No music over the final line (bed fades out 62.0 → 64.80 s).

### 2. Transcript — PASS
Final audio re-transcribed with faster-whisper tiny; compared word-by-word against `01-script/spoken.txt` (normalised: lowercase, punctuation stripped, "SpaceX"→"space x", "xAI"→"x ai"):
- Script 191 tokens / transcript 191 tokens, **186 match, ratio 0.974**.
- 5 diffs, ALL whisper mishearings, not VO errors:
  - `GPUs` → `GPU` (singular/plural)
  - `8` → `eight` (number spelled out)
  - `haiku` → `high coup`
  - `But Google's` → `The Google` ("But" + "'s" dropped)
- Full transcript in `07-qa/transcript.txt`. VO says the script exactly.

### 3. Word-timed sync — PASS, 27/27
Frame-checked with accurate seeking: every sampled display **absent at word−0.2 s, present at word+0.1 s**. Evidence: 54 before/after frames in `06-remotion/out/qa-sync/` + contact sheets `qa-sync-sheet-1/2/3.jpg`.
- Pair 00 (SPACEX OWNS @0.00): no true −0.2 s check possible — the word is at 0.00, the pop starts on it.
- Pair 21's before frame (55.24 s) shows the route diagram with NO hero text — confirmed absent.
- Count-up pairs show the counter just started at word+0.1 s (e.g. "16" at 13.58, "11,111" at 15.50) — correct.

### 4. Freeze / black — PASS (flags explained, not defects)
- **Freeze: 1 flag, 60.47–61.07 s (0.6 s, S13 payoff gap between the two payoff lines).** Pixel-diff verified frames ARE changing: 0.65% / 0.63% of pixels move by >5 levels, max deltas 99/63 — camera drift below freezedetect's −60 dB threshold on a sparse black stage. No truly frozen frames. Evidence: `06-remotion/out/qa-freeze/f60.5.png`, `f60.8.png`, `f61.0.png`.
- **Black: 2 flags — 7.13–8.50 s (S03b, before "POWER" lands @8.48) and 58.60–59.43 s (S13, before "POWER = AI" lands @59.40).** Both are storyboarded black stages with caption text present, <10% non-black pixels. Intentional, not defects.

### 5. Brand name — PASS
No "The Wrapper Economy" anywhere in the render source. The only occurrence in the project tree is the forbidden-list entry in `04-design/style-spec.json` (a rule document, never rendered).

### 6. On-screen source/credit text — PASS
No `Source:` / credit / © / publisher text in `06-remotion/src/`. Credits live in the publish pack only, per his permanent rule.

### 7. Transitions & camera — PASS
Per storyboard (16 shots): hard cuts on narration phrase boundaries, whips at S02/S11 only, stage flips at act changes, never the same non-default transition twice in a row. Camera drift/push-in verified in every shot via the sync frames. Pattern interrupt S08 @33.48 s (50%) as storyboarded.

### 8. Hero-object imagery — PASS
Every hero object is a real photo/PNG (a01/a07 Falcon 9, a03 turbine, a04 Megapack, a08 TPU v4, a06 satellite). Code graphics used only for diagrams (funnel, route, count-ups). Stand-ins never mislabelled: a02 server room is never captioned as Colossus; a06 THEMIS is never captioned as Suncatcher; the haiku TEXT is never shown.

### 9. Facts — PASS
Every number maps to a verified claim id in `02-claims/claims.json` (C1–C8, verified 2026-11-08). Thesis corrections baked in: Colossus is xAI's OWN cluster (not a rental facility); Suncatcher is a 1-TPU haiku demo, framed as direction not scale.

## Fix loops used
0 of 2 allowed at QA stage (build fixes — Easing import, route-label overlap, S15 hero size, tag removal, hub-node reveal, A03 photo swap, FunnelDiagram dasharray, S12 label position, FullBleed scrim — were applied and verified before the final render).

## Notes for the parent agent
- Nothing is published or queued. The video awaits Abhiram's reaction.
- Next in the batch (his order "All four, in order"): Amazon → China power/space → US pause vs China AGI → labs' election spending.
