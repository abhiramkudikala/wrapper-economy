# Video breakdown: reel-DecvxHktyGJ.mp4 — @saveo.house, Part 1 "HALF A TON"

**Verdict**: AI stills + code/template cards, narrated interactive serial: a second-person heist episode told in 32 shots — half AI cartoon stills with slow push-ins, half flat code-rendered diagram/rule cards — with a persistent CASH/BANKED/SUSPICION HUD and karaoke captions throughout.

- 87.0 s · 720×1280 · 30.0 fps · 9:16; 32 shots (30 confident + 2 probable), 2.7 s average; 31 hard cuts, 21.4 cuts/min; transitions: all hard cuts, no dissolves/wipes
- Confidence 0.82 (manual): high on structure/typography/captions/HUD/pacing (observed frame by frame); medium on the AI-stills verdict (platform label + frozen-frame test + visual tells); low on music key and SFX (see Open questions)
- **Single biggest strength: STORYTELLING** — see §1
- Remake: AI stills from one character sheet + slow push-in per shot + code-rendered cream/black cards + karaoke captions + HUD pills; calm male narration; beatless ambient drone bed; no discrete SFX needed
- ⚠️ Method note: this is a **MANUAL fallback breakdown — rea-video did NOT complete** (see "How this was made"). Do not cite rea-video confidence numbers for this video; the numbers below are manual measurements.

![storyboard](storyboard.jpg)

## 1. Single biggest strength: STORYTELLING

The episode is a complete three-act thriller in 87 seconds that makes the viewer the protagonist and then makes them pay for it:

- **0.0–1.8 s — the premise lands in one sentence:** "You just stole $10 million." Second person, no setup, no introduction. The first frame is already the crime scene (motel room, four duffel bags on the bed, pink neon through the blinds).
- **10.1–65.1 s — three real rules, taught as escalating problems, not lectures:** Problem 1, the weight ($10M in hundreds = 100,000 bills = 100 kg; in $20s, half a ton); Problem 2, bait money (serial numbers on file, "Rule 1: never spend it near where you took it"); then the $10,000 reporting line and the trap inside the "smart" workaround — $9,000 a day is itself a federal crime called structuring (31 U.S.C. § 5324). Each rule arrives exactly when the hero needs it, and each solution creates the next problem.
- **The consequence meter makes every choice cost something visible:** the HUD (CASH / BANKED / SUSPICION) runs from 10.1 s and moves on screen — CASH $10,000,000 → $9,964,000, BANKED $0 → $36,000, SUSPICION 0% → 13% → 35%, turning hot pink once it rises. The DAY 3 ledger (72.6–77.2 s) replays the whole tally as a receipt: "CASH YOU CAN'T TOUCH $9,964,000 / IN THE BANK (FLAGGED) $36,000 / SUSPICION 35% / Spent so far: $0."
- **80.9–84.1 s — the cliffhanger is a vote the audience writes:** "You can hide it or you can spend it. Comment, hide or spend. Part two follows what you pick." The end card repeats it: "Comment HIDE or SPEND. The majority writes Part 2." Voting is authorship, not engagement bait — and the format's own proof is that Part 2 opens by playing out the winning pick.
- **Result:** 971,952 likes, 12,701 comments (per the profile breakdown), and the swipe tool rates Part 1 the top outlier of the account's reels at **4.4× its account median**. The hook, the meter and the vote are the machine; the AI art is just the skin.

## 2. Content and structure

The arc in seconds (narration 0.0–84.1 s, 252 words, 34 segments):

| Beat | Time | What happens |
|---|---|---|
| Hook | 0.0–10.1 | "You just stole $10 million." Motel wide → counting close-up → title card EVERY DOLLAR LEAVES A TRAIL |
| Problem 1 — weight | 10.1–23.9 | "You can't even carry it." Diagram card: 1 bill = 1 gram → 10×10 grid fills → 100,000 bills → 100 kg → HALF A TON |
| Problem 2 — bait money | 23.9–34.9 | Money fan, BAIT MONEY label + circle pop; "Spend one in the wrong place and it gets flagged" → RULE 1 black card |
| Day 2 — the bank | 34.9–50.0 | Car at night → bank exterior → teller → $10,000 LINE card (reported automatically, every time) |
| The "smart" plan | 50.0–61.2 | THE PLAN card ($9,000 a day, bars pop in) → four ~1 s deposit vignettes ($9k/$18k/$27k/$36k) → teller turns stern |
| The trap | 61.2–71.7 | STRUCTURING card (FEDERAL CRIME stamp, suspicion 0→13%) → street walk → analyst at a screen with your name on it |
| Day 3 — the receipt | 71.7–77.2 | DAY 3 card → ledger counts up to $9,964,000 / $36,000 / 35% |
| Vote | 77.2–87.0 | Motel noodles → opening-wide bookend → showroom HIDE/SPEND buttons → PART 2 TOMORROW end card |

