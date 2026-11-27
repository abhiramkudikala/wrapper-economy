# Video breakdown: reel-DfhOfFkMDPM.mp4

**Verdict**: Mixed production: code / template render 94% + screen recording / screenshot 4% + 3D render 2%; overlays: text labels, subtitles, title (composited in code / an editor); real material used: screen recording (37.7s); audio: voice + 158 sound effects; packaging: 574 subtitle lines, text labels ×6, 151 sound effects land on text / sticker pops

- 125.933s · 1080×1920 · 30.0fps · 9:16; 12 shots, 10.49s average; transitions: cut×9, dissolve×2
- Confidence (duration-weighted) 74%; decided by: deterministic forensics + agent image review; spideyyy-agent reviewed 12/12 shots by eye; merged into the verdict
- Remake: 1 3D render shot → 1 generation unit, 1 Seedance 2.5 call; code render / screen capture 11 shots → 1 code project (see “Remake plan”)
- ⚠️ 3 open questions, see “Open questions” first: Shot #2 (2.2–8.0s): code / template render at only 56% confidence, runner-up scr…

## SINGLE biggest strength: THE PIPELINE IS THE VIDEO — one push's journey through a nav that fills as it goes

This is not an explainer about GitHub in the abstract. It is one concrete push — Ines Okafor fixing double-booked seats on the 7:40 ferry — followed through five named nodes (FRONT DOOR → STORAGE → APP → ACTIONS → AGENTS), and the **persistent 5-node nav fills green left to right as the push advances** (hollow at the start, 3 filled mid-video, all 5 by the failure beat). A 126-second video never loses the viewer because the viewer always knows exactly where they are. That is the device to steal: **for any video over ~90s, the structure must be visible on screen the whole time.**

- **The hook is a 3D object + a design invitation:** "Let's design GitHub." over a 3D stack of discs topped by the octocat (the only 3D shot, 2.2s). Then the scale proof lands as giant numbers, one per beat: 1,000,000,000 repositories, 225,000,000 developers (with a 225k-avatar grid and one circled face), 124,000,000 Actions jobs a day. Each number is the whole scene; the host reacts to it.
- **One example, carried the whole way:** the same booking-api push reappears in every node — load balancers, login, Spokes storage (5 copies), webhooks, Actions workflows, runners. No new example per beat; the viewer learns the system by watching one thing travel through it. That is why the video can be 126s and still feel like one thought.
- **The failure beat earns the length:** at 94–121s the tone flips — "But — and pushes hit 17.9 … sit in …" — Spokes copies in GitHub data center vs Microsoft Azure, 25 ms round trip, and the host wipes sweat. The payoff is a limit, not a superlative: even this machine has a queue. Then the CTA is a real Instagram profile screenshot in a phone frame ("Follow and share it — whose Actions are stuck in the queue").
- **Host pose set (~14 poses, one per beat):** thumbs-up, pointing up, arms crossed, hand-up stop, waving, hand on chest, hand on chin (thinking), both thumbs up, both hands up (shock), peace sign, wiping sweat, holding a gold padlock (branch protection), holding a gold hourglass (the queue). The pose IS the reaction shot — the video has no B-roll, so the host's body does the emotional work. The 4 "stickers" the tool detected are just host-pose crops, not overlays.
- **Caption grammar (confirmed on frames):** selection-box keyword — light-blue box with corner dots on white, dark-blue box on black — bold keyword, 1–4 words per phrase, word-synced. Exactly the grammar our skills now prescribe.
- **Pacing:** 12 shots, 10.49s average, 5.2 cuts/min (cut×9, dissolve×2). Motion lives INSIDE the diagrams — counters rolling, nav nodes filling, cards swapping — never between cuts. Stage flips white↔black (shots 4, 5, 7, 8, 11, 12) are the pattern interrupts.
- **Sound:** 158 SFX, 151 landing on text/sticker pops (a pop/ding on nearly every entrance); no sustained music bed; voice 77% of duration. Loudness −16.8 dBFS.

**What to steal (style only, never the topic/script):** persistent progress nav for long videos; one concrete example carried through the whole video; stage-flip as pattern interrupt; host pose per beat as the reaction shot; giant numbers held readable with the host reacting.

**Honest gaps / disagreements:**
- Shot 3 (terminal + PR cards): my eye says code-rendered recreations (flat type, no OS chrome), the fusion kept the tool's screen_capture 0.49 — disagreement recorded, not resolved.
- "Real material: screen recording 37.7s" is the tool's count; by eye only the shot-12 Instagram screenshot is genuinely real material. The rest are recreated UI.
- Voice source unconfirmed (TTS 43% / human 43% split in forensics). No VLM was configured; confidence 74% after 12/12 eye review (was 49% before review).

<!--mix-->

| Base picture | Duration | Share |
|---|---|---|
| code / template render | 118.73s | 94% |
| screen recording / screenshot | 5.0s | 4% |
| 3D render | 2.2s | 2% |

![storyboard](storyboard.jpg)

## Content and structure

- No whole-video summary (needs the VLM or an agent watching the full video); subtitle text is under “Packaging layer”

## Cast, scenes and props

For the remake, give every character one reference image (`@image`) used across all generation units and copy the look below into the first-frame prompts, so the character stays the same from shot to shot.

| Id | Name | Kind | Look | Role | Voice | Shots |
|---|---|---|---|---|---|---|
| A | Host | other | Young man, brown hair, green mirrored visor sunglasses, red t-shirt; ~14 poses across the video: thumbs-up, pointing up, arms crossed, hand-up stop, waving, hand on chest, hand on chin (thinking), both thumbs up, both hands up (shock), peace sign, wiping sweat, holding gold padlock, holding gold hou | Presenter/reactor — stands bottom-frame in nearly every shot, reacts to each num | Male voice-over, calm teacher pace (TTS-leaning per audio forensics, to confirm) | — |

**Scenes**

| Scene | Where | When | Set / light | Shots |
|---|---|---|---|---|
| S1 | White solid stage | shots 2,3,5,6,8,9,10,12 | — | — |
| S2 | Black solid stage | shots 1,4,7,11 | — | — |

## Sound

![audio](audio.png)

- loudness -16.8 dBFS, peak -0.0 dBFS; each clip carries its own sound (background jumps 62.4dB at cuts vs 13.4dB within shots)
- Sources: Video type: voice-over / talking head + music → voice: TTS voice-over (leaning, to confirm); SFX: added in post from an SFX library / editor (leaning, to confirm)

**Voice**

- 77% of the duration; pitch about 98.9Hz (male-leaning); sung
- Source: to confirm (tts 43%, human_recording 43%, ai_video_native 14%)
- Remake: capsule-cinema DoubaoTTSTool / UniversalTTSTool (or a MiniMax cloned voice); use duration-controlled TTS when it must fit the original time window

**Music**

- No sustained music bed detected

**Sound effects** (158)

<details><summary>all 60 sound effects</summary>

| Time | Type | Description | On screen | Basis |
|---|---|---|---|---|
| 0.33s | whoosh | text label "GitHub" appears | text label "GitHub" appears | deterministic_anchored |
| 2.50s | pop | text label "repositories" appears | subtitle "torvalds linux" appears | deterministic_anchored |
| 3.17s | whoosh | text label "225" appears | text label "225" appears | deterministic_anchored |
| 3.62s | ding | text label "for" appears | subtitle "Mar" appears | deterministic_anchored |
| 4.48s | pop | text label "for225 developer" appears | text label "for225 developer" appears | deterministic_anchored |
| 6.79s | pop | text label "Actions jobs a" appears | text label "Actions jobs a" appears | deterministic_anchored |
| 7.27s | hit | text label "lint" appears | subtitle "O" appears | deterministic_anchored |
| 8.27s | whoosh | text label "TerminalShellEdi" appears | text label "TerminalShellEdi" appears | deterministic_anchored |
| 8.82s | pop | text label "Edit" appears | subtitle "FRONT DOOR" appears | deterministic_anchored |
| 9.18s | whoosh | text label "sooking-apisgit " appears | text label "sooking-apisgit " appears | deterministic_anchored |
| 9.89s | pop | text label "Admin" appears | subtitle "kestrelferry boo" appears | deterministic_anchored |
| 10.09s | whoosh | text label "Write" appears | text label "Write" appears | deterministic_anchored |
| 10.63s | ding | text label "stores" appears | text label "WritePreview" appears | deterministic_anchored |
| 11.23s | ding | text label "toit" appears | text label "toit" appears | deterministic_anchored |
| 11.51s | whoosh | — | text label "APP" appears | signal candidate (low confidence) |
| 11.62s | whoosh | — | text label "APP" appears | signal candidate (low confidence) |
| 12.05s | ding | — | subtitle "tests" appears | signal candidate (low confidence) |
| 12.21s | whoosh | — | text label "src booking chec" appears | signal candidate (low confidence) |
| 13.22s | pop | text label "ines-okafor" appears | subtitle "O" appears | deterministic_anchored |
| 14.23s | pop | — | text label "Your push" appears | signal candidate (low confidence) |
| 14.38s | pop | — | text label "Your push" appears | signal candidate (low confidence) |
| 15.28s | ding | — | text label "DOOR" appears | signal candidate (low confidence) |
| 15.79s | whoosh | text label "so before" appears | text label "so before" appears | deterministic_anchored |
| 15.95s | ding | — | — | signal candidate (low confidence) |
| 16.93s | ding | — | text label "GitHubhastoknow" appears | signal candidate (low confidence) |
| 18.24s | ding | text label "It hits the" appears | text label "It hits the" appears | deterministic_anchored |
| 18.68s | ding | text label "It hits theload " appears | text label "It hits theload " appears | deterministic_anchored |
| 19.85s | pop | text label "HAProxy HAProxy " appears | subtitle "O" appears | deterministic_anchored |
| 21.92s | hit | text label "proxy." appears | text label "proxy." appears | deterministic_anchored |
| 22.73s | pop | text label "babeld asksIgita" appears | text label "babeld asksIgita" appears | deterministic_anchored |
| 23.07s | whoosh | text label "a3f9c1e" appears | text label "a3f9c1e" appears | deterministic_anchored |
| 23.72s | ding | text label "a3f9c1e gitpull " appears | subtitle "O" appears | deterministic_anchored |
| 24.57s | whoosh | text label "kestrelferry boo" appears | text label "kestrelferry boo" appears | deterministic_anchored |
| 25.43s | whoosh | text label "write" appears | text label "write" appears | deterministic_anchored |
| 25.80s | pop | text label "write" appears | text label "write" appears | deterministic_anchored |
| 26.32s | pop | text label "access" appears | text label "access" appears | deterministic_anchored |
| 26.81s | pop | text label "HAotrelfer" appears | subtitle "and right before" appears | deterministic_anchored |
| 27.00s | ding | text label "your branch move" appears | text label "your branch move" appears | deterministic_anchored |
| 28.20s | pop | text label "Requiresignedcom" appears | text label "Requiresignedcom" appears | deterministic_anchored |
| 29.48s | ding | text label "repository'srule" appears | text label "repository'srule" appears | deterministic_anchored |
| 29.91s | pop | text label "git push" appears | text label "git push" appears | deterministic_anchored |
| 32.22s | ding | — | — | signal candidate (low confidence) |
| 32.46s | ding | — | — | signal candidate (low confidence) |
| 33.73s | ding | text label "so your code" appears | text label "so your code" appears | deterministic_anchored |
| 34.12s | ding | text label "live on just" appears | text label "live on just" appears | deterministic_anchored |
| 34.63s | pop | text label "ix-seat-hold a3f" appears | subtitle "HDD" appears | deterministic_anchored |
| 35.74s | pop | text label "AGENTS" appears | subtitle "O" appears | deterministic_anchored |
| 36.00s | pop | text label "GitHub's" appears | text label "GitHub's" appears | deterministic_anchored |
| 37.64s | ding | text label "of your reposito" appears | text label "of your reposito" appears | deterministic_anchored |
| 38.79s | ding | text label "five" appears | text label "five" appears | deterministic_anchored |
| 39.27s | pop | text label "machines." appears | text label "machines." appears | deterministic_anchored |
| 39.91s | pop | text label "O" appears | text label "O" appears | deterministic_anchored |
| 40.34s | pop | text label "Your push goes t" appears | text label "Your push goes t" appears | deterministic_anchored |
| 41.56s | ding | text label "and your branch" appears | subtitle "3of5" appears | deterministic_anchored |
| 41.83s | pop | text label "only" appears | text label "only" appears | deterministic_anchored |
| 42.05s | pop | text label "fix-seat-hold 9c" appears | subtitle "a3f9c1e" appears | deterministic_anchored |
| 44.23s | whoosh | text label "the" appears | subtitle "github.com kestr" appears | deterministic_anchored |
| 45.67s | whoosh | text label "booking-api,zsh " appears | subtitle "O" appears | deterministic_anchored |
| 46.49s | whoosh | text label "booking-api,zsh " appears | text label "booking-api,zsh " appears | deterministic_anchored |
| 47.11s | pop | text label "While they vote," appears | text label "While they vote," appears | deterministic_anchored |

