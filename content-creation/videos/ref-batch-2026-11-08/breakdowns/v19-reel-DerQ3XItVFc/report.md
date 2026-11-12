# Video breakdown: reel-DerQ3XItVFc.mp4

**Verdict**: Mixed production: code / template render 100%; overlays: static sticker (composited in code / an editor); audio: voice + music 137.8BPM (stock library music) + 16 sound effects; packaging: 65 subtitle lines, stickers / GIFs ×3, 14 sound effects land on text / sticker pops

- 51.6s · 1080×1920 · 60.0fps · 9:16; 8 shots, 6.45s average; transitions: dissolve×7
- Confidence (duration-weighted) 91%; decided by: deterministic forensics + agent image review; spideyyy-agent reviewed 8/8 shots by eye; merged into the verdict
- Remake: code render / screen capture 8 shots → 1 code project (see “Remake plan”)
- ⚠️ 2 open questions, see “Open questions” first: music source to confirm: leaning stock library music (52%). Check the music tag …

<!--mix-->

| Base picture | Duration | Share |
|---|---|---|
| code / template render | 51.6s | 100% |

![storyboard](storyboard.jpg)

## Content and structure

- No whole-video summary (needs the VLM or an agent watching the full video); subtitle text is under “Packaging layer”

## Cast, scenes and props

For the remake, give every character one reference image (`@image`) used across all generation units and copy the look below into the first-frame prompts, so the character stays the same from shot to shot.

| Id | Name | Kind | Look | Role | Voice | Shots |
|---|---|---|---|---|---|---|
| A | The quiet one (protagonist) | cartoon character | White hand-drawn stick figure: circle head with two-dot smile, thin straight limbs, no clothes or hair; drawn in slightly wobbly white lines on black | The person who never posts — the subject of the whole video | Male-leaning voice-over, ~126Hz, calm and reflective (TTS-leaning, to confirm) | #1, #2, #3, #4, #5, #6, #7, #8 |
| B | The friend / other person | cartoon character | Identical white stick figure to A, same line weight and smile; only distinguished by position (second figure, right side) | The other people — friends at the beach, the chat partner, the campfire circle | — | #5, #6, #8 |

**Scenes**

| Scene | Where | When | Set / light | Shots |
|---|---|---|---|---|
| S1 | Beach at sunset | Shots 1-3, 6-7 | Sand bar, wavy sea lines, big flat sun with radial glow (pale yellow early, orange later); minimal, two or three drawn elements only | #1, #2, #3, #6, #7 |
| S2 | The black stage (blackboard void) | Whole video | Pure black #020106; every scene is drawn onto the same black void — phone cards, plates, polaroids, notification bubbles all float on it | #1, #2, #3, #4, #5, #6, #7, #8 |
| S3 | Campfire night | Shot 8 finale | Four figures around an orange triangular campfire with warm glow, small white stars in the black sky | #8 |

**Props / products / logos**

