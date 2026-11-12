# Video breakdown: reel-DfTk5TFRiNO.mp4

**Verdict**: Mixed production: code / template render 100%; overlays: static sticker (composited in code / an editor); audio: voice + music 127.6BPM (stock library music) + 16 sound effects; packaging: 63 subtitle lines, stickers / GIFs ×1, 12 sound effects land on text / sticker pops

- 45.633s · 720×1280 · 30.0fps · 9:16; 1 shots, 45.63s average; transitions: —
- Confidence (duration-weighted) 86%; decided by: deterministic forensics + agent image review; spideyyy-agent reviewed 1/1 shots by eye; merged into the verdict
- Remake: code render / screen capture 1 shot → 1 code project (see “Remake plan”)
- ⚠️ 2 open questions, see “Open questions” first: music source to confirm: leaning stock library music (52%). Check the music tag …

<!--mix-->

| Base picture | Duration | Share |
|---|---|---|
| code / template render | 45.63s | 100% |

![storyboard](storyboard.jpg)

## Content and structure

- No whole-video summary (needs the VLM or an agent watching the full video); subtitle text is under “Packaging layer”

## Cast, scenes and props

- No cast extracted (needs the VLM whole-video pass, or an agent filling top-level `cast` in `review_answers.json`)

**Scenes**

| Scene | Where | When | Set / light | Shots |
|---|---|---|---|---|
| S1 | Abstract dark digital void — a code-rendered stage, not a place | Entire film, 0-45.63s | Near-black #100d12 background; white dot, cards and terminal float in the centre; HUD 'TAKE 01' top-left, 'CUTS 0' top-right | — |

**Props / products / logos**

- White dot / cursor / prompt pill (the morphing seed element): The dot at 0s becomes the cursor at ~7s, types the prompt, and returns as the dot at ~41s — the film's loop device
- App analytics dashboard card (rendered mockup): Overview, Launch week day 3, 12.4k active users, 4.9 rating, 86% retention, orange weekly-active bar chart; ~11-15s
- ONETAKE wordmark: Giant white bold sans, orange underline sweep; ~16-19s
- Claude Code terminal window (rendered mockup): 'Welcome to Claude Code', cwd ~/launch-film, /onetake command, Skill(onetake) checklist, 'Building comp.html'; ~19-30s
- TAKE 01 timeline review card + 7-card filmstrip: animations/camera/sound tracks, 'continuity 1.00' check, filmstrip card 6 highlighted; ~30-36s

## Sound

![audio](audio.png)

- loudness -18.0 dBFS, peak -3.6 dBFS
- Sources: Video type: voice-over / talking head + music → voice: TTS voice-over (leaning, to confirm); music: stock library music (leaning, to confirm); SFX: added in post from an SFX library / editor (leaning, to confirm)

**Voice**

- 68% of the duration; pitch about 191.7Hz (gender unclear)
- Source: to confirm (tts 43%, human_recording 43%, ai_video_native 14%)
- Remake: capsule-cinema DoubaoTTSTool / UniversalTTSTool (or a MiniMax cloned voice); use duration-controlled TTS when it must fit the original time window

**Music**

- Tempo: 127.6 BPM (or 63.8/255.2); key C major (confidence 0.833); 88% of the duration (0.0–45.0s); section changes at 6.0s, 17.0s, 22.5s, 26.5s, 36.5s; ending: ends_with_video
- Source: stock library music (existing_library 52%, ai_generated 30%, popular_song 17%)
  - The music is a bed under the picture: in a regular video the bed usually comes from a stock library (prior)
  - The voice is speech / narration, not singing (sustained-pitch ratio 0.13): a regular "voice-over + music bed" video
  - Music and video end together: edited to length or custom-made (either source possible, weak evidence)
  - How to confirm: Check the music tag on the original Douyin / Xiaohongshu / TikTok post: a song title → existing track; "original sound - @creator" → uploaded by the creator (for music videos, usually an AI song)
  - How to confirm: Run it through Shazam / ACRCloud or another song-ID service: a hit means an existing song
- Remake: The original track leans stock library music: search a library by BPM / mood / key for a similar track, or generate a royalty-free track in a similar style with AI

**Sound effects** (16)

<details><summary>all 16 sound effects</summary>

