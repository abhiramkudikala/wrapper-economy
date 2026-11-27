# Video breakdown: reel-DZt2BtXPz8Q.mp4

**Verdict**: Mixed production: 3D render 36% + AI-generated video 30% + still image + pan/zoom 18% + code / template render 17%; overlays: styled text, text labels, subtitles, title (composited in code / an editor); audio: voice + music 161.5BPM (stock library music) + 8 sound effects; packaging: 4 subtitle lines, styled text ×3, text labels ×13, 8 sound effects land on text / sticker pops

- 16.0s · 720×1280 · 30.0fps · 9:16; 6 shots, 2.67s average; transitions: cut×3, flash cut×2
- Confidence (duration-weighted) 62%; decided by: deterministic forensics + agent image review; spideyyy-agent reviewed 6/6 shots by eye; merged into the verdict
- Remake: 1 AI video shot + 2 3D render shots → 2 generation units, 2 Seedance 2.5 calls; code render / screen capture 1 shot → 1 code project; still-image move / static frame 2 shots → rebuilt locally (see “Remake plan”)
- ⚠️ 3 open questions, see “Open questions” first: Shot #1 (0.0–4.7s): AI-generated video at only 53% confidence, runner-up cg_3d

<!--mix-->

| Base picture | Duration | Share |
|---|---|---|
| 3D render | 5.7s | 36% |
| AI-generated video | 4.73s | 30% |
| still image + pan/zoom | 2.9s | 18% |
| code / template render | 2.67s | 17% |

![storyboard](storyboard.jpg)

## Content and structure

- No whole-video summary (needs the VLM or an agent watching the full video); subtitle text is under “Packaging layer”

## Cast, scenes and props

For the remake, give every character one reference image (`@image`) used across all generation units and copy the look below into the first-frame prompts, so the character stays the same from shot to shot.

| Id | Name | Kind | Look | Role | Voice | Shots |
|---|---|---|---|---|---|---|
| A | Crowned veiled statue | other | Grey stone veiled figure with an ornate crown, monochrome, white background | Hook visual: the "highest-status brand" embodied as a monument | Male TTS voice-over throughout (not the character speaking) | — |
| B | Bandaged-head suited man | other | Dark suit and tie, steepled hands, head wrapped in white cloth with a black eye-and-shush symbol drawn on it | The people-pleaser: "constantly trying to please everyone weakens perception" | Male TTS voice-over | — |

**Scenes**

| Scene | Where | When | Set / light | Shots |
|---|---|---|---|---|
| S1 | White void (image beats) / black void (text cards) | N/A - graphic reel, no time or place | Monochrome + red accent, starburst wipes | — |

**Props / products / logos**

