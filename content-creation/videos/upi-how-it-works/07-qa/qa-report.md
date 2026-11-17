# QA report, UPI Reel 2: How UPI actually works

Video: `out/final.mp4` (83.40s, 1080x1920, 30fps, h264 + AAC, 8.18 MB)
Voice: **Kokoro af_heart** (explicit go 00:20 IST Nov 17; Chatterbox blocked on memory)
VO: 219 words, 82.99s, peak-normalised (gain 0.8232, peak 0.99)
Timings: re-locked from the Kokoro VO (`05-storyboard/timings-locked.json`, 2501 frames)
Thumbnail: `out/thumbnail.png` (frame 0, railway photo + "WHY 40 UPI APPS?")

Verdict: **PASS** (1 fix loop used in the stills round, before the full render)

## Automated checks

| Check | Result |
|---|---|
| Format (ffprobe) | 1080x1920, 30fps, 83.40s, h264 + AAC. PASS |
| Loudness (ebur128) | Integrated **-14.0 LUFS**, true peak **-1.4 dBTP**. Target -14 LUFS, TP under -1.0. PASS (loudnorm measure: -14.06 LUFS, TP -1.43) |
| Black frames (blackdetect d=0.1) | **0** black frames. PASS |
| Frozen frames (freezedetect d=1.5) | **0** frozen frames. PASS |
| Transcript (faster-whisper small, ASR of final audio) | Ratio **0.95** (229 script tokens vs 230 ASR tokens). 7 diffs, ALL ASR proper-noun artifacts, same class as Reel 1: PhonePe -> "PhoneP" (3x), Paytm -> "Paydom", super.money -> "SuperMoney"/"Super, money", TPAPs -> "TPAP", "8" -> "eight", cashback -> "cash back" (2x). No VO errors. PASS |

## Visual checks (13 stills + 3 rendered-frame spot checks + 9 extracted frames from the final mp4)

| Shot | Frame(s) | Result |
|---|---|---|
| S01 hook | f0, f30 | Railway photo + "WHY 40 UPI APPS?" + caption "Why are there 40 UPI". No logo, no name, no answer in frame 1 (hold-the-reveal). Watermark. PASS |
| S02 railway line | f100, f193 | "IT'S A RAILWAY LINE." lands on "It's"; UPI logo centre; five app-icon trains slide in on the rail on "Anyone". PASS |
| S03 flow | f400 (stills + final) | Nodes light one per clause; NPCI node accent border; money dot travels the rail; "SIMPLIFIED LAYOUT" footnote; app node dims to a window frame on "just the window". PASS after fix (see below) |
| S04 five apps | f600 | Four logos landed (super.money lands at 3.16, after this frame); caption "Navi, super.money." with "Navi," highlighted. PASS |
| S05 TPAP | f800, f853 | TPAP card fades on "That's"; 8 train tiles return on the rail; "40 ON THE SAME RAILS" in accent. PASS |
| S06 shares | f1100 | Bars grow on their words; "8 OUT OF 10" callout + top two bars light in accent; "SEP 2026" tag. PASS |
| S07 zero charges | f1350, f1290 (final) | Deep green stage (wipe complete); "Rs.0 / UPI ITSELF EARNS NOTHING / ZERO CHARGES SINCE JAN 2020" card; caption "UPI itself earns nothing." PASS |
| S08 PhonePe | f1750 (stills + final) | "657M USERS"; count-up Rs.28 CR -> Rs.558 CR completes on "558"; "LENDING + INSURANCE, FY23 TO FY25". PASS |
| S09 Navi | f1860, f1883 | "UPI FREE" struck through on "loans"; "LOANS" + "PERSONAL LOANS UP TO Rs.20 LAKH / MUTUAL FUNDS, INSURANCE". PASS |
| S10 super.money | f1950, f1985 | "UP TO 5% CASHBACK"; "CREDIT CARDS" lands on "credit". PASS |
| S11 Navi Coins | f2150, f2171 | Gold coin stack; "1 COIN = 1 PAISA"; "100 COINS = Rs.1"; "THEY EXPIRE" (no number, c12 fix). PASS |
| S12 Cashback Match | f2300 | "100% MATCH / 30 DAYS / CAPPED AT Rs.100 PER FRIEND". PASS |
| S13 thesis | f2450 (stills + final), f2490 | Deep green stage; "Then make the sales." then payoff "That's the whole game." holds to the end. PASS after fix (see below) |