| Time | Type | Description | On screen | Basis |
|---|---|---|---|---|
| 1.60s | pop | — | — | signal candidate (low confidence) |
| 1.99s | ding | text label "in this video." appears | — | deterministic_anchored |
| 11.55s | whoosh | text label "个" appears | text label "个" appears | deterministic_anchored |
| 13.12s | whoosh | counter "86%" appears | subtitle "Overview" appears | deterministic_anchored |
| 13.42s | whoosh | counter "+18%" appears | counter "+18%" appears | deterministic_anchored |
| 14.08s | ding | styled text "小小" appears | text label "小小" appears | deterministic_anchored |
| 15.00s | pop | counter "86%" appears | counter "86%" appears | deterministic_anchored |
| 19.20s | ding | — | subtitle "TAKE" appears | signal candidate (low confidence) |
| 27.60s | pop | text label "Buildingcomp.htm" appears | text label "Buildingcomp.htm" appears | deterministic_anchored |
| 27.93s | pop | text label "motion graphics·" appears | text label "motion graphics·" appears | deterministic_anchored |
| 28.47s | ding | text label "CBuilding comp.h" appears | text label "CBuilding comp.h" appears | deterministic_anchored |
| 29.93s | pop | text label "animations" appears | title "TAKE01" appears | deterministic_anchored |
| 31.58s | whoosh | text label "sound" appears | text label "sound" appears | deterministic_anchored |
| 32.37s | whoosh | text label "TAKE01" appears | text label "TAKE01" appears | deterministic_anchored |
| 39.10s | whoosh | animated sticker / GIF disappears | — | deterministic_anchored |
| 45.00s | pop | — | — | signal candidate (low confidence) |

</details>

- Source: added in post from an SFX library / editor (library_editor 57%, ai_native 29%, live_sync 14%)
- Remake: Place by timestamp: capsule-cinema SoundEffectsTool / an SFX library, or synthesise procedurally like the plush recipe (pitched to the music key)

## Camera, lighting and editing

- Visual style: Minimal dark-mode motion-graphics launch film: near-black background, white bold sans type, one peach-orange accent, rendered UI-card mockups and a fake terminal, persistent TAKE 01 / CUTS 0 HUD
- Editing: 0.0 cuts per minute, 45.63s average shot; no live-action shots

- Note: lighting ratio, soft / hard, colour temperature and shot size are measured on the subject's pixels (the face when there is one, otherwise the in-focus region, which is an estimate); platform transcodes crush the shadows, so hardness and fill read conservative; camera angle, light source, catchlight and rim light follow the image readers. Where measurement and readers disagree, both are listed.

## Packaging layer (subtitles / styled text / stickers / sound-effect hits)

- 63 subtitle lines (bottom/middle, up to 3 rows): white text, line height 3.0%; entrance: hard in×33, scale pop×10, fade in×2, type-on×2; keywords change colour as they are spoken
- title ×4: "TAKE01", "CUTSO", "ONETAKE", "TAKE01"
- text label ×27: "ecut", "个", "Active users", "+6%", "last7days", "4.9" …
- counter ×4: "86%", "12.4k", "+18%", "86%"
- Stickers / GIFs: Persistent HUD 'TAKE 01' top-left and 'CUTS 0' top-right for the whole film — the film's signature frame device ×1
- SFX hits on: text label in ×7, subtitle in ×2, counter_in ×2, title in ×1
- Exports: `packaging/subtitles.srt`, `packaging/overlays.ass`, `packaging/timeline.json` (SRT is the subtitle timeline; ASS carries colour, outline, position and entrance animation, swap in the original font; timeline.json is the full timeline)

<details><summary>text timeline (63 rows)</summary>

