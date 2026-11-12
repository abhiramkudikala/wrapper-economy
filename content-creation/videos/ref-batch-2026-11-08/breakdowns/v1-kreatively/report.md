# Video breakdown: 144aee7e11459874cfe062ef7f660d137c2355648c71b44b1d1db1a5aa278217.mp4

**Verdict**: Mixed production: 3D render 53% + code / template render 47%; overlays: static sticker, subtitles, title (composited in code / an editor); audio: voice + music 143.6BPM (stock library music) + 14 sound effects; packaging: 1 subtitle lines, styled text ×1, title ×6, text labels ×36, stickers / GIFs ×7, 12 sound effects land on text / sticker pops

- 11.933s · 720×720 · 30.0fps · 1:1; 4 shots, 2.98s average; transitions: cut×3
- Confidence (duration-weighted) 90%; decided by: deterministic forensics + agent image review; spideyyy-agent reviewed 4/4 shots by eye; merged into the verdict
- Remake: 1 3D render shot → 1 generation unit, 1 Seedance 2.5 call; code render / screen capture 3 shots → 1 code project (2 parts) (see “Remake plan”)

<!--mix-->

| Base picture | Duration | Share |
|---|---|---|
| 3D render | 6.27s | 52% |
| code / template render | 5.67s | 48% |

![storyboard](storyboard.jpg)

## Content and structure

- No whole-video summary (needs the VLM or an agent watching the full video); subtitle text is under “Packaging layer”

## Cast, scenes and props

- No cast extracted (needs the VLM whole-video pass, or an agent filling top-level `cast` in `review_answers.json`)

**Scenes**

| Scene | Where | When | Set / light | Shots |
|---|---|---|---|---|
| S1 | Black void, kinetic type + Instagram search demo | 0.00-4.13s | Black background, white bold type, Instagram gradient logo, glass search pill | — |
| S2 | Pale blue gradient, app UI demo + closing card | 4.13-11.93s | Airy light blue/white, flat vector UI cards, emoji, hand cursor | — |

**Props / products / logos**

- Instagram logo + wordmark: Real brand asset, centre frame 1.6-4.1s
- Glass search pill: 'Where can I get an editor' types itself; result 'Kreatively | Motion Design'
- Phone/app mockup cards: Fly in under 'Get quality edits', ~5.0-6.5s; slight perspective tilt, soft shadows
- Hand cursor: Clicks the phone mockups ~5.8s and the '+ Apply' pill ~8.3s
- App UI panels: 'Request a Project' lists (booked/in progress/completed) then 'Client Feedback' list of 5 items
- Blue check badge: Circled check above 'Project Completed.', 11.0-11.9s

## Sound

![audio](audio.png)

- loudness -17.8 dBFS, peak -1.0 dBFS; sound runs across cuts, laid in post as one bed (background changes 10.7dB at cuts vs 15.5dB within shots)
- Sources: Video type: voice-over / talking head + music → voice: TTS voice-over; music: stock library music; SFX: added in post from an SFX library / editor (leaning, to confirm)

**Voice**

- 25% of the duration; pitch about 265.7Hz (female-leaning); sung
- Source: TTS voice-over (tts 64%, human_recording 27%, ai_video_native 9%)
  - Voice and background sound run across cuts: the voice-over was laid on separately in post (TTS or a human voice-over)
- Remake: capsule-cinema DoubaoTTSTool / UniversalTTSTool (or a MiniMax cloned voice); use duration-controlled TTS when it must fit the original time window

**Music**

- Tempo: 143.6 BPM (or 71.8/287.1); key D minor (confidence 0.81); 38% of the duration (1.5–11.0s); section changes at 5.0s; ending: ends_early
- Cuts vs beat: 0% of cuts land on a beat (chance: about 12%)
- Source: stock library music (existing_library 60%, ai_generated 20%, popular_song 20%)
  - The music is a bed under the picture: in a regular video the bed usually comes from a stock library (prior)
  - How to confirm: Check the music tag on the original Douyin / Xiaohongshu / TikTok post: a song title → existing track; "original sound - @creator" → uploaded by the creator (for music videos, usually an AI song)
  - How to confirm: Run it through Shazam / ACRCloud or another song-ID service: a hit means an existing song
- Remake: The original track leans stock library music: search a library by BPM / mood / key for a similar track, or generate a royalty-free track in a similar style with AI

**Sound effects** (14)

<details><summary>all 14 sound effects</summary>

