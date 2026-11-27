# Video breakdown: reel-Ddl0eBbN4d5.mp4 — "BlackRock: the most evil company"

**Source:** Instagram reel https://www.instagram.com/reel/Ddl0eBbN4d5/ · 64.0 s · 1080×1920 · 60 fps · VP9 · 52 MB
**Method: MANUAL FALLBACK.** `rea-video decompose` (tools-only, `--no-stems --workers 1`) ran 11:33–12:27 IST, detected 35 shots, then was OOM-killed (exit 137) at the packaging stage — the machine was running ~8 sibling decomposes at once. No `breakdown.json` was produced. A retry was not attempted: free memory was ~350–900 MB and a second run would very likely have died the same way (and risked killing sibling runs). Instead this report was built by hand: 64 frames at 1 fps (viewed individually), a storyboard contact sheet, ffmpeg scene-change detection (partial, killed by the same load), Whisper-tiny transcription (the small model was also OOM-killed after 25 min; tiny succeeded), and rea-video's own numpy-only audio forensics (`rea_video.audio.analyze_audio`) run directly on the source file. Every timestamp below is ±1 s unless stated, because the frame sampling is 1 fps.

**One-line verdict:** A cinematic documentary exposé about BlackRock and Larry Fink — Hollywood dramatization footage + archival photos cut against paper-texture kinetic-type cards and 3D-rendered evidence visuals, driven by a female voice-over. Mixed production: live-action/film footage ~55–60% + code/template motion graphics & 3D ~40–45%. No detectable music bed; no evidence of AI video.

**SINGLE BIGGEST STRENGTH — TYPOGRAPHY.** The paper-card kinetic-type system is what makes this video instantly recognisable and is the thing to steal. One huge red-orange condensed word per card (measured from the frames: "TOP" is ~19% of frame height, "$10 TRILLION." ~8–11%), with the small connective words set in a delicate italic serif ("They *are* the", "*In assets*", "*he co-founded*"), revealed word-by-word in sync with the voice. The type doesn't sit under the picture — it IS the picture on the paper cards, and on the film footage it lands on the actor's face ("HE LOST ABOUT / $100 MILLION" scattered across the close-up at ~32–34 s, shot_11). No other video in this batch puts type this big, this red, and this precisely timed. Evidence: f006 "$10 TRILLION." (5–6 s), f013 "TOP" (12–13 s), f033 "$100 MILLION" (32–34 s), f058 "S&P 500 FUND *like*" mid-reveal (57–58 s).

![storyboard](storyboard.jpg)

## Content and structure (voice-over script, Whisper-tiny, timings from the transcript)

> [0.0–5.8] "This company is said to be the most evil company in all of the world. It manages over $10 trillion in assets,"
> [5.8–11.4] "and controls more shares in Nvidia than its CEO, Jensen Huang, and more of Microsoft than Bill Gates."
> [11.4–17.4] "They are the top shareholders in every major US company even though they have never made a physical product,"
> [17.4–23.4] "and it all started with a devastating humiliation. Back in the 1980s, Larry Fink was a Wall Street"
> [23.4–29.3] "prodigy packing home mortgages into bonds. His money machine seemed untouchable until interest rates dropped"
> [29.3–34.3] "and millions of homeowners paid off their loans early. He lost about $100 million and that"
> [34.3–39.8] "lost convinced him that Wall Street was bad at predicting risks. So in 1988, he co-founded BlackRock"
> [39.8–44.3] "and built Aladdin [Whisper-tiny heard 'Bill to Ladden'], a system that shows how a war or a rate hike would hit your portfolio,"
> [44.3–49.8] "and it was so good at prediction that when the 2008 crisis hit, the US government called BlackRock"
> [49.8–55.4] "in to figure out which mortgage assets were toxic, and once Washington trusted them, every door opened."
> [55.4–60.9] "So now every time you buy an S&P 500 fund like theirs, your money flows straight into America's"
> [60.9–63.8] "biggest companies, and BlackRock ends up holding the shares."