- Silver rosette seal with checkmark + barcode: Status/approval symbol under the "don't chase approval" line - ironic: the seal is the approval they do NOT chase
- Coca-Cola can with ice cubes (real product photo, desaturate: The one real-brand proof point: a brand clear about what it believes
- Red 4-point starburst shapes: Recurring graphic motif: corner starbursts on black cards, sweeping wipe transitions between beats
- kayn. wordmark: Creator brand: white serif "kayn." + TM on the black end card

## Sound

![audio](audio.png)

- loudness -16.4 dBFS, peak -0.8 dBFS; sound runs across cuts, laid in post as one bed (background changes 8.6dB at cuts vs 5.7dB within shots)
- Sources: Video type: voice-over / talking head + music → voice: TTS voice-over; music: stock library music; SFX: added in post from an SFX library / editor (leaning, to confirm)

**Voice**

- 59% of the duration; pitch about 118.5Hz (male-leaning)
- Source: TTS voice-over (tts 64%, human_recording 27%, ai_video_native 9%)
  - Voice and background sound run across cuts: the voice-over was laid on separately in post (TTS or a human voice-over)
- Remake: capsule-cinema DoubaoTTSTool / UniversalTTSTool (or a MiniMax cloned voice); use duration-controlled TTS when it must fit the original time window

**Music**

- Tempo: 161.5 BPM (or 80.7/323.0); key F major (confidence 0.889); 78% of the duration (0.0–15.0s); ending: ends_early
- Cuts vs beat: 20% of cuts land on a beat (chance: about 30%)
- Source: stock library music (existing_library 60%, ai_generated 20%, popular_song 20%)
  - The music is a bed under the picture: in a regular video the bed usually comes from a stock library (prior)
  - The voice is speech / narration, not singing (sustained-pitch ratio 0.15): a regular "voice-over + music bed" video
  - How to confirm: Check the music tag on the original Douyin / Xiaohongshu / TikTok post: a song title → existing track; "original sound - @creator" → uploaded by the creator (for music videos, usually an AI song)
  - How to confirm: Run it through Shazam / ACRCloud or another song-ID service: a hit means an existing song
- Remake: The original track leans stock library music: search a library by BPM / mood / key for a similar track, or generate a royalty-free track in a similar style with AI

**Sound effects** (8)

| Time | Type | Description | On screen | Basis |
|---|---|---|---|---|
| 1.03s | pop | text label "no" appears | text label "no" appears | deterministic_anchored |
| 1.52s | ding | text label "no one tells you" appears | text label "no one tells you" appears | deterministic_anchored |
| 3.12s | ding | text label "The highest-stat" appears | text label "The highest-stat" appears | deterministic_anchored |
| 5.06s | whoosh | text label "They set standar" appears | text label "They set standar" appears | deterministic_anchored |
| 9.25s | pop | text label "people" appears | text label "people" appears | deterministic_anchored |
| 10.14s | pop | text label "peoplerespect it" appears | text label "peoplerespect it" appears | deterministic_anchored |
| 13.91s | whoosh | styled text "kayn." appears | styled text "kayn." appears | deterministic_anchored |
| 15.51s | ding | text label "1M" appears | text label "1M" appears | deterministic_anchored |

- Source: added in post from an SFX library / editor (library_editor 57%, ai_native 29%, live_sync 14%)
  - Cartoon SFX in 3D / animated videos are also often procedurally synthesised or added from a library (e.g. the capsule-cinema plush recipe synthesises them)

## Camera, lighting and editing

- Visual style: No real people on camera. Two surreal AI-style figures (crowned veiled statue; bandaged-head suited man) + one real product photo (Coca-Cola can) + pure typography cards. Faceless/monumental visual la
- Framing: shot size medium shot 55%, medium close-up 45%; subject is the in-focus region (no face; shot size is an estimate)
- Camera: moving camera (gimbal / handheld pan) 100%; typical move pull-out
- Lighting: backlit / background brighter than subject. Key light frontal (from the camera side; both sides of the subject about equally bright), from above (ceiling light / street lamp / high source); lighting ratio about 1.1:1 (0.2 stops); soft light (wide lit-to-shadow ramp); colour temperature cool (daylight / cool-white LED); background clearly blurred (shallow depth of field / portrait mode)
- (not live footage: the above describes the light in the picture, for generation prompts, not a shooting plan)
- Grade: black and white; near monochrome, high contrast, normal blacks, overall cool
- Editing: 18.8 cuts per minute, 2.67s average shot; no live-action shots

<details><summary>Per-item measurements and image readings (9)</summary>

| Aspect | Item | Verdict | Sources |
|---|---|---|---|
| Framing | shot size | medium shot | measured |
| Camera | camera support | moving camera (gimbal / handheld pan) | measured |
| Camera | set-ups / locations | No real camera work anywhere: every move is editor keyframes on stills/graphics - vertical slide-in from below (shots 1, 3, 5), slow zoom-out on cards (shots 2, 4, 6), starburst wipe transitions between beats. | agent review |
| Camera | likely gear | No camera; edited in a mobile/desktop editor (CapCut-style) from AI images + one real product photo + vector text cards. | agent review |
| Lighting | soft / hard | soft light (wide lit-to-shadow ramp) | measured |
| Lighting | colour temperature | cool (daylight / cool-white LED) | measured |
| Lighting | overall lighting | High-key studio look: pure white backgrounds on the image beats, pure black on the text cards. Soft, even, shadowless light on the figures; no directional key light. Near-monochrome grade throughout. | agent review |
| Grade | colour grade | black and white | measured |
| Grade | overall grade | Near black-and-white / monochrome, high contrast, cool. Single accent colour only: red (#d31e20 / #ea2527) used for the starbursts and the punchline words ("They set standards", "people respect it more"). White text with black outline on white cards; red text on black cards. | agent review |

</details>

- Note: lighting ratio, soft / hard, colour temperature and shot size are measured on the subject's pixels (the face when there is one, otherwise the in-focus region, which is an estimate); platform transcodes crush the shadows, so hardness and fill read conservative; camera angle, light source, catchlight and rim light follow the image readers. Where measurement and readers disagree, both are listed.

## Packaging layer (subtitles / styled text / stickers / sound-effect hits)

- 4 subtitle lines (middle/top, up to 1 rows): white text, black outline, keywords highlighted in grey, line height 3.1%; entrance: type-on×2, scale pop×1; bounce / colour-change motion inside lines
- styled text ×3 (large size, tilted, pop-in entrance, multi-colour / gradient): "Constantly try", "kayn.", "TM"
- text label ×15 (2 of them follow an object): "here's", "no", "no one tells y", "no ", "The highesi-st", "The highest-st" …
- SFX hits on: text label in ×7, styled text in ×1
- Placed by spoken line ×4 (with new wording they follow the line, not the old second): text label "here's" → 0.5s before "here's the brandin", on "heres", styled text "Constantly try" → 0.5s before "Constantly trying ", on "constantlytrying", styled text "kayn." → 0.4s after "Constantly trying " …
- Exports: `packaging/subtitles.srt`, `packaging/overlays.ass`, `packaging/timeline.json` (SRT is the subtitle timeline; ASS carries colour, outline, position and entrance animation, swap in the original font; timeline.json is the full timeline)

<details><summary>text timeline (20 rows)</summary>

| Time | Kind | Text | Style | In / out | SFX |
|---|---|---|---|---|---|
| 0.00–0.10s | text label | here's | grey text, line height 4.1% (about 53px) | hard out | — |
| 0.50–2.50s | subtitle · follows an object | here's the branding secret | white text, black outline, line height 3.1% (about 40px) | type-on / hard out (bounces / changes colour midway) | — |
| 1.00–1.20s | text label | no | black text, line height 4.6% (about 59px) | hard in / hard out | pop |
| 1.50–2.10s | text label | no one tells you | black text, line height 7.0% (about 90px) | hard in / hard out | ding |
| 2.50–2.60s | text label | no ⏎  | black text, grey outline, line height 5.8% (about 74px) | hard in / hard out | — |
| 2.50–2.60s | text label | The highesi-status | grey text, line height 2.9% (about 37px) | hard in / hard out | — |
| 3.00–4.70s | text label · follows an object | The highest-status brands | white text, black outline, bold, line height 3.2% (about 41px) | hard in / hard out | ding |
| 5.00–5.80s | text label | They set standards | red text, brown outline, keywords highlighted in black, line height 5.3% (about 68px) | type-on / hard out | whoosh |
| 6.00–8.70s | subtitle · follows an object | When a brand is clear about | white text, black outline, line height 2.7% (about 34px) | type-on / hard out | — |
| 7.50–8.70s | subtitle | and | black text, keywords highlighted in grey, line height 4.8% (about 61px) | hard out | — |
| 7.90–8.70s | text label | who it | black text, line height 4.0% (about 51px) | hard in / hard out | — |
| 11.50–11.60s | styled text | Constantly trying | white text, black outline, line height 5.9% (about 76px) | hard in / hard out | — |
| 12.00–13.60s | subtitle | Constantly trying to please everyone | white text, black outline, line height 3.0% (about 38px) | pop / fade out (bounces / changes colour midway) | — |
| 12.70–13.20s | text label | perception | white text, grey outline, line height 5.1% (about 65px) | fade in / hard out | — |
| 12.90–13.40s | text label | weakens | black text, line height 4.5% (about 57px) | hard in / fade out | — |
| 13.10–14.20s | text label | weakens perception | black text, line height 4.8% (about 62px) | hard in / hard out | — |
| 14.00–15.60s | styled text | kayn. | white text, line height 13.0% (about 166px) | pop / fade out | whoosh |
| 14.00–15.10s | styled text | TM | grey text, keywords highlighted in white, line height 1.1% (about 13px) | pop / fade out (bounces / changes colour midway) | — |
| 14.50–16.00s | text label · follows an object | Followfor more branding secrets | black text, white outline, line height 2.5% (about 32px) | type-on | — |
| 15.50–15.60s | text label | 1M | black text, keywords highlighted in white, line height 0.6% (about 8px) | hard in / hard out | ding |

</details>

| Time | Layer | Spoken line |
|---|---|---|
| 0.00s | text label "here's" | 0.5s before "here's the brandin", on "heres" |
| 11.50s | styled text "Constantly try" | 0.5s before "Constantly trying ", on "constantlytrying" |
| 14.00s | styled text "kayn." | 0.4s after "Constantly trying " |
| 14.00s | styled text "TM" | 0.4s after "Constantly trying " |

Remake: burn subtitles and styled text in with `packaging/overlays.ass` (ffmpeg -vf ass=overlays.ass), or rebuild them from timeline.json in CapCut / Remotion; stickers and GIFs need matching assets (meme / GIF libraries), crops are under packaging/.

## Remake plan

**1 AI video shot + 2 3D render shots → 2 generation units, 2 Seedance 2.5 calls; code render / screen capture 1 shot → 1 code project; still-image move / static frame 2 shots → rebuilt locally**

- The default engine Seedance 2.0（含 Mini / Fast） cannot generate several shots in one call; with it you would generate shot by shot, 3 times. This plan is for Seedance 2.5 (≤30s per call, multi-shot in one call), 2 calls in total
- Grouping: AI shots in the same scene joined by hard cuts are generated in one call; ≤30s per call; consecutive hard cuts inside a unit preferably ≤8s, at most 10s; split at dissolves / fades and scene changes
- Audio: the model can generate action sound effects and ambience along with the picture; voice-over is better done as separate TTS and mixed in, so copy and timing stay editable
- Packaging: the text label, subtitle, styled text on the generated shots is post-production packaging: keep it out of the prompts, erase it from reference frames, and lay it back on from the packaging timeline after generation (assemble --overlays)

### Generation units

| Unit | Shots | Time | Duration | Mode | Continuity |
|---|---|---|---|---|---|
| G1 | #1 | 0.0–4.7s | 4.7s | single shot | first frame: generate an image matching the composition of source shot 1's first frame (shots/shot_001_first.jpg) |
| G2 | #3, #5 | 5.8–8.7s, 11.3–14.2s | 5.7s | multi-shot | first frame: generate an image matching the composition of source shot 3's first frame (shots/shot_003_first.jpg) |

**G1 · AI-generated video · shots #1 · 4.7s**

- References: `@图片1` character reference images (one frontal face + one half-body per character) so the look stays consistent across shots; `@视频1` source clip 0.0–4.7s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- First-frame image prompt: Monochrome grey stone statue of a veiled woman wearing an ornate royal crown, classical sculpture, smooth marble, plain white background, centred, medium shot

```text
Vertical 9:16; backlit / background brighter than subject, soft light (wide lit-to-shadow ramp), cool (daylight / cool-white LED), background clearly blurred (shallow depth of field / portrait mode). Characters follow @图片1. Follow the action, camera movement and cutting rhythm of @视频1.
Still image: slow vertical slide-in from below, then a gentle slow zoom-out; hold 4.7s total
```

<details><summary>English prompt</summary>

```text
Still image: slow vertical slide-in from below, then a gentle slow zoom-out; hold 4.7s total
```

</details>

**G2 · 3D render · shots #3, #5 · 5.7s**

- References: `@图片1` character reference images (one frontal face + one half-body per character) so the look stays consistent across shots; `@视频1` source clip 5.8–8.7s, 11.3–14.2s (inserted shots removed, pieces joined): reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- In the final cut these shots are separated by inserts: generate them back to back and put the inserts back in the edit
- Alternative: a 3D project. Have an LLM write a Blender script or a Three.js scene; model the characters / props once and render each shot from its own camera. Best for multiple angles and character consistency, and changing copy or shots is just a code change

```text
Vertical 9:16; backlit / background brighter than subject, soft light (wide lit-to-shadow ramp), cool (daylight / cool-white LED), background clearly blurred (shallow depth of field / portrait mode). Characters follow @图片1. Follow the action, camera movement and cutting rhythm of @视频1. Hard cuts between shots.
Shot 1 (0.0–2.9s): Still photo in a card: slide-in from below, slow zoom, hold 2.9s
Shot 2 (2.9–5.7s): Still image: vertical slide-in from below, slow zoom-out, hold 2.8s
```

<details><summary>English prompt</summary>

```text
Shot 1 (0.0-2.9s): Still photo in a card: slide-in from below, slow zoom, hold 2.9s
Shot 2 (2.9-5.7s): Still image: vertical slide-in from below, slow zoom-out, hold 2.8s
```

</details>

### Code composition

One Remotion / HTML project rebuilt from the text tracks and layout (text and UI are 100% controllable; changing copy is a data change). An LLM can write this project directly.

- Part 1: shots #4 (8.7–11.3s)

Remake assets (all in the report folder; hand them over together with the data below to whoever writes the code, or to an LLM):
- `shots/shot_XXX_first.jpg` / `_last.jpg`: first / last frame of each shot at full size, for layout, type size and margins
- `shots/shot_XXX_strip.jpg`: key frames about every 0.5 s, to follow the animation
- `shots/shot_XXX_elements.jpg` and `_el_NN.jpg` / `_st_NN.jpg` / `_ly_NN.jpg`: full-size crop of every element once settled, numbered as in the motion timeline; redraw shapes from them, cut out icons, logos and illustrations that cannot be redrawn
- `packaging/overlays.ass`, `packaging/timeline.json`: timing, position and colour of the text

How to build the pictures (by the measured picture type):
- glow on dark: Dark ground + gradient-filled text / lines, glow from two stacked CSS drop-shadows or an SVG feGaussianBlur, brightness breathing per frame

| Shot | Time | Build | Picture | Camera | Colours | On-screen text |
|---|---|---|---|---|---|---|
| #4 | 8.7–11.3s | glow on dark | Black card with red 4-point starbursts sweeping the corners. White text "and what it refuses to do" appears, then red text "people respect it more" pops in below it. Pure kinetic-typography card, 2.7s. | pull out 7%/s, picture drifts down, rotates | ground #000002 · #160709 #f20106 #b11213 #3e0607 | — |

Per-shot motion timeline (measured: positions in % of frame width / height, colours sampled once the element settles; read together with the key-frame strip)

<details><summary>Motion #4 8.7–11.3s · 10 events</summary>

![#4 8.7–11.3s](shots/shot_004_strip.jpg)

- Ground #000002; other main colours #160709 #f20106 #b11213 #3e0607
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#4 8.7–11.3s](shots/shot_004_elements.jpg)

- S1. never moves: shape / text block · x 92%–100%, y 2%–8% · #ff0001 · [crop](shots/shot_004_st_01.jpg)
- S2. never moves: shape / text block · x 3%–11%, y 95%–100% · #ff0001 · [crop](shots/shot_004_st_02.jpg)
- [crop L1](shots/shot_004_ly_01.jpg) [crop L2](shots/shot_004_ly_02.jpg) · Continuous layer: 15% of the frame moves through the whole shot (x 0%–100%, y 0%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 8.73–9.47s · top (x 51%–80%, y 5%–14%) · disappears, moves rightward, ease-out · #4a0003 · [crop](shots/shot_004_el_01.jpg)
2. 8.73–9.40s · top right (x 91%–100%, y 15%–30%) · disappears, moves upward, ease-out · #4c0002 · [crop](shots/shot_004_el_02.jpg)
3. 9.00–11.13s · bottom (x 27%–56%, y 79%–100%) · changes, unfolds downward (draw-on / grow / wipe), linear · #000001 · [crop](shots/shot_004_el_03.jpg)
4. 9.07–10.00s · top (x 49%–67%, y 0%–8%) · disappears, moves rightward, ease-in-out · #320003 · [crop](shots/shot_004_el_04.jpg)
5. 9.13–10.80s · top right (x 60%–87%, y 16%–30%) · appears, unfolds leftward (draw-on / grow / wipe), linear · #300003 · [crop](shots/shot_004_el_05.jpg)
6. 9.33–10.87s · bottom left (x 0%–22%, y 71%–84%) · appears, unfolds rightward (draw-on / grow / wipe), ease-in-out · #4e0003 · [crop](shots/shot_004_el_06.jpg)
7. 9.60–9.73s · middle left (x 13%–40%, y 55%–56%) · appears, slides rightward, instant · #120303 · [crop](shots/shot_004_el_07.jpg)
8. 10.33–11.27s · top right (x 56%–82%, y 6%–17%) · changes, unfolds leftward (draw-on / grow / wipe), ease-in · #3c0002 · [crop](shots/shot_004_el_08.jpg)
9. 10.40–11.27s · bottom left (x 13%–31%, y 75%–89%) · appears, unfolds rightward (draw-on / grow / wipe), ease-in · #4b0003 · [crop](shots/shot_004_el_09.jpg)
10. 10.73–11.27s · top right (x 93%–100%, y 14%–25%) · appears, unfolds downward (draw-on / grow / wipe), ease-in · #770003 · [crop](shots/shot_004_el_10.jpg)

</details>

### Local rebuild

- #2 still image + pan/zoom 1.1s; #6 still image + pan/zoom 1.8s: one image + the measured zoom / pan parameters, rendered straight from ffmpeg

## Shot list

| # | Time | Length | Base picture | Material | Overlays | Camera | Picture | Remake |
|---|---|---|---|---|---|---|---|---|
| 1 | 00:00.000 | 4.73s | AI-generated video 53% | AI-generated | subtitle, title | smooth move | White background. A grey stone statue of… | AI generation (first / last frame) · G1 |
| 2 | 00:04.733 | 1.07s | still image + pan/zoom 64% | rendered by the creator | — | smooth move | Black card with large red 4-point starbu… | local ffmpeg move |
| 3 | 00:05.800 | 2.87s | 3D render 46% | rendered by the creator | text, title | smooth move | White background, black starburst wipes … | AI generation / 3D render · G2 |
| 4 | 00:08.667 | 2.67s | code / template render 88% | rendered by the creator | — | smooth move | Black card with red 4-point starbursts s… | code render · Part 1 |
| 5 | 00:11.333 | 2.83s | 3D render 51% | rendered by the creator | subtitle, title, styled text | smooth move | White background. A man in a dark suit a… | AI generation / 3D render · G2 |
| 6 | 00:14.167 | 1.83s | still image + pan/zoom 84% | rendered by the creator | subtitle, styled text | whole-frame zoom / pan | Black end card. Large white serif wordma… | local ffmpeg move |

## Open questions

- Shot #1 (0.0–4.7s): AI-generated video at only 53% confidence, runner-up cg_3d
- Shot #3 (5.8–8.7s): 3D render at only 46% confidence, runner-up code_render
- Shot #5 (11.3–14.2s): 3D render at only 51% confidence, runner-up code_render

## Appendix

### Shot by shot

Evidence, probabilities, text tracks and prompts per shot. Folded by default.

<details><summary>#1 00:00.000–00:04.733 · AI-generated video + code / editor overlays (subtitles, title)</summary>

![shot_001](shots/shot_001.jpg)

- Probabilities: AI-generated video 53%, 3D render 18%, code / template render 17%（fused_agent）
- Material: AI-generated
- A face covers 7% of the frame and appears in 50% of sampled frames: a close-up of a person, flat colour blocks mostly come from walls / clothing, rendered-texture cues down-weighted
- Photographic texture: noise σ=0.25, 21 colours, 61% flat blocks
- [spideyyy-agent review] First frame is blank white; the statue slides up from below (vertical slide-in), not a camera move on a scene
- [spideyyy-agent review] Rigid motion only: 94% rigid inliers, local-motion ratio 0.04 - no deformation, flicker or morphing inside the figure, so the picture is a STILL animated in the editor, not true AI video
- [spideyyy-agent review] Statue is a smooth grey stone-like veiled figure wearing an ornate crown; shading is perfectly smooth with no sensor noise, stone grain or photographic texture - looks AI-generated or 3D-rendered, not a photo of a real statue (to confirm: no source file)
- [spideyyy-agent review] Second half of the shot swaps to a silver 3D-looking seal/badge with a checkmark and a barcode underneath - a graphic element, hard cut/slide inside the same tool shot
- Picture: White background. A grey stone statue of a veiled figure wearing a crown slides up from the bottom of frame; on-screen text builds word by word: "here's the branding secret / no one tells you / The highest-status brands don't chase approval". Mid-shot the statue is replaced by a silver rosette seal with a checkmark and a barcode below it. Black 4-point starburst shapes sweep in from the corners as a wipe.
- Camera / lighting: medium close-up; moving camera (gimbal / handheld pan); high key (bright overall, almost no shadows); key light frame right, three-quarter front; lighting ratio about 1.6:1 (0.7 stops); soft light (wide lit-to-shadow ramp)
- Text track (subtitle/middle): no / no one tells you / no/ / The highesi-status
- Text track (title/top): here's
- Text track (title/top): here's the branding / here's the branding secret
- Remake: Source is AI-generated: use the shot's first and last frames for first/last-frame generation to closely match composition and motion; to change the subject, edit the first frame with an image model first
  - First-frame image prompt: Monochrome grey stone statue of a veiled woman wearing an ornate royal crown, classical sculpture, smooth marble, plain white background, centred, medium shot
  - Video prompt: Still image: slow vertical slide-in from below, then a gentle slow zoom-out; hold 4.7s total

</details>

<details><summary>#2 00:04.733–00:05.800 · still image + pan/zoom (designed / rendered graphic)</summary>

![shot_002](shots/shot_002.jpg)

- Probabilities: still image + pan/zoom 64%, code / template render 13%, 2D animation 9%（fused_agent）
- Still source: graphic
- Material: rendered by the creator
- Whole frame moves as one rigid transform (93% inliers, 0.13px residual, no local motion) → pan/zoom on a still image: zoom -18.7%/s, pan 82px/s
- The picture is saturated glow on a dark ground with almost no material texture (5% fine-texture pixels; footage, AI and 3D renders keep fabric / skin / noise texture): vector / gradient graphics drawn by code
- Rendered texture: 86% flat colour blocks, 95% of pixels use only 5 colours, 27% axis-aligned edges
- [spideyyy-agent review] Pure black card - no picture at all, only red text and red 4-point starburst shapes in the corners
- [spideyyy-agent review] Whole frame moves as one rigid transform (93% inliers per tool) - a designed graphic with a slow zoom, not footage
- [spideyyy-agent review] Text "They set standards" in red, type-on entrance
- Picture: Black card with large red 4-point starburst shapes in the corners. Red text types on in the centre: "They set standards". This is a 1.1s interstitial card, not a scene.
- Text track (text/middle): They set standards
- Remake: Still-image move: one image + the measured zoom / pan parameters, reproduced exactly with local ffmpeg

</details>

<details><summary>#3 00:05.800–00:08.667 · 3D render + code / editor overlays (text labels, title)</summary>

![shot_003](shots/shot_003.jpg)

- Probabilities: 3D render 46%, code / template render 29%, AI-generated video 16%（fused_agent）
- Material: rendered by the creator
- Rendered texture: 39% flat colour blocks, 95% of pixels use only 20 colours, 20% axis-aligned edges
- [spideyyy-agent review] The Coca-Cola can photo: the Spencerian "Coca-Cola" script logo is spelled correctly with no garbled letters - AI image generators routinely garble trademark script, so a correct logo leans real product photo (leaning, to confirm - recompression could hide other tells)
- [spideyyy-agent review] Ice cubes show realistic irregular refraction, condensation and highlights; the can has realistic metallic shading
- [spideyyy-agent review] The photo is presented inside a rounded-rectangle card on a white background and slides in from below - the motion is editor keyframes on a still, not camera footage
- [spideyyy-agent review] Image is desaturated to near black-and-white to match the reel grade
- Picture: White background, black starburst wipes at the edges. A rounded-rectangle card in the centre holds a black-and-white photo of a Coca-Cola can surrounded by ice cubes. Text builds above and below the card: "When a brand is clear about what it believes / who it serves".
- Camera / lighting: medium shot; moving camera (gimbal / handheld pan); backlit / background brighter than subject; key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.1:1 (0.2 stops); soft light (wide lit-to-shadow ramp)
- Text track (text/bottom): who it
- Text track (text/middle): and
- Text track (title/top): When a brand  is / When a brand is clear about / what it / what it believes
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender
  - Video prompt: Still photo in a card: slide-in from below, slow zoom, hold 2.9s

</details>

<details><summary>#4 00:08.667–00:11.333 · code / template render</summary>

![shot_004](shots/shot_004.jpg)

- Probabilities: code / template render 80%, 3D render 5%, 2D animation 4%（fused_agent）
- Material: rendered by the creator
- The picture is saturated glow on a dark ground with almost no material texture (6% fine-texture pixels; footage, AI and 3D renders keep fabric / skin / noise texture): vector / gradient graphics drawn by code
- Rendered texture: 79% flat colour blocks, 95% of pixels use only 11 colours, 28% axis-aligned edges
- Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.26) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Pure black card - no picture, only typography and red starburst shapes sweeping across the corners
- [spideyyy-agent review] Text is flat vector-style with a soft glow, no material texture (6% fine-texture pixels per tool)
- [spideyyy-agent review] Two lines: white "and what it refuses to do" then red "people respect it more", fading/popping in word by word
- Picture: Black card with red 4-point starbursts sweeping the corners. White text "and what it refuses to do" appears, then red text "people respect it more" pops in below it. Pure kinetic-typography card, 2.7s.
- Text track (text in the picture/middle): and what it refuses / and what it refuses to do / people / peoplerespect it more
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#5 00:11.333–00:14.167 · 3D render + code / editor overlays (subtitles, title, styled text)</summary>

![shot_005](shots/shot_005.jpg)

- Probabilities: 3D render 51%, code / template render 25%, AI-generated video 16%（fused_agent）
- Material: rendered by the creator
- Rendered texture: 45% flat colour blocks, 95% of pixels use only 18 colours, 14% axis-aligned edges
- [spideyyy-agent review] A suited man whose head is wrapped in white bandages/cloth, with a flat graphic eye-and-shushing-finger symbol drawn on the wrap - a surreal concept portrait, not a real person or a real photo setup
- [spideyyy-agent review] Skin, suit and steepled hands are implausibly smooth and plasticky with no pores, fabric weave or sensor noise; hands are over-smooth (classic AI-image look). No deformation or flicker across frames: rigid motion only, so it is a STILL animated in the editor, not AI video
- [spideyyy-agent review] First frame shows only the top of the head rising from the bottom - vertical slide-in, then a slow zoom
- [spideyyy-agent review] To confirm: no source file; AI vs 3D render undecidable from these pixels alone, but the concept (bandaged head + eye symbol) reads as a Midjourney-style AI image
- Picture: White background. A man in a dark suit and tie with steepled hands; his head is wrapped in white cloth with a black line-art eye and a finger-to-lips "shush" symbol drawn on it. The figure slides up from below. Text builds above: "Constantly trying to please everyone weakens perception".
- Camera / lighting: medium shot; moving camera (gimbal / handheld pan); backlit / background brighter than subject; key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.0:1 (0.1 stops); soft light (almost no lit / shadow edge)
- Text track (subtitle/middle): weakens / perception / weakens perception
- Text track (subtitle/middle): kayn. / TM
- Text track (title/top): Constantly trying / Constantly trying to please everyone
- Text track (title/top): Constantly trying to please everyone
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender
  - First-frame image prompt: Surreal portrait of a businessman in a dark suit, head completely wrapped in white bandages, a black line-art eye with a shushing finger drawn on the bandage, steepled hands, plain white background, monochrome, centred medium shot
  - Video prompt: Still image: vertical slide-in from below, slow zoom-out, hold 2.8s

</details>

<details><summary>#6 00:14.167–00:16.000 · still image + pan/zoom (designed / rendered graphic) + code / editor overlays (subtitles, styled text)</summary>

![shot_006](shots/shot_006.jpg)

- Probabilities: still image + pan/zoom 84%, AI-generated video 9%, screen recording / screenshot 3%（fused_agent）
- Still source: graphic
- Material: rendered by the creator
- Whole frame moves as one rigid transform (100% inliers, 0.02px residual, no local motion) → pan/zoom on a still image: zoom -6.2%/s, pan 30px/s
- The picture is saturated glow on a dark ground with almost no material texture (1% fine-texture pixels; footage, AI and 3D renders keep fabric / skin / noise texture): vector / gradient graphics drawn by code
- Rendered texture: 96% flat colour blocks, 95% of pixels use only 1 colours, 29% axis-aligned edges
- 98% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- [spideyyy-agent review] Pure black end card: white serif wordmark "kayn." with a small TM, and "Follow for more branding secrets" typing on underneath
- [spideyyy-agent review] Whole frame moves as one rigid transform (100% inliers, 0.02px residual per tool) - a designed graphic with a slow zoom-out, not footage
- [spideyyy-agent review] No picture, no person, no product - typography only
- Picture: Black end card. Large white serif wordmark "kayn." with a small TM mark, centred; below it the line "Follow for more branding secrets" types on. Slow zoom-out, 1.8s.
- Text track (subtitle/middle): kayn. / TM / 1M
- Text track (subtitle/middle): Follow for more / Followfor more branding secrets / Followformore branding secrets
- Remake: Still-image move: one image + the measured zoom / pan parameters, reproduced exactly with local ffmpeg

</details>

### Metadata clues

- Encoder: `AVC Coding`

### Notes

- Deterministic forensics is reliable on motion, whole-frame pan/zoom, rendered texture and 24→30 fps conversion; telling live action from AI from 3D relies on the VLM and human review.
- Platform transcoding usually strips metadata; missing metadata proves nothing.
- The full data is in `breakdown.json`; agents read the compact view with `rea-video summary`.

---

## Agent addendum (spideyyy-agent, visual review + Whisper)

### Single biggest strength: TYPOGRAPHY

The type is the whole film. The three images are static stills and the camera never moves — every beat is carried by kinetic type that builds word by word, and the argument lands because the red words are rationed: only the punchlines are red.

Evidence:
- 22 text items in 16.0s — a new text pop roughly every 0.7s.
- Hook beat (0.0–4.7s): "no" (1.0s) → "no one tells you" (1.5s) → "The highest-status brands don't chase approval" (3.0–4.7s) — the sentence assembles itself while the voice speaks it, so the eye and the ear get the same word at the same time.
- Red = punchline only: "They set standards" (4.7–5.8s, red on black) and "people respect it more" (10.0–11.1s, red on black) are the only two red text moments in the argument; everything else is black/white.
- End card (14.2–16.0s) is pure type: the serif "kayn." wordmark at 14.1% of frame height (~180px at 1280) with "Follow for more branding secrets" typing on underneath. No image, no face — the brand is a wordmark.
- Runner-up: storytelling — the 16s arc is airtight (secret → don't chase approval → set standards → clear about beliefs/serves/refuses → respect → people-pleasing weakens perception → follow). But the arc only works on screen because the typography paces it.

### Full voiceover transcript (Whisper-small, en, prob 1.0)

| Time | Line |
|---|---|
| 0.0–2.1 | Here's the branding secret no one tells you. |
| 2.2–4.5 | The highest status brands don't chase approval. |
| 4.7–5.5 | They set standards. |
| 5.8–7.5 | When a brand is clear about what it believes, |
| 7.8–9.9 | who it serves, and what it refuses to do, |
| 10.0–11.1 | people respect it more. |
| 11.3–13.0 | Constantly trying to please everyone |
| 13.0–14.0 | weakens perception. |
| 14.3–15.7 | Follow for more branding secrets. |

Voice: male-leaning TTS voice-over (tool: TTS 64% / human 27%), ~118.5 Hz median pitch, present 59% of duration. No on-camera speaker.

### Structure / arc (seconds)

- 0.0–4.7 Hook: crowned statue + seal, "the branding secret no one tells you / the highest-status brands don't chase approval"
- 4.7–5.8 Thesis card (black): "They set standards" (red)
- 5.8–11.3 Proof: Coca-Cola can photo, "clear about what it believes / who it serves / and what it refuses to do" → "people respect it more" (red)
- 11.3–14.2 Counter-example: bandaged-head suited man, "constantly trying to please everyone weakens perception"
- 14.2–16.0 End card (black): "kayn." + "Follow for more branding secrets"

### Where my judgement differs from the tool's verdict (my judgement, not the tool's)

The fusion kept the tool's labels (0 relabelled); the numbers in the verdict table above are the tool's. My eye says:
- Shot 1 (statue) and shot 5 (bandaged man): the tool says AI video (53%) / 3D render (51%). I say **AI-generated still images animated in the editor** — rigid motion only (94% rigid inliers, local-motion ratio 0.04), no deformation/flicker/morphing, first frames blank white with the image sliding up from below. The pictures are AI/3D-looking, but the *video* is a still + slide/zoom, not generated motion. Recorded in review_answers.json as still_motion 0.5 / ai_video 0.25–0.3 / cg_3d 0.2–0.25.
- Shot 3 (Coca-Cola can): the tool says 3D render (46%). I lean **real product photo** — the Spencerian "Coca-Cola" script is spelled correctly with no garbled letters (AI routinely garbles trademark script) and the ice shows realistic irregular refraction. Presented as a still inside a rounded card, desaturated to B&W. To confirm: no source file; AI vs photo undecidable from recompressed pixels alone.
- Shots 2, 4, 6 are pure graphic/typography cards — agreed with the tool (code_render / still_motion).

Overall verdict (mine): **code/template + still-image kinetic-typography reel** — ~2 AI stills + 1 real photo + 3 typography cards, composited in an editor (CapCut-style). No live-action footage, no true AI video motion, no 3D animation. Confidence in this reading: medium (~0.65); the AI-vs-3D-vs-photo calls on the stills are the open questions.

### Concrete build rules (to copy this style)

- **Typography:** sans-serif bold, tight. Measured text-block heights as % of 1280px frame height: body/hook lines 3.1–3.5% (~40–45px); emphasis lines 5.8–7.4% (~74–95px: "They set standards" 6.5%, "Constantly trying to please everyone" 7.4%); end-card wordmark "kayn." 14.1% (~180px, serif, not sans). Small grey label "here's" 4.1%. Placement: upper-middle (y ≈ 13–21%) on white beats, dead centre (y ≈ 46–50%) on black cards. Entrance: type-on / hard pop, word by word, synced to the voice — never a whole sentence fading in at once.
- **Caption system:** phrase-by-phrase kinetic type, not karaoke word highlights. Max ~35 characters per line. White text + thin black outline on white cards; white or red text (no outline) on black cards. No pill background, no drop shadow except a soft glow on black cards. One idea per card; the line stays up 1.5–2.5s.
- **Colour:** strict monochrome (pure white #FFFFFF / pure black #000000) + ONE red accent (#d31e20 / #ea2527) reserved for punchline words and the starburst motif. Images desaturated to B&W.
- **Images:** one still per beat, slide-in from below + slow zoom-out (Ken Burns), never a camera move. Faceless/monumental subjects (statue, symbol-headed figure) — status shown through monuments, seals, crowns, barcodes, never a face.
- **Transitions:** black/red 4-point starburst shapes sweep across the frame as wipes between beats — the single recurring transition motif, used every time.
- **Cut pacing:** 6 tool shots / 16.0s = 22.5 cuts/min raw, 2.67s average shot; real structure 5 beats + end card. Perceived pace is ~1 text pop per second. Cuts land on voice onsets, NOT on the music beat (beat-synced: False).
- **Music:** 161.5 BPM (alternative reading 80.7 BPM), F major (confidence 0.889), stock-library bed, 0.0–15.0s, ends early at 15s; loudness −16.4 dBFS, peak −0.8 dBFS.
- **SFX:** 8, all anchored to text pops (tool types, low confidence — deterministic anchors, not audio-detected): pop ×3 (1.03s "no", 9.25s "people", 10.14s "people respect it more"), ding ×3 (1.52s "no one tells you", 3.12s "The highest-status brands", 15.51s end card), whoosh ×2 (5.06s "They set standards", 13.91s "kayn."). Rule: one short SFX per text entrance, never more.
- **Voice:** male TTS voice-over, ~118.5 Hz, 59% of duration; music ducks under it (music segments 0–10s and 12.5–15s).

### Audio note

`rea-video stems` was run separately after decompose (machine quiet, 3.4 GB free) and produced only `stems/original.wav` — no separated vocal/music stems. The audio gap is covered by the Whisper-small transcript above + the tool's audio forensics (voice segments, tempo/key, SFX anchors). The 8 SFX types are tool-inferred anchors (low confidence), not audio-detected events — to confirm by ear.
