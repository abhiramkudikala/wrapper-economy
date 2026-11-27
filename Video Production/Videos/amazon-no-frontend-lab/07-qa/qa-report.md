# QA Report — Amazon: Why Amazon Doesn't Have a Singular Front-End AI Lab

**Date:** 2026-11-09 ~00:00 IST
**Final:** `out/final.mp4` — **71.20 s, 1080×1920, 30 fps, 20,566,340 bytes, md5 `d3d3f1a7750e5ecb2a217b0f989a0874`**
**Light copy:** `out/final-light.mp4` — 71.20 s, 12,167,861 bytes, md5 `23070ad38de9f3e6367149dfc3a40ed1`
**Thumbnail:** `out/thumbnail.png` — 2,388,490 bytes
**VO:** Kokoro af_heart, 177 words, 71.09 s (placeholder; his own voice is the plan for finals)
**Verdict: PASS — all checks green.**

## 1. Loudness — PASS
- Integrated: **−14.09 LUFS** (target −14, ±0.5)
- True peak: **−1.51 dB** (limit −1.5) — sample peak −1.5 dB, no clipping
- LRA: 1.80
- Verified independently with a fresh loudnorm measure + volumedetect on the final file.

**Fix loop 1 (the only one used):** the first loudnorm pass clipped — the raw Kokoro VO has a ~19 dB crest factor (input_i −24.09 LUFS vs true peak −4.72 dB), so the +9.6 dB linear gain pushed peaks to 0 dBFS (true peak +3.32 dB). Fix: VO compressed first (`acompressor threshold=−21 dB, ratio 3, attack 0.01, release 0.08`), then re-mixed (VO 0.8 / SFX 0.45 / bed 1.0) and re-normalised. Result −14.09 LUFS / TP −1.51 dB. SFX (56 events) and bed unchanged; mix timing identical, so word timings still apply.

## 2. Word-timed sync — PASS, 35/35
Every display in `05-storyboard/storyboard.json` was frame-checked: absent at word−0.2 s, present at word+0.1 s. Frames in `06-remotion/out/qa-sync/` (35 before/after pairs, also as `qa-sync-sheet-1..4.jpg`).

- S01: AMAZON OWNS @0.28, THE TRACK @2.06 ✓
- S02: NO CHATBOT. @2.84 ✓
- S03: BETTER. @5.82, THE GROUND @6.38 ✓
- S04: $8B @9.08, → ANTHROPIC @10.32 ✓
- S05: AWS = CLAUDE'S HOME @12.40, TRAINIUM INSIDE @16.40 ✓
- S06: RAINIER: @17.84, 500,000 CHIPS @19.22 ✓
- S07: 1M+ TRAINIUM @24.40 ✓
- S08: BEDROCK: 100+ MODELS @28.14, 100+ @30.36 ✓
- S09: CLAUDE @31.90, LLAMA @32.40, NOVA @33.16, OPENAI @33.50 ✓
- S10: AMAZON TAKES A CUT @35.86 ✓
- S11: STRANGER. @38.34, $30B TO AZURE @40.70 ✓ (pattern interrupt: stage flip white→dark + zoom punch)
- S12: FILED FOR IPO @43.80 ✓ (real S-1 cover)
- S13: $110B AMAZON @46.44, $114B GOOGLE @48.12, $45B MICROSOFT @50.26, 47% OF REVENUE @53.44 ✓
- S14: INVESTOR @56.48, LANDLORD @57.34, SHOP @58.14, RIVAL @58.78, SELLS CLAUDE @60.76, BUILDS NOVA @61.98 ✓
- S15: OWNS THE SHELF @66.22 ✓
- S16: THE RACE TRACK. @68.46, FOLLOW @69.46 ✓

## 3. Transcript — PASS (whisper artifacts only)
Final audio re-transcribed with faster-whisper tiny; compared to `01-script/spoken.txt`: **ratio 0.906** (182 script tokens / 178 transcript tokens). Every diff is a whisper artifact, not a VO error — the small-model word timings (beam 5) have all words correct:
- "you think" → "the" (tiny drops the first word), "then" → "the"
- "Trainium chips" → "training ships" (×2 — uncommon word), "Anthropic" → "throbic", "Llama" → "Lama"
- Number formatting: "$8" vs "8", "$30" vs "30", "$110/$114/$45" vs bare numbers, "47 percent" → "47%"
- "dollars" merged into "$8"/"$30"

## 4. Freeze / black — PASS (one intentional flag)
- freezedetect (n=−60 dB, d=0.5 s): **no freezes.**
- blackdetect (d=0.5 s, pix_th=0.10): **one segment, 8.37–9.10 s (0.73 s)** — the storyboarded dark S04 stage: the $8B count-up runs on the near-black stage with small text. Intentional, same class as the Ecosystem flags. Real camera drift verified in the surrounding frames (count-up is animating throughout).

## 5. Brand name — PASS
- "The Wrapper Economy": **0 hits** in the Remotion src, script, and storyboard. The single grep hit in the project is the rules list in `04-design/style-spec.json` ("NEVER 'The Wrapper Economy' anywhere") — a rule, not rendered content. Nothing on any frame.

## 6. On-screen source text — PASS
- 0 hits for source/credit/photo-by text in `06-remotion/src/`. All credits live in the publish pack only. Frames checked across all 35 sync pairs: no source text visible.

## 7. Hero-object rule — PASS
Every hero object is a real photo/PNG: Amazon Spheres photo (a01), Trainium2 official AWS press render (a02), Graviton4+Trainium2 photo (a03), fulfillment-center photo (a04, stand-in — never captioned as Rainier), real S-1 cover screenshot (e01). Code graphics used only for diagrams: track, shelf, circle, debt bars, count-ups.

## Deliverables
- `out/final.mp4` (20,566,340 bytes, md5 d3d3f1a7750e5ecb2a217b0f989a0874)
- `out/final-light.mp4` (12,167,861 bytes, md5 23070ad38de9f3e6367149dfc3a40ed1)
- `out/thumbnail.png`
- `out/publish-pack.md` (caption-ready text, credits, claim sources — description only)
- `07-qa/transcript.txt`, `06-remotion/out/qa-sync/` (35 pairs), `qa-sync-sheet-1..4.jpg`

Nothing published or queued — awaiting Abhiram's go.