| Time | Type | Description | On screen | Basis |
|---|---|---|---|---|
| 0.59s | pop | text label "foraneditor" appears | title "foraneditor" appears | deterministic_anchored |
| 2.42s | whoosh | text label "Q Where canI" appears | text label "Q Where canI" appears | deterministic_anchored |
| 2.96s | whoosh | text label "canI get an edit" appears | text label "canI get an edit" appears | deterministic_anchored |
| 4.04s | ding | text label "1oolk" appears | title "1oolk" appears | deterministic_anchored |
| 4.46s | ding | text label "Look no" appears | title "Look no" appears | deterministic_anchored |
| 5.25s | whoosh | — | — | signal candidate (low confidence) |
| 5.78s | pop | styled text "D" appears | text label "D" appears | deterministic_anchored |
| 7.13s | pop | — | — | signal candidate (low confidence) |
| 8.42s | pop | — | text label "Booked" appears | signal candidate (low confidence) |
| 9.11s | ding | styled text "RevestaProleot" appears | title "RevestaProleot" appears | deterministic_anchored |
| 9.42s | ding | text label "<Home" appears | text label "<Home" appears | deterministic_anchored |
| 10.87s | pop | — | title "Project Complete" appears | signal candidate (low confidence) |
| 10.95s | pop | — | title "Project Complete" appears | signal candidate (low confidence) |
| 11.02s | pop | — | title "Project Complete" appears | signal candidate (low confidence) |

</details>

- Source: added in post from an SFX library / editor (library_editor 57%, ai_native 29%, live_sync 14%)
  - Cartoon SFX in 3D / animated videos are also often procedurally synthesised or added from a library (e.g. the capsule-cinema plush recipe synthesises them)
- Remake: Place by timestamp: capsule-cinema SoundEffectsTool / an SFX library, or synthesise procedurally like the plush recipe (pitched to the music key)

- Separated stems: `stems/original.wav` (original), `stems/vocals.wav` (dry voice; transient sound effects land here too), `stems/music.wav` (music + ambience)
<!--stems-->

## Camera, lighting and editing

- Visual style: Completely faceless motion-graphics promo ad for a motion-design/editing service. No people, no faces, no presenter. Voice-over only.
- Framing: shot size medium shot 100%; subject is the in-focus region (no face; shot size is an estimate)
- Camera: moving camera (gimbal / handheld pan) 100%; typical move push-in
- Lighting: high key (bright overall, almost no shadows). Key light frontal (from the camera side; both sides of the subject about equally bright), at subject height; lighting ratio about 1.0:1 (0.0 stops); soft light (almost no lit / shadow edge); colour temperature cool (daylight / cool-white LED); background clearly blurred (shallow depth of field / portrait mode)
- (not live footage: the above describes the light in the picture, for generation prompts, not a shooting plan)
- Grade: airy Japanese-style (bright, low saturation, lifted blacks); low saturation, low contrast, lifted blacks (greyish shadows), overall cool
- Editing: 15.1 cuts per minute, 2.98s average shot; no live-action shots

<details><summary>Per-item measurements and image readings (9)</summary>

| Aspect | Item | Verdict | Sources |
|---|---|---|---|
| Framing | shot size | medium shot | measured |
| Camera | camera support | moving camera (gimbal / handheld pan) | measured |
| Camera | set-ups / locations | No real camera: all movement is graphic — text slides/blur-ins, UI panels sliding, mockups flying in, simulated push-in on the hook type. No handheld, no lens. | agent review |
| Camera | likely gear | Motion-graphics template (After Effects style); no camera gear | agent review |
| Lighting | soft / hard | soft light (almost no lit / shadow edge) | measured |
| Lighting | colour temperature | cool (daylight / cool-white LED) | measured |
| Lighting | overall lighting | Graphic only, no photographed light. Section 1: pure black background, white type. Section 2: pale cool blue-white gradient, soft drop shadows under cards. No key/fill/rim lighting. | agent review |
| Grade | colour grade | airy Japanese-style (bright, low saturation, lifted blacks) | measured |
| Grade | overall grade | Two-tone: high-contrast black + white type (0-4.1s), then airy pale blue/white, low saturation, cool, lifted — matches tool 'airy, low saturation, cool' for the light section only. | agent review |

</details>

- Note: lighting ratio, soft / hard, colour temperature and shot size are measured on the subject's pixels (the face when there is one, otherwise the in-focus region, which is an estimate); platform transcodes crush the shadows, so hardness and fill read conservative; camera angle, light source, catchlight and rim light follow the image readers. Where measurement and readers disagree, both are listed.

## Packaging layer (subtitles / styled text / stickers / sound-effect hits)

- 1 subtitle lines (middle, up to 1 rows): grey text, line height 5.6%; entrance: scale pop×1
- styled text ×1 (large size, tilted, green fill, multi-colour / gradient): "公"
- title ×10: "looking", "foraneditor", "1oolk", "Look no", "Get quality ed", "Book a project" …
- text label ×40: "Q Search", "Q Where canI", "canI get an ed", "Kreatively I M", "D", "Apply" …
- Stickers / GIFs: Laptop icon sticker popping in beside 'an editor' ×1, Instagram logo (gradient camera icon) with pink glow ×1, Emoji stickers: pleading face + fire, under 'Look no further' ×1, Phone/app mockup cards flying in (3 overlapping cards) ×1, Hand cursor clicking a phone mockup ×1, Hand cursor clicking the '+ Apply' pill ×1, Blue circled check badge ×1
- SFX hits on: title in ×7, text label in ×5
- Exports: `packaging/subtitles.srt`, `packaging/overlays.ass`, `packaging/timeline.json` (SRT is the subtitle timeline; ASS carries colour, outline, position and entrance animation, swap in the original font; timeline.json is the full timeline)

