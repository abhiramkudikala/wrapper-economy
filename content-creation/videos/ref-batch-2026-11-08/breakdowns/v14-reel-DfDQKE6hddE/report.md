# Video breakdown: reel-DfDQKE6hddE.mp4

**Verdict**: Mixed production: code / template render 100%; overlays: animated sticker / GIF (composited in code / an editor); audio: voice + music 143.6BPM (stock library music) + 16 sound effects; packaging: 46 subtitle lines, stickers / GIFs ×1, 9 sound effects land on text / sticker pops

- 52.4s · 720×1280 · 30.0fps · 9:16; 1 shots, 52.4s average; transitions: —
- Confidence (duration-weighted) 93%; decided by: deterministic forensics + agent image review; spideyyy-agent reviewed 1/1 shots by eye; merged into the verdict
- Remake: code render / screen capture 1 shot → 1 code project (see “Remake plan”)
- ⚠️ 2 open questions, see “Open questions” first: music source to confirm: leaning stock library music (52%). Check the music tag …

<!--mix-->

| Base picture | Duration | Share |
|---|---|---|
| code / template render | 52.4s | 100% |

![storyboard](storyboard.jpg)

## Content and structure

- No whole-video summary (needs the VLM or an agent watching the full video); subtitle text is under “Packaging layer”

## Cast, scenes and props

For the remake, give every character one reference image (`@image`) used across all generation units and copy the look below into the first-frame prompts, so the character stays the same from shot to shot.

| Id | Name | Kind | Look | Role | Voice | Shots |
|---|---|---|---|---|---|---|
| A | Human circle | other | Glowing yellow imperfect hand-drawn circle: wobbly bottom edge, small gap top-left, uneven stroke | The protagonist - the flawed, unrepeatable, human-made thing | Male voice-over narrates about it | — |
| B | Computer circle | other | Perfect teal circle, geometrically exact, drawn by a wireframe compass | The antagonist - perfect, repeatable, replaceable | — | — |

**Scenes**

| Scene | Where | When | Set / light | Shots |
|---|---|---|---|---|
| S1 | Black void, no environment | 0-52.4s, continuous | Neon yellow + teal line art on black, dotted halftone texture, thin waveform line under the circle | — |

**Props / products / logos**

- Wireframe pencil: Thin white line-art pencil that draws the human circle (0-6s, returns 47-52s)
- Wireframe compass: Thin teal line-art compass that draws the perfect computer circle (6-12s)
- Copies cylinder: Dotted teal cylinder stacking the circle, with a counter running up to 1,000,000 (9-12s)
- Waveform line: Yellow heartbeat/waveform line with dashed teal baseline under the circle, visualising the hand shake / wandering mind (13s onward)

## Sound

![audio](audio.png)

- loudness -16.9 dBFS, peak -0.9 dBFS
- Sources: Video type: voice-over / talking head + music → voice: TTS voice-over (leaning, to confirm); music: stock library music (leaning, to confirm); SFX: added in post from an SFX library / editor (leaning, to confirm)

**Voice**

- 71% of the duration; pitch about 128.6Hz (male-leaning); sung
- Source: to confirm (tts 43%, human_recording 43%, ai_video_native 14%)
- Remake: capsule-cinema DoubaoTTSTool / UniversalTTSTool (or a MiniMax cloned voice); use duration-controlled TTS when it must fit the original time window

**Music**

- Tempo: 143.6 BPM (or 71.8/287.1); key F major (confidence 0.758); 75% of the duration (7.0–51.5s); section changes at 7.0s, 33.0s, 47.5s; ending: ends_with_video
- Source: stock library music (existing_library 52%, ai_generated 30%, popular_song 17%)
  - The music is a bed under the picture: in a regular video the bed usually comes from a stock library (prior)
  - Music and video end together: edited to length or custom-made (either source possible, weak evidence)
  - How to confirm: Check the music tag on the original Douyin / Xiaohongshu / TikTok post: a song title → existing track; "original sound - @creator" → uploaded by the creator (for music videos, usually an AI song)
  - How to confirm: Run it through Shazam / ACRCloud or another song-ID service: a hit means an existing song