Full transcript with word timings: `whisper-transcript.txt` (Whisper-tiny; one correction: "Four deposits in" — tiny heard "For deposits in", 67.5–69.8 s; the on-screen caption reads "Four deposits in,").

## 3. Cast, scenes and props

| Id | Name | Look | Role | Shots |
|---|---|---|---|---|
| A | The hero (you) | Faceless white round head, dark baseball cap, grey hoodie, stick-thin black limbs, white sneakers; simple black dot eyes appear per emotion (worried, angry, starry) | The protagonist — the viewer | All AI-still shots |
| B | Bank teller | Dark bob, red glasses, white shirt; **smiling** in shot 15, **stern** in shot 23 — same character, expression changed | The system noticing the pattern | 15, 23 |
| C | Bank analyst | Grey-haired man in shirt, monitor wall | The watcher; suspicion made visible | 26 |

**Sets (all AI-generated, one consistent style):** the motel room (pink neon blinds, floral bedspread, CRT TV, rotary phone — returns dirtier in shot 29: bags on the floor, bank receipts on the bed); the bank (columns + US flag outside, marble counter inside); four different bank buildings for the four deposits (red-brick autumn, modern glass, two doorways); the street; the car interior at night; the showroom window with a red sports car.

**Props:** four black duffel bags of cash (the visual anchor, opening and closing the film); a fan of $100 bills; the backpack; the noodle cup; the red sports car (the temptation the vote is about).

## 4. How the picture was made — verdict: AI stills + code cards

- **Base picture: AI-generated still images, NOT AI video.** Instagram labels the reel "AI content". Decisive test: 10 fps extraction of the 4.3–7.7 s counting sequence (34 frames) shows the hero, his hands and the bills **pixel-frozen** — the only things moving are the caption words and a slow zoom. The same holds at 1 fps across the whole video (within-shot frame diff p50 3.14 — static image + slow zoom + caption changes). The "motion" is Ken Burns push-ins, roughly one slow push per shot.
- **AI tells (visible on close inspection):** the motel neon sign on the title card carries gibberish glyphs (arrows, stars, circles — not text); the $100 bills have garbled micro-text; background pedestrians are soft, generic figures; the second teller behind the glass is vague. At a glance the art is coherent and confident; it only breaks under a magnifier.
- **Code/template cards: ~39 s (45%) of the film.** The cream diagram/ledger cards, the black rule/title/end cards, the HUD pills, the deposit chips and the vote buttons are flat vector/code renders — huge negative space, one kicker + one headline, no texture. The motion graphics live inside them: grid fills, count-ups, bars popping in, the FEDERAL CRIME stamp, the suspicion bar.
- **Mix:** AI stills ~46 s (53%) + code cards ~39 s (45%) + hybrid title card ~2 s (3%).
- **Transitions:** 31 hard cuts, zero dissolves/wipes. Camera: slow push-in on nearly every AI-still shot; cards are static (their motion is internal: count-ups, bars, stamps).

## 5. Shot list (32 shots)