<details><summary>text timeline (44 rows)</summary>

| Time | Kind | Text | Style | In / out | SFX |
|---|---|---|---|---|---|
| 4.50–4.70s | title | Look no | grey text, blue outline, line height 8.2% (about 59px) | hard in / hard out | ding |
| 4.50–4.60s | styled text | 公 | green text, keywords highlighted in grey, bold, line height 16.2% (about 117px) | hard in / hard out | — |
| 5.00–6.10s | title | Get quality edits | black text, line height 11.0% (about 79px) | pop / hard out | — |
| 5.50–6.60s | title | Book a project | red text, keywords highlighted in blue, line height 8.5% (about 61px) | type-on / fade out (bounces / changes colour midway) | — |
| 5.80–6.10s | text label | D | grey text, keywords highlighted in white, line height 30.0% (about 216px) | fade in / hard out | pop |
| 8.00–8.10s | text label | Apply | blue text, white box, line height 10.3% (about 74px) | hard in / hard out | — |
| 8.30–8.60s | text label | Booked | white text, blue outline, line height 7.9% (about 57px) | hard in / hard out | pop |
| 9.00–9.10s | title | RevestaProleot | blue text, line height 5.0% (about 36px) | hard in / hard out | ding |
| 9.00–9.10s | text label | MvsotedEingProleet | grey text, line height 3.9% (about 28px) | hard in / hard out | — |
| 9.00–9.10s | text label | 2A045PM | white text, white outline, line height 3.6% (about 26px) | hard in / hard out | — |
| 9.00–9.10s | text label | DkeySaas ⏎ ImPayress ⏎ DomplatedProjects | grey text, line height 3.3% (about 24px) | hard in / hard out | — |
| 9.00–9.10s | text label | 24hAug19:00PM. | white text, line height 3.5% (about 25px) | hard in / hard out | — |
| 9.00–9.10s | text label | ewAppWorkflow ⏎ Conpeed | grey text, line height 2.9% (about 21px) | hard in / hard out | — |
| 9.00–9.10s | text label | WetrBhAug | white text, line height 3.1% (about 22px) | hard in / hard out | — |
| 9.00–9.10s | text label | 11:45AM. | white text, keywords highlighted in grey, line height 2.8% (about 20px) | hard in / hard out | — |
| 9.00–9.10s | text label | HiessteErpainerSAAS | grey text, line height 3.1% (about 22px) | hard in / hard out | — |
| 9.00–9.10s | text label | 5hA9_913AM | white text, line height 3.6% (about 26px) | hard in / hard out | — |
| 9.00–9.10s | text label | aerepnimetien | white text, line height 4.0% (about 29px) | hard in / hard out | — |
| 9.00–9.10s | text label | V12307PM | white text, line height 3.2% (about 23px) | hard in / hard out | — |
| 9.50–10.30s | text label | <Home | white text, line height 3.1% (about 22px) | type-on / hard out | ding |
| 9.50–10.60s | title | Client Feedback. | blue text, blue outline, keywords highlighted in blue, line height 4.7% (about 33px) | hard in / fade out | — |
| 9.50–10.10s | title | Reques | blue text, blue outline, keywords highlighted in white, line height 4.9% (about 35px) | hard in / hard out | — |
| 9.50–9.60s | text label | NewApplica ⏎ YourBook ⏎ Fri26thAu | grey text, keywords highlighted in black, line height 3.6% (about 26px) | hard in / hard out | — |
| 9.50–10.60s | text label | Audience Retention | grey text, black outline, line height 3.3% (about 24px) | type-on / fade out | — |
| 9.50–9.60s | text label | cInProgre | black text, line height 3.3% (about 24px) | hard in / hard out | — |
| 9.50–9.60s | text label | Marketing | black text, line height 4.2% (about 30px) | hard in / hard out | — |
| 9.50–10.10s | text label | Wedi24thA | grey text, line height 3.2% (about 23px) | slide in / hard out | — |
| 9.50–9.60s | text label | "InProgre ⏎ CompletedR ⏎ NewAppV ⏎ Wed13 | grey text, keywords highlighted in black, line height 3.9% (about 28px) | hard in / hard out | — |
| 9.50–9.60s | text label | Completed | grey text, line height 2.8% (about 20px) | hard in / hard out | — |
| 9.50–9.60s | text label | Website ExplainerSAAS | grey text, line height 3.5% (about 25px) | hard in / hard out | — |
| 9.50–9.60s | text label | St5hAug_9:13AM ⏎ Completed | white text, keywords highlighted in grey, line height 3.2% (about 23px) | hard in / hard out | — |
| 9.50–9.60s | text label | Launcher Animation ⏎ Te2ndAug_Z3:07PM | grey text, white outline, line height 3.8% (about 27px) | hard in / hard out | — |
| 9.80–10.30s | text label | Wed13thAug | grey text, line height 3.5% (about 25px) | hard in / hard out | — |
| 9.80–10.30s | text label | WebsiteExplainerSAAS ⏎ Sat5thAug9:13AM.  | white text, line height 3.1% (about 22px) | hard in / hard out | — |
| 9.90–10.30s | text label | New Applicati | grey text, line height 4.0% (about 29px) | hard in / hard out | — |
| 9.90–10.30s | text label | YourBookel ⏎ Fri 26th Aug ⏎ InProgres | white text, line height 3.6% (about 26px) | hard in / hard out | — |
| 9.90–10.30s | text label | Completed Pr | white text, line height 3.3% (about 24px) | hard in / hard out | — |
| 9.90–10.30s | text label | NewAppWonkricw ⏎ Completed | white text, line height 2.9% (about 21px) | hard in / hard out | — |
| 9.90–10.30s | text label | 11:45AM. | grey text, keywords highlighted in black, line height 2.8% (about 20px) | hard in / hard out | — |
| 10.00–10.10s | text label | QuickTurnover ⏎ Attention to detail | white text, black outline, line height 3.6% (about 26px) | hard in / hard out | — |
| 10.00–10.10s | text label | MarketingS | grey text, line height 2.9% (about 21px) | hard in / hard out | — |
| 10.00–10.10s | text label | InProgres | grey text, keywords highlighted in black, line height 3.8% (about 27px) | hard in / hard out | — |
| 10.00–10.20s | text label | MainPointsCovered ⏎ Creative &Trending V | white text, line height 3.5% (about 25px) | hard in / hard out | — |
| 11.00–11.90s | subtitle | Thank you for working with us. | grey text, line height 5.6% (about 41px) | pop (bounces / changes colour midway) | — |

