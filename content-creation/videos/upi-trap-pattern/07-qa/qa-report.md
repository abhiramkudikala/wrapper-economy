# QA report, UPI trap Reel 1

Video: `out/final.mp4`
Date: 2026-11-17 (rendered ~00:40 IST)
Voice: Kokoro af_heart (explicit go 23:44 IST Nov 16; Chatterbox blocked on memory)
Verdict: **PASS** (1 fix loop used in the stills round, before the full render)

## Automated checks

| Check | Result |
|---|---|
| Format | 1080x1920, 30fps, 89.90s, h264 + AAC, 10.6 MB. PASS |
| Loudness (two-pass loudnorm) | -14.01 LUFS, true peak -1.49 dBTP. Target -14 LUFS, TP under -1.0. PASS |
| Blackdetect | 6 segments flagged (19.93-21.50, 27.47-29.23, 32.03-33.57). All verified as black stage + caption only, not empty frames. The evidence card lands on its spoken word (MDR card 21.50, GST card 33.52), so the lead-in is bare stage + caption by design. Frame at 20.5s viewed: caption "Now the charge is coming." readable, watermark present. PASS (false positives) |
| Freezedetect | 2 segments flagged (38.13-39.77, 56.17-57.77). Both verified as slow camera drift on a solid stage + caption, not frozen frames. Frame at 57.0s: 100% bright pixels (Jio blue stage). Camera drifts monotonically in every shot. PASS (false positives) |
| Transcript vs locked script | 208/208 words, ratio 0.966. 7 diffs, all ASR proper-noun mappings (Jio heard as Geo x3, GST as GSD x2, lakh as lac, and as an). Prompt-biased re-transcription confirms the VO says Jio (3x), GST (2x), lakh correctly. Captions are script-derived, so on-screen spellings are exact. PASS |

## Visual checks (13 stills + 3 rendered-frame spot checks)

| Shot | Frame(s) checked | Result |
|---|---|---|
| S01 hook | f0, f60, final t=2.0 | Frame 0 = "FREE" only, no logo (hold the reveal holds). UPI chip lands on "UPI" 0.00, Jio chip on "Jio" 1.57, robot chip drops on "Android" 2.96. PASS |
| S02 scale | f450, final t=13.7 | Kirana photo full-screen, woman's face + BharatQR standee in frame after 60% crop. Count-up 25.47bn on "25" 13.62, ₹31.53 lakh crore on "31" 15.54. ₹ renders. PASS |
| S03 one in three | f560 | 3 figures, centre lit yellow, pulse on "three" 18.02. "1 IN 3 INDIANS" centred (Pop centering bug fixed in stills round). PASS |
| S04 fee | f700, final t=21.6 | White card "0.4% MDR / ABOVE ₹2,000 / CAPPED ₹300" centred, lands on "0.4%" 21.50. ₹ renders. PASS |
| S05 status | f950 | 4 pills staggered on their words, yellow "CONSUMERS PAY ₹0" payoff last. PASS |
| S06 tax | f1100 | "NO GST ON UPI" card + date "18 APR 2025" only (no outlet name, per no-source-text rule). Lands on "no" 33.52. PASS |
| S07 Karnataka | f1400 | Card on "Karnataka" 39.74. All 5 ₹ symbols lit yellow by "rupee" 46.32. PASS |
| S08 Jio | f1600 | Jio blue stage (pattern interrupt), circular wipe in. White card, Jio logo, "FREE DATA SEP 2016", count-up 100M on "100" 51.94. PASS |
| S09 Jio numbers | f2000 | Three rows punch in on their words: ₹303 58.96, 511M 62.20, TARIFFS +12-25% 65.06. PASS |
| S10 Android | f2220 | Robot large, "72% WORLDWIDE / 95% INDIA" on "Every" 73.40. PASS |
| S11 fine | f2480 | "€4.34BN EU FINE, 2018 / CONFIRMED €4.125BN, JUL 2026" card, Gemini card slides in on "Gemini" 80.48. € renders. PASS |
| S12 thesis | f2650, final t=87.0 | Three lines replace each other on their words; payoff "Own the distribution. Own the price." holds to the end. t=87.0 is mid-fade-in (appeared 86.94, full by 87.12), not a defect. PASS |

## Rule audit

- Captions: locked selection-box treatment (yellow #FFD400 thin outline + 4 corner dots, light fill), Inter 800, word-synced, max 2 lines. No flood box. PASS
- Watermark: @thewrapper.economy on every frame, bottom-right, Inter 700 30px, white 60%. PASS
- Transitions: slide, whip, cut, fade, slide, whip, wipe, cut, fade, slide, whip. Never the same twice in a row. One circular wipe only (S07 to S08). PASS
- Camera: monotonic drift in all 12 shots, no parked camera. PASS
- No em dash in any on-screen text. PASS
- No "The Wrapper Economy" name in the video. PASS
- No source/credit text on any frame (S06 date only). Credits live in the publish pack. PASS
- No link or DM promise. PASS
- Real media only: UPI logo, Jio logo, Android robot (verified real assets), kirana photo (Mathrubhumi). No AI-generated images. No image reused across beats. PASS
- Every on-screen number maps to a verified claim (claims.json: 13 verified, 2 partly, 1 fixed c12). No do-not-claim item used. PASS
- Duration 89.9s (script 204 words, VO 89.56s). Continuity device: the three-case structure (UPI, Jio, Android) plus the recurring "FREE" motif and the thesis close echoing the hook. PASS
- ₹ renders correctly in Anton and Inter (DejaVu Sans webfont fallback; Inter/Anton lack U+20B9). € renders natively. PASS

## Nits (not fails)

1. S09 has a 3.84s bare-blue lead-in before the first number row (55.12-58.96). Captions change during it and the camera drifts, but it is the longest bare stretch. By design: the ₹303 row lands on its spoken word, never before.
2. S04 (1.82s), S06 (1.50s), S07 (2.04s) have bare-black lead-ins before their cards, same reason.
3. S06 quote card shows only the date "18 APR 2025". The storyboard's "(PIB, 18 Apr 2025)" was reduced to the date per the no-source-text rule in the build task.
4. The VO runs 89.56s, longer than the 81.6s draft estimate (Kokoro is slower than the 2.5 wps estimate). The video is 89.9s. Pacing follows the approved Gate A script.

## Fix loops

- Loop 1 (stills round, before full render): Pop component passed left/right as undefined, so centred cards/text rendered flush-left at x=0 (caught on S03). Fixed Pop to span full width when no left is given. Also re-cropped the S02 photo (objectPosition 60%) to include the woman's face. Re-rendered all 13 stills, all pass. Stills rounds do not count as fix loops per the skill; the full render passed on its first attempt.
