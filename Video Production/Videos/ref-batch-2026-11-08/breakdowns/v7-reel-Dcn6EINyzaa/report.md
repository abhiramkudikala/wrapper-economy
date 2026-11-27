# Video breakdown: reel-Dcn6EINyzaa.mp4

**Verdict**: Mixed production: code / template render 51% + AI-generated video 39% + 3D render 10% (38% of the duration lacks evidence for live action vs AI, to confirm); overlays: styled text, text labels, static sticker, subtitles, title (composited in code / an editor); real material used: logo / brand mark (2.4s); references to prepare for the remake: logo / brand reference (1 shots); audio: voice + music 143.6BPM (stock library music) + 27 sound effects; packaging: 3 subtitle lines, styled text ×2, title ×2, text labels ×195, stickers / GIFs ×2, 27 sound effects land on text / sticker pops

- 31.0s · 1280×720 · 30.0fps · 16:9; 11 shots, 2.82s average; transitions: cut×7, flash cut×2, jump cut×1
- Confidence (duration-weighted) 80%; decided by: deterministic forensics + agent image review; spideyyy-agent reviewed 11/11 shots by eye; merged into the verdict
- Remake: 2 3D render shots + 5 AI video shots → 4 generation units, 4 Seedance 2.5 calls; code render / screen capture 4 shots → 1 code project (3 parts) (see “Remake plan”)
- ⚠️ 7 open questions, see “Open questions” first: Shot #4 (11.3–15.5s): AI or live action, to confirm: only a sharpness rhythm, no…

<!--mix-->

| Base picture | Duration | Share |
|---|---|---|
| code / template render | 15.77s | 51% |
| AI-generated video | 12.23s | 40% |
| 3D render | 3.0s | 10% |

![storyboard](storyboard.jpg)

## Content and structure

- No whole-video summary (needs the VLM or an agent watching the full video); subtitle text is under “Packaging layer”

## Cast, scenes and props

For the remake, give every character one reference image (`@image`) used across all generation units and copy the look below into the first-frame prompts, so the character stays the same from shot to shot.

| Id | Name | Kind | Look | Role | Voice | Shots |
|---|---|---|---|---|---|---|
| A | Male narrator (voice only) | person | Never seen - voice only | Narrator - delivers the whole script in a calm, measured male voice (~149Hz) | Calm male voice-over, clear and unhurried; the tool flags it as sung/rap-rhythmi | #1, #2, #3, #4, #5, #6, #7, #8, #9, #10, #11 |

**Scenes**

| Scene | Where | When | Set / light | Shots |
|---|---|---|---|---|
| S1 | Dark signal-space (code render) | 0-7.8s | Near-black void, white hairline signal lines, blue glow nodes, tiny text labels | #1 |
| S2 | White void (orb + rings) | 7.8-11.3s | Clean white ground, black disc with blue rim, expanding blue rings, OpenAI card | #2, #3 |
| S3 | Bright seascape | 11.3-15.5s | Pale blue sea and sky, prompt bar, bursting poster cards | #4 |
| S4 | Misty forest + code editor | 15.5-21s | Foggy evergreen forest; dark VS Code window composited over it; red tint in shot 007, glowing cube in 008 | #5, #6, #7, #8 |
| S5 | Cream data-paper (constellation -> tree) | 21-26.6s | Textured cream paper, orange labelled dots resolving into a brown branching tree | #9, #10 |
| S6 | Wildflower field under blue sky | 26.6-31s | White wildflowers, blue sky, soft clouds; OpenAI logo end card | #11 |

**Props / products / logos**