</details>

**Stickers / GIFs / picture-in-picture**

| Time | Kind | Position | Motion | Confidence | Crop |
|---|---|---|---|---|---|
| 0.90–1.60s | Laptop icon sticker popping in beside 'an editor' | centre-left, beside the hook text | static | confirmed | — |
| 1.60–4.10s | Instagram logo (gradient camera icon) with pink glow | centre, above the wordmark | static | confirmed | — |
| 4.10–5.50s | Emoji stickers: pleading face + fire, under 'Look no further' | bottom centre | static | confirmed | — |
| 5.00–6.50s | Phone/app mockup cards flying in (3 overlapping cards) | centre-right, under 'Get quality edits' | static | confirmed | — |
| 5.80–6.00s | Hand cursor clicking a phone mockup | centre-right | static | confirmed | — |
| 8.00–8.60s | Hand cursor clicking the '+ Apply' pill | centre, below the pill | static | confirmed | — |
| 11.00–11.90s | Blue circled check badge | centre, above 'Project Completed.' | static | confirmed | — |

Remake: burn subtitles and styled text in with `packaging/overlays.ass` (ffmpeg -vf ass=overlays.ass), or rebuild them from timeline.json in CapCut / Remotion; stickers and GIFs need matching assets (meme / GIF libraries), crops are under packaging/.

## Remake plan

**1 3D render shot → 1 generation unit, 1 Seedance 2.5 call; code render / screen capture 3 shots → 1 code project (2 parts)**

- The default engine Seedance 2.0（含 Mini / Fast） cannot generate several shots in one call; with it you would generate shot by shot, 1 times. This plan is for Seedance 2.5 (≤30s per call, multi-shot in one call), 1 call in total
- Grouping: AI shots in the same scene joined by hard cuts are generated in one call; ≤30s per call; consecutive hard cuts inside a unit preferably ≤8s, at most 10s; split at dissolves / fades and scene changes
- Audio: the model can generate action sound effects and ambience along with the picture; voice-over is better done as separate TTS and mixed in, so copy and timing stay editable
- Packaging: the title, styled text, text label, sticker on the generated shots is post-production packaging: keep it out of the prompts, erase it from reference frames, and lay it back on from the packaging timeline after generation (assemble --overlays)

### Generation units

| Unit | Shots | Time | Duration | Mode | Continuity |
|---|---|---|---|---|---|
| G1 | #3 | 4.1–10.4s | 6.3s | single shot | first frame: generate an image matching the composition of source shot 3's first frame (shots/shot_003_first.jpg) |

**G1 · 3D render · shots #3 · 6.3s**

- References: `@视频1` source clip 4.1–10.4s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- Alternative: a 3D project. Have an LLM write a Blender script or a Three.js scene; model the characters / props once and render each shot from its own camera. Best for multiple angles and character consistency, and changing copy or shots is just a code change

```text
Square 1:1; high key (bright overall, almost no shadows), soft light (almost no lit / shadow edge), cool (daylight / cool-white LED), background clearly blurred (shallow depth of field / portrait mode). Follow the action, camera movement and cutting rhythm of @视频1.
4.13-10.40s: the light section. 'Look no further' with emoji, 'Get quality edits' with phone mockups flying in, 'Book a project' assembling, '+' tile, '+ Apply' pill clicked by a hand cursor, then the 'Request a Project' app UI (booked / in progress / completed lists) sliding in, overlaid by the 'Client Feedback' panel (Audience Retention, Quick Turnover, Attention to detail, Main Points Covered, Creative & Trending Visuals).
```

### Code composition

One Remotion / HTML project rebuilt from the text tracks and layout (text and UI are 100% controllable; changing copy is a data change). An LLM can write this project directly.

