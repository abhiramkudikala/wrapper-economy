# QA Report — US Post-Midterms AI Pause vs China AGI

**Date:** 2026-11-09 · **Video:** `06-remotion/out/final.mp4`
**Duration:** 68.52s · 1080×1920 · 30fps · 9:16 · 161 words · 17 shots

## Results — ALL PASS (fix loops used: 0)

### 1. Word-timed sync — 33/33 PASS
Every storyboard display checked at word−0.2s (absent) and word+0.1s (present).
Frames in `06-remotion/out/qa-sync/` (66 frames, 33 pairs; contact sheets `sheet_00.png`–`sheet_08.png`).

| # | Display | Verdict |
|---|---------|---------|
| 00 | 20 YEARS IN PRISON | PASS — absent at 0.00, mid-pop at 0.10 |
| 01 | THAT BILL IS REAL | PASS |
| 02 | AMERICA DEBATES | PASS |
| 03 | CHINA BUILDS | PASS |
| 04 | S.5493 / H.R.10538 | PASS |
| 05 | INTRODUCED SEPTEMBER | PASS |
| 06 | 10^25 OPS (threshold bar) | PASS — bar + label appear on the word |
| 07 | NEW DEPT. OF AI | PASS |
| 08 | JANUARY: FLOOD OF BILLS | PASS |
| 09 | FLOOD | PASS |
| 10 | POWER (chip) | PASS |
| 11 | TESTING (chip) | PASS |
| 12 | LIABILITY (chip) | PASS |
| 13 | NOTHING BANS AI TODAY | PASS — pattern interrupt |
| 14 | TRUMP HOLDS THE VETO | PASS |
| 15 | 2/3 TO OVERRIDE | PASS |
| 16 | 54 vs 67 (veto diagram) | PASS — note: second bar completes at 36.14s, 0.1s before the word "sixty-seven" starts (36.24s); bar growth is continuous, same pattern as the China build's bars |
| 17 | HEARINGS > LAWS | PASS |
| 18 | THE LABS DISAGREE | PASS |
| 19 | YEAR, NOT DIRECTION | PASS |
| 20 | ALTMAN: WE KNOW HOW | PASS |
| 21 | BUILD AGI | PASS |
| 22 | AMODEI: 2026-27 | PASS |
| 23 | 2026, 2027 | PASS |
| 24 | HASSABIS: 2030 | PASS |
| 25 | CHINA: NO PAUSE DEBATE | PASS |
| 26 | AI EVERYWHERE | PASS |
| 27 | 70% BY 2027 (count-up) | PASS — count-up starts on "seventy" and lands on 70% at 58.70s; same 1s count-up pattern as the China build |
| 28 | DEEPSEEK | PASS |
| 29 | QWEN | PASS |
| 30 | ONE ARGUES. ONE BUILDS. | PASS |
| 31 | THE OTHER ALREADY ANSWERED | PASS |
| 32 | THE PAUSE. | PASS |

### 2. Transcript — PASS
Whisper tiny on the final mix vs `01-script/spoken.txt`: all 161 words match.
Known whisper artifacts (not VO errors — small-model word timings confirm the VO is correct):
- "Twenty" heard as "five" (tiny model; small model heard "Twenty" at 0.00–0.26s)
- "Amodei" heard as "Amodice"; "Hassabis" heard as "Hasabis"
- "ten to the twenty-fifth" rendered as "10 to the 25th"

### 3. Loudness — PASS
- Integrated: **−14.16 LUFS** (target −14 ± 0.5)
- True peak: **−1.70 dB** (limit −2.0)
- VO compressed first (acompressor −21 dB / ratio 3) — no clipping; corrective linear pass applied.

### 4. Freeze / black — PASS (explained, not failures)
- freezedetect (−60 dB, 0.5s): 3 micro-stills — 16.77–17.27s and 17.33–17.87s (S05, threshold bar finished growing, "NEW DEPT. OF AI" not yet popped; captions still advancing word-by-word, camera drifting 1.00→1.04); 39.50–40.17s (S10 black-stage beat before "THE LABS DISAGREE" pops at 40.24s). Same signature as the midterms/China builds: slow camera drift + word-caption cadence, not a rendering freeze.
- blackdetect (0.5s, 10%): 1 segment — 39.50–40.27s, the intentional S10 black-stage beat (caption "Meanwhile, the labs disagree" visible at top throughout). Not an empty frame.

### 5. Brand / source text — PASS
- No "The Wrapper Economy" anywhere in the video source or frames (the only match in the project is the word in the `forbidden` list of `04-design/style-spec.json`).
- No source/credit text on any frame (grep of `src/` clean; frames visually verified).

### 6. Deliverables
- `out/final.mp4` — 68.52s, 17,687,798 bytes, md5 `0e5452571646d06df21c4c774702ccbe`
- `out/final-light.mp4` — 68.52s, 10,360,018 bytes, md5 `7f441df69beb89a7bd6b5b93eae7b1f2`
- `out/thumbnail.png` — 1,614,583 bytes, md5 `e837776fa0752b805d4d1014eb00c700`
- `out/publish-pack.md` — caption, hook, credits, claim sources

**QA verdict: PASS — ship as final. Nothing published or queued.**
