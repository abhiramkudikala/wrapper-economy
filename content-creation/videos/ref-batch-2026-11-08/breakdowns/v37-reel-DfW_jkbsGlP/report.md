# Video breakdown: reel-DfW_jkbsGlP.mp4

## SINGLE biggest strength: THE COUNTER IS THE PROOF — AND THE CTA IS SHOWN, NOT SPOKEN

**What it is:** Nintendo shut down 2 emulators (Yuzu, Ryujinx — GitHub 404s on screen). A community built its own: **nxnative**, a Switch emulator that runs on an iPhone. 3,593 likes, **1,669 comments** — the most-discussed video of the four, and the only one that is a *news/community* story, not an "under the hood" pipeline walkthrough.

**1. The proof numbers are alive, not printed.** Three live counters do the persuading:
- The GitHub star count **ticks up on screen** — 0 → 9.2k → 10.5k in shot 5 (2 seconds), then 10,531 → 10,535 → 10,540 across shot 10 (19.8s). The counter IS the scene; the viewer watches adoption happen.
- The game library is a **mosaic that counts itself** — 113 → 115 game covers fill the frame while the giant "115" lands (shot 7–8).
- The performance claim is a **side-by-side comparison, not a sentence** — 60 fps every vsync vs 30 fps every 2nd vsync, Switch vs iPhone (shot 7).
- Same device as v35/v36 (giant number as proof), but here the number *moves* — a static "10.5k stars" would be a claim; a ticking counter is evidence.

**2. No persistent nav — and it doesn't need one.** v35 (5-node pipeline) and v36 (6-node + live charges counter) both navigate a *system*. v37 navigates a *story*: hook (Nintendo + community) → question ("But how is that even possible on…", 10.4s) → explainer (emulator, chip, svc #0x21) → the project (nxnative) → proof (30/60 fps, 115 games) → the twist (Nintendo shut down) → the workaround (one-click installer, free, iPhone 15, App Store) → CTA. Continuity comes from the recurring star counter and the returning repo card, not a nav bar. **Rule to take: a nav device belongs to system-explainers; a news/community story is carried by a recurring proof object instead.**

**3. The CTA is demonstrated on screen — the comment-to-DM mechanic as social proof.** The final shot is a **real Instagram DM screenshot**: @speedy_devv, "Replied to your comment SWITCH", "Here you go", both repo links (seedds/nxnative 10.5k, ly05010419/MacNativeGames 6.7k). The CTA isn't just spoken — the viewer sees the reply arriving. That's why 1,669 comments: the video proves the comment gets answered.
- ⚠️ **Promise-rule flag (do NOT copy the tactic):** "Comment 'SWITCH'" is a comment-to-DM promise. Until ManyChat is live, we do NOT use comment-to-DM CTAs. What we CAN take is the *grammar*: show the proof of the promise on screen, not just the promise itself.

**4. The stage itself tells the story's turn.** White stage for the explainer, black for the hook/closer — and the white stage **darkens to grey exactly on "Nintendo shut down"** (shot 8 last frame, shot 10 last frames). A tonal shift, not a new stage: bad news gets a darker room. Same static-solid-background rule as the other videos, used as an emotional dial.

**5. Real footage, embedded — never faked.** Mario Kart and Zelda gameplay pixels play on the screens of 3D-rendered devices; real iPhone teardown photos (logic board, NVIDIA chip) sit on the code stage; the final DM is a real app screenshot. The rule from v35/v36 holds: the object on screen is the real thing, the stage around it is code.