- Remake: The original track leans stock library music: search a library by BPM / mood / key for a similar track, or generate a royalty-free track in a similar style with AI

**Sound effects** (16)

<details><summary>all 16 sound effects</summary>

| Time | Type | Description | On screen | Basis |
|---|---|---|---|---|
| 2.10s | ding | text label "HUMAN" appears | text label "HUMAN" appears | deterministic_anchored |
| 3.05s | whoosh | text label "HUMAN" appears | text label "HUMAN" appears | deterministic_anchored |
| 4.69s | ding | — | — | signal candidate (low confidence) |
| 5.45s | ding | — | — | signal candidate (low confidence) |
| 5.62s | whoosh | — | — | signal candidate (low confidence) |
| 5.86s | whoosh | — | — | signal candidate (low confidence) |
| 6.44s | whoosh | text label "CONPUTER" appears | text label "CONPUTER" appears | deterministic_anchored |
| 7.92s | whoosh | text label "CONPUTER" appears | text label "CONPUTER" appears | deterministic_anchored |
| 10.62s | whoosh | animated sticker / GIF appears | animated sticker / GIF appears | deterministic_anchored |
| 12.19s | whoosh | animated sticker / GIF disappears | animated sticker / GIF disappears | deterministic_anchored |
| 26.06s | whoosh | — | — | signal candidate (low confidence) |
| 43.97s | ding | text label "TDT" appears | text label "TDT" appears | deterministic_anchored |
| 44.21s | whoosh | text label "TEOT" appears | text label "TEOT" appears | deterministic_anchored |
| 47.58s | ding | text label "COMMENT EVOLVE" appears | subtitle "CommentEvoLVE" appears | deterministic_anchored |
| 50.53s | whoosh | — | — | signal candidate (low confidence) |
| 50.72s | whoosh | — | — | signal candidate (low confidence) |

</details>

- Source: added in post from an SFX library / editor (library_editor 57%, ai_native 29%, live_sync 14%)
- Remake: Place by timestamp: capsule-cinema SoundEffectsTool / an SFX library, or synthesise procedurally like the plush recipe (pitched to the music key)

## Camera, lighting and editing

- Visual style: Minimalist neon-on-black motion graphics; no people on screen; the 'characters' are the two circles (imperfect yellow human circle vs perfect teal machine circle)
- Editing: 0.0 cuts per minute, 52.4s average shot; no live-action shots

- Note: lighting ratio, soft / hard, colour temperature and shot size are measured on the subject's pixels (the face when there is one, otherwise the in-focus region, which is an estimate); platform transcodes crush the shadows, so hardness and fill read conservative; camera angle, light source, catchlight and rim light follow the image readers. Where measurement and readers disagree, both are listed.

## Packaging layer (subtitles / styled text / stickers / sound-effect hits)

- 46 subtitle lines (bottom, up to 2 rows): yellow text, line height 3.2%; entrance: hard in×20, scale pop×6, fade in×1, type-on×1; keywords change colour as they are spoken
- text label ×10: "HUMAN", "NVWNH", "HUMAN", "CONPUTER", "CONPUTER", "COPIES 693,088" …
- Stickers / GIFs: animated sticker / GIF ×1
- SFX hits on: text label in ×6, sticker in ×1, sticker out ×1, subtitle in ×1
- Placed by spoken line ×1 (with new wording they follow the line, not the old second): No sticker/GIF overlays; → 1.2s into "Same circle,"
- Exports: `packaging/subtitles.srt`, `packaging/overlays.ass`, `packaging/timeline.json` (SRT is the subtitle timeline; ASS carries colour, outline, position and entrance animation, swap in the original font; timeline.json is the full timeline)

<details><summary>text timeline (46 rows)</summary>