- Part 1: shots #1, #2 (0.0–4.1s)
- Part 2: shots #4 (10.4–11.9s)

Remake assets (all in the report folder; hand them over together with the data below to whoever writes the code, or to an LLM):
- `shots/shot_XXX_first.jpg` / `_last.jpg`: first / last frame of each shot at full size, for layout, type size and margins
- `shots/shot_XXX_strip.jpg`: key frames about every 0.5 s, to follow the animation
- `shots/shot_XXX_elements.jpg` and `_el_NN.jpg` / `_st_NN.jpg` / `_ly_NN.jpg`: full-size crop of every element once settled, numbered as in the motion timeline; redraw shapes from them, cut out icons, logos and illustrations that cannot be redrawn
- `packaging/overlays.ass`, `packaging/timeline.json`: timing, position and colour of the text

How to build the pictures (by the measured picture type):
- particles / point cloud: Three.js particle system (points sampled on the target shape, morph between shapes, bloom), rendered frame by frame with @remotion/three
- gradients / colour fields: CSS linear / radial gradients, or a few large circles with filter: blur() drifting slowly; glass cards with backdrop-filter
- line art / dots: SVG paths drawn on with stroke-dashoffset, or Canvas flow lines from a noise field / dots placed on a target shape; match stroke width, colour and density from the frame

Particle shots: what shape the particles form in each shot and how it moves decides whether the remake works; chapter cards, labels and counters go in an HTML layer on top. Build shot by shot from the table below, not one shared background.

| Shot | Time | Build | Picture | Camera | Colours | On-screen text |
|---|---|---|---|---|---|---|
| #1 | 0.0–0.9s | particles / point cloud | 0.00-0.93s: hook. White bold kinetic type on black: 'Still looking' (small) then 'for an editor' (larger, bold) slides in blurred and snaps sharp; a laptop icon pops beside it and a light-blue bar wipes across the line. No footage, no faces. | push in 60%/s, picture drifts up | ground #151117 · #141a29 #172945 #324c70 #a4b0c3 | — |
| #2 | 0.9–4.1s | gradients / colour fields | 0.93-4.13s: Instagram search demo. Instagram logo + wordmark fade in with pink glow, search bar appears, query types itself, then the result pill 'Kreatively / Motion Design' takes over the frame. All 2D motion graphics. | push in 3%/s, picture drifts up | ground #030208 · #2d2c30 #212225 #131417 #484749 | Still looking |
| #4 | 10.4–11.9s | line art / dots | 10.40-11.93s: outro. 'Client Feedback' list holds, then cuts to a white card: blue circled check badge, 'Project Completed.' and 'Thank you for working with us.', fading to dark. | static frame, elements move inside it | ground #5f5c61 · #5a5f6c #4e6580 #818289 #94969f | Project Completed. / Thank you for working with us. |

Per-shot motion timeline (measured: positions in % of frame width / height, colours sampled once the element settles; read together with the key-frame strip)

<details><summary>Motion #1 0.0–0.9s · 1 events</summary>