- OpenAI logo + wordmark (shots #3, #11): White card with black wordmark at ~9.5-11.3s; white logo+wordmark end card at ~29.5-31s
- ChatGPT-style prompt bar ('What will we build?', '5.5 Medium (shots #4): Frosted-glass UI mock, not a real screen recording
- Typographic poster cards (BEYOND THE NOISE, PERSPECTIVE) (shots #4): Flat poster art bursting from the prompt bar
- VS Code-style editor window (process_task code, green checks (shots #5, #6, #7, #8): UI mock composited over the forest; check/X annotations are post-production

## Sound

![audio](audio.png)

- loudness -15.5 dBFS, peak -0.3 dBFS; sound runs across cuts, laid in post as one bed (background changes 5.9dB at cuts vs 5.2dB within shots)
- Sources: Video type: voice-over / talking head + music → voice: TTS voice-over; music: stock library music (leaning, to confirm); SFX: added in post from an SFX library / editor (leaning, to confirm)

**Voice**

- 55% of the duration; pitch about 149.0Hz (male-leaning); sung
- Source: TTS voice-over (tts 64%, human_recording 27%, ai_video_native 9%)
  - Voice and background sound run across cuts: the voice-over was laid on separately in post (TTS or a human voice-over)
- Remake: capsule-cinema DoubaoTTSTool / UniversalTTSTool (or a MiniMax cloned voice); use duration-controlled TTS when it must fit the original time window

**Music**

- Tempo: 143.6 BPM (or 71.8/287.1); key F major (confidence 0.804); 69% of the duration (9.0–30.5s); section changes at 4.5s, 8.5s; ending: ends_with_video
- Cuts vs beat: 50% of cuts land on a beat (chance: about 23%)
- Source: stock library music (existing_library 52%, ai_generated 30%, popular_song 17%)
  - The music is a bed under the picture: in a regular video the bed usually comes from a stock library (prior)
  - Music and video end together: edited to length or custom-made (either source possible, weak evidence)
  - How to confirm: Check the music tag on the original Douyin / Xiaohongshu / TikTok post: a song title → existing track; "original sound - @creator" → uploaded by the creator (for music videos, usually an AI song)
  - How to confirm: Run it through Shazam / ACRCloud or another song-ID service: a hit means an existing song
- Remake: The original track leans stock library music: search a library by BPM / mood / key for a similar track, or generate a royalty-free track in a similar style with AI

**Sound effects** (27)

<details><summary>all 27 sound effects</summary>

| Time | Type | Description | On screen | Basis |
|---|---|---|---|---|
| 2.42s | whoosh | text label "thogis" appears | text label "thogis" appears | deterministic_anchored |
| 5.07s | hit | text label "image_prompt.txt" appears | text label "image_prompt.txt" appears | deterministic_anchored |
| 5.39s | ding | text label "meeting at 5pm" appears | text label "meeting at 5pm" appears | deterministic_anchored |
| 5.91s | hit | text label "12 new messages" appears | text label "research_final_v" appears | deterministic_anchored |
| 7.05s | pop | — | text label "Kd-dde" appears | signal candidate (low confidence) |
| 7.14s | pop | — | text label "Kd-dde" appears | signal candidate (low confidence) |
| 9.55s | whoosh | text label "OpenAl" appears | title "OpenAl" appears | deterministic_anchored |
| 11.57s | hit | text label "What will we bui" appears | title "What will we bui" appears | deterministic_anchored |
| 12.62s | ding | styled text "ild?" appears | styled text "ild?" appears | deterministic_anchored |
| 13.44s | ding | text label "BEYOND" appears | text label "BEYOND" appears | deterministic_anchored |
| 14.00s | whoosh | text label "个" appears | text label "BEYOND" appears | deterministic_anchored |
| 15.09s | whoosh | text label "Seconds." appears | title "Seconds." appears | deterministic_anchored |
| 16.07s | ding | text label "FileEditViewGoRu" appears | text label "FileEditViewGoRu" appears | deterministic_anchored |
| 17.05s | pop | text label "if not output.is" appears | text label "if not output.is" appears | deterministic_anchored |
| 17.86s | pop | text label "options = explor" appears | text label "options = explor" appears | deterministic_anchored |
| 18.44s | whoosh | text label "File" appears | text label "File" appears | deterministic_anchored |
| 18.99s | ding | text label "Edit" appears | text label "Edit" appears | deterministic_anchored |
| 19.95s | pop | text label "WindowHelp" appears | text label "11 12" appears | deterministic_anchored |
| 20.52s | pop | text label "FileEdit" appears | text label "FileEdit" appears | deterministic_anchored |
| 20.94s | ding | text label "Feedback" appears | text label "Feedback" appears | deterministic_anchored |
| 21.93s | pop | text label "Cliegtse" appears | text label "Cliegtse" appears | deterministic_anchored |
| 22.51s | ding | text label "Requests" appears | text label "Requests" appears | deterministic_anchored |
| 24.57s | pop | text label "6" appears | subtitle "Plans" appears | deterministic_anchored |
| 25.12s | whoosh | text label "342" appears | text label "342" appears | deterministic_anchored |
| 25.82s | ding | text label "6↓" appears | text label "6↓" appears | deterministic_anchored |
| 25.96s | ding | text label "3↓" appears | text label "3↓" appears | deterministic_anchored |
| 29.94s | pop | text label "OpenAl" appears | text label "OpenAl" appears | deterministic_anchored |

</details>

- Source: added in post from an SFX library / editor (library_editor 57%, ai_native 29%, live_sync 14%)
  - Cartoon SFX in 3D / animated videos are also often procedurally synthesised or added from a library (e.g. the capsule-cinema plush recipe synthesises them)
- Remake: Place by timestamp: capsule-cinema SoundEffectsTool / an SFX library, or synthesise procedurally like the plush recipe (pitched to the music key)

- Separated stems: `stems/original.wav` (original), `stems/vocals.wav` (dry voice; transient sound effects land here too), `stems/music.wav` (music + ambience)
<!--stems-->

## Camera, lighting and editing

- Visual style: Faceless OpenAI brand film: no people, no presenter. Airy minimalism - dark signal-chaos resolving into bright white/blue daylight; flat vector graphics + AI-generated nature scenery + composited UI m
- Framing: shot size wide shot 78%, medium shot 15%, medium close-up 7%; camera angle eye level; subject is the in-focus region (no face; shot size is an estimate)
- Camera: moving camera (gimbal / handheld pan) 98%, handheld 2%; typical move push-in
- Lighting: outdoor backlight (sun or bright sky behind the subject). Key light frontal (from the camera side; both sides of the subject about equally bright), from above (ceiling light / street lamp / high source); lighting ratio about 1.2:1 (0.3 stops); hard light (sharp shadow edge); colour temperature cool (daylight / cool-white LED); background clearly blurred (shallow depth of field / portrait mode)
- (not live footage: the above describes the light in the picture, for generation prompts, not a shooting plan)
- Grade: natural (close to the original colours); normal saturation, low contrast, lifted blacks (greyish shadows), overall cool
- Editing: 19.4 cuts per minute, 2.82s average shot; no live-action shots

<details><summary>Per-item measurements and image readings (19)</summary>

| Aspect | Item | Verdict | Sources |
|---|---|---|---|
| Framing | shot size | wide shot | measured; agent review |
| Framing | camera angle | eye level | agent review |
| Framing | composition | Flowers lower half, sky upper half; text and logo centred | agent review |
| Camera | camera support | cannot be determined (generated or stock footage) | measured: moving camera (gimbal / handheld pan); agent review |
| Camera | lens | cannot be determined | agent review |
| Camera | speed | normal | agent review |
| Camera | set-ups / locations | No real camera setups: the video is a composite of code-rendered motion graphics (shots 001-003, 009-010), AI-generated/stock scenery (004, 005, 008, 011) and composited UI mocks (005-008). No people, no handheld, no tripod - all camera moves are slow push-ins/pull-outs applied in post or in generation. | agent review |
| Camera | likely gear | No camera. Built in a motion-graphics / compositing tool (After Effects / Remotion-style pipeline) with AI-generated scenery (likely Sora, given it is an OpenAI ad) and rendered UI mocks. | agent review |
| Lighting | location | outdoors; daytime | agent review |
| Lighting | key light | bright daylight from above | agent review |
| Lighting | soft / hard | hard light (sharp shadow edge) | measured; agent review: soft light |
| Lighting | fill | none | agent review |
| Lighting | rim / backlight | none | agent review |
| Lighting | practicals | none | agent review |
| Lighting | colour temperature | cool (daylight / cool-white LED) | measured; agent review: cool |
| Lighting | lighting set-up | Bright high-key daylight, low contrast, lifted blacks | agent review |
| Lighting | overall lighting | No photographed lighting: each section is lit by its own render - dark signal-space (001), clean white void (002-003), bright high-key daylight (004, 011), foggy cool forest (005-008), flat cream paper (009-010). Overall grade: cool, low contrast, lifted blacks, airy - except the dark opening. | agent review |
| Grade | colour grade | natural (close to the original colours) | measured; agent review: Bright natural daylight grade - saturated blue sky, white flowers, low contrast, airy |
| Grade | overall grade | Cool and airy throughout after the dark opening: pale blues/whites, low saturation, low contrast, lifted blacks. The opening 0-7.8s is the only dark section (near-black with white lines and blue glow). The red-tinted forest in shot 007 is the only warm accent. | agent review |

</details>

- Note: lighting ratio, soft / hard, colour temperature and shot size are measured on the subject's pixels (the face when there is one, otherwise the in-focus region, which is an estimate); platform transcodes crush the shadows, so hardness and fill read conservative; camera angle, light source, catchlight and rim light follow the image readers. Where measurement and readers disagree, both are listed.

## Packaging layer (subtitles / styled text / stickers / sound-effect hits)

- 3 subtitle lines (top, up to 1 rows): white text, line height 4.3%; entrance: hard in×2, scale pop×1; keywords change colour as they are spoken
- styled text ×2 (large size, blue fill, green fill, multi-colour / gradient): "ild?", "options = expl"
- title ×3: "OpenAl", "What will we b", "Seconds."
- text label ×349 (7 of them follow an object): "too many tabs", "memory.consume", "queue.push(ran", "ect(signal); r", "reg,", "thoughts" …
- counter ×7: "0", "7", "10", "10 11", "10", "6" …
- Stickers / GIFs: Centre text cycling 'One place to Imagine / Build / Discover' with the keyword in blue - the main title of the payoff, not in the tool's text list as a title ×1, White OpenAI logo + wordmark end card over the flower field ×1
- SFX hits on: text label in ×22, title in ×3, styled text in ×1, subtitle in ×1
- Placed by spoken line ×1 (with new wording they follow the line, not the old second): Centre text cycling 'One → 0.5s after "Plans"
- Exports: `packaging/subtitles.srt`, `packaging/overlays.ass`, `packaging/timeline.json` (SRT is the subtitle timeline; ASS carries colour, outline, position and entrance animation, swap in the original font; timeline.json is the full timeline)

<details><summary>text timeline (120 rows)</summary>

| Time | Kind | Text | Style | In / out | SFX |
|---|---|---|---|---|---|
| 8.00–9.20s | text label | connected. | black text, white outline, line height 4.7% (about 34px) | hard in / shrink out (bounces / changes colour midway) | — |
| 11.50–12.40s | title | What will we build? | black text, line height 6.7% (about 48px) | hard in / hard out | hit |
| 11.50–12.50s | text label · follows an object | +Design typography posters that stop scr | white text, grey outline, line height 3.8% (about 28px) | type-on / slide out | — |
| 11.50–11.60s | text label | 个 | blue text, line height 3.1% (about 22px) | hard in / hard out | — |
| 11.50–12.30s | text label | 5.5Medium | white text, line height 2.8% (about 20px) | hard in / slide out | — |
| 12.50–12.60s | styled text | ild? | blue text, blue outline, line height 18.3% (about 132px) | hard in / hard out | ding |
| 12.50–12.60s | text label | 个 | white text, blue box, line height 8.5% (about 61px) | hard in / hard out | — |
| 12.50–12.60s | text label | 5.5Medium | grey text, line height 7.9% (about 57px) | hard in / hard out | — |
| 13.00–13.10s | counter | 0 | white text, grey outline, bold, line height 13.9% (about 100px) | hard in / hard out | — |
| 13.00–13.10s | counter | 7 | white text, keywords highlighted in blue, line height 13.3% (about 96px) | hard in / hard out | — |
| 13.00–13.10s | text label | wr | grey text, line height 7.5% (about 54px) | hard in / hard out | — |
| 13.50–13.60s | text label | BEYOND | orange text, yellow box, line height 9.9% (about 71px) | hard in / hard out | ding |
| 13.50–13.60s | text label | THENOSE | red text, orange outline, yellow box, keywords highlighted in orange, line height 12.6% (about 91px) | hard in / hard out | — |
| 13.50–13.60s | text label | Your design | pink text, pink outline, line height 5.6% (about 40px) | hard in / hard out | — |
| 13.50–13.60s | text label | isunder | red text, line height 4.2% (about 30px) | hard in / hard out | — |
| 13.50–13.60s | text label | PERSPECTIVE | grey text, black box, line height 13.5% (about 97px) | hard in / hard out | — |
| 13.90–14.40s | text label | 个 | blue text, blue box, line height 5.0% (about 36px) | hard in / shrink out | — |
| 14.00–14.10s | text label | BEYOND | orange text, orange outline, yellow box, gradient, line height 9.9% (about 71px) | hard in / hard out | whoosh |
| 14.00–14.10s | text label | THE NOISE | red text, orange outline, yellow box, line height 10.6% (about 76px) | hard in / hard out | — |
| 14.00–14.10s | text label | PERSPEC | grey text, black outline, black box, line height 13.1% (about 94px) | hard in / hard out | — |
| 14.00–14.10s | text label | Ctrl | white text, grey outline, line height 3.5% (about 25px) | hard in / hard out | — |
| 14.50–14.60s | text label | 个 | white text, blue box, line height 8.6% (about 62px) | hard in / hard out | — |
| 14.50–14.60s | text label | S | blue text, line height 8.3% (about 60px) | hard in / hard out | — |
| 15.00–15.50s | title | Seconds. | black text, keywords highlighted in blue, line height 10.0% (about 72px) | hard in / hard out | whoosh |
| 15.50–15.60s | text label | FileEditViewGoRun | grey text, keywords highlighted in grey, line height 2.6% (about 19px) | hard in / hard out | — |
| 15.50–15.60s | text label | Window | grey text, line height 2.4% (about 17px) | hard in / hard out | — |
| 15.50–15.60s | text label | Help | grey text, keywords highlighted in grey, line height 2.5% (about 18px) | hard in / hard out | — |
| 15.50–15.60s | text label | Terminal | grey text, keywords highlighted in black, line height 2.2% (about 16px) | hard in / hard out | — |
| 15.50–15.60s | text label | Python3.11.564-bit | black text, line height 2.6% (about 19px) | hard in / hard out | — |
| 15.50–15.60s | text label | Ln11,Col1 | blue text, bold, line height 2.6% (about 19px) | hard in / hard out | — |
| 15.50–15.60s | text label | Spaces:4 | blue text, line height 2.5% (about 18px) | hard in / hard out | — |
| 15.50–15.60s | text label | LF | blue text, keywords highlighted in blue, line height 2.4% (about 17px) | hard in / hard out | — |
| 15.50–15.60s | text label | UTF-8 | blue text, keywords highlighted in blue, line height 2.2% (about 16px) | hard in / hard out | — |
| 15.50–15.60s | text label | Python | blue text, keywords highlighted in blue, line height 2.4% (about 17px) | hard in / hard out | — |
| 15.50–15.60s | text label | main | grey text, line height 1.9% (about 14px) | hard in / hard out | — |
| 16.00–16.10s | text label | FileEditViewGoRun | black text, line height 2.4% (about 17px) | hard in / hard out | ding |
| 16.00–16.10s | text label | Terminal | grey text, line height 2.4% (about 17px) | hard in / hard out | — |
| 16.00–16.10s | text label | Window | grey text, line height 2.4% (about 17px) | hard in / hard out | — |
| 16.00–16.60s | text label | Help | grey text, line height 2.3% (about 16px) | slide in | — |
| 16.00–16.10s | text label | process_task(task): ⏎ context = gather_c | blue text, keywords highlighted in white, line height 2.8% (about 20px) | hard in / hard out | — |
| 16.00–16.60s | text label | def | pink text, purple outline, line height 2.1% (about 15px) | hard in | — |
| 16.00–16.10s | text label | signals = analyze(context) | blue text, keywords highlighted in grey, line height 2.2% (about 16px) | hard in / hard out | — |
| 16.00–16.60s | text label | signals =analyze(context) ⏎ options =exp | black text, keywords highlighted in white, line height 2.7% (about 20px) | hard in / fade out | — |
| 16.00–16.60s | text label | latemcy_target^="SECOMDS | cyan text, keywords highlighted in white, line height 3.3% (about 23px) | type-on / hard out | — |
| 16.00–16.80s | text label | for option in option. | pink text, keywords highlighted in black, line height 3.0% (about 22px) | pop / fade out | — |
| 16.00–16.10s | text label | 6 | black text, keywords highlighted in grey, line height 1.8% (about 13px) | hard in / hard out | — |
| 16.00–16.10s | counter | 10 | grey text, line height 2.1% (about 15px) | hard in / hard out | — |
| 16.00–16.70s | text label | if not output.is_valid: | pink text, keywords highlighted in black, line height 3.1% (about 22px) | type-on | — |
| 16.00–16.60s | counter | 10 ⏎ 11 | black text, keywords highlighted in grey, line height 2.1% (about 15px) | type-on | — |
| 16.00–16.10s | text label | output=debug | black text, line height 2.8% (about 20px) | hard in / hard out | — |
| 16.00–16.60s | text label | 12 | black text, keywords highlighted in grey, line height 2.1% (about 15px) | type-on / fade out | — |
| 16.00–16.60s | text label | 13 | grey text, keywords highlighted in grey, line height 2.4% (about 17px) | type-on | — |
| 16.00–16.60s | text label | 14 | black text, keywords highlighted in grey, line height 2.2% (about 16px) | type-on | — |
| 16.00–16.10s | text label | return | black text, line height 2.4% (about 17px) | hard in / hard out | — |
| 16.00–16.10s | text label | fina | black text, line height 2.5% (about 18px) | hard in / hard out | — |
| 16.00–16.60s | text label | Ln11,Col1 | blue text, keywords highlighted in blue, line height 2.6% (about 19px) | fade in | — |
| 16.00–16.60s | text label | Spaces:4 | grey text, keywords highlighted in blue, line height 2.4% (about 17px) | fade in | — |
| 16.00–16.60s | text label | Python | black text, keywords highlighted in blue, line height 2.4% (about 17px) | fade in | — |
| 16.00–16.60s | text label | Python3.11.564-bit | black text, keywords highlighted in grey, line height 2.4% (about 17px) | pop / hard out | — |
| 16.00–16.60s | text label | LF | black text, keywords highlighted in grey, line height 1.9% (about 13px) | slide in | — |
| 16.00–16.60s | text label | main | grey text, keywords highlighted in grey, line height 2.1% (about 15px) | slide in / fade out | — |
| 16.40–16.70s | text label | context =gather_context(task) | blue text, keywords highlighted in cyan, line height 2.9% (about 21px) | hard in / fade out | — |
| 16.40–16.70s | text label | (andno)6nqap =ndno | cyan text, keywords highlighted in white, line height 2.6% (about 19px) | hard in / fade out | — |
| 16.50–16.60s | text label | Edit | grey text, line height 2.1% (about 15px) | hard in / hard out | — |
| 16.50–16.60s | text label | View | grey text, keywords highlighted in grey, line height 2.1% (about 15px) | hard in / hard out | — |
| 16.50–16.60s | text label | Go | grey text, keywords highlighted in grey, line height 2.1% (about 15px) | hard in / hard out | — |
| 16.50–16.60s | text label | Terminal | grey text, keywords highlighted in grey, line height 2.4% (about 17px) | hard in / hard out | — |
| 16.50–16.60s | text label | Window | grey text, line height 2.4% (about 17px) | hard in / hard out | — |
| 16.50–16.60s | text label | File | grey text, keywords highlighted in grey, line height 1.7% (about 12px) | hard in / hard out | — |
| 16.50–16.60s | text label | Run | grey text, keywords highlighted in grey, line height 1.9% (about 14px) | hard in / hard out | — |
| 16.50–16.60s | text label | process_task(task): | black text, keywords highlighted in cyan, line height 3.1% (about 22px) | hard in / hard out | — |
| 16.50–16.70s | text label | output=refine(result) | grey text, keywords highlighted in white, line height 2.8% (about 20px) | hard in | — |
| 16.50–16.80s | text label | return finalize(output) | pink text, line height 2.8% (about 20px) | hard in | — |
| 16.50–16.60s | text label | UTF-8 | grey text, line height 1.9% (about 14px) | hard in / hard out | — |
| 16.70–17.10s | text label | FileEditViewGoRunTerminal | grey text, line height 2.1% (about 15px) | hard in / hard out | — |
| 16.70–17.10s | text label | Window | grey text, keywords highlighted in black, line height 2.2% (about 16px) | hard in / hard out | — |
| 16.70–17.10s | text label | context=gather_context(task) ⏎ signals = | black text, keywords highlighted in white, line height 2.6% (about 19px) | hard out | — |
| 16.70–17.10s | text label | for option in options: | pink text, keywords highlighted in black, line height 2.6% (about 19px) | hard in / hard out | — |
| 16.70–17.10s | text label | finalize(output) | blue text, keywords highlighted in cyan, line height 3.1% (about 22px) | hard out | — |
| 16.80–17.10s | text label | def process_task(task): | pink text, bold, line height 2.9% (about 21px) | fade in / hard out | — |
| 16.80–17.10s | text label | latemcy_target^="SECoMDS" | black text, line height 3.2% (about 23px) | fade in / hard out | — |
| 16.80–17.20s | text label | 10 ⏎ 11 ⏎ 12 ⏎ 13 ⏎ return | black text, keywords highlighted in grey, line height 2.2% (about 16px) | hard in / hard out | — |
| 16.80–17.10s | text label | output=debug(output) | grey text, keywords highlighted in white, line height 2.8% (about 20px) | fade in / hard out | — |
| 16.80–17.10s | text label | Python 3.11.5 64-bit | black text, keywords highlighted in grey, line height 2.4% (about 17px) | fade in / hard out | — |
| 16.90–17.10s | text label | Help | grey text, line height 2.9% (about 21px) | hard in / hard out | — |
| 16.90–17.10s | text label | options =explore(signals) | blue text, keywords highlighted in white, line height 2.6% (about 19px) | fade in / hard out | — |
| 16.90–17.10s | text label | result=evalute(option) | cyan text, keywords highlighted in grey, line height 2.8% (about 20px) | hard in / hard out | — |
| 16.90–17.10s | text label | main | grey text, keywords highlighted in grey, line height 1.9% (about 14px) | hard in / hard out | — |
| 17.00–17.10s | text label | if not output.is_valid: | pink text, line height 3.5% (about 25px) | hard in / hard out | pop |
| 17.00–17.10s | text label | 14 | grey text, black outline, line height 1.8% (about 13px) | hard in / hard out | — |
| 17.00–17.10s | text label | Ln11,Col1 | black text, keywords highlighted in blue, line height 2.4% (about 17px) | hard in / hard out | — |
| 17.00–17.10s | text label | Spaces:4 | black text, keywords highlighted in grey, line height 2.4% (about 17px) | hard in / hard out | — |
| 17.00–17.10s | text label | Python | grey text, line height 2.4% (about 17px) | hard in / hard out | — |
| 17.00–17.10s | text label | LF | black text, keywords highlighted in blue, line height 1.7% (about 12px) | hard in / hard out | — |
| 17.50–17.60s | text label | Window | grey text, keywords highlighted in grey, line height 3.6% (about 26px) | hard in / hard out | — |
| 17.50–17.60s | text label | Help | grey text, line height 3.5% (about 25px) | hard in / hard out | — |
| 17.50–17.60s | text label | process_task(task): | cyan text, line height 4.4% (about 32px) | hard in / hard out | — |
| 17.50–17.60s | text label | def | pink text, keywords highlighted in green, line height 3.8% (about 27px) | hard in / hard out | — |
| 17.50–17.60s | text label | context = gather_context(task) | white text, line height 4.3% (about 31px) | hard in / hard out | — |
| 17.50–17.60s | text label | signals = analyze(context) | cyan text, line height 4.3% (about 31px) | hard in / hard out | — |
| 17.50–17.60s | styled text | options = explore(signals) | green text, green outline, keywords highlighted in black, line height 4.4% (about 32px) | hard in / hard out | — |
| 17.50–17.60s | text label | latemcy_target^="SECOMDS' | cyan text, gradient, keywords highlighted in white, line height 4.2% (about 30px) | hard in / hard out | — |
| 17.90–18.60s | text label | options = explore(signals) | black text, cyan outline, keywords highlighted in green, line height 4.3% (about 31px) | hard in / hard out | pop |
| 17.90–18.70s | text label | result = evalute(option) | cyan text, keywords highlighted in white, line height 4.2% (about 30px) | hard out (bounces / changes colour midway) | — |
| 18.00–18.10s | text label | File | grey text, keywords highlighted in grey, line height 3.2% (about 23px) | hard in / hard out | — |
| 18.00–18.10s | text label | Run | grey text, keywords highlighted in grey, line height 3.5% (about 25px) | hard in / hard out | — |
| 18.00–18.10s | text label | Terminal | grey text, keywords highlighted in grey, line height 3.3% (about 24px) | hard in / hard out | — |
| 18.00–18.10s | text label | Window | black text, grey outline, line height 3.3% (about 24px) | hard in / hard out | — |
| 18.00–18.10s | text label | Help | grey text, keywords highlighted in grey, line height 3.6% (about 26px) | hard in / hard out | — |
| 18.00–18.10s | text label | Edit | black text, grey outline, line height 3.1% (about 22px) | hard in / hard out | — |
| 18.00–18.10s | text label | View | black text, grey outline, keywords highlighted in grey, line height 3.1% (about 22px) | hard in / hard out | — |
| 18.00–18.10s | text label | Go | black text, grey outline, line height 3.1% (about 22px) | hard in / hard out | — |
| 18.00–19.30s | text label | context = gather_context(task) ⏎ signals | white text, line height 4.9% (about 35px) | type-on / hard out (bounces / changes colour midway) | — |
| 18.00–19.10s | text label · follows an object | latency_targ | red text, brown outline, keywords highlighted in black, line height 4.9% (about 35px) | hard in | — |
| 18.00–18.10s | text label | option | black text, white outline, line height 4.3% (about 31px) | hard in / hard out | — |
| 18.00–18.10s | text label | for | pink text, line height 3.9% (about 28px) | hard in / hard out | — |
| 18.00–18.10s | text label | in options: | pink text, keywords highlighted in black, line height 4.0% (about 29px) | hard in / hard out | — |
| 18.00–18.10s | text label | 8 | black text, white outline, bold, line height 1.9% (about 14px) | hard in / hard out | — |
| 18.00–18.10s | text label | 9 | black text, bold, line height 1.9% (about 14px) | hard in / hard out | — |
| 18.00–18.10s | text label | 10 | black text, white outline, bold, line height 2.6% (about 19px) | hard in / hard out | — |

</details>

**Stickers / GIFs / picture-in-picture**

| Time | Kind | Position | Motion | Confidence | Crop |
|---|---|---|---|---|---|
| 26.60–29.50s | Centre text cycling 'One place to Imagine / Build / Discover' with the keyword in blue - the main title of the payoff, not in the tool's text list as a title | centre frame | static | confirmed | — |
| 29.50–31.00s | White OpenAI logo + wordmark end card over the flower field | centre frame | static | confirmed | — |

| Time | Layer | Spoken line |
|---|---|---|
| 26.60s | Centre text cycling 'One | 0.5s after "Plans" |

Remake: burn subtitles and styled text in with `packaging/overlays.ass` (ffmpeg -vf ass=overlays.ass), or rebuild them from timeline.json in CapCut / Remotion; stickers and GIFs need matching assets (meme / GIF libraries), crops are under packaging/.

## Remake plan

**2 3D render shots + 5 AI video shots → 4 generation units, 4 Seedance 2.5 calls; code render / screen capture 4 shots → 1 code project (3 parts)**

- The default engine Seedance 2.0（含 Mini / Fast） cannot generate several shots in one call; with it you would generate shot by shot, 7 times. This plan is for Seedance 2.5 (≤30s per call, multi-shot in one call), 4 calls in total
- Grouping: AI shots in the same scene joined by hard cuts are generated in one call; ≤30s per call; consecutive hard cuts inside a unit preferably ≤8s, at most 10s; split at dissolves / fades and scene changes
- Audio: the model can generate action sound effects and ambience along with the picture; voice-over is better done as separate TTS and mixed in, so copy and timing stay editable
- Packaging: the text label, title, styled text, counter, sticker on the generated shots is post-production packaging: keep it out of the prompts, erase it from reference frames, and lay it back on from the packaging timeline after generation (assemble --overlays)

### Generation units

| Unit | Shots | Time | Duration | Mode | Continuity |
|---|---|---|---|---|---|
| G1 | #2 | 7.8–8.9s | 1.1s | single shot | first frame: generate an image matching the composition of source shot 2's first frame (shots/shot_002_first.jpg), with the product replaced by @图片1 |
| G2 | #4 | 11.3–15.5s | 4.2s | single shot | first frame: generate an image matching the composition of source shot 4's first frame (shots/shot_004_first.jpg), with the product replaced by @图片1 |
| G3 | #5–#8 | 15.5–21.0s | 5.5s | multi-shot | first frame: generate an image matching the composition of source shot 5's first frame (shots/shot_005_first.jpg), with the product replaced by @图片1 |
| G4 | #11 | 26.6–31.0s | 4.4s | single shot | first frame: generate an image matching the composition of source shot 11's first frame (shots/shot_011_first.jpg), with the product replaced by @图片1 |

**G1 · 3D render · shots #2 · 1.1s**

- References: `@图片1` product photos (front + the side with the logo), supplied by the user; `@视频1` source clip 7.8–8.9s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- First-frame image prompt: 纯白背景中央一个黑色光泽圆盘，边缘一圈细蓝色辉光，盘心小字 connected.，极简产品感
- Generate 4s and trim to 1.1s (very short shots are unstable when generated on their own)
- Alternative: a 3D project. Have an LLM write a Blender script or a Three.js scene; model the characters / props once and render each shot from its own camera. Best for multiple angles and character consistency, and changing copy or shots is just a code change

```text
Horizontal 16:9; night / low-light ambient, no dedicated fill, hard light (sharp shadow edge), cool (daylight / cool-white LED), background clearly blurred (shallow depth of field / portrait mode). Product appearance follows @图片1, keep the logo and details consistent. Follow the action, camera movement and cutting rhythm of @视频1.
黑色圆盘静止居中，蓝色光环从边缘向外扩散成同心圆，盘心浮现小字 connected.，镜头不动
```

<details><summary>English prompt</summary>

```text
A glossy black disc centred on a pure white background, a thin blue glowing rim, small grey text 'connected.' in the centre; concentric blue rings expand outward
```

</details>

**G2 · AI-generated video · shots #4 · 4.2s**

- References: `@图片1` product photos (front + the side with the logo), supplied by the user; `@视频1` source clip 11.3–15.5s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- First-frame image prompt: 明亮通透的海面与淡色天空，中央悬浮磨砂玻璃质感的聊天输入框，极简、空气感、冷色调

```text
Horizontal 16:9; night / low-light ambient, no dedicated fill, hard light (sharp shadow edge), cool (daylight / cool-white LED), background clearly blurred (shallow depth of field / portrait mode). Product appearance follows @图片1, keep the logo and details consistent. Follow the action, camera movement and cutting rhythm of @视频1.
镜头缓慢推进海面，中央输入框浮现问题 What will we build?，随后一叠彩色海报卡片从中心向外飞散，最后画面渐变为白底大字 Seconds.
```

<details><summary>English prompt</summary>

```text
Slow push-in over a bright pale seascape; a frosted-glass prompt bar appears centre asking 'What will we build?', then a fan of colourful typographic poster cards bursts outward, ending on large black text 'Seconds.' on white
```

</details>

**G3 · AI-generated video · shots #5, #6, #7, #8 · 5.5s**

- References: `@图片1` product photos (front + the side with the logo), supplied by the user; `@视频1` source clip 15.5–21.0s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- First-frame image prompt: 雾气弥漫的松树林，灰绿色调，左侧叠加一个深色代码编辑器窗口，显示彩色语法高亮的 Python 代码
- Alternative: a 3D project. Have an LLM write a Blender script or a Three.js scene; model the characters / props once and render each shot from its own camera. Best for multiple angles and character consistency, and changing copy or shots is just a code change

```text
Horizontal 16:9; night / low-light ambient, no dedicated fill, hard light (sharp shadow edge), cool (daylight / cool-white LED), background clearly blurred (shallow depth of field / portrait mode). Product appearance follows @图片1, keep the logo and details consistent. Follow the action, camera movement and cutting rhythm of @视频1. Hard cuts between shots.
Shot 1 (0.0–1.9s): 雾林缓慢漂移，一个深色代码编辑器窗口从左侧滑入并放大，露出 Python 代码，森林仍环绕在窗口四周
Shot 2 (1.9–2.3s): Transition flash (0.37s). The misty forest continues and the dark editor window expands to fill more of the frame - the wipe between the forest-intro and the code-fix sequence. No new content; treat as part of shots 005/007, not a standalone cut.
Shot 3 (2.3–4.2s): 编辑器窗口中代码逐行亮起绿色并出现勾选标记，latency_target 一行变红打叉并出现 Fixing issue 字样
Shot 4 (4.2–5.5s): 雾林缓慢漂移，中央编辑器窗口内的蓝紫发光立方体缓缓转动，窗口保持居中
```

**G4 · AI-generated video · shots #11 · 4.4s**

- References: `@图片1` product photos (front + the side with the logo), supplied by the user; `@视频1` source clip 26.6–31.0s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- First-frame image prompt: 蓝天下白色野花花海，花朵占画面下半部，柔和云朵，写实摄影感、明亮通透

```text
Horizontal 16:9; night / low-light ambient, no dedicated fill, hard light (sharp shadow edge), cool (daylight / cool-white LED), background clearly blurred (shallow depth of field / portrait mode). Product appearance follows @图片1, keep the logo and details consistent. Follow the action, camera movement and cutting rhythm of @视频1.
镜头缓慢推进花海，中央文字依次变为 One place to Imagine / Build / Discover（关键词蓝色），最后浮现白色 OpenAI 标志与字标
```

<details><summary>English prompt</summary>

```text
Slow push-in over a field of small white wildflowers under a blue sky with soft clouds; centre text cycles 'One place to Imagine / Build / Discover' with the keyword in blue, ending on the white OpenAI logo and wordmark
```

</details>

### Code composition

One Remotion / HTML project rebuilt from the text tracks and layout (text and UI are 100% controllable; changing copy is a data change). An LLM can write this project directly.

- Part 1: shots #1 (0.0–7.8s)
- Part 2: shots #3 (8.9–11.3s)
- Part 3: shots #9, #10 (21.0–26.6s)

Remake assets (all in the report folder; hand them over together with the data below to whoever writes the code, or to an LLM):
- `shots/shot_XXX_first.jpg` / `_last.jpg`: first / last frame of each shot at full size, for layout, type size and margins
- `shots/shot_XXX_strip.jpg`: key frames about every 0.5 s, to follow the animation
- `shots/shot_XXX_elements.jpg` and `_el_NN.jpg` / `_st_NN.jpg` / `_ly_NN.jpg`: full-size crop of every element once settled, numbered as in the motion timeline; redraw shapes from them, cut out icons, logos and illustrations that cannot be redrawn
- `packaging/overlays.ass`, `packaging/timeline.json`: timing, position and colour of the text

How to build the pictures (by the measured picture type):
- particles / point cloud: Three.js particle system (points sampled on the target shape, morph between shapes, bloom), rendered frame by frame with @remotion/three
- line art / dots: SVG paths drawn on with stroke-dashoffset, or Canvas flow lines from a noise field / dots placed on a target shape; match stroke width, colour and density from the frame

Particle shots: what shape the particles form in each shot and how it moves decides whether the remake works; chapter cards, labels and counters go in an HTML layer on top. Build shot by shot from the table below, not one shared background.

| Shot | Time | Build | Picture | Camera | Colours | On-screen text |
|---|---|---|---|---|---|---|
| #1 | 0.0–7.8s | particles / point cloud | Dark near-black canvas. Thin white hairline lines (signal traces) drift, branch and weave horizontally across the frame, with small glowing blue nodes where lines meet. Tiny white/grey text labels flicker in along the lines ('too many thoughts', 'image_prompt.txt', 'app.py', '12 new messages', 'meeting at 5pm') - the visual metaphor is scattered thoughts/signals across countless systems. Slow push-in; near the end the lines gather and curve into a white ring. No people, no camera - pure code-rendered motion graphics. | picture drifts left | ground #000206 · #000411 #040826 | meetingat5pm / image_prompt.txt / memory.consume(tab) / 12 ne / 12 new messages / pending repies |
| #3 | 8.9–11.3s | line art / dots | White ground. Large blue concentric rings (varying blue shades, soft edges) expand outward from centre and dissolve. A small white card with the black 'OpenAI' wordmark fades in at centre and holds. Flat, clean, vector-style motion graphics; no camera, no texture. | pull out 102%/s, picture drifts right | ground #e9f3ff · #f5fafd #f9fbfe #f0f7fe | — |
| #9 | 21.0–24.3s | line art / dots | Cream textured-paper field. A constellation of small orange dots, each with a tiny grey label (Clients, Feedback, Reports, Trends, Sales, Docs, Data, Team, Tasks...), drifts slowly, joined by faint hairline lines. The dots gradually gather and the pattern begins to resolve into a branching tree. Flat, minimal, infographic-style motion graphics. | push in 1%/s, picture drifts left | ground #f1e7df · #ded4ca #c8bcb3 #ad9c95 #927d76 | 12个 / Trends / Requests / OPlans / Issues / 6 |
| #10 | 24.3–26.6s | line art / dots | Cream paper field. A brown branching tree grows from bottom-left toward the right, twig by twig, each branch tip carrying a tiny label; small yellow and green leaves pop in along the branches in sequence. The voice says 'Bring scattered information together, connect the dots and uncover what matters' - the tree IS the 'connected dots' metaphor made literal. Flat vector / data-viz motion graphics with a hand-drawn feel. | push in 3%/s | ground #ebdfc5 · #efe5d7 #cebfab #b3a390 #9a8671 | Plans / Requests / Issues / 6 / 89 / FollowUps |

Per-shot motion timeline (measured: positions in % of frame width / height, colours sampled once the element settles; read together with the key-frame strip)

<details><summary>Motion #1 0.0–7.8s · 3 events</summary>

![#1 0.0–7.8s](shots/shot_001_strip.jpg)

- Ground #000206; other main colours #000411 #040826
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#1 0.0–7.8s](shots/shot_001_elements.jpg)

- S1. never moves: shape / text block · x 84%–96%, y 88%–96% · #030305 · text “8tasks” · [crop](shots/shot_001_st_01.jpg)
- Continuous layer: 2% of the frame moves through the whole shot (x 0%–47%, y 44%–60%), e.g. drifting gradients, particle flow, breathing glow
1. 2.27–7.07s · middle (x 38%–58%, y 32%–40%) · changes, moves leftward, ease-in-out · #020205 · text “18 sources linked / 18sourcesInked” · [crop](shots/shot_001_el_01.jpg)
2. 2.27–7.27s · middle (x 40%–58%, y 60%–72%) · changes, ease-in · #727274 · text “image_prompt.txt” · [crop](shots/shot_001_el_02.jpg)
3. 7.27–7.73s · middle (x 0%–100%, y 0%–100%) · appears, slides downward, ease-in · #3c3f42 · text “toomany signals / too many signals / memory.consume(tab)” · [crop](shots/shot_001_el_03.jpg)

</details>

<details><summary>Motion #3 8.9–11.3s · 4 events</summary>

![#3 8.9–11.3s](shots/shot_003_strip.jpg)

- Ground #e9f3ff; other main colours #f5fafd #f9fbfe #f0f7fe
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#3 8.9–11.3s](shots/shot_003_elements.jpg)

- Continuous layer: 2% of the frame moves through the whole shot (x 40%–60%, y 44%–56%), e.g. drifting gradients, particle flow, breathing glow
1. 8.97–9.37s · middle (x 13%–87%, y 0%–100%) · disappears, ease-out · #4856fb · text “connected. / Op / OpenAl” · [crop](shots/shot_003_el_01.jpg)
2. 8.97–9.50s · middle left (x 0%–16%, y 0%–100%) · changes, moves leftward, linear · #eef6fe · [crop](shots/shot_003_el_02.jpg)
3. 8.97–9.50s · middle right (x 84%–100%, y 0%–100%) · changes, moves rightward, linear · #f5f8fc · [crop](shots/shot_003_el_03.jpg)
4. 11.03–11.23s · middle (x 40%–58%, y 44%–56%) · disappears, moves rightward, linear · #838183 · text “connected. / Op / OpenAl” · [crop](shots/shot_003_el_04.jpg)

</details>

<details><summary>Motion #9 21.0–24.3s · 2 events</summary>

![#9 21.0–24.3s](shots/shot_009_strip.jpg)

- Ground #f1e7df; other main colours #ded4ca #c8bcb3 #ad9c95 #927d76
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#9 21.0–24.3s](shots/shot_009_elements.jpg)

- [crop L1](shots/shot_009_ly_01.jpg) [crop L2](shots/shot_009_ly_02.jpg) · Continuous layer: 4% of the frame moves through the whole shot (x 9%–87%, y 12%–96%), e.g. drifting gradients, particle flow, breathing glow
1. 21.07–22.60s · middle (x 0%–100%, y 0%–100%) · disappears, moves downward, ease-in-out · #eee4e3 · text “Reports / Feedback / FollowUps” · [crop](shots/shot_009_el_01.jpg)
2. 23.40–24.20s · middle (x 0%–89%, y 12%–100%) · appears, slides rightward, ease-in-out · #bbab9c · text “Reports / Feedback / FollowUps” · [crop](shots/shot_009_el_02.jpg)

</details>

<details><summary>Motion #10 24.3–26.6s · 1 events</summary>

![#10 24.3–26.6s](shots/shot_010_strip.jpg)

- Ground #ebdfc5; other main colours #efe5d7 #cebfab #b3a390 #9a8671
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#10 24.3–26.6s](shots/shot_010_elements.jpg)

- [crop L1](shots/shot_010_ly_01.jpg) [crop L2](shots/shot_010_ly_02.jpg) · Continuous layer: 40% of the frame moves through the whole shot (x 0%–100%, y 0%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 25.93–26.53s · middle (x 38%–62%, y 56%–64%) · changes, unfolds downward (draw-on / grow / wipe), ease-in · #96b4da · text “Data / 4.8GB” · [crop](shots/shot_010_el_01.jpg)

</details>

### Real material in the picture (the original files are needed)

1 shots, 2.4s (8%) contain real material (screen recordings, screenshots, photos, embedded video); a model cannot stand in for them:

- Shot #3 (00:08.900): logo / brand mark, part of the frame

### Reference material to prepare for the remake

These shots were generated or filmed; the items below appear in them and should be prepared as reference images / props for the remake (they are not embedded real pixels):

- Shot #11 (00:26.567): logo / brand reference

## Shot list

| # | Time | Length | Base picture | Material | Overlays | Camera | Picture | Remake |
|---|---|---|---|---|---|---|---|---|
| 1 | 00:00.000 | 7.80s | code / template render 94% | rendered by the creator | — | smooth move | Dark near-black canvas. Thin white hairl… | code render · Part 1 |
| 2 | 00:07.800 | 1.10s | 3D render 91% | rendered by the creator | text | smooth move | White void. A glossy black disc sits dea… | AI generation / 3D render · G1 |
| 3 | 00:08.900 | 2.40s | code / template render 95% | mixed (includes real material): logo / brand mark | — | smooth move | White ground. Large blue concentric ring… | code render · Part 2 |
| 4 | 00:11.300 | 4.23s | AI-generated video 66% | AI-generated | subtitle, text, title | smooth move | Bright pale seascape, slow push-in. A fr… | AI generation (first / last frame) · G2 |
| 5 | 00:15.533 | 1.90s | AI-generated video 60% | AI-generated | subtitle | smooth move | Misty pine forest in soft grey-green, sl… | AI generation (first / last frame) · G3 |
| 6 | 00:17.433 | 0.37s | AI-generated video 46% | AI-generated | text, subtitle, styled text | handheld shake | Transition flash (0.37s). The misty fore… | AI generation (first / last frame) · G3 |
| 7 | 00:17.800 | 1.90s | 3D render 56% | rendered by the creator | subtitle, text | smooth move | Red-tinted misty forest background. A da… | AI generation / 3D render · G3 |
| 8 | 00:19.700 | 1.30s | AI-generated video 61% | AI-generated | subtitle, title | smooth move | Misty pine forest, slow drift. The dark … | AI generation (first / last frame) · G3 |
| 9 | 00:21.000 | 3.27s | code / template render 94% | rendered by the creator | — | smooth move | Cream textured-paper field. A constellat… | code render · Part 3 |
| 10 | 00:24.267 | 2.30s | code / template render 87% | rendered by the creator | — | smooth move | Cream paper field. A brown branching tre… | code render · Part 3 |
| 11 | 00:26.567 | 4.43s | AI-generated video 70% | AI-generated; references for the remake: logo / brand reference | subtitle, text, static sticker | smooth move | Low white wildflowers fill the lower hal… | AI generation (first / last frame) · G4 |

## Open questions

- Shot #4 (11.3–15.5s): AI or live action, to confirm: only a sharpness rhythm, no duplicate frames (re-encodes leave it too) and no AIGC label, needs an image reader
- Shot #5 (15.5–17.4s): AI or live action, to confirm: only a sharpness rhythm, no duplicate frames (re-encodes leave it too) and no AIGC label, needs an image reader
- Shot #6 (17.4–17.8s): AI-generated video at only 46% confidence, runner-up code_render
- Shot #7 (17.8–19.7s): 3D render at only 56% confidence, runner-up ai_video
- Shot #8 (19.7–21.0s): AI or live action, to confirm: only a sharpness rhythm, no duplicate frames (re-encodes leave it too) and no AIGC label, needs an image reader
- Shot #11 (26.6–31.0s): AI or live action, to confirm: only a sharpness rhythm, no duplicate frames (re-encodes leave it too) and no AIGC label, needs an image reader
- music source to confirm: leaning stock library music (52%). Check the music tag on the original Douyin / Xiaohongshu / TikTok post: a song title → existing track; "original sound - @creator" → uploaded by the creator (for music videos, usually an AI song)

## Appendix

### Shot by shot

Evidence, probabilities, text tracks and prompts per shot. Folded by default.

<details><summary>#1 00:00.000–00:07.800 · code / template render</summary>

![shot_001](shots/shot_001.jpg)

- Probabilities: code / template render 75%, 3D render 17%, 2D animation 2%（fused_agent）
- Material: rendered by the creator
- On a dark ground the lit part is almost all fine dots / thin lines (only 9% of lit pixels shade gently, 21 bright peaks per 100 lit pixels): particle / point-cloud / wireframe graphics, not a shaded photo, 3D surface or AI picture
- Rendered texture: 37% flat colour blocks, 95% of pixels use only 2 colours, 16% axis-aligned edges
- Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.03) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Black ground; the lit part is almost all fine white dots / hairline curves (tool: 95% of pixels use only 2 colours, graphic_score 0.984) - particle/line graphics, no shaded surface, no photo texture
- [spideyyy-agent review] Thin white signal lines weave and branch across the frame; tiny text labels ('too many thoughts', 'image_prompt.txt', 'app.py') pop in along the lines - the text IS the rendered picture, not an overlay layer
- [spideyyy-agent review] Two small blue glow nodes; lines converge into a ring at ~7.7s
- Picture: Dark near-black canvas. Thin white hairline lines (signal traces) drift, branch and weave horizontally across the frame, with small glowing blue nodes where lines meet. Tiny white/grey text labels flicker in along the lines ('too many thoughts', 'image_prompt.txt', 'app.py', '12 new messages', 'meeting at 5pm') - the visual metaphor is scattered thoughts/signals across countless systems. Slow push-in; near the end the lines gather and curve into a white ring. No people, no camera - pure code-rendered motion graphics.
- Text track (text in the picture/bottom): reg, / app.py / 3unresolved er / astedited8mago
- Text track (text in the picture/bottom): tomorrow / 8tasks
- Text track (text in the picture/middle): toomany signals / too many signals / too many tabs / thoughts
- Text track (text in the picture/middle): queue.push(randomThought) / meeting at 5pm / research_final_v4 / n1h32mins
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#2 00:07.800–00:08.900 · 3D render + code / editor overlays (text labels)</summary>

![shot_002](shots/shot_002.jpg)

- Probabilities: 3D render 65%, code / template render 23%, AI-generated video 3%（fused_agent）
- Material: rendered by the creator
- Rendered texture: 32% flat colour blocks, 95% of pixels use only 19 colours, 10% axis-aligned edges
- Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.07) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] A perfectly circular black disc with a smooth glowing blue rim on a clean white ground - geometry is exact, shading is smooth and uniform, no photo noise or texture
- [spideyyy-agent review] Outer blue rings expand outward from the disc in smooth concentric circles; the word 'connected.' sits small and grey in the disc centre
- [spideyyy-agent review] Cannot tell 3D render from a code-rendered gradient ring from pixels alone; the soft rim glow and disc shading lean 3D, the flat white ground and perfect rings lean code - split 0.6/0.4
- Picture: White void. A glossy black disc sits dead centre, ringed by a thin glowing blue rim. The word 'connected.' appears in small grey type in the disc centre. Concentric blue rings pulse outward from the disc and expand off-frame. Static camera, 1.1s - a clean product-orb transition beat.
- Camera / lighting: medium close-up; moving camera (gimbal / handheld pan); backlit / background brighter than subject; key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.1:1 (0.1 stops); soft light (almost no lit / shadow edge)
- Text track (text/middle): connected.
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender
  - First-frame image prompt: 纯白背景中央一个黑色光泽圆盘，边缘一圈细蓝色辉光，盘心小字 connected.，极简产品感
  - Video prompt: 黑色圆盘静止居中，蓝色光环从边缘向外扩散成同心圆，盘心浮现小字 connected.，镜头不动

</details>

<details><summary>#3 00:08.900–00:11.300 · code / template render; brings in real material (logo / brand mark)</summary>

![shot_003](shots/shot_003.jpg)

- Probabilities: code / template render 85%, 3D render 7%, 2D animation 2%（fused_agent）
- Material: mixed (includes real material): logo / brand mark
- 61% of adjacent frames are exact duplicates, only local elements move (typical of template / motion-graphics animation, or a hold with local motion)
- On a light ground the dark part is almost all thin lines / dots (only 4% shade gently): line art, generative strokes or dot graphics, not a shaded photo or 3D surface
- Rendered texture: 63% flat colour blocks, 95% of pixels use only 2 colours, 26% axis-aligned edges
- 96% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- Duplicate frames follow a 24→60 pattern (61%, period 1): a 24/25fps source transcoded up, typical of AI-generated video, 3D / animation renders or cinema footage
- [spideyyy-agent review] Blue concentric rings expand on a white ground (tool: 61% duplicate frames, 96% of background pixels never change - template/motion-graphics animation, not footage)
- [spideyyy-agent review] Rings dissolve to a small centred 'OpenAI' wordmark card; palette is 2 colours, 63% flat blocks - flat vector graphics
- Picture: White ground. Large blue concentric rings (varying blue shades, soft edges) expand outward from centre and dissolve. A small white card with the black 'OpenAI' wordmark fades in at centre and holds. Flat, clean, vector-style motion graphics; no camera, no texture.
- Text track (text in the picture/middle): connected. / Op / OpenAl
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed; real material the user must supply: logo / brand mark (part of the frame)

</details>

<details><summary>#4 00:11.300–00:15.533 · AI-generated video + code / editor overlays (subtitles, text labels, title)</summary>

![shot_004](shots/shot_004.jpg)

- Probabilities: AI-generated video 64%, live action 19%, film / TV footage 4%（fused_agent）
- ⚠️ To confirm: AI or live action, to confirm: only a sharpness rhythm, no duplicate frames (re-encodes leave it too) and no AIGC label, needs an image reader
- Text on objects in the scene (not subtitles): +Design typography posters that, 5.5Medium, 个
- Material: AI-generated
- Photographic texture: noise σ=0.20, 122 colours, 10% flat blocks
- Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.29) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Bright airy seascape under a pale sky: smooth, slightly dreamy, almost noiseless gradients and a slow push-in - consistent with AI-generated (Sora-style) scenery; no sensor noise, no handheld jitter, no verifiable real-world detail
- [spideyyy-agent review] The prompt bar and poster cards are crisp graphic overlays composited on top (frosted-glass UI, flat poster art) - those are code/rendered, the moving seascape underneath is the AI-or-live question
- [spideyyy-agent review] OpenAI's own ads of this campaign are Sora-generated; leaning AI 0.6, but a graded stock seascape cannot be ruled out from pixels alone - to confirm would need the source file or an AIGC label
- Picture: Bright pale seascape, slow push-in. A frosted-glass prompt bar floats centre: 'What will we build?' above it, the input line '+ Design typography posters that stop scrolling.' with a '5.5 Medium' model picker, mic icon and blue send arrow. Mid-shot a fan of colourful typographic poster cards bursts in ('BEYOND THE NOISE', 'PERSPECTIVE', 'Your design is under...') and flies past. Ends on large black text 'Seconds.' over a white-blue gradient. The voice says 'Describe what you imagine and explore multiple possibilities in seconds'.
- Camera / lighting: wide shot; eye level; cannot be determined (generated footage); outdoor direct sun (hard light); key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.3:1 (0.4 stops); hard light (sharp shadow edge)
- Text track (subtitle/bottom): PERSPECTIVE / BEYOND / THE NOISE / main
- Text track (subtitle/bottom): PERSPEC / Ctrl
- Text track (text/middle): What will we build?
- Text track (subtitle/middle): +Design typography posters that / 5.5Medium / 个 / +Design typography posters that stop scr
- Remake: Source is AI-generated: use the shot's first and last frames for first/last-frame generation to closely match composition and motion; to change the subject, edit the first frame with an image model first
  - First-frame image prompt: 明亮通透的海面与淡色天空，中央悬浮磨砂玻璃质感的聊天输入框，极简、空气感、冷色调
  - Video prompt: 镜头缓慢推进海面，中央输入框浮现问题 What will we build?，随后一叠彩色海报卡片从中心向外飞散，最后画面渐变为白底大字 Seconds.

</details>

<details><summary>#5 00:15.533–00:17.433 · AI-generated video + code / editor overlays (subtitles)</summary>

![shot_005](shots/shot_005.jpg)

- Probabilities: AI-generated video 57%, live action 21%, 3D render 5%（fused_agent）
- ⚠️ To confirm: AI or live action, to confirm: only a sharpness rhythm, no duplicate frames (re-encodes leave it too) and no AIGC label, needs an image reader
- Text on objects in the scene (not subtitles): signals = analyze(context), options =explore(signals), signals =analyze(context)
- Material: AI-generated
- Photographic texture: noise σ=0.32, 69 colours, 9% flat blocks
- Per-frame sharpness oscillates periodically (period 6 frames, correlation 0.20) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Misty evergreen forest, photographic texture but very smooth gradients and no visible noise/handheld motion - could be AI-generated scenery, graded stock, or a still photo with a slow Ken Burns drift; undecidable from pixels alone
- [spideyyy-agent review] A dark VS Code-style editor window slides in from the left and grows - the window is a crisp UI screenshot/mock composited over the forest, not part of the scene
- Picture: Misty pine forest in soft grey-green, slow drift. A dark code-editor window (VS Code style, macOS traffic-light dots) slides in from the left over the forest, showing Python code with syntax highlighting. The forest stays visible around the window edges.
- Camera / lighting: wide shot; eye level; cannot be determined (generated/stock footage); night / low-light ambient, no dedicated fill; key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.2:1 (0.3 stops); hard light (sharp shadow edge)
- Text track (subtitle/bottom): 13 / 14 / return / fina
- Text track (subtitle/bottom): main / Python3.11.564-bit / Ln11,Col1 / Spaces:4
- Text track (subtitle/middle): def / process_task(task): / context = gather_context(task) / context =gather_context(task)
- Text track (subtitle/middle): signals = analyze(context) / options =explore(signals) / signals =analyze(context) / latemcy_target^="SECoMDS"
- Remake: Source is AI-generated: use the shot's first and last frames for first/last-frame generation to closely match composition and motion; to change the subject, edit the first frame with an image model first
  - First-frame image prompt: 雾气弥漫的松树林，灰绿色调，左侧叠加一个深色代码编辑器窗口，显示彩色语法高亮的 Python 代码
  - Video prompt: 雾林缓慢漂移，一个深色代码编辑器窗口从左侧滑入并放大，露出 Python 代码，森林仍环绕在窗口四周

</details>

<details><summary>#6 00:17.433–00:17.800 · AI-generated video + code / editor overlays (text labels, subtitles, styled text)</summary>

![shot_006](shots/shot_006.jpg)

- Probabilities: AI-generated video 44%, code / template render 17%, screen recording / screenshot 10%（fused_agent）
- Material: AI-generated
- Photographic texture: noise σ=0.17, 66 colours, 15% flat blocks
- [spideyyy-agent review] 0.37s - this is a single transition fragment, not a real shot: same misty forest + same editor window as shots 005 and 007, caught mid-wipe as the editor window expands; the tool's 32% live_action label is a segmentation artefact of the flash/wipe
- [spideyyy-agent review] No independent content: forest background identical to shot 005, editor identical to shot 007
- Picture: Transition flash (0.37s). The misty forest continues and the dark editor window expands to fill more of the frame - the wipe between the forest-intro and the code-fix sequence. No new content; treat as part of shots 005/007, not a standalone cut.
- Camera / lighting: medium shot; handheld; night / low-light ambient, no dedicated fill; key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.1:1 (0.1 stops); soft light (almost no lit / shadow edge)
- Text track (text/bottom): options = explore(signals)
- Text track (text/bottom): latemcy_target^="SECOMDS'
- Text track (subtitle/middle): File / Edit / View / Go
- Text track (subtitle/middle): def / process_task(task):
- Remake: Source is AI-generated: use the shot's first and last frames for first/last-frame generation to closely match composition and motion; to change the subject, edit the first frame with an image model first
  - Video prompt: Transition flash (0.37s). The misty forest continues and the dark editor window expands to fill more of the frame - the wipe between the forest-intro and the code-fix sequence. No new content; treat as part of shots 005/007, not a standalone cut.

</details>

<details><summary>#7 00:17.800–00:19.700 · 3D render + code / editor overlays (subtitles, text labels)</summary>

![shot_007](shots/shot_007.jpg)

- Probabilities: 3D render 56%, AI-generated video 26%, code / template render 12%（fused_agent）
- Text on objects in the scene (not subtitles): def, process_task(task):, context = gather_context(task)
- Material: rendered by the creator
- Rendered texture: 48% flat colour blocks, 95% of pixels use only 90 colours, 33% axis-aligned edges
- Per-frame sharpness oscillates periodically (period 6 frames, correlation 0.16) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] The dominant subject is a full VS Code window: legible Python code, macOS traffic-light dots, menu bar (File Edit View Go Run Terminal Window Help), status bar - a real-looking editor UI, either a screen recording or a pixel-faithful mock; no cursor movement is visible in the sheet
- [spideyyy-agent review] Code lines get green highlight rows with green checkmarks and one red row with a red X ('latency_target = "SECONDS"', 'Fixing issue...') - the check/X treatment is post-production annotation composited on the editor
- [spideyyy-agent review] Background is the same red-tinted misty forest as shot 005 - photographic/AI scenery behind a UI layer
- Picture: Red-tinted misty forest background. A dark VS Code window fills most of the frame showing a Python function process_task: context = gather_context(task), signals = analyze(context), options = explore(signals). Lines highlight green one by one with green checkmarks; the line latency_target = 'SECONDS' highlights red with a red X and 'Fixing issue...' appears at right. The voice says 'Find what's broken and let OpenAI make it work'.
- Camera / lighting: medium shot; eye level; cannot be determined (composited UI over generated/stock background); night / low-light ambient, no dedicated fill; key light frame left, three-quarter front; lighting ratio about 2.0:1 (1.0 stops); soft light (wide lit-to-shadow ramp)
- Text track (subtitle/bottom): latemcy_target^ ="SECOMDS' / t@4$/#y_target^="SECOMDS' / Fixing Issue / latency_targ
- Text track (subtitle/bottom): 8 / for / option / in options:
- Text track (subtitle/bottom): 9 / result = evalute(option) / latency_target="SECoNDS"
- Text track (subtitle/bottom): 10 / output=refine（result)
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender
  - First-frame image prompt: 红色调雾林背景上一个深色 VS Code 编辑器窗口，Python 代码逐行变绿并打勾，一行标红打叉
  - Video prompt: 编辑器窗口中代码逐行亮起绿色并出现勾选标记，latency_target 一行变红打叉并出现 Fixing issue 字样

</details>

<details><summary>#8 00:19.700–00:21.000 · AI-generated video + code / editor overlays (subtitles, title)</summary>

![shot_008](shots/shot_008.jpg)

- Probabilities: AI-generated video 59%, 3D render 18%, screen recording / screenshot 9%（fused_agent）
- ⚠️ To confirm: AI or live action, to confirm: only a sharpness rhythm, no duplicate frames (re-encodes leave it too) and no AIGC label, needs an image reader
- Material: AI-generated
- Photographic texture: noise σ=0.39, 101 colours, 6% flat blocks
- Per-frame sharpness oscillates periodically (period None frames, correlation 0.00) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Same misty forest as shots 005/006, photographic but smooth and noiseless - leaning AI-generated (Sora) scenery, stock not excluded
- [spideyyy-agent review] Editor window now smaller, centred, and a glowing blue-purple 3D cube sits inside the editor pane - the cube is a clean 3D render (smooth gradient faces, soft glow, no texture), composited into the UI
- [spideyyy-agent review] The cube is the only clearly-3D element; the forest is the AI-or-live question
- Picture: Misty pine forest, slow drift. The dark editor window sits centre-frame, smaller than in shot 007, and inside it a glowing blue-to-purple 3D cube rotates/floats beside the code lines. The cube's faces are smooth gradients with a soft glow. Ends as the scene fades toward the cream data-paper sequence.
- Camera / lighting: wide shot; eye level; cannot be determined (generated/stock footage); night / low-light ambient, no dedicated fill; key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.2:1 (0.3 stops); soft light (wide lit-to-shadow ramp)
- Text track (subtitle/bottom): 11 / if not output.is_valid: / 12 / output=debug(output)
- Text track (subtitle/bottom): 13 / 14 / return finalize(output) / main
- Text track (subtitle/bottom): main / Python 3.11.5 64-bit / Ln11,Col1 / Spaces:4
- Text track (subtitle/middle): File / EditViewGoRun / Terminal / WindowHelp
- Remake: Source is AI-generated: use the shot's first and last frames for first/last-frame generation to closely match composition and motion; to change the subject, edit the first frame with an image model first
  - First-frame image prompt: 雾气松树林背景，中央一个深色代码编辑器窗口，窗口内漂浮一个蓝紫渐变发光立方体
  - Video prompt: 雾林缓慢漂移，中央编辑器窗口内的蓝紫发光立方体缓缓转动，窗口保持居中

</details>

<details><summary>#9 00:21.000–00:24.267 · code / template render</summary>

![shot_009](shots/shot_009.jpg)

- Probabilities: code / template render 78%, 2D animation 12%, 3D render 3%（fused_agent）
- Material: rendered by the creator
- On a light ground the dark part is almost all thin lines / dots (only 7% shade gently): line art, generative strokes or dot graphics, not a shaded photo or 3D surface
- Rendered texture: 0% flat colour blocks, 95% of pixels use only 3 colours, 16% axis-aligned edges
- Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.48) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Pale cream paper ground; dozens of small orange dots with tiny labels ('Clients', 'Feedback', 'Reports', 'Trends', 'Sales', 'Docs'...) joined by hairline connectors - a flat data-constellation graphic, no photo texture, no shading, 95% of pixels use only 3 colours
- [spideyyy-agent review] Dots drift and the constellation slowly resolves toward a branching tree shape at the right edge - code-driven motion graphics / data-viz, not footage
- Picture: Cream textured-paper field. A constellation of small orange dots, each with a tiny grey label (Clients, Feedback, Reports, Trends, Sales, Docs, Data, Team, Tasks...), drifts slowly, joined by faint hairline lines. The dots gradually gather and the pattern begins to resolve into a branching tree. Flat, minimal, infographic-style motion graphics.
- Text track (text in the picture/bottom): Posiivo / ails / OPositive / Data
- Text track (text in the picture/bottom): 1648个 / Plans / Emails / Issues
- Text track (text in the picture/bottom): Templates / oTemplates
- Text track (text in the picture/middle): Reports / ONegative / Cliegtse / FollowUps
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#10 00:24.267–00:26.567 · code / template render</summary>

![shot_010](shots/shot_010.jpg)

- Probabilities: code / template render 54%, 2D animation 28%, 3D render 5%（fused_agent）
- Material: rendered by the creator
- On a light ground the dark part is almost all thin lines / dots (only 12% shade gently): line art, generative strokes or dot graphics, not a shaded photo or 3D surface
- Rendered texture: 0% flat colour blocks, 95% of pixels use only 51 colours, 11% axis-aligned edges
- Per-frame sharpness oscillates periodically (period 4 frames, correlation 0.43) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] A hand-drawn-style branching tree grows across a cream paper background; each twig carries a tiny text label and small yellow/green leaves pop in - smooth vector lines, flat fills, no photo texture, no 3D shading
- [spideyyy-agent review] Growth is smooth and procedural (branches extend, leaves pop in sequence) - code-driven data-viz/motion graphics; the hand-drawn wobble leans 2D animation, hence the 0.35 anim_2d split
- Picture: Cream paper field. A brown branching tree grows from bottom-left toward the right, twig by twig, each branch tip carrying a tiny label; small yellow and green leaves pop in along the branches in sequence. The voice says 'Bring scattered information together, connect the dots and uncover what matters' - the tree IS the 'connected dots' metaphor made literal. Flat vector / data-viz motion graphics with a hand-drawn feel.
- Text track (text in the picture/bottom): Files / 7个 / Docs / 42+
- Text track (text in the picture/bottom): 64 / Templates / 22÷ / Personal
- Text track (text in the picture/bottom): 19 / Team / 19÷ / 22
- Text track (text in the picture/bottom): 11÷ / Team / 11+
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#11 00:26.567–00:31.000 · AI-generated video + code / editor overlays (subtitles, text labels, static sticker)</summary>

![shot_011](shots/shot_011.jpg)

- Probabilities: AI-generated video 67%, live action 15%, 3D render 4%（fused_agent）
- ⚠️ To confirm: AI or live action, to confirm: only a sharpness rhythm, no duplicate frames (re-encodes leave it too) and no AIGC label, needs an image reader
- Material: AI-generated; references for the remake: logo / brand reference
- Photographic texture: noise σ=0.17, 102 colours, 15% flat blocks
- Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.25) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Flower field under a blue sky, photographic texture, slow push-in; flowers and sky look natural and detailed - could be real stock footage or Sora; no deformation, flicker or geometry errors visible, and no sensor noise/handheld cues either way - undecidable from pixels alone, leaning AI only because the rest of the campaign's scenery (seascape, forest) is AI-leaning and OpenAI's own ads use Sora
- [spideyyy-agent review] Text 'One place to Imagine / Build / Discover' cycles with the keyword in blue; ends on the white OpenAI logo + wordmark centred over the field
- Picture: Low white wildflowers fill the lower half, blue sky with soft clouds above, slow push-in. Centre text cycles: 'One place to Imagine' (Imagine in blue), then 'Build', then 'Discover'. The shot ends on the white OpenAI logo and wordmark centred over the flowers. The voice says 'One place to imagine, build and discover. OpenAI'.
- Camera / lighting: wide shot; eye level, slight low angle; cannot be determined (generated or stock footage); outdoor backlight (sun or bright sky behind the subject); key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.0:1 (0.0 stops); soft light (almost no lit / shadow edge)
- Text track (subtitle/middle): One place / One place to Imagine / One place to Build / Oneplace toBuild
- Text track (text/middle): OpenAl
- Remake: Source is AI-generated: use the shot's first and last frames for first/last-frame generation to closely match composition and motion; to change the subject, edit the first frame with an image model first; references for generation: logo / brand reference
  - First-frame image prompt: 蓝天下白色野花花海，花朵占画面下半部，柔和云朵，写实摄影感、明亮通透
  - Video prompt: 镜头缓慢推进花海，中央文字依次变为 One place to Imagine / Build / Discover（关键词蓝色），最后浮现白色 OpenAI 标志与字标

</details>

### Metadata clues

- Encoder: `AVC Coding`

### Notes

- Deterministic forensics is reliable on motion, whole-frame pan/zoom, rendered texture and 24→30 fps conversion; telling live action from AI from 3D relies on the VLM and human review.
- Platform transcoding usually strips metadata; missing metadata proves nothing.
- The full data is in `breakdown.json`; agents read the compact view with `rea-video summary`.

## Reviewer addendum (spideyyy-agent, visual review of 11/11 shots)

### What this video is

An **OpenAI brand film — the "Imagine" launch ad** (31.0s, 1280×720, 16:9 landscape, downloaded as an Instagram reel). Evidence: the OpenAI wordmark card at ~9.5–11.3s, the white OpenAI logo + wordmark end card at ~29.5–31s, the ChatGPT-style prompt bar with a "5.5 Medium" model picker at ~11.5–12.5s, and the closing line "One place to imagine, build and discover". It advertises the ChatGPT app (GPT-5.5 era) as one place to imagine, build and discover. No people appear anywhere; the whole film is faceless.

### Voice transcript (Whisper-small on stems/vocals.wav, verified against the frames)

| Time | Line |
|---|---|
| 0.0–4.9 | "Too many signals have thoughts spread between countless systems" |
| 6.6–8.2 | "What if it all connected" |
| 9.3–10.4 | "Meet OpenAI" |
| 11.2–16.9 | "Describe what you imagine and explore multiple possibilities in seconds, write code from scratch" |
| 16.9–20.3 | "Find what's broken and let OpenAI make it work" |
| 21.0–25.9 | "Bring scattered information together, connect the dots and uncover what matters" |
| 25.9–29.4 | "One place to imagine, build and discover" |
| 30.0–30.6 | "OpenAI" |

Calm male voice-over, ~149 Hz. The tool labels it "TTS voice-over (64%)" and "sung / rap_or_rhythmic" — **reviewer judgement: it is a professional human voice-over with a rhythmic cadence, not TTS and not sung**; the sung flag is a misread of the narration's rhythm against the music bed.

### Structure / arc (seconds)

- **0–7.8s — Chaos:** dark signal-space, white hairline lines + tiny labels ("too many thoughts", "image_prompt.txt", "app.py") = scattered thoughts across countless systems.
- **7.8–11.3s — Connection beat:** black disc with blue rim ("connected."), expanding blue rings, OpenAI wordmark card. The turn of the film.
- **11.3–21s — Three capability demos, one per line:** Imagine (11.3–15.5s, prompt bar + poster cards bursting out, "Seconds."), Build/code (15.5–19.7s, editor window over misty forest, green checks fixing the red `latency_target` line), and the glowing cube (19.7–21s).
- **21–26.6s — Synthesis:** orange labelled dots on cream paper resolve into a growing labelled tree = "connect the dots".
- **26.6–31s — Payoff:** wildflower field, "One place to Imagine / Build / Discover" (keyword in blue), OpenAI logo end card.

### SINGLE BIGGEST STRENGTH: storytelling

The film's strength is its **story arc, not any single effect**: it opens on a felt problem (scattered signals, 0–7.8s), names the turn in two words ("What if it all connected", 6.6–8.2s + the orb at 7.8s), proves it with three concrete demos, then literalises the thesis — scattered dots *become* a tree (21–26.6s) — and closes by restating the thesis as the product line ("One place to imagine, build and discover", 25.9–29.4s). The tree is the whole argument in one image: the same dots from the opening chaos, now connected and growing. Every visual is the metaphor; nothing is decoration. That is the rule to steal: **one visual metaphor, carried from the hook to the payoff, with the product line as the last frame.**

### Build rules (for our own videos)

- **Typography:** titles are large black sans on light grounds — "What will we build?" ~6.7% of frame height (~48px at 720p), "Seconds." ~10% (~72px), the payoff line "One place to Imagine" ~4–5% with the keyword in OpenAI blue. Subtitle lines (top, white) ~4.3% line height. UI/prompt text small: model picker "5.5 Medium" ~2.8%.
- **Caption system:** no word-by-word captions. The voice carries the script; on-screen text is sparse — one title per beat, keyword highlighted in blue, hard-in entrance (no type-on). The 195–349 "text labels" the tool counts are mostly text *inside* the code-rendered frames (code lines, file names, dot labels) — that text IS the picture, not an overlay layer.
- **Cut pacing:** ~10 real cuts in 31s ≈ 19 cuts/min, average real shot ~3.1s (the tool's 11 shots include shot_006, a 0.37s transition fragment — not a real cut). Cuts land on voice beats, not on the music beat (beat-synced: False).
- **Music:** 143.6 BPM, F major, stock-library feel; music bed starts ~9.0s (the dark opening is near-silent except the voice); section changes at 4.5s and 8.5s.
- **SFX:** the tool claims 27 SFX landing on text/sticker pops, but audio forensics found only **2** transient pops in the voice gaps (both ~7.05–7.14s, on the "Kd-dde" label) — treat 27 as packaging-layer sync (text pops), not 27 audible effects. The audible design is mostly the music bed + voice; pops are subtle.
- **Colour grade:** cool, low contrast, lifted blacks throughout; dark opening (near-black + white lines + blue glow) resolving into bright high-key daylight (seascape, flower field). Only warm accents: red-tinted forest (shot 007) and orange dots (shots 009–010).

### Reviewer disagreements / uncertainty (my judgement, not the tool's verdict)

- **Shot 007 (17.8–19.7s):** the fusion kept `cg_3d` (0.56). I read it as `screen_capture` (0.45) — the dominant subject is a VS Code window (menu bar, status bar, legible code); the 3D content is only the annotation layer. The forest behind it is AI-or-stock scenery either way.
- **Shot 006 (17.43–17.8s, 0.37s):** not a real shot — a transition fragment between shots 005 and 007 (same forest, same editor mid-wipe). Count 10 real shots, not 11.
- **AI vs live action (shots 004, 005, 008, 011):** undecidable from pixels alone — no deformation, flicker, or geometry errors, but also no sensor noise or handheld cues. I lean AI (0.5–0.6) only because the rest of the campaign's scenery is AI-leaning and this is an OpenAI ad (Sora is the house tool); a graded stock seascape/forest/flower-field cannot be ruled out. The fusion's "38% of the duration lacks evidence for live action vs AI, to confirm" stands.
- **Shot 002 orb:** cg_3d 0.6 / code_render 0.4 — a clean 3D-looking disc, but a code-rendered gradient ring would look identical; the split is honest uncertainty.
- **Decompose ran cleanly** (18 min, exit 0, no `--no-stems` needed — stems separated fine: original/music/vocals all written). No fallback was used.