| Time | Kind | Text | Style | In / out | SFX |
|---|---|---|---|---|---|
| 3.00–4.40s | subtitle | You won't find one. | white text, line height 3.5% (about 45px) | hard in / hard out | — |
| 5.00–5.10s | subtitle | Here's the trick: | white text, line height 3.4% (about 43px) | hard in / hard out | — |
| 5.50–6.90s | subtitle | every frame grows out | white text, line height 3.3% (about 42px) | hard out | — |
| 6.90–8.00s | subtitle | of the last one. | white text, line height 3.4% (about 43px) | hard in / hard out | — |
| 8.50–9.30s | subtitle | That dot became a | white text, line height 3.4% (about 44px) | hard in / hard out | — |
| 9.30–10.20s | subtitle | cursor. | white text, line height 2.8% (about 36px) | hard in / hard out | — |
| 10.40–11.00s | subtitle | The cursor typed a | white text, line height 3.8% (about 49px) | hard in / shrink out | — |
| 11.00–12.50s | subtitle | make a launch film for my appl | white text, line height 2.7% (about 35px) | hard out | — |
| 11.00–12.10s | subtitle | prompt. | white text, line height 4.1% (about 52px) | hard out | — |
| 12.50–15.10s | subtitle | make a launchfilmformyappl | grey text, keywords highlighted in white, line height 1.8% (about 24px) | pop / hard out (bounces / changes colour midway) | — |
| 12.50–12.60s | subtitle | The prompt opened into | white text, line height 3.8% (about 49px) | hard in / hard out | — |
| 13.00–15.10s | subtitle | Overview | white text, black outline, line height 2.1% (about 27px) | hard in / hard out | whoosh |
| 13.00–15.10s | subtitle | Launch week·day3 | white text, line height 1.5% (about 19px) | hard in / hard out | — |
| 13.00–15.10s | subtitle | Rating | grey text, line height 1.8% (about 23px) | pop / hard out | — |
| 13.00–15.10s | subtitle | Retention | black text, keywords highlighted in grey, line height 1.6% (about 21px) | pop / hard out | — |
| 13.00–14.50s | subtitle | an entire app. | white text, line height 4.1% (about 53px) | hard out | — |
| 13.00–15.10s | subtitle | Weeklyactive | white text, line height 2.0% (about 26px) | fade in / hard out | — |
| 14.50–14.90s | subtitle | Retention ⏎ +6% | white text, line height 1.5% (about 19px) | hard out | — |
| 15.30–16.00s | subtitle | And the app's chart | white text, line height 3.8% (about 48px) | hard in / hard out | — |
| 15.50–16.10s | subtitle | Weekly active | white text, line height 2.0% (about 26px) | hard in / hard out | — |
| 15.50–15.60s | subtitle | last7days | black text, line height 1.9% (about 24px) | hard in / hard out | — |
| 16.00–16.10s | subtitle | just poured itself | white text, line height 3.8% (about 48px) | hard in / hard out | — |
| 16.50–18.50s | subtitle | into... OneTake. | orange text, keywords highlighted in white, line height 3.3% (about 42px) | hard out | — |
| 19.00–20.30s | subtitle | A GitHub skill that | white text, line height 3.2% (about 41px) | pop / hard out | — |
| 19.40–19.60s | subtitle | TAKE | white text, line height 5.7% (about 73px) | hard out | ding |
| 19.50–29.60s | subtitle · follows an object | * Welcome to Claude Code | white text, line height 2.3% (about 29px) | pop / fade out (bounces / changes colour midway) | — |
| 19.90–20.60s | subtitle · follows an object | > ⏎ onetake makea launch f | white text, line height 1.8% (about 23px) | type-on / hard out | — |
| 20.40–21.40s | subtitle | teaches Claude to make | white text, line height 2.9% (about 37px) | hard in / hard out | — |
| 21.00–29.60s | subtitle |  ⏎ onetake make a launch film for my app | white text, line height 2.1% (about 26px) | fade out (bounces / changes colour midway) | — |
| 21.00–23.60s | subtitle | Lmotion graphics·camera·sound | black text, keywords highlighted in grey, line height 2.0% (about 26px) | hard in (bounces / changes colour midway) | — |
| 21.40–22.40s | subtitle | motion graphics like | white text, line height 3.5% (about 45px) | hard in / hard out | — |
| 22.40–23.20s | subtitle | this. | white text, line height 3.8% (about 48px) | hard in / hard out | — |
| 23.40–24.00s | subtitle | Give it an idea, | white text, line height 3.9% (about 50px) | hard in / hard out | — |
| 24.00–25.30s | subtitle | or screenshots of your | white text, line height 3.0% (about 39px) | hard out | — |
| 25.00–29.10s | subtitle | Skill(onetake) | white text, line height 2.0% (about 25px) | pop / hard out (bounces / changes colour midway) | — |
| 25.00–29.60s | subtitle | Lmotion graphics·camera·sound ⏎ Building | white text, line height 1.9% (about 25px) | hard out (bounces / changes colour midway) | — |
| 25.30–26.00s | subtitle | app. | white text, line height 3.8% (about 49px) | hard in / hard out | — |
| 26.00–27.90s | subtitle | animation, the camera | white text, line height 3.1% (about 40px) | hard out | — |
| 26.50–29.60s | subtitle | animations | white text, line height 1.8% (about 23px) | pop / hard out | — |
| 28.00–29.70s | subtitle | moves, even the sound. | white text, line height 3.4% (about 44px) | hard in / hard out | — |
| 30.00–30.60s | subtitle | Trytospot | white text, line height 2.3% (about 29px) | type-on / hard out | — |
| 30.40–30.80s | subtitle | in thisvideo. | white text, line height 1.7% (about 22px) | fade in / hard out | — |
| 30.50–30.90s | subtitle | 1080×1920.30fps | black text, keywords highlighted in grey, line height 1.8% (about 23px) | hard in / hard out | — |
| 30.50–30.60s | subtitle | cuts | grey text, keywords highlighted in grey, line height 1.3% (about 17px) | hard in / hard out | — |
| 30.50–30.60s | subtitle | a single cut | white text, keywords highlighted in orange, line height 2.0% (about 26px) | hard in / hard out | — |
| 30.50–30.60s | subtitle | Then it checks that | white text, line height 3.4% (about 43px) | hard in / hard out | — |
| 30.60–32.00s | subtitle | every transition | white text, line height 3.4% (about 43px) | hard in / hard out | — |
| 31.00–32.60s | subtitle | cuts | grey text, line height 1.4% (about 18px) | — | — |
| 32.00–34.10s | subtitle | 1080×1920.30fps ⏎ cuts | black text, keywords highlighted in grey, line height 1.6% (about 20px) | hard in / fade out | — |
| 32.00–33.60s | subtitle | actually connects. | white text, line height 3.0% (about 39px) | hard out | — |
| 32.50–34.50s | subtitle | continuity1.00√ | blue text, keywords highlighted in blue, line height 1.5% (about 19px) | pop / hard out | — |
| 34.00–34.10s | subtitle | cuts | grey text, line height 1.3% (about 17px) | hard in | — |
| 34.00–34.10s | subtitle | ONETAKE | brown text, line height 1.9% (about 24px) | hard in / hard out | — |
| 34.00–34.10s | subtitle | So your next launch | white text, line height 3.7% (about 47px) | hard in / hard out | — |
| 34.50–35.80s | subtitle | video doesn't have to | white text, line height 3.2% (about 41px) | hard out | — |
| 35.90–36.30s | subtitle | look like a | white text, line height 3.6% (about 46px) | hard in / hard out | — |
| 36.30–37.40s | subtitle | PowerPoint. | white text, line height 3.5% (about 45px) | hard in / hard out | — |
| 37.50–38.50s | subtitle | It can feel like one | white text, line height 3.4% (about 43px) | pop / hard out | — |
| 38.50–40.00s | subtitle | continuous shot. | white text, line height 3.0% (about 39px) | hard out | — |
| 40.50–40.60s | subtitle | And that cut you were | white text, line height 3.6% (about 46px) | hard in / hard out | — |
| 41.00–42.30s | subtitle | looking for? | white text, line height 3.8% (about 48px) | hard out | — |
| 42.50–43.50s | subtitle | We're right back where | white text, line height 3.8% (about 48px) | pop / hard out | — |
| 43.50–44.50s | subtitle | we started. | white text, line height 3.4% (about 43px) | hard in / hard out | — |