</details>

- Source: added in post from an SFX library / editor (library_editor 57%, ai_native 29%, live_sync 14%)
- Remake: Place by timestamp: capsule-cinema SoundEffectsTool / an SFX library, or synthesise procedurally like the plush recipe (pitched to the music key)

- Separated stems: `stems/original.wav` (original), `stems/vocals.wav` (dry voice; transient sound effects land here too), `stems/music.wav` (music + ambience)
<!--stems-->

## Camera, lighting and editing

- Visual style: Code-rendered flat-vector explainer on clean solid stages (white/black flip per beat); one persistent 2D cartoon host bottom-frame; persistent 5-node pipeline nav; kinetic type with selection-box keyw
- Framing: shot size medium close-up 100%; subject is the in-focus region (no face; shot size is an estimate)
- Camera: fixed camera (tripod / mount / on the desk) 100%
- Lighting: night / low-light ambient, no dedicated fill. Key light frontal (from the camera side; both sides of the subject about equally bright), from above (ceiling light / street lamp / high source); lighting ratio about 1.1:1 (0.1 stops); soft light (almost no lit / shadow edge); colour temperature cool (daylight / cool-white LED); background clearly blurred (shallow depth of field / portrait mode)
- (not live footage: the above describes the light in the picture, for generation prompts, not a shooting plan)
- Grade: dark and desaturated (cinematic); low saturation, normal contrast, normal blacks, overall cool
- Editing: 5.2 cuts per minute, 10.49s average shot; no live-action shots

<details><summary>Per-item measurements and image readings (9)</summary>

| Aspect | Item | Verdict | Sources |
|---|---|---|---|
| Framing | shot size | medium close-up | measured |
| Camera | camera support | fixed camera (tripod / mount / on the desk) | measured |
| Camera | set-ups / locations | No camera — fully code-rendered stage; framing is a fixed 9:16 composition with nav top, diagram middle, host bottom. | agent review |
| Camera | likely gear | None — built in code (getkeyframes.com per creator bio/captions). | agent review |
| Lighting | soft / hard | soft light (almost no lit / shadow edge) | measured |
| Lighting | colour temperature | cool (daylight / cool-white LED) | measured |
| Lighting | overall lighting | No lighting — flat vector; the 3D hero device in shot 1 has soft studio shading baked into the render. | agent review |
| Grade | colour grade | dark and desaturated (cinematic) | measured |
| Grade | overall grade | Natural/flat: white stage #F5F5F2, black stage near-#0B0D10, green #2E9E6B nav fill, blue selection boxes, red host shirt; no grade or film look — pure flat vector. | agent review |

</details>

- Note: lighting ratio, soft / hard, colour temperature and shot size are measured on the subject's pixels (the face when there is one, otherwise the in-focus region, which is an estimate); platform transcodes crush the shadows, so hardness and fill read conservative; camera angle, light source, catchlight and rim light follow the image readers. Where measurement and readers disagree, both are listed.

## Packaging layer (subtitles / styled text / stickers / sound-effect hits)

- 574 subtitle lines (middle/top, up to 8 rows): grey text, line height 1.6%; entrance: hard in×328, scale pop×55, type-on×36, slide in×17, fade in×12; keywords change colour as they are spoken
- styled text ×1 (large size, pop-in entrance): "40%+"
- text label ×453 (19 of them follow an object): "Let's design", "Spokes 5 copie", "Ruby on Rails", "Kafka", "Actions", "GitHub" …
- counter ×7: ".198", "2026", "52", "00", "17.9", "45" …
- SFX hits on: text label in ×100, subtitle in ×50, counter_in ×1
- Exports: `packaging/subtitles.srt`, `packaging/overlays.ass`, `packaging/timeline.json` (SRT is the subtitle timeline; ASS carries colour, outline, position and entrance animation, swap in the original font; timeline.json is the full timeline)

<details><summary>text timeline (120 rows)</summary>

