# QA Report — How AI Labs Spent Money on the Midterm Elections

**Video:** `out/final.mp4` — 64.63s (ffprobe 64.70s incl. container), 1080×1920, 30fps, 9:16
**Date:** 2026-11-09 ~01:50 IST · **Fix loops used:** 0 of 2 · **Verdict: PASS**

## 1. Sync check — 30/30 PASS
Method: `06-remotion/qa_sync.py` extracted a frame 0.2s BEFORE each display's
word time (display must be ABSENT) and 0.1s AFTER (display must be PRESENT).
All 60 frames viewed as before/after pairs (`06-remotion/out/qa-sync/`,
sheets 0–5 + individual frames for 13, 22, 23 where the montage was ambiguous).

| # | Display | Word time | Result |
|---|---------|-----------|--------|
| 00 | $81 MILLION (count-up) | 1.14 | PASS — absent 0.94s, $11 mid-count 1.24s |
| 01 | NEVER SAID AI | 4.20 | PASS |
| 02 | TWO RIVAL SUPER PACS | 6.14 | PASS |
| 03 | OPENAI LOGO | 9.18 | PASS — card absent 8.98s, present 9.28s |
| 04 | LIGHT RULES | 10.88 | PASS |
| 05 | ANTHROPIC LOGO | 13.02 | PASS |
| 06 | STRICT RULES | 14.54 | PASS |
| 07 | THEY FOUGHT EACH OTHER | 17.34 | PASS — VS chip clear of both bar names |
| 08 | $27 MILLION (count-up) | 18.74 | PASS — absent (S06 stage) 18.54s, $4 mid-count 18.84s |
| 09 | NY-12 | 21.38 | PASS |
| 10 | ALEX BORES | 24.02 | PASS |
| 11 | WROTE NY'S AI SAFETY LAW | 24.94 | PASS |
| 12 | $8M AGAINST | 27.16 | PASS |
| 13 | $15M FOR | 28.70 | PASS — label absent 28.50s (empty track only), present + fill starting 28.80s |
| 14 | HE LOST (stamp) | 31.14 | PASS |
| 15 | 95 ADS | 34.48 | PASS |
| 16 | ONLY 7 | 37.60 | PASS — 7 cards mid-light + text popping 37.70s |
| 17 | MENTIONED AI | 38.40 | PASS |
| 18 | BOUGHT AN ELECTION | 39.44 | PASS |
| 19 | WITHOUT SAYING AI | 40.42 | PASS |
| 20 | 41 OF 48 (count-up) | 44.60 | PASS — empty stage 44.40s, "4" mid-count 44.70s |
| 21 | LIGHT-REGULATION SIDE | 44.60 | PASS — same word as 20 |
| 22 | 10 OF 17 (count-up) | 48.42 | PASS — blue side only 48.22s, coral "1" mid-count 48.52s |
| 23 | STRICT SIDE | 48.42 | PASS — same word as 22 |
| 24 | 2 IN 3 VOTERS | 51.96 | PASS |
| 25 | 43 CITIES VOTED TO RESTRICT DATA CENTERS | 52.42 | PASS |
| 26 | $110 MILLION (count-up) | 56.18 | PASS — absent 55.98s, $16 mid-count 56.28s |
| 27 | THEIR BOSSES | 60.60 | PASS |
| 28 | PERSONALLY. | 61.74 | PASS |
| 29 | THE ADS NEVER SAID AI | 63.92 | PASS — popping in 64.02s |

Count-ups verified to reach their final values: $81M (frame 3.0s), $27M
(pair 09 before-frame), $110M (pairs 27/28), 41/48 and 10/17 (pair 22/23
frames). Mid-flight at word+0.1s counts as present (established practice).

Note: the first montage read of sheets 2 and 4 looked like failures for 13,
22, 23 (labels visible early). Re-checked at full resolution — all three
were misreads of the before|after montage for sequential shots. Individual
frames confirm all three PASS. The empty bar track visible before 13's word
is shot layout, not the display (label + fill are gated to the word).

## 2. Freeze / black — PASS with notes
- `freezedetect=n=-60dB:d=0.5`: 2 events — 44.1–44.6s (0.5s) and 47.4–47.97s
  (0.57s). Both are the S13/S14 scoreboard data cards: the first is the
  0.5s pre-reveal beat (empty stage before the 41 count-up starts at the
  word), the second is the post-completion hold of the finished 41/48 card
  before S14 starts. Both are sub-0.6s intentional pacing, bracketed by
  count-up + bar-fill motion — not encoding freezes. No other freezes in
  64.6s.
- `blackdetect=d=0.5:pix_th=0.10`: none.

## 3. Transcript — PASS
faster-whisper tiny on the final mix (`07-qa/transcript-final.txt`) vs
`01-script/spoken.txt`: all 157 words present in order, all numbers correct
($81M, $27M, 95, 7, 41 of 48, 10 of 17, $110M, two-thirds). Differences are
whisper artifacts only: "labs"→"lab", "super PACs"→"super-paces" (×2),
"Anthropic's"→"Anthropics", "wants"→"want", "7"→"seven". VO stays
intelligible over SFX + bed.

## 4. Loudness — PASS
Measured (ffmpeg loudnorm, re-verified after the mix): **−14.50 LUFS,
true peak −1.61 dB**, LRA 1.50. Target −14 LUFS (within ±0.5). No clipping —
VO was compressed first (acompressor −21 dB / ratio 3) before the loudnorm
pass, per the Amazon-build lesson.

## 5. Brand / source text — PASS
No "The Wrapper Economy" anywhere. No on-screen source or credit text on
any frame (checked across all 60 QA frames + test frames). The ballot-box
photo's own printed "Official City of Boston / BALLOT DROP BOX" is photo
content, not a credit. Credits live in the publish pack only.

## 6. Thumbnail — PASS
`out/thumbnail.png` (frame 1.0s): Capitol + "The AI labs spent $81" caption.
Clean, no brand name, no source text.

## Files
- `out/final.mp4` — md5 `7f4d74f07dc61ad377647561e051d4ce`, 16,215,828 bytes
- `out/final-light.mp4` — md5 `e26a6515352337fa7c8b100023fc628a`, 8,990,218 bytes
- `out/thumbnail.png` — md5 `b4f46ef05483ec111647b059a747aaaf`
- `out/publish-pack.md` — caption, credits, claim sources (C1–C13)
- `06-remotion/out/qa-sync/` — 60 before/after frames + 6 montage sheets
- `07-qa/transcript-final.txt` — whisper transcript of the final mix