</details>

**Stickers / GIFs / picture-in-picture**

| Time | Kind | Position | Motion | Confidence | Crop |
|---|---|---|---|---|---|
| 0.00–45.60s | Persistent HUD 'TAKE 01' top-left and 'CUTS 0' top-right for the whole film — the film's signature frame device | Top corners of the frame | static | confirmed | — |
- 1 more things that pop up in the picture were not counted as stickers (elements appear on their own in 3D / animation / layout shots)

Remake: burn subtitles and styled text in with `packaging/overlays.ass` (ffmpeg -vf ass=overlays.ass), or rebuild them from timeline.json in CapCut / Remotion; stickers and GIFs need matching assets (meme / GIF libraries), crops are under packaging/.

## Remake plan

**code render / screen capture 1 shot → 1 code project**

### Code composition

One Remotion / HTML project rebuilt from the text tracks and layout (text and UI are 100% controllable; changing copy is a data change). An LLM can write this project directly.

- Part 1: shots #1 (0.0–45.6s)

Remake assets (all in the report folder; hand them over together with the data below to whoever writes the code, or to an LLM):
- `shots/shot_XXX_first.jpg` / `_last.jpg`: first / last frame of each shot at full size, for layout, type size and margins
- `shots/shot_XXX_strip.jpg`: key frames about every 0.5 s, to follow the animation
- `shots/shot_XXX_elements.jpg` and `_el_NN.jpg` / `_st_NN.jpg` / `_ly_NN.jpg`: full-size crop of every element once settled, numbered as in the motion timeline; redraw shapes from them, cut out icons, logos and illustrations that cannot be redrawn
- `packaging/overlays.ass`, `packaging/timeline.json`: timing, position and colour of the text

How to build the pictures (by the measured picture type):
- particles / point cloud: Three.js particle system (points sampled on the target shape, morph between shapes, bloom), rendered frame by frame with @remotion/three

