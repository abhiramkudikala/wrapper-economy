# Video breakdown: 2356339b9e493269c9d52ba33c98cfea6b320a0741d6c65cb465069d1d5995ae.mp4

**Verdict**: Mixed production: code / template render 58% + AI-generated video 15% + 3D render 15% + still image + pan/zoom 11%; overlays: styled text, text labels, subtitles (composited in code / an editor); references to prepare for the remake: person / scene reference image (1 shots); audio: voice + 18 sound effects; packaging: 1 subtitle lines, styled text ×18, title ×2, text labels ×1, 16 sound effects land on text / sticker pops

- 23.2s · 720×1280 · 30.0fps · 9:16; 9 shots, 2.58s average; transitions: cut×6, dissolve×1, fade×1
- Confidence (duration-weighted) 73%; decided by: deterministic forensics + agent image review; spideyyy-agent reviewed 9/9 shots by eye; merged into the verdict
- Remake: 2 AI video shots + 2 3D render shots → 2 generation units, 2 Seedance 2.5 calls; code render / screen capture 3 shots → 1 code project (3 parts); still-image move / static frame 2 shots → rebuilt locally (see “Remake plan”)
- ⚠️ 3 open questions, see “Open questions” first: Shot #1 (0.0–0.9s): AI-generated video at only 51% confidence, runner-up cg_3d

<!--mix-->

| Base picture | Duration | Share |
|---|---|---|
| code / template render | 13.57s | 58% |
| AI-generated video | 3.53s | 15% |
| 3D render | 3.43s | 15% |
| still image + pan/zoom | 2.67s | 12% |

![storyboard](storyboard.jpg)

## Content and structure

- No whole-video summary (needs the VLM or an agent watching the full video); subtitle text is under “Packaging layer”

## Cast, scenes and props

For the remake, give every character one reference image (`@image`) used across all generation units and copy the look below into the first-frame prompts, so the character stays the same from shot to shot.

| Id | Name | Kind | Look | Role | Voice | Shots |
|---|---|---|---|---|---|---|
| A | narrator (voice/text only) | other | No face or body; the narration exists only as on-screen kinetic text | Delivers the poem about why books beat other sources of knowledge | Male voice-over, calm slow poetic delivery, word-timed to the on-screen text; hu | #1, #2, #3, #4, #5, #6, #7, #8, #9 |

**Scenes**

| Scene | Where | When | Set / light | Shots |
|---|---|---|---|---|
| S1 | grey gradient stage | throughout | Light grey radial gradient with dark vignette, blue question marks / black text | #1, #3, #6 |
| S2 | dark blue gradient stage | throughout | Deep blue radial gradient, white/blue text, pill and paper-card elements | #2, #4, #7 |
| S3 | black stage | 8.7-9.6s and 18.5-23.2s | Pure black, huge white type, green-outline counter, floating hourglasses | #5, #9 |
| S4 | lake at dusk (photo card) | 15.9-18.5s | Open book by a lake at dusk, palm silhouettes, blue twilight | #8 |

**Props / products / logos**