| Time | Kind | Text | Style | In / out | SFX |
|---|---|---|---|---|---|
| 0.00–1.40s | text label | Let's design | grey text, line height 3.8% (about 72px) | hard out (bounces / changes colour midway) | — |
| 0.30–3.10s | text label | GitHub | white text, line height 3.6% (about 69px) | hard in / slide out | whoosh |
| 0.50–1.40s | subtitle | GitHub. | white text, blue outline, line height 3.8% (about 72px) | slide in / hard out | — |
| 0.50–2.20s | subtitle | Load ⏎ balancers | black text, line height 2.5% (about 49px) | hard in / hard out | — |
| 0.50–2.00s | subtitle | babeld | black text, line height 2.3% (about 45px) | slide in / shrink out | — |
| 0.50–2.20s | text label | Spokes ⏎ 5 copies | black text, white outline, line height 2.8% (about 53px) | slide in / hard out | — |
| 0.50–2.20s | text label | Ruby on ⏎ Rails | black text, white outline, line height 2.7% (about 52px) | type-on / hard out | — |
| 0.50–2.10s | subtitle | RAILS | red text, keywords highlighted in black, line height 2.7% (about 51px) | slide in / hard out | — |
| 0.50–2.20s | subtitle | Rails | white text, line height 2.4% (about 46px) | pop / hard out | — |
| 0.50–2.20s | text label | Kafka | white text, line height 2.1% (about 41px) | type-on / hard out | — |
| 0.50–2.20s | subtitle | MySQL  | white text, line height 3.0% (about 59px) | type-on / hard out | — |
| 0.50–2.20s | text label | Actions | grey text, keywords highlighted in white, line height 2.5% (about 48px) | type-on / hard out | — |
| 2.10–2.70s | subtitle | billionrepositories | grey text, grey outline, keywords highlighted in black, line height 4.3% (about 83px) | type-on / hard out | — |
| 2.10–2.20s | subtitle | 05 | black text, line height 4.1% (about 78px) | hard in / hard out | — |
| 2.40–3.20s | subtitle | 1,000,000,000 | black text, line height 4.2% (about 81px) | hard in / shrink out | — |
| 2.50–3.40s | subtitle | torvalds ⏎ linux | black text, line height 2.3% (about 44px) | hard in / hard out | pop |
| 2.50–3.30s | subtitle | Public | grey text, line height 1.7% (about 33px) | hard in / hard out | — |
| 2.50–3.40s | subtitle | kestrelferry ⏎ booking-api | black text, line height 2.4% (about 46px) | hard in / hard out | — |
| 2.50–3.40s | subtitle | Public | grey text, line height 1.6% (about 31px) | hard in / shrink out | — |
| 2.50–3.40s | subtitle | ·Python | grey text, line height 1.5% (about 28px) | hard in / hard out | — |
| 2.50–3.30s | subtitle | rust-lang ⏎ rust | black text, line height 2.4% (about 46px) | hard in / hard out | — |
| 2.50–3.30s | subtitle | Empowering everyonetobuildreliableandeff | grey text, line height 1.8% (about 35px) | hard in / hard out | — |
| 3.10–3.80s | subtitle | O ⏎ FRONT | white text, line height 1.1% (about 22px) | fade in | — |
| 3.10–10.60s | subtitle | APP | grey text, line height 1.1% (about 21px) | slide in / hard out | — |
| 3.10–101.90s | subtitle | STORAGE | green text, bold, line height 1.2% (about 24px) | fade in / hard out | — |
| 3.10–4.80s | subtitle | DOOR | grey text, line height 1.1% (about 21px) | fade in | — |
| 3.10–4.80s | subtitle | 225,000,000 | black text, line height 5.5% (about 106px) | shrink out | — |
| 3.50–4.10s | subtitle | Follow | black text, line height 1.6% (about 31px) | hard in / hard out | — |
| 3.50–4.10s | subtitle | ines-okafor | grey text, line height 1.7% (about 33px) | hard in / hard out | — |
| 3.50–4.20s | subtitle | Backend engineer.Seatreservations atKest | black text, line height 1.8% (about 35px) | hard in / hard out | — |
| 3.50–4.20s | subtitle | 312followers·148following ⏎ 1,526contrib | black text, line height 1.9% (about 37px) | hard in / hard out | — |
| 3.50–4.20s | subtitle | Aug | grey text, line height 1.5% (about 28px) | hard in / hard out | — |
| 3.50–4.10s | subtitle | Nov | white text, line height 1.1% (about 21px) | hard in / hard out | — |
| 3.50–4.20s | subtitle | Dec | grey text, line height 1.1% (about 21px) | hard in / hard out | — |
| 3.50–4.20s | subtitle | Feb | white text, line height 1.1% (about 21px) | hard in / hard out | — |
| 3.50–4.20s | subtitle | May | black text, line height 1.2% (about 22px) | pop / hard out | — |
| 3.50–4.20s | subtitle | Jun | white text, keywords highlighted in black, line height 1.1% (about 21px) | hard in / hard out | — |
| 3.50–4.10s | subtitle | inr | grey text, line height 1.1% (about 21px) | hard in / hard out | — |
| 3.50–4.20s | subtitle | Oct | white text, keywords highlighted in grey, line height 1.1% (about 21px) | hard in / hard out | — |
| 3.60–4.20s | subtitle | Mar | white text, keywords highlighted in grey, line height 1.1% (about 21px) | hard in / hard out | ding |
| 3.60–4.20s | subtitle | Apr | white text, line height 1.2% (about 22px) | hard in / hard out | — |
| 4.20–7.40s | subtitle · follows an object | O | white text, line height 1.2% (about 22px) | hard in | — |
| 4.20–5.80s | subtitle | O | grey text, line height 1.1% (about 21px) | — | — |
| 4.70–6.90s | subtitle | FRONT ⏎ DOOR | grey text, line height 1.2% (about 23px) | — | — |
| 4.70–5.30s | subtitle | ci.yml on:push | brown text, line height 1.5% (about 28px) | hard in / hard out | — |
| 4.70–5.30s | subtitle | lint | brown text, line height 1.8% (about 35px) | hard in / hard out | — |
| 4.70–5.30s | subtitle | 8s | black text, line height 1.6% (about 31px) | hard in / hard out | — |
| 4.70–5.30s | subtitle | plnqO | grey text, line height 1.8% (about 35px) | hard in / hard out | — |
| 4.70–5.30s | subtitle | Odeploy | grey text, keywords highlighted in black, line height 2.0% (about 39px) | hard in / hard out | — |
| 4.70–5.30s | subtitle | test | grey text, orange outline, line height 1.4% (about 27px) | hard in / hard out | — |
| 4.70–5.30s | subtitle | 9s | brown text, line height 1.5% (about 28px) | hard in / hard out | — |
| 5.20–5.30s | subtitle | 00 | black text, line height 4.2% (about 81px) | hard in / hard out | — |
| 5.20–6.50s | subtitle | Total duration ⏎ 15s | white text, line height 1.4% (about 26px) | slide in / hard out | — |
| 5.20–6.50s | subtitle | Inprogress | yellow text, line height 1.7% (about 33px) | hard in / hard out | — |
| 5.50–6.40s | subtitle | inprogress ⏎ 2s ⏎ 3s ⏎ 15s ⏎ 10s | grey text, line height 1.5% (about 28px) | slide in / hard out | — |
| 5.50–6.50s | subtitle | test ⏎ Set up job ⏎ Run actions ⏎ checko | black text, keywords highlighted in green, line height 1.6% (about 30px) | hard in / hard out | — |
| 5.60–6.40s | subtitle | Runnpmci | black text, line height 1.7% (about 33px) | hard in / hard out | — |
| 5.80–5.90s | subtitle | 124 | black text, white outline, line height 3.8% (about 72px) | hard in | — |
| 5.80–5.90s | subtitle | mateo-varga pushed 7be21c4main | black text, line height 1.5% (about 28px) | — | — |
| 6.70–7.10s | subtitle | Odeploy | white text, line height 1.2% (about 24px) | hard in / hard out | — |
| 6.70–8.00s | subtitle | CI #835 · ola-lindgren | white text, line height 1.1% (about 21px) | hard in / hard out | — |
| 6.80–9.50s | subtitle | FRONT ⏎ DOOR | white text, keywords highlighted in grey, line height 1.1% (about 21px) | hard out | — |
| 6.80–8.10s | subtitle · follows an object | Actions jobs a day | grey text, line height 1.7% (about 33px) | type-on / hard out | — |
| 6.80–7.40s | subtitle | Add dark mode tog... | white text, keywords highlighted in black, line height 1.7% (about 33px) | hard in / hard out | — |
| 6.80–7.40s | subtitle | Cache build artifacts | black text, line height 1.3% (about 26px) | hard in / hard out | — |
| 6.80–7.40s | subtitle | CI#218-hana-lindqvist | white text, keywords highlighted in grey, line height 1.3% (about 26px) | hard in / hard out | — |
| 6.80–7.40s | subtitle | CI#3071-mikael-sorensen | white text, line height 1.2% (about 22px) | hard in / hard out | — |
| 6.80–7.40s | subtitle | CI #540-nia-castelanos | white text, keywords highlighted in grey, line height 1.2% (about 22px) | hard in / hard out | — |
| 6.80–6.90s | subtitle | Add retry to image... | grey text, keywords highlighted in black, line height 1.5% (about 28px) | hard in | — |
| 6.80–6.90s | subtitle | Handle null avatar | grey text, keywords highlighted in black, line height 1.3% (about 26px) | hard in | — |
| 6.80–6.90s | subtitle | Pinaction versions | white text, black outline, line height 1.3% (about 26px) | hard in | — |
| 6.80–7.40s | subtitle | CI #77 - yusuf-brandl | white text, keywords highlighted in grey, line height 1.0% (about 20px) | hard in / hard out | — |
| 6.80–6.90s | subtitle | CI #1042 · mateo-varga | white text, line height 1.0% (about 20px) | hard in | — |
| 6.80–7.40s | subtitle | CI #366 - imani-dlamini | white text, keywords highlighted in black, line height 1.1% (about 22px) | hard in / hard out | — |
| 6.80–6.90s | subtitle | Refactor auth midd... ⏎ CI #458 - jun-se | grey text, keywords highlighted in black, line height 1.2% (about 23px) | hard in | — |
| 6.80–6.90s | subtitle | Drop Node18 | white text, black outline, line height 1.3% (about 26px) | hard in | — |
| 6.80–6.90s | subtitle | CI #129 · noor-azadi | white text, keywords highlighted in grey, line height 1.0% (about 20px) | hard in | — |
| 6.80–8.00s | subtitle | test | green text, line height 1.0% (about 20px) | hard in / hard out | — |
| 6.80–6.90s | subtitle | test | green text, line height 1.0% (about 20px) | hard in | — |
| 6.80–8.00s | subtitle | Retry on502 | black text, line height 1.3% (about 26px) | hard in / hard out | — |
| 6.80–8.00s | subtitle | CI #1957 - mira-halvorsen | white text, line height 1.1% (about 21px) | hard in / hard out | — |
| 6.80–7.40s | subtitle | Seed test database ⏎ CI #284 · elif-demi | grey text, keywords highlighted in black, line height 1.1% (about 22px) | hard in / hard out | — |
| 6.80–7.40s | subtitle | test | yellow text, line height 1.2% (about 23px) | hard in | — |
| 7.10–8.00s | subtitle | test | white text, line height 1.0% (about 20px) | — | — |
| 7.30–10.10s | subtitle · follows an object | O | white text, line height 1.1% (about 21px) | — | hit |
| 7.30–7.40s | subtitle | Add retry to image... | white text, black outline, line height 1.5% (about 28px) | hard in / hard out | — |
| 7.30–7.40s | subtitle | Handle null avatar | grey text, keywords highlighted in black, line height 1.3% (about 26px) | hard in / hard out | — |
| 7.30–7.40s | subtitle | CI #1042 - mateo-varga | white text, line height 1.0% (about 20px) | hard in / hard out | — |
| 7.30–7.40s | subtitle | lint | green text, bold, line height 1.1% (about 21px) | hard in | — |
| 7.30–7.40s | subtitle | plInq  | grey text, line height 0.8% (about 15px) | hard in / hard out | — |
| 7.30–7.40s | subtitle | Pq O ⏎ O test | green text, line height 0.8% (about 15px) | — | — |
| 7.30–7.40s | subtitle | test | green text, bold, line height 1.0% (about 20px) | hard in / hard out | — |
| 7.30–7.40s | subtitle | Refactor auth midd... ⏎ CI #458 - jun-se | white text, keywords highlighted in black, line height 1.2% (about 23px) | hard in / hard out | — |
| 7.30–7.40s | subtitle | Drop Node18 | white text, black outline, line height 1.3% (about 26px) | — | — |
| 7.30–7.40s | subtitle | CI #129 · noor-azadi | white text, keywords highlighted in grey, line height 1.0% (about 20px) | — | — |
| 8.30–8.90s | subtitle | ines@mbp booking-api %git commit -m"Fix  | black text, line height 1.8% (about 35px) | hard in / hard out | — |
| 8.90–125.50s | subtitle | FRONT ⏎ DOOR | black text, line height 1.3% (about 26px) | — | pop |
| 9.40–10.10s | subtitle | GitHub checks | black text, line height 3.9% (about 75px) | type-on | — |
| 9.90–10.40s | subtitle | kestrelferry ⏎ booking-api | black text, line height 2.5% (about 48px) | hard in / hard out | pop |
| 9.90–10.30s | subtitle | Addpeople | green text, green box, line height 2.0% (about 39px) | hard in / hard out | — |
| 9.90–10.50s | subtitle | Manageaccess | black text, line height 2.0% (about 39px) | hard in / hard out | — |
| 9.90–10.50s | subtitle | Dara Quennell ⏎ dara-quennell ⏎ Ines Oka | white text, line height 2.2% (about 43px) | hard in / hard out | — |
| 10.90–11.10s | subtitle | Holdseatsduring checkout | white text, line height 1.7% (about 33px) | hard in / hard out | — |
| 11.00–11.10s | subtitle | O | grey text, line height 1.1% (about 21px) | hard in / hard out | — |
| 11.00–12.10s | subtitle | Fixdouble-bookedseatsonthe7:40ferry#482  | black text, line height 1.9% (about 37px) | type-on | — |
| 11.00–11.90s | subtitle | nOpen | green text, green outline, line height 1.8% (about 35px) | fade in / hard out (bounces / changes colour midway) | — |
| 11.00–11.10s | subtitle | ines-okaforwantstomerge1commit | black text, keywords highlighted in black, line height 1.5% (about 28px) | hard in / hard out | — |
| 11.00–11.10s | subtitle | ines-okaforadded1commit | grey text, grey box, line height 1.6% (about 30px) | hard in / hard out | — |
| 11.00–11.90s | subtitle | √9c41d0b | grey text, line height 1.5% (about 29px) | hard in / hard out (bounces / changes colour midway) | — |
| 11.00–13.00s | subtitle | DOOR ⏎ checks | black text, line height 1.2% (about 23px) | shrink out | — |
| 11.30–12.10s | subtitle | ines-okaforadded1commit ⏎ Holdseatsdurin | black text, line height 1.8% (about 35px) | hard in | — |
| 11.40–11.90s | subtitle | Cl ⏎ build(push)Inprogress—This checkhas | black text, line height 1.6% (about 30px) | hard in / hard out | — |
| 11.50–11.60s | subtitle | Cl ⏎ test(push)In progress-—Thischeckhas | grey text, keywords highlighted in black, line height 1.9% (about 37px) | hard in / hard out | — |
| 12.10–12.20s | subtitle | tests | white text, line height 1.6% (about 31px) | hard in / hard out | ding |
| 12.10–13.00s | subtitle | CI#214 | white text, line height 2.1% (about 41px) | hard in / hard out | — |
| 12.10–13.00s | subtitle | fix-seat-hold ⏎ a3f9c1e | white text, line height 1.6% (about 30px) | hard in / hard out | — |
| 12.10–13.00s | subtitle | Fixdouble-bookedseatsonthe7:40ferry | grey text, line height 1.9% (about 36px) | hard in / hard out | — |
| 12.10–13.00s | subtitle | Run npmtest | grey text, keywords highlighted in white, line height 1.7% (about 33px) | hard in / hard out | — |
| 12.10–13.00s | subtitle | booking-api@2.14.0test | white text, line height 1.2% (about 24px) | hard out | — |
| 12.10–13.00s | subtitle | lint | green text, bold, line height 1.5% (about 28px) | slide in / shrink out | — |

</details>

Remake: burn subtitles and styled text in with `packaging/overlays.ass` (ffmpeg -vf ass=overlays.ass), or rebuild them from timeline.json in CapCut / Remotion; stickers and GIFs need matching assets (meme / GIF libraries), crops are under packaging/.

## Remake plan

**1 3D render shot → 1 generation unit, 1 Seedance 2.5 call; code render / screen capture 11 shots → 1 code project**