| Act | Time | What happens | Visual mode |
|---|---|---|---|
| 1. Hook — the villain | 0–6 s | "Most evil company… $10 trillion in assets" | Composite poster (Fink over skyscraper, then red "MOST EVIL COMPANY" with glowing red eyes + globe) → 3D cash pallets |
| 2. The proof — scale | 6–17 s | More Nvidia than Jensen Huang, more Microsoft than Bill Gates, top shareholder in every major US company, never made a physical product | Paper cards: donut-arc charts around real logos (NVIDIA, Microsoft), HQ photos (Google, SpaceX), one giant word "TOP" |
| 3. Origin — the humiliation | 17–34 s | 1980s, Fink the Wall Street prodigy, mortgages into bonds, rates drop, millions refinance, loses ~$100M | Film footage: 1980s street, trading floor, binders, rates board, extreme close-up with "$100 MILLION" on his face |
| 4. The turn — the system | 34–48 s | Loss → "Wall Street was bad at predicting risks" → 1988 co-founds BlackRock, builds Aladdin, 2008 crisis | B&W photo + red block, red 3D "ALLADIN" cube, newspaper collage "2008 CRISIS HIT" |
| 5. The payoff — power | 48–64 s | Government calls BlackRock in, every door opens, YOUR S&P 500 money flows to the biggest companies, BlackRock ends up holding the shares | Obama/Fink phone footage, Capitol photo, building photos (Microsoft/Meta/Tesla), final cigar portrait "HOLDING THE SHARES." |

Story arc in one line: **villain hook → impossible scale → humiliating origin → the system that fixed it → the system now owns you.** The last beat turns the camera on the viewer ("every time YOU buy an S&P 500 fund") — that is the line the whole video is built to land.

## Shot list (manual, from 1 fps frames + partial scdet; ±1 s)

| # | Time | Picture | Label | Evidence |
|---|---|---|---|---|
| 1 | 0.0–1.5 | Fink portrait composited over skyscraper, "This company / BlackRock" banner | Composite still + type | shot_01 |
| 2 | 1.5–3.4 | Red field, "MOST EVIL COMPANY", Fink with glowing red eyes, hands over globe + towers | Composite still + type | shot_02; scdet cuts 1.48, 1.57 (flash frame) |
| 3 | 3.4–5.0 | Single 3D cash stack on paper | 3D render | storyboard f004 |
| 4 | 5.0–6.5 | "$10 TRILLION. / In assets" over 3D cash pallets + loose bundles | 3D render + type | shot_04 |
| 5 | 6.5–10.5 | NVIDIA logo, red donut arc draws around it, legend "■ BLACKROCK SHARES" | Code/template motion graphic | shot_05 |
| 6 | 10.5–12.5 | Microsoft logo, two arcs (red BlackRock vs brown Bill Gates), Gates photo legend | Code/template motion graphic | shot_06 |
| 7 | 12.5–14.5 | "They are the TOP share holders" — giant red TOP | Kinetic type card | shot_07 |
| 8 | 14.5–16.5 | Google + SpaceX HQ photos, "In every major US company" | Photo cards | shot_08 (SpaceX) |
| 9 | 16.5–20.3 | "Even though they have never made a physical product. And it all started with … a devastating humiliation." | Kinetic type card | storyboard f016–f019; no hard cut 3.4–20.3 s (scdet) |
| 10 | 20.3–22.0 | 1980s street, period cars, "back in the 1980s" pill caption | Film footage | shot_08 (f021) |
| 11 | 22.0–26.0 | Trading floor, Fink-lookalike, binders "MORTGAGES / MORTGAGE-BACKED SECURITIES", "mortgages / into bonds." | Film footage + pill captions | shot_09 |
| 12 | 26.0–28.0 | Fink arms crossed, "machine / untouchable" | Film footage + pill captions | storyboard f027–f028 |
| 13 | 28.0–32.0 | "U.S. INTEREST RATES" board, red falling line, head-in-hands, WSJ "Interest Rates Fall" | Film footage + pill captions | shot_10 |
| 14 | 32.0–34.5 | Extreme close-up, "HE LOST ABOUT $100 MILLION" on the face | Film footage + kinetic type | shot_11 |
| 15 | 34.5–39.8 | Fink thinking at desk, "and that loss / that Wall / at predicting", no caption on some beats | Film footage + pill captions | storyboard f035–f039 |
| 16 | 39.8–41.5 | "So in 1988" — small gold serif + red year | Title card | storyboard f039 |
| 17 | 41.5–43.5 | B&W young-Fink photo, red translucent square over his face, "he co-founded BLACKROCK" | Treated archival photo + type | shot_12 |
| 18 | 43.5–46.0 | Red 3D cube "ALLADIN PLATFORM", "A SYSTEM THAT SHOWS HOW A WAR OR A RATE HIKE WOULD HIT your portfolio" | 3D render + type | shot_13 |
| 19 | 46.0–48.0 | "AND IT / at prediction" + newspaper collage "2008 CRISIS HIT" | Type card → photo collage | storyboard f046–f048 |
| 20 | 48.0–51.0 | Obama on the phone, binders "ECONOMY / Bailout Plan / Jobs", "US government / Blackrock in" | Archival/dramatized still + pill | shot_14 |
| 21 | 51.0–53.5 | Fink on the phone in BlackRock office, "to figure out / assets / And once" | Film footage + pill captions | storyboard f051–f053 |
| 22 | 53.5–55.5 | Capitol photo, "ONCE WASHINGTON TRUSTED THEM, / EVERY DOOR opened." | Photo + type | shot_15 |
| 23 | 55.5–58.0 | "SO NOW / YOU BUY AN / S&P 500 FUND like theirs" word-by-word | Kinetic type card | storyboard f056–f058 |
| 24 | 58.0–62.5 | "YOUR MONEY FLOWS STRAIGHT INTO AMERICA'S BIGGEST COMPANIES," + Microsoft / Meta / Tesla HQ photos | Type + photo cards | shot_16 (Meta), shot_17 (Tesla) |
| 25 | 62.5–64.0 | Fink smoking a cigar, "BLACKROCK ENDS UP / HOLDING THE SHARES." | Composite portrait + type | shot_17 |

