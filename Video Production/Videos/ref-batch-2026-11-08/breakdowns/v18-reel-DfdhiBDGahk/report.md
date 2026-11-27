# Video breakdown: reel-DfdhiBDGahk.mp4

**Verdict**: Mixed production: code / template render 100%; overlays: static sticker (composited in code / an editor); real material used: UI screenshot (2.7s), photo (2.7s); audio: voice + 20 sound effects; packaging: 11 subtitle lines, stickers / GIFs ×2, 13 sound effects land on text / sticker pops

- 26.0s · 720×1280 · 30.0fps · 9:16; 5 shots, 5.2s average; transitions: cut×2, fade×1, jump cut×1
- Confidence (duration-weighted) 87%; decided by: deterministic forensics + agent image review; spideyyy-agent reviewed 5/5 shots by eye; merged into the verdict
- Remake: code render / screen capture 5 shots → 1 code project (see “Remake plan”)

<!--mix-->

| Base picture | Duration | Share |
|---|---|---|
| code / template render | 26.0s | 100% |

![storyboard](storyboard.jpg)

## Content and structure

- No whole-video summary (needs the VLM or an agent watching the full video); subtitle text is under “Packaging layer”

## Cast, scenes and props

For the remake, give every character one reference image (`@image`) used across all generation units and copy the look below into the first-frame prompts, so the character stays the same from shot to shot.

| Id | Name | Kind | Look | Role | Voice | Shots |
|---|---|---|---|---|---|---|
| A | Megaphone | product | White 3D megaphone with black rim and grey tail, soft drop shadow, shown at a slight angle | Hook visual — the 'marketing' symbol that opens the reel and gets circled by a d | — | #1 |

**Scenes**

| Scene | Where | When | Set / light | Shots |
|---|---|---|---|---|
| S1 | White void / title-card world | Entire reel | Pure white background, faint light-grey grid on diagram cards, black type, yellow dot highlights | #1, #2, #3, #4, #5 |

**Props / products / logos**