| Time | Kind | Text | Style | In / out | SFX |
|---|---|---|---|---|---|
| 0.00–2.30s | subtitle | This is what happens ⏎ when you ask a hu | grey text, line height 3.2% (about 41px) | hard out | — |
| 0.00–2.30s | subtitle | when you ask a human | grey text, line height 3.2% (about 41px) | hard out | — |
| 2.50–3.10s | subtitle | to draw a circle. | yellow text, yellow outline, line height 3.3% (about 42px) | fade in | — |
| 3.50–5.00s | subtitle | And this is what happens | yellow text, grey outline, keywords highlighted in black, line height 3.2% (about 41px) | hard out | — |
| 5.00–6.90s | subtitle | when you ask a computer | yellow text, yellow outline, line height 3.0% (about 38px) | hard out | — |
| 5.00–6.90s | subtitle | to do it. | grey text, line height 2.9% (about 36px) | hard out | — |
| 7.00–9.30s | subtitle | Computer is perfect | yellow text, yellow outline, line height 3.3% (about 42px) | hard in / hard out | — |
| 7.00–9.30s | subtitle | every time. | grey text, line height 3.0% (about 38px) | hard in / hard out | — |
| 9.40–12.00s | subtitle | Same circle, | white text, line height 3.0% (about 39px) | hard in / hard out | — |
| 9.40–12.00s | subtitle | a million times over. | yellow text, black outline, line height 3.0% (about 39px) | hard in / hard out | — |
| 12.00–13.30s | subtitle | But look at this one. | yellow text, black outline, line height 3.0% (about 39px) | hard out | — |
| 13.40–15.40s | subtitle | It's crooked because | yellow text, yellow outline, line height 2.9% (about 38px) | hard in | — |
| 13.40–15.40s | subtitle | your hand shook. | white text, line height 3.2% (about 41px) | hard in | — |
| 15.40–16.50s | subtitle | It's lopsided because | yellow text, yellow outline, line height 3.6% (about 46px) | hard out | — |
| 16.50–18.10s | subtitle | you were thinking about | grey text, line height 3.3% (about 42px) | shrink out | — |
| 17.00–18.10s | subtitle | something else. | grey text, line height 3.3% (about 42px) | pop / hard out | — |
| 18.40–19.70s | subtitle | It doesn't close perfectly | yellow text, black outline, line height 3.9% (about 50px) | hard out | — |
| 19.80–21.30s | subtitle | because you rushed | yellow text, yellow outline, line height 3.2% (about 41px) | hard in / hard out | — |
| 19.80–21.30s | subtitle | the ending. | grey text, keywords highlighted in white, line height 3.5% (about 45px) | hard in / hard out | — |
| 21.40–23.30s | subtitle | Nobody else on earth | yellow text, yellow outline, line height 3.5% (about 45px) | hard in / hard out | — |
| 21.40–23.30s | subtitle | would draw this | grey text, line height 2.5% (about 32px) | hard in / hard out | — |
| 23.40–24.90s | subtitle | exact circle again. | yellow text, black outline, line height 3.4% (about 44px) | hard in / hard out | — |
| 25.00–27.00s | subtitle | Not even you, | yellow text, black outline, line height 3.4% (about 44px) | hard in / hard out | — |
| 25.00–27.00s | subtitle | if you tried again. | grey text, line height 3.2% (about 41px) | hard in / hard out | — |
| 27.00–28.10s | subtitle | That's the thing | grey text, line height 3.6% (about 46px) | hard out | — |
| 27.50–28.10s | subtitle | about people. | grey text, line height 3.7% (about 47px) | pop / hard out | — |
| 28.50–30.60s | subtitle | We'renotvaluable | white text, line height 2.9% (about 37px) | shrink out | — |
| 29.50–32.80s | subtitle | because we're perfect. | grey text, line height 2.7% (about 35px) | hard in | — |
| 30.90–32.80s | subtitle | We're valuable | yellow text, yellow outline, line height 3.0% (about 38px) | hard in | — |
| 33.00–33.60s | subtitle | Every flaw is proof | yellow text, yellow outline, keywords highlighted in grey, line height 3.4% (about 44px) | pop | — |
| 34.00–36.00s | subtitle · follows an object | someonewas | white text, line height 2.0% (about 26px) | — | — |
| 34.50–35.60s | subtitle | actually there. | grey text, line height 3.3% (about 42px) | pop / hard out | — |
| 36.00–38.10s | subtitle | A machine can copy | white text, line height 3.7% (about 47px) | — | — |
| 36.00–39.60s | subtitle | what you make. | yellow text, yellow outline, keywords highlighted in black, line height 3.3% (about 42px) | — | — |
| 38.50–39.60s | subtitle | It can't copy | yellow text, grey outline, line height 3.9% (about 50px) | pop / hard out | — |
| 40.00–42.00s | subtitle | So stop trying | white text, line height 3.7% (about 47px) | hard out | — |
| 40.00–42.00s | subtitle | to be perfect. | grey text, line height 3.2% (about 41px) | hard out | — |
| 42.00–43.70s | subtitle | Perfect is | white text, line height 3.0% (about 39px) | hard out | — |
| 42.00–43.70s | subtitle | replaceable. | yellow text, yellow outline, line height 3.3% (about 42px) | hard out | — |
| 44.00–45.60s | subtitle · follows an object | And if you want | white text, line height 3.0% (about 39px) | type-on / hard out (bounces / changes colour midway) | — |
| 45.00–45.60s | subtitle | to keep growing | grey text, line height 3.5% (about 44px) | pop / hard out | — |
| 46.00–47.40s | subtitle | without chasing perfect, | white text, line height 3.4% (about 43px) | hard in / hard out | — |
| 47.50–48.80s | subtitle | CommentEvoLVE | yellow text, yellow outline, keywords highlighted in black, line height 3.0% (about 38px) | hard in / hard out | ding |
| 48.90–50.20s | subtitle | and I'll send you | white text, line height 3.2% (about 41px) | hard in / hard out | — |
| 48.90–50.20s | subtitle | the affirmations | yellow text, yellow outline, line height 2.8% (about 36px) | hard in / hard out | — |
| 50.30–51.70s | subtitle | that help you do it. | white text, line height 3.2% (about 41px) | hard in / hard out | — |