- stack of old books on blue pillar (shots #3): 3D-render-style asset
- open book + feather quill (shots #4, #6): 3D assets
- wooden hourglasses (x3) (shots #5): 3D models, rotating
- lined paper sheet with curled corner (shots #7): graphic asset
- open book by lake at dusk (photo) (shots #8): real-looking photo, page-turn warp
- lightbulb card (shots #3): flat vector, blue rounded square

## Sound

![audio](audio.png)

- loudness -18.4 dBFS, peak -0.9 dBFS; sound runs across cuts, laid in post as one bed (background changes 4.9dB at cuts vs 3.9dB within shots)
- Sources: Video type: voice-over / talking head + music → voice: TTS voice-over; SFX: added in post from an SFX library / editor (leaning, to confirm)

**Voice**

- 24% of the duration; pitch about 114.8Hz (male-leaning); sung
- Source: TTS voice-over (tts 64%, human_recording 27%, ai_video_native 9%)
  - Voice and background sound run across cuts: the voice-over was laid on separately in post (TTS or a human voice-over)
- Remake: capsule-cinema DoubaoTTSTool / UniversalTTSTool (or a MiniMax cloned voice); use duration-controlled TTS when it must fit the original time window

**Music**

- No sustained music bed detected

**Sound effects** (18)

<details><summary>all 18 sound effects</summary>

| Time | Type | Description | On screen | Basis |
|---|---|---|---|---|
| 4.02s | whoosh | text label "source of" appears | styled text "source of" appears | deterministic_anchored |
| 4.37s | pop | — | subtitle "cuza_resonable" appears | signal candidate (low confidence) |
| 6.01s | whoosh | text label "is a writing" appears | styled text "is a writing" appears | deterministic_anchored |
| 7.13s | hit | text label "is a wri" appears | styled text "is a wri" appears | deterministic_anchored |
| 7.30s | pop | — | styled text "it's contains" appears | signal candidate (low confidence) |
| 8.56s | pop | text label "h" appears | styled text "h" appears | deterministic_anchored |
| 9.02s | whoosh | text label "hours" appears | styled text "hours" appears | deterministic_anchored |
| 9.62s | pop | — | styled text "of experience" appears | signal candidate (low confidence) |
| 10.63s | pop | text label "of writer" appears | styled text "of writer" appears | deterministic_anchored |
| 11.63s | pop | text label "osAble" appears | styled text "ofArit" appears | deterministic_anchored |
| 12.91s | whoosh | text label "even the books" appears | styled text "even the books" appears | deterministic_anchored |
| 14.05s | pop | text label "aren't just" appears | styled text "aren't just" appears | deterministic_anchored |
| 14.69s | whoosh | — | styled text "paper" appears | signal candidate (low confidence) |
| 16.21s | whoosh | — | styled text "companion" appears | signal candidate (low confidence) |
| 16.39s | pop | text label "companion" appears | styled text "companion" appears | deterministic_anchored |
| 19.11s | whoosh | — | — | signal candidate (low confidence) |
| 19.46s | ding | text label "it's kind of emo" appears | styled text "it's kind of emo" appears | deterministic_anchored |
| 22.52s | whoosh | — | — | signal candidate (low confidence) |

</details>

- Source: added in post from an SFX library / editor (library_editor 57%, ai_native 29%, live_sync 14%)
  - Cartoon SFX in 3D / animated videos are also often procedurally synthesised or added from a library (e.g. the capsule-cinema plush recipe synthesises them)
- Remake: Place by timestamp: capsule-cinema SoundEffectsTool / an SFX library, or synthesise procedurally like the plush recipe (pitched to the music key)

- Separated stems: `stems/original.wav` (original), `stems/vocals.wav` (dry voice; transient sound effects land here too), `stems/music.wav` (music + ambience)
<!--stems-->

## Camera, lighting and editing

- Visual style: Poetic kinetic-typography reel: dark blue/grey gradient stages, mixed fonts (bold sans + script), 3D book/hourglass props, one real dusk photo, cool grade, vignette throughout
- Framing: shot size medium close-up 100%; subject is the in-focus region (no face; shot size is an estimate)
- Camera: moving camera (gimbal / handheld pan) 63%, fixed camera (tripod / mount / on the desk) 37%; typical move pan / track
- Lighting: soft frontal light (flat light). Key light frontal (from the camera side; both sides of the subject about equally bright), from above (ceiling light / street lamp / high source); lighting ratio about 1.2:1 (0.2 stops); soft light (wide lit-to-shadow ramp); colour temperature cool (daylight / cool-white LED); background clearly blurred (shallow depth of field / portrait mode)
- (not live footage: the above describes the light in the picture, for generation prompts, not a shooting plan)
- Grade: black and white; near monochrome, normal contrast, lifted blacks (greyish shadows), overall cool
- Editing: 20.7 cuts per minute, 2.58s average shot; no live-action shots

<details><summary>Per-item measurements and image readings (9)</summary>

| Aspect | Item | Verdict | Sources |
|---|---|---|---|
| Framing | shot size | medium close-up | measured |
| Camera | camera support | mixed: moving camera (gimbal / handheld pan) 63%, fixed camera (tripod / mount / on the desk) 37% | measured |
| Camera | set-ups / locations | No real camera work: 9 template scenes composited in an editor (CapCut/Alight Motion style); the only photographic element is the lake photo card in shot 8, treated with a page-turn warp | agent review |
| Camera | likely gear | Editor/template-based (mobile editor or After Effects template); 3D assets (books, hourglasses, quill) likely stock 3D models or AI images | agent review |
| Lighting | soft / hard | soft light (wide lit-to-shadow ramp) | measured |
| Lighting | colour temperature | cool (daylight / cool-white LED) | measured |
| Lighting | overall lighting | No real lighting: flat radial gradients (grey and dark blue) with vignette; the photo card has natural dusk light | agent review |
| Grade | colour grade | black and white | measured |
| Grade | overall grade | Cool throughout: dark blue + grey gradients, black stages, white/black/blue text with occasional yellow and red accents; vignette on every stage; the photo card is blue-graded to match | agent review |

</details>

- Note: lighting ratio, soft / hard, colour temperature and shot size are measured on the subject's pixels (the face when there is one, otherwise the in-focus region, which is an estimate); platform transcodes crush the shadows, so hardness and fill read conservative; camera angle, light source, catchlight and rim light follow the image readers. Where measurement and readers disagree, both are listed.

## Packaging layer (subtitles / styled text / stickers / sound-effect hits)

- 1 subtitle lines (middle, up to 1 rows): white text, line height 4.6%; entrance: slide in×1
- styled text ×37 (large size, tilted, multi-colour / gradient, moves with the picture, no outline or box, blue fill, pop-in entrance, yellow fill): "you ever", "thinks", "why should be", "nstead of othe", "instead of oth", "hnowledge" …
- title ×3: "Read book", "Read book", "ABOOK"
- text label ×1: "2"
- counter ×2: "1073", "25F"
- SFX hits on: styled text in ×15, subtitle in ×1
- Exports: `packaging/subtitles.srt`, `packaging/overlays.ass`, `packaging/timeline.json` (SRT is the subtitle timeline; ASS carries colour, outline, position and entrance animation, swap in the original font; timeline.json is the full timeline)

<details><summary>text timeline (23 rows)</summary>

| Time | Kind | Text | Style | In / out | SFX |
|---|---|---|---|---|---|
| 0.00–0.10s | text label | 2 | blue text, blue outline, line height 7.0% (about 90px) | hard out | — |
| 0.00–0.70s | styled text | you ever | black text, keywords highlighted in blue, line height 5.9% (about 76px) | hard out | — |
| 0.00–0.60s | styled text | thinks | blue text, keywords highlighted in white, line height 5.2% (about 66px) | hard out | — |
| 1.00–1.20s | styled text | why should be | white text, keywords highlighted in blue, line height 4.8% (about 61px) | hard in / hard out | — |
| 1.50–1.60s | title | Read book | black text, grey outline, line height 5.5% (about 71px) | hard in / hard out | — |
| 2.00–2.10s | title | Read book | black text, line height 5.3% (about 68px) | hard in / hard out | — |
| 2.50–3.10s | styled text | nstead of other | black text, line height 4.3% (about 55px) | hard in / hard out | — |
| 3.50–4.10s | styled text | instead of other ⏎ source of | black text, line height 4.7% (about 60px) | hard in | — |
| 3.50–3.60s | styled text | hnowledge | grey text, keywords highlighted in blue, line height 10.2% (about 131px) | hard in / hard out | — |
| 4.00–4.20s | styled text | source of | black text, line height 3.8% (about 48px) | hard in / hard out | whoosh |
| 4.50–5.80s | subtitle | cuza_resonable | white text, line height 4.6% (about 59px) | slide in / hard out | pop |
| 8.40–9.60s | styled text | thousand | white text, line height 4.3% (about 55px) | fade in / hard out | — |
| 8.90–9.10s | counter | 25F | black text, line height 21.7% (about 278px) | hard in / hard out | — |
| 9.00–9.10s | styled text | hours | white text, grey outline, line height 13.8% (about 176px) | hard in / hard out | whoosh |
| 14.00–15.90s | styled text | aren't ⏎ just | black text, line height 4.0% (about 51px) | type-on / hard out (bounces / changes colour midway) | pop |
| 14.00–15.60s | styled text | just | black text, line height 5.1% (about 65px) | pop / shrink out (bounces / changes colour midway) | — |
| 14.50–15.60s | styled text | paper | blue text, keywords highlighted in white, line height 5.3% (about 68px) | fade in | whoosh |
| 14.50–15.80s | styled text · follows an object | with written letter | grey text, white outline, line height 2.7% (about 35px) | type-on / hard out | — |
| 16.00–18.60s | styled text | it's. | grey text, line height 9.3% (about 119px) | pop / hard out | — |
| 16.40–18.60s | styled text | companion | grey text, line height 6.8% (about 87px) | hard in / hard out | whoosh, pop |
| 17.00–18.10s | styled text | of your | blue text, keywords highlighted in yellow, line height 9.6% (about 123px) | slide in / hard out | — |
| 17.30–18.60s | styled text | ouney | yellow text, keywords highlighted in blue, line height 4.8% (about 61px) | hard in / hard out | — |
| 17.50–18.60s | styled text | Of life | grey text, gradient, line height 10.0% (about 127px) | type-on / hard out | — |

</details>

Remake: burn subtitles and styled text in with `packaging/overlays.ass` (ffmpeg -vf ass=overlays.ass), or rebuild them from timeline.json in CapCut / Remotion; stickers and GIFs need matching assets (meme / GIF libraries), crops are under packaging/.

## Remake plan

**2 AI video shots + 2 3D render shots → 2 generation units, 2 Seedance 2.5 calls; code render / screen capture 3 shots → 1 code project (3 parts); still-image move / static frame 2 shots → rebuilt locally**

- The default engine Seedance 2.0（含 Mini / Fast） cannot generate several shots in one call; with it you would generate shot by shot, 4 times. This plan is for Seedance 2.5 (≤30s per call, multi-shot in one call), 2 calls in total
- Grouping: AI shots in the same scene joined by hard cuts are generated in one call; ≤30s per call; consecutive hard cuts inside a unit preferably ≤8s, at most 10s; split at dissolves / fades and scene changes
- Audio: the model can generate action sound effects and ambience along with the picture; voice-over is better done as separate TTS and mixed in, so copy and timing stay editable
- Packaging: the text label, styled text, title, counter on the generated shots is post-production packaging: keep it out of the prompts, erase it from reference frames, and lay it back on from the packaging timeline after generation (assemble --overlays)

### Generation units

| Unit | Shots | Time | Duration | Mode | Continuity |
|---|---|---|---|---|---|
| G1 | #1, #3 | 0.0–0.9s, 1.5–4.2s | 3.5s | multi-shot | first frame: generate an image matching the composition of source shot 1's first frame (shots/shot_001_first.jpg) |
| G2 | #5, #8 | 8.7–9.6s, 15.9–18.5s | 3.4s | multi-shot | first frame: generate an image matching the composition of source shot 5's first frame (shots/shot_005_first.jpg) |

**G1 · AI-generated video · shots #1, #3 · 3.5s**

- References: `@视频1` source clip 0.0–0.9s, 1.5–4.2s (inserted shots removed, pieces joined): reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- In the final cut these shots are separated by inserts: generate them back to back and put the inserts back in the edit

```text
Vertical 9:16; soft frontal light (flat light), soft light (almost no lit / shadow edge), cool (daylight / cool-white LED), background clearly blurred (shallow depth of field / portrait mode). Follow the action, camera movement and cutting rhythm of @视频1. Hard cuts between shots.
Shot 1 (0.0–0.9s): Opening hook: blue question-mark glyphs float and scale up over a grey radial gradient while the words 'you ever thinks' type on, 'thinks' emphasized large in blue. Slow push-in.
Shot 2 (0.9–3.5s): 蓝色柱子带着一摞旧书从下往上升起，文字逐字打出
```

**G2 · 3D render · shots #5, #8 · 3.4s**

- References: `@视频1` source clip 8.7–9.6s, 15.9–18.5s (inserted shots removed, pieces joined): reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- First-frame image prompt: 黑色背景，巨大的白色文字 thousand hours，下方绿色描边数字快速滚动，三个木质沙漏在角落漂浮
- In the final cut these shots are separated by inserts: generate them back to back and put the inserts back in the edit
- Alternative: a 3D project. Have an LLM write a Blender script or a Three.js scene; model the characters / props once and render each shot from its own camera. Best for multiple angles and character consistency, and changing copy or shots is just a code change

```text
Vertical 9:16; soft frontal light (flat light), soft light (almost no lit / shadow edge), cool (daylight / cool-white LED), background clearly blurred (shallow depth of field / portrait mode). Follow the action, camera movement and cutting rhythm of @视频1. Hard cuts between shots.
Shot 1 (0.0–0.8s): 数字快速滚动递增，三个沙漏缓慢旋转漂浮
Shot 2 (0.8–3.4s): 书页缓缓翻过，湖面和棕榈树静止
```

<details><summary>English prompt</summary>

```text
Shot 1 (0.0-0.8s): Black background, huge white 'thousand hours' over a fast-rolling green-outline counter, three wooden hourglasses drifting and rotating at the corners
Shot 2 (0.8-3.4s): At dusk by a lake, a hand holds an open book, palm tree silhouettes, blue twilight, photographic look; the page slowly turns while the lake stays still
```

</details>

### Code composition

One Remotion / HTML project rebuilt from the text tracks and layout (text and UI are 100% controllable; changing copy is a data change). An LLM can write this project directly.

- Part 1: shots #4 (4.2–8.7s)
- Part 2: shots #6 (9.6–13.9s)
- Part 3: shots #9 (18.5–23.2s)

Remake assets (all in the report folder; hand them over together with the data below to whoever writes the code, or to an LLM):
- `shots/shot_XXX_first.jpg` / `_last.jpg`: first / last frame of each shot at full size, for layout, type size and margins
- `shots/shot_XXX_strip.jpg`: key frames about every 0.5 s, to follow the animation
- `shots/shot_XXX_elements.jpg` and `_el_NN.jpg` / `_st_NN.jpg` / `_ly_NN.jpg`: full-size crop of every element once settled, numbered as in the motion timeline; redraw shapes from them, cut out icons, logos and illustrations that cannot be redrawn
- `packaging/overlays.ass`, `packaging/timeline.json`: timing, position and colour of the text

How to build the pictures (by the measured picture type):
- gradients / colour fields: CSS linear / radial gradients, or a few large circles with filter: blur() drifting slowly; glass cards with backdrop-filter
- vector shapes: SVG shapes + interpolate() / spring() keyframes, positions and timing measured from the frame
- glow on dark: Dark ground + gradient-filled text / lines, glow from two stacked CSS drop-shadows or an SVG feGaussianBlur, brightness breathing per frame

| Shot | Time | Build | Picture | Camera | Colours | On-screen text |
|---|---|---|---|---|---|---|
| #4 | 4.2–8.7s | gradients / colour fields | 'cuz a resonable factor' (factor huge), then 'is a writing of A BOOK' with a 3D open book and feather quill floating in; the scene crossfades into the hourglass counter. Slow push-in throughout. | pull out 6%/s, picture drifts down | ground #020002 · #03060f #040b1c #12110f #121d1f | is a writing |
| #6 | 9.6–13.9s | vector shapes | 'of experience', 'of writer may not', then a giant red X slashes across 'another source' while a blue bar highlights it; ends with the open-book asset sliding in for 'even the books'. | push in 3%/s, picture drifts left | white | even the books |
| #9 | 18.5–23.2s | glow on dark | Black end card: 'it's kind of emotions' fades in small in white and holds, then fades to black. Quiet close. | static | ground #000000 · #000002 | — |

Per-shot motion timeline (measured: positions in % of frame width / height, colours sampled once the element settles; read together with the key-frame strip)

<details><summary>Motion #4 4.2–8.7s · 1 events</summary>

![#4 4.2–8.7s](shots/shot_004_strip.jpg)

- Ground #020002; other main colours #03060f #040b1c #12110f #121d1f
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#4 4.2–8.7s](shots/shot_004_elements.jpg)

- [crop L1](shots/shot_004_ly_01.jpg) [crop L2](shots/shot_004_ly_02.jpg) · Continuous layer: 13% of the frame moves through the whole shot (x 13%–84%, y 8%–68%), e.g. drifting gradients, particle flow, breathing glow
1. 6.00–7.47s · middle (x 0%–100%, y 0%–100%) · disappears, moves downward, ease-in-out · #14254c · text “cuz a resonable / cuza_resonable / fa” · [crop](shots/shot_004_el_01.jpg)

</details>

<details><summary>Motion #6 9.6–13.9s · 0 events</summary>

- No element motion measured (still picture or only slight changes)

</details>

<details><summary>Motion #9 18.5–23.2s (dissolve in) · 2 events</summary>

![#9 18.5–23.2s (dissolve in)](shots/shot_009_strip.jpg)

- Ground #000000; other main colours #000002
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#9 18.5–23.2s (dissolve in)](shots/shot_009_elements.jpg)

- Continuous layer: 1% of the frame moves through the whole shot (x 51%–84%, y 48%–52%), e.g. drifting gradients, particle flow, breathing glow
1. 18.57–18.63s · middle (x 11%–89%, y 14%–74%) · disappears, instant · #0c152b · text “it's / it's kind of / it's kind of emotions” · [crop](shots/shot_009_el_01.jpg)
2. 21.23–21.30s · middle (x 13%–87%, y 48%–52%) · disappears, instant · #3b353c · text “it's / it's kind of / it's kind of emotions” · [crop](shots/shot_009_el_02.jpg)

</details>

### Local rebuild

- #2 still image + pan/zoom 0.7s; #7 still image + pan/zoom 2.0s: one image + the measured zoom / pan parameters, rendered straight from ffmpeg

### Reference material to prepare for the remake

These shots were generated or filmed; the items below appear in them and should be prepared as reference images / props for the remake (they are not embedded real pixels):

- Shot #8 (00:15.900): person / scene reference image

## Shot list

| # | Time | Length | Base picture | Material | Overlays | Camera | Picture | Remake |
|---|---|---|---|---|---|---|---|---|
| 1 | 00:00.000 | 0.87s | AI-generated video 51% | AI-generated | subtitle, styled text | smooth move | Opening hook: blue question-mark glyphs … | AI generation (first / last frame) · G1 |
| 2 | 00:00.867 | 0.67s | still image + pan/zoom 80% | rendered by the creator | text, styled text | whole-frame zoom / pan | Dark blue gradient stage; a rounded pill… | local ffmpeg move |
| 3 | 00:01.533 | 2.67s | AI-generated video 42% | AI-generated | subtitle, styled text | smooth move | 'Read book' in bold black over a stack o… | AI generation (first / last frame) · G1 |
| 4 | 00:04.200 | 4.53s | code / template render 85% | rendered by the creator | — | smooth move | 'cuz a resonable factor' (factor huge), … | code render · Part 1 |
| 5 | 00:08.733 | 0.83s | 3D render 88% | rendered by the creator | text, styled text | smooth move | Black stage: 'thousand hours' in huge wh… | AI generation / 3D render · G2 |
| 6 | 00:09.567 | 4.33s | code / template render 74% | rendered by the creator | — | smooth move | 'of experience', 'of writer may not', th… | code render · Part 2 |
| 7 | 00:13.900 | 2.00s | still image + pan/zoom 63% | rendered by the creator | subtitle, styled text | whole-frame zoom / pan | A white lined paper sheet with a curled … | local ffmpeg move |
| 8 | 00:15.900 | 2.60s | 3D render 51% | rendered by the creator; references for the remake: person / scene reference image | styled text | static | Emotional peak: a photo card of an open … | AI generation / 3D render · G2 |
| 9 | 00:18.500 | 4.70s | code / template render 94% | rendered by the creator | — | static | Black end card: 'it's kind of emotions' … | code render · Part 3 |

## Open questions

- Shot #1 (0.0–0.9s): AI-generated video at only 51% confidence, runner-up cg_3d
- Shot #3 (1.5–4.2s): AI-generated video at only 42% confidence, runner-up cg_3d
- Shot #8 (15.9–18.5s): 3D render at only 51% confidence, runner-up code_render

## Appendix

### Shot by shot

Evidence, probabilities, text tracks and prompts per shot. Folded by default.

<details><summary>#1 00:00.000–00:00.867 · AI-generated video + code / editor overlays (subtitles, styled text)</summary>

![shot_001](shots/shot_001.jpg)

- Probabilities: AI-generated video 51%, 3D render 28%, code / template render 8%（fused_agent）
- Material: AI-generated
- Photographic texture: noise σ=0.10, 42 colours, 2% flat blocks
- [spideyyy-agent review] Flat grey radial-gradient background, no photographic texture or material detail
- [spideyyy-agent review] Blue '?' glyphs are clean vector shapes that scale/zoom smoothly with soft blur; no deformation, no texture boil, geometry identical across frames
- [spideyyy-agent review] Kinetic text 'you ever thinks' types on word by word; the whole scene is vector motion graphics, not a generated video
- Picture: Opening hook: blue question-mark glyphs float and scale up over a grey radial gradient while the words 'you ever thinks' type on, 'thinks' emphasized large in blue. Slow push-in.
- Camera / lighting: medium close-up; moving camera (gimbal / handheld pan); soft frontal light (flat light); key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.2:1 (0.2 stops); soft light (almost no lit / shadow edge)
- Text track (subtitle/middle): 2 / you ever
- Text track (subtitle/middle): you ever / t / thinks
- Remake: Source is AI-generated: use the shot's first and last frames for first/last-frame generation to closely match composition and motion; to change the subject, edit the first frame with an image model first
  - Video prompt: Opening hook: blue question-mark glyphs float and scale up over a grey radial gradient while the words 'you ever thinks' type on, 'thinks' emphasized large in blue. Slow push-in.

</details>

<details><summary>#2 00:00.867–00:01.533 · still image + pan/zoom (designed / rendered graphic) + code / editor overlays (text labels, styled text)</summary>

![shot_002](shots/shot_002.jpg)

- Probabilities: still image + pan/zoom 80%, AI-generated video 11%, screen recording / screenshot 4%（fused_agent）
- Still source: graphic
- Material: rendered by the creator
- Whole frame moves as one rigid transform (100% inliers, 0.05px residual, no local motion) → pan/zoom on a still image: zoom -1.4%/s, pan 223px/s
- The picture is large saturated colour fields with almost no material texture (3% fine-texture pixels; footage, AI and 3D renders keep fabric / skin / noise texture): vector / gradient graphics drawn by code
- Rendered texture: 74% flat colour blocks, 95% of pixels use only 13 colours, 49% axis-aligned edges
- 96% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- [spideyyy-agent review] Flat dark-blue radial gradient, only 13 colours in 95% of pixels, no material texture
- [spideyyy-agent review] Rounded pill with 'why should be ?' typing in letter by letter; whole frame zooms as one rigid transform
- [spideyyy-agent review] No photographic content at all
- Picture: Dark blue gradient stage; a rounded pill types out 'why should be ?' in white. Slow zoom-in on the pill.
- Text track (text/middle): why should be
- Text track (text/middle): Read book
- Remake: Still-image move: one image + the measured zoom / pan parameters, reproduced exactly with local ffmpeg

</details>

<details><summary>#3 00:01.533–00:04.200 · AI-generated video + code / editor overlays (subtitles, styled text)</summary>

![shot_003](shots/shot_003.jpg)

- Probabilities: AI-generated video 42%, 3D render 33%, code / template render 13%（fused_agent）
- Material: AI-generated
- [spideyyy-agent review] Grey gradient background with kinetic text throughout; lightbulb card is flat vector (blue rounded square, white line-art bulb)
- [spideyyy-agent review] Stack of old books on a rising blue pillar: clean stable geometry, consistent wood/paper shading, no deformation or flicker across frames — reads as a 3D-rendered asset, not AI video
- [spideyyy-agent review] Book asset is composited into a template scene, it is not the whole picture
- Picture: 'Read book' in bold black over a stack of old books riding up on a tall blue pillar; then 'instead of other source of knowledge' with a flat blue lightbulb card and the word 'knowledge' in script. Pillar rises, text types on.
- Camera / lighting: medium close-up; moving camera (gimbal / handheld pan); soft frontal light (flat light); key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.1:1 (0.1 stops); soft light (wide lit-to-shadow ramp)
- Text track (text/bottom): hnowledge
- Text track (subtitle/middle): Read book / instead of other / source of
- Text track (subtitle/middle): nstead of other / source of
- Text track (subtitle/middle): instead of other / instead ofother / source of
- Remake: Source is AI-generated: use the shot's first and last frames for first/last-frame generation to closely match composition and motion; to change the subject, edit the first frame with an image model first
  - First-frame image prompt: 一摞旧书放在高高的蓝色柱子上，灰色渐变背景，极简动效模板风格
  - Video prompt: 蓝色柱子带着一摞旧书从下往上升起，文字逐字打出

</details>

<details><summary>#4 00:04.200–00:08.733 · code / template render</summary>

![shot_004](shots/shot_004.jpg)

- Probabilities: code / template render 49%, 3D render 34%, AI-generated video 9%（fused_agent）
- Material: rendered by the creator
- The picture is large saturated colour fields with almost no material texture (3% fine-texture pixels; footage, AI and 3D renders keep fabric / skin / noise texture): vector / gradient graphics drawn by code
- Rendered texture: 76% flat colour blocks, 95% of pixels use only 12 colours, 31% axis-aligned edges
- Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.43) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Flat blue gradient background, kinetic text 'cuz a resonable factor' with 'factor' huge in white
- [spideyyy-agent review] Open book with feather quill: stable geometry, consistent page texture and shading, no flicker or deformation — 3D-rendered asset composited into the template
- [spideyyy-agent review] Hourglass 3D models enter at the end with the counter; background never changes except the text and assets
- Picture: 'cuz a resonable factor' (factor huge), then 'is a writing of A BOOK' with a 3D open book and feather quill floating in; the scene crossfades into the hourglass counter. Slow push-in throughout.
- Text track (text in the picture/middle): cuz a resonable / cuza_resonable / it's contains / h
- Text track (text in the picture/middle): fa / factor / 1073
- Text track (text in the picture/middle): is a writing of / is a wri / thousand
- Text track (text in the picture/middle): ABOOK / ABC
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#5 00:08.733–00:09.567 · 3D render + code / editor overlays (text labels, styled text)</summary>

![shot_005](shots/shot_005.jpg)

- Probabilities: 3D render 66%, code / template render 19%, AI-generated video 6%（fused_agent）
- Material: rendered by the creator
- Rendered texture: 65% flat colour blocks, 95% of pixels use only 22 colours, 37% axis-aligned edges
- [spideyyy-agent review] Black background, huge white 'thousand hours' with a green-outline counter ticking up fast (2009→2863 in under a second)
- [spideyyy-agent review] Three hourglass 3D models at the corners rotate and drift independently; wood frames and glass bulbs keep consistent geometry and shading, no deformation — real 3D render, not AI video
- [spideyyy-agent review] Counter is code-driven text, the hourglasses are the 3D layer
- Picture: Black stage: 'thousand hours' in huge white type over a fast-ticking green-outline counter (2009→2863), three wooden hourglasses floating and slowly rotating at the corners.
- Camera / lighting: medium close-up; moving camera (gimbal / handheld pan); night / low-light ambient, no dedicated fill; key light frame left, three-quarter front; lighting ratio about 1.6:1 (0.6 stops); medium-soft
- Text track (text/middle): thousand
- Text track (text/middle): hours
- Text track (text/middle): 25F
- Text track (text/middle): of experience
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender
  - First-frame image prompt: 黑色背景，巨大的白色文字 thousand hours，下方绿色描边数字快速滚动，三个木质沙漏在角落漂浮
  - Video prompt: 数字快速滚动递增，三个沙漏缓慢旋转漂浮

</details>

<details><summary>#6 00:09.567–00:13.900 · code / template render</summary>

![shot_006](shots/shot_006.jpg)

- Probabilities: code / template render 49%, 3D render 22%, AI-generated video 16%（fused_agent）
- Material: rendered by the creator
- Photographic texture: noise σ=0.13, 45 colours, 2% flat blocks
- 96% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.36) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Flat grey gradient background, zero photographic texture; the whole scene is vector text and shapes
- [spideyyy-agent review] A giant red X is drawn across 'another source' — pure vector line animation, the classic template 'cross-out' beat
- [spideyyy-agent review] Kinetic text 'of experience / of writer may not / another source' types on; open-book 3D asset slides in at the very end
- [spideyyy-agent review] Tool said ai_video 54% but there is no photographic content, no deformation, no texture boil anywhere in the shot — I disagree with the tool here
- Picture: 'of experience', 'of writer may not', then a giant red X slashes across 'another source' while a blue bar highlights it; ends with the open-book asset sliding in for 'even the books'.
- Text track (text in the picture/middle): of experience / of writer / of writer may not / of write yhay.not
- Text track (text in the picture/middle): even the books
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#7 00:13.900–00:15.900 · still image + pan/zoom (designed / rendered graphic) + code / editor overlays (subtitles, styled text)</summary>

![shot_007](shots/shot_007.jpg)

- Probabilities: still image + pan/zoom 63%, 3D render 18%, code / template render 6%（fused_agent）
- Still source: graphic
- Material: rendered by the creator
- Whole frame moves as one rigid transform (100% inliers, 0.02px residual, no local motion) → pan/zoom on a still image: zoom +8.3%/s, pan 41px/s
- The picture is large saturated colour fields with almost no material texture (4% fine-texture pixels; footage, AI and 3D renders keep fabric / skin / noise texture): vector / gradient graphics drawn by code
- Rendered texture: 62% flat colour blocks, 95% of pixels use only 21 colours, 51% axis-aligned edges
- [spideyyy-agent review] Blue radial background; a white lined paper sheet with red margin line and curled bottom-right corner scales up as one rigid piece — no independent internal motion
- [spideyyy-agent review] Text 'aren't just paper with written letter' types onto the sheet; 'paper' emphasized in blue script
- [spideyyy-agent review] Paper looks like a rendered graphic asset (flat illustration / 3D paper), not a photograph
- Picture: A white lined paper sheet with a curled corner zooms in on a blue radial background while 'aren't just paper with written letter' types on, 'paper' in blue script.
- Text track (subtitle/middle): aren't / just
- Text track (subtitle/middle): paper / with / with written / with written letter
- Remake: Still-image move: one image + the measured zoom / pan parameters, reproduced exactly with local ffmpeg

</details>

<details><summary>#8 00:15.900–00:18.500 · 3D render + code / editor overlays (styled text)</summary>

![shot_008](shots/shot_008.jpg)

- Probabilities: 3D render 51%, code / template render 27%, AI-generated video 14%（fused_agent）
- Material: rendered by the creator; references for the remake: person / scene reference image
- Rendered texture: 66% flat colour blocks, 95% of pixels use only 14 colours, 26% axis-aligned edges
- [spideyyy-agent review] The card shows a real-looking photograph: an open book held by a lake at dusk, palm-tree silhouettes, natural blue dusk light, photographic grain — not a flat graphic
- [spideyyy-agent review] Lake and palm trees stay completely frozen while only the book page curls/turns — a page-turn warp on a still photo, not a moving camera or generated video
- [spideyyy-agent review] Whether the photo itself is stock or AI-generated is undecidable from pixels alone (recompression); it reads as a real photo — to confirm
- Picture: Emotional peak: a photo card of an open book by a lake at dusk with palm silhouettes, the page turning over, while 'it's companion of your journey of life' builds in mixed fonts — 'journey' in script, 'of life' large. Framed on black.
- Camera / lighting: medium close-up; fixed camera (tripod / mount / on the desk); night / low-light ambient, no dedicated fill; key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.2:1 (0.3 stops); soft light (almost no lit / shadow edge)
- Text track (text/middle): companion
- Text track (text/middle): of your
- Text track (text/middle): ouney
- Text track (text/middle): Of life
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender; references for generation: person / scene reference image
  - First-frame image prompt: 黄昏湖边，一只手拿着打开的书，棕榈树剪影，蓝色暮色，照片质感
  - Video prompt: 书页缓缓翻过，湖面和棕榈树静止

</details>

<details><summary>#9 00:18.500–00:23.200 · code / template render</summary>

![shot_009](shots/shot_009.jpg)

- Probabilities: code / template render 90%, 2D animation 2%, 3D render 2%（fused_agent）
- Material: rendered by the creator
- 96% of adjacent frames are exact duplicates, only local elements move (typical of template / motion-graphics animation, or a hold with local motion)
- The picture is saturated glow on a dark ground with almost no material texture (1% fine-texture pixels; footage, AI and 3D renders keep fabric / skin / noise texture): vector / gradient graphics drawn by code
- Rendered texture: 98% flat colour blocks, 95% of pixels use only 1 colours, 26% axis-aligned edges
- 100% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- [spideyyy-agent review] Pure black frame, single white line 'it's kind of emotions' fading in; 96% of adjacent frames are exact duplicates
- [spideyyy-agent review] No texture, no objects, no camera movement — template end card
- Picture: Black end card: 'it's kind of emotions' fades in small in white and holds, then fades to black. Quiet close.
- Text track (text in the picture/middle): it's / it's kind of / it's kind of emotions
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

### Notes

- Deterministic forensics is reliable on motion, whole-frame pan/zoom, rendered texture and 24→30 fps conversion; telling live action from AI from 3D relies on the VLM and human review.
- Platform transcoding usually strips metadata; missing metadata proves nothing.
- The full data is in `breakdown.json`; agents read the compact view with `rea-video summary`.

---

## Agent addendum (spideyyy-agent, visual review + manual audio check)

### Single biggest strength: TYPOGRAPHY

The kinetic typography carries the whole video — it IS the narration, the hook, and the emotion, with no face and no B-roll to fall back on. Evidence:

- 0.0–0.9 s: the hook is pure type — "you ever thinks" types on word by word while blue "?" glyphs scale up around it; the question itself is the first-3-seconds grab, no intro card, no logo.
- Every phrase gets its own typographic treatment: the hero word is always blown up ("thinks" blue large, "factor" ~8.6% of frame height, "hours" ~13.8%, the counter digits up to ~29% of frame height) while the rest of the phrase stays small — a clear visual hierarchy that tells the eye where to land on every beat.
- Mixed fonts do emotional work: bold sans for the argument, script for the feeling ("knowledge" at 4.1 s, "journey" at 17.3 s, "paper" in blue script at 14.5 s).
- Two typographic VFX beats land the argument: the fast counter under "thousand hours" (8.7–9.6 s, digits ticking 2009→2863) makes "thousands of hours" feel like a number, and the giant red X slashing "another source" (11.6–12.7 s) makes the rejection visual.
- The voice is word-timed to the type (see transcript below) — each word appears as it is spoken, so the text never races ahead of the ear.

### Voice transcript (Whisper small on the separated vocals stem, English, prob 1.0)

- 0.0–4.0 s: "you ever think why should we read book instead of other source of knowledge"
- 4.0–7.1 s: "because the reasonable factor is a writing of a book"
- 7.1–10.3 s: "it's contains thousands hours of experience"
- 10.3–13.9 s: "of writer may not possible and other source even though books"
- 13.9–18.2 s: "aren't just paper with written letter it's companion of your journey of life"
- 18.2–20.0 s: "it's kind of emotions"

Male voice-over, f0 median ~115 Hz, calm slow poetic delivery. Human vs TTS is undecidable from the audio alone — to confirm. (Note: the tool's "sung / rap_or_rhythmic" style label is a misread of the slow rhythmic spoken delivery; Whisper hears clear speech.)

### Music: no steady BPM found (to confirm)

- The tool reports "no sustained music bed detected" and no BPM. A manual check agrees: the music stem (mean −19.4 dB) is a quiet ambient/pad underscore with no clear beat — a spectral-flux autocorrelation gives only weak, spread candidates (strongest 172 BPM, likely double-time of ~86 BPM, strength 0.62). Treat as ambient underscore, no usable BPM; key unknown. Do NOT build to a beat grid — cut to the voice instead.
- Audio bed overall: RMS −18.4 dBFS, peak −0.9 dBFS, continuous (silence ratio 0.3%, no gaps at −40 dB).

### SFX: 18 total (tool count)

- 7 deterministically detected (3 pops + 4 whooshes, low confidence) + 11 anchored to text pops by the tool. What each hit lands on: text/sticker pops — "source of" 4.02 s (whoosh), "is a writing" 6.01 s (whoosh), "h" 8.56 s (pop), "hours" 9.02 s (whoosh), "of writer" 10.63 s (pop), "even the books" 12.91 s (whoosh), "aren't just" 14.05 s (pop), "companion" 16.39 s (pop), "it's kind of emo…" 19.46 s (ding). 16 of 18 land on a text/sticker entrance.
- Rule for the remake: one soft pop/whoosh per phrase entrance, a ding only on the final line.

### Where I disagree with the tool (my judgement, not the tool's verdict)

- Shots 1 (0–0.87 s) and 3 (1.53–4.2 s): the tool keeps them as AI video (51% / 42%). I call them code/template render: flat gradients, clean vector "?" glyphs and a flat lightbulb card, no deformation, no texture boil, no photographic content — the only photographic-looking element in either shot is the book stack, a stable 3D asset composited into a template scene. The fusion follows the tool's pixel statistics here; my label is the visual-reading judgement.
- Shot 8 (15.9–18.5 s): the tool keeps cg_3d 51%. I call it still photo + pan/zoom (still_motion 55%): a real-looking photo card (lake at dusk, palms) whose page turns via warp while the background stays frozen. Whether the photo is stock or AI-generated is undecidable from pixels — to confirm.
- Shot 6 was relabelled by my review (ai_video → code_render, now 74%); shot 4 (code_render 85%) and shot 9 (code_render 94%) I agree with.

### Structure / arc (seconds)

- 0–1.5 s HOOK: question ("you ever thinks / why should be?") — grey then blue gradient.
- 1.5–4.2 s THESIS: "Read book instead of other source of knowledge" — books on pillar, lightbulb card.
- 4.2–9.6 s REASON: "cuz a resonable factor is a writing of a book, it's contains thousand hours of experience" — open book + quill, then the counter beat.
- 9.6–13.9 s REJECTION: "of writer may not possible another source" — red X cross-out.
- 13.9–18.5 s REFRAME: "even the books aren't just paper with written letters, it's companion of your journey of life" — paper card, then the dusk photo (emotional peak).
- 18.5–23.2 s CLOSE: "it's kind of emotions" on black, fade out. ~1.7 s of black tail (video effectively ends ~21.5 s).

### Concrete build rules for the remake (Remotion / HTML, no generative video needed for ~85%)

- Typography: bold sans (Inter/Archivo style) for argument words, script font for feeling words ("knowledge", "journey", "paper"). Body lines 4–5.5% of frame height (~55–70 px at 1280); hero words 8–14% (~110–180 px); the counter digits up to 29% (~370 px). Colours: black text on grey stages, white on blue/black stages, blue (#1F4E9C-ish) for emphasis, yellow for "your", red only for the X. One phrase per stage, centred, hero word on its own line.
- Caption system: there is no separate caption track — the kinetic text IS the caption. Word-by-word type-on, each word appearing exactly when the voice says it, max ~4 words per screen, 1–2 lines. Hero word scales in with a pop.
- Cut pacing: 9 real shots in 23.2 s = 2.6 s average, ~23 cuts/min (tool's 20.7/min counts 6 cuts + 1 dissolve + 1 fade). Cuts land on phrase boundaries, not on a music beat (there is no beat). Transitions: mostly hard cuts; 1 dissolve (into the counter) and 1 fade (into the black close).
- 3D assets to source (not generate): stack of old books, open book + feather quill, 3 wooden hourglasses, lined paper sheet — clean 3D renders or stock 3D models; geometry must stay stable, no AI-video wobble.
- The one real photo: open book by a lake at dusk, palm silhouettes, blue-graded to match; page-turn warp on the still. Source a real stock photo (or AI image, labelled as such) — do not fake it as live footage.
- Colour grade: cool throughout — grey radial gradients, deep blue (#0A1E4A-ish) stages, black stages, white vignette; photo card blue-graded.
- Audio: male VO, slow poetic pace (~110 wpm — the full 55-word script in ~20 s of speech), ambient pad underscore (no beat), 1 pop/whoosh per phrase entrance, ding on the final line. Master ~−18 dBFS RMS.

### Uncertainty (plain)

- AI vs real for the lake photo (shot 8) and for the book/quill/hourglass 3D assets: undecidable from pixels; the assets read as 3D renders (stable geometry) and the photo reads as real, but a clean AI image could mimic either.
- Music BPM/key: no steady beat detected; do not claim one.
- Voice human vs TTS: undecidable from audio alone.
- Editor identity (CapCut vs Alight Motion vs After Effects template): unknown; the look is a generic mobile-editor kinetic-type template.