- The default engine Seedance 2.0（含 Mini / Fast） cannot generate several shots in one call; with it you would generate shot by shot, 1 times. This plan is for Seedance 2.5 (≤30s per call, multi-shot in one call), 1 call in total
- Grouping: AI shots in the same scene joined by hard cuts are generated in one call; ≤30s per call; consecutive hard cuts inside a unit preferably ≤8s, at most 10s; split at dissolves / fades and scene changes
- Audio: the model can generate action sound effects and ambience along with the picture; voice-over is better done as separate TTS and mixed in, so copy and timing stay editable
- Packaging: the text label, subtitle on the generated shots is post-production packaging: keep it out of the prompts, erase it from reference frames, and lay it back on from the packaging timeline after generation (assemble --overlays)

### Generation units

| Unit | Shots | Time | Duration | Mode | Continuity |
|---|---|---|---|---|---|
| G1 | #1 | 0.0–2.2s | 2.2s | single shot | first frame: generate an image matching the composition of source shot 1's first frame (shots/shot_001_first.jpg) |

**G1 · 3D render · shots #1 · 2.2s**

- References: `@视频1` source clip 0.0–2.2s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- Generate 4s and trim to 2.2s (very short shots are unstable when generated on their own)
- Alternative: a 3D project. Have an LLM write a Blender script or a Three.js scene; model the characters / props once and render each shot from its own camera. Best for multiple angles and character consistency, and changing copy or shots is just a code change

```text
Vertical 9:16; night / low-light ambient, no dedicated fill, soft light (almost no lit / shadow edge), cool (daylight / cool-white LED), background clearly blurred (shallow depth of field / portrait mode). Follow the action, camera movement and cutting rhythm of @视频1.
Hook: 3D hero device — a stack of discs topped by the GitHub octocat, on a black stage with a green pixel grid. Kinetic title 'Let's design GitHub.' builds into the stack with labelled layers.
```

### Code composition

One Remotion / HTML project rebuilt from the text tracks and layout (text and UI are 100% controllable; changing copy is a data change). An LLM can write this project directly.

- Part 1: shots #2, #3, #4, #5, #6, #7, #8, #9, #10, #11, #12 (2.2–125.9s); #3 use real screen recordings

Remake assets (all in the report folder; hand them over together with the data below to whoever writes the code, or to an LLM):
- `shots/shot_XXX_first.jpg` / `_last.jpg`: first / last frame of each shot at full size, for layout, type size and margins
- `shots/shot_XXX_strip.jpg`: key frames about every 0.5 s, to follow the animation
- `shots/shot_XXX_elements.jpg` and `_el_NN.jpg` / `_st_NN.jpg` / `_ly_NN.jpg`: full-size crop of every element once settled, numbered as in the motion timeline; redraw shapes from them, cut out icons, logos and illustrations that cannot be redrawn
- `packaging/overlays.ass`, `packaging/timeline.json`: timing, position and colour of the text

How to build the pictures (by the measured picture type):
- data chart: SVG / D3 scales for axes and marks, numbers counted up with interpolate(), bars / lines grown with spring()
- kinetic type: Word-by-word spring() entrances (offset + scale + opacity), highlight boxes on key words; match font, size and leading from the frame

| Shot | Time | Build | Picture | Camera | Colours | On-screen text |
|---|---|---|---|---|---|---|
| #2 | 2.2–8.0s | data chart | Scale beat: three giant numbers land one by one — 1B repositories, 225M developers (avatar grid), 124M Actions jobs a day — each with a selection-boxed keyword. Host reacts bottom-frame (thumbs-up, pointing). | static frame, elements move inside it | ground #f5f7fb · #d5d8dd #acb1b0 #db1c2f #f6c2a6 | GitHub / GitHubstoresa / for 225 / for / 225 / for/225/ million |
| #3 | 8.0–13.0s | data chart | One push's journey: a git push in a terminal window, then the PR checks card (Fix double-booked seats on the 7:40 ferry #482) and CI test results. Host points at the cards. | static frame, elements move inside it | ground #f8f7f9 · #030911 #d4d4da #9c9d9b #e21c35 | Let'sfollow / and / andseehow / and see how |
| #4 | 13.0–30.9s | data chart | Pipeline node 1 (FRONT DOOR): the push hits the load balancers, then GitHub login (ines-okafor / kestrelferry/booking-api) and branch-protection rules. Host points up. Longest shot (17.9s) — the diagram moves instead of cutting. | static | ground #0c0e12 · #1b1d22 #373839 #6b625f #e11a34 | First, / First, the front door. / Your push / from / from the open |
| #5 | 30.9–44.1s | data chart | Pipeline node 2 (STORAGE): Spokes git storage — one app lives on just one machine, then five copies on five different machines. Host: arms crossed, hand-up stop, waving. | static | ground #f6f5fa · #292c32 #111419 #c4c7cc #909292 | Next, / storage. / A disk / disk / candie / can die |
| #6 | 44.1–51.3s | data chart | Pipeline node 3 (APP): so the website all sees the whole repository — main branch, Spokes 2 of 5 / 3 of 5, branch protection. Host holds a gold padlock prop. | static | ground #f6f5fa · #0d0d13 #cec6c6 #1e2229 #35383e | so the website, / the API / the / API / and / allseethe |
| #7 | 51.3–66.6s | data chart | Pipeline node 4 (ACTIONS): webhooks — 'Then, webhooks posts on its...' — recent-deliveries card, Rails code card, workflow-run card. Host thumbs-up. | static | ground #0c0e12 · #161921 #de1532 #73605c #3e373a | Then, / Then, the / app. / When your / more / more than 60 |
| #8 | 66.6–71.2s | data chart | Pipeline node 4 continued: a workflow — booking-api ci.yml steps, test runners (Run npm test, Run cargo test) in parallel, so a bad push can never touch anyone else's code. Host: both thumbs up. | static | ground #f8f7f9 · #0b0d16 #dfcfcb #7a7878 #1e2228 | Then, / Then,/Actions. / A workflow can |
| #9 | 71.2–87.4s | data chart | Pipeline node 4 continued: every job runs on a fresh machine — 'Inside runs each step' — runner setup, checkout, npm test, complete job. Host thinking pose. | static | ground #f8f7f9 · #0f1118 #cbcfd6 #2c2e33 #6b6363 | Every job / Everyjob / on / gets |
| #10 | 87.4–94.0s | data chart | Recap beat: 'So GitHub is five copies that vote, one app that fans it out, and a fresh machine for every job.' The whole pipeline diagram reassembles. Host pointing, waving. | static | ground #f7f7fb · #dbcfce #11131a #e21c35 #26292e | thatchecksyou, / five / five copies that |
| #11 | 94.0–121.3s | data chart | The failure mode: 'But — and pushes hit 17.9 ... sit in ...' — Spokes copies sit in GitHub data center and Microsoft Azure; the 25 ms round-trip beat. Host wipes sweat. | static | ground #0c0e12 · #191a1e #de192d #373134 #575456 | But this year it / 52 / incidents |
| #12 | 121.3–125.9s | kinetic type | CTA: 'Follow and share it — whose Actions are stuck in the queue.' Real Instagram profile screenshot in a phone frame, share sheet, then the stuck Actions queue (Fix timezone offset bug, 14:02 Queued). Host holds a gold hourglass prop and points. | static | ground #f7f5f8 · #0f1118 #cdd0d6 #34373d #a19c98 | Follow / for more / and / share / it / whose Actions |

Per-shot motion timeline (measured: positions in % of frame width / height, colours sampled once the element settles; read together with the key-frame strip)

<details><summary>Motion #2 2.2–8.0s · 0 events</summary>