</details>

**Stickers / GIFs / picture-in-picture**

| Time | Kind | Position | Motion | Confidence | Crop |
|---|---|---|---|---|---|
| 10.60–12.10s | animated sticker / GIF | x25% y23% w50% h26% | animated | confirmed（appears and disappears mid-shot） | ![sticker_01](packaging/sticker_01.jpg) |

| Time | Layer | Spoken line |
|---|---|---|
| 10.60s | No sticker/GIF overlays; | 1.2s into "Same circle," |

Remake: burn subtitles and styled text in with `packaging/overlays.ass` (ffmpeg -vf ass=overlays.ass), or rebuild them from timeline.json in CapCut / Remotion; stickers and GIFs need matching assets (meme / GIF libraries), crops are under packaging/.

## Remake plan

**code render / screen capture 1 shot → 1 code project**

### Code composition

One Remotion / HTML project rebuilt from the text tracks and layout (text and UI are 100% controllable; changing copy is a data change). An LLM can write this project directly.

- Part 1: shots #1 (0.0–52.4s)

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
| #1 | 0.0–52.4s | particles / point cloud | One unbroken 52.4s code-rendered motion-graphics scene on black: a glowing yellow imperfect circle is drawn by a wireframe pencil, labelled HUMAN; a wireframe compass then draws a perfect teal circle labelled COMPUTER and stacks it into a dotted cylinder counting up to COPIES 1,000,000; the human circle returns with a waveform line underneath while the voice explains each flaw (shook hand, wandering mind, rushed ending); a radiating diagram (centre dot + 3 spokes) marks 'someone was actually there'; side-by-side human (yellow) vs machine (teal) circles for 'it can't copy why you made it'; final pencil draws fresh circles over the pill CTA 'COMMENT EVOLVE' then 'GROW WITHOUT PERFECT'. Bottom captions throughout, white with the key word in glowing yellow. | static | ground #0d0f13 · #1c1a17 #2f2a1e #453e26 #5b5437 | — |

Per-shot motion timeline (measured: positions in % of frame width / height, colours sampled once the element settles; read together with the key-frame strip)

<details><summary>Motion #1 0.0–52.4s · 13 events</summary>