- 3D white megaphone illustration (shots #1): Hook prop, shots 0-5s; stock 3D render look — AI-image vs stock 3D undecidable from pixels, to confirm
- F-pattern numbered-dot diagram (dots 1-5, arrows, yellow pul (shots #2, #5): The reel's core visual device; reused as Z-pattern over a wireframe in shot 5
- Z-pattern diagram (shots #1, #5): Small F/Z pair in shot 1, full Z over wireframe in shot 5
- VISTA HAVEN website screenshot (shots #4): Real-estate landing page with dusk glass-house photo; the 'scannable layout' proof
- Wireframe cube logo mark (@kubecodes) (shots #5): End card, 24.5-26.0s; tool OCR misread it as 'B'

## Sound

![audio](audio.png)

- loudness -16.4 dBFS, peak -0.8 dBFS; sound runs across cuts, laid in post as one bed (background changes 6.7dB at cuts vs 6.7dB within shots)
- Sources: Video type: voice-over / talking head + music → voice: TTS voice-over; SFX: added in post from an SFX library / editor (leaning, to confirm)

**Voice**

- 63% of the duration; pitch about 128.2Hz (male-leaning)
- Source: TTS voice-over (tts 64%, human_recording 27%, ai_video_native 9%)
  - Voice and background sound run across cuts: the voice-over was laid on separately in post (TTS or a human voice-over)
- Remake: capsule-cinema DoubaoTTSTool / UniversalTTSTool (or a MiniMax cloned voice); use duration-controlled TTS when it must fit the original time window

**Music**

- No sustained music bed detected

**Sound effects** (20)

<details><summary>all 20 sound effects</summary>

| Time | Type | Description | On screen | Basis |
|---|---|---|---|---|
| 1.78s | pop | — | — | signal candidate (low confidence) |
| 2.96s | ding | text label "is that people" appears | text label "is that people" appears | deterministic_anchored |
| 3.58s | pop | text label "don't" appears | text label "don't" appears | deterministic_anchored |
| 5.65s | pop | — | title "Mostpeople" appears | signal candidate (low confidence) |
| 5.93s | ding | text label "in" appears | subtitle "read in the" appears | deterministic_anchored |
| 8.57s | pop | styled text "our" appears | styled text "our" appears | deterministic_anchored |
| 10.03s | ding | — | — | signal candidate (low confidence) |
| 10.17s | whoosh | — | — | signal candidate (low confidence) |
| 10.55s | whoosh | — | — | signal candidate (low confidence) |
| 11.08s | whoosh | — | — | signal candidate (low confidence) |
| 11.68s | ding | — | — | signal candidate (low confidence) |
| 11.84s | ding | — | subtitle "T1o" appears | signal candidate (low confidence) |
| 12.62s | whoosh | — | — | signal candidate (low confidence) |
| 13.43s | pop | text label "yuor" appears | subtitle "Thewrodsin yuort" appears | deterministic_anchored |
| 13.89s | whoosh | text label "dno'thvaeto" appears | text label "dno'thvaeto" appears | deterministic_anchored |
| 18.51s | pop | text label "ad" appears | subtitle "whilebuilding aw" appears | deterministic_anchored |
| 21.37s | ding | — | subtitle "not just readabl" appears | signal candidate (low confidence) |
| 21.47s | pop | — | subtitle "not just readabl" appears | signal candidate (low confidence) |
| 21.84s | whoosh | — | text label "make it scannabl" appears | signal candidate (low confidence) |
| 22.81s | pop | text label "B" appears | text label "B" appears | deterministic_anchored |

</details>

- Source: added in post from an SFX library / editor (library_editor 57%, ai_native 29%, live_sync 14%)
- Remake: Place by timestamp: capsule-cinema SoundEffectsTool / an SFX library, or synthesise procedurally like the plush recipe (pitched to the music key)

## Camera, lighting and editing

- Visual style: Minimal black-on-white kinetic-type explainer: serif-italic headlines + bold grotesque sans, numbered-dot diagrams, one 3D prop (megaphone), one real website screenshot as proof.
- Editing: 9.2 cuts per minute, 5.2s average shot; no live-action shots

- Note: lighting ratio, soft / hard, colour temperature and shot size are measured on the subject's pixels (the face when there is one, otherwise the in-focus region, which is an estimate); platform transcodes crush the shadows, so hardness and fill read conservative; camera angle, light source, catchlight and rim light follow the image readers. Where measurement and readers disagree, both are listed.

## Packaging layer (subtitles / styled text / stickers / sound-effect hits)

- 11 subtitle lines (middle/top, up to 6 rows): black text, line height 4.8%; entrance: type-on×4, hard in×4, fade in×2
- styled text ×3 (large size, tilted, multi-colour / gradient, blue fill): "our", "$10M+", "70+"
- title ×4: "Marketingsecre", "they scan", "Mostpeople", "make it scanna"
- text label ×23 (1 of them follow an object): "ignore", "is that people", "don't", "C", "in", "F and z" …
- Stickers / GIFs: 3D wireframe cube logo mark (@kubecodes end card) — tool OCR read it as the letter 'B' (text_041/text_042); it is a logo, not text ×1, text_007 OCR '目' at 25% line height is a misread of a large graphic element during the 'they scan' pop, not real on-screen text ×1
- SFX hits on: subtitle in ×6, text label in ×5, title in ×1, styled text in ×1
- Exports: `packaging/subtitles.srt`, `packaging/overlays.ass`, `packaging/timeline.json` (SRT is the subtitle timeline; ASS carries colour, outline, position and entrance animation, swap in the original font; timeline.json is the full timeline)

| Time | Kind | Text | Style | In / out | SFX |
|---|---|---|---|---|---|
| 0.80–2.60s | subtitle | you must never | black text, line height 3.4% (about 44px) | type-on / hard out | — |
| 2.00–2.10s | subtitle | you must never ignore | black text, line height 3.5% (about 45px) | hard in / hard out | — |
| 6.00–8.40s | subtitle · follows an object | read in the | black text, line height 6.1% (about 78px) | type-on / hard out (bounces / changes colour midway) | ding |
| 9.00–13.20s | subtitle | Your eyes go from | black text, line height 5.1% (about 65px) | hard in / hard out | — |
| 12.00–13.20s | subtitle | T1o | green text, black outline, keywords highlighted in grey, line height 4.8% (about 61px) | hard out | ding |
| 13.50–16.10s | subtitle | Thewrodsin ⏎ yuortxet ⏎ dno'thvae to | black text, line height 4.9% (about 62px) | type-on | pop |
| 14.00–14.10s | subtitle | be | grey text, line height 5.3% (about 68px) | hard in / hard out | — |
| 14.90–17.50s | subtitle | Thewrodsin ⏎ yuortxet ⏎ dno't hvae to ⏎  | black text, line height 4.8% (about 61px) | fade in / hard out | — |
| 17.80–20.10s | subtitle | therefore | black text, line height 3.7% (about 47px) | hard in / hard out | — |
| 18.50–20.20s | subtitle · follows an object | whilebuilding awebsite ⏎ or an ad | white text, line height 4.7% (about 60px) | type-on / hard out | pop |
| 21.50–22.10s | subtitle | not just readable | black text, line height 4.5% (about 58px) | fade in / hard out | ding, pop |

**Stickers / GIFs / picture-in-picture**

| Time | Kind | Position | Motion | Confidence | Crop |
|---|---|---|---|---|---|
| 24.50–26.00s | 3D wireframe cube logo mark (@kubecodes end card) — tool OCR read it as the letter 'B' (text_041/text_042); it is a logo, not text | Centre frame | static | confirmed | — |
| 4.00–5.10s | text_007 OCR '目' at 25% line height is a misread of a large graphic element during the 'they scan' pop, not real on-screen text | Centre frame | static | confirmed | — |

Remake: burn subtitles and styled text in with `packaging/overlays.ass` (ffmpeg -vf ass=overlays.ass), or rebuild them from timeline.json in CapCut / Remotion; stickers and GIFs need matching assets (meme / GIF libraries), crops are under packaging/.

## Remake plan

**code render / screen capture 5 shots → 1 code project**

### Code composition

One Remotion / HTML project rebuilt from the text tracks and layout (text and UI are 100% controllable; changing copy is a data change). An LLM can write this project directly.

- Part 1: shots #1, #2, #3, #4, #5 (0.0–26.0s)

Remake assets (all in the report folder; hand them over together with the data below to whoever writes the code, or to an LLM):
- `shots/shot_XXX_first.jpg` / `_last.jpg`: first / last frame of each shot at full size, for layout, type size and margins
- `shots/shot_XXX_strip.jpg`: key frames about every 0.5 s, to follow the animation
- `shots/shot_XXX_elements.jpg` and `_el_NN.jpg` / `_st_NN.jpg` / `_ly_NN.jpg`: full-size crop of every element once settled, numbered as in the motion timeline; redraw shapes from them, cut out icons, logos and illustrations that cannot be redrawn
- `packaging/overlays.ass`, `packaging/timeline.json`: timing, position and colour of the text

How to build the pictures (by the measured picture type):
- UI / document: HTML / CSS cards and layout matched to the frame (radius, shadow, type sizes), elements enter with spring(); a real UI can be screen-recorded
- vector shapes: SVG shapes + interpolate() / spring() keyframes, positions and timing measured from the frame
- kinetic type: Word-by-word spring() entrances (offset + scale + opacity), highlight boxes on key words; match font, size and leading from the frame
- data chart: SVG / D3 scales for axes and marks, numbers counted up with interpolate(), bars / lines grown with spring()
- line art / dots: SVG paths drawn on with stroke-dashoffset, or Canvas flow lines from a noise field / dots placed on a target shape; match stroke width, colour and density from the frame

| Shot | Time | Build | Picture | Camera | Colours | On-screen text |
|---|---|---|---|---|---|---|
| #1 | 0.0–8.5s | UI / document | Hook card on pure white. 0.0s: 3D white megaphone (black rim, grey tail) centre-frame on white. 0.5-2.6s: 'Marketing secret' types on in black serif italic (line height ~5.1%); 'you must never ignore' in bold black sans below it. Megaphone tilts/scales inside a dashed circle that draws on. ~3-4.3s: flat black people icons (group of 3, then a crowd grid) while VO says people don't read. 4.5-5.4s: giant 'they scan' (~196px, 15.3% of frame height). 5.5-8.5s: 'Most people read in the' in large serif italic + bold, with small F-pattern (numbered dots 1-4, arrows) and Z-pattern diagrams and 'F and Z shaped pattern' caption. Large black petal shapes sweep across as wipe transitions between beats. | pull out 1%/s | ground #fcfdff · #c3c4c6 #e3e4e6 #a0a1a3 #828284 | don'tread / C / Marketi / Marketingsecret / Most / Mostpeople |
| #2 | 8.5–14.0s | vector shapes | F-pattern diagram demo on white with a faint grid. A black F-shaped path with numbered dots 1-5 and arrows; a yellow ring highlight travels dot to dot (1 at ~9s, 2, 3, 4, 5) exactly as the VO counts. Serif-italic headline 'Your eyes go from' top-centre. First frame is motion-blurred from a zoom-in transition. At ~13.5s the scrambled-words card starts to enter. | static | ground #fcfdff ·  | The wrods in / yuor / Your eyes go  from / Your eyes go from |
| #3 | 14.0–17.5s | kinetic type | Scrambled-words proof card. Bold black sans, left-aligned: 'The wrods in yuor txet dno't hvae to be sepelld corecrtly to be unedsrtood.' Words reveal one by one, each flashing grey then settling black, in sync with the VO. The card itself never moves; only the word reveals animate. This is the reel's central demonstration: the viewer reads the misspelled sentence fluently, proving the claim. | static | ground #fcfdff · #0d0a0d #666768 #dbdcde #414243 | unedsrtood |
| #4 | 17.5–20.3s | data chart | Application beat. Serif-italic 'therefore' then 'while building a website or an ad' over a faint grid. A landscape website-screenshot card slides in centre-frame: VISTA HAVEN real-estate page, dusk photo of a glass house, headline 'FIND YOUR PERFECT HOME TODAY', blue stats ($10M+, 70+, 48). The card demonstrates a scannable layout (big headline, bold stats) as the VO says 'make it scannable'. Motion blur at entry and exit = slide/zoom transitions. | static | ground #fcfdff · #7c9eb6 #384e73 #4d7ca2 #2a2f45 | therefore / whilebuilding awebsite |
| #5 | 20.3–26.0s | line art / dots | Payoff + CTA card. Grey webpage wireframe mockup (header bar, text lines, image block) with the black Z-pattern path (dots 1-5, arrows) drawn across it, showing the eye path over a real layout. Headline 'make it scannable' (bold sans) / 'not just readable' (serif italic). VO: 'Follow us for more marketing tricks.' Final ~1.5s: the wireframe clears and a small 3D wireframe cube logo mark holds centre-frame to the end. | static | ground #fefcff ·  | make it / make it scannable |

Per-shot motion timeline (measured: positions in % of frame width / height, colours sampled once the element settles; read together with the key-frame strip)

<details><summary>Motion #1 0.0–8.5s · 9 events</summary>

![#1 0.0–8.5s](shots/shot_001_strip.jpg)

- Ground #fcfdff; other main colours #c3c4c6 #e3e4e6 #a0a1a3 #828284
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#1 0.0–8.5s](shots/shot_001_elements.jpg)

- [crop L1](shots/shot_001_ly_01.jpg) [crop L2](shots/shot_001_ly_02.jpg) · Continuous layer: 6% of the frame moves through the whole shot (x 29%–73%, y 16%–62%), e.g. drifting gradients, particle flow, breathing glow
1. 1.13–5.53s · middle left (x 20%–36%, y 35%–65%) · disappears, moves upward, ease-out · #e2e0e3 · [crop](shots/shot_001_el_01.jpg)
2. 2.53–5.53s · middle left (x 0%–36%, y 21%–67%) · disappears, moves leftward, ease-out · #c1bfc2 · text “you / umust never ignore / read” · [crop](shots/shot_001_el_02.jpg)
3. 5.33–5.67s · middle (x 29%–78%, y 38%–61%) · changes, ease-in · #8c8a8e · [crop](shots/shot_001_el_03.jpg)
4. 5.40–5.53s · middle left (x 0%–18%, y 24%–61%) · changes, moves downward, instant · #fefcff · [crop](shots/shot_001_el_04.jpg)
5. 6.80–6.87s · middle (x 29%–71%, y 39%–63%) · disappears, instant · #1a181b · [crop](shots/shot_001_el_05.jpg)
6. 7.47–8.07s · bottom (x 18%–82%, y 81%–86%) · changes, unfolds rightward (draw-on / grow / wipe), ease-in-out · #fffdff · text “shaped pattern” · [crop](shots/shot_001_el_06.jpg)
7. 7.73–8.47s · bottom (x 22%–80%, y 69%–79%) · changes, moves leftward, ease-in · #cecccf · text “don't / F and / F and z” · [crop](shots/shot_001_el_07.jpg)
8. 8.33–8.47s · top (x 11%–73%, y 16%–32%) · changes, moves rightward, instant · #dddbde · text “Marketi / Marketingsecret / you” · [crop](shots/shot_001_el_08.jpg)
9. 8.33–8.47s · middle (x 38%–62%, y 34%–65%) · changes, moves rightward, instant · #d0ced1 · text “is that people / don'tread” · [crop](shots/shot_001_el_09.jpg)

</details>

<details><summary>Motion #2 8.5–14.0s · 1 events</summary>

![#2 8.5–14.0s](shots/shot_002_strip.jpg)

- Ground #fcfdff; other main colours —
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#2 8.5–14.0s](shots/shot_002_elements.jpg)

1. 13.13–13.27s · top (x 0%–100%, y 0%–25%) · changes, moves downward, instant · #fffdff · text “Your eyes go  from / Your eyes go from” · [crop](shots/shot_002_el_01.jpg)

</details>

<details><summary>Motion #3 14.0–17.5s (fade in) · 4 events</summary>

![#3 14.0–17.5s (fade in)](shots/shot_003_strip.jpg)

- Ground #fcfdff; other main colours #0d0a0d #666768 #dbdcde #414243
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#3 14.0–17.5s (fade in)](shots/shot_003_elements.jpg)

- [crop L1](shots/shot_003_ly_01.jpg) [crop L2](shots/shot_003_ly_02.jpg) · Continuous layer: 4% of the frame moves through the whole shot (x 16%–76%, y 46%–67%), e.g. drifting gradients, particle flow, breathing glow
1. 14.07–14.53s · middle (x 16%–78%, y 32%–49%) · changes, moves rightward, ease-out · #c6c4c7 · text “The wrods in / yuortxet / dno'thvaeto” · [crop](shots/shot_003_el_01.jpg)
2. 14.67–15.40s · bottom (x 13%–76%, y 66%–72%) · appears, unfolds upward (draw-on / grow / wipe), ease-out · #363437 · text “unedsrtood / unedsrtood.” · [crop](shots/shot_003_el_02.jpg)
3. 17.40–17.47s · middle (x 11%–78%, y 28%–51%) · changes, instant · #b8b6b9 · text “The wrods in / yuortxet / dno'thvaeto” · [crop](shots/shot_003_el_03.jpg)
4. 17.40–17.47s · middle left (x 11%–38%, y 57%–68%) · changes, instant · #b3b1b4 · text “tobe / to be” · [crop](shots/shot_003_el_04.jpg)

</details>

<details><summary>Motion #4 17.5–20.3s · 3 events</summary>

![#4 17.5–20.3s](shots/shot_004_strip.jpg)

- Ground #fcfdff; other main colours #7c9eb6 #384e73 #4d7ca2 #2a2f45
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#4 17.5–20.3s](shots/shot_004_elements.jpg)

- Continuous layer: 2% of the frame moves through the whole shot (x 13%–80%, y 21%–27%), e.g. drifting gradients, particle flow, breathing glow
1. 17.60–17.93s · middle (x 0%–100%, y 36%–61%) · changes, moves rightward, ease-out · #596d84 · text “ VISTAHAVEN / FINDYOURPERFECTHOME / TODAY” · [crop](shots/shot_004_el_01.jpg)
2. 19.33–20.20s · top (x 16%–80%, y 18%–32%) · changes, scales up, ease-in-out · #e0dee1 · text “therefore / while building / while building a website” · [crop](shots/shot_004_el_02.jpg)
3. 20.00–20.20s · middle (x 0%–100%, y 36%–61%) · changes, moves rightward, ease-in · #939fb6 · text “ VISTAHAVEN / FINDYOURPERFECTHOME / TODAY” · [crop](shots/shot_004_el_03.jpg)

</details>

<details><summary>Motion #5 20.3–26.0s · 9 events</summary>

![#5 20.3–26.0s](shots/shot_005_strip.jpg)

- Ground #fefcff; other main colours —
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#5 20.3–26.0s](shots/shot_005_elements.jpg)

1. 20.33–20.73s · top left (x 4%–29%, y 4%–21%) · appears, unfolds downward (draw-on / grow / wipe), ease-out · #dedcdf · text “make it” · [crop](shots/shot_005_el_01.jpg)
2. 20.33–20.67s · top (x 29%–38%, y 6%–29%) · appears, slides downward, ease-in-out · #fffdff · text “make it” · [crop](shots/shot_005_el_02.jpg)
3. 20.33–22.40s · top right (x 69%–87%, y 22%–38%) · appears, slides leftward, ease-out · #f2f0f3 · [crop](shots/shot_005_el_03.jpg)
4. 20.33–22.60s · top left (x 9%–31%, y 24%–34%) · changes, moves rightward, ease-out · #fffdff · [crop](shots/shot_005_el_04.jpg)
5. 20.33–20.60s · middle (x 0%–100%, y 35%–66%) · changes, moves rightward, ease-out · #fffdff · [crop](shots/shot_005_el_05.jpg)
6. 20.33–22.60s · bottom left (x 9%–31%, y 66%–77%) · changes, moves rightward, ease-out · #fffdff · [crop](shots/shot_005_el_06.jpg)
7. 22.60–22.67s · top (x 33%–38%, y 19%–34%) · disappears, instant · #9f9da0 · [crop](shots/shot_005_el_07.jpg)
8. 22.60–22.67s · top (x 62%–67%, y 19%–34%) · disappears, instant · #8a888b · [crop](shots/shot_005_el_08.jpg)
9. 22.60–23.33s · middle (x 18%–82%, y 36%–64%) · changes, ease-out · #fffdff · [crop](shots/shot_005_el_09.jpg)

</details>

### Real material in the picture (the original files are needed)

1 shots, 2.73s (10%) contain real material (screen recordings, screenshots, photos, embedded video); a model cannot stand in for them:

- Shot #4 (00:17.533): UI screenshot, part of the frame
- Shot #4 (00:17.533): photo, part of the frame

## Shot list

| # | Time | Length | Base picture | Material | Overlays | Camera | Picture | Remake |
|---|---|---|---|---|---|---|---|---|
| 1 | 00:00.000 | 8.53s | code / template render 88% | rendered by the creator | static sticker | handheld shake | Hook card on pure white. 0.0s: 3D white … | code render · Part 1 |
| 2 | 00:08.533 | 5.47s | code / template render 86% | rendered by the creator | — | static | F-pattern diagram demo on white with a f… | code render · Part 1 |
| 3 | 00:14.000 | 3.53s | code / template render 86% | rendered by the creator | — | static | Scrambled-words proof card. Bold black s… | code render · Part 1 |
| 4 | 00:17.533 | 2.73s | code / template render 79% | mixed (includes real material): UI screenshot, photo | — | static | Application beat. Serif-italic 'therefor… | code render · Part 1 |
| 5 | 00:20.267 | 5.73s | code / template render 91% | rendered by the creator | static sticker | static | Payoff + CTA card. Grey webpage wirefram… | code render · Part 1 |

## Open questions

- Nothing needs a second look

## Appendix

### Shot by shot

Evidence, probabilities, text tracks and prompts per shot. Folded by default.

<details><summary>#1 00:00.000–00:08.533 · code / template render + code / editor overlays (static sticker)</summary>

![shot_001](shots/shot_001.jpg)

- Probabilities: code / template render 78%, 3D render 7%, AI-generated video 5%（fused_agent）
- Material: rendered by the creator
- Rendered texture: 79% flat colour blocks, 95% of pixels use only 2 colours, 23% axis-aligned edges
- 96% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.00) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- Nearly colourless frame (saturation 0.01) with only 2 colours: a flat UI / document picture, not a shaded 3D render
- [spideyyy-agent review] Pure white background, 95% of pixels 2 colours, flat vector icons and type only; no camera noise, no shading, no motion blur except template zoom transitions
- [spideyyy-agent review] Megaphone is a clean 3D product render (soft drop shadow, smooth plastic shading, no deformation) placed as a still asset inside a code-driven frame; it rotates/scales and a dashed circle draws on around it — template motion, not footage
- [spideyyy-agent review] Serif-italic 'Marketing secret' types on letter by letter; bold-sans 'you must never ignore' hard-cuts in; giant 'they scan' (~15% frame height) pops at 4.5s; people icons (3-person group, then crowd grid) and F/Z dot diagrams are flat vector graphics
- Picture: Hook card on pure white. 0.0s: 3D white megaphone (black rim, grey tail) centre-frame on white. 0.5-2.6s: 'Marketing secret' types on in black serif italic (line height ~5.1%); 'you must never ignore' in bold black sans below it. Megaphone tilts/scales inside a dashed circle that draws on. ~3-4.3s: flat black people icons (group of 3, then a crowd grid) while VO says people don't read. 4.5-5.4s: giant 'they scan' (~196px, 15.3% of frame height). 5.5-8.5s: 'Most people read in the' in large serif italic + bold, with small F-pattern (numbered dots 1-4, arrows) and Z-pattern diagrams and 'F and Z shaped pattern' caption. Large black petal shapes sweep across as wipe transitions between beats.
- Text track (text in the picture/bottom): don't / F and / F and z / shaped pattern
- Text track (text in the picture/middle): you / you must never / ignore / you must never ignore
- Text track (text in the picture/middle): is that people / they scan / -2
- Text track (text in the picture/middle): don'tread
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#2 00:08.533–00:14.000 · code / template render</summary>

![shot_002](shots/shot_002.jpg)

- Probabilities: code / template render 81%, AI-generated video 5%, screen recording / screenshot 4%（fused_agent）
- Material: rendered by the creator
- 64% of adjacent frames are exact duplicates, only local elements move (typical of template / motion-graphics animation, or a hold with local motion)
- Rendered texture: 75% flat colour blocks, 95% of pixels use only 1 colours, 24% axis-aligned edges
- 100% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- Duplicate frames follow a 24→60 pattern (64%, period 1): a 24/25fps source transcoded up, typical of AI-generated video, 3D / animation renders or cinema footage
- [spideyyy-agent review] Static white background with a faint light-grey grid; only the diagram moves — 100% of background pixels never change
- [spideyyy-agent review] F-pattern diagram: black numbered dots 1-5 joined by arrows, yellow highlight rings pulse on one dot at a time in sync with the VO counting 'one to two to three to four and finally to five'
- [spideyyy-agent review] Serif-italic 'Your eyes go from' headline; no texture, no noise, no camera motion — pure vector motion graphics
- Picture: F-pattern diagram demo on white with a faint grid. A black F-shaped path with numbered dots 1-5 and arrows; a yellow ring highlight travels dot to dot (1 at ~9s, 2, 3, 4, 5) exactly as the VO counts. Serif-italic headline 'Your eyes go from' top-centre. First frame is motion-blurred from a zoom-in transition. At ~13.5s the scrambled-words card starts to enter.
- Text track (text in the picture/middle): T1o
- Text track (text in the picture/middle): The wrods in
- Text track (text in the picture/middle): yuor
- Text track (text in the picture/top): Your eyes go  from / Your eyes go from
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#3 00:14.000–00:17.533 · code / template render</summary>

![shot_003](shots/shot_003.jpg)

- Probabilities: code / template render 81%, screen recording / screenshot 7%, 3D render 3%（fused_agent）
- Material: rendered by the creator
- 50% of adjacent frames are exact duplicates, only local elements move (typical of template / motion-graphics animation, or a hold with local motion)
- Rendered texture: 86% flat colour blocks, 95% of pixels use only 2 colours, 35% axis-aligned edges
- 98% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- Duplicate frames follow a 24→60 pattern (50%, period 1): a 24/25fps source transcoded up, typical of AI-generated video, 3D / animation renders or cinema footage
- [spideyyy-agent review] Static white card, bold black sans text only; 86% flat colour blocks, 2-colour palette
- [spideyyy-agent review] Words appear one at a time (grey first, then black) in exact sync with the VO — a word-by-word type-on reveal, not a filmed or generated scene
- [spideyyy-agent review] Deliberately misspelled words ('wrods', 'yuor', 'txet', 'dno\'t', 'sepelld', 'corecrtly', 'unedsrtood') are clean vector type with zero glyph errors — the misspellings are intentional copy, not AI text garbling
- Picture: Scrambled-words proof card. Bold black sans, left-aligned: 'The wrods in yuor txet dno't hvae to be sepelld corecrtly to be unedsrtood.' Words reveal one by one, each flashing grey then settling black, in sync with the VO. The card itself never moves; only the word reveals animate. This is the reel's central demonstration: the viewer reads the misspelled sentence fluently, proving the claim.
- Text track (text in the picture/middle): The wrods in / Thewrodsin / yuortxet
- Text track (text in the picture/middle): yuortxet / dno'thvae to / dno't hvae to
- Text track (text in the picture/middle): dno'thvaeto / be sepelld
- Text track (text in the picture/middle): be / corecrtly
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#4 00:17.533–00:20.267 · code / template render; brings in real material (UI screenshot, photo)</summary>

![shot_004](shots/shot_004.jpg)

- Probabilities: code / template render 75%, screen recording / screenshot 11%, AI-generated video 5%（fused_agent）
- Material: mixed (includes real material): UI screenshot, photo
- Rendered texture: 62% flat colour blocks, 95% of pixels use only 67 colours, 39% axis-aligned edges
- 99% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- Per-frame sharpness oscillates periodically (period None frames, correlation 0.00) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Frame is code-rendered (white + faint grid, serif-italic 'therefore / while building a website or an ad' headline, slide-in with motion blur at both ends)
- [spideyyy-agent review] Embedded inside it is a real website screenshot: 'VISTA HAVEN — FIND YOUR PERFECT HOME TODAY' real-estate landing page with a dusk photo of a modern glass house and blue stat text ($10M+, 70+, 48) — a screen capture / photo composite, not drawn
- [spideyyy-agent review] The screenshot is a static rectangular card; it slides in and holds, no parallax or camera move inside it
- Picture: Application beat. Serif-italic 'therefore' then 'while building a website or an ad' over a faint grid. A landscape website-screenshot card slides in centre-frame: VISTA HAVEN real-estate page, dusk photo of a glass house, headline 'FIND YOUR PERFECT HOME TODAY', blue stats ($10M+, 70+, 48). The card demonstrates a scannable layout (big headline, bold stats) as the VO says 'make it scannable'. Motion blur at entry and exit = slide/zoom transitions.
- Text track (text in the picture/middle):  VISTAHAVEN / VISTAHAVEN / ad / VISTAHAVE
- Text track (text in the picture/middle): FINDYOURPERFECTHOME / TODAY
- Text track (text in the picture/middle): 200+ / 70+ / $10M+
- Text track (text in the picture/middle): 48
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed; real material the user must supply: UI screenshot (part of the frame), photo (part of the frame)

</details>

<details><summary>#5 00:20.267–00:26.000 · code / template render + code / editor overlays (static sticker)</summary>

![shot_005](shots/shot_005.jpg)

- Probabilities: code / template render 83%, 3D render 6%, AI-generated video 4%（fused_agent）
- Material: rendered by the creator
- Motion beats within the shot: 22.60s
- 64% of adjacent frames are exact duplicates, only local elements move (typical of template / motion-graphics animation, or a hold with local motion)
- On a light ground the dark part is almost all thin lines / dots (only 28% shade gently): line art, generative strokes or dot graphics, not a shaded photo or 3D surface
- Rendered texture: 95% flat colour blocks, 95% of pixels use only 1 colours, 24% axis-aligned edges
- 99% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- Duplicate frames follow a 24→60 pattern (64%, period 1): a 24/25fps source transcoded up, typical of AI-generated video, 3D / animation renders or cinema footage
- [spideyyy-agent review] White + faint grid, grey webpage wireframe mockup with a black Z-path (numbered dots 1-5) drawn over it — flat vector, 95% flat colour blocks, 1-colour palette
- [spideyyy-agent review] Bold sans 'make it scannable' + serif-italic 'not just readable' headline; the Z diagram is the same numbered-dot system as shot 2, now over a wireframe — template consistency, not footage
- [spideyyy-agent review] Ends on a small 3D wireframe cube logo mark (the @kubecodes mark) holding static to 26.0s; the tool OCR'd the cube as the letter 'B' twice — that is an OCR artefact, not on-screen text
- Picture: Payoff + CTA card. Grey webpage wireframe mockup (header bar, text lines, image block) with the black Z-pattern path (dots 1-5, arrows) drawn across it, showing the eye path over a real layout. Headline 'make it scannable' (bold sans) / 'not just readable' (serif italic). VO: 'Follow us for more marketing tricks.' Final ~1.5s: the wireframe clears and a small 3D wireframe cube logo mark holds centre-frame to the end.
- Text track (text in the picture/middle): notjust readable / not just readable
- Text track (text in the picture/middle): B
- Text track (text in the picture/top): make it / make it scannable
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

### Metadata clues

- Encoder: `AVC Coding`

### Notes

- Deterministic forensics is reliable on motion, whole-frame pan/zoom, rendered texture and 24→30 fps conversion; telling live action from AI from 3D relies on the VLM and human review.
- Platform transcoding usually strips metadata; missing metadata proves nothing.
- The full data is in `breakdown.json`; agents read the compact view with `rea-video summary`.

---

## Agent notes — spideyyy-agent (visual review + Whisper, 2026-11-08)

### Single biggest strength: TYPOGRAPHY

The type doesn't decorate the argument — it *is* the demonstration.

- **0.5–2.6s:** "Marketing secret" types on letter by letter in black serif italic (~5.1% of frame height, ~65px) over a 3D megaphone; "you must never ignore" lands in bold grotesque sans below it. Two typefaces, two voices: elegant serif = the secret, heavy sans = the command.
- **4.5s:** "they scan" explodes to ~15.3% of frame height (~196px) — the single biggest word in the reel — exactly as the VO says "they scan". The claim is shouted at poster size.
- **14.0–17.5s:** the scrambled-words card ("The wrods in yuor txet dno't hvae to be sepelld corecrtly to be unedsrtood.") reveals word by word, grey → black, in sync with the VO. The viewer *experiences* the claim (reads misspelled words fluently) instead of being told it. This is the reel's best beat, and it is pure typography.
- **8.5–14.0s and 20.3–26.0s:** the F-pattern and Z-pattern are drawn as numbered-dot diagrams (dots 1–5, arrows, yellow pulse ring travelling dot to dot as the VO counts) — the diagram is typeset, not filmed, and the same numbered-dot system is reused for both patterns, so the viewer learns the visual language once and reads it twice.

### Full voice-over (Whisper-small, `whisper_transcript.txt`, en, prob 1.0)

- [0.0–5.2] "Marketing's secret you must never ignore is that people don't read, they scan."
- [5.7–8.3] "Most people read in the F and Z shaped pattern."
- [8.6–13.1] "Your eyes go from one to two to three to four and finally to five."
- [13.5–17.1] "The words in your text don't have to be spelled correctly to be understood."
- [17.7–22.3] "Therefore, while building a website or an ad, make it scannable, not just readable."
- [22.8–24.5] "Follow us for more marketing tricks."

### Structure / arc (seconds)

- 0.0–5.2 Hook: megaphone + "Marketing secret / you must never ignore" + people icons → "they scan"
- 5.7–8.5 Claim: "Most people read in the F and Z shaped pattern" (F + Z mini-diagrams)
- 8.6–13.1 Proof 1: F-pattern diagram, yellow ring counts dots 1→5 with the VO
- 13.5–17.1 Proof 2: scrambled-words card (word-by-word grey→black reveal)
- 17.7–22.3 Application: "therefore while building a website or an ad" + VISTA HAVEN website screenshot as the scannable-layout example
- 22.8–26.0 Payoff + CTA: Z-pattern over a wireframe + "make it scannable, not just readable" → cube logo end card ("Follow us for more marketing tricks")

### Build rules for a remake (Remotion/HTML, 9:16, 720×1280)

- **Canvas:** pure white (#FFFFFF), faint light-grey grid only on diagram cards; near-zero saturation except yellow (#FFFF00-class) pulse rings and blue text inside the screenshot.
- **Type system (two faces, no third):** elegant black serif italic for the "secret"/narrative lines ("Marketing secret", "Your eyes go from", "therefore", "not just readable"); heavy black grotesque sans for commands and proof ("you must never ignore", "they scan", scrambled-words card, "make it scannable").
- **Sizes (% of 1280px frame height):** title serif ~5.1% (~65px); bold-sans subline ~3.4% (~44px); "they scan" hero ~15.3% (~196px); "Most people read in the" ~8.8% (~112px); scrambled-words body ~4.9% (~62px); "make it scannable" ~3.0% (~38px); "F and Z shaped pattern" caption ~4.5–6.6%.
- **Entrances:** type-on (letter-by-letter) for the serif hook lines; hard-in for bold-sans lines; word-by-word grey→black for the scrambled card; giant hero word pops once.
- **Diagrams:** numbered dots 1–5 joined by arrows; F-pattern first, then the same system as a Z over a grey webpage wireframe. Yellow ring highlight travels dot-to-dot exactly on the VO count. Reuse one dot component for both patterns.
- **B-roll / assets:** one 3D megaphone illustration (white, black rim, soft drop shadow — stock 3D look) inside a dashed circle; one real website screenshot (VISTA HAVEN real-estate page, dusk glass-house photo, "FIND YOUR PERFECT HOME TODAY", $10M+/70+ stats) as the proof card. Everything else is drawn type/diagram — no footage, no AI video.
- **Cut pacing:** 5 shots, 4 transitions (2 cuts, 1 fade, 1 jump/zoom), 9.2 cuts/min, 5.2s average shot. Real perceived pace is faster: word reveals, dot pulses and petal wipes land a beat every ~1–2s inside the long static cards.
- **Colour grade:** none — flat black on white, high contrast; yellow accent only on F-diagram dots; blue only inside the screenshot.
- **Audio:** male voice-over, TTS-leaning (tool: TTS 0.636 vs human 0.273; f0 median 128 Hz), voice ratio 0.634, RMS −16.4 dBFS, peak −0.8 dBFS. **No music track** (music present=false; only a 23.0–25.5s outro blip flagged). SFX: tool headline says 20, but the deterministic event list holds 12 transients (3 pop, 4 ding, 5 whoosh, low confidence); 13 packaging entrances have an SFX hit (subtitle-in ×6, label-in ×5, title-in ×1, styled-text-in ×1). Treat the count as "12 detected, ~13 entrance hits" — the "20" is not reconcilable from the event list (to confirm). SFX land on text/sticker pops, not on the music beat (no beat to sync to).

### Uncertainty / to confirm

- Megaphone: stock 3D render vs AI-generated image — undecidable from pixels (clean geometry, no deformation either way); source it as a 3D/stock asset, don't claim AI.
- Voice: TTS vs human is a lean (0.636), not a verdict — sounds like a polished TTS/narrated VO; a human re-record would be indistinguishable at this fidelity.
- SFX count: 12 detected transients vs the tool headline "20" — see above.
- Tool OCR artefacts (corrected in review, not real text): the end-card cube logo read as "B" (text_041/042); "目" (text_007, 25% line height) is a misread of a graphic element during the "they scan" pop.
- Engagement is not a signal here: 2 likes, ~9h-old fresh post. Judged on craft only.

### Run notes

- rea-video ran cleanly (decompose 1366.8s, --no-stems --workers 1; first `apply-review` attempt printed bare "aborted" with no error, retry with `-v` succeeded and merged 5/5 shots, 0 relabelled). Confidence 0.734 → 0.87 after visual review.
- `stems/` holds only `original.wav` (voice separation skipped per memory-saving rule; no separate stems run done — machine was shared with 5 sibling runs). Audio gap covered by Whisper-small transcription (`whisper_transcript.txt`) + tool audio forensics.