Particle shots: what shape the particles form in each shot and how it moves decides whether the remake works; chapter cards, labels and counters go in an HTML layer on top. Build shot by shot from the table below, not one shared background.

| Shot | Time | Build | Picture | Camera | Colours | On-screen text |
|---|---|---|---|---|---|---|
| #1 | 0.0–45.6s | particles / point cloud | One continuous code-rendered take on a near-black (#100d12) vertical canvas. A white dot (0-3s) grows into a cursor that types the prompt 'make a launch film for my app' into a pill input; the prompt morphs into a 2x3 grid of cards, then a single app-analytics dashboard card (Overview, Launch week day 3, 12.4k active users, 4.9 rating, 86% retention, orange weekly-active bar chart) that pours itself into the giant white ONETAKE wordmark with an orange underline (15-19s). The wordmark becomes a Claude Code terminal window that types '/onetake make a launch film for my app', lists Skill(onetake) (motion graphics, camera, sound) and checks off 'Building comp.html', 'animations', 'camera', 'sound' (19-30s). Then a TAKE 01 review card with animations/camera/sound timeline tracks and a 'continuity 1.00' check, a 7-card filmstrip with card 6 highlighted (30-36s), a single orange horizontal line (38-40s), and the frame returns to the lone white dot (41-45s) — the film ends where it started. A calm male voiceover narrates the whole arc; bottom-centre white captions (one line at a time) track the voice word-for-word; a persistent 'TAKE 01 / CUTS 0' HUD sits in the top corners. No people, no camera, no photographed material anywhere. | static | ground #100d12 · #121215 #0c0e12 | TAKE01 / CUTS0 / CUTSO / ●TAKE01 / ·TAKE01 / CUTS |

Per-shot motion timeline (measured: positions in % of frame width / height, colours sampled once the element settles; read together with the key-frame strip)

<details><summary>Motion #1 0.0–45.6s · 8 events</summary>