**Cut pacing (real, not tool-inflated):** rea-video's pre-crash log said 35 shots, but that counts flash frames and graphic transitions — ffmpeg scene detection (threshold 0.35, partial to 38.8 s) found hard cuts only at ~1.5, 3.4, 20.3, 21.1, 22.0, 25.9, 27.9, 32.1, 33.9, 37.5, 38.8 s. The honest count is ~20–24 hard cuts in 64 s ≈ **19–22 cuts/min, average shot ~2.7–3.2 s** — but the pace is deliberately two-speed: the paper-card section (3.4–20.3 s) has **zero hard cuts** for ~17 s and gets its pace from word-by-word type reveals, while the film sections cut every ~2 s. Do not rebuild this as a uniform 2-second cut rhythm; the long uncut type passages are the point.

## Typography (measured from 540×960 frames; % of 1920 frame height)

Two typefaces do all the work, plus the pill captions:

1. **Hero word — heavy condensed sans, red-orange (#E8442A-ish), all caps.** One word per card, centred. "TOP" ≈ 17–19% of frame height (the biggest single word in the video); "$10 TRILLION." ≈ 8–11%; "HOLDING THE SHARES." ≈ 9%; "BLACKROCK" (on the B&W photo) ≈ 5–6%. Entrance: hard pop / scale-in, word by word, on the voice beat. It never animates smoothly — it lands.
2. **Connective words — small italic serif, brown-grey or red, sentence case.** "They *are* the", "*In assets*", "*he co-founded*", "*at prediction*", "*like*". ~2–3% of frame height, placed above/below/around the hero word. This contrast (tiny elegant serif vs giant brutal condensed) is the whole title-card grammar: the serif whispers, the condensed shouts.
3. **Pill captions (film sections only) — white bold sans, ~2.5% of frame height, 1–3 words per pill** ("into bonds.", "back in", "mortgages", "and millions", "Blackrock in"), centred lower-third on a dark semi-transparent rounded pill. Maximum ~3 words; the pill follows the voice phrase by phrase. Never more than one pill on screen.
4. **Small caps labels — condensed caps, brown/red, ~3–3.5%** ("MORE OF MICROSOFT THAN BILL", "S&P 500 FUND", "ONCE WASHINGTON TRUSTED THEM,", legend "■ BLACKROCK SHARES").
5. **Hook banner — "BlackRock" in huge white italic bold on a black parallelogram** (0–3 s), and "MOST EVIL COMPANY" in white condensed caps on red (~10% of frame height).

Colour: paper cards are warm off-white/grey with a visible paper grain; text is red-orange hero + brown-grey body; film footage is warm/golden with a 1980s grade; the B&W photo gets one translucent red square; the final frame is a dark moody office with the same red punchline. No other colours are allowed to compete — the company logos (NVIDIA green, Microsoft four-colour, Meta blue, Tesla red) are the only other colour in the video, and they appear only as evidence.

## B-roll / evidence visuals

- **Real logos and photos, not generated:** NVIDIA, Microsoft, Google, SpaceX, Meta, Tesla HQ/building photos and logos; B&W young-Larry-Fink portrait; Capitol photo; WSJ newspaper ("Interest Rates Fall"); binders labelled "MORTGAGES" / "MORTGAGE-BACKED SECURITIES" / "STRUCTURED FINANCE" in-frame on the desk. For a remake, source the real logos/photos — do not generate lookalikes.
- **3D-rendered evidence:** the cash pallets (two shrink-wrapped pallet stacks + ~40 loose bundles, isometric, soft shadows, paper background) and the red "ALLADIN PLATFORM" cube (textured red, soft drop shadow). Geometry is stable across frames, no flicker or deformation at 1 fps — consistent with a Blender/C4D render or a high-quality 3D stock render, composited in After Effects. Rebuild in Blender or as a clean 3D still; do not AI-video it.
- **Film footage:** 1980s street (period cars, grain), trading floor, rates board, phone scenes. Hollywood dramatization in the style of *The Big Short* (2015) — **exact film title to confirm**; the clips were not identified frame-by-frame here. The actor is a Fink lookalike, not Fink himself, in the trading-floor scenes.
- **Composites:** Fink over skyscraper (0 s), red-eyes Fink over globe (2 s), final cigar portrait (63 s). Photoshop/AE composites; AI involvement in these stills is undecidable from pixels alone (recompression wipes the evidence) — treat as composited stills, not AI video.
- **Uncertain image — to confirm:** the Obama phone still (~49 s) looks staged (labelled binders, handwritten "2008" whiteboard) — archival photo, dramatized still, or AI image could not be settled from one frame. Do not reuse it without checking its source.

## Sound

- **Voice:** female narrator throughout, 78.9% of the 64 s (rea-video audio forensics: f0 median 214 Hz, female-leaning). Continuous narration, no pauses longer than ~1.5 s; the voice carries the video — there is no talking head and no on-screen presenter.
- **Music: none detected.** The audio forensics found no continuous harmonic bed (music ratio 0.031, no tempo, no key). Either the video is voice-only by design, or a very low ambient drone sits under the voice below the detector's threshold — **to confirm by ear**. Do not assume a BPM: there is no BPM to copy. If a bed is added in a remake, keep it near-inaudible; the reference's tension comes from the voice + type, not from music.
- **Loudness:** RMS −16.6 dBFS, peak −5.1 dBFS, silence ratio 0.001 (essentially no true silence).
- **SFX:** 6 salient transients detected, all low confidence (voice-gap method): dings at ~2.8 s ("MOST EVIL" reveal), ~23.4 s, ~25.4 s (film-section entry), ~49.7 s (Obama section); a pop at ~24.0 s; a whoosh at ~25.3 s. That is ~5.6/min — sparse. The edit does **not** lean on SFX; the "hits" are the type pops landing on voice beats. In a remake, put at most one soft tick/pop per hero-word landing and nothing else.
- **Sync rule visible in the footage:** every hero word and every pill caption lands exactly on the spoken word — never before it. The "$100 MILLION" words arrive one at a time with the voice (f033 catches "$100" mid-phrase).

## Colour grade

- Paper cards: warm off-white/grey (#E9E7E2-ish) with paper grain, vignette darkening at the edges; red-orange hero (#E8442A-ish), brown-grey serif (#6B6257-ish).
- Film sections: warm golden 1980s grade, soft contrast, visible grain; trading floor cooler (teal-blue screens against warm skin/desks).
- B&W photo + single red block; final frame dark, tungsten-warm, cigar smoke, whisky glasses — "villain in his office" lighting.
- Overall: desaturated except red. Red is reserved for exactly three things: hero words, the BlackRock-legend square, and the donut-arc for BlackRock's share.

## Verdict (production method)

| Base picture | Share (duration-weighted, manual estimate) |
|---|---|
| Live action / film footage (dramatized + archival) | ~55–60% |
| Code / template motion graphics (paper cards, kinetic type, donut charts, photo cards) | ~30–35% |
| 3D render (cash pallets, ALLADIN cube) | ~8–10% |
| Composite stills (Fink posters, final portrait) | ~5% |
| AI video | no evidence (0% claimed) |

Confidence: medium-high that this is a conventional edit (Premiere/After Effects + Blender/C4D + licensed film clips and photos), not AI video — geometry is stable, the 3D is clean, the film footage has real grain and period detail. Low confidence on: the exact film source of the trading-floor clips, the Obama still's provenance, and whether a faint music bed exists under the voice.

## Remake plan (for our person/company videos)

1. One paper-texture stage (warm off-white, grain, edge vignette) for all graphic cards — a single HTML/CSS template, not a new design per card.
2. Two type styles only: giant red condensed hero word (8–19% of frame height) + tiny italic serif connective words (2–3%). One hero word per card.
3. Evidence in three forms, in this order of preference: real logo/photo → 3D render (cash, product, building) → labelled prop in-frame (binder, newspaper, whiteboard).
4. Film B-roll only as dramatization, with 1–3-word pill captions lower-third; never let B-roll run silent — the voice narrates over all of it.
5. Voice-led, no music bed (or near-inaudible drone); at most one soft pop per hero word.
6. Structure: villain/scale hook (0–6 s) → proof in numbers (6–17 s) → humiliating origin (17–34 s) → the system (34–48 s) → "and now it owns you" payoff aimed at the viewer (48–64 s).

## Person/company special style

This video is the model for our person/company special videos (founder stories, company teardowns). The style, in buildable detail:

- **Typography system.** Two voices, never mixed on the same line: (a) hero word — heavy condensed sans (Oswald/Bebas-style), red-orange #E8442A, all caps, 8–19% of frame height, one word per card, hard pop-in on the voice beat; (b) connective words — small italic serif (Playfair/Georgia italic), brown-grey #6B6257 or red, 2–3% of frame height, sentence case, placed above/below the hero word ("They *are* the", "*In assets*", "*he co-founded*"). Film sections switch to a third style only: white bold sans pill captions, ~2.5% of frame height, max 3 words, dark semi-transparent rounded pill, centred lower-third. The serif whispers, the condensed shouts — that contrast IS the voice of the style. Never use a fourth typeface.
- **3D-rendered evidence visuals.** Scale is shown as a physical pile, not a number on a chart: cash as two shrink-wrapped pallet stacks plus ~40 loose bundles, isometric, soft shadows, on the same paper background as the type cards (f005–f006). The company's "system" is shown as a single red 3D object — a textured cube labelled "ALLADIN PLATFORM" with a soft drop shadow (f042). Rules: one object per shot; the object sits centre-frame with generous paper margin; the label is ON the object in white condensed caps; a one-line small-caps caption explains it above ("A SYSTEM THAT SHOWS HOW A WAR OR A RATE HIKE WOULD HIT your portfolio"). Rebuild in Blender (or as a clean 3D still) — never AI-video, never a flat icon.
- **Title-card grammar.** Every paper card follows one of three layouts: (1) **Hero word** — tiny serif line above + giant red word + tiny serif line below ("They are the / TOP / share holders"); (2) **Evidence photo** — small brown caps headline above + real photo below, centred, photo ~25–35% of frame height ("YOUR MONEY FLOWS STRAIGHT INTO / AMERICA'S BIGGEST COMPANIES," + Meta/Tesla HQ photo); (3) **Donut proof** — real logo centre-frame, a red arc draws around it to the company's share, legend bottom-left ("■ BLACKROCK SHARES" + rival's photo/name, e.g. Bill Gates). Cards are near-empty: one idea, one visual, acres of paper. Words reveal one at a time with the voice; a card can sit uncut for 10+ seconds while the type does the work.
- **B-roll / caption treatment.** B-roll is Hollywood dramatization + archival photos, never stock-video filler: 1980s street for era, trading floor for the origin story, phone calls for power. Evidence is labelled *inside* the frame — binders reading "MORTGAGES" / "MORTGAGE-BACKED SECURITIES", a WSJ front page "Interest Rates Fall", a whiteboard listing "2008 — Financial Crisis — Lehman Brothers". Captions on B-roll are pill-only (see typography), 1–3 words, and on the most emotional beat the type leaves the pill and lands on the actor's face ("HE LOST ABOUT $100 MILLION"). Cut B-roll every ~2 s; let paper cards breathe uncut.
- **Story spine (steal the structure, not the facts).** Hook the villain in 6 s ("most evil company… $10 trillion") → prove impossible scale with two donut comparisons + one giant word → rewind to a humiliating origin (the loss that created the system) → name the system as a red object → show the system being called by power (government/phone calls) → end on the viewer ("every time YOU buy… BlackRock ends up holding the shares"). Final frame: the founder alone, in his office, red punchline, no CTA, no follow prompt — the last line is the video.
- **What NOT to copy.** The on-screen spelling "ALLADIN" (the real product is "Aladdin") — verify every proper noun before it goes on a card. The red glowing eyes and cigar-smoke villain framing are specific to this video's "evil company" thesis — use them only when the story earns that tone.

## Open questions (to confirm)

1. Exact film source of the trading-floor / 1980s clips (leaning *The Big Short*-era mortgage-crisis cinema; not verified frame-by-frame).
2. Provenance of the Obama phone still (~49 s): archival photo vs dramatized still vs AI image.
3. Whether a very low ambient drone/music bed sits under the voice (detector says no bed; needs a human listen).
4. Whether the "MOST EVIL COMPANY" poster and final cigar portrait are Photoshop composites or AI-assisted stills (undecidable from pixels after Instagram recompression).
5. Word-level sync timings (Whisper-small was OOM-killed; the tiny-model transcript above has segment timings only — no per-word timestamps).

## Files in this folder

- `report.md` / `report.html` — this breakdown.
- `breakdown.json` — machine-readable version of the shot list, typography, audio and verdict (manual).
- `storyboard.jpg` — 8×8 contact sheet, 1 fps.
- `shots/` — 17 key frames (shot_01–shot_17) in time order.
- `manual-frames/` — all 64 frames at 1 fps (540×960) + `audio.wav` (16 kHz mono, for transcription).
- `stems/original.wav` — full-quality stereo audio extracted from the source (48 kHz).
- `packaging/sticker_01.jpg` — the one packaging artefact rea-video produced before it was killed; `packaging/timeline.json` — manual shot timeline.
- `decompose.log` — rea-video log (35 shots detected, then OOM-killed, exit 137).
- `scdet.log` — partial ffmpeg scene-change log (killed at 38.8 s by the same load).
- `whisper-transcript.txt` / `whisper.log` / `whisper-stderr.txt` — Whisper-tiny transcript (small model OOM-killed first).
- `audio-analysis.json` / `audio-analysis.err` — rea-video numpy-only audio forensics run directly on the source.