![#1 0.0–52.4s](shots/shot_001_strip.jpg)

- Ground #0d0f13; other main colours #1c1a17 #2f2a1e #453e26 #5b5437
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#1 0.0–52.4s](shots/shot_001_elements.jpg)

- Continuous layer: 2% of the frame moves through the whole shot (x 24%–76%, y 28%–78%), e.g. drifting gradients, particle flow, breathing glow
1. 5.07–31.40s · bottom (x 20%–82%, y 71%–79%) · appears, slides leftward, ease-in-out · #4a4625 · text “This is what happens / when you ask a human / to draw a circle.” · [crop](shots/shot_001_el_01.jpg)
2. 6.33–51.67s · middle (x 22%–67%, y 19%–63%) · disappears, scales up, ease-in · #343223 · text “HUMAN / HUNAN / CONPUTER” · [crop](shots/shot_001_el_02.jpg)
3. 9.27–50.80s · middle (x 22%–78%, y 49%–73%) · disappears, moves upward, ease-in-out · #363223 · text “This is what happens / HUMAN / HUNAN” · [crop](shots/shot_001_el_03.jpg)
4. 10.47–50.80s · middle (x 24%–73%, y 21%–66%) · disappears, moves upward, ease-in-out · #2e4540 · text “HUMAN / HUNAN / CONPUTER” · [crop](shots/shot_001_el_04.jpg)
5. 11.87–51.67s · middle (x 18%–80%, y 5%–71%) · disappears, moves rightward, ease-in-out · #355952 · text “HUMAN / HUNAN / CONPUTER” · [crop](shots/shot_001_el_05.jpg)
6. 13.73–50.60s · middle (x 13%–87%, y 51%–64%) · appears, unfolds rightward (draw-on / grow / wipe), ease-in-out · #3f3e26 · text “HUMAN / HUNAN / CONPUTER” · [crop](shots/shot_001_el_06.jpg)
7. 19.07–50.60s · middle (x 13%–98%, y 25%–78%) · changes, unfolds rightward (draw-on / grow / wipe), ease-in-out · #161314 · text “This is what happens / when you ask a human / HUMAN” · [crop](shots/shot_001_el_07.jpg)
8. 24.33–52.33s · top right (x 73%–100%, y 5%–39%) · changes, unfolds downward (draw-on / grow / wipe), ease-in · #3e3c3f · [crop](shots/shot_001_el_08.jpg)
9. 27.33–43.67s · middle (x 13%–84%, y 57%–71%) · changes, moves rightward, ease-in-out · #101012 · text “HUMAN / HUNAN / CONPUTER” · [crop](shots/shot_001_el_09.jpg)
10. 36.07–50.80s · middle (x 9%–87%, y 16%–71%) · disappears, moves upward, ease-in-out · #2e271d · text “HUMAN / HUNAN / CONPUTER” · [crop](shots/shot_001_el_10.jpg)
11. 40.20–50.60s · middle left (x 7%–22%, y 28%–51%) · disappears, moves downward, ease-in-out · #282217 · [crop](shots/shot_001_el_11.jpg)
12. 46.00–51.93s · top right (x 80%–100%, y 9%–39%) · appears, unfolds downward (draw-on / grow / wipe), ease-out · #353335 · [crop](shots/shot_001_el_12.jpg)
13. 47.40–51.87s · middle (x 0%–100%, y 36%–90%) · disappears, scales up, ease-out · #332b1e · text “This is what happens / when you ask a human / HUMAN” · [crop](shots/shot_001_el_13.jpg)

</details>

## Shot list

| # | Time | Length | Base picture | Material | Overlays | Camera | Picture | Remake |
|---|---|---|---|---|---|---|---|---|
| 1 | 00:00.000 | 52.40s | code / template render 93% | rendered by the creator | animated sticker / GIF | static | One unbroken 52.4s code-rendered motion-… | code render · Part 1 |

## Open questions

- music source to confirm: leaning stock library music (52%). Check the music tag on the original Douyin / Xiaohongshu / TikTok post: a song title → existing track; "original sound - @creator" → uploaded by the creator (for music videos, usually an AI song)
- voice source to confirm: leaning to confirm (43%)

## Appendix

### Shot by shot

Evidence, probabilities, text tracks and prompts per shot. Folded by default.

<details><summary>#1 00:00.000–00:52.400 · code / template render + code / editor overlays (animated sticker / GIF)</summary>

![shot_001](shots/shot_001.jpg)

- Probabilities: code / template render 85%, 3D render 6%, 2D animation 2%（fused_agent）
- Material: rendered by the creator
- On a dark ground the lit part is almost all fine dots / thin lines (only 4% of lit pixels shade gently, 19 bright peaks per 100 lit pixels): particle / point-cloud / wireframe graphics, not a shaded photo, 3D surface or AI picture
- Rendered texture: 1% flat colour blocks, 95% of pixels use only 6 colours, 12% axis-aligned edges
- [spideyyy-agent review] Single continuous 52.4s scene, zero cuts: one glowing yellow hand-drawn-style circle on a flat near-black background (#0F0F0F), drawn in real time by a thin white wireframe pencil (0-6s) and later a wireframe compass (6-12s).
- [spideyyy-agent review] All geometry is vector-clean: perfect stroke, uniform glow, dotted halftone texture on the circle and on the teal cylinder (9-12s, 'COPIES 1,000,000' counter). No camera noise, no lens artifacts, no motion blur, no shadows, no texture variation that live footage would have.
- [spideyyy-agent review] The 'flaws' of the human circle (wobble at bottom, gap at top-left, uneven stroke) are deliberate, repeatable vector wobble - the same wobble shape recurs identically in later shots (15s, 27s, 30s, 36s, 42s), which a real hand drawing would never reproduce exactly.
- [spideyyy-agent review] A thin yellow waveform/heartbeat line appears under the circle from ~13s (annotating 'hand shook' / 'thinking about something else'); it is a clean vector line with a dashed teal baseline - pure motion-graphics, not footage.
- [spideyyy-agent review] Colour palette is exactly two hues on black: glowing yellow (#E8CF20-ish) for the human circle + highlights, teal/cyan for the computer/copies elements. 94% of pixels are dark (tool: dark_ratio 0.9395). No photographic content anywhere.
- [spideyyy-agent review] Text is part of the render: small caps labels HUMAN (yellow, under circle), COMPUTER (teal), COPIES 1,000,000 (teal, counter animates), pill CTAs 'COMMENT EVOLVE' and 'GROW WITHOUT PERFECT' at the end. OCR misreads: 'NVWNH' is HUMAN seen mid-flip, 'COPIES 693,088' is a mid-count frame of the 1,000,000 counter, 'TDT'/'TEOT' are garbled CTA frames.
- Picture: One unbroken 52.4s code-rendered motion-graphics scene on black: a glowing yellow imperfect circle is drawn by a wireframe pencil, labelled HUMAN; a wireframe compass then draws a perfect teal circle labelled COMPUTER and stacks it into a dotted cylinder counting up to COPIES 1,000,000; the human circle returns with a waveform line underneath while the voice explains each flaw (shook hand, wandering mind, rushed ending); a radiating diagram (centre dot + 3 spokes) marks 'someone was actually there'; side-by-side human (yellow) vs machine (teal) circles for 'it can't copy why you made it'; final pencil draws fresh circles over the pill CTA 'COMMENT EVOLVE' then 'GROW WITHOUT PERFECT'. Bottom captions throughout, white with the key word in glowing yellow.
- Text track (text in the picture/bottom): This is what happens / when you ask a human / to draw a circle. / And this is what happens
- Text track (text in the picture/bottom): COMMENT EVOLVE / GROWWITHOUTPERFECT / GROW WITHOUTPERFECT
- Text track (text in the picture/middle): HUMAN / NVWNH / HUNAN / CONPUTER
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

### Metadata clues

- Encoder: `AVC Coding`

### Notes

- Deterministic forensics is reliable on motion, whole-frame pan/zoom, rendered texture and 24→30 fps conversion; telling live action from AI from 3D relies on the VLM and human review.
- Platform transcoding usually strips metadata; missing metadata proves nothing.
- The full data is in `breakdown.json`; agents read the compact view with `rea-video summary`.

---

## Agent supplement (spideyyy-agent, visual review + Whisper transcription)

### SINGLE BIGGEST STRENGTH: storytelling

The idea does all the work. One visual metaphor — a circle — carries the entire 52s: the
imperfect hand-drawn circle vs the perfect machine circle, and the reversal that the flaw
*is* the value. Evidence:

- **0–3s hook:** the pencil is already drawing as the voice asks "what happens when you ask
  a human to draw a circle" — question + motion in the first second, no intro card.
- **6–12s contrast:** the compass draws the perfect teal circle and stacks it into a dotted
  cylinder while the counter runs to **COPIES 1,000,000** — perfection is shown as
  mass-production, not as quality.
- **13–24s the flaw list:** each flaw gets its own visual annotation — the waveform line
  under the circle spikes exactly on "your hand shook" (~14.7s), the circle visibly fails to
  close on "you rushed the ending" (~19–21s).
- **28–36s the reversal:** "We're not valuable because we're perfect. We're valuable
  because we're not." — then "Every flaw is proof someone was actually there" lands with the
  radiating diagram (centre dot + 3 spokes, ~34–36s).
- **42–45s the payoff:** "Perfect is replaceable. You're not." — and the label under the
  human circle reads **1 OF 1** (~45s) against the computer's 1,000,000. That single
  "1 OF 1" is the whole video in three characters.
- **47–52s CTA:** "Comment EVOLVE and I'll send you the affirmations" — the pencil returns
  and draws fresh circles over the pill buttons, closing the loop on the opening image.

Why it held attention (234,679 likes, the most-liked of the four new reels): the viewer
is promised a simple demo and instead gets a personal accusation/comfort ("you're not
replaceable") — the thesis flips twice (perfect = good → perfect = replaceable; flaw = bad
→ flaw = proof of presence), and every flip is *shown* by the same circle, not told.
One prop, one idea, zero cuts, zero faces.

### Full voice script (Whisper-tiny, word timestamps in `whisper-transcript.txt`)

> "This is what happens when you ask a human to draw a circle. And this is what happens
> when you ask a computer to do it. Computer is perfect every time. Same circle, a million
> times over. But look at this one. It's crooked because your hand shook. It's lopsided
> because you were thinking about something else. It doesn't close perfectly because you
> rushed the ending. Nobody else on earth would draw this exact circle again. Not even you,
> if you tried again. That's the thing about people. We're not valuable because we're
> perfect. We're valuable because we're not. Every flaw is proof someone was actually there.
> A machine can copy what you make. It can't copy why you made it. So stop trying to be
> perfect. Perfect is replaceable. You're not. And if you want to keep growing without
> chasing perfect, comment EVOLVE, and I'll send you the affirmations that help you do it."

~110 words in ~51s of voice ≈ **130 wpm**, calm male narration, even pace, no pauses
longer than ~0.7s. Captions match the voice word-for-word (one caption line per phrase,
~1.1s per line). Whisper-tiny misheard one word ("Every floor" for "Every flaw" at
32.8s); the SRT + frame confirm "flaw".

### Structure / arc (seconds)

| Beat | Time | What happens |
|---|---|---|
| Hook — human draws | 0–6s | Wireframe pencil draws the wobbly yellow circle; label HUMAN |
| Contrast — computer draws | 6–12s | Wireframe compass draws the perfect teal circle; label COMPUTER; cylinder + counter to 1,000,000 |
| Flaw autopsy | 13–24s | Waveform line appears; three flaws named, each annotated on the circle (shake / wandering mind / rushed ending) |
| Unrepeatability | 24–28s | Pencil redraws; "Nobody else on earth… Not even you, if you tried again" |
| Reversal | 28–36s | "We're valuable because we're not" → "Every flaw is proof someone was actually there" + radiating diagram |
| Copy vs why | 36–40s | Side-by-side yellow human circle vs teal machine circle: "It can't copy why you made it" |
| Payoff | 40–45s | "So stop trying to be perfect. Perfect is replaceable. You're not." + "1 OF 1" label |
| CTA | 45–52.4s | "Comment EVOLVE…" pill, then "GROW WITHOUT PERFECT" pill; pencil draws fresh circles |

### Corrections to the tool's OCR (verified by eye on frames)

- `COPIES 693,088` is a mid-count frame — the counter rests at **COPIES 1,000,000**.
- `NVWNH` is the HUMAN label caught mid-flip, not a real word.
- `TDT` / `TEOT` are garbled CTA frames, not real text.
- The tool's SRT **misses one spoken line**: "You're not." (~43.8–44.5s, caption on screen
  at ~45s, frame f_045.jpg) and its on-screen label **"1 OF 1"** under the human circle.
- The tool calls the voice "sung" — wrong; it is plain spoken narration. The "sung" flag
  comes from the music bed leaking into the voice detector.
- The tool flags one "animated sticker / GIF" (10.6–12.1s) — that is the copies cylinder,
  part of the render, not a pasted sticker. There are no overlays; all text is in-scene.

### Build rules (to remake this style)

- **Format:** 720×1280, 9:16, 30 fps, 52.4s, one continuous shot — **0 cuts/min**.
  Pacing comes from the draw-on animation + a caption change every ~1.1s, not from edits.
- **Palette (only 3 colours on black):** background near-black `#0F0F0F` (94% of pixels
  dark); human = glowing yellow `#E8CF20`; computer = teal/cyan. No other hues.
- **The circle:** diameter ≈ 55% of frame width (~400 px at 720w), centred at ~(50%, 42%)
  of the frame. Human version: deliberate vector wobble (uneven bottom edge, small gap
  top-left) — the *same* wobble shape recurs identically every time it reappears.
  Computer version: geometrically perfect. Both strokes have a soft glow/bloom and a
  dotted halftone texture.
- **Typography — captions:** sans-serif, medium weight, centred, bottom third
  (y ≈ 72–79% of frame height). Line height **3.0–3.9% of frame height (38–50 px at
  1280)**; up to 2 lines, max ~28 characters per line. Colour: white for the spoken line,
  the **key word in glowing yellow** (e.g. "a *million* times over", "you *rushed* the
  ending", "*perfect*"). No pill background, no outline on the white lines; yellow
  keyword lines carry a thin dark outline. Entrance: hard cut-in per phrase (20×),
  occasional scale pop (6×); words highlight as spoken (karaoke-style colour change).
- **Typography — in-scene labels:** small caps, letterspaced, **2.3–2.6% of frame height
  (30–33 px)**: HUMAN (yellow, under the circle), COMPUTER (teal), COPIES 1,000,000
  (teal, counter animates up), 1 OF 1 (yellow, payoff). Pill CTAs at the end:
  "✦ COMMENT **EVOLVE**" and "✓ GROW WITHOUT PERFECT", yellow outline pill, centred
  at y ≈ 85%.
- **Motion:** static camera throughout (pan 0.19 px/s, zoom ~0). Only the drawing moves:
  stroke draw-on at narration speed, label hard pop-ins, counter roll-up, waveform line
  that spikes on the spoken flaw. No transitions — there is nothing to transition between.
- **Audio:** voice 71% of duration, male narration ~128 Hz median, ~130 wpm. Music bed
  **143.6 BPM, F major**, present 7.0–51.5s (75%), section changes at 7.0s, 33.0s, 47.5s;
  stock-library lean (52% vs AI 30%) — **to confirm** via the original post's music tag /
  Shazam. **SFX: 16** — 2 dings + 5 whooshes detected in the signal, 8 more anchored to
  text pops: ding on HUMAN label in (2.1s), whoosh on COMPUTER label in (6.4s, 7.9s),
  whoosh on cylinder in/out (10.6s, 12.2s), ding on COMMENT EVOLVE pill (47.6s).
  Loudness −16.9 dBFS RMS, peak −0.9 dBFS.
- **Voice source: to confirm.** Tool is tied (TTS 43% / human 43%). The delivery is
  very even and breathless, which leans TTS, but that is not evidence — do not label it
  either way without a closer listen. Whisper-small transcription was attempted 3× and
  OOM-killed each time (exit 137) by parallel sibling jobs on this 7.7 GB machine;
  Whisper-**tiny** succeeded instead (transcript + word timings in
  `whisper-transcript.txt`).
- **Stems:** not separated — `stems/` holds only `original.wav`. `rea-video stems` was
  skipped deliberately: the machine was still running 5 sibling decomposes and the
  ONNX separation step is the known OOM risk. Re-run `rea-video stems <OUT>` when the
  machine is quiet if separated vocals/music are needed.
- **Niche:** poetic / big-idea (per `references/STYLE-SKILLS.md`: v6 flagship; v14, v9).
  This is the niche's template: one object, one idea, thesis flips twice, payoff label.
