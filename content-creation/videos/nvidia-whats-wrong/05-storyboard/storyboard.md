# Storyboard — What's wrong with Nvidia (bank #17)

- **Duration:** 62.30s (VO 62.30s, last word ends 62.08s) · 1869 frames · 7 shots
- **Hook H1:** "The world's most valuable chipmaker lost a fifth of its value in a month. The chips didn't break. Something else did."
- **Stage:** dark solid #0B0D10; S04 pure black (pattern interrupt). No animated background.
- **Captions:** Inter 800 word-synced, speedy_devv SelectionBox (bold white keyword, thin #2E6BFF corner-dotted box). No yellow flood.
- **Transitions:** cold open / slide / whip / black-cut / fade / punch / slide — never the same twice in a row.
- **Camera:** continuous push-in/drift every shot (scale 1.00→1.04–1.08, strictly monotonic — no flat plateaus).

## Per-shot build brief

```
GOAL:    Viewer feels three separate hits stacked on a healthy company — and
         leaves knowing the business didn't break; Nov 17 earnings decide.
OUTPUT:  Remotion 4.0.541 + GSAP, 1080x1920, 30fps
TIME:    62.30s x 30fps = 1869 frames. Loop: no.
LOOK:    #0B0D10 dark stage (S04 pure black); one accent #FFD400; Anton hero,
         Inter 800 captions, JetBrains Mono 700 tags. Bad numbers #FF4D4D.
MOTION:  ease-out-expo enters, ease-in-expo exits (exits 40-50% shorter);
         springs damping ratio 0.7-0.85; word-pops 0.35s back.out(2);
         count-ups 1.2s power2.out + 1.0->1.06->1.0 punch.
SHOTS:   7 contiguous sequences (below). Default cut: hard cut between
         sequences; ShotEnter per shot (cold open/slide/whip/black-cut/fade/
         punch/slide).
IDENTITY LOCK: Real H100 photo (a01) for the chip; real data-centre photo
         (a02) for the buildout beat. No drawn chip, no face, no logo.
ASSETS:  03-assets/manifest.json — a01-h100-gpu.png (CC-BY-3.0 Geekerwan),
         a02-datacenter.jpg (CC-BY-SA-3.0 BalticServers). Chart + bars are
         code-drawn diagrams from verified claims C1-C7.
BANNED:  04-design/banned.md (no Wrapper Economy name; no source text on
         frames; no "spy" as fact; no one named/shown for the probe beat;
         parody joke ONLY with the PARODY JOKE — NOT REAL label; no animated
         background; no yellow flood caption box).
QA:      stills at frames [0, 150, 300, 500, 700, 900, 1200, 1500, 1750],
         contact sheet, review, then full render. Stills rounds do NOT count
         as fix loops.
SYNC:    word timings from whisper (src/wordtimes.ts). Every display lands
         exactly on its word's start time, never before. One display per
         spoken phrase.
```

## Shots

### S01 — HOOK (0.00–6.78) · cold open
- **VO:** "The world's most valuable chipmaker lost a fifth of its value in a month. The chips didn't break. Something else did."
- **Visual:** KineticText "THE WORLD'S MOST VALUABLE CHIPMAKER" (words pop at 0.00/0.10/0.50/0.62/1.18) + falling line chart drawing left-to-right over the whole shot (NO numbers, NO name — hold the reveal) + KineticText "THE CHIPS DIDN'T BREAK. SOMETHING ELSE DID." (words at 4.18/4.28/4.52/4.86/5.48/5.72/6.04).
- **Camera:** push-in 1.00→1.06.
- **On screen:** hook line 1 (at 0.00, word 'The'); falling chart draws (0.00–6.78, no labels); hook line 2 (at 4.18, word 'The').

### S02 — THE CHART + REVEAL (6.78–13.92) · slide
- **VO:** "In one month, Nvidia fell from two hundred twenty-nine dollars to a hundred seventy-seven. Down twenty-two point six percent."
- **Visual:** KineticText "NVIDIA" reveal (at 0.84 shot-local, word 'Nvidia') + same falling chart, now static, with "$229" label popping at 1.62 (word '$229') and "$177" at 3.18 (word '$177') + BigNumber "−22.6%" count-up starting 4.26, LANDING 5.46 (word '.6'), label "IN ONE MONTH".
- **Camera:** push-in 1.00→1.05.
- **On screen:** NVIDIA reveal (at 7.62, word 'Nvidia'); $229 label (at 8.40, word '$229'); $177 label (at 9.96, word '$177'); −22.6% count-up LANDS (at 12.24, word '.6').

### S03 — HIT 1: THE AI SELL-OFF (13.92–21.52) · whip
- **VO:** "Hit one, November fifth. The whole AI trade sold off. Nvidia fell nine point three percent in a single day."
- **Visual:** MonoTag "NOV 5 · THE AI SELL-OFF" (at 0) + real H100 PhotoCard (shot start) + two horizontal bars NVDA −9.3% (red) vs SMH −11.2% (grey-blue) growing from 4.62 (word 'fell'); NVDA label pops 4.98 (word '9'), SMH label 5.98 (word 'percent') + WordChip "IN A SINGLE DAY" (at 6.40, word 'in').
- **Camera:** push-in 1.00→1.05 + drift.
- **On screen:** NOV 5 tag (at 13.92, word 'Hit'); H100 photo (at 13.92, shot start); NVDA −9.3% bar label (at 18.90, word '9'); SMH −11.2% bar label (at 19.90, word 'percent'); IN A SINGLE DAY chip (at 20.32, word 'in').

### S04 — HIT 2: THE MIDTERMS (21.52–27.73) · black-cut, BLACK STAGE (pattern interrupt)
- **VO:** "Hit two, the midterms. A Democrat sweep made investors fear a slowdown in the data centre buildout."
- **Visual:** pure black stage + MonoTag "HIT 2 · THE MIDTERMS" (at 0) + real data-centre PhotoCard (shot start) + PaperCard "A DEMOCRAT SWEEP" (at 2.00, word 'Democrat') + WordChip "INVESTORS FEAR A SLOWDOWN" (at 4.04, word 'slowdown').
- **Camera:** push-in 1.00→1.06.
- **On screen:** HIT 2 tag (at 21.52, word 'Hit'); data-centre photo (at 21.52, shot start); DEMOCRAT SWEEP card (at 23.52, word 'Democrat'); SLOWDOWN chip (at 25.56, word 'slowdown').

### S05 — HIT 3: THE PROBE (27.73–43.24) · fade
- **VO:** "Hit three, November ninth — and this one was Nvidia only. The board opened an independent probe into the alleged targeting of its CEO. Alleged, not proven. The board says no sign secrets were compromised. Huang stays CEO."
- **Visual:** MonoTag "HIT 3 · NOVEMBER 9" (at 0) + WordChip "NVIDIA ONLY" accent (at 2.73, word 'Nvidia') + PaperCard "BOARD OPENS AN INDEPENDENT PROBE" (at 4.41, word 'board') + WordChip "ALLEGED TARGETING" (at 6.53, word 'alleged') + RectStamp "ALLEGED — NOT PROVEN" (at 8.89, word 'Alleged,') + WordChip "NO SIGN SECRETS COMPROMISED" (at 11.31, word 'no') + WordChip "HUANG STAYS CEO" (at 13.81, word 'Huang').
- **Nobody is named or shown for the probe beat** — no face, no photo, no lookalike, Alice Huang never named.
- **Camera:** slow push-in 1.00→1.08 over the long shot.
- **On screen:** HIT 3 tag (at 27.73, word 'Hit'); NVIDIA ONLY chip (at 30.46, word 'Nvidia'); PROBE card (at 32.14, word 'board'); ALLEGED TARGETING chip (at 34.26, word 'alleged'); ALLEGED — NOT PROVEN stamp (at 36.62, word 'Alleged,'); NO SIGN SECRETS COMPROMISED chip (at 39.04, word 'no'); HUANG STAYS CEO chip (at 41.54, word 'Huang').

### S06 — THE JOKE (43.24–50.88) · punch
- **VO:** "Online, the joke writes itself. Twelve percent election, ten percent erection. It's a parody joke, not a real split."
- **Visual:** MonoTag "PARODY JOKE — NOT REAL" in red, visible the WHOLE shot (at 0) + Pop "12% ELECTION" (at 2.26, word '12') + Pop "10% ERECTION" (at 3.70, word '10') + WordChip "PARODY JOKE, NOT A REAL SPLIT" (at 5.40, word 'parody').
- **Camera:** push-in 1.00→1.05.
- **On screen:** PARODY JOKE — NOT REAL label (at 43.24, shot start); 12% ELECTION (at 45.50, word '12'); 10% ERECTION (at 46.94, word '10'); NOT A REAL SPLIT chip (at 48.64, word 'parody').

### S07 — THE TWIST (50.88–62.30) · slide
- **VO:** "But here's the twist. The business didn't break. Revenue ninety-six point two billion dollars, up a hundred and six percent. Earnings on November seventeenth decide what happens next."
- **Visual:** KineticText "BUT HERE'S THE TWIST." (words at 0/0.20/0.50/0.60) + BigNumber "$96.2B" count-up starting 3.04, LANDING 4.24 (word '.2'), label "Q2 REVENUE" (MonoTag "Q2 REVENUE" at 2.64, word 'Revenue') + WordChip "+106%" (at 6.08, word '106') + MonoTag "EARNINGS · NOV 17" (at 8.02, word 'Earnings') + KineticText "DECIDE WHAT HAPPENS NEXT." (words at 10.14/10.50/10.88/11.20).
- **Camera:** push-in 1.00→1.05.
- **On screen:** TWIST line (at 50.88, word 'But'); Q2 REVENUE tag (at 53.52, word 'Revenue'); $96.2B count-up LANDS (at 55.12, word '.2'); +106% chip (at 56.96, word '106'); EARNINGS NOV 17 tag (at 58.90, word 'Earnings'); DECIDE WHAT HAPPENS NEXT closer (at 61.02, word 'decide').