## Rule audit

- No em dash in any on-screen text or caption (grep: 0 in composition, captions, components). PASS
- No brand name in the video (only the @thewrapper.economy watermark). PASS
- Watermark @thewrapper.economy on every frame (verified in all stills and extracted frames). PASS
- Captions: ONE locked system, Inter 800 word-synced, active word bold + selection-box outline, never the yellow flood box. PASS
- Hold the reveal: frame 0 is photo + question only. PASS
- Every display lands on its VO word (all landings from lock_timings.py; verified in stills). PASS
- Transitions vary, never the same twice in a row: none, punch, cut, slide, cut, punch, wipe, cut, slide, punch, cut, slide, cut. PASS
- Camera movement in every shot (push-in / scale on all 13). PASS
- Backgrounds static solid colours only (black #0B0D10, deep green #0C3B2E) + one real photo (S01 railway, John Loo CC BY). No moving backdrop. PASS
- Evidence on screen at the spoken moment for every proof claim. PASS
- No source/credit text on any frame ("SIMPLIFIED LAYOUT" is a layout note, "SEP 2026" is a data date, both per storyboard). PASS
- No link/DM promise anywhere. PASS
- Claims: all 15 in claims.json verified; c12 fixed ("they expire", no number); c1/c5 "40 UPI apps" is an approximate round number; c6 bars print precise figures while VO rounds; c14 close is a summary, not a company quote, no attribution. PASS
- Continuity device: rails motif (S01 photo, S02 rail + trains, S05 rails return) + money-flow diagram. PASS
- Numbers that change over time tick: S08 Rs.28 -> Rs.558 count-up; S06 bars grow. PASS
- Duration 83.40s (under ~90s). PASS

## Fix loop (stills round, before full render)

- Loop 1: (a) S13 rendered on a BLACK stage, not deep green: the S13 Sequence was missing its green AbsoluteFill (authoring bug; S07-S12 all had it). Fixed, re-rendered f2450, verified deep green. (b) S03 money dot glowed through the dim unlit nodes (whole-node opacity 0.35 made the card translucent, so the dot showed over the node text). Fixed FlowNode: card background stays opaque, only text/border dim. Re-rendered f400, verified the dot is hidden behind unlit nodes. Stills rounds do not count as fix loops per the skill; the full render passed on its first attempt.

## Nits (not fails)

- Caption gaps: the word-synced caption chunks have 0.16-1.02s gaps at VO pauses (e.g. 13.33s, 45.0s, 81.67s), so no caption shows during those pauses. Same behaviour as Reel 1; the chunk system only shows a chunk while its words are being spoken.
- S06 Google Pay value "32.23%" sits on the dark track (white on dark grey, legible) rather than clear of it, because the value follows the fill. Readable, standard bar-chart behaviour.
- S08 count-up row: the small grey "Rs.28 CR ->" sits next to the huge "Rs.558 CR". Readable, but the small text is dwarfed.
- Accent yellow (#FFD400) on white cards for "LOANS" (S09), "CREDIT CARDS" (S10), "THEY EXPIRE" (S11) is low-contrast by colour but legible at 72-120px Anton (verified at full opacity in f1883, f1985, f2171). Per the approved storyboard; not changed.
- S02/S05/S09/S10 lead-ins are bare stage for 1.5-3.9s before the first display lands (by design: displays land on their words). Same as Reel 1.
- S01 railway photo is a desert track, not Indian Railways (approved as-is in the storyboard).
- S02 uses the Google Pay acceptance mark, not the full wordmark (approved as-is).

## Files

- `out/final.mp4` (83.40s, 8.18 MB)
- `out/thumbnail.png` (frame 0)
- `08-publish/publish-pack.md` (caption 148 words + 5 hashtags, pinned sources comment)
- `07-qa/final-transcript.txt`, `07-qa/final-audio.wav`, `07-qa/frames/check_01-09.png`
- `06-remotion/out/final-raw.mp4`, `06-remotion/out/final-loud.mp4`, `06-remotion/out/stills/` (17 stills)