![#2 2.2–8.0s](shots/shot_002_strip.jpg)

- Ground #f5f7fb; other main colours #d5d8dd #acb1b0 #db1c2f #f6c2a6
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#2 2.2–8.0s](shots/shot_002_elements.jpg)

- [crop L1](shots/shot_002_ly_01.jpg) [crop L2](shots/shot_002_ly_02.jpg) · Continuous layer: 31% of the frame moves through the whole shot (x 4%–96%, y 16%–100%), e.g. drifting gradients, particle flow, breathing glow

</details>

<details><summary>Motion #3 8.0–13.0s · 7 events</summary>

![#3 8.0–13.0s](shots/shot_003_strip.jpg)

- Ground #f8f7f9; other main colours #030911 #d4d4da #9c9d9b #e21c35
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#3 8.0–13.0s](shots/shot_003_elements.jpg)

- S1. never moves: shape / text block · x 44%–49%, y 84%–86% · #fac7a9 · [crop](shots/shot_003_st_01.jpg)
- S2. never moves: shape / text block · x 40%–49%, y 89%–93% · #e91331 · [crop](shots/shot_003_st_02.jpg)
- S3. never moves: shape / text block · x 51%–58%, y 89%–95% · #e61332 · [crop](shots/shot_003_st_03.jpg)
- [crop L1](shots/shot_003_ly_01.jpg) [crop L2](shots/shot_003_ly_02.jpg) · Continuous layer: 37% of the frame moves through the whole shot (x 7%–93%, y 18%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 8.03–8.10s · top left (x 18%–31%, y 15%–21%) · disappears, instant · #c1d0ea · [crop](shots/shot_003_el_01.jpg)
2. 8.03–8.10s · top right (x 69%–80%, y 16%–21%) · disappears, instant · #575457 · [crop](shots/shot_003_el_02.jpg)
3. 8.03–8.10s · bottom (x 7%–93%, y 75%–89%) · changes, instant · #f9f7f9 · [crop](shots/shot_003_el_03.jpg)
4. 8.37–8.57s · bottom (x 29%–60%, y 89%–100%) · changes, scales up, ease-in · #e41131 · [crop](shots/shot_003_el_04.jpg)
5. 11.97–12.03s · top (x 31%–42%, y 16%–21%) · disappears, instant · #b9c2e8 · [crop](shots/shot_003_el_05.jpg)
6. 12.23–12.90s · bottom (x 31%–76%, y 74%–99%) · changes, moves upward, ease-out · #d1a098 · [crop](shots/shot_003_el_06.jpg)
7. 12.83–12.90s · top (x 40%–56%, y 16%–21%) · disappears, instant · #c3c4e7 · text “Let'sfollow / and / andseehow” · [crop](shots/shot_003_el_07.jpg)

</details>

<details><summary>Motion #4 13.0–30.9s · 10 events</summary>

![#4 13.0–30.9s](shots/shot_004_strip.jpg)

- Ground #0c0e12; other main colours #1b1d22 #373839 #6b625f #e11a34
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#4 13.0–30.9s](shots/shot_004_elements.jpg)

- S1. never moves: shape / text block · x 4%–9%, y 28%–30% · #e4e2e4 · [crop](shots/shot_004_st_01.jpg)
- S2. never moves: shape / text block · x 29%–36%, y 28%–31% · #47474c · text “STORAGE” · [crop](shots/shot_004_st_02.jpg)
- S3. never moves: shape / text block · x 44%–48%, y 28%–31% · #46484b · text “APP” · [crop](shots/shot_004_st_03.jpg)
- S4. never moves: shape / text block · x 56%–63%, y 28%–31% · #414245 · text “ACTIONS” · [crop](shots/shot_004_st_04.jpg)
- S5. never moves: shape / text block · x 70%–76%, y 28%–31% · #424347 · text “AGENTS” · [crop](shots/shot_004_st_05.jpg)
- S6. never moves: shape / text block · x 17%–22%, y 29%–32% · #626266 · text “FRONT / DOOR” · [crop](shots/shot_004_st_06.jpg)
- [crop L1](shots/shot_004_ly_01.jpg) [crop L2](shots/shot_004_ly_02.jpg) · Continuous layer: 5% of the frame moves through the whole shot (x 29%–82%, y 18%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 13.03–13.10s · top (x 0%–100%, y 0%–10%) · disappears, instant · #f9f7f9 · [crop](shots/shot_004_el_01.jpg)
2. 13.03–13.17s · bottom (x 0%–100%, y 75%–100%) · changes, moves upward, instant · #100e10 · [crop](shots/shot_004_el_02.jpg)
3. 13.37–30.83s · top (x 18%–84%, y 15%–22%) · disappears, moves rightward, ease-in-out · #a19fa4 · text “First, / First, the front door. / Your push” · [crop](shots/shot_004_el_03.jpg)
4. 16.50–30.83s · top (x 29%–71%, y 21%–26%) · disappears, moves rightward, ease-in · #b6b4b6 · text “internet,,” · [crop](shots/shot_004_el_04.jpg)
5. 18.17–18.57s · middle (x 11%–84%, y 36%–70%) · changes, moves rightward, linear · #0f0d0f · text “kestrelferry/ / booking-api / ines-okafor” · [crop](shots/shot_004_el_05.jpg)
6. 23.03–24.43s · middle (x 11%–89%, y 36%–70%) · changes, moves downward, ease-in-out · #18191c · text “kestrelferry/ / booking-api / ines-okafor” · [crop](shots/shot_004_el_06.jpg)
7. 25.63–28.30s · middle (x 0%–87%, y 34%–68%) · changes, unfolds downward (draw-on / grow / wipe), ease-in-out · #1a1b20 · text “kestrelferry/ / booking-api / ines-okafor” · [crop](shots/shot_004_el_07.jpg)
8. 27.63–30.83s · top (x 20%–82%, y 21%–26%) · disappears, unfolds rightward (draw-on / grow / wipe), ease-in-out · #6a686a · text “internet,,” · [crop](shots/shot_004_el_08.jpg)
9. 28.70–30.83s · middle (x 7%–89%, y 32%–64%) · changes, unfolds rightward (draw-on / grow / wipe), ease-in-out · #5b6a64 · text “kestrelferry/ / booking-api / ines-okafor” · [crop](shots/shot_004_el_09.jpg)
10. 30.10–30.77s · bottom (x 40%–82%, y 74%–100%) · changes, moves upward, ease-out · #cb675d · [crop](shots/shot_004_el_10.jpg)

</details>

<details><summary>Motion #5 30.9–44.1s · 1 events</summary>

![#5 30.9–44.1s](shots/shot_005_strip.jpg)

- Ground #f6f5fa; other main colours #292c32 #111419 #c4c7cc #909292
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#5 30.9–44.1s](shots/shot_005_elements.jpg)

- S1. never moves: shape / text block · x 44%–48%, y 28%–31% · #bfc0c3 · text “APP” · [crop](shots/shot_005_st_01.jpg)
- S2. never moves: shape / text block · x 56%–63%, y 28%–31% · #c1c2c5 · text “ACTIONS” · [crop](shots/shot_005_st_02.jpg)
- S3. never moves: shape / text block · x 70%–76%, y 28%–31% · #bec0c3 · text “AGENTS” · [crop](shots/shot_005_st_03.jpg)
- S4. never moves: shape / text block · x 17%–22%, y 30%–32% · #a1a0a1 · text “FRONT / DOOR” · [crop](shots/shot_005_st_04.jpg)
- [crop L1](shots/shot_005_ly_01.jpg) [crop L2](shots/shot_005_ly_02.jpg) · Continuous layer: 5% of the frame moves through the whole shot (x 27%–71%, y 18%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 37.63–37.70s · bottom (x 27%–62%, y 74%–93%) · changes, instant · #f8c8b4 · [crop](shots/shot_005_el_01.jpg)

</details>

<details><summary>Motion #6 44.1–51.3s (dissolve in) · 7 events</summary>

![#6 44.1–51.3s (dissolve in)](shots/shot_006_strip.jpg)

- Ground #f6f5fa; other main colours #0d0d13 #cec6c6 #1e2229 #35383e
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#6 44.1–51.3s (dissolve in)](shots/shot_006_elements.jpg)

- S1. never moves: shape / text block · x 4%–9%, y 28%–30% · #151315 · [crop](shots/shot_006_st_01.jpg)
- S2. never moves: shape / text block · x 42%–49%, y 90%–94% · #e11328 · [crop](shots/shot_006_st_02.jpg)
- S3. never moves: shape / text block · x 44%–60%, y 90%–100% · #dd112a · [crop](shots/shot_006_st_03.jpg)
- S4. never moves: shape / text block · x 36%–38%, y 92%–95% · #e1152a · [crop](shots/shot_006_st_04.jpg)
- [crop L1](shots/shot_006_ly_01.jpg) [crop L2](shots/shot_006_ly_02.jpg) · Continuous layer: 6% of the frame moves through the whole shot (x 18%–91%, y 18%–100%), e.g. drifting gradients, particle flow, breathing glow
- In sequence: 3 same-size elements, 1.10s apart, about 5.87s each (items 2, 3, 4 below)
1. 44.13–51.20s · top (x 44%–64%, y 15%–21%) · disappears, ease-in-out · #585657 · text “so the website, / the API / API” · [crop](shots/shot_006_el_01.jpg)
2. 44.53–51.20s · top (x 24%–64%, y 15%–22%) · disappears, moves rightward, ease-in-out · #bfc7de · text “so the website, / the API / the” · [crop](shots/shot_006_el_02.jpg)
3. 45.33–51.20s · top (x 33%–67%, y 15%–26%) · disappears, moves downward, ease-in-out · #b7cae4 · text “so the website, / the API / the” · [crop](shots/shot_006_el_03.jpg)
4. 46.73–51.20s · top (x 27%–73%, y 21%–26%) · disappears, unfolds downward (draw-on / grow / wipe), ease-in-out · #5c5a5c · text “your tests” · [crop](shots/shot_006_el_04.jpg)
5. 47.27–47.47s · middle (x 20%–87%, y 38%–66%) · changes, moves rightward, linear · #2a2c32 · text “github.com/kestrelferry/booking-api / kestrelferry/booking-api / fix-seat-hold” · [crop](shots/shot_006_el_05.jpg)
6. 49.13–49.20s · middle (x 18%–89%, y 38%–75%) · changes, instant · #09090d · text “github.com/kestrelferry/booking-api / kestrelferry/booking-api / fix-seat-hold” · [crop](shots/shot_006_el_06.jpg)
7. 50.00–51.27s · middle (x 11%–96%, y 28%–78%) · changes, moves downward, ease-in · #0f0d0f · text “FRONT / STORAGE / APP” · [crop](shots/shot_006_el_07.jpg)

</details>

<details><summary>Motion #7 51.3–66.6s · 10 events</summary>

![#7 51.3–66.6s](shots/shot_007_strip.jpg)

- Ground #0c0e12; other main colours #161921 #de1532 #73605c #3e373a
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#7 51.3–66.6s](shots/shot_007_elements.jpg)

- S1. never moves: shape / text block · x 7%–9%, y 28%–30% · #e3e1e4 · [crop](shots/shot_007_st_01.jpg)
- S2. never moves: shape / text block · x 17%–22%, y 28%–32% · #5d7962 · text “FRONT / DOOR” · [crop](shots/shot_007_st_02.jpg)
- S3. never moves: shape / text block · x 56%–63%, y 28%–31% · #414245 · text “ACTIONS” · [crop](shots/shot_007_st_03.jpg)
- S4. never moves: shape / text block · x 70%–76%, y 28%–31% · #434347 · text “AGENTS” · [crop](shots/shot_007_st_04.jpg)
- S5. never moves: shape / text block · x 29%–37%, y 29%–31% · #5e5c5e · text “STORAGE” · [crop](shots/shot_007_st_05.jpg)
- [crop L1](shots/shot_007_ly_01.jpg) [crop L2](shots/shot_007_ly_02.jpg) · Continuous layer: 14% of the frame moves through the whole shot (x 11%–89%, y 16%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 51.40–51.53s · middle (x 0%–100%, y 0%–100%) · disappears, unfolds upward (draw-on / grow / wipe), instant · #f8f6f8 · text “Then, / FRONT / STORAGE” · [crop](shots/shot_007_el_01.jpg)
2. 61.33–63.07s · middle (x 29%–84%, y 15%–100%) · changes, moves downward, ease-in-out · #241420 · text “Then, / STORAGE / APP” · [crop](shots/shot_007_el_02.jpg)
3. 62.20–62.40s · middle (x 31%–91%, y 38%–61%) · changes, moves leftward, ease-in-out · #0f0d0f · text “ines-okafor pushed 1 commit to / justnow / fix-seat-hold in kestrelferry/booking-api” · [crop](shots/shot_007_el_03.jpg)
4. 62.73–65.33s · middle (x 33%–89%, y 15%–100%) · changes, unfolds upward (draw-on / grow / wipe), ease-in-out · #1e1b26 · text “Then, / STORAGE / APP” · [crop](shots/shot_007_el_04.jpg)
5. 63.07–63.13s · middle (x 40%–60%, y 35%–36%) · disappears, instant · #1a1b1f · text “ines-okafor pushed 1 commit to” · [crop](shots/shot_007_el_05.jpg)
6. 63.07–63.33s · middle (x 20%–51%, y 38%–65%) · disappears, moves downward, ease-in-out · #0f0d0f · text “ines-okafor pushed 1 commit to / fix-seat-hold in kestrelferry/booking-api / a3f9c1eFixdouble-bookedseatsonthe7:40ferry” · [crop](shots/shot_007_el_06.jpg)
7. 63.60–64.07s · middle (x 44%–89%, y 38%–60%) · appears, unfolds downward (draw-on / grow / wipe), ease-in-out · #1b1c23 · text “ines-okafor pushed 1 commit to / justnow / fix-seat-hold in kestrelferry/booking-api” · [crop](shots/shot_007_el_07.jpg)
8. 64.27–64.60s · top (x 24%–76%, y 21%–25%) · disappears, moves rightward, ease-in-out · #565558 · text “push / more / have” · [crop](shots/shot_007_el_08.jpg)
9. 64.87–66.13s · middle (x 20%–91%, y 36%–65%) · changes, moves rightward, ease-in · #0f0d0f · text “ines-okafor pushed 1 commit to / justnow / fix-seat-hold in kestrelferry/booking-api” · [crop](shots/shot_007_el_09.jpg)
10. 65.20–65.33s · bottom (x 42%–84%, y 74%–100%) · changes, moves leftward, instant · #82122f · [crop](shots/shot_007_el_10.jpg)

</details>

<details><summary>Motion #8 66.6–71.2s · 1 events</summary>

![#8 66.6–71.2s](shots/shot_008_strip.jpg)

- Ground #f8f7f9; other main colours #0b0d16 #dfcfcb #7a7878 #1e2228
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#8 66.6–71.2s](shots/shot_008_elements.jpg)

- S1. never moves: shape / text block · x 17%–22%, y 30%–32% · #a4a4a4 · text “FRONT / DOOR” · [crop](shots/shot_008_st_01.jpg)
- S2. never moves: shape / text block · x 29%–37%, y 30%–31% · #aeadaf · text “STORAGE” · [crop](shots/shot_008_st_02.jpg)
- S3. never moves: shape / text block · x 70%–76%, y 30%–31% · #cbcccf · text “AGENTS” · [crop](shots/shot_008_st_03.jpg)
- [crop L1](shots/shot_008_ly_01.jpg) [crop L2](shots/shot_008_ly_02.jpg) · Continuous layer: 18% of the frame moves through the whole shot (x 9%–91%, y 18%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 71.03–71.17s · middle (x 7%–93%, y 20%–69%) · changes, moves rightward, instant · #2c2c33 · text “Then, / FRONT / STORAGE” · [crop](shots/shot_008_el_01.jpg)

</details>

<details><summary>Motion #9 71.2–87.4s · 10 events</summary>

![#9 71.2–87.4s](shots/shot_009_strip.jpg)

- Ground #f8f7f9; other main colours #0f1118 #cbcfd6 #2c2e33 #6b6363
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#9 71.2–87.4s](shots/shot_009_elements.jpg)

- S1. never moves: shape / text block · x 4%–9%, y 28%–30% · #141214 · [crop](shots/shot_009_st_01.jpg)
- S2. never moves: shape / text block · x 17%–22%, y 28%–32% · #849085 · text “FRONT / DOOR” · [crop](shots/shot_009_st_02.jpg)
- S3. never moves: shape / text block · x 29%–37%, y 28%–31% · #8f9893 · text “STORAGE” · [crop](shots/shot_009_st_03.jpg)
- S4. never moves: shape / text block · x 44%–48%, y 28%–31% · #6c9273 · text “APP” · [crop](shots/shot_009_st_04.jpg)
- S5. never moves: shape / text block · x 56%–63%, y 28%–31% · #799a80 · text “ACTIONS” · [crop](shots/shot_009_st_05.jpg)
- S6. never moves: shape / text block · x 70%–76%, y 28%–31% · #c2c4c6 · text “AGENTS” · [crop](shots/shot_009_st_06.jpg)
- S7. never moves: shape / text block · x 51%–56%, y 90%–94% · #ea1233 · [crop](shots/shot_009_st_07.jpg)
- [crop L1](shots/shot_009_ly_01.jpg) [crop L2](shots/shot_009_ly_02.jpg) · Continuous layer: 5% of the frame moves through the whole shot (x 24%–76%, y 16%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 71.30–87.30s · top (x 31%–71%, y 15%–25%) · appears, unfolds downward (draw-on / grow / wipe), ease-in-out · #b7b5b7 · text “Every job / Everyjob / on” · [crop](shots/shot_009_el_01.jpg)
2. 71.30–87.17s · middle (x 7%–93%, y 32%–73%) · disappears, unfolds upward (draw-on / grow / wipe), ease-in-out · #161a20 · text “DOOR / test / Waiting for a runner to pick up this job.” · [crop](shots/shot_009_el_02.jpg)
3. 72.30–86.77s · top (x 24%–76%, y 21%–25%) · disappears, ease-in-out · #5e5b5d · text “GitHub's” · [crop](shots/shot_009_el_03.jpg)
4. 73.50–86.77s · top (x 22%–62%, y 20%–26%) · disappears, unfolds leftward (draw-on / grow / wipe), ease-in-out · #b5b3b5 · text “Every job / Everyjob / GitHub's” · [crop](shots/shot_009_el_04.jpg)
5. 75.83–86.77s · top (x 22%–80%, y 15%–22%) · disappears, moves rightward, ease-in-out · #807e80 · text “Every job / Everyjob / on” · [crop](shots/shot_009_el_05.jpg)
6. 76.23–76.50s · middle right (x 93%–100%, y 36%–70%) · changes, moves upward, linear · #f9f7f9 · [crop](shots/shot_009_el_06.jpg)
7. 82.77–86.77s · top (x 20%–82%, y 21%–26%) · disappears, moves leftward, ease-in-out · #b7b5b7 · text “GitHub's” · [crop](shots/shot_009_el_07.jpg)
8. 86.83–87.37s · middle (x 4%–93%, y 34%–61%) · disappears, moves rightward, ease-out · #14151a · text “test / Waiting for a runner to pick up this job. / Set up job” · [crop](shots/shot_009_el_08.jpg)
9. 86.83–87.37s · bottom (x 31%–69%, y 74%–100%) · changes, moves downward, ease-in-out · #e1978a · [crop](shots/shot_009_el_09.jpg)
10. 86.90–87.37s · middle left (x 4%–20%, y 62%–68%) · disappears, moves leftward, ease-in · #232125 · text “ORun npm test / Complete job / Run npm test” · [crop](shots/shot_009_el_10.jpg)

</details>

<details><summary>Motion #10 87.4–94.0s (dissolve in) · 9 events</summary>

![#10 87.4–94.0s (dissolve in)](shots/shot_010_strip.jpg)

- Ground #f7f7fb; other main colours #dbcfce #11131a #e21c35 #26292e
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#10 87.4–94.0s (dissolve in)](shots/shot_010_elements.jpg)

- S1. never moves: shape / text block · x 4%–9%, y 28%–30% · #141214 · [crop](shots/shot_010_st_01.jpg)
- S2. never moves: shape / text block · x 70%–76%, y 28%–31% · #c0c1c4 · text “AGENTS” · [crop](shots/shot_010_st_02.jpg)
- S3. never moves: shape / text block · x 56%–63%, y 29%–31% · #b9b7b9 · text “ACTIONS” · [crop](shots/shot_010_st_03.jpg)
- S4. never moves: shape / text block · x 17%–22%, y 30%–32% · #a5a3a5 · text “FRONT / DOOR” · [crop](shots/shot_010_st_04.jpg)
- S5. never moves: shape / text block · x 29%–37%, y 30%–31% · #afadaf · text “STORAGE” · [crop](shots/shot_010_st_05.jpg)
- S6. never moves: shape / text block · x 42%–58%, y 90%–95% · #e71031 · [crop](shots/shot_010_st_06.jpg)
- [crop L1](shots/shot_010_ly_01.jpg) [crop L2](shots/shot_010_ly_02.jpg) · Continuous layer: 12% of the frame moves through the whole shot (x 13%–89%, y 16%–100%), e.g. drifting gradients, particle flow, breathing glow
- In sequence: 3 same-size elements, 0.77s apart, about 5.06s each (items 2, 4, 5 below)
- In sequence: 3 same-size elements, 1.84s apart, about 0.33s each (items 3, 6, 7 below)
1. 87.47–93.93s · top (x 31%–71%, y 16%–26%) · disappears, moves leftward, ease-in-out · #b7b5b7 · text “thatchecksyou, / five / five copies that” · [crop](shots/shot_010_el_01.jpg)
2. 88.40–93.93s · top (x 27%–76%, y 16%–21%) · disappears, moves leftward, ease-in-out · #9e9c9f · text “thatchecksyou, / five / five copies that” · [crop](shots/shot_010_el_02.jpg)
3. 88.60–88.93s · middle (x 4%–91%, y 32%–57%) · changes, moves leftward, ease-in · #fefcfe · text “DOOR / FRONT DOOR / babeld” · [crop](shots/shot_010_el_03.jpg)
4. 88.87–93.93s · top (x 31%–67%, y 15%–21%) · disappears, moves leftward, ease-in-out · #6d6c70 · text “thatchecksyou, / five / five copies that” · [crop](shots/shot_010_el_04.jpg)
5. 89.93–93.93s · top (x 20%–80%, y 21%–26%) · disappears, moves leftward, ease-out · #a8a9ab · [crop](shots/shot_010_el_05.jpg)
6. 90.73–90.93s · middle (x 4%–91%, y 39%–61%) · changes, moves rightward, linear · #0b0e16 · text “ines-okafor / HAProxy / kestrelferry/booking-api” · [crop](shots/shot_010_el_06.jpg)
7. 92.27–92.60s · middle (x 4%–91%, y 45%–70%) · changes, moves rightward, ease-in-out · #ebeaed · text “fix-seat-hold / babeld / git” · [crop](shots/shot_010_el_07.jpg)
8. 92.40–93.93s · top (x 18%–82%, y 15%–21%) · disappears, moves leftward, ease-out · #c2c0c2 · text “thatchecksyou, / five / five copies that” · [crop](shots/shot_010_el_08.jpg)
9. 93.00–93.80s · middle (x 13%–89%, y 57%–70%) · changes, moves rightward, ease-out · #15171c · text “APP / ACTIONS” · [crop](shots/shot_010_el_09.jpg)

</details>

<details><summary>Motion #11 94.0–121.3s · 2 events</summary>

![#11 94.0–121.3s](shots/shot_011_strip.jpg)

- Ground #0c0e12; other main colours #191a1e #de192d #373134 #575456
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#11 94.0–121.3s](shots/shot_011_elements.jpg)

- S1. never moves: shape / text block · x 7%–9%, y 28%–30% · #dedcdf · [crop](shots/shot_011_st_01.jpg)
- [crop L1](shots/shot_011_ly_01.jpg) [crop L2](shots/shot_011_ly_02.jpg) · Continuous layer: 5% of the frame moves through the whole shot (x 29%–80%, y 18%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 116.87–117.60s · middle (x 27%–84%, y 15%–100%) · changes, unfolds downward (draw-on / grow / wipe), ease-in-out · #700e2d · text “But this year it / keeps / STORAGE” · [crop](shots/shot_011_el_01.jpg)
2. 117.87–118.47s · top (x 7%–87%, y 15%–46%) · changes, moves upward, ease-out · #222224 · text “But this year it / keeps / FRONT” · [crop](shots/shot_011_el_02.jpg)

</details>

<details><summary>Motion #12 121.3–125.9s · 7 events</summary>

![#12 121.3–125.9s](shots/shot_012_strip.jpg)

- Ground #f7f5f8; other main colours #0f1118 #cdd0d6 #34373d #a19c98
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#12 121.3–125.9s](shots/shot_012_elements.jpg)

- S1. never moves: shape / text block · x 4%–9%, y 28%–30% · #151315 · [crop](shots/shot_012_st_01.jpg)
- S2. never moves: shape / text block · x 17%–22%, y 28%–32% · #838b83 · text “FRONT / DOOR” · [crop](shots/shot_012_st_02.jpg)
- S3. never moves: shape / text block · x 29%–37%, y 28%–31% · #8e9691 · text “STORAGE” · [crop](shots/shot_012_st_03.jpg)
- S4. never moves: shape / text block · x 44%–48%, y 28%–31% · #5a8a66 · text “APP” · [crop](shots/shot_012_st_04.jpg)
- S5. never moves: shape / text block · x 56%–63%, y 28%–31% · #83988c · text “ACTIONS” · [crop](shots/shot_012_st_05.jpg)
- S6. never moves: shape / text block · x 70%–77%, y 28%–31% · #6f9175 · text “AGENTS” · [crop](shots/shot_012_st_06.jpg)
- S7. never moves: shape / text block · x 53%–69%, y 89%–100% · #de122a · [crop](shots/shot_012_st_07.jpg)
- S8. never moves: shape / text block · x 64%–71%, y 89%–94% · #e3152a · [crop](shots/shot_012_st_08.jpg)
- [crop L1](shots/shot_012_ly_01.jpg) [crop L2](shots/shot_012_ly_02.jpg) · Continuous layer: 31% of the frame moves through the whole shot (x 16%–87%, y 18%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 121.33–121.40s · top (x 0%–100%, y 0%–4%) · disappears, instant · #0f0d0f · [crop](shots/shot_012_el_01.jpg)
2. 121.33–121.40s · top right (x 84%–93%, y 28%–30%) · disappears, instant · #c2c0c2 · [crop](shots/shot_012_el_02.jpg)
3. 121.33–121.40s · bottom (x 0%–100%, y 86%–100%) · changes, instant · #f9f6f7 · [crop](shots/shot_012_el_03.jpg)
4. 122.60–122.87s · middle (x 18%–82%, y 32%–36%) · disappears, moves leftward, ease-in-out · #21191a · text “DOOR / O@copilot/retry / Q Search” · [crop](shots/shot_012_el_04.jpg)
5. 123.73–124.00s · middle (x 9%–91%, y 32%–62%) · changes, moves rightward, linear · #0b0e16 · text “DOOR / O@copilot/retry / Spokes” · [crop](shots/shot_012_el_05.jpg)
6. 124.13–124.73s · top (x 18%–80%, y 16%–26%) · changes, moves rightward, ease-in · #bfc5d0 · text “Follow / for more / breakdowns,” · [crop](shots/shot_012_el_06.jpg)
7. 124.27–125.00s · middle (x 7%–93%, y 36%–75%) · changes, moves leftward, ease-in-out · #151921 · text “O@copilot/retry / Spokes / GitHubdatacenter” · [crop](shots/shot_012_el_07.jpg)

</details>

### Real material in the picture (the original files are needed)

5 shots, 37.7s (30%) contain real material (screen recordings, screenshots, photos, embedded video); a model cannot stand in for them:

- Shot #3 (00:07.967): screen recording, whole frame
- Shot #6 (00:44.067): screen recording, part of the frame x10% y35% w81% h33%
- Shot #8 (01:06.633): screen recording, part of the frame x8% y33% w83% h34%
- Shot #9 (01:11.233): screen recording, part of the frame x8% y33% w83% h36%
- Shot #12 (02:01.267): screen recording, part of the frame x15% y33% w71% h36%

## Shot list

| # | Time | Length | Base picture | Material | Overlays | Camera | Picture | Remake |
|---|---|---|---|---|---|---|---|---|
| 1 | 00:00.000 | 2.20s | 3D render 91% | rendered by the creator | text, subtitle, title | static | Hook: 3D hero device — a stack of discs … | AI generation / 3D render · G1 |
| 2 | 00:02.200 | 5.77s | code / template render 56% | rendered by the creator | — | static (subject moves) | Scale beat: three giant numbers land one… | code render · Part 1 |
| 3 | 00:07.967 | 5.00s | screen recording / screenshot 49% | the user's real material: screen recording | — | static (subject moves) | One push's journey: a git push in a term… | screen recording · Part 1 |
| 4 | 00:12.967 | 17.93s | code / template render 81% | rendered by the creator | — | static | Pipeline node 1 (FRONT DOOR): the push h… | code render · Part 1 |
| 5 | 00:30.900 | 13.17s | code / template render 80% | rendered by the creator | — | static | Pipeline node 2 (STORAGE): Spokes git st… | code render · Part 1 |
| 6 | 00:44.067 | 7.27s | code / template render 74% | mixed (includes real material): screen recording | — | static | Pipeline node 3 (APP): so the website al… | code render · Part 1 |
| 7 | 00:51.333 | 15.30s | code / template render 71% | rendered by the creator | — | static | Pipeline node 4 (ACTIONS): webhooks — 'T… | code render · Part 1 |
| 8 | 01:06.633 | 4.60s | code / template render 74% | mixed (includes real material): screen recording | — | static | Pipeline node 4 continued: a workflow — … | code render · Part 1 |
| 9 | 01:11.233 | 16.17s | code / template render 79% | mixed (includes real material): screen recording | — | static | Pipeline node 4 continued: every job run… | code render · Part 1 |
| 10 | 01:27.400 | 6.60s | code / template render 81% | rendered by the creator | — | static | Recap beat: 'So GitHub is five copies th… | code render · Part 1 |
| 11 | 01:34.000 | 27.27s | code / template render 74% | rendered by the creator | — | static | The failure mode: 'But — and pushes hit … | code render · Part 1 |
| 12 | 02:01.267 | 4.67s | code / template render 65% | mixed (includes real material): screen recording | — | static | CTA: 'Follow and share it — whose Action… | code render · Part 1 |

## Open questions

- Shot #2 (2.2–8.0s): code / template render at only 56% confidence, runner-up screen_capture
- Shot #3 (8.0–13.0s): screen recording / screenshot at only 49% confidence, runner-up cg_3d
- voice source to confirm: leaning to confirm (43%)

## Appendix

### Shot by shot

Evidence, probabilities, text tracks and prompts per shot. Folded by default.

<details><summary>#1 00:00.000–00:02.200 · 3D render + code / editor overlays (text labels, subtitles, title)</summary>

![shot_001](shots/shot_001.jpg)

- Probabilities: 3D render 74%, code / template render 15%, AI-generated video 3%（fused_agent）
- Material: rendered by the creator
- Rendered texture: 39% flat colour blocks, 95% of pixels use only 19 colours, 26% axis-aligned edges
- [spideyyy-agent review] Stacked-disc device with GitHub logo is a clean 3D render with studio lighting and reflections, not a photo; labels (load balancers, Ruby on Rails, MySQL, Kafka, Actions, Spokes 5 copies) are crisp vector type composited around it
- [spideyyy-agent review] No camera noise, no real-world texture; disc edges perfectly smooth
- Picture: Hook: 3D hero device — a stack of discs topped by the GitHub octocat, on a black stage with a green pixel grid. Kinetic title 'Let's design GitHub.' builds into the stack with labelled layers.
- Camera / lighting: medium close-up; fixed camera (tripod / mount / on the desk); night / low-light ambient, no dedicated fill; key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.1:1 (0.1 stops); soft light (almost no lit / shadow edge)
- Text track (text/bottom): GitHub
- Text track (subtitle/middle): GitHub. / billion
- Text track (subtitle/middle): Load / babeld / balancers / 05
- Text track (subtitle/middle): Spokes / 5 copies
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender
  - Video prompt: Hook: 3D hero device — a stack of discs topped by the GitHub octocat, on a black stage with a green pixel grid. Kinetic title 'Let's design GitHub.' builds into the stack with labelled layers.

</details>

<details><summary>#2 00:02.200–00:07.967 · code / template render</summary>

![shot_002](shots/shot_002.jpg)

- Probabilities: code / template render 50%, screen recording / screenshot 35%, 3D render 3%（fused_agent）
- Material: rendered by the creator
- OCR reads 7 lines of small text: the frame holds a UI / document screenshot
- Rendered texture: 38% flat colour blocks, 95% of pixels use only 18 colours, 28% axis-aligned edges
- Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.12) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] White code stage with the persistent 5-node pipeline nav (FRONT DOOR/STORAGE/APP/ACTIONS/AGENTS) and the cartoon host bottom-frame — a built stage, not a screen recording
- [spideyyy-agent review] Giant kinetic numbers (1,000,000,000 repos, 225,000,000 developers, 124,000,000 Actions jobs/day) with selection-box keyword highlights; profile/PR cards are stylised recreations with flat vector styling, not raw screenshots
- Picture: Scale beat: three giant numbers land one by one — 1B repositories, 225M developers (avatar grid), 124M Actions jobs a day — each with a selection-boxed keyword. Host reacts bottom-frame (thumbs-up, pointing).
- Text track (text in the picture/bottom): GitHub
- Text track (text in the picture/middle): billionrepositories / O / developers,
- Text track (text in the picture/middle): 1,000,000,000 / repositories / DOOR / 225,585
- Text track (text in the picture/middle): torvalds/linux / Public / Linuxkernel source tree / Ines Okafor
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#3 00:07.967–00:12.967 · screen recording / screenshot; brings in real material (screen recording)</summary>

![shot_003](shots/shot_003.jpg)

- Probabilities: screen recording / screenshot 49%, 3D render 19%, code / template render 17%（fused_agent）
- Material: the user's real material: screen recording
- OCR reads 7 lines of small text: the frame holds a UI / document screenshot
- Rendered texture: 38% flat colour blocks, 95% of pixels use only 26 colours, 34% axis-aligned edges
- Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.14) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Same built white stage + nav + host as shot 2; terminal window, PR checks card and CI test card are flat recreations with uniform type and no OS chrome
- [spideyyy-agent review] No mouse cursor, no real screen texture
- Picture: One push's journey: a git push in a terminal window, then the PR checks card (Fix double-booked seats on the 7:40 ferry #482) and CI test results. Host points at the cards.
- Text track (text in the picture/middle): one / O / GitHub / GitHub checks
- Text track (text in the picture/middle): FRONT / STORAGE / APP / ACTIONS
- Text track (text in the picture/middle): TerminalShellEdit View / Window / Tue 3 Nov 14:02 / ines—booking-api—zsh
- Text track (text in the picture/middle): ines@mbp booking-api %git commit -m"Fix  / edseatsonthe7:40ferry" / [fix-seat-hold a3f9c1e] Fix double-booke / e7:40ferry
- Remake: Screen recording / screenshot: rebuild from a real screen recording or web screenshot; real material the user must supply: screen recording (whole frame)

</details>

<details><summary>#4 00:12.967–00:30.900 · code / template render</summary>

![shot_004](shots/shot_004.jpg)

- Probabilities: code / template render 75%, screen recording / screenshot 14%, 3D render 3%（fused_agent）
- Material: rendered by the creator
- OCR reads 5 lines of small text: the frame holds a UI / document screenshot
- Rendered texture: 40% flat colour blocks, 95% of pixels use only 16 colours, 40% axis-aligned edges
- 96% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- [spideyyy-agent review] Black code stage; load-balancer and server-rack diagrams are flat vector with mono labels; kinetic captions 'First,', 'It hits the load balancers,', "GitHub's login" with selection-box keywords
- [spideyyy-agent review] No real footage anywhere in the shot
- Picture: Pipeline node 1 (FRONT DOOR): the push hits the load balancers, then GitHub login (ines-okafor / kestrelferry/booking-api) and branch-protection rules. Host points up. Longest shot (17.9s) — the diagram moves instead of cutting.
- Text track (text in the picture/middle): O / FRONT / STORAGE / APP
- Text track (text in the picture/middle): kestrelferry/ / booking-api / main / fix-seat-hold
- Text track (text in the picture/middle): ines-okafor / local / a3f9c1e / MacBookPro
- Text track (text in the picture/middle): main / ines-okafor / fix-seat-hold / local
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#5 00:30.900–00:44.067 · code / template render</summary>

![shot_005](shots/shot_005.jpg)

- Probabilities: code / template render 75%, screen recording / screenshot 14%, 3D render 3%（fused_agent）
- Material: rendered by the creator
- OCR reads 5 lines of small text: the frame holds a UI / document screenshot
- Rendered texture: 32% flat colour blocks, 95% of pixels use only 27 colours, 52% axis-aligned edges
- 96% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- [spideyyy-agent review] White code stage; Spokes server-rack diagrams are identical flat vector modules (5 copies, 'live on just one', 'on five different machines'), counters and mono labels
- [spideyyy-agent review] Stage flips white after the black shot 4 — a solid-to-solid pattern interrupt
- Picture: Pipeline node 2 (STORAGE): Spokes git storage — one app lives on just one machine, then five copies on five different machines. Host: arms crossed, hand-up stop, waving.
- Text track (text in the picture/middle): FRONT / STORAGE / APP / ACTIONS
- Text track (text in the picture/middle): ines-okafor pushed1commit to / fix-seat-hold inkestreLferry/booking-api / a3f9c1e Fix double-booked seatsonthe7:40 / 3.51n
- Text track (text in the picture/middle): S/MZLW2K91A / MODEL SD35-SAS / S/N ZLW2K91A / kestrelferry/booking-api
- Text track (text in the picture/middle): kestrelferry/booking-api / fix-seat-hold a3f9c1e / fix-seat-hold a3f9cle / ix-seat-hold a3f9cle
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#6 00:44.067–00:51.333 · code / template render; brings in real material (screen recording)</summary>

![shot_006](shots/shot_006.jpg)

- Probabilities: code / template render 68%, screen recording / screenshot 20%, 3D render 3%（fused_agent）
- Material: mixed (includes real material): screen recording
  - screen recording: a light UI panel holding 16 text items (16 of them small type)
- Motion beats within the shot: 45.37s, 47.27s
- OCR reads 6 lines of small text: the frame holds a UI / document screenshot
- Rendered texture: 32% flat colour blocks, 95% of pixels use only 29 colours, 45% axis-aligned edges
- [spideyyy-agent review] White code stage; repo/branch cards and Spokes racks are flat recreations; a gold padlock prop appears in the host's hand — a drawn prop, not a photo
- [spideyyy-agent review] Nav nodes fill green left to right as the pipeline advances
- Picture: Pipeline node 3 (APP): so the website all sees the whole repository — main branch, Spokes 2 of 5 / 3 of 5, branch protection. Host holds a gold padlock prop.
- Text track (text in the picture/middle): 5 / FRONT / STORAGE / APP
- Text track (text in the picture/middle): github.com/kestrelferry/booking-api / kestrelferry/booking-api / fix-seat-hold / main
- Text track (text in the picture/middle): ines-okaforFixdouble-bookedseatsonthe7:4 / a3f9c1e / api.github.com / kestrelferry/booking-api
- Text track (text in the picture/middle): GET/repos/kestrelferry/booking-api/branc / "name":"fix-seat-hoLd", / "commit":{"sha":"a3f9c1e" / "name":"fix-seat-hold",
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed; real material the user must supply: screen recording (part of the frame x10% y35% w81% h33%)

</details>

<details><summary>#7 00:51.333–01:06.633 · code / template render</summary>

![shot_007](shots/shot_007.jpg)

- Probabilities: code / template render 61%, screen recording / screenshot 21%, 3D render 6%（fused_agent）
- Material: rendered by the creator
- OCR reads 5 lines of small text: the frame holds a UI / document screenshot
- Rendered texture: 42% flat colour blocks, 95% of pixels use only 12 colours, 24% axis-aligned edges
- Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.04) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Black code stage; webhook delivery card and Rails code card are flat recreations with mono type; '60+ jobs per push' label top-right
- [spideyyy-agent review] Host poses change per beat (pointing, hand on chest, thumbs-up)
- Picture: Pipeline node 4 (ACTIONS): webhooks — 'Then, webhooks posts on its...' — recent-deliveries card, Rails code card, workflow-run card. Host thumbs-up.
- Text track (text in the picture/middle): O / FRONT / STORAGE / APP
- Text track (text in the picture/middle): ines-okafor pushed 1 commit to / justnow / fix-seat-hold in kestrelferry/booking-ap / ines-okafor pushed 1commit to
- Text track (text in the picture/middle): a3f9c1eFixdouble-bookedseatsonthe7:40fer / ines-okaforpushed 1committo / justnow / fix-seat-hold in kestrelferry/booking-ap
- Text track (text in the picture/middle): a3f9c1eFixdouble-booked seatson the7:40f / a3f9c1eFixdouble-bookedseatsonthe7:40fer / Appsareinstalledfromconfigfiles / GitHubPagesarepublished
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#8 01:06.633–01:11.233 · code / template render; brings in real material (screen recording)</summary>

![shot_008](shots/shot_008.jpg)

- Probabilities: code / template render 68%, screen recording / screenshot 18%, 3D render 4%（fused_agent）
- Material: mixed (includes real material): screen recording
  - screen recording: a light UI panel holding 22 text items (22 of them small type)
- Motion beats within the shot: 67.83s
- OCR reads 6 lines of small text: the frame holds a UI / document screenshot
- Rendered texture: 40% flat colour blocks, 95% of pixels use only 24 colours, 34% axis-aligned edges
- Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.07) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] White code stage; workflow YAML file and test-runner cards are flat recreations with avatar + 'test' pills; kinetic caption 'so it can never touch anyone else's.' with selection-boxed 'else's.'
- [spideyyy-agent review] No real screen pixels
- Picture: Pipeline node 4 continued: a workflow — booking-api ci.yml steps, test runners (Run npm test, Run cargo test) in parallel, so a bad push can never touch anyone else's code. Host: both thumbs up.
- Text track (text in the picture/middle): 0-0 / FRONT / STORAGE / APP
- Text track (text in the picture/middle): 1workflowrun / EventStatusBranchActor / Fixdouble-bookedseatsonthe7:40ferry / 4S
- Text track (text in the picture/middle): Cl#214:Commit a3f9c1epushedbyines-okafor / fix-seat-hold / Run details / 。ci.yml
- Text track (text in the picture/middle): kestrelferry/booking-api / Actions / CI / Cancelworkflow
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed; real material the user must supply: screen recording (part of the frame x8% y33% w83% h34%)

</details>

<details><summary>#9 01:11.233–01:27.400 · code / template render; brings in real material (screen recording)</summary>

![shot_009](shots/shot_009.jpg)

- Probabilities: code / template render 74%, screen recording / screenshot 16%, 3D render 3%（fused_agent）
- Material: mixed (includes real material): screen recording
  - screen recording: a light UI panel holding 20 text items (20 of them small type)
- Motion beats within the shot: 75.80s
- OCR reads 6 lines of small text: the frame holds a UI / document screenshot
- Rendered texture: 42% flat colour blocks, 95% of pixels use only 20 colours, 43% axis-aligned edges
- 96% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- [spideyyy-agent review] White code stage; runner machine card (ubuntu-latest, 2 CPU, 8 GB RAM) and job-step checklist are flat vector; 'Every / Inside / runs each step' kinetic captions
- [spideyyy-agent review] Host hand-on-chin thinking pose
- Picture: Pipeline node 4 continued: every job runs on a fresh machine — 'Inside runs each step' — runner setup, checkout, npm test, complete job. Host thinking pose.
- Text track (text in the picture/middle): FRONT / STORAGE / APP / ACTIONS
- Text track (text in the picture/middle): Set up job / Run actions/checkout@ev7 / Run npn test / Conplete job
- Text track (text in the picture/middle): ubuntu-latest / 2 CPU - 8 6B RA - 14 GB SS0  / Set up job / Run actions/checkout@v7
- Text track (text in the picture/middle): ORun npm test / Runnpmtest / Complete job / Conplete job
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed; real material the user must supply: screen recording (part of the frame x8% y33% w83% h36%)

</details>

<details><summary>#10 01:27.400–01:34.000 · code / template render</summary>

![shot_010](shots/shot_010.jpg)

- Probabilities: code / template render 76%, screen recording / screenshot 14%, 3D render 3%（fused_agent）
- Material: rendered by the creator
- Motion beats within the shot: 90.73s
- OCR reads 5 lines of small text: the frame holds a UI / document screenshot
- Rendered texture: 43% flat colour blocks, 95% of pixels use only 20 colours, 46% axis-aligned edges
- 96% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- [spideyyy-agent review] White code stage; architecture recap panel (FRONT DOOR / babeld / Spokes / Kafka / runners) is the same flat vector system as shots 4-6
- [spideyyy-agent review] Kinetic captions 'five copies that vote', 'one app that fans it out', 'and a fresh machine for every job'
- Picture: Recap beat: 'So GitHub is five copies that vote, one app that fans it out, and a fresh machine for every job.' The whole pipeline diagram reassembles. Host pointing, waving.
- Text track (text in the picture/middle): FRONT / STORAGE / APP / ACTIONS
- Text track (text in the picture/middle): ines-okafor / HAProxy / kestrelferry/booking-api / fix-seat-hold
- Text track (text in the picture/middle): a3f9c1e / cLone / gitauth- / oa3f9c1e
- Text track (text in the picture/middle): STORAGE / APP / 9c41d0b / a3f9c1e
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#11 01:34.000–02:01.267 · code / template render</summary>

![shot_011](shots/shot_011.jpg)

- Probabilities: code / template render 68%, screen recording / screenshot 18%, 3D render 3%（fused_agent）
- Material: rendered by the creator
- Motion beats within the shot: 106.00s, 110.43s
- OCR reads 6 lines of small text: the frame holds a UI / document screenshot
- Rendered texture: 37% flat colour blocks, 95% of pixels use only 19 colours, 31% axis-aligned edges
- [spideyyy-agent review] Black code stage; Spokes GitHub-data-center vs Microsoft-Azure racks, '17.9' counter and lock icons are flat vector; '25 ms round trip' label
- [spideyyy-agent review] Host: both-hands-up shock, peace sign, wiping sweat — the most expressive poses in the video
- Picture: The failure mode: 'But — and pushes hit 17.9 ... sit in ...' — Spokes copies sit in GitHub data center and Microsoft Azure; the 25 ms round-trip beat. Host wipes sweat.
- Text track (text in the picture/middle): keeps / keeps going down, / O / in nine
- Text track (text in the picture/middle): FRONT / STORAGE / APP / ACTIONS
- Text track (text in the picture/middle): 2026 / 57 / 52 / 40%+
- Text track (text in the picture/middle): JAN / FEB / MAR / APR
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#12 02:01.267–02:05.933 · code / template render; brings in real material (screen recording)</summary>

![shot_012](shots/shot_012.jpg)

- Probabilities: code / template render 53%, screen recording / screenshot 28%, 3D render 8%（fused_agent）
- Material: mixed (includes real material): screen recording
  - screen recording: a light UI panel holding 11 text items (11 of them small type)
- Rendered texture: 37% flat colour blocks, 95% of pixels use only 35 colours, 37% axis-aligned edges
- [spideyyy-agent review] White code stage + host as before, but the first frame embeds a real Instagram phone screenshot (@speedy_devv profile, 'How does GitHub really work und...', Follow button) — real app UI pixels inside a phone frame
- [spideyyy-agent review] Share sheet (Minjun, Priya, Callum) and Actions queue cards are flat recreations
- Picture: CTA: 'Follow and share it — whose Actions are stuck in the queue.' Real Instagram profile screenshot in a phone frame, share sheet, then the stuck Actions queue (Fix timezone offset bug, 14:02 Queued). Host holds a gold hourglass prop and points.
- Text track (text in the picture/middle): breakdowns, / with the / stuck in the / stuck in the queue.
- Text track (text in the picture/middle): FRONT / STORAGE / APP / ACTIONS
- Text track (text in the picture/middle): Spokes / WITCH / Code / Issues
- Text track (text in the picture/middle): GitHubdatacenter / MicrosoftAzure / speedy_devv / Following
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed; real material the user must supply: screen recording (part of the frame x15% y33% w71% h36%)

</details>

### Metadata clues

- Encoder: `Lavf62.12.102`

### Notes

- Deterministic forensics is reliable on motion, whole-frame pan/zoom, rendered texture and 24→30 fps conversion; telling live action from AI from 3D relies on the VLM and human review.
- Platform transcoding usually strips metadata; missing metadata proves nothing.
- The full data is in `breakdown.json`; agents read the compact view with `rea-video summary`.