- Phone profile card '0 posts' (shots #1, #4): Hand-drawn white-outline phone with grey avatar circle, empty dashed 3x3 grid, '0 posts' in grey then red; the video's central visual metaphor
- Steaming plate + polaroids (shots #3): Plate on a table line; three flat-colour polaroids (blue sun, pink heart, green mountain) — drawn mockups, not photos
- Phone with floating hearts (shots #4, #5): Figure holds phone, pink/red hearts drift up in a column — validation-seeking made visible
- Memory box (shots #5): Brown box with yellow clasp that the second figure opens — keeping memories to yourself
- '0 likes' pill + 'STILL SPECIAL' stamp (shots #6, #7): Small pill top-right through shots 6-7; yellow stamp pops in at end of shot 6
- Notification bubbles (shots #7): Drawn chat bubbles: 'omg', 'look!', 'bb+', '+99', 'dings' — the noise of social media
- Campfire (shots #8): Flat orange triangle flame + radial glow; the warm payoff image

## Sound

![audio](audio.png)

- loudness -16.8 dBFS, peak -1.9 dBFS; each clip carries its own sound (background jumps 17.5dB at cuts vs 7.3dB within shots)
- Sources: Video type: voice-over / talking head + music → voice: TTS voice-over (leaning, to confirm); music: stock library music (leaning, to confirm); SFX: added in post from an SFX library / editor (leaning, to confirm)

**Voice**

- 61% of the duration; pitch about 126.0Hz (male-leaning)
- Source: to confirm (tts 43%, human_recording 43%, ai_video_native 14%)
- Remake: capsule-cinema DoubaoTTSTool / UniversalTTSTool (or a MiniMax cloned voice); use duration-controlled TTS when it must fit the original time window

**Music**

- Tempo: 137.8 BPM (or 68.9/275.6); key F major (confidence 0.891); 56% of the duration (0.0–51.0s); section changes at 6.0s, 10.5s, 15.5s, 47.0s; ending: ends_with_video
- Cuts vs beat: 29% of cuts land on a beat (chance: about 18%)
- Source: stock library music (existing_library 52%, ai_generated 30%, popular_song 17%)
  - The music is a bed under the picture: in a regular video the bed usually comes from a stock library (prior)
  - The voice is speech / narration, not singing (sustained-pitch ratio 0.20): a regular "voice-over + music bed" video
  - Music and video end together: edited to length or custom-made (either source possible, weak evidence)
  - How to confirm: Check the music tag on the original Douyin / Xiaohongshu / TikTok post: a song title → existing track; "original sound - @creator" → uploaded by the creator (for music videos, usually an AI song)
  - How to confirm: Run it through Shazam / ACRCloud or another song-ID service: a hit means an existing song
- Remake: The original track leans stock library music: search a library by BPM / mood / key for a similar track, or generate a royalty-free track in a similar style with AI

**Sound effects** (16)

<details><summary>all 16 sound effects</summary>

| Time | Type | Description | On screen | Basis |
|---|---|---|---|---|
| 11.61s | pop | text label "almost empty" appears | text label "almost empty" appears | deterministic_anchored |
| 15.49s | ding | — | — | signal candidate (low confidence) |
| 20.88s | ding | — | subtitle "and" appears | signal candidate (low confidence) |
| 21.13s | ding | — | — | signal candidate (low confidence) |
| 24.08s | whoosh | text label "keeps memories" appears | text label "keeps memories" appears | deterministic_anchored |
| 26.44s | ding | text label "They don't need " appears | subtitle "They don't need " appears | deterministic_anchored |
| 29.32s | whoosh | text label "was" appears | subtitle "special." appears | deterministic_anchored |
| 30.50s | pop | — | styled text "privacy" appears | signal candidate (low confidence) |
| 32.45s | ding | text label "By staying" appears | subtitle "By staying" appears | deterministic_anchored |
| 34.48s | pop | text label "divg" appears | text label "divg" appears | deterministic_anchored |
| 36.07s | pop | — | text label "dings" appears | signal candidate (low confidence) |
| 37.62s | whoosh | — | subtitle "It's not always" appears | signal candidate (low confidence) |
| 38.14s | pop | — | subtitle "INSECURITY?" appears | signal candidate (low confidence) |
| 40.47s | ding | text label "it's peace." appears | subtitle "peace" appears | deterministic_anchored |
| 43.03s | pop | text label "more" appears | subtitle "more" appears | deterministic_anchored |
| 47.10s | ding | — | subtitle "not missing out" appears | signal candidate (low confidence) |

</details>

- Source: added in post from an SFX library / editor (library_editor 57%, ai_native 29%, live_sync 14%)
- Remake: Place by timestamp: capsule-cinema SoundEffectsTool / an SFX library, or synthesise procedurally like the plush recipe (pitched to the music key)

## Camera, lighting and editing

- Visual style: Blackboard / white-line stick-figure motion graphics: pure black stage, white hand-drawn line art, handwritten captions with the key word in yellow underlined, warm orange sun/fire accents and a green
- Editing: 8.1 cuts per minute, 6.45s average shot; no live-action shots

- Note: lighting ratio, soft / hard, colour temperature and shot size are measured on the subject's pixels (the face when there is one, otherwise the in-focus region, which is an estimate); platform transcodes crush the shadows, so hardness and fill read conservative; camera angle, light source, catchlight and rim light follow the image readers. Where measurement and readers disagree, both are listed.

## Packaging layer (subtitles / styled text / stickers / sound-effect hits)

- 65 subtitle lines (bottom/middle/top, up to 1 rows): yellow text, keywords highlighted in yellow, line height 5.0%; entrance: hard in×40, scale pop×5, type-on×1; keywords change colour as they are spoken
- styled text ×1 (large size, yellow fill, pop-in entrance): "privacy"
- text label ×16: "never posts", "almost empty", "epost", "keeps memories", "O likes", "divg" …
- Stickers / GIFs: Yellow 'STILL SPECIAL' stamp, top-right — a styled-text pop-in the tool logged as a subtitle line, not as a sticker; it is drawn text, not an overlay asset ×1, Red 'INSECURITY?' styled text, centre-top — the counter-point emphasis word, pop-in with a ding SFX ×1, Mirrored/reversed text 'zno bu!ssiw z0u' (OCR read of 'you're not missing out' flipped) — a transition effect that flips the caption line as the campfire scene lands ×1
- SFX hits on: subtitle in ×9, text label in ×4, styled text in ×1
- Placed by spoken line ×3 (with new wording they follow the line, not the old second): Yellow 'STILL SPECIAL' s → 0.1s into "special.", Red 'INSECURITY?' styled → 0.5s into "It's not always", Mirrored/reversed text ' → 0.3s into "They're not missin"
- Exports: `packaging/subtitles.srt`, `packaging/overlays.ass`, `packaging/timeline.json` (SRT is the subtitle timeline; ASS carries colour, outline, position and entrance animation, swap in the original font; timeline.json is the full timeline)

<details><summary>text timeline (65 rows)</summary>

| Time | Kind | Text | Style | In / out | SFX |
|---|---|---|---|---|---|
| 0.00–1.00s | subtitle | Have you ever noticed | white text, keywords highlighted in yellow, line height 6.2% (about 119px) | hard out | — |
| 0.40–4.60s | subtitle | Oposts | black text, line height 2.7% (about 51px) | hard in / shrink out | — |
| 1.00–2.10s | subtitle | someone who never posts | grey text, keywords highlighted in yellow, line height 5.1% (about 98px) | hard out | — |
| 2.50–4.90s | subtitle | their photos online? | white text, keywords highlighted in yellow, line height 5.3% (about 102px) | hard out | — |
| 4.90–6.00s | subtitle | They go to the beach, | yellow text, keywords highlighted in white, line height 6.0% (about 115px) | hard in / hard out | — |
| 5.00–5.60s | subtitle | the beach | yellow text, line height 3.4% (about 64px) | pop / fade out | — |
| 6.00–8.00s | subtitle | incredible meals | pink text, line height 3.0% (about 59px) | hard out | — |
| 6.00–7.80s | subtitle | enjoy incredible meals, | grey text, keywords highlighted in yellow, line height 6.8% (about 131px) | hard out | — |
| 6.00–6.10s | subtitle | enjoy | black text, line height 5.5% (about 107px) | hard in / hard out | — |
| 7.90–9.20s | subtitle | and live a full life, | white text, keywords highlighted in yellow, line height 5.8% (about 111px) | hard in / hard out | — |
| 8.00–9.50s | subtitle | a full life | yellow text, line height 3.6% (about 69px) | hard out | — |
| 9.30–10.80s | subtitle | yet their social media | grey text, keywords highlighted in yellow, line height 6.4% (about 123px) | hard in / hard out | — |
| 9.40–12.80s | subtitle | O posts | grey text, line height 2.8% (about 54px) | hard in / hard out | — |
| 10.90–13.80s | subtitle | looks almost empty. | yellow text, keywords highlighted in white, line height 6.1% (about 117px) | hard in / hard out | — |
| 13.90–14.60s | subtitle | suggests | grey text, line height 5.0% (about 97px) | hard in / hard out | — |
| 14.00–14.60s | subtitle | Psychology | yellow text, line height 6.0% (about 116px) | hard in / hard out | — |
| 15.00–15.60s | subtitle | this can be linked | grey text, keywords highlighted in yellow, line height 4.9% (about 93px) | fade out | — |
| 16.00–18.30s | subtitle | to internal validation. | yellow text, keywords highlighted in grey, line height 4.6% (about 89px) | hard out | — |
| 16.50–17.90s | subtitle | internal validation | yellow text, line height 3.4% (about 66px) | hard in / hard out | — |
| 18.50–18.60s | subtitle | While some | yellow text, keywords highlighted in white, line height 5.2% (about 100px) | hard in / hard out | — |
| 18.90–19.20s | subtitle | While some people | white text, keywords highlighted in yellow, line height 5.9% (about 113px) | hard in / hard out | — |
| 19.50–20.70s | subtitle | to feel seen | grey text, keywords highlighted in yellow, line height 5.0% (about 96px) | hard out | — |
| 20.00–26.10s | subtitle | to feel seen | pink text, black outline, line height 3.0% (about 59px) | pop / fade out | — |
| 20.80–22.00s | subtitle | appreciated, | yellow text, line height 5.0% (about 95px) | hard in / hard out | — |
| 20.90–22.00s | subtitle | and | white text, line height 4.2% (about 81px) | hard in / hard out | ding |
| 22.00–23.90s | subtitle | others are perfectly happy | grey text, keywords highlighted in yellow, line height 6.2% (about 119px) | hard in / hard out | — |
| 22.00–23.90s | subtitle | happy | grey text, line height 5.6% (about 108px) | hard out | — |
| 24.00–25.10s | subtitle | keeping | white text, line height 5.3% (about 102px) | hard in / hard out | — |
| 24.00–24.60s | subtitle | keeping their memories | grey text, keywords highlighted in yellow, line height 5.2% (about 100px) | hard in / slide out | — |
| 25.00–26.40s | subtitle | to themselves. | yellow text, keywords highlighted in white, line height 4.6% (about 89px) | hard out | — |
| 26.40–28.00s | subtitle | They don't need likes | white text, keywords highlighted in yellow, line height 6.2% (about 120px) | hard in / hard out | ding |
| 28.00–29.30s | subtitle | to prove a moment | yellow text, keywords highlighted in grey, line height 4.8% (about 93px) | hard in / hard out | — |
| 29.40–30.30s | subtitle | special. | yellow text, line height 5.6% (about 107px) | hard in / hard out | whoosh |
| 29.40–30.30s | subtitle | was | white text, line height 3.2% (about 61px) | hard in / hard out | — |
| 29.50–29.60s | subtitle | STILL SPECIAL | yellow text, black outline, line height 3.4% (about 66px) | hard in / hard out | — |
| 30.30–31.30s | subtitle | Privacy | yellow text, line height 5.9% (about 113px) | hard out | — |
| 31.30–32.30s | subtitle | is another reason. | yellow text, keywords highlighted in grey, line height 4.7% (about 89px) | hard in / hard out | — |
| 32.40–33.90s | subtitle | By staying | white text, line height 5.6% (about 108px) | hard in / hard out | ding |
| 32.40–33.90s | subtitle | By staying off the screen, | grey text, keywords highlighted in white, line height 5.3% (about 102px) | hard in / hard out | — |
| 34.00–35.50s | subtitle | they keep their lives away | grey text, keywords highlighted in white, line height 5.6% (about 108px) | hard in / hard out | — |
| 35.50–37.40s | subtitle | away from the noise | grey text, line height 4.1% (about 78px) | pop / hard out | — |
| 35.50–36.50s | subtitle | from the noise | yellow text, keywords highlighted in white, line height 4.9% (about 93px) | hard in / hard out | — |
| 36.50–37.10s | subtitle | of social media. | grey text, keywords highlighted in yellow, line height 4.7% (about 89px) | hard in / hard out | — |
| 37.50–38.10s | subtitle | It's not always | grey text, keywords highlighted in yellow, line height 6.0% (about 116px) | hard out | whoosh |
| 38.00–39.80s | subtitle | INSECURITY? | red text, line height 3.7% (about 71px) | pop / fade out | pop |
| 38.50–39.50s | subtitle | insecurity. | yellow text, line height 5.9% (about 113px) | hard out | — |
| 39.50–40.30s | subtitle | Sometimes, | yellow text, line height 4.9% (about 94px) | hard out | — |
| 40.40–41.30s | subtitle | it's peace. | yellow text, keywords highlighted in white, line height 7.2% (about 138px) | hard in / hard out | — |
| 40.50–41.30s | subtitle | peace | green text, line height 5.4% (about 104px) | pop / hard out (bounces / changes colour midway) | ding |
| 41.30–42.90s | subtitle | They value the experience | grey text, keywords highlighted in white, line height 5.5% (about 105px) | hard in / hard out | — |
| 42.90–44.40s | subtitle | more than the photo, | yellow text, keywords highlighted in grey, line height 5.8% (about 111px) | hard in / hard out | — |
| 43.00–44.40s | subtitle | more | white text, line height 3.4% (about 65px) | hard in / hard out | pop |
| 44.40–45.80s | subtitle | and the conversation | yellow text, keywords highlighted in white, line height 4.8% (about 93px) | hard out | — |
| 44.90–47.00s | subtitle | conversation | yellow text, line height 2.9% (about 55px) | hard in / hard out | — |
| 45.80–47.00s | subtitle | than the story. | white text, keywords highlighted in yellow, line height 6.2% (about 120px) | hard in / hard out | — |
| 45.90–47.00s | subtitle | more | white text, line height 3.8% (about 74px) | hard in / hard out | — |
| 47.00–47.10s | subtitle | not missing out | black text, line height 3.3% (about 63px) | hard in / hard out | ding |
| 47.00–48.30s | subtitle | They're not missing | white text, gradient, keywords highlighted in yellow, line height 5.9% (about 113px) | hard out | — |
| 47.30–47.70s | subtitle | zno bu!ssiw z0u | grey text, line height 4.0% (about 76px) | hard in / hard out | — |
| 47.50–48.00s | subtitle | out. | grey text, line height 4.5% (about 85px) | hard out | — |
| 48.00–48.30s | subtitle | '4no | yellow text, line height 4.5% (about 87px) | hard in / hard out | — |
| 48.00–51.60s | subtitle | actually there. | yellow text, line height 5.1% (about 98px) |  (bounces / changes colour midway) | — |
| 48.40–51.60s | subtitle | there. | yellow text, line height 4.6% (about 88px) | hard in | — |
| 48.50–51.10s | subtitle | They're actually there. | white text, keywords highlighted in yellow, line height 5.5% (about 106px) | type-on / shrink out | — |
| 49.00–50.60s | subtitle | actually | white text, line height 5.0% (about 96px) | hard in | — |

</details>

**Stickers / GIFs / picture-in-picture**

| Time | Kind | Position | Motion | Confidence | Crop |
|---|---|---|---|---|---|
| 29.50–30.10s | Yellow 'STILL SPECIAL' stamp, top-right — a styled-text pop-in the tool logged as a subtitle line, not as a sticker; it is drawn text, not an overlay asset | top-right of frame | static | confirmed | — |
| 38.00–39.80s | Red 'INSECURITY?' styled text, centre-top — the counter-point emphasis word, pop-in with a ding SFX | centre-top of frame | static | confirmed | — |
| 47.30–47.70s | Mirrored/reversed text 'zno bu!ssiw z0u' (OCR read of 'you're not missing out' flipped) — a transition effect that flips the caption line as the campfire scene lands | bottom caption area | static | confirmed | — |
- 2 more things that pop up in the picture were not counted as stickers (elements appear on their own in 3D / animation / layout shots)

| Time | Layer | Spoken line |
|---|---|---|
| 29.50s | Yellow 'STILL SPECIAL' s | 0.1s into "special." |
| 38.00s | Red 'INSECURITY?' styled | 0.5s into "It's not always" |
| 47.30s | Mirrored/reversed text ' | 0.3s into "They're not missin" |

Remake: burn subtitles and styled text in with `packaging/overlays.ass` (ffmpeg -vf ass=overlays.ass), or rebuild them from timeline.json in CapCut / Remotion; stickers and GIFs need matching assets (meme / GIF libraries), crops are under packaging/.

## Remake plan

**code render / screen capture 8 shots → 1 code project**

### Code composition

One Remotion / HTML project rebuilt from the text tracks and layout (text and UI are 100% controllable; changing copy is a data change). An LLM can write this project directly.

- Part 1: shots #1, #2, #3, #4, #5, #6, #7, #8 (0.0–51.6s)

Remake assets (all in the report folder; hand them over together with the data below to whoever writes the code, or to an LLM):
- `shots/shot_XXX_first.jpg` / `_last.jpg`: first / last frame of each shot at full size, for layout, type size and margins
- `shots/shot_XXX_strip.jpg`: key frames about every 0.5 s, to follow the animation
- `shots/shot_XXX_elements.jpg` and `_el_NN.jpg` / `_st_NN.jpg` / `_ly_NN.jpg`: full-size crop of every element once settled, numbered as in the motion timeline; redraw shapes from them, cut out icons, logos and illustrations that cannot be redrawn
- `packaging/overlays.ass`, `packaging/timeline.json`: timing, position and colour of the text

How to build the pictures (by the measured picture type):
- particles / point cloud: Three.js particle system (points sampled on the target shape, morph between shapes, bloom), rendered frame by frame with @remotion/three
- kinetic type: Word-by-word spring() entrances (offset + scale + opacity), highlight boxes on key words; match font, size and leading from the frame
- gradients / colour fields: CSS linear / radial gradients, or a few large circles with filter: blur() drifting slowly; glass cards with backdrop-filter

Particle shots: what shape the particles form in each shot and how it moves decides whether the remake works; chapter cards, labels and counters go in an HTML layer on top. Build shot by shot from the table below, not one shared background.

| Shot | Time | Build | Picture | Camera | Colours | On-screen text |
|---|---|---|---|---|---|---|
| #1 | 0.0–5.2s | particles / point cloud | Black stage. Hook: handwritten caption 'Have you ever noticed someone who never posts their photos online?' (key words turn yellow + underlined one at a time as spoken). A hand-drawn white-outline phone profile card fades in centre: grey avatar circle, empty dashed 3x3 photo grid, '0 posts' in grey then red, yellow 'never posts' label below, small '?' marks floating. At 5.0s it dissolves to a beach scene: white stick figure standing on a sand bar, wavy sea lines, pale yellow sun with soft glow top-right, small yellow 'the beach' label. Static camera throughout; only the drawn elements move (fade/slide in). | static | ground #020106 · #0a0a0e #111217 | never posts / O posts / Oposts / the beach |
| #2 | 5.2–6.2s | kinetic type | Dissolve bridge (1.0s): the beach scene holds — white stick figure on the sand bar, wavy sea lines, yellow sun with glow. Bottom caption 'They go to the beach,' with the highlighted word moving from 'go' to 'beach' (yellow + underline). Ends dissolving into the dinner-table scene. No camera move; only the caption highlight changes. | static | ground #020106 · #0d0c10 #302b23 #1b1918 #766b4f | y incredible meals, / the beach / inctertibieameals |
| #3 | 6.2–9.4s | gradients / colour fields | Beach figure at a table line with a steaming plate ('enjoy incredible meals,'). The plate scene dissolves into three flat-colour polaroid photos sliding in (blue with yellow sun, pink with red heart, green mountain) as the caption says 'and live a full life,'. Small pink 'incredible meals' / yellow 'a full life' labels float top. Ends dissolving to the phone card. Static camera; elements slide/fade in. | static | ground #020106 · #0d0c10 #dfdcd7 #d3b4be #86c4d4 | enjoy incredible meals, / and live a full life, / incredible meals / a full life |
| #4 | 9.4–17.8s | particles / point cloud | The phone card returns large in centre ('0 posts', empty grid) with the caption 'yet their social media looks almost empty.' and a yellow 'almost empty' label popping in. At ~15s it cross-dissolves to a stick figure on a ground line holding a phone; a red heart floats up from the phone on a dashed line. Caption: 'Psychology suggests this can be linked to internal validation.' Static camera; card scales/fades, heart drifts up. | static | ground #040409 · #1b1714 #2b271c #3f3723 #564d2f | almost empty / O posts / Oposts / internal validation |
| #5 | 17.8–26.4s | gradients / colour fields | Split composition: left, the figure holds a phone as pink and red hearts float up in a column ('to feel seen' label top-left in pink); a dashed vertical line divides the frame. Right, a second figure opens a brown memory box with a yellow clasp ('others are perfectly happy keeping their memories to themselves.'), a small photo icon floating top-right. Ends dissolving to the two figures at the beach under the orange sun. Static camera; hearts drift up, box lid opens. | static frame, elements move inside it | ground #020106 · #0a0a0e #131418 #302622 #423933 | to feel seen / keeps memories |
| #6 | 26.4–30.1s | kinetic type | Two stick figures stand together on the beach under the big orange sun (warm glow), wavy sea lines behind them. '0 likes' pill sits top-right throughout. Bottom caption: 'They don't need likes to prove a moment was special.' with the yellow underlined highlight travelling word to word. At the end a yellow 'STILL SPECIAL' stamp pops in top-right. Static camera; only caption highlight, stamp pop and a slow sun-glow pulse move. | static | ground #020106 · #0d0a0d #37241e #4f3526 #221714 | They don't need likes / Olikes / STILL SPECIAL |
| #7 | 30.1–41.1s | particles / point cloud | Beach scene fades; a lone figure stands on a ground line. Caption: 'Privacy is another reason. By staying off the screen, they keep their lives away from the noise of social media.' Mid-shot a cluster of drawn phone-notification bubbles pops in ('omg', 'look!', 'bb+', '+99'). Then the counter-point: red 'INSECURITY?' styled text pops in ('It's not always insecurity. Sometimes, it's peace.') and the frame resolves to the figure inside green concentric radiating circles with a green 'peace' label. Static camera; bubbles pop, circles radiate gently. | static | ground #020106 · #0a0a0e #151519 #262926 #4c4846 | privacy / away from the noise / INSECURITY? / peace |
| #8 | 41.1–51.6s | particles / point cloud | Payoff. The peace-circles figure holds ('it's peace.'), then two figures face each other chatting with speech bubbles ('and the conversation more than the photo, more than the story.'). Final image: four stick figures around an orange campfire under a starry black sky ('They're not missing out. They're actually there.') — the campfire glow warms the frame, the only warm light besides the sun. Static camera; figures fade/slide in, flame flickers gently (glow pulse). | static | ground #020106 · #0d0c10 #2b1f19 #473225 #625242 | no way! / conversation / story / not missing out / actually there. |

Per-shot motion timeline (measured: positions in % of frame width / height, colours sampled once the element settles; read together with the key-frame strip)

<details><summary>Motion #1 0.0–5.2s · 7 events</summary>

![#1 0.0–5.2s](shots/shot_001_strip.jpg)

- Ground #020106; other main colours #0a0a0e #111217
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#1 0.0–5.2s](shots/shot_001_elements.jpg)

- [crop L1](shots/shot_001_ly_01.jpg) [crop L2](shots/shot_001_ly_02.jpg) · Continuous layer: 7% of the frame moves through the whole shot (x 9%–93%, y 6%–72%), e.g. drifting gradients, particle flow, breathing glow
1. 0.20–4.53s · top (x 29%–71%, y 11%–41%) · appears, slides leftward, ease-in-out · #3c3a3d · text “O posts / Oposts” · [crop](shots/shot_001_el_01.jpg)
2. 0.47–0.60s · middle (x 29%–71%, y 51%–54%) · appears, slides rightward, instant · #cfcbcc · [crop](shots/shot_001_el_02.jpg)
3. 4.00–4.67s · middle (x 29%–71%, y 49%–59%) · disappears, ease-in-out · #a39458 · text “never posts” · [crop](shots/shot_001_el_03.jpg)
4. 5.00–5.13s · middle (x 4%–96%, y 38%–50%) · appears, slides rightward, instant · #23232b · [crop](shots/shot_001_el_04.jpg)
5. 5.00–5.13s · middle (x 36%–42%, y 51%–59%) · appears, instant · #1e1b1a · [crop](shots/shot_001_el_05.jpg)
6. 5.07–5.13s · top (x 38%–62%, y 8%–11%) · appears, instant · #2d281a · text “the beach” · [crop](shots/shot_001_el_06.jpg)
7. 5.07–5.13s · top right (x 69%–84%, y 11%–20%) · appears, instant · #50461e · [crop](shots/shot_001_el_07.jpg)

</details>

<details><summary>Motion #2 5.2–6.2s (dissolve in) · 1 events</summary>

![#2 5.2–6.2s (dissolve in)](shots/shot_002_strip.jpg)

- Ground #020106; other main colours #0d0c10 #302b23 #1b1918 #766b4f
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#2 5.2–6.2s (dissolve in)](shots/shot_002_elements.jpg)

- S1. never moves: shape / text block · x 73%–84%, y 10%–12% · #1e160d · [crop](shots/shot_002_st_01.jpg)
- S2. never moves: shape / text block · x 62%–86%, y 12%–25% · #201a12 · [crop](shots/shot_002_st_02.jpg)
- S3. never moves: shape / text block · x 52%–53%, y 34%–37% · #1a181c · [crop](shots/shot_002_st_03.jpg)
- S4. never moves: shape / text block · x 48%–51%, y 34%–38% · #1e1c20 · [crop](shots/shot_002_st_04.jpg)
- S5. never moves: shape / text block · x 3%–38%, y 50%–59% · #211d1b · [crop](shots/shot_002_st_05.jpg)
- S6. never moves: shape / text block · x 40%–89%, y 50%–59% · #231e1c · [crop](shots/shot_002_st_06.jpg)
- S7. never moves: shape / text block · x 38%–40%, y 55%–59% · #231d1b · [crop](shots/shot_002_st_07.jpg)
- Continuous layer: 3% of the frame moves through the whole shot (x 4%–96%, y 38%–59%), e.g. drifting gradients, particle flow, breathing glow
1. 6.00–6.13s · bottom (x 7%–91%, y 68%–74%) · changes, instant · #2f2c26 · text “They go to the beach, / enjoy / y incredible meals,” · [crop](shots/shot_002_el_01.jpg)

</details>

<details><summary>Motion #3 6.2–9.4s (dissolve in) · 5 events</summary>

![#3 6.2–9.4s (dissolve in)](shots/shot_003_strip.jpg)

- Ground #020106; other main colours #0d0c10 #dfdcd7 #d3b4be #86c4d4
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#3 6.2–9.4s (dissolve in)](shots/shot_003_elements.jpg)

- [crop L1](shots/shot_003_ly_01.jpg) [crop L2](shots/shot_003_ly_02.jpg) · Continuous layer: 10% of the frame moves through the whole shot (x 9%–91%, y 8%–72%), e.g. drifting gradients, particle flow, breathing glow
1. 6.30–6.37s · top (x 22%–84%, y 11%–41%) · changes, instant · #141216 · [crop](shots/shot_003_el_01.jpg)
2. 6.30–6.37s · middle (x 4%–96%, y 44%–59%) · changes, instant · #121014 · [crop](shots/shot_003_el_02.jpg)
3. 7.97–8.63s · top (x 7%–91%, y 19%–39%) · appears, slides rightward, linear · #ccc0c9 · [crop](shots/shot_003_el_03.jpg)
4. 9.23–9.37s · top (x 7%–93%, y 12%–42%) · disappears, instant · #bcbdc6 · [crop](shots/shot_003_el_04.jpg)
5. 9.30–9.37s · middle (x 31%–69%, y 44%–51%) · appears, instant · #343236 · [crop](shots/shot_003_el_05.jpg)

</details>

<details><summary>Motion #4 9.4–17.8s (dissolve in) · 7 events</summary>

![#4 9.4–17.8s (dissolve in)](shots/shot_004_strip.jpg)

- Ground #040409; other main colours #1b1714 #2b271c #3f3723 #564d2f
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#4 9.4–17.8s (dissolve in)](shots/shot_004_elements.jpg)

- [crop L1](shots/shot_004_ly_01.jpg) [crop L2](shots/shot_004_ly_02.jpg) · Continuous layer: 5% of the frame moves through the whole shot (x 9%–87%, y 34%–73%), e.g. drifting gradients, particle flow, breathing glow
1. 9.48–12.88s · top (x 7%–93%, y 6%–50%) · disappears, moves rightward, ease-in-out · #302f32 · text “O posts / Oposts / internal validation” · [crop](shots/shot_004_el_01.jpg)
2. 10.62–12.88s · middle (x 24%–73%, y 12%–57%) · disappears, moves downward, ease-in · #514f51 · text “O posts / Oposts / almost empty” · [crop](shots/shot_004_el_02.jpg)
3. 10.95–11.28s · middle left (x 0%–20%, y 39%–48%) · changes, moves rightward, ease-in-out · #0a080c · [crop](shots/shot_004_el_03.jpg)
4. 11.95–12.28s · middle right (x 78%–100%, y 39%–46%) · changes, moves rightward, linear · #0b090d · [crop](shots/shot_004_el_04.jpg)
5. 14.75–15.55s · middle (x 22%–91%, y 25%–59%) · changes, moves upward, ease-in-out · #383537 · text “almost empty” · [crop](shots/shot_004_el_05.jpg)
6. 16.02–17.75s · middle (x 4%–96%, y 9%–60%) · changes, moves upward, ease-in-out · #272219 · text “O posts / Oposts / almost empty” · [crop](shots/shot_004_el_06.jpg)
7. 17.22–17.75s · bottom right (x 51%–91%, y 68%–74%) · appears, ease-out · #a58e40 · text “yet their social media / looks almost empty. / suggests” · [crop](shots/shot_004_el_07.jpg)

</details>

<details><summary>Motion #5 17.8–26.4s (dissolve in) · 9 events</summary>

![#5 17.8–26.4s (dissolve in)](shots/shot_005_strip.jpg)

- Ground #020106; other main colours #0a0a0e #131418 #302622 #423933
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#5 17.8–26.4s (dissolve in)](shots/shot_005_elements.jpg)

- [crop L1](shots/shot_005_ly_01.jpg) [crop L2](shots/shot_005_ly_02.jpg) · Continuous layer: 6% of the frame moves through the whole shot (x 7%–93%, y 12%–72%), e.g. drifting gradients, particle flow, breathing glow
1. 17.90–17.97s · top (x 24%–76%, y 9%–13%) · disappears, instant · #1d1811 · text “to feel seen / keeps memories” · [crop](shots/shot_005_el_01.jpg)
2. 17.90–17.97s · middle (x 44%–56%, y 40%–57%) · disappears, instant · #282320 · [crop](shots/shot_005_el_02.jpg)
3. 21.83–26.37s · middle right (x 56%–80%, y 38%–49%) · appears, slides rightward, ease-in-out · #2b1e1a · [crop](shots/shot_005_el_03.jpg)
4. 23.50–26.37s · middle (x 4%–96%, y 15%–57%) · changes, moves rightward, ease-in-out · #291c17 · text “to feel seen / keeps memories” · [crop](shots/shot_005_el_04.jpg)
5. 24.77–26.23s · middle (x 7%–96%, y 59%–60%) · disappears, moves rightward, ease-in-out · #757273 · [crop](shots/shot_005_el_05.jpg)
6. 25.50–26.37s · middle (x 4%–84%, y 59%–60%) · disappears, moves rightward, ease-in-out · #a7a5a6 · [crop](shots/shot_005_el_06.jpg)
7. 25.77–26.17s · top (x 58%–71%, y 12%–16%) · disappears, moves leftward, ease-in-out · #6c6031 · [crop](shots/shot_005_el_07.jpg)
8. 25.77–26.37s · bottom (x 53%–78%, y 71%–74%) · disappears, ease-in-out · #ab9643 · text “people post / appreciated, / their memories” · [crop](shots/shot_005_el_08.jpg)
9. 26.23–26.37s · middle (x 40%–60%, y 60%–62%) · appears, instant · #4e4c50 · [crop](shots/shot_005_el_09.jpg)

</details>

<details><summary>Motion #6 26.4–30.1s (dissolve in) · 3 events</summary>

![#6 26.4–30.1s (dissolve in)](shots/shot_006_strip.jpg)

- Ground #020106; other main colours #0d0a0d #37241e #4f3526 #221714
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#6 26.4–30.1s (dissolve in)](shots/shot_006_elements.jpg)

- S1. never moves: shape / text block · x 14%–33%, y 28%–45% · #251a16 · [crop](shots/shot_006_st_01.jpg)
- S2. never moves: shape / text block · x 67%–85%, y 29%–45% · #251a15 · [crop](shots/shot_006_st_02.jpg)
- [crop L1](shots/shot_006_ly_01.jpg) [crop L2](shots/shot_006_ly_02.jpg) · Continuous layer: 9% of the frame moves through the whole shot (x 4%–96%, y 5%–73%), e.g. drifting gradients, particle flow, breathing glow
1. 28.83–30.03s · top (x 27%–76%, y 21%–42%) · changes, scales up, ease-in · #2f2019 · [crop](shots/shot_006_el_01.jpg)
2. 29.50–30.03s · top (x 20%–80%, y 12%–20%) · appears, scales up, linear · #170f0c · text “STILL SPECIAL” · [crop](shots/shot_006_el_02.jpg)
3. 29.70–30.03s · bottom (x 44%–73%, y 69%–74%) · appears, slides rightward, ease-in-out · #a58c3a · text “They don't need likes / to prove a moment / special.” · [crop](shots/shot_006_el_03.jpg)

</details>

<details><summary>Motion #7 30.1–41.1s (dissolve in) · 12 events</summary>

![#7 30.1–41.1s (dissolve in)](shots/shot_007_strip.jpg)

- Ground #020106; other main colours #0a0a0e #151519 #262926 #4c4846
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#7 30.1–41.1s (dissolve in)](shots/shot_007_elements.jpg)

- S1. never moves: shape / text block · x 27%–31%, y 32%–35% · #1a1e1c · [crop](shots/shot_007_st_01.jpg)
- S2. never moves: shape / text block · x 78%–83%, y 39%–46% · #181c1a · [crop](shots/shot_007_st_02.jpg)
- S3. never moves: shape / text block · x 17%–20%, y 40%–46% · #171b19 · [crop](shots/shot_007_st_03.jpg)
- [crop L1](shots/shot_007_ly_01.jpg) [crop L2](shots/shot_007_ly_02.jpg) · Continuous layer: 4% of the frame moves through the whole shot (x 7%–93%, y 10%–72%), e.g. drifting gradients, particle flow, breathing glow
1. 30.15–30.22s · top (x 22%–93%, y 4%–19%) · disappears, instant · #2b2417 · text “privacy / away from the noise / INSECURITY?” · [crop](shots/shot_007_el_01.jpg)
2. 30.15–30.22s · middle (x 2%–98%, y 26%–51%) · changes, instant · #141216 · text “omg / look! / bb+” · [crop](shots/shot_007_el_02.jpg)
3. 31.28–40.42s · bottom left (x 16%–36%, y 68%–74%) · appears, unfolds rightward (draw-on / grow / wipe), ease-out · #91833f · text “By staying” · [crop](shots/shot_007_el_03.jpg)
4. 34.68–36.28s · middle (x 24%–73%, y 21%–57%) · changes, moves downward, linear · #888484 · text “divg / omg / look!” · [crop](shots/shot_007_el_04.jpg)
5. 37.42–41.08s · middle (x 44%–56%, y 34%–55%) · appears, linear · #364235 · [crop](shots/shot_007_el_05.jpg)
6. 38.08–40.02s · top (x 24%–78%, y 10%–18%) · disappears, linear · #451a1f · text “privacy / away from the noise / INSECURITY?” · [crop](shots/shot_007_el_06.jpg)
7. 38.55–40.08s · top (x 29%–73%, y 9%–16%) · disappears, scales up, ease-in-out · #5e1f25 · text “privacy / away from the noise / INSECURITY?” · [crop](shots/shot_007_el_07.jpg)
8. 39.42–40.08s · top (x 22%–78%, y 9%–16%) · disappears, moves rightward, ease-in · #591f25 · text “privacy / away from the noise / INSECURITY?” · [crop](shots/shot_007_el_08.jpg)
9. 39.48–41.08s · middle (x 4%–96%, y 59%–66%) · appears, unfolds downward (draw-on / grow / wipe), ease-in · #191e19 · [crop](shots/shot_007_el_09.jpg)
10. 40.42–41.08s · middle (x 20%–80%, y 29%–58%) · changes, moves rightward, ease-in-out · #252d26 · text “look! / bb+ / +99” · [crop](shots/shot_007_el_10.jpg)
11. 40.62–41.08s · top (x 36%–64%, y 10%–16%) · appears, linear · #4a6446 · text “privacy / away from the noise / INSECURITY?” · [crop](shots/shot_007_el_11.jpg)
12. 40.68–41.02s · bottom (x 47%–69%, y 71%–74%) · appears, slides rightward, ease-in-out · #97893d · text “Privacy / another reason. / is another reason.” · [crop](shots/shot_007_el_12.jpg)

</details>

<details><summary>Motion #8 41.1–51.6s (dissolve in) · 11 events</summary>

![#8 41.1–51.6s (dissolve in)](shots/shot_008_strip.jpg)

- Ground #020106; other main colours #0d0c10 #2b1f19 #473225 #625242
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#8 41.1–51.6s (dissolve in)](shots/shot_008_elements.jpg)

- S1. never moves: shape / text block · x 56%–62%, y 35%–39% · #271e1c · [crop](shots/shot_008_st_01.jpg)
- [crop L1](shots/shot_008_ly_01.jpg) [crop L2](shots/shot_008_ly_02.jpg) · Continuous layer: 6% of the frame moves through the whole shot (x 11%–91%, y 10%–72%), e.g. drifting gradients, particle flow, breathing glow
1. 41.22–41.88s · middle (x 24%–73%, y 31%–66%) · changes, moves upward, ease-out · #110f13 · text “experience” · [crop](shots/shot_008_el_01.jpg)
2. 42.15–50.28s · bottom right (x 73%–96%, y 68%–74%) · appears, slides leftward, ease-in-out · #757170 · text “out. / there.” · [crop](shots/shot_008_el_02.jpg)
3. 42.95–44.62s · top (x 13%–89%, y 26%–36%) · disappears, moves rightward, ease-in-out · #6f6d6d · text “haha, and then...” · [crop](shots/shot_008_el_03.jpg)
4. 43.88–47.02s · middle (x 22%–76%, y 31%–54%) · disappears, moves rightward, ease-in-out · #141115 · text “experience / photo” · [crop](shots/shot_008_el_04.jpg)
5. 44.88–47.02s · top left (x 22%–38%, y 25%–31%) · disappears, ease-in-out · #272534 · [crop](shots/shot_008_el_05.jpg)
6. 45.35–47.02s · top (x 42%–78%, y 20%–26%) · changes, ease-in-out · #201e22 · text “no way!” · [crop](shots/shot_008_el_06.jpg)
7. 45.75–47.02s · middle (x 24%–67%, y 30%–57%) · disappears, moves downward, ease-in-out · #110f13 · text “experience / haha, and then...” · [crop](shots/shot_008_el_07.jpg)
8. 46.08–47.02s · top (x 36%–93%, y 8%–26%) · disappears, moves upward, ease-in-out · #57493a · text “conversation / no way! / story” · [crop](shots/shot_008_el_08.jpg)
9. 46.75–51.48s · middle (x 20%–84%, y 29%–64%) · changes, unfolds downward (draw-on / grow / wipe), ease-in-out · #3e291e · text “experience / photo / haha, and then...” · [crop](shots/shot_008_el_09.jpg)
10. 47.22–51.48s · top (x 40%–67%, y 11%–15%) · appears, slides rightward, ease-out · #756631 · text “not missing out / actually there.” · [crop](shots/shot_008_el_10.jpg)
11. 48.02–51.55s · middle (x 4%–96%, y 38%–60%) · changes, linear · #59462a · text “experience / photo” · [crop](shots/shot_008_el_11.jpg)

</details>

## Shot list

| # | Time | Length | Base picture | Material | Overlays | Camera | Picture | Remake |
|---|---|---|---|---|---|---|---|---|
| 1 | 00:00.000 | 5.20s | code / template render 92% | rendered by the creator | — | static | Black stage. Hook: handwritten caption '… | code render · Part 1 |
| 2 | 00:05.200 | 1.03s | code / template render 89% | rendered by the creator | — | static | Dissolve bridge (1.0s): the beach scene … | code render · Part 1 |
| 3 | 00:06.233 | 3.18s | code / template render 91% | rendered by the creator | — | static | Beach figure at a table line with a stea… | code render · Part 1 |
| 4 | 00:09.417 | 8.42s | code / template render 91% | rendered by the creator | — | static | The phone card returns large in centre (… | code render · Part 1 |
| 5 | 00:17.833 | 8.60s | code / template render 92% | rendered by the creator | — | static (subject moves) | Split composition: left, the figure hold… | code render · Part 1 |
| 6 | 00:26.433 | 3.65s | code / template render 91% | rendered by the creator | static sticker | static | Two stick figures stand together on the … | code render · Part 1 |
| 7 | 00:30.083 | 11.07s | code / template render 92% | rendered by the creator | static sticker | static | Beach scene fades; a lone figure stands … | code render · Part 1 |
| 8 | 00:41.150 | 10.45s | code / template render 90% | rendered by the creator | static sticker | static | Payoff. The peace-circles figure holds (… | code render · Part 1 |

## Open questions

- music source to confirm: leaning stock library music (52%). Check the music tag on the original Douyin / Xiaohongshu / TikTok post: a song title → existing track; "original sound - @creator" → uploaded by the creator (for music videos, usually an AI song)
- voice source to confirm: leaning to confirm (43%)

## Appendix

### Shot by shot

Evidence, probabilities, text tracks and prompts per shot. Folded by default.

<details><summary>#1 00:00.000–00:05.200 · code / template render</summary>

![shot_001](shots/shot_001.jpg)

- Probabilities: code / template render 72%, 2D animation 16%, 3D render 5%（fused_agent）
- Material: rendered by the creator
- 50% of adjacent frames are exact duplicates, only local elements move (typical of template / motion-graphics animation, or a hold with local motion)
- On a dark ground the lit part is almost all fine dots / thin lines (only 29% of lit pixels shade gently, 15 bright peaks per 100 lit pixels): particle / point-cloud / wireframe graphics, not a shaded photo, 3D surface or AI picture
- The picture is smooth colour gradients with almost no material texture (3% fine-texture pixels; footage, AI and 3D renders keep fabric / skin / noise texture): vector / gradient graphics drawn by code
- Rendered texture: 81% flat colour blocks, 95% of pixels use only 4 colours, 35% axis-aligned edges
- 97% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- Duplicate frames follow a 24→60 pattern (50%, period 1): a 24/25fps source transcoded up, typical of AI-generated video, 3D / animation renders or cinema footage
- [spideyyy-agent review] White hand-drawn line art on pure black: a phone-shaped profile card with grey avatar circle, empty 3x3 grid, red '0 posts' label, floating '?' marks; stick figure appears only at the end
- [spideyyy-agent review] Flat colour, 4-colour palette, no material texture, no noise, no deformation or flicker across the 4 sheet frames
- Picture: Black stage. Hook: handwritten caption 'Have you ever noticed someone who never posts their photos online?' (key words turn yellow + underlined one at a time as spoken). A hand-drawn white-outline phone profile card fades in centre: grey avatar circle, empty dashed 3x3 photo grid, '0 posts' in grey then red, yellow 'never posts' label below, small '?' marks floating. At 5.0s it dissolves to a beach scene: white stick figure standing on a sand bar, wavy sea lines, pale yellow sun with soft glow top-right, small yellow 'the beach' label. Static camera throughout; only the drawn elements move (fade/slide in).
- Text track (text in the picture/bottom): Have you ever noticed / someone who never posts / their photos online? / They 9o to the beach,
- Text track (text in the picture/middle): never posts
- Text track (text in the picture/top): O posts / Oposts
- Text track (text in the picture/top): the beach
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#2 00:05.200–00:06.233 · code / template render</summary>

![shot_002](shots/shot_002.jpg)

- Probabilities: code / template render 65%, 2D animation 18%, 3D render 7%（fused_agent）
- Material: rendered by the creator
- Rendered texture: 71% flat colour blocks, 95% of pixels use only 12 colours, 29% axis-aligned edges
- 96% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- [spideyyy-agent review] Same beach drawing as the end of shot 1 and start of shot 3 — this 1.0s piece is a dissolve bridge, not a new scene
- [spideyyy-agent review] Identical flat vector style: white stick figure, wavy sea lines, yellow sun with radial glow, brown sand bar
- [spideyyy-agent review] Caption word-highlight moves 'go' -> 'beach' (yellow + underline) in sync with the voice
- Picture: Dissolve bridge (1.0s): the beach scene holds — white stick figure on the sand bar, wavy sea lines, yellow sun with glow. Bottom caption 'They go to the beach,' with the highlighted word moving from 'go' to 'beach' (yellow + underline). Ends dissolving into the dinner-table scene. No camera move; only the caption highlight changes.
- Text track (text in the picture/bottom): They go to the beach, / enjoy
- Text track (text in the picture/middle): y incredible meals,
- Text track (text in the picture/top): the beach / inctertibieameals
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#3 00:06.233–00:09.417 · code / template render</summary>

![shot_003](shots/shot_003.jpg)

- Probabilities: code / template render 71%, 2D animation 16%, 3D render 4%（fused_agent）
- Material: rendered by the creator
- 52% of adjacent frames are exact duplicates, only local elements move (typical of template / motion-graphics animation, or a hold with local motion)
- The picture is smooth colour gradients with almost no material texture (2% fine-texture pixels; footage, AI and 3D renders keep fabric / skin / noise texture): vector / gradient graphics drawn by code
- Rendered texture: 82% flat colour blocks, 95% of pixels use only 4 colours, 25% axis-aligned edges
- 98% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- Duplicate frames follow a 24→60 pattern (52%, period 1): a 24/25fps source transcoded up, typical of AI-generated video, 3D / animation renders or cinema footage
- [spideyyy-agent review] Same flat vector style: stick figure + steaming plate on a horizontal table line, then flat-colour polaroid photos (blue sun, pink heart, green mountain) slide in
- [spideyyy-agent review] Polaroids are flat colour blocks with white borders — drawn mockups, not real photos; geometry stable, no flicker
- [spideyyy-agent review] Caption highlight moves 'enjoy' -> 'incredible' -> 'full' as the voice speaks
- Picture: Beach figure at a table line with a steaming plate ('enjoy incredible meals,'). The plate scene dissolves into three flat-colour polaroid photos sliding in (blue with yellow sun, pink with red heart, green mountain) as the caption says 'and live a full life,'. Small pink 'incredible meals' / yellow 'a full life' labels float top. Ends dissolving to the phone card. Static camera; elements slide/fade in.
- Text track (text in the picture/bottom): enjoy incredible meals,
- Text track (text in the picture/middle): and live a full life,
- Text track (text in the picture/top): incredible meals / a full life
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#4 00:09.417–00:17.833 · code / template render</summary>

![shot_004](shots/shot_004.jpg)

- Probabilities: code / template render 71%, 2D animation 16%, 3D render 4%（fused_agent）
- Material: rendered by the creator
- On a dark ground the lit part is almost all fine dots / thin lines (only 29% of lit pixels shade gently, 15 bright peaks per 100 lit pixels): particle / point-cloud / wireframe graphics, not a shaded photo, 3D surface or AI picture
- The picture is smooth colour gradients with almost no material texture (2% fine-texture pixels; footage, AI and 3D renders keep fabric / skin / noise texture): vector / gradient graphics drawn by code
- Rendered texture: 81% flat colour blocks, 95% of pixels use only 4 colours, 33% axis-aligned edges
- 98% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- [spideyyy-agent review] Phone profile card again (same drawn asset as shot 1) with '0 posts' and empty grid; 'almost empty' yellow label pops in below it
- [spideyyy-agent review] Second half: stick figure holding a phone with a red heart floating out of it on a dashed line — all flat vector line art, stable geometry
- [spideyyy-agent review] No texture, no noise, 4-colour palette; the two 'stickers' the tool found here are false positives (plain black background regions, see packaging)
- Picture: The phone card returns large in centre ('0 posts', empty grid) with the caption 'yet their social media looks almost empty.' and a yellow 'almost empty' label popping in. At ~15s it cross-dissolves to a stick figure on a ground line holding a phone; a red heart floats up from the phone on a dashed line. Caption: 'Psychology suggests this can be linked to internal validation.' Static camera; card scales/fades, heart drifts up.
- Text track (text in the picture/bottom): yet their social media / looks almost empty. / Psychology / suggests
- Text track (text in the picture/middle): almost empty
- Text track (text in the picture/middle): this can be linked / to internal validation.
- Text track (text in the picture/top): O posts / Oposts
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#5 00:17.833–00:26.433 · code / template render</summary>

![shot_005](shots/shot_005.jpg)

- Probabilities: code / template render 68%, 2D animation 18%, 3D render 5%（fused_agent）
- Material: rendered by the creator
- The picture is smooth colour gradients with almost no material texture (3% fine-texture pixels; footage, AI and 3D renders keep fabric / skin / noise texture): vector / gradient graphics drawn by code
- Rendered texture: 80% flat colour blocks, 95% of pixels use only 4 colours, 34% axis-aligned edges
- 97% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- [spideyyy-agent review] Stick figure with phone, pink/red hearts floating up in a column — simple keyframed drift, identical heart shapes, no deformation
- [spideyyy-agent review] Second figure opens a brown memory box with a yellow square clasp; a small photo icon floats top-right; all flat vector shapes
- [spideyyy-agent review] A dashed vertical line divides the two halves of the frame — a deliberate graphic-composition device, not a filmed element
- Picture: Split composition: left, the figure holds a phone as pink and red hearts float up in a column ('to feel seen' label top-left in pink); a dashed vertical line divides the frame. Right, a second figure opens a brown memory box with a yellow clasp ('others are perfectly happy keeping their memories to themselves.'), a small photo icon floating top-right. Ends dissolving to the two figures at the beach under the orange sun. Static camera; hearts drift up, box lid opens.
- Text track (text in the picture/bottom): people post / While some people / epost / appreciated,
- Text track (text in the picture/middle): to internal validation. / While some / to feel seen / and
- Text track (text in the picture/top): to feel seen / keeps memories
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#6 00:26.433–00:30.083 · code / template render + code / editor overlays (static sticker)</summary>

![shot_006](shots/shot_006.jpg)

- Probabilities: code / template render 59%, 2D animation 20%, 3D render 12%（fused_agent）
- Material: rendered by the creator
- Rendered texture: 60% flat colour blocks, 95% of pixels use only 13 colours, 26% axis-aligned edges
- [spideyyy-agent review] Two identical white stick figures under a large flat orange sun with a soft radial glow — the glow is a flat 2D radial gradient, not 3D shading; that gradient is what pushed the tool toward cg_3d (31%) and dropped confidence to 47%
- [spideyyy-agent review] Wavy sea lines, sand bar, '0 likes' pill top-right, 'STILL SPECIAL' stamp top-right at the end — all flat vector shapes with stable geometry across all 4 sheet frames
- [spideyyy-agent review] Caption highlight moves 'They' -> 'likes' -> 'a moment' -> 'special.' word by word; no deformation, no flicker, no texture anywhere
- Picture: Two stick figures stand together on the beach under the big orange sun (warm glow), wavy sea lines behind them. '0 likes' pill sits top-right throughout. Bottom caption: 'They don't need likes to prove a moment was special.' with the yellow underlined highlight travelling word to word. At the end a yellow 'STILL SPECIAL' stamp pops in top-right. Static camera; only caption highlight, stamp pop and a slow sun-glow pulse move.
- Text track (text in the picture/bottom): They don't need likes / to prove a moment / was / special.
- Text track (text in the picture/middle): They don't need likes
- Text track (text in the picture/top): o likes / O likes / 0 likes / Olikes
- Text track (text in the picture/top): STILL SPECIAL
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#7 00:30.083–00:41.150 · code / template render + code / editor overlays (static sticker)</summary>

![shot_007](shots/shot_007.jpg)

- Probabilities: code / template render 72%, 2D animation 16%, 3D render 4%（fused_agent）
- Material: rendered by the creator
- On a dark ground the lit part is almost all fine dots / thin lines (only 21% of lit pixels shade gently, 16 bright peaks per 100 lit pixels): particle / point-cloud / wireframe graphics, not a shaded photo, 3D surface or AI picture
- The picture is smooth colour gradients with almost no material texture (2% fine-texture pixels; footage, AI and 3D renders keep fabric / skin / noise texture): vector / gradient graphics drawn by code
- Rendered texture: 83% flat colour blocks, 95% of pixels use only 4 colours, 35% axis-aligned edges
- 97% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- [spideyyy-agent review] Longest shot (11.1s): beach fades out, single figure on a ground line, then a phone-notification cluster (chat bubbles 'omg', 'look!', 'bb+', '+99', 'dings') pops in mid-frame — all drawn vector bubbles
- [spideyyy-agent review] Finale image: figure inside green concentric circles (radiating 'peace' rings) with a green 'peace' label top — flat vector rings, no 3D
- [spideyyy-agent review] Red 'INSECURITY?' styled text pops in mid-shot as the counter-point, then the green peace image replaces it — deliberate colour coding (red doubt vs green calm)
- Picture: Beach scene fades; a lone figure stands on a ground line. Caption: 'Privacy is another reason. By staying off the screen, they keep their lives away from the noise of social media.' Mid-shot a cluster of drawn phone-notification bubbles pops in ('omg', 'look!', 'bb+', '+99'). Then the counter-point: red 'INSECURITY?' styled text pops in ('It's not always insecurity. Sometimes, it's peace.') and the frame resolves to the figure inside green concentric radiating circles with a green 'peace' label. Static camera; bubbles pop, circles radiate gently.
- Text track (text in the picture/bottom): Privacy / another reason. / is another reason. / By staying
- Text track (text in the picture/middle): divg / omg / look! / dings
- Text track (text in the picture/middle): bb+ / look! / +99
- Text track (text in the picture/middle): from the noise / of social media. / It's not always
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#8 00:41.150–00:51.600 · code / template render + code / editor overlays (static sticker)</summary>

![shot_008](shots/shot_008.jpg)

- Probabilities: code / template render 66%, 2D animation 19%, 3D render 5%（fused_agent）
- Material: rendered by the creator
- On a dark ground the lit part is almost all fine dots / thin lines (only 30% of lit pixels shade gently, 13 bright peaks per 100 lit pixels): particle / point-cloud / wireframe graphics, not a shaded photo, 3D surface or AI picture
- The picture is smooth colour gradients with almost no material texture (3% fine-texture pixels; footage, AI and 3D renders keep fabric / skin / noise texture): vector / gradient graphics drawn by code
- Rendered texture: 75% flat colour blocks, 95% of pixels use only 5 colours, 28% axis-aligned edges
- 96% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- [spideyyy-agent review] Finale: figure in green peace circles, then two figures facing each other with speech bubbles ('haha, and then...', 'no way!'), then four figures around an orange campfire (triangle flame + glow) under small white stars
- [spideyyy-agent review] Campfire flame is a flat orange triangle with a radial glow — same 2D gradient treatment as the sun in shot 6, not 3D
- [spideyyy-agent review] All figures identical white line construction; geometry stable across frames; caption highlight moves 'and' -> 'out.' -> 'actually there.'
- Picture: Payoff. The peace-circles figure holds ('it's peace.'), then two figures face each other chatting with speech bubbles ('and the conversation more than the photo, more than the story.'). Final image: four stick figures around an orange campfire under a starry black sky ('They're not missing out. They're actually there.') — the campfire glow warms the frame, the only warm light besides the sun. Static camera; figures fade/slide in, flame flickers gently (glow pulse).
- Text track (text in the picture/bottom): They value the experience / than the photo / more / than the photo,
- Text track (text in the picture/middle): experience / photo
- Text track (text in the picture/middle): and the conversation / there.
- Text track (text in the picture/middle): haha, and then... / no way!
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

### Metadata clues

- Encoder: `Lavf62.12.102`

### Notes

- Deterministic forensics is reliable on motion, whole-frame pan/zoom, rendered texture and 24→30 fps conversion; telling live action from AI from 3D relies on the VLM and human review.
- Platform transcoding usually strips metadata; missing metadata proves nothing.
- The full data is in `breakdown.json`; agents read the compact view with `rea-video summary`.

## Appendix: Whisper transcript (agent-added, not tool output)

Whisper-small (faster-whisper, int8, CPU) on `stems/original.wav` (16 kHz mono, extracted from the source with ffmpeg; `--no-stems` was used for decompose, so no separated vocals/music stems exist). Language: en, prob 1.0. Matches the OCR subtitle timeline almost exactly — the narration below is confirmed by two independent reads.

- [0.0–3.8] Have you ever noticed someone who never posts their photos online?
- [4.9–9.1] They go to the beach, enjoy incredible meals and live a full life,
- [9.2–12.4] yet their social media looks almost empty.
- [13.6–17.8] Psychology suggests this can be linked to internal validation.
- [18.3–21.5] While some people post to feel seen and appreciated,
- [22.0–25.8] others are perfectly happy keeping their memories to themselves.
- [26.4–30.1] They don't need likes to prove a moment was special.
- [30.4–32.2] Privacy is another reason.
- [32.5–33.8] By staying off the screen,
- [34.0–37.3] they keep their lives away from the noise of social media.
- [37.7–40.9] It's not always insecurity, sometimes it's peace.
- [41.4–44.2] They value the experience more than the photo
- [44.2–46.9] and the conversation more than the story.
- [47.2–49.7] They're not missing out, they're actually there.

Full text + word timings: `whisper-transcript.txt` (segment timings only — the script prints segments, not per-word times; word-level sync comes from the OCR caption-highlight timings in the packaging timeline).

## Appendix: visual-review notes (agent-added)

- Shot 6's low tool confidence (47%, runner-up cg_3d 31%) is resolved: the orange sun's soft radial glow is a flat 2D gradient, not 3D shading. After review it is code_render 91%.
- The tool's two "stickers" (packaging/sticker_01.jpg, sticker_02.jpg, 12.7–17.7s) are false positives — the crops are plain black background beside the phone card. There are no stickers, GIFs or emojis in this video. The verdict line "stickers / GIFs ×3" counts the three `missed` items I filed (the 'STILL SPECIAL' stamp, red 'INSECURITY?' text, mirrored caption flip) — all three are drawn text, not overlay assets.
- Voice source stays "to confirm": tool splits TTS 43% / human recording 43%. Nothing in the audio settles it; the calm, even, ~126 Hz male delivery is consistent with either a human narrator or a good TTS voice.