Measured by OpenCV frame-diff at 10 fps (threshold 25 → 33 cuts, matching rea-video's own first-pass "detected 34 shots") + ffmpeg scdet + visual check of all 87 one-second frames. Two boundaries are probable, not certain (shots 3 and 11 — see Open questions). Representative frame per shot: `shots/shot_01.jpg` … `shots/shot_32.jpg`.

| # | Time | Dur | Shot |
|---|---|---|---|
| 1 | 0.0–4.3 | 4.3 | Motel wide, hero from behind, bags on bed |
| 2 | 4.3–5.6 | 1.3 | Hero counting bills, medium |
| 3 | 5.6–7.7 | 2.1 | Hero counting bills, closer |
| 4 | 7.7–10.1 | 2.4 | Title card: EVERY DOLLAR LEAVES A TRAIL |
| 5 | 10.1–12.5 | 2.4 | Motel, "Problem one", HUD appears |
| 6 | 12.5–20.0 | 7.5 | Weight diagram card (bill → grid → 100,000 → 100 kg) |
| 7 | 20.0–22.7 | 2.7 | Hero close-up, angry/sweating |
| 8 | 22.7–23.9 | 1.2 | HALF A TON card |
| 9 | 23.9–30.0 | 6.1 | Money fan, BAIT MONEY label + circle pop ~27.1 |
| 10 | 30.0–32.8 | 2.8 | Hero holding a bill, close-up |
| 11 | 32.8–34.9 | 2.1 | Hero with bill, second framing (probable cut) |
| 12 | 34.9–38.3 | 3.4 | RULE 1 black card |
| 13 | 38.3–39.9 | 1.6 | Car interior at night, DAY 2 pill |
| 14 | 39.9–42.1 | 2.2 | Bank exterior, hero walking in |
| 15 | 42.1–43.3 | 1.2 | Bank interior, teller smiling |
| 16 | 43.3–50.0 | 6.7 | $10,000 LINE card (lines appear in sequence) |
| 17 | 50.0–50.9 | 0.9 | Hero with cash, "So you get smart" |
| 18 | 50.9–55.0 | 4.1 | THE PLAN card, bars pop in |
| 19 | 55.0–55.5 | 0.5 | Deposit 1, red-brick bank, $9,000 |
| 20 | 55.5–56.6 | 1.1 | Deposit 2, glass bank, $18,000 |
| 21 | 56.6–57.6 | 1.0 | Deposit 3, $27,000 |
| 22 | 57.6–59.4 | 1.8 | Deposit 4, $36,000 |
| 23 | 59.4–61.2 | 1.8 | Teller stern, "Except that pattern…" |
| 24 | 61.2–65.1 | 3.9 | STRUCTURING card, suspicion 0→13% |
| 25 | 65.1–68.8 | 3.7 | Street walk, suspicion 35% (pink) |
| 26 | 68.8–71.7 | 2.9 | Analyst at monitor wall |
| 27 | 71.7–72.6 | 0.9 | DAY 3 black card |
| 28 | 72.6–77.2 | 4.6 | Ledger card, counts to $9,964,000 / $36,000 / 35% |
| 29 | 77.2–79.7 | 2.5 | Motel noodles, DAY 3 pill |
| 30 | 79.7–81.0 | 1.3 | Opening wide, bookend |
| 31 | 81.0–82.8 | 1.8 | Showroom window, HIDE / SPEND buttons |
| 32 | 82.8–87.0 | 4.2 | PART 2 TOMORROW end card |

**Cut pacing:** 31 cuts / 87 s = **21.4 cuts/min**, average shot **2.7 s**, median 2.1 s. Longest: the weight card (7.5 s) and the $10,000 card (6.7 s) — the film slows down to teach. Fastest: the four deposit vignettes (~1 s each). Cuts land on narration beats, not on a music beat (there is no beat — see §6). Note the bookend: shot 30 returns to shot 1's exact composition, and shot 29 returns to the same room dirtier — visual continuity as storytelling.

## 6. Sound

![audio](audio.png)

- Loudness: peak 0.0 dBFS, RMS −15.7 dBFS; per-second RMS −13 to −21 dBFS, flat — no section changes.
- **Voice:** one calm male narrator, median F0 **131 Hz** (p25 118, p75 158), measured, unhurried. Narration 0.0–84.1 s, 252 words. Human-recorded leaning — to confirm (cannot distinguish human from neural TTS from this audio alone).
- **Music: a low, tense ambient drone bed — no tempo, no beat.** Spectral-flux autocorrelation is flat (every BPM 50–200 scores ~0.02), so there is no BPM to copy; the bed is a continuous low drone under the voice for the whole film, swelling after the voice ends (84.1–87.0 s, low band rises to ~−18 dBFS). Key leans **G major** (Krumhansl major corr 0.745 on the 3 s music-only tail) — to confirm.
- **SFX: 0 discrete hits confirmed.** The waveform and spectrogram show a continuous VO + drone bed with no isolated spikes. Band-energy analysis finds no thump at the FEDERAL CRIME stamp (~63.5 s) and no tick pattern on any count-up (bill grid, plan bars, ledger). One weak high-frequency transient at 7.7 s (the title-card cut) is consistent with a soft whoosh. The sound design is deliberately minimal: voice + drone + (maybe) a whisper-quiet whoosh on the title card. To confirm with a stems separation.
- **Sound sources:** voice-over + ambient bed; no on-camera sound, no room tone changes.

## 7. Typography and captions

All sizes as % of frame height (1280 px). Two type families: a heavy bold sans for headlines/captions (looks like an Archivo/Inter ExtraBold-style grotesk) and a letter-spaced mono/grotesk for kickers/labels.

| Element | Size | Style | Placement |
|---|---|---|---|
| Title "EVERY DOLLAR LEAVES A TRAIL" | ~8.6% per line | Condensed extra-bold, cream, accent word "TRAIL" hot pink | Centred over motel exterior |
| Card headline ("$10,000", "100 kg", "HALF A TON", "STRUCTURING") | 5.5–6.6% | Heavy bold sans, black on cream / pink on black | Centred, upper-middle of card |
| Card body ("Cash deposit over", "Never spend it near…") | 3.5–4.3% | Heavy bold sans, black on cream / cream on black | Centred, two lines max |
| Kicker ("PROBLEM 1 · THE WEIGHT", "THE $10,000 LINE", "RULE 1", "DAY 3 · WHERE YOU STAND") | 1.6–1.9% | Letter-spaced caps, grey on cream / pink on black | Top-centre of card |
| Captions | ~2.3% cap height | Bold rounded sans, white, no pill, no outline, soft shadow | Bottom-centre, ~79–82% height, 1 line, max 26 chars |
| HUD pills | label ~1.1%, value ~2.5% | Black rounded pills; grey micro label + white bold value | Top, three pills: CASH \| BANKED \| SUSPICION |
| Vote buttons | ~4.3% | Extra-bold condensed; HIDE black on cream, SPEND white on pink | Bottom, over showroom shot |
| End card | ~5.9% / subline ~2.3% | "PART 2" cream, "TOMORROW" pink; subline grey bold | Centred on black |

**Caption system (karaoke, word-by-word):** the full sentence appears at its start; unspoken words are grey, each word turns white exactly as spoken. Verified against the Whisper word timings — e.g. at 0.0 s "You" is white and "just stole" grey; by 2.0 s the whole line "ten million dollars." is white. On-screen captions match the narration word for word in every frame checked. No caption ever exceeds one line or 26 characters; lines break mid-sentence as the voice continues ("in four duffel" / "bags.").

**HUD system:** three black pills from 10.1 s. Values update per story beat (each deposit; the STRUCTURING reveal). SUSPICION is white at 0% and turns hot pink once it rises (35% from 65.1 s). A "DAY n" pink pill appears under the HUD for Day 2 (38.3 s) and Day 3 (77.2 s).

## 8. Colour grade

- **Palette:** cream `#EDE6D6` (cards), near-black `#0A0908` (rule/title/end cards), hot pink `#EC2E7B` (accents, suspicion, stamps), money green `#9DB98A` (bill icons/grids), neon magenta (motel blinds), warm wood browns.
- **Scenes:** low-key night grade — dark teal-brown wood, hot pink neon, warm lamp yellow. Day scenes are warm daylight (autumn reds/oranges for Deposit 1, cool glass blue for Deposit 2, cool blue-grey marble bank interior). The cream/black cards are flat — no grade, just the two backgrounds alternating (cream = teaching, black = rules/consequences).

## 9. Motion graphics inventory

- Bill grid 10×10 fills + count-up to 100,000 bills (12.5–20.0 s; each cell = 1,000 bills)
- Bar chart: $9k bars pop in one by one under a pink dashed "$10,000 · REPORTED" line (50.9–55.0 s)
- Deposit chips "DEPOSIT n · BANK n / $n" (55.0–59.4 s)
- HUD value updates per deposit; SUSPICION turns pink at 35%
- SUSPICION count-up 0→13% on the STRUCTURING card, 13→35% on the ledger
- Ledger numbers count up to $9,964,000 / $36,000 / 35% (72.6–77.2 s)
- Pink BAIT MONEY label + circle annotation pop (~27.1 s)
- FEDERAL CRIME stamp (63.5 s)
- Slow push-in on nearly every AI-still shot; cards are internally animated, not moved

## 10. Remake plan (build rules for our own serial)

1. **One character sheet, reused everywhere:** faceless white head, dark cap, grey hoodie, stick limbs, white sneakers. Same motel room / bank / street sets returned to across episodes (dirtier each time).
2. **Script first, 34 segments / ~250 words / ~85 s:** hook in the first 3 s (second person, one sentence), then problem → rule → problem → rule, each rule arriving when the hero needs it; the "smart" workaround must contain the next trap.
3. **Half the film is code cards:** alternate AI-still scenes with flat cream (teaching) and black (rules/consequences) cards; kicker 1.6–1.9%, headline 5.5–6.6%, max two lines of body.
4. **Show every number as a motion graphic:** grids that fill, bars that pop, counters that count — never a static number. The count-up must land exactly when the voice says the number (word-timed, never before).
5. **HUD from the first problem onward:** three black pills, CASH / BANKED / SUSPICION; suspicion turns pink once it moves; a DAY n pill marks each new day.
6. **Karaoke captions:** one line, bottom-centre, ~2.3% height, grey → white word by word from Whisper timings; max 26 chars per line.
7. **Cuts:** ~21/min, average 2.7 s; slow down to 6–7 s only for the teaching cards; ~1 s vignettes for montages. All hard cuts.
8. **Audio:** calm male narration (~131 Hz, measured pace); beatless ambient drone bed, no BPM; swell the bed in the last 3 s; no discrete SFX required.
9. **End every episode on the vote:** show the two options as buttons on screen, name them in the voiceover, end card "PART n TOMORROW — Comment X or Y. The majority writes Part n."

## 11. Open questions

- Music key (G major leaning, tail-only) — confirm by song-ID or a stems split.
- Voice human vs neural TTS — cannot decide from this audio alone.
- Whether any AI-still shot contains true AI-video motion beyond the Ken Burns push-in — the 10 fps check covers 4.3–7.7 s only; other shots judged from 1 fps frames + the diff curve.
- Exact sub-second boundaries of the four ~1 s deposit vignettes (55.0–59.4 s) — diff spikes at 55.5/56.6/57.6 conflate chip pops with cuts (±0.5 s).
- Shot 11 (32.8 s) — probable cut, not certain (framing change vs fast push-in).

## 12. Corrections to the profile breakdown (from this file)

The profile breakdown (`SAVEO-HOUSE-BREAKDOWN.md`) was written from watching the reel; this file corrects four of its Part 1 details:

- **Length is 87.0 s, not ~60 s** (ffprobe 86.97 s; 87 one-second frames). The narration alone runs 84.1 s.
- **The HUD is present in Part 1** (from 10.1 s: CASH $10,000,000 / BANKED $0 / SUSPICION 0%). The profile breakdown said "HUD/intro meter: none yet" — that is wrong for this file.
- **Part 1 ends at SUSPICION 35%**, not an unmetered state (ledger settles at $9,964,000 / $36,000 / 35% at 75–77 s). The profile's "52%" belongs to the end of Part 2.
- **The DAY 3 ledger and "Spent so far: $0" are in Part 1** (72.6–77.2 s), as is the "DAY 2" pill (38.3 s).

Possible cause: the reel was re-edited after the profile read (its caption was edited 4 Nov), or the profile read underestimated the length. Either way, the numbers above are from this file.

## 13. How this was made (method)

**MANUAL FALLBACK — rea-video did not complete.** Three decompose attempts, all with `--lang en --no-stems --workers 1`:

1. Run 1 (10:38–11:09 IST): detected 34 shots, packaging done, then died silently after `shot_001 … det=ai_video(60%)` — only `shot_001` files on disk, exit code masked by a pipe (tail exited 0).
2. Run 2 (11:10–11:32): died in shot forensics with 0 shots written.
3. Run 3 (11:32–12:13): ran 40 min, 0 shots, killed by the agent — shot forensics was progressing at ~1 shot per 30+ min.

Cause: 7–10 parallel rea-video workers on a 4-core / 7.7 GB machine (load average 19–70, free memory repeatedly under 500 MB). The ONNX voice-separation step was already disabled (`--no-stems`); the killer was the per-shot forensics phase, not stems.

Manual method instead: OpenCV frame-diff at 10 fps (threshold 25 → 33 cuts, matching rea-video's own "detected 34 shots"); ffmpeg `scdet`; visual inspection of all 87 one-second frames plus a 10 fps motion check of the 4.3–7.7 s counting sequence; Whisper-tiny transcript with word timings (`whisper-transcript.txt`); numpy/scipy audio forensics — levels, F0 autocorrelation, BPM autocorrelation of spectral flux, chroma key on the music-only tail, band-energy SFX hunt (`audio-analysis.py`, `audio-analysis.txt`); waveform + spectrogram (`audio.png`, `audio-spec.png`).

Files: `report.md` (this file), `report.html`, `breakdown.json`, `storyboard.jpg`, `shots/` (32 representative frames), `stems/original.wav`, `packaging/` (timeline.json, captions.txt, key-card crops), `manual-frames/` (87 one-second frames + 10 fps counting sheet), `whisper-transcript.txt`, `audio-analysis.txt`, `shot-detect.txt`, `decompose.log` (last failed run).