![#1 0.0–0.9s](shots/shot_001_strip.jpg)

- Ground #151117; other main colours #141a29 #172945 #324c70 #a4b0c3
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#1 0.0–0.9s](shots/shot_001_elements.jpg)

- Continuous layer: 2% of the frame moves through the whole shot (x 31%–64%, y 47%–53%), e.g. drifting gradients, particle flow, breathing glow
1. 0.07–0.87s · middle (x 0%–96%, y 20%–73%) · appears, unfolds rightward (draw-on / grow / wipe), ease-in · #232735 · text “Siilllooking / looking / foraneditor” · [crop](shots/shot_001_el_01.jpg)

</details>

<details><summary>Motion #2 0.9–4.1s · 4 events</summary>

![#2 0.9–4.1s](shots/shot_002_strip.jpg)

- Ground #030208; other main colours #2d2c30 #212225 #131417 #484749
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#2 0.9–4.1s](shots/shot_002_elements.jpg)

- [crop L1](shots/shot_002_ly_01.jpg) [crop L2](shots/shot_002_ly_02.jpg) · Continuous layer: 58% of the frame moves through the whole shot (x 0%–100%, y 29%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 1.00–1.07s · middle left (x 11%–40%, y 31%–40%) · disappears, instant · #2c2a33 · [crop](shots/shot_002_el_01.jpg)
2. 3.27–3.40s · top (x 42%–58%, y 27%–31%) · disappears, moves rightward, instant · #382165 · [crop](shots/shot_002_el_02.jpg)
3. 3.80–4.00s · middle left (x 0%–42%, y 33%–58%) · appears, slides leftward, ease-in · #060407 · [crop](shots/shot_002_el_03.jpg)
4. 4.00–4.07s · middle right (x 60%–100%, y 33%–53%) · changes, instant · #040205 · text “an editor” · [crop](shots/shot_002_el_04.jpg)

</details>

<details><summary>Motion #4 10.4–11.9s · 0 events</summary>

![#4 10.4–11.9s](shots/shot_004_strip.jpg)

- Ground #5f5c61; other main colours #5a5f6c #4e6580 #818289 #94969f
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#4 10.4–11.9s](shots/shot_004_elements.jpg)

- [crop L1](shots/shot_004_ly_01.jpg) [crop L2](shots/shot_004_ly_02.jpg) · Continuous layer: 100% of the frame moves through the whole shot (x 0%–100%, y 0%–100%), e.g. drifting gradients, particle flow, breathing glow

</details>

## Shot list

| # | Time | Length | Base picture | Material | Overlays | Camera | Picture | Remake |
|---|---|---|---|---|---|---|---|---|
| 1 | 00:00.000 | 0.93s | code / template render 91% | rendered by the creator | — | smooth move | 0.00-0.93s: hook. White bold kinetic typ… | code render · Part 1 |
| 2 | 00:00.933 | 3.20s | code / template render 93% | rendered by the creator | static sticker | smooth move | 0.93-4.13s: Instagram search demo. Insta… | code render · Part 1 |
| 3 | 00:04.133 | 6.27s | 3D render 88% | rendered by the creator | subtitle, title, static sticker | smooth move | 4.13-10.40s: the light section. 'Look no… | AI generation / 3D render · G1 |
| 4 | 00:10.400 | 1.53s | code / template render 89% | rendered by the creator | static sticker | handheld shake | 10.40-11.93s: outro. 'Client Feedback' l… | code render · Part 2 |

## Open questions

- Nothing needs a second look

## Appendix

### Shot by shot

Evidence, probabilities, text tracks and prompts per shot. Folded by default.

<details><summary>#1 00:00.000–00:00.933 · code / template render</summary>

![shot_001](shots/shot_001.jpg)

- Probabilities: code / template render 82%, 3D render 7%, AI-generated video 3%（fused_agent）
- Material: rendered by the creator
- On a dark ground the lit part is almost all fine dots / thin lines (only 17% of lit pixels shade gently, 7 bright peaks per 100 lit pixels): particle / point-cloud / wireframe graphics, not a shaded photo, 3D surface or AI picture
- Rendered texture: 91% flat colour blocks, 95% of pixels use only 1 colours, 23% axis-aligned edges
- 96% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- Per-frame sharpness oscillates periodically (period None frames, correlation 0.00) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Pure black background, no perspective, lighting or environment — nothing filmed
- [spideyyy-agent review] White kinetic type slides in with horizontal motion-blur smear (0.07-0.57s), glyphs perfectly stable, no deformation, flicker or texture boiling
- [spideyyy-agent review] Blue highlight bar wipes across 'for an editor' at ~0.83s — a 2D graphic wipe, not a 3D object
- Picture: 0.00-0.93s: hook. White bold kinetic type on black: 'Still looking' (small) then 'for an editor' (larger, bold) slides in blurred and snaps sharp; a laptop icon pops beside it and a light-blue bar wipes across the line. No footage, no faces.
- Text track (text in the picture/middle): Siilllooking / looking / foraneditor
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#2 00:00.933–00:04.133 · code / template render + code / editor overlays (static sticker)</summary>

![shot_002](shots/shot_002.jpg)

- Probabilities: code / template render 74%, 3D render 16%, 2D animation 3%（fused_agent）
- Material: rendered by the creator
- The picture is smooth colour gradients with almost no material texture (3% fine-texture pixels; footage, AI and 3D renders keep fabric / skin / noise texture): vector / gradient graphics drawn by code
- Rendered texture: 73% flat colour blocks, 95% of pixels use only 5 colours, 42% axis-aligned edges
- Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.42) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Flat black background; Instagram logo is the real brand asset, crisp vector with a 2D glow — not a filmed screen
- [spideyyy-agent review] Glassmorphism search pill with uniform highlight; query 'Where can I get an editor' types on character by character with a cursor
- [spideyyy-agent review] Result pill 'Kreatively | Motion Design' slides in; zero geometry wobble, no flicker, no deformation anywhere
- [spideyyy-agent review] Disagree with tool runner-up cg_3d 0.36: nothing here has 3D geometry, depth or shading beyond flat 2D glow/shadow
- Picture: 0.93-4.13s: Instagram search demo. Instagram logo + wordmark fade in with pink glow, search bar appears, query types itself, then the result pill 'Kreatively | Motion Design' takes over the frame. All 2D motion graphics.
- Text track (text in the picture/middle): Still looking
- Text track (text in the picture/middle): an editor / Instagam / Q Search / Instagzam
- Text track (text in the picture/middle): Q Where canI / canI get an editor
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#3 00:04.133–00:10.400 · 3D render + code / editor overlays (subtitles, title, static sticker)</summary>

![shot_003](shots/shot_003.jpg)

- Probabilities: 3D render 57%, code / template render 28%, AI-generated video 5%（fused_agent）
- Material: rendered by the creator
- Rendered texture: 69% flat colour blocks, 95% of pixels use only 10 colours, 24% axis-aligned edges
- Per-frame sharpness oscillates periodically (period 6 frames, correlation 0.06) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Pale blue/white flat gradient background; all type is flat vector kinetic type ('Look no further', 'Get quality edits', 'Book a project', '+ Apply')
- [spideyyy-agent review] Phone/app mockup cards fly in with soft drop shadows and slight perspective tilt — the only element that could be 3D-rendered mockups; geometry is perfectly stable, no deformation or flicker, so 2D cards with depth styling is equally plausible
- [spideyyy-agent review] Emoji stickers (pleading face, fire), hand-cursor click on 'Apply', app UI panels ('Request a Project', 'Client Feedback') slide in as flat vector cards
- [spideyyy-agent review] Lean code/template over the tool's cg_3d 0.65: the shot is overwhelmingly 2D motion graphics; 3D is at most the mockup cards
- Picture: 4.13-10.40s: the light section. 'Look no further' with emoji, 'Get quality edits' with phone mockups flying in, 'Book a project' assembling, '+' tile, '+ Apply' pill clicked by a hand cursor, then the 'Request a Project' app UI (booked / in progress / completed lists) sliding in, overlaid by the 'Client Feedback' panel (Audience Retention, Quick Turnover, Attention to detail, Main Points Covered, Creative & Trending Visuals).
- Camera / lighting: medium shot; moving camera (gimbal / handheld pan); high key (bright overall, almost no shadows); key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.0:1 (0.0 stops); soft light (almost no lit / shadow edge)
- Text track (subtitle/bottom): 公 / Website ExplainerSAAS / St5hAug_9:13AM / Completed
- Text track (subtitle/bottom): aerepnimetien / V12307PM / NewAppV / Wed13thAug11:45AM
- Text track (subtitle/bottom): Launcher Animation / Te2ndAug_Z3:07PM / LauncherAnimation / Tue 2ndAug23:07PM.
- Text track (subtitle/middle): Look no / CarrefourSupermarket / D / Book
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender
  - Video prompt: 4.13-10.40s: the light section. 'Look no further' with emoji, 'Get quality edits' with phone mockups flying in, 'Book a project' assembling, '+' tile, '+ Apply' pill clicked by a hand cursor, then the 'Request a Project' app UI (booked / in progress / completed lists) sliding in, overlaid by the 'Client Feedback' panel (Audience Retention, Quick Turnover, Attention to detail, Main Points Covered, Creative & Trending Visuals).

</details>

<details><summary>#4 00:10.400–00:11.933 · code / template render + code / editor overlays (static sticker)</summary>

![shot_004](shots/shot_004.jpg)

- Probabilities: code / template render 80%, 3D render 7%, AI-generated video 3%（fused_agent）
- Material: rendered by the creator
- On a light ground the dark part is almost all thin lines / dots (only 14% shade gently): line art, generative strokes or dot graphics, not a shaded photo or 3D surface
- Rendered texture: 86% flat colour blocks, 95% of pixels use only 1 colours, 24% axis-aligned edges
- Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.47) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- Nearly colourless frame (saturation 0.01) with only 1 colours: a flat UI / document picture, not a shaded 3D render
- [spideyyy-agent review] Flat white background, flat vector UI list and blue check-badge icon; 'Project Completed. Thank you for working with us.' in plain bold sans
- [spideyyy-agent review] Frame fades to near-black at the very end; no filmed material, no AI artefacts, no 3D geometry
- Picture: 10.40-11.93s: outro. 'Client Feedback' list holds, then cuts to a white card: blue circled check badge, 'Project Completed.' and 'Thank you for working with us.', fading to dark.
- Text track (text in the picture/middle): Project Completed.
- Text track (text in the picture/middle): Thank you for working with us.
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

### Notes

- Deterministic forensics is reliable on motion, whole-frame pan/zoom, rendered texture and 24→30 fps conversion; telling live action from AI from 3D relies on the VLM and human review.
- Platform transcoding usually strips metadata; missing metadata proves nothing.
- The full data is in `breakdown.json`; agents read the compact view with `rea-video summary`.

---

## Appendix — agent verification notes (spideyyy-agent, 2026-11-08)

These notes are my own checks on top of the tool output. They are NOT in `report.html`.

### Single biggest strength: MOTION GRAPHICS
Every one of the 8 beats has its own distinct animated treatment and there is not a single dead frame in 12s: motion-blur slide-in kinetic type (0.07–0.93s), type-on search with a live cursor (2.0–3.2s), glass result pill sliding in (3.5–4.1s), emoji pop + phone mockups flying in on staggered paths (4.1–6.0s), "Book a project" assembling letter-by-letter (6.0–7.5s), hand-cursor clicks on the mockup and the "+ Apply" pill (5.8s, 8.3s), app UI panels sliding over each other (9.0–10.4s), check-badge pop + fade to black (11.0–11.9s). Typography is the vehicle; the motion is the craft — it is what makes a 12s ad feel like 8 separate moments instead of 4 static cards.

### Voice-over transcript (verified, local Whisper tiny on `stems/vocals.wav`)
- 0.0–1.1s: "Still looking for an editor?"
- 3.9–4.9s: "Look no further."
- 5.3–6.9s: "Get quality edits that attract attention."
- 8.1–9.5s: "Book a project with us today."
English VO, 4 lines, ~5.4s of speech in 12s. Human vs TTS: **to confirm** — the tool leans TTS with low confidence; the vocals stem's f0 median 265 Hz hints a higher-pitched (possibly female) voice, but that stem may also carry a sung music vocal, so do not treat the gender/voice-type call as settled.

### VO-sync weakness (worth stealing the inverse of)
The VO LAGS the visuals in the back half: "Book a project" is on screen ~6.0–7.5s but spoken only at 8.1–9.5s (during the Apply click). The front half is tight ("Still looking for an editor?" lands exactly on the hook). For our own style: keep the front-half discipline — visual lands when the voice says it — and do not copy the back-half lag.

### Music BPM cross-check
Tool: 143.6 BPM, D minor, section change at 5.0s, beat strength 0.111 (weak beat grid). Independent check (RMS-onset autocorrelation on the mix): top candidate 142.9 BPM — agrees. The track reads as an upbeat stock bed with a loose beat rather than a driving pulse; cuts are NOT beat-synced (tool: beat-synced False).

### SFX count reconciliation
Tool verdict says 14 SFX = 6 raw transient events (1 whoosh at 5.25s, pops at 7.13s, 8.42s, 10.87s, 10.95s, 11.02s) + 8 anchored to text appearances (pop 0.59s on "for an editor", whooshes 2.42s + 2.96s on the search typing, ding 4.04s on the light-section transition, ding 4.46s on "Look no", pop 5.78s, dings 9.11s + 9.42s on the UI panels). 12 of 14 land on a text/sticker pop. No SFX list is complete without a VLM pass; treat counts as "at least 14".

### Shot 003 disagreement (my judgement, not the tool's verdict)
The tool's fusion keeps shot 003 (4.13–10.40s) as cg_3d at 0.88. I lean code/template (2D motion graphics): flat gradient background, flat vector type and UI cards, perfectly stable geometry, no deformation or flicker; the only plausibly-3D element is the phone mockups (soft shadows, slight tilt), which could equally be 2D cards with depth styling. My review gave code_render 0.55 / cg_3d 0.35. Overall production mix is therefore better read as ~85–90% code/template + ~10–15% 3D-rendered mockups, not the tool's 53% 3D / 47% code split. No live action, no AI video anywhere in the clip (0% real material per the tool; I agree — nothing here is filmed).

### Structure / arc (seconds, measured from a 4 fps contact sheet + tool shot bounds)
- 0.00–1.6s HOOK: "Still looking for an editor" kinetic type, black bg.
- 1.6–4.1s PROBLEM/SEARCH: Instagram search "Where can I get an editor" → result "Kreatively | Motion Design".
- 4.1–6.0s PROMISE: "Look no further" + emoji, "Get quality edits" + flying phone mockups.
- 6.0–7.5s CTA 1: "Book a project" + "+" tile.
- 7.5–9.0s CTA 2: "+ Apply" pill, hand cursor clicks.
- 9.0–10.4s PROOF: "Request a Project" app UI (booked / in progress / completed) → "Client Feedback" panel (5 items).
- 10.4–11.9s CLOSE: "Project Completed. Thank you for working with us." + check badge, fade to black.

### Build rules to steal
- Typography (line height as % of 720px frame height, from the OCR text timeline): hook "Still looking" 7.6% (~55px), "for an editor" 10.0% (~72px) bold white, centre, slight tilt; "Get quality edits" 11.0% (~79px, biggest line); "Book a project" 8.5%; "Apply" 10.3% blue; UI body text 2.8–4.0% (~20–29px); section headers ("Request a Project", "Client Feedback") 4.7–5.0% blue; "Project Completed." 6.9% (~50px). One line at a time, centre frame, hard pop-in with motion blur or scale — no word-by-word captions, no lower thirds.
- Colour: two-tone system — black + white type for the hook/search half, pale cool blue-white gradient for the demo/close half; single blue accent (#2D7DFF-ish) for CTAs and the check badge; Instagram gradient used only for the real logo.
- Cut pacing: 4 tool shots (15.1 cuts/min, 2.98s avg) but 8 graphic beats (~40 beats/min, new element every ~1.5s); one hard background change at 4.13s, everything else in-shot motion.
- Audio: VO 4 lines (see transcript); music 143.6 BPM D minor stock bed; 14 SFX, 12 on text/sticker pops (pop/whoosh/ding).
- Rebuild path: 100% code/template — Remotion/HTML can reproduce every shot; the only assets to source as files are the Instagram logo and the phone mockup screenshots. No footage, no AI video needed.

### Run notes
- First `decompose` run was OOM-killed (exit 137) because 5 sibling batch agents were running rea-video concurrently on a 7.7 GB machine. Re-ran once memory freed: clean, 308.6s, 4 shots, confidence 0.655 → 0.895 after visual review of 4/4 shots.
- One `apply-review` pass initially skipped all shots (invalid label key `still`; valid key is `still_motion`); fixed and re-ran — 4/4 merged.
- Manual fallbacks used while waiting: 2 fps + 4 fps frame extraction, Whisper tiny transcripts (mix + vocals stem), RMS-onset BPM autocorrelation. Music-stem Whisper run was killed mid-way as non-essential.