![#1 0.0–45.6s](shots/shot_001_strip.jpg)

- Ground #100d12; other main colours #121215 #0c0e12
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#1 0.0–45.6s](shots/shot_001_elements.jpg)

- S1. never moves: shape / text block · x 12%–25%, y 11%–13% · #514e52 · text “TAKE01 / ●TAKE01 / ·TAKE01” · [crop](shots/shot_001_st_01.jpg)
- Continuous layer: 1% of the frame moves through the whole shot (x 24%–76%, y 71%–74%), e.g. drifting gradients, particle flow, breathing glow
- In sequence: 3 same-size elements, 4.76s apart, about 26.86s each (items 1, 5, 6 below)
1. 3.00–39.20s · middle (x 18%–91%, y 30%–55%) · disappears, moves leftward, ease-in-out · #c6a7a9 · text “Try to spot / a single / ecut” · [crop](shots/shot_001_el_01.jpg)
2. 3.00–44.27s · bottom (x 22%–78%, y 70%–74%) · appears, slides rightward, ease-in-out · #969597 · text “You won't find one. / Here's the trick: / every frame grows out” · [crop](shots/shot_001_el_02.jpg)
3. 5.87–34.73s · middle (x 22%–80%, y 22%–62%) · changes, moves downward, ease-in-out · #222025 · text “Try to spot / a single / ecut” · [crop](shots/shot_001_el_03.jpg)
4. 7.20–34.60s · middle left (x 20%–29%, y 56%–61%) · appears, slides leftward, ease-in-out · #131316 · [crop](shots/shot_001_el_04.jpg)
5. 7.87–34.73s · middle (x 24%–76%, y 28%–60%) · disappears, moves rightward, ease-in-out · #2c2728 · text “Try to spot / a single / ecut” · [crop](shots/shot_001_el_05.jpg)
6. 12.53–34.73s · middle (x 9%–91%, y 24%–63%) · disappears, moves rightward, ease-in-out · #262328 · text “Try to spot / a single / ecut” · [crop](shots/shot_001_el_06.jpg)
7. 15.00–34.47s · middle (x 9%–87%, y 12%–60%) · disappears, ease-in-out · #221f26 · text “TAKE01 / CUTS0 / Try to spot” · [crop](shots/shot_001_el_07.jpg)
8. 29.80–34.67s · middle (x 16%–91%, y 20%–52%) · disappears, unfolds rightward (draw-on / grow / wipe), ease-out · #2c2625 · text “Try to spot / a single / ecut” · [crop](shots/shot_001_el_08.jpg)

</details>

## Shot list

| # | Time | Length | Base picture | Material | Overlays | Camera | Picture | Remake |
|---|---|---|---|---|---|---|---|---|
| 1 | 00:00.000 | 45.63s | code / template render 86% | rendered by the creator | static sticker | static | One continuous code-rendered take on a n… | code render · Part 1 |

## Open questions

- music source to confirm: leaning stock library music (52%). Check the music tag on the original Douyin / Xiaohongshu / TikTok post: a song title → existing track; "original sound - @creator" → uploaded by the creator (for music videos, usually an AI song)
- voice source to confirm: leaning to confirm (43%)

## Appendix

### Shot by shot

Evidence, probabilities, text tracks and prompts per shot. Folded by default.

<details><summary>#1 00:00.000–00:45.633 · code / template render + code / editor overlays (static sticker)</summary>

![shot_001](shots/shot_001.jpg)

- Probabilities: code / template render 82%, screen recording / screenshot 10%, 2D animation 2%（fused_agent）
- Material: rendered by the creator
- Motion beats within the shot: 10.30s, 14.53s, 27.93s
- On a dark ground the lit part is almost all fine dots / thin lines (only 8% of lit pixels shade gently, 15 bright peaks per 100 lit pixels): particle / point-cloud / wireframe graphics, not a shaded photo, 3D surface or AI picture
- OCR reads 5 lines of small text: the frame holds a UI / document screenshot
- Rendered texture: 74% flat colour blocks, 95% of pixels use only 3 colours, 44% axis-aligned edges
- 96% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- Per-frame sharpness oscillates periodically (period 6 frames, correlation 0.00) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Single continuous 45.63s take with zero detected cuts; every scene change is an in-frame morph (dot -> cursor -> prompt pill -> app dashboard -> ONETAKE wordmark -> Claude Code terminal -> timeline card -> filmstrip -> orange line -> dot), which is parametric motion graphics, not editing
- [spideyyy-agent review] 74% flat colour blocks, 95% of pixels use only 3 colours, near-black background #100d12 with white type and one peach-orange accent; no sensor noise, no camera shake, no motion blur, geometry perfectly stable frame to frame
- [spideyyy-agent review] All text and UI are crisp vector type: hero line 'Try to spot a single cut in this video.', the app dashboard card (12.4k / 4.9 / 86%), the Claude Code terminal ('Welcome to Claude Code', '/onetake make a launch film for my app', 'Skill(onetake)', 'Building comp.html'), the TAKE 01 timeline card with animations/camera/sound tracks and 'continuity 1.00' check
- Picture: One continuous code-rendered take on a near-black (#100d12) vertical canvas. A white dot (0-3s) grows into a cursor that types the prompt 'make a launch film for my app' into a pill input; the prompt morphs into a 2x3 grid of cards, then a single app-analytics dashboard card (Overview, Launch week day 3, 12.4k active users, 4.9 rating, 86% retention, orange weekly-active bar chart) that pours itself into the giant white ONETAKE wordmark with an orange underline (15-19s). The wordmark becomes a Claude Code terminal window that types '/onetake make a launch film for my app', lists Skill(onetake) (motion graphics, camera, sound) and checks off 'Building comp.html', 'animations', 'camera', 'sound' (19-30s). Then a TAKE 01 review card with animations/camera/sound timeline tracks and a 'continuity 1.00' check, a 7-card filmstrip with card 6 highlighted (30-36s), a single orange horizontal line (38-40s), and the frame returns to the lone white dot (41-45s) — the film ends where it started. A calm male voiceover narrates the whole arc; bottom-centre white captions (one line at a time) track the voice word-for-word; a persistent 'TAKE 01 / CUTS 0' HUD sits in the top corners. No people, no camera, no photographed material anywhere.
- Text track (text in the picture/bottom): You won't find one. / Here's the trick: / every frame grows out / of the last one.
- Text track (text in the picture/middle): Try to spot / Overview / Launch week·day3 / Active users
- Text track (text in the picture/middle): a single / ecut / a single cut / make a launch film forl
- Text track (text in the picture/middle): in this / in this video. / 小小 / W
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

### Metadata clues

- Encoder: `AVC Coding`

### Notes

- Deterministic forensics is reliable on motion, whole-frame pan/zoom, rendered texture and 24→30 fps conversion; telling live action from AI from 3D relies on the VLM and human review.
- Platform transcoding usually strips metadata; missing metadata proves nothing.
- The full data is in `breakdown.json`; agents read the compact view with `rea-video summary`.

---

## Reviewer supplement (spideyyy-agent, visual review of storyboard + strip + frames)

### What this reel is

A 45.6 s launch film for **OneTake** — a GitHub skill for Claude Code that generates launch films
as a single continuous take. The film IS the demo: it opens by daring the viewer to spot a cut
("Try to spot a single cut in this video."), then shows a dot morphing into a cursor, typing a
prompt, blooming into an app dashboard, pouring into the ONETAKE wordmark, becoming a Claude Code
terminal that builds the film, running a continuity check, and looping back to the opening dot.
No people, no camera, no photographed material — 100% code-rendered motion graphics.

### Single biggest strength: STORYTELLING

The film's conceit *is* its story, and every element serves it. Evidence:

- **0.0–3.0 s — the hook is a challenge, not a claim:** giant white type "Try to spot a single
  cut in this video." with the word "cut" in orange. The viewer is given a job (hunt for the cut),
  which keeps them watching a 45 s film that has no cuts at all.
- **0.0–45.6 s — the CUTS 0 HUD makes the challenge falsifiable:** "● TAKE 01" top-left and
  "CUTS 0" top-right persist for the whole film. The counter is a live promise — if a cut existed,
  the number would have to change. It never does.
- **3–41 s — every scene change is a morph, and the narration names the morph as it happens:**
  "That dot became a cursor" (8.5 s, dot→cursor), "The cursor typed a prompt" (10.4 s),
  "The prompt opened into an entire app" (12.5 s), "the app's chart just poured itself into...
  OneTake" (15.3–16.5 s), "It builds the animation, the camera moves, even the sound" (26–29 s),
  "Then it checks that every transition actually connects" (30.6 s, continuity 1.00 ✓ on screen).
  The voiceover is a running commentary on the trick itself, so the viewer watches the mechanism
  instead of waiting for a reveal.
- **41–45 s — the loop closes the story:** "And that cut you were looking for? We're right back
  where we started." The frame returns to the lone white dot from 0 s. The film proves its claim
  by ending exactly where it began — a cut would have broken the loop.
- The product pitch (a GitHub skill that teaches Claude to make motion graphics) is delivered
  *inside* the demonstration, not after it. The viewer has already seen the product work before
  the name "OneTake" is explained.

### Structure / arc (seconds)

| Time | Beat | On screen |
|---|---|---|
| 0.0–3.0 | Hook | "Try to spot a single cut in this video." (hero type, orange "cut") |
| 3.0–7.0 | The trick explained | Dot; "You won't find one. Here's the trick: every frame grows out of the last one." |
| 7.0–12.5 | Dot → cursor → prompt | Cursor types "make a launch film for my app" into a pill input |
| 12.5–15.1 | Prompt → app | 2×3 card grid → dashboard card (Overview, 12.4k, 4.9, 86%, orange bar chart) |
| 15.1–19.0 | App → brand | Orange bars pour into giant ONETAKE wordmark + orange underline |
| 19.0–30.0 | The product | Claude Code terminal: "/onetake make a launch film for my app", Skill(onetake) checklist, "Building comp.html", animations/camera/sound ticked off |
| 30.0–36.0 | Proof | TAKE 01 timeline card (animations/camera/sound tracks, continuity 1.00 ✓), 7-card filmstrip, card 6 highlighted |
| 36.0–41.0 | Punchline | "So your next launch video doesn't have to look like a PowerPoint. It can feel like one continuous shot." Orange line sweeps across |
| 41.0–45.6 | Loop close | Back to the lone white dot. "We're right back where we started." |

### Build rules (to copy)

- **Format:** 9:16 vertical, 720×1280, 30 fps, 45.63 s. One shot, **0 cuts/min** — pacing comes
  from morphs, roughly one visual transformation every 4–5 s (beats at ~3, 7, 11, 15, 19, 30, 34, 38, 41 s).
- **Colour:** near-black background `#100d12` / `#121215` / `#0c0e12` (95% of pixels in 3 near-black
  shades); white `#E3E3E3` type; one peach-orange accent (~`#E8825A`) used ONLY for the keyword "cut",
  charts, the ONETAKE underline and the final line; one blue accent for "continuity 1.00 ✓".
- **Typography (as % of frame height, 1280 px):** hero line 6.6–7.5% (~85–97 px) bold white sans,
  keyword in orange; ONETAKE wordmark ~7–9% bold white with orange underline sweep; captions
  2.7–4.1% (~35–53 px) white; HUD "TAKE 01 / CUTS 0" 1.8–1.9% (~23–24 px) small grey/orange;
  terminal and dashboard UI text 1.5–2.3% (~19–29 px) mono/grey; counters 2.3–2.5% (~29–32 px).
- **Caption system:** bottom-centre, white, one line at a time, max ~2 rows, hard-in (33×) with
  occasional scale-pop (10×); each line tracks the voice word-for-word and swaps exactly when the
  spoken phrase changes. No word-by-word highlighting — the whole line swaps.
- **Morph grammar (the reusable trick):** every new element GROWS OUT of the previous one —
  dot→cursor (the dot is the cursor's origin), cursor→prompt pill (cursor types it), prompt→card
  grid (the prompt's words become cards), dashboard→wordmark (the orange bars pour into the
  underline), wordmark→terminal (the underline becomes the terminal's top border). Never a hard
  swap; always a shared element that carries across.
- **HUD device:** a persistent top-corner status readout ("TAKE 01 / CUTS 0") turns an abstract
  claim ("no cuts") into a verifiable on-screen counter. Copy the device, not the words.
- **Music:** 127.6 BPM, C major (confidence 0.833), present 88% of the duration, section changes
  at 6.0 / 17.0 / 22.5 / 26.5 / 36.5 s. Beat strength 0.008 — edits are NOT beat-synced; morphs
  land on narration beats, not music beats. The music is a quiet bed under the voice.
- **Voice:** calm male narration, f0 median 191.7 Hz, present 68% of the duration, ~180 words in
  45 s. Full transcript (Whisper-small, verified against the OCR subtitle track — identical):
  "Try to spot a single cut in this video. You won't find one. Here's the trick, every frame
  grows out of the last one. That dot became a cursor. The cursor typed a prompt. The prompt
  opened into an entire app. And the app's chart just poured itself into OneTake. A GitHub skill
  that teaches Claude to make motion graphics like this. Give it an idea or screenshots of your
  app. It builds the animation, the camera moves, even the sound. Then it checks that every
  transition actually connects. So your next launch video doesn't have to look like a PowerPoint.
  It can feel like one continuous shot. And that cut you were looking for? We're right back where
  we started."
- **SFX: 16 total** — 6 pops, 4 dings, 6 whooshes. 13 anchored to on-screen pops (text label in
  ×7, subtitle in ×2, counter in ×2, title in ×1, sticker/line out ×1); 3 are low-confidence
  transients (1.6 s pop, 19.2 s ding on "TAKE", 45.0 s pop). Rule of thumb: one soft UI sound per
  element entrance, whoosh for cards/counters, ding for the wordmark/terminal moments.
- **Audio levels:** RMS −18.0 dBFS, peak −3.6 dBFS, no silence anywhere (music bed fills every gap).
- **Camera:** none — virtual. Slow push-ins as cards scale; the "camera moves" is a line of
  narration, not a camera. Rebuild in Remotion/HTML, not a camera move.

### Corrections to the tool output (reviewer judgement)

- OCR garbage is not real text: "CUTSO" = the HUD "CUTS 0"; "ecut" = fragments of the word
  "cut" mid-morph; "个" and "小小" are misreads of orange graphic blocks (the ONETAKE underline /
  bar-chart blocks), not Chinese text — there is no Chinese in this film.
- "sticker_01" (38–39 s) is not a sticker: it is the film's own orange horizontal line graphic.
  `is_overlay: false` in review_answers.json; the report's "stickers / GIFs ×1" line counts the
  persistent HUD, which is a designed frame element, not a sticker.
- The terminal and dashboard are **rendered mockups, not real screenshots/screen recordings**:
  no OS chrome, no cursor jitter, perfectly typeset mono text. The tool's runner-up label
  (screen_capture 0.10) is the look, not the source.
- SFX count: 16 is the tool's total (13 anchored + 3 low-confidence). Treat the 3 candidates
  (1.6 s, 19.2 s, 45.0 s) as "to confirm" — they may be music transients.

### Uncertainty (open)

- Voice source: tool is tied 43% TTS / 43% human recording. The delivery is calm, even and
  clean, but expressive enough that neither is proven — to confirm (check the creator's other
  videos or the original post's audio credit).
- Music source: leaning stock library music (52%) vs AI-generated (30%) — to confirm via the
  original post's music tag or Shazam/ACRCloud.
- Exact build tool: the film itself says it was built by the /onetake skill as comp.html
  (Remotion/HTML-style code render). The exact renderer is not proven from pixels — to confirm
  from the OneTake skill repo.
- No stems were separated in this run (`--no-stems`, memory-saving mode): stems/ is absent;
  audio findings rest on the original mix + Whisper-small transcription + the tool's audio
  forensics. If the machine is quiet later, `rea-video stems` can be run separately.