**6. The hook has no host.** The first 10.4 seconds show only the Switch, the community avatar cloud, and a floating game card — the host appears from shot 2. The hero object opens the video; the presenter arrives after the question is planted. (Hold-the-reveal's cousin: the *presenter* is held back, not just the answer.)

**7. Host pose-set keeps growing.** New poses vs v35/v36: **flexing (both arms up)**, hands on cheeks (shock), hand over mouth, facepalm/wiping sweat, drinking from a mug, holding keys, holding a game disc, shrug, open palm. ~16 poses now. The host reacts to each number and each twist — the body is the punctuation.

**Numbers:** 11 shots, 11.17s average, 4.9 cuts/min (cut×8, dissolve×2 — the only dissolves in the set, both on the bad-news beat); 141 SFX (132 on text/sticker pops); 302 subtitle lines; voice 77% of duration (per audio forensics, TTS); no music bed. Verdict: code 70% + 3D 30%. Confidence 0.83 after eye review (11/11 shots, 3 re-judged: 005, 009, 011 cg_3d→code_render).

**Honest gaps:** the tool's "real material 19.8s screen recording" is its count — by eye, the genuinely real material is the gameplay footage on device screens, the teardown photos, and the final DM screenshot; the 3D/code split on shots 1, 2, 4, 7 is genuinely mixed (3D devices on a code stage with real footage inside them — my labels are ~0.5/0.5 judgement calls); the one "animated sticker/GIF" persistent layer (74.4–91.7s) was not identified by eye — flagged, not confirmed; voice TTS per forensics, unconfirmed.

---

**Verdict**: Mixed production: code / template render 70% + 3D render 30%; overlays: animated sticker / GIF, styled text, text labels, static graphics, subtitles (composited in code / an editor); real material used: screen recording (19.8s); audio: voice + 141 sound effects; packaging: 302 subtitle lines, styled text ×1, text labels ×118, stickers / GIFs ×2, 132 sound effects land on text / sticker pops

- 122.867s · 1080×1920 · 30.0fps · 9:16; 11 shots, 11.17s average; transitions: cut×8, dissolve×2
- Confidence (duration-weighted) 83%; decided by: deterministic forensics + agent image review; spideyyy-agent reviewed 11/11 shots by eye; merged into the verdict
- Remake: 4 3D render shots → 4 generation units, 4 Seedance 2.5 calls; code render / screen capture 7 shots → 1 code project (3 parts) (see “Remake plan”)

<!--mix-->

| Base picture | Duration | Share |
|---|---|---|
| code / template render | 86.03s | 70% |
| 3D render | 36.83s | 30% |

![storyboard](storyboard.jpg)

## Content and structure

- No whole-video summary (needs the VLM or an agent watching the full video); subtitle text is under “Packaging layer”

## Cast, scenes and props

For the remake, give every character one reference image (`@image`) used across all generation units and copy the look below into the first-frame prompts, so the character stays the same from shot to shot.

| Id | Name | Kind | Look | Role | Voice | Shots |
|---|---|---|---|---|---|---|
| A | Host | other | Young man, brown hair, green mirrored visor sunglasses, red t-shirt; ~16 poses: thumbs-up, pointing up, arms crossed, hand-up stop, waving, hand on chest, hand on chin (thinking), peace sign, both index fingers up, scratching head, shrugging, flexing (both arms up), hands on cheeks (shock), hand ove | Presenter/reactor — stands bottom-frame in nearly every shot (absent from the ho | Male voice-over, calm teacher pace (TTS per audio forensics) | — |

**Scenes**

| Scene | Where | When | Set / light | Shots |
|---|---|---|---|---|
| S1 | White solid stage | shots 2, 3, 5, 6, 7, 8, 10 | — | — |
| S2 | Black solid stage | shots 1, 4, 9, 11 | — | — |
| S3 | Grey stage (bad-news beat) | shot 8 (last frame), shot 10 (last frame | — | — |

## Sound

![audio](audio.png)

- loudness -16.7 dBFS, peak -0.8 dBFS; sound runs across cuts, laid in post as one bed (background changes 12.2dB at cuts vs 21.7dB within shots)
- Sources: Video type: voice-over / talking head + music → voice: TTS voice-over; SFX: added in post from an SFX library / editor (leaning, to confirm)

**Voice**

- 62% of the duration; pitch about 107.0Hz (male-leaning); sung
- Source: TTS voice-over (tts 64%, human_recording 27%, ai_video_native 9%)
  - Voice and background sound run across cuts: the voice-over was laid on separately in post (TTS or a human voice-over)
- Remake: capsule-cinema DoubaoTTSTool / UniversalTTSTool (or a MiniMax cloned voice); use duration-controlled TTS when it must fit the original time window

**Music**

- No sustained music bed detected

**Sound effects** (141)

<details><summary>all 60 sound effects</summary>

| Time | Type | Description | On screen | Basis |
|---|---|---|---|---|
| 0.46s | ding | text label "doesn't" appears | subtitle "OSWITCH" appears | deterministic_anchored |
| 1.08s | whoosh | text label "its" appears | text label "its" appears | deterministic_anchored |
| 1.56s | ding | text label "outside" appears | text label "outside" appears | deterministic_anchored |
| 1.94s | whoosh | text label "outside" appears | text label "outside" appears | deterministic_anchored |
| 3.39s | ding | text label "4nd" appears | text label "4nd" appears | deterministic_anchored |
| 3.84s | pop | — | — | signal candidate (low confidence) |
| 4.17s | ding | text label "directly" appears | text label "directly" appears | deterministic_anchored |
| 5.54s | whoosh | text label "Zelda," appears | text label "Zelda," appears | deterministic_anchored |
| 7.06s | pop | text label "Animal Crossing." appears | text label "Animal Crossing." appears | deterministic_anchored |
| 8.21s | ding | text label "They now run" appears | text label "They now run" appears | deterministic_anchored |
| 10.23s | ding | — | cut | signal candidate (low confidence) |
| 11.60s | ding | text label "On a phone?" appears | text label "On a phone?" appears | deterministic_anchored |
| 12.85s | ding | — | text label "An emulator" appears | signal candidate (low confidence) |
| 13.87s | pop | — | text label "pretends" appears | signal candidate (low confidence) |
| 14.40s | ding | text label "to be the" appears | text label "to be the" appears | deterministic_anchored |
| 14.66s | ding | text label "and" appears | text label "NINTENDO" appears | deterministic_anchored |
| 15.16s | ding | text label "and" appears | text label "and" appears | deterministic_anchored |
| 15.84s | ding | text label "main+0x185a4clre" appears | subtitle "main+0x1859c cmp" appears | deterministic_anchored |
| 16.34s | ding | text label "sound sonido" appears | subtitle "main+0x185a0 mai" appears | deterministic_anchored |
| 17.01s | ding | — | text label "On an iPhone," appears | signal candidate (low confidence) |
| 18.30s | ding | text label "that's slow," appears | text label "that's slow," appears | deterministic_anchored |
| 20.60s | pop | text label "create" appears | text label "create" appears | deterministic_anchored |
| 23.37s | whoosh | text label "translated." appears | text label "translated." appears | deterministic_anchored |
| 24.17s | pop | text label "Remember" appears | text label "Remember" appears | deterministic_anchored |
| 24.51s | ding | text label "PS5" appears | text label "PS5" appears | deterministic_anchored |
| 25.09s | ding | text label "running on a Pc?" appears | text label "running on a Pc?" appears | deterministic_anchored |
| 26.57s | ding | text label "trick." appears | text label "trick." appears | deterministic_anchored |
| 26.81s | pop | — | — | signal candidate (low confidence) |
| 28.33s | pop | text label "BATTERY" appears | subtitle "arm" appears | deterministic_anchored |
| 28.65s | pop | text label "made byiNvidia." appears | text label "made byiNvidia." appears | deterministic_anchored |
| 30.13s | ding | text label "10o" appears | text label "10o" appears | deterministic_anchored |
| 30.81s | ding | text label "517d5f88" appears | text label "517d5f88" appears | deterministic_anchored |
| 31.03s | pop | — | — | signal candidate (low confidence) |
| 31.34s | pop | — | text label "517d5f88" appears | signal candidate (low confidence) |
| 32.31s | pop | text label "Same" appears | text label "Same" appears | deterministic_anchored |
| 33.34s | ding | — | text label "cmp w15，w18" appears | signal candidate (low confidence) |
| 34.90s | pop | — | text label "b.eq 0x181fc" appears | signal candidate (low confidence) |
| 36.03s | pop | text label "What's" appears | text label "What's" appears | deterministic_anchored |
| 38.33s | whoosh | text label "around thegame." appears | text label "around thegame." appears | deterministic_anchored |
| 39.40s | pop | text label "Your" appears | text label "progress," appears | deterministic_anchored |
| 40.84s | ding | text label "controller:" appears | text label "controller:" appears | deterministic_anchored |
| 41.60s | ding | — | text label "Progress saved." appears | signal candidate (low confidence) |
| 41.90s | typing | — | — | signal candidate (low confidence) |
| 42.05s | ding | — | — | signal candidate (low confidence) |
| 42.47s | ding | — | subtitle "nn::fs::Commit" appears | signal candidate (low confidence) |
| 43.46s | ding | text label "And every image" appears | text label "And every image" appears | deterministic_anchored |
| 46.15s | whoosh | text label "called shaders," appears | text label "called shaders," appears | deterministic_anchored |
| 47.23s | whoosh | text label "NVN" appears | subtitle "NVN" appears | deterministic_anchored |
| 47.60s | ding | text label "NVN" appears | text label "NVN" appears | deterministic_anchored |
| 48.09s | whoosh | text label "language." appears | text label "language." appears | deterministic_anchored |
| 48.72s | pop | text label "Your iPhone" appears | text label "understands" appears | deterministic_anchored |
| 49.08s | pop | text label "NVN NVN NVN" appears | subtitle "NVN" appears | deterministic_anchored |
| 49.87s | ding | text label "nxnative" appears | text label "nxnative" appears | deterministic_anchored |
| 50.07s | pop | text label "of it." appears | text label "of it." appears | deterministic_anchored |
| 52.15s | pop | text label "before you insta" appears | text label "before you insta" appears | deterministic_anchored |
| 53.20s | pop | text label "rewrites" appears | text label "rewrites" appears | deterministic_anchored |
| 54.30s | pop | text label "where the game" appears | text label "where the game" appears | deterministic_anchored |
| 56.38s | whoosh | text label "with its own" appears | text label "with its own" appears | deterministic_anchored |
| 56.55s | ding | text label "StandsinfortheHo" appears | text label "StandsinfortheHo" appears | deterministic_anchored |
| 57.16s | whoosh | text label "oftheSwitch's" appears | text label "oftheSwitch's" appears | deterministic_anchored |

</details>

- Source: added in post from an SFX library / editor (library_editor 57%, ai_native 29%, live_sync 14%)
  - Cartoon SFX in 3D / animated videos are also often procedurally synthesised or added from a library (e.g. the capsule-cinema plush recipe synthesises them)
- Remake: Place by timestamp: capsule-cinema SoundEffectsTool / an SFX library, or synthesise procedurally like the plush recipe (pitched to the music key)

- Separated stems: `stems/original.wav` (original), `stems/vocals.wav` (dry voice; transient sound effects land here too), `stems/music.wav` (music + ambience)
<!--stems-->

## Camera, lighting and editing

- Visual style: Code-rendered flat-vector explainer on clean solid stages (white/black flip per beat, grey for the bad-news beat); one persistent 2D cartoon host bottom-frame; NO persistent nav this time — instead li
- Framing: shot size medium close-up 100%; subject is the in-focus region (no face; shot size is an estimate)
- Camera: fixed camera (tripod / mount / on the desk) 66%, handheld 27%, moving camera (gimbal / handheld pan) 7%
- Lighting: night / low-light ambient, no dedicated fill. Key light frontal (from the camera side; both sides of the subject about equally bright), at subject height; lighting ratio about 1.2:1 (0.2 stops); soft light (wide lit-to-shadow ramp); colour temperature cool (daylight / cool-white LED); background clearly blurred (shallow depth of field / portrait mode)
- (not live footage: the above describes the light in the picture, for generation prompts, not a shooting plan)
- Grade: natural (close to the original colours); normal saturation, normal contrast, normal blacks, overall cool
- Editing: 4.9 cuts per minute, 11.17s average shot; no live-action shots

<details><summary>Per-item measurements and image readings (9)</summary>

| Aspect | Item | Verdict | Sources |
|---|---|---|---|
| Framing | shot size | medium close-up | measured |
| Camera | camera support | fixed camera (tripod / mount / on the desk) | measured |
| Camera | set-ups / locations | No camera — fully code-rendered stage with 3D-rendered devices, real game footage on device screens, and real teardown photos composited in; fixed 9:16 composition with diagram middle, host bottom. | agent review |
| Camera | likely gear | None — built in code (getkeyframes.com per creator bio/captions). | agent review |
| Lighting | soft / hard | soft light (wide lit-to-shadow ramp) | measured |
| Lighting | colour temperature | cool (daylight / cool-white LED) | measured |
| Lighting | overall lighting | No lighting — flat vector; the 3D devices have baked-in studio shading; game footage and teardown photos have their own light. | agent review |
| Grade | colour grade | natural (close to the original colours) | measured |
| Grade | overall grade | Natural/flat: white stage, black stage, grey bad-news stage, blue selection boxes, red host shirt; game footage and teardown photos carry their own colour; no film grade. | agent review |

</details>

- Note: lighting ratio, soft / hard, colour temperature and shot size are measured on the subject's pixels (the face when there is one, otherwise the in-focus region, which is an estimate); platform transcodes crush the shadows, so hardness and fill read conservative; camera angle, light source, catchlight and rim light follow the image readers. Where measurement and readers disagree, both are listed.

## Packaging layer (subtitles / styled text / stickers / sound-effect hits)

- 302 subtitle lines (bottom/middle, up to 6 rows): white text, line height 2.1%; entrance: hard in×194, scale pop×31, type-on×17, slide in×15, fade in×8; keywords change colour as they are spoken
- styled text ×5 (multi-colour / gradient, thick outline, pop-in entrance, yellow fill): "x86-64", "9:41", "16", "30", "Yourcollection"
- text label ×364 (15 of them follow an object): "Nintendo", "CSWITCH", "doesn't", "MARIOKNRT", "SWITCH", "Animal" …
- Stickers / GIFs: animated sticker / GIF ×2
- SFX hits on: text label in ×116, subtitle in ×14, cut ×1, styled text in ×1, sticker out ×1
- Placed by spoken line ×2 (with new wording they follow the line, not the old second): text label "frames" → 0.2s into "60fps(30ontheSwitc", on "ames", text label "wheretheSwitch" → 1.2s into "60fps(30ontheSwitc", on "theswitch"
- 1 persistent layers (unchanged across cuts: lay each on once for its span, not per shot): animated sticker / GIF 74.4–91.7s
- Exports: `packaging/subtitles.srt`, `packaging/overlays.ass`, `packaging/timeline.json` (SRT is the subtitle timeline; ASS carries colour, outline, position and entrance animation, swap in the original font; timeline.json is the full timeline)

<details><summary>text timeline (120 rows)</summary>

| Time | Kind | Text | Style | In / out | SFX |
|---|---|---|---|---|---|
| 0.00–0.90s | text label | Nintendo | white text, black outline, line height 3.7% (about 70px) | hard out | — |
| 0.00–1.60s | text label | CSWITCH | red text, red outline, red box, keywords highlighted in white, line height 3.8% (about 74px) |  (bounces / changes colour midway) | — |
| 0.00–1.70s | subtitle | ZELDA | white text, cyan box, line height 3.6% (about 70px) | fade out (bounces / changes colour midway) | — |
| 0.40–0.90s | text label | doesn't | grey text, line height 3.6% (about 69px) | type-on / hard out | — |
| 0.50–1.10s | subtitle | OSWITCH | red text, line height 2.0% (about 39px) | hard in | ding |
| 0.50–2.40s | subtitle | OSWITCH | red text, red outline, black box, keywords highlighted in grey, line height 2.5% (about 48px) | slide in / fade out | — |
| 0.50–0.70s | text label | MARIOKNRT | grey text, line height 2.0% (about 39px) | hard in / hard out | — |
| 0.50–1.60s | text label | SWITCH | red text, red outline, line height 4.5% (about 87px) | hard in / fade out | — |
| 0.50–1.60s | text label | Animal | orange text, line height 2.0% (about 39px) | pop / shrink out (bounces / changes colour midway) | — |
| 0.50–1.60s | subtitle | Crossing | black text, grey outline, line height 2.0% (about 39px) | pop / slide out (bounces / changes colour midway) | — |
| 0.90–1.10s | text label | games | white text, line height 2.9% (about 55px) | hard in / hard out | — |
| 1.00–1.10s | text label | its | grey text, line height 3.9% (about 75px) | hard out | whoosh |
| 1.00–1.10s | text label | CSWITCH | white text, red outline, black box, line height 3.1% (about 60px) | hard in / hard out | — |
| 1.00–2.20s | text label | INTENDO | red text, line height 1.9% (about 37px) | fade in / hard out (bounces / changes colour midway) | — |
| 1.00–1.10s | subtitle | CSWITCH | red text, line height 2.3% (about 44px) | hard in / hard out | — |
| 1.00–1.10s | subtitle | EPIKMIN | green text, bold, line height 2.2% (about 42px) | hard in / hard out | — |
| 1.00–1.10s | subtitle | ZELDA | grey text, line height 1.5% (about 28px) | hard in / hard out | — |
| 1.00–1.10s | text label | CSWITCH | red text, red outline, line height 2.7% (about 52px) | hard in / hard out | — |
| 1.00–1.80s | subtitle | OSWITCH | red text, red outline, keywords highlighted in grey, line height 2.9% (about 55px) | slide in / fade out | — |
| 1.00–1.70s | subtitle | METROID | brown text, line height 2.4% (about 46px) | slide in / hard out | — |
| 1.00–1.20s | text label | NINTENDO | red text, line height 2.1% (about 41px) | hard in | — |
| 1.00–2.00s | text label | AINTENDO | red text, red outline, keywords highlighted in red, line height 2.8% (about 53px) | pop / hard out | — |
| 1.00–1.60s | text label | CSWITCH | red text, black box, line height 2.3% (about 43px) | pop / fade out | — |
| 1.00–1.60s | text label | D | red text, bold, line height 0.9% (about 17px) | hard in / fade out | — |
| 1.00–1.60s | text label | HADES | grey text, line height 1.6% (about 31px) | pop / fade out | — |
| 1.00–2.10s | text label · follows an object | OSWITCH | red text, red outline, keywords highlighted in black, line height 2.9% (about 55px) | pop (bounces / changes colour midway) | — |
| 1.50–1.70s | text label | outside | grey text, grey outline, line height 3.4% (about 65px) | hard in / hard out | ding |
| 1.50–1.60s | text label | aswire | red text, red outline, line height 1.9% (about 36px) | hard in / hard out | — |
| 1.50–1.60s | subtitle | SWITCH | red text, red outline, keywords highlighted in grey, line height 2.9% (about 55px) | hard in / hard out | — |
| 1.50–1.60s | subtitle | GSWITCH | red text, red outline, line height 2.4% (about 46px) | hard in / hard out | — |
| 1.50–1.60s | text label | SWITCH | red text, red outline, line height 3.2% (about 61px) | hard in / hard out | — |
| 1.50–1.60s | text label | CDSWITCH | red text, red outline, line height 2.3% (about 44px) | hard in / hard out | — |
| 1.50–1.70s | text label | OSWITCH | red text, red outline, line height 2.3% (about 45px) | hard in / hard out | — |
| 1.50–1.60s | text label | STARDEW | green text, grey outline, line height 2.3% (about 44px) | hard in / hard out | — |
| 1.50–1.60s | text label | CUPHEAC | yellow text, line height 1.6% (about 31px) | hard in / hard out | — |
| 1.50–1.60s | text label | Luigis | green text, line height 1.5% (about 28px) | hard in / hard out | — |
| 1.50–1.60s | text label | WALLEY | grey text, keywords highlighted in blue, line height 2.1% (about 41px) | hard in / hard out | — |
| 1.50–1.60s | text label | OSWITCH | red text, red outline, keywords highlighted in white, line height 2.3% (about 45px) | hard in / hard out | — |
| 1.90–2.10s | text label | outside | white text, black outline, line height 3.4% (about 65px) | hard in / hard out | whoosh |
| 1.90–3.20s | text label | Nintendo | white text, red outline, keywords highlighted in red, line height 7.8% (about 151px) | slide in / hard out | — |
| 2.40–3.30s | text label | Nintendo | red text, white outline, blue box, line height 8.1% (about 156px) | hard in / hard out | — |
| 2.90–3.20s | text label | So the | grey text, keywords highlighted in white, line height 3.9% (about 75px) | hard in / hard out | — |
| 3.40–3.70s | text label | 4nd | white text, line height 4.6% (about 89px) | hard in / hard out | ding |
| 4.10–4.30s | text label | directly | white text, black outline, line height 4.1% (about 78px) | hard in / fade out | ding |
| 4.10–4.50s | text label | put them] | grey text, line height 4.1% (about 79px) | hard in / hard out | — |
| 5.10–5.20s | text label | iPhone. | white text, black outline, line height 3.7% (about 70px) | hard in | — |
| 5.10–5.20s | subtitle | CSWITCH | white text, red box, line height 3.8% (about 72px) | hard in / hard out | — |
| 5.10–5.20s | subtitle | ZELDA | white text, cyan outline, cyan box, line height 3.0% (about 59px) | hard in / hard out | — |
| 5.60–6.20s | text label | Zelda, | white text, black outline, line height 4.3% (about 83px) | hard in | whoosh |
| 6.10–6.80s | text label | Mario Kart, | white text, black outline, line height 4.4% (about 84px) | slide out | — |
| 7.00–7.30s | text label | Animal Crossing.. | grey text, keywords highlighted in white, line height 5.4% (about 103px) | hard out | pop |
| 7.50–8.10s | text label | l | white text, line height 0.9% (about 17px) | hard in / fade out | — |
| 7.70–9.80s | subtitle | 9:41 | blue text, keywords highlighted in white, line height 1.3% (about 26px) | pop / shrink out (bounces / changes colour midway) | — |
| 8.10–8.30s | text label | They now run | grey text, keywords highlighted in white, line height 4.7% (about 90px) | hard in / hard out | ding |
| 8.60–8.80s | text label | on an iPhone, | white text, line height 4.3% (about 83px) | hard in / hard out | — |
| 9.20–9.80s | text label | like any other | white text, line height 4.2% (about 80px) | type-on / hard out | — |
| 10.50–11.00s | text label | Buthow | grey text, line height 4.8% (about 93px) | hard in / hard out | — |
| 11.30–12.70s | text label | even possible | black text, line height 3.8% (about 72px) | type-on / hard out | — |
| 11.30–12.00s | text label | OSWITCH | white text, red outline, line height 3.8% (about 74px) | fade in / hard out | — |
| 11.60–12.70s | text label | On a phone? | grey text, grey outline, line height 3.9% (about 74px) | type-on / hard out | ding |
| 12.80–12.90s | text label | An emulator | black text, line height 3.9% (about 75px) | hard in / hard out | ding |
| 14.80–18.00s | subtitle | SWITCH. | white text, line height 2.0% (about 39px) | hard in | — |
| 14.80–17.00s | subtitle · follows an object | main+0x185a4clrex | white text, black outline, line height 2.3% (about 44px) | pop / fade out (bounces / changes colour midway) | — |
| 14.80–16.00s | subtitle | main+0x1859c cmp w15, w17 | black text, line height 2.3% (about 44px) | pop / hard out (bounces / changes colour midway) | — |
| 14.80–15.50s | subtitle | main+0x185a0 b.eq 0x181fc | white text, line height 2.1% (about 40px) | pop / hard out | — |
| 15.90–16.00s | subtitle | main+0x1859c cmp w15, w17 | white text, line height 2.3% (about 44px) | hard in / hard out | ding |
| 16.40–16.50s | subtitle | main+0x185a0 ⏎ main+0x185a4clrex ⏎ main+ | black text, line height 2.0% (about 39px) | hard in / hard out | ding |
| 16.80–17.00s | subtitle | main+0x185a8 mov w0, w17 ⏎ main+0x185ac  | black text, keywords highlighted in white, line height 2.2% (about 42px) | hard in / hard out | — |
| 17.40–17.50s | subtitle | main+0x185ac Ldr x8,[x19， #0x10] ⏎ main+ | white text, line height 2.4% (about 45px) | hard in / hard out | — |
| 17.40–17.50s | subtitle | main+0x185b4 svc #0x21 ⏎ main+0x185b8cbn | black text, grey outline, line height 1.9% (about 37px) | hard in / hard out | — |
| 17.70–18.10s | subtitle | main+0x185b8 cbnz w0, 0x185e8 | grey text, keywords highlighted in white, line height 2.0% (about 39px) | hard in / hard out | — |
| 17.90–18.00s | subtitle | main+0x185bcLdr | grey text, keywords highlighted in white, line height 1.6% (about 30px) | hard in / hard out | — |
| 17.90–18.10s | subtitle | main+0x185c0 add w9， w9, #0x1 ⏎ main+0x1 | black text, white outline, line height 2.3% (about 44px) | hard in / hard out | — |
| 18.40–18.50s | subtitle | str w9，[sp，#0x2c] | white text, line height 2.2% (about 42px) | — | — |
| 18.40–18.50s | subtitle | main+0x185ccb.ne 0x185a8 | black text, white outline, line height 1.9% (about 37px) | hard in / hard out | — |
| 18.40–22.60s | subtitle · follows an object | main+0x185cc b.ne 0x185a8 ⏎ main+0x185d0 | black text, line height 2.0% (about 39px) | hard out | — |
| 18.90–22.60s | subtitle | SWITCH. | white text, line height 2.0% (about 39px) | hard in / hard out | — |
| 19.40–23.00s | subtitle | codepage | black text, line height 2.3% (about 44px) | hard in / hard out | — |
| 20.50–21.20s | subtitle | mprotecto | brown text, keywords highlighted in black, line height 2.0% (about 39px) | hard in / hard out | — |
| 21.50–22.60s | subtitle | mprotect of a code page failed （errno 13 | brown text, keywords highlighted in red, line height 2.2% (about 42px) | hard in / hard out | — |
| 23.00–26.20s | subtitle | main+0x185ccb.ne 0x185a8 ⏎ main+0x185d0  | black text, line height 2.1% (about 41px) | — | — |
| 24.10–26.70s | subtitle | speedy_devv | white text, line height 2.3% (about 44px) | hard in / hard out | — |
| 25.70–26.90s | subtitle | main+0x185cc b.ne 0x185a8 | white text, line height 2.0% (about 39px) | hard out | — |
| 25.70–26.90s | subtitle | main+0x185d8 Ldp x29, x30, [sp] | grey text, keywords highlighted in white, line height 2.7% (about 51px) | hard out | — |
| 26.60–26.80s | subtitle | AMD Zen 2 ·x86-64 | white text, line height 1.1% (about 21px) | hard in / hard out | — |
| 26.60–26.70s | subtitle | main+0x185d0 svc #0x21 | white text, line height 1.9% (about 37px) | hard in / hard out | — |
| 26.60–26.70s | subtitle | main+0x185d4 m0v w0,wzr | grey text, keywords highlighted in white, line height 1.9% (about 37px) | hard in / hard out | — |
| 27.60–36.50s | subtitle | nVIDIA | white text, black outline, line height 1.2% (about 24px) | type-on / hard out | — |
| 27.60–34.40s | subtitle | ADKB23201 | grey text, grey box, line height 0.9% (about 17px) | hard in / hard out | — |
| 28.20–31.30s | subtitle | arm | cyan text, line height 2.4% (about 46px) | slide in / hard out | pop |
| 28.70–31.50s | subtitle | NVIDIA | black text, line height 1.9% (about 36px) | pop / hard out | — |
| 30.20–31.50s | subtitle | arm | cyan text, line height 2.4% (about 46px) | type-on / hard out | — |
| 32.80–33.10s | subtitle | [x10] | white text, line height 2.4% (about 46px) | hard out | — |
| 32.80–33.40s | subtitle · follows an object | cmp w15，w17 | white text, line height 1.6% (about 30px) | type-on | — |
| 33.30–34.30s | subtitle | b.eq 0x181fc | white text, line height 1.8% (about 35px) | hard out | — |
| 34.30–34.40s | subtitle | nop ⏎ ldxr w18, | grey text, line height 1.8% (about 35px) | hard in / hard out | — |
| 34.80–34.90s | subtitle | movw0，w17 ⏎ movx1，x8 | white text, line height 1.8% (about 34px) | hard in / hard out | — |
| 35.90–36.50s | subtitle | SVC #0x21 | white text, line height 2.1% (about 41px) | hard out | — |
| 36.30–36.40s | subtitle | SVC #0x21 | white text, line height 2.0% (about 39px) | hard out | — |
| 37.30–38.30s | text label | is | grey text, line height 2.9% (about 56px) | hard in / hard out | — |
| 37.40–38.00s | text label | everything | white text, blue outline, line height 4.7% (about 91px) | slide in / hard out | — |
| 37.40–38.30s | text label | Nintendo built | grey text, keywords highlighted in white, line height 3.5% (about 68px) | slide in / hard out | — |
| 38.30–38.60s | text label | around thegame. | grey text, line height 5.7% (about 109px) | hard in | whoosh |
| 38.30–39.10s | subtitle | Save progress? | black text, grey outline, line height 2.3% (about 44px) | hard in / hard out | — |
| 38.30–39.10s | text label | 06 ⏎ 27 ⏎ 2023 ⏎ RoomofAv | black text, orange box, keywords highlighted in grey, line height 1.6% (about 31px) | hard in / hard out | — |
| 39.30–40.00s | text label | Your | black text, grey outline, bold, line height 4.0% (about 76px) | pop / hard out | — |
| 39.30–40.10s | text label | G6N20V4A ⏎ 20128 | grey text, grey outline, keywords highlighted in grey, line height 2.8% (about 54px) | hard in / hard out | — |
| 39.40–40.00s | text label | progress, | white text, black box, line height 3.0% (about 59px) | hard in / hard out | pop |
| 39.40–39.80s | subtitle | Save progress? | black text, line height 2.0% (about 39px) | hard in / hard out | — |
| 39.40–39.50s | subtitle | 06 ⏎ 27 ⏎ 202311:29PM | black text, keywords highlighted in white, line height 1.5% (about 28px) | hard in / hard out | — |
| 39.40–39.80s | subtitle | Room of Awakening | black text, line height 2.0% (about 39px) | hard in / hard out | — |
| 40.90–41.50s | text label | controller: | white text, black outline, line height 3.4% (about 65px) | hard in / hard out | ding |
| 41.50–42.10s | text label | Progress saved. | black text, white outline, line height 1.9% (about 36px) | type-on / hard out | ding |
| 42.50–43.40s | subtitle | nn::fs::Commit | grey text, keywords highlighted in white, line height 2.0% (about 39px) | hard in / hard out | ding |
| 42.50–43.10s | text label | nn::hid::GetNpadStates ⏎ Progresssaved. | black text, line height 1.9% (about 37px) | hard out | — |
| 42.50–43.40s | subtitle | nn::audio::AppendAudioOutBuffer | black text, white outline, line height 2.0% (about 39px) | pop / hard out | — |
| 43.00–43.10s | text label | system. | white text, black outline, line height 3.6% (about 69px) | hard in | — |
| 43.00–43.10s | text label | Progresssaved. | black text, white outline, line height 1.9% (about 36px) | hard in / hard out | — |
| 43.50–44.50s | text label | And every image | grey text, grey outline, keywords highlighted in white, line height 4.5% (about 86px) | — | ding |
| 43.60–44.20s | text label | pixel | black text, line height 1.3% (about 26px) | pop / hard out | — |

</details>

**Stickers / GIFs / picture-in-picture**

| Time | Kind | Position | Motion | Confidence | Crop |
|---|---|---|---|---|---|
| 73.20–73.50s | animated sticker / GIF | x10% y34% w80% h26% | animated | confirmed（appears and disappears mid-shot） | ![sticker_01](packaging/sticker_01.jpg) |
| 74.40–91.70s | animated sticker / GIF | x50% y77% w10% h9% | animated | medium（unchanged across a cut） | ![sticker_02](packaging/sticker_02.jpg) |
- 1 more things that pop up in the picture were not counted as stickers (elements appear on their own in 3D / animation / layout shots)

| Time | Layer | Spoken line |
|---|---|---|
| 68.60s | text label "frames" | 0.2s into "60fps(30ontheSwitc", on "ames" |
| 69.60s | text label "wheretheSwitch" | 1.2s into "60fps(30ontheSwitc", on "theswitch" |

Remake: burn subtitles and styled text in with `packaging/overlays.ass` (ffmpeg -vf ass=overlays.ass), or rebuild them from timeline.json in CapCut / Remotion; stickers and GIFs need matching assets (meme / GIF libraries), crops are under packaging/.

## Remake plan

**4 3D render shots → 4 generation units, 4 Seedance 2.5 calls; code render / screen capture 7 shots → 1 code project (3 parts)**

- The default engine Seedance 2.0（含 Mini / Fast） cannot generate several shots in one call; with it you would generate shot by shot, 4 times. This plan is for Seedance 2.5 (≤30s per call, multi-shot in one call), 4 calls in total
- Grouping: AI shots in the same scene joined by hard cuts are generated in one call; ≤30s per call; consecutive hard cuts inside a unit preferably ≤8s, at most 10s; split at dissolves / fades and scene changes
- Audio: the model can generate action sound effects and ambience along with the picture; voice-over is better done as separate TTS and mixed in, so copy and timing stay editable
- Packaging: the text label, subtitle, styled text, sticker on the generated shots is post-production packaging: keep it out of the prompts, erase it from reference frames, and lay it back on from the packaging timeline after generation (assemble --overlays)

### Generation units

| Unit | Shots | Time | Duration | Mode | Continuity |
|---|---|---|---|---|---|
| G1 | #1 | 0.0–10.4s | 10.4s | single shot | first frame: generate an image matching the composition of source shot 1's first frame (shots/shot_001_first.jpg) |
| G2 | #2 | 10.4–13.0s | 2.6s | single shot | first frame: generate an image matching the composition of source shot 2's first frame (shots/shot_002_first.jpg) |
| G3 | #4 | 36.4–50.4s | 13.9s | single shot | first frame: generate an image matching the composition of source shot 4's first frame (shots/shot_004_first.jpg) |
| G4 | #7 | 64.3–74.3s | 9.9s | single shot | first frame: generate an image matching the composition of source shot 7's first frame (shots/shot_007_first.jpg) |

**G1 · 3D render · shots #1 · 10.4s**

- References: `@视频1` source clip 0.0–10.4s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- Alternative: a 3D project. Have an LLM write a Blender script or a Three.js scene; model the characters / props once and render each shot from its own camera. Best for multiple angles and character consistency, and changing copy or shots is just a code change

```text
Vertical 9:16; night / low-light ambient, no dedicated fill, soft light (wide lit-to-shadow ramp), cool (daylight / cool-white LED), background clearly blurred (shallow depth of field / portrait mode). Follow the action, camera movement and cutting rhythm of @视频1.
Hook: 'Nintendo — So the community — Mario Kart, — like any other app.' A 3D Switch with Mario Kart on screen, a cloud of community avatars, a floating game card. The community, not the company, is the subject.
```

**G2 · 3D render · shots #2 · 2.6s**

- References: `@视频1` source clip 10.4–13.0s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- Generate 4s and trim to 2.6s (very short shots are unstable when generated on their own)
- Alternative: a 3D project. Have an LLM write a Blender script or a Three.js scene; model the characters / props once and render each shot from its own camera. Best for multiple angles and character consistency, and changing copy or shots is just a code change

```text
Vertical 9:16; night / low-light ambient, no dedicated fill, soft light (wide lit-to-shadow ramp), cool (daylight / cool-white LED), background clearly blurred (shallow depth of field / portrait mode). Follow the action, camera movement and cutting rhythm of @视频1.
The question beat: 'But how is that even possible on — An' — the iPhone running Zelda, a giant '?', a floating Switch game card. The whole video's question in one shot (2.6s).
```

**G3 · 3D render · shots #4 · 13.9s**

- References: `@视频1` source clip 36.4–50.4s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- Alternative: a 3D project. Have an LLM write a Blender script or a Three.js scene; model the characters / props once and render each shot from its own camera. Best for multiple angles and character consistency, and changing copy or shots is just a code change

```text
Vertical 9:16; night / low-light ambient, no dedicated fill, soft light (wide lit-to-shadow ramp), cool (daylight / cool-white LED), background clearly blurred (shallow depth of field / portrait mode). Follow the action, camera movement and cutting rhythm of @视频1.
The explainer, part 2: 'the controller: ... of tiny ... none of it.' The Joy-Con, the shader count (22,946), the MultiplyHighS32 helper — how the emulator translates the Switch's work. Host facepalms at the difficulty.
```

**G4 · 3D render · shots #7 · 9.9s**

- References: `@视频1` source clip 64.3–74.3s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- Alternative: a 3D project. Have an LLM write a Blender script or a Three.js scene; model the characters / props once and render each shot from its own camera. Best for multiple angles and character consistency, and changing copy or shots is just a code change

```text
Vertical 9:16; night / low-light ambient, no dedicated fill, soft light (wide lit-to-shadow ramp), cool (daylight / cool-white LED), background clearly blurred (shallow depth of field / portrait mode). Follow the action, camera movement and cutting rhythm of @视频1.
The proof beat: 'iPhone app. — runs it at 30, — of 115' — Zelda at 60 fps every vsync / 30 fps every 2nd vsync on Switch, and a mosaic of 115 game covers counting up. Host flexes, then holds his cheeks in shock.
```

### Code composition

One Remotion / HTML project rebuilt from the text tracks and layout (text and UI are 100% controllable; changing copy is a data change). An LLM can write this project directly.

- Part 1: shots #3 (13.0–36.4s)
- Part 2: shots #5, #6 (50.4–64.3s)
- Part 3: shots #8, #9, #10, #11 (74.3–122.9s)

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
| #3 | 13.0–36.4s | data chart | The explainer, part 1 (23.5s, longest explanatory hold): 'An emulator — create — made by — directly on your iPhone's chip.' Teardown photos prove the claim: the Switch's chip, the iPhone's chip, the same svc calls. | static | ground #f8f7f9 · #45424a #b2afb0 #ddcdc5 #635b5f | is an / is an app that / to be the / and / translates / line |
| #5 | 50.4–52.3s | data chart | The project reveal (2s bridge): 'nxnative — nxnative fixes all — before' — the GitHub star count ticks up live from 0 to 10.5k. The proof number IS the scene. | static frame, elements move inside it | ground #f8f7f9 · #0d0d13 #dadade #e21d36 #323237 | nn::hid::GetNpadStates / all of that / nxnative / fixes / before you install. |
| #6 | 52.3–64.3s | data chart | The build beat: 'before you — with its — Apple's — iPhone' — terminal commands, the 16,266-docs grid, the iPhone on a cable. The video teaches that you build it yourself. | static | ground #f8f7f9 · #1f2c52 #303d75 #dfcac1 #df1835 | before you install. / It/rewritesl / rewrites / the spots / where the game / calls the Switch, |
| #8 | 74.3–79.5s | kinetic type | The twist: 'of 115 games. — comes from — the two — Nintendo shut down.' The 115-game mosaic, the Ryujinx/Yuzu credits, then the GitHub 404s — Nintendo killed the emulators this project builds on. The stage itself goes grey. | static | ground #f8f8fc · #e3e2e7 #b8b5ba #e12537 #e7c5b6 | dm/third_party/ryujinx / And / Andpartof its / comesfrom / comesfrom Yuzu / and |
| #9 | 79.5–91.8s | data chart | The workaround: 'A — on an iPhone — is the installer: — for you.' A one-click installer repo, an AI assistant as the build option, the .ipa file. Host drinks from a mug — the casual beat after the bad news. | static | ground #0c0e12 · #2c2e39 #4c4950 #da192c #726767 | second project, / MacNativeGames, / MacNativeGames / does / does the same / on |
| #10 | 91.8–111.5s | data chart | The legitimacy beat (19.8s): 'And — and a free — an iPhone 15 — from the App Store.' The star counter ticks live while the video stresses: free, your own iPhone 15, from the App Store, nothing from any game in the repo. The legal cover, told as a counter. | static frame, elements move inside it | ground #f5f7fb · #16151b #decec6 #5b565b #7e7c79 | And it's moving / fast. / nxnative / nxnative went / On October / onOctober 13th |
| #11 | 111.5–122.9s | kinetic type | The CTA, shown not just spoken: 'from your own Switch, ... Mario Kart rival. ... GitHub pages.' The final frame is the DM thread itself — 'Replied to your comment SWITCH, Here you go' with both repo links. The comment-to-DM mechanic is demonstrated on screen as social proof. Host: shrug, holding keys, holding a game disc, thumbs-up. | static frame, elements move inside it | ground #020409 · #222125 #414652 #e01831 #e7c7b1 | Neither / givesyou games. / gives you games. / You need your / with / with the |

Per-shot motion timeline (measured: positions in % of frame width / height, colours sampled once the element settles; read together with the key-frame strip)

<details><summary>Motion #3 13.0–36.4s (dissolve in) · 4 events</summary>

![#3 13.0–36.4s (dissolve in)](shots/shot_003_strip.jpg)

- Ground #f8f7f9; other main colours #45424a #b2afb0 #ddcdc5 #635b5f
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#3 13.0–36.4s (dissolve in)](shots/shot_003_elements.jpg)

- [crop L1](shots/shot_003_ly_01.jpg) [crop L2](shots/shot_003_ly_02.jpg) · Continuous layer: 6% of the frame moves through the whole shot (x 31%–84%, y 18%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 29.70–30.23s · middle (x 42%–78%, y 57%–62%) · appears, slides leftward, ease-in-out · #47434a · text “main+0x18598 ldxr w17， [x10] / main+0x18598 ldxr w17, [x10] / ldxr w17,[x10]” · [crop](shots/shot_003_el_01.jpg)
2. 30.03–30.23s · middle (x 16%–82%, y 50%–70%) · changes, moves leftward, ease-in · #48444a · text “main+0x18598 ldxr w17， [x10] / main+0x1859c cmp w15, w17 / main+0x185a0 b.eq 0x181fc” · [crop](shots/shot_003_el_02.jpg)
3. 31.23–31.83s · middle (x 47%–84%, y 50%–62%) · changes, moves rightward, ease-in-out · #544f54 · text “ldxr w17,[x10]” · [crop](shots/shot_003_el_03.jpg)
4. 34.10–35.97s · bottom (x 47%–80%, y 42%–100%) · changes, moves upward, linear · #caa79f · text “NINTENDO / SWITCH. / code codigo” · [crop](shots/shot_003_el_04.jpg)

</details>

<details><summary>Motion #5 50.4–52.3s · 0 events</summary>

![#5 50.4–52.3s](shots/shot_005_strip.jpg)

- Ground #f8f7f9; other main colours #0d0d13 #dadade #e21d36 #323237
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#5 50.4–52.3s](shots/shot_005_elements.jpg)

- S1. never moves: shape / text block · x 67%–87%, y 35%–48% · #060406 · [crop](shots/shot_005_st_01.jpg)
- S2. never moves: shape / text block · x 58%–62%, y 90%–95% · #e31030 · [crop](shots/shot_005_st_02.jpg)
- [crop L1](shots/shot_005_ly_01.jpg) [crop L2](shots/shot_005_ly_02.jpg) · Continuous layer: 21% of the frame moves through the whole shot (x 18%–82%, y 16%–100%), e.g. drifting gradients, particle flow, breathing glow

</details>

<details><summary>Motion #6 52.3–64.3s · 4 events</summary>

![#6 52.3–64.3s](shots/shot_006_strip.jpg)

- Ground #f8f7f9; other main colours #1f2c52 #303d75 #dfcac1 #df1835
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#6 52.3–64.3s](shots/shot_006_elements.jpg)

- [crop L1](shots/shot_006_ly_01.jpg) [crop L2](shots/shot_006_ly_02.jpg) · Continuous layer: 12% of the frame moves through the whole shot (x 16%–80%, y 18%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 52.40–52.53s · bottom (x 7%–93%, y 56%–99%) · changes, moves rightward, instant · #f9f7f9 · text “main+0x185f4 svc #0x21 / main+0x185f4 bhost_gate” · [crop](shots/shot_006_el_01.jpg)
2. 53.27–53.33s · bottom right (x 60%–76%, y 80%–86%) · disappears, instant · #f9c8ad · [crop](shots/shot_006_el_02.jpg)
3. 58.20–58.27s · middle left (x 9%–44%, y 66%–67%) · disappears, instant · #c6c6cb · [crop](shots/shot_006_el_03.jpg)
4. 62.07–63.40s · bottom (x 9%–71%, y 65%–99%) · changes, moves upward, ease-out · #e9b69e · [crop](shots/shot_006_el_04.jpg)

</details>

<details><summary>Motion #8 74.3–79.5s (dissolve in) · 0 events</summary>

![#8 74.3–79.5s (dissolve in)](shots/shot_008_strip.jpg)

- Ground #f8f8fc; other main colours #e3e2e7 #b8b5ba #e12537 #e7c5b6
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#8 74.3–79.5s (dissolve in)](shots/shot_008_elements.jpg)

- S1. never moves: shape / text block · x 42%–55%, y 91%–100% · #e2102c · [crop](shots/shot_008_st_01.jpg)
- [crop L1](shots/shot_008_ly_01.jpg) [crop L2](shots/shot_008_ly_02.jpg) · Continuous layer: 11% of the frame moves through the whole shot (x 16%–84%, y 16%–100%), e.g. drifting gradients, particle flow, breathing glow

</details>

<details><summary>Motion #9 79.5–91.8s · 2 events</summary>

![#9 79.5–91.8s](shots/shot_009_strip.jpg)

- Ground #0c0e12; other main colours #2c2e39 #4c4950 #da192c #726767
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#9 79.5–91.8s](shots/shot_009_elements.jpg)

- [crop L1](shots/shot_009_ly_01.jpg) [crop L2](shots/shot_009_ly_02.jpg) · Continuous layer: 14% of the frame moves through the whole shot (x 11%–87%, y 18%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 90.27–91.73s · bottom (x 42%–80%, y 81%–100%) · changes, moves upward, ease-in-out · #ada9ab · [crop](shots/shot_009_el_01.jpg)
2. 91.67–91.73s · middle (x 29%–49%, y 48%–51%) · appears, instant · #b7b5bd · text “ly05010 / ly05010419/MacNativeGames / Breathof theWild nativelyonApplesilicon” · [crop](shots/shot_009_el_02.jpg)

</details>

<details><summary>Motion #10 91.8–111.5s · 1 events</summary>

![#10 91.8–111.5s](shots/shot_010_strip.jpg)

- Ground #f5f7fb; other main colours #16151b #decec6 #5b565b #7e7c79
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#10 91.8–111.5s](shots/shot_010_elements.jpg)

- [crop L1](shots/shot_010_ly_01.jpg) [crop L2](shots/shot_010_ly_02.jpg) · Continuous layer: 5% of the frame moves through the whole shot (x 31%–89%, y 18%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 103.03–103.63s · middle right (x 64%–84%, y 38%–45%) · disappears, scales up, linear · #f4f1f3 · text “2 days / Thu / Fri” · [crop](shots/shot_010_el_01.jpg)

</details>

<details><summary>Motion #11 111.5–122.9s · 2 events</summary>

![#11 111.5–122.9s](shots/shot_011_strip.jpg)

- Ground #020409; other main colours #222125 #414652 #e01831 #e7c7b1
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#11 111.5–122.9s](shots/shot_011_elements.jpg)

- [crop L1](shots/shot_011_ly_01.jpg) [crop L2](shots/shot_011_ly_02.jpg) · Continuous layer: 30% of the frame moves through the whole shot (x 7%–93%, y 18%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 120.87–120.93s · top (x 4%–96%, y 26%–27%) · changes, instant · #090709 · [crop](shots/shot_011_el_01.jpg)
2. 120.93–121.80s · top (x 24%–76%, y 15%–22%) · appears, slides rightward, ease-in · #324b66 · text “Neither / givesyou games. / gives you games.” · [crop](shots/shot_011_el_02.jpg)

</details>

### Real material in the picture (the original files are needed)

1 shots, 19.77s (16%) contain real material (screen recordings, screenshots, photos, embedded video); a model cannot stand in for them:

- Shot #10 (01:31.767): screen recording, part of the frame x8% y38% w84% h31%

## Shot list

| # | Time | Length | Base picture | Material | Overlays | Camera | Picture | Remake |
|---|---|---|---|---|---|---|---|---|
| 1 | 00:00.000 | 10.40s | 3D render 90% | rendered by the creator | subtitle | static (subject moves) | Hook: 'Nintendo — So the community — Mar… | AI generation / 3D render · G1 |
| 2 | 00:10.400 | 2.57s | 3D render 90% | rendered by the creator | subtitle, graphic | smooth move | The question beat: 'But how is that even… | AI generation / 3D render · G2 |
| 3 | 00:12.967 | 23.47s | code / template render 66% | rendered by the creator | — | static | The explainer, part 1 (23.5s, longest ex… | code render · Part 1 |
| 4 | 00:36.433 | 13.93s | 3D render 91% | rendered by the creator | text, subtitle | static (subject moves) | The explainer, part 2: 'the controller: … | AI generation / 3D render · G3 |
| 5 | 00:50.367 | 1.97s | code / template render 88% | rendered by the creator | — | static (subject moves) | The project reveal (2s bridge): 'nxnativ… | code render · Part 2 |
| 6 | 00:52.333 | 12.00s | code / template render 87% | rendered by the creator | — | static | The build beat: 'before you — with its —… | code render · Part 2 |
| 7 | 01:04.333 | 9.93s | 3D render 87% | rendered by the creator | text, subtitle, styled text, animated sticker / GIF | handheld shake | The proof beat: 'iPhone app. — runs it a… | AI generation / 3D render · G4 |
| 8 | 01:14.267 | 5.20s | code / template render 87% | rendered by the creator | animated sticker / GIF | static | The twist: 'of 115 games. — comes from —… | code render · Part 3 |
| 9 | 01:19.467 | 12.30s | code / template render 87% | rendered by the creator | animated sticker / GIF | static | The workaround: 'A — on an iPhone — is t… | code render · Part 3 |
| 10 | 01:31.767 | 19.77s | code / template render 88% | mixed (includes real material): screen recording | — | static (subject moves) | The legitimacy beat (19.8s): 'And — and … | code render · Part 3 |
| 11 | 01:51.533 | 11.33s | code / template render 79% | rendered by the creator | — | static (subject moves) | The CTA, shown not just spoken: 'from yo… | code render · Part 3 |

## Open questions

- Nothing needs a second look

## Appendix

### Shot by shot

Evidence, probabilities, text tracks and prompts per shot. Folded by default.

<details><summary>#1 00:00.000–00:10.400 · 3D render + code / editor overlays (subtitles)</summary>

![shot_001](shots/shot_001.jpg)

- Probabilities: 3D render 68%, code / template render 19%, AI-generated video 4%（fused_agent）
- Text on objects in the scene (not subtitles): CUPHEAN, SWITCH, OSWITCH, CSWITCH, doesn't, SWITCH
- Material: rendered by the creator
- Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.17) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Nintendo Switch console is a 3D render (clean studio shading, floating game card); Mario Kart gameplay pixels play on its screen — real game footage embedded inside the rendered device
- [spideyyy-agent review] Community avatar cloud (dozens of circular profile photos) and Nintendo logos are composited on a black code stage; kinetic captions 'Nintendo', 'So the community', 'Mario Kart,', 'like any other app.' with selection-boxed keywords
- [spideyyy-agent review] No host in the first frames — the Switch is the hook's hero, not the presenter
- Picture: Hook: 'Nintendo — So the community — Mario Kart, — like any other app.' A 3D Switch with Mario Kart on screen, a cloud of community avatars, a floating game card. The community, not the company, is the subject.
- Camera / lighting: medium close-up; fixed camera (tripod / mount / on the desk); night / low-light ambient, no dedicated fill; key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.2:1 (0.2 stops); soft light (almost no lit / shadow edge)
- Text track (subtitle/bottom): MARIOKNRT / Animal / Cnossing / CSWITCH
- Text track (subtitle/bottom): CUPHEAN / SWITCH / OSWITCH / CDSWITCH
- Text track (subtitle/middle): CSWITCH / doesn't / SWITCH / INTENDO
- Text track (subtitle/middle): ZELDA / ELDA / CSWITCH / aswire
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender
  - Video prompt: Hook: 'Nintendo — So the community — Mario Kart, — like any other app.' A 3D Switch with Mario Kart on screen, a cloud of community avatars, a floating game card. The community, not the company, is the subject.

</details>

<details><summary>#2 00:10.400–00:12.967 · 3D render + code / editor overlays (subtitles, static graphics)</summary>

![shot_002](shots/shot_002.jpg)

- Probabilities: 3D render 60%, code / template render 28%, AI-generated video 4%（fused_agent）
- Material: rendered by the creator
- Rendered texture: 37% flat colour blocks, 95% of pixels use only 76 colours, 31% axis-aligned edges
- Per-frame sharpness oscillates periodically (period 6 frames, correlation 0.13) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] White code stage; iPhone is a 3D render with Zelda gameplay footage on its screen; giant black '?' is flat vector type
- [spideyyy-agent review] Host poses: scratching head, shrugging, pointing up — the question beat is acted by the host's body
- Picture: The question beat: 'But how is that even possible on — An' — the iPhone running Zelda, a giant '?', a floating Switch game card. The whole video's question in one shot (2.6s).
- Camera / lighting: medium close-up; moving camera (gimbal / handheld pan); backlit / background brighter than subject; key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.1:1 (0.1 stops); soft light (almost no lit / shadow edge)
- Text track (subtitle/middle): OSWITCH / CSWITCH
- Text track (subtitle/middle): on / On a phone?
- Text track (title/top): Buthow / even / even possible / An emulator
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender
  - Video prompt: The question beat: 'But how is that even possible on — An' — the iPhone running Zelda, a giant '?', a floating Switch game card. The whole video's question in one shot (2.6s).

</details>

<details><summary>#3 00:12.967–00:36.433 · code / template render</summary>

![shot_003](shots/shot_003.jpg)

- Probabilities: code / template render 58%, screen recording / screenshot 27%, 3D render 5%（fused_agent）
- Material: rendered by the creator
- Motion beats within the shot: 13.80s, 22.83s, 26.10s
- Rendered texture: 39% flat colour blocks, 95% of pixels use only 50 colours, 42% axis-aligned edges
- Per-frame sharpness oscillates periodically (period 6 frames, correlation 0.04) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] White code stage; the iPhone teardown photos (logic board, NVIDIA chip, arm label, 'svc #0x21' code tags) are real hardware photos composited onto the stage — iFixit-style teardown imagery
- [spideyyy-agent review] Switch with 'NINTENDO SWITCH' red screen and a code card (main=0x185c, svc #0x21) are flat recreations; host: pointing, arms crossed, thumbs-up
- Picture: The explainer, part 1 (23.5s, longest explanatory hold): 'An emulator — create — made by — directly on your iPhone's chip.' Teardown photos prove the claim: the Switch's chip, the iPhone's chip, the same svc calls.
- Text track (text in the picture/bottom): code codigo / line linea / word palabra / play jugar
- Text track (text in the picture/middle): pretends / doesn't / translated. / PS5
- Text track (text in the picture/middle): NINTENDO / SWITCH. / movx1，x8 / SWITCH
- Text track (text in the picture/middle): main+0x18598 ldxr w17， [x10] / main+0x1859c cmp w15, w17 / main+0x185a0 b.eq 0x181fc / main+0x18598 ldxr w17, [x10]
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#4 00:36.433–00:50.367 · 3D render + code / editor overlays (text labels, subtitles)</summary>

![shot_004](shots/shot_004.jpg)

- Probabilities: 3D render 62%, code / template render 27%, 2D animation 3%（fused_agent）
- Text on objects in the scene (not subtitles): Nintendo built, own, system., Save progress?, G6N20V4A, nn::fs::Commit
- Material: rendered by the creator
- Rendered texture: 32% flat colour blocks, 95% of pixels use only 59 colours, 39% axis-aligned edges
- Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.06) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Black code stage; red Joy-Con is a 3D render, the phone shows Zelda gameplay footage, the code card (int Helper_MultiplyHighS32) and the '22,946 shaders - Tears of the Kingdom' stat card are flat recreations
- [spideyyy-agent review] iPhone teardown photo continues from shot 3; host: thumbs-up, hands together, hand on chin, facepalm/wiping sweat
- Picture: The explainer, part 2: 'the controller: ... of tiny ... none of it.' The Joy-Con, the shader count (22,946), the MultiplyHighS32 helper — how the emulator translates the Switch's work. Host facepalms at the difficulty.
- Camera / lighting: medium close-up; fixed camera (tripod / mount / on the desk); night / low-light ambient, no dedicated fill; key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.1:1 (0.1 stops); soft light (wide lit-to-shadow ramp)
- Text track (text/bottom): Save progress?
- Text track (subtitle/bottom): 06/27/2023 / RoomofAv
- Text track (subtitle/middle): Nintendo built / own / system. / is
- Text track (subtitle/middle): Save progress? / G6N20V4A / nn::fs::Commit / cf401761e4960859
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender
  - Video prompt: The explainer, part 2: 'the controller: ... of tiny ... none of it.' The Joy-Con, the shader count (22,946), the MultiplyHighS32 helper — how the emulator translates the Switch's work. Host facepalms at the difficulty.

</details>

<details><summary>#5 00:50.367–00:52.333 · code / template render</summary>

![shot_005](shots/shot_005.jpg)

- Probabilities: code / template render 78%, 3D render 7%, screen recording / screenshot 6%（fused_agent）
- Material: rendered by the creator
- Rendered texture: 40% flat colour blocks, 95% of pixels use only 22 colours, 49% axis-aligned edges
- [spideyyy-agent review] White code stage; the phone with the GitHub repo card (seedds / nxnative) is a flat recreation; the star count ANIMATES 0 → 9.2k → 10.5k across the four frames — a live counter, not a screenshot
- [spideyyy-agent review] Host: both index fingers up in every frame — the 'this is the one' pose
- Picture: The project reveal (2s bridge): 'nxnative — nxnative fixes all — before' — the GitHub star count ticks up live from 0 to 10.5k. The proof number IS the scene.
- Text track (text in the picture/middle): seedds/nxnative / 7.9k / ★10.4k / ★10.5k
- Text track (text in the picture/middle): nn::fs::Commit / nn::audio::AppendAudioOutBuffer
- Text track (text in the picture/middle): nn::hid::GetNpadStates
- Text track (text in the picture/middle): all of that
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#6 00:52.333–01:04.333 · code / template render</summary>

![shot_006](shots/shot_006.jpg)

- Probabilities: code / template render 79%, screen recording / screenshot 8%, 3D render 5%（fused_agent）
- Material: rendered by the creator
- Rendered texture: 43% flat colour blocks, 95% of pixels use only 33 colours, 49% axis-aligned edges
- [spideyyy-agent review] White code stage; terminal window (nxnative - zsh, host_gate, hle_audio.c), MacBook with the green 'M' grid ('16,266 of 16,268 Mario - nxnative docs') and iPhone with cable are flat recreations
- [spideyyy-agent review] Kinetic captions 'before you / with its / Apple's / iPhone' — the build-it-yourself beat
- Picture: The build beat: 'before you — with its — Apple's — iPhone' — terminal commands, the 16,266-docs grid, the iPhone on a cable. The video teaches that you build it yourself.
- Text track (text in the picture/middle): nxnative-zsh / ~/nxnative / nxnative—zsh / dm/tools/patch_nso.py
- Text track (text in the picture/middle): % python3 scripts/build_ipa_from_nsp.py / main+0x1859c cmp w15, w17 / main+0x185b0 m0v x1，x8 / main+0x185b4 svc #0x21
- Text track (text in the picture/middle): main+0x185cc b.ne 0x185a8 / ma1n+Dx185d0 / SVC #0x21 / main+0x185d0 svc #0x21
- Text track (text in the picture/middle): main+0x185f0b.eq 0x18244 / main+0x185f4 svc #0x21 / main+0x185f0 b.eq 0x18244 / main+0x185f4 bhost_gate
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#7 01:04.333–01:14.267 · 3D render + code / editor overlays (text labels, subtitles, styled text, animated sticker / GIF)</summary>

![shot_007](shots/shot_007.jpg)

- Probabilities: 3D render 58%, code / template render 26%, AI-generated video 4%（fused_agent）
- Material: rendered by the creator
- Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.08) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] White code stage; iPhone with Zelda gameplay footage (touch controls visible), the 60/30 fps comparison cards and the game-cover mosaic counting 113 → 115 are flat/code compositions with embedded game footage
- [spideyyy-agent review] Host: pointing, FLEXING (both arms up — new pose), hand on chin, hands on cheeks (shock)
- Picture: The proof beat: 'iPhone app. — runs it at 30, — of 115' — Zelda at 60 fps every vsync / 30 fps every 2nd vsync on Switch, and a mosaic of 115 game covers counting up. Host flexes, then holds his cheeks in shock.
- Camera / lighting: medium close-up; handheld; high key (bright overall, almost no shadows); key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.2:1 (0.2 stops); soft light (wide lit-to-shadow ramp)
- Text track (text/bottom): 8
- Text track (subtitle/middle): A / B / 60fps(30ontheSwitch)·dm/games·Tearsofthe / 13
- Text track (subtitle/middle): 9:41 / 2D3D / ZL / ZR
- Text track (subtitle/middle): A / everyvsync
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender
  - Video prompt: The proof beat: 'iPhone app. — runs it at 30, — of 115' — Zelda at 60 fps every vsync / 30 fps every 2nd vsync on Switch, and a mosaic of 115 game covers counting up. Host flexes, then holds his cheeks in shock.

</details>

<details><summary>#8 01:14.267–01:19.467 · code / template render + code / editor overlays (animated sticker / GIF)</summary>

![shot_008](shots/shot_008.jpg)

- Probabilities: code / template render 77%, screen recording / screenshot 7%, 3D render 6%（fused_agent）
- Material: rendered by the creator
- Rendered texture: 42% flat colour blocks, 95% of pixels use only 24 colours, 36% axis-aligned edges
- [spideyyy-agent review] White stage that DARKENS to grey in the last frame — a tonal shift for the bad news; the '115' mosaic, the Acknowledgements card (Ryujinx MIT, Yuzu) and the GitHub 404 cards (github.com/yuzu-emu/yuzu, 404, 'This is not the web page you are looking for') are flat recreations
- [spideyyy-agent review] Host: hands on cheeks, hand on chin, peace sign, hand over mouth
- Picture: The twist: 'of 115 games. — comes from — the two — Nintendo shut down.' The 115-game mosaic, the Ryujinx/Yuzu credits, then the GitHub 404s — Nintendo killed the emulators this project builds on. The stage itself goes grey.
- Text track (text in the picture/middle): 115 / dm/third_party/ryujinx / Nintendo / Nintendo?
- Text track (text in the picture/middle): Acknowledgements / ItalsobuildsonRyujinx(MIT;itsshader / It alsobuildsonRyujinx(MIT;itsshader
- Text track (text in the picture/middle): translator...)...yuzu(Maxwell encodings, / cross-checks) / translator..)...yuzu(Maxwellencodings,ke / translator..)...yuzu(Maxwell encodings,k
- Text track (text in the picture/middle): github.com/Ryujinx/Ryujinx / 404 / This isnot thewebpageyou are looking for
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#9 01:19.467–01:31.767 · code / template render + code / editor overlays (animated sticker / GIF)</summary>

![shot_009](shots/shot_009.jpg)

- Probabilities: code / template render 75%, 3D render 8%, screen recording / screenshot 6%（fused_agent）
- Material: rendered by the creator
- Motion beats within the shot: 81.43s, 83.70s, 85.90s
- Rendered texture: 42% flat colour blocks, 95% of pixels use only 30 colours, 32% axis-aligned edges
- Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.05) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Black code stage; MacNativeGames repo card (ly05010419, Star 6.7k), README with the highlighted line 'an AI assistant is my one-click build option', the install-zelda script and the 'Tears of the Kingdom.ipa' + '00,000' counter are flat recreations
- [spideyyy-agent review] Host: open palm, pointing, waving, DRINKING FROM A MUG (new prop)
- Picture: The workaround: 'A — on an iPhone — is the installer: — for you.' A one-click installer repo, an AI assistant as the build option, the .ipa file. Host drinks from a mug — the casual beat after the bad news.
- Text track (text in the picture/middle): ly05010 / Star / ly05010419/MacNativeGames / Star3.6k
- Text track (text in the picture/middle): ly05010419/MacNativeGames / Star6.6k / About / Star6.7k
- Text track (text in the picture/middle): onMetal.Bringyour owngame. / on Metal.Bring your own game. / Assets / Sourcecode(zip)
- Text track (text in the picture/middle): for / 14 / or newer. / yours
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#10 01:31.767–01:51.533 · code / template render; brings in real material (screen recording)</summary>

![shot_010](shots/shot_010.jpg)

- Probabilities: code / template render 80%, screen recording / screenshot 6%, 3D render 5%（fused_agent）
- Material: mixed (includes real material): screen recording
  - screen recording: a light UI panel holding 37 text items (37 of them small type)
- Motion beats within the shot: 97.93s, 100.13s
- Rendered texture: 39% flat colour blocks, 95% of pixels use only 31 colours, 40% axis-aligned edges
- [spideyyy-agent review] White stage darkening to grey; the GitHub star counter TICKS live (10,531 → 10,535 → 10,540) across the frames; the Zelda Breath of the Wild store page, iPhone 15, 'Nothing from any game is in this repository' README and 'shader split 60 min' / AltStore cards are flat recreations
- [spideyyy-agent review] Host: pointing, peace sign, pointing, hand-up stop
- Picture: The legitimacy beat (19.8s): 'And — and a free — an iPhone 15 — from the App Store.' The star counter ticks live while the video stresses: free, your own iPhone 15, from the App Store, nothing from any game in the repo. The legal cover, told as a counter.
- Text track (text in the picture/middle): seedds/nxnative / seedds / nxnative / Public / 00,~98
- Text track (text in the picture/middle): 7,102 / 06,527 / 740 / 11
- Text track (text in the picture/middle): 18 / 19 / 20 / 21
- Text track (text in the picture/middle): seedds/nxnative / 00.010 / Public / seedds /nxnative
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed; real material the user must supply: screen recording (part of the frame x8% y38% w84% h31%)

</details>

<details><summary>#11 01:51.533–02:02.867 · code / template render</summary>

![shot_011](shots/shot_011.jpg)

- Probabilities: code / template render 59%, 3D render 14%, screen recording / screenshot 13%（fused_agent）
- Material: rendered by the creator
- Rendered texture: 44% flat colour blocks, 95% of pixels use only 48 colours, 35% axis-aligned edges
- Per-frame sharpness oscillates periodically (period None frames, correlation 0.00) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Black code stage + host as before, but the last frames embed a REAL Instagram DM screenshot (@speedy_devv, 'Replied to your comment SWITCH', 'Here you go', seedds/nxnative 10.5k, ly05010419/MacNativeGames 6.7k) — real app UI pixels
- [spideyyy-agent review] Switch + phone, Mario Kart gameplay on the phone, share sheet with avatars (mei.lin, daniel.zafar, lucas_r, sofia.m) are code compositions
- Picture: The CTA, shown not just spoken: 'from your own Switch, ... Mario Kart rival. ... GitHub pages.' The final frame is the DM thread itself — 'Replied to your comment SWITCH, Here you go' with both repo links. The comment-to-DM mechanic is demonstrated on screen as social proof. Host: shrug, holding keys, holding a game disc, thumbs-up.
- Text track (text in the picture/bottom): Add to story / Copy link / Messages / Share to
- Text track (text in the picture/bottom): A / S / K / F
- Text track (text in the picture/bottom): Z / X / M / C
- Text track (text in the picture/bottom): 123 / ace / return / space
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

### Metadata clues

- Encoder: `Lavf62.12.102`

### Notes

- Deterministic forensics is reliable on motion, whole-frame pan/zoom, rendered texture and 24→30 fps conversion; telling live action from AI from 3D relies on the VLM and human review.
- Platform transcoding usually strips metadata; missing metadata proves nothing.
- The full data is in `breakdown.json`; agents read the compact view with `rea-video summary`.
