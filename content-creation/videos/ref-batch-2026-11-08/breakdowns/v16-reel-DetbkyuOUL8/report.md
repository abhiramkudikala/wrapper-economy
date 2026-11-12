# Video breakdown: reel-DetbkyuOUL8.mp4

**Verdict**: Mixed production: live action 38% + AI-generated video 26% + code / template render 26% + 3D render 10%; overlays: styled text, text labels, subtitles (composited in code / an editor); real material used: live footage (15.2s); audio: voice + music 83.4BPM (stock library music) + 27 sound effects; packaging: 40 subtitle lines, styled text ×1, title ×8, text labels ×9, 24 sound effects land on text / sticker pops

- 39.733s · 720×1280 · 30.0fps · 9:16; 13 shots, 3.06s average; transitions: cut×12
- Confidence (duration-weighted) 61%; decided by: deterministic forensics + agent image review; spideyyy-agent reviewed 13/13 shots by eye; merged into the verdict
- Remake: 3 AI video shots + 4 3D render shots → 7 generation units, 7 Seedance 2.5 calls; live action 4 shots → 4 scenes, 4 camera setups; code render / screen capture 2 shots → 1 code project (see “Remake plan”)
- ⚠️ 9 open questions, see “Open questions” first: Shot #1 (0.0–2.7s): AI or live action, to confirm: only a sharpness rhythm, no d…

<!--mix-->

| Base picture | Duration | Share |
|---|---|---|
| live action | 15.17s | 38% |
| AI-generated video | 10.2s | 26% |
| code / template render | 10.2s | 26% |
| 3D render | 4.17s | 10% |

![storyboard](storyboard.jpg)

## Content and structure

- No whole-video summary (needs the VLM or an agent watching the full video); subtitle text is under “Packaging layer”

## Cast, scenes and props

For the remake, give every character one reference image (`@image`) used across all generation units and copy the look below into the first-frame prompts, so the character stays the same from shot to shot.

| Id | Name | Kind | Look | Role | Voice | Shots |
|---|---|---|---|---|---|---|
| A | William Addis | other | White-haired elderly man, 3-piece dark suit, 1780s England | The inventor — imprisoned in 1780, invents the toothbrush from bone and bristles | Voiceover only (TTS-style male narration, f0 median ~199 Hz) | — |
| B | Modern man brushing teeth | other | Young man, white vest, bathroom | Punchline — the modern everyday user | none | — |
| C | Hands with bone | other | Older male hands, dark suit cuffs | Demonstrates drilling the bone and inserting bristles | none | — |

**Scenes**

| Scene | Where | When | Set / light | Shots |
|---|---|---|---|---|
| S1 | 19th-century inventor's laboratory (AI image) | 1780s | Warm amber, shelves of bottles, brass instruments | — |
| S2 | English jail — cell, bars, prison yard (AI/render) | 1780 | Dark brick, volumetric light shafts, desaturated | — |
| S3 | Dark wood tabletop (top-down demo) | 1780 | Low-key, dark wood, hands + bone | — |
| S4 | Graph-paper graphic stage (orange / white) | n/a (editorial) | Flat paper, polaroids, torn paper, ribbon banner | — |
| S5 | Black card world (kinetic type + chart) | n/a (editorial) | Pure black, bright multicolour type, dotted chart | — |
| S6 | Modern bathroom (real stock) | present day | Bright, wide-angle, blue/white | — |

**Props / products / logos**

- Bone toothbrush (the invention): Small bone with drilled holes + animal bristles; 3D model in shot 2, prop in shot 5
- Wooden toothbrushes (mass-produced): Four wooden toothbrushes with branded handles on graph paper
- Modern blue toothbrush: Used by the stock actor in the punchline
- Polaroid photos of William Addis: Shot 3 uses a real archival portrait; shot 12 reuses the AI Addis face
- Jail bars / iron gates: Render plate + foreground overlay that slides open in shot 6

## Sound

![audio](audio.png)

- loudness -15.6 dBFS, peak -0.7 dBFS; sound runs across cuts, laid in post as one bed (background changes 7.1dB at cuts vs 6.8dB within shots)
- Sources: Video type: voice-over / talking head + music → voice: TTS voice-over (leaning, to confirm); music: stock library music; SFX: added in post from an SFX library / editor (leaning, to confirm)

**Voice**

- 68% of the duration; pitch about 198.6Hz (gender unclear)
- Source: to confirm (tts 43%, human_recording 43%, ai_video_native 14%)
- Remake: capsule-cinema DoubaoTTSTool / UniversalTTSTool (or a MiniMax cloned voice); use duration-controlled TTS when it must fit the original time window

**Music**

- Tempo: 83.4 BPM (or 41.7/166.7); key F major (confidence 0.893); 40% of the duration (0.0–39.0s); section changes at 4.5s, 26.5s, 30.5s; ending: ends_early
- Cuts vs beat: 0% of cuts land on a beat (chance: about 8%)
- Source: stock library music (existing_library 60%, ai_generated 20%, popular_song 20%)
  - The music is a bed under the picture: in a regular video the bed usually comes from a stock library (prior)
  - The voice is speech / narration, not singing (sustained-pitch ratio 0.12): a regular "voice-over + music bed" video
  - How to confirm: Check the music tag on the original Douyin / Xiaohongshu / TikTok post: a song title → existing track; "original sound - @creator" → uploaded by the creator (for music videos, usually an AI song)
  - How to confirm: Run it through Shazam / ACRCloud or another song-ID service: a hit means an existing song
- Remake: The original track leans stock library music: search a library by BPM / mood / key for a similar track, or generate a royalty-free track in a similar style with AI

**Sound effects** (27)

<details><summary>all 27 sound effects</summary>

| Time | Type | Description | On screen | Basis |
|---|---|---|---|---|
| 5.48s | ding | text label "1780" appears | title "1780" appears | deterministic_anchored |
| 6.94s | whoosh | text label "William Addis" appears | text label "William Addis" appears | deterministic_anchored |
| 11.69s | whoosh | — | — | signal candidate (low confidence) |
| 12.52s | whoosh | — | subtitle "small" appears | signal candidate (low confidence) |
| 13.60s | whoosh | text label "drilled" appears | subtitle "drilled" appears | deterministic_anchored |
| 14.38s | whoosh | text label "V" appears | subtitle "V" appears | deterministic_anchored |
| 15.55s | ding | text label "animal" appears | subtitle "animal" appears | deterministic_anchored |
| 18.98s | ding | text label "inproved" appears | subtitle "inproved" appears | deterministic_anchored |
| 19.57s | ding | text label "design and" appears | subtitle "design and" appears | deterministic_anchored |
| 19.92s | whoosh | text label "producingtoodras" appears | subtitle "producingtoodras" appears | deterministic_anchored |
| 20.55s | ding | text label "toothbrushes" appears | subtitle "toothbrushes" appears | deterministic_anchored |
| 21.94s | pop | text label "HIS SIMO" appears | title "HIS SIMO" appears | deterministic_anchored |
| 22.49s | ding | text label "HIS SIMPLE IDEA" appears | title "HIS SIMPLE IDEA" appears | deterministic_anchored |
| 23.13s | ding | text label "EVENTUALLY" appears | title "EVENTUALLY" appears | deterministic_anchored |
| 24.09s | ding | text label "BILLIONS" appears | title "BILLIONS" appears | deterministic_anchored |
| 28.97s | ding | — | — | signal candidate (low confidence) |
| 31.59s | pop | — | — | signal candidate (low confidence) |
| 31.98s | ding | — | subtitle "William Addis" appears | signal candidate (low confidence) |
| 32.62s | whoosh | text label "Then has" appears | subtitle "Then has" appears | deterministic_anchored |
| 32.98s | ding | text label "There has" appears | subtitle "There has" appears | deterministic_anchored |
| 34.04s | whoosh | text label "techniques" appears | subtitle "techniques" appears | deterministic_anchored |
| 34.46s | whoosh | text label "easier" appears | subtitle "easier" appears | deterministic_anchored |
| 35.94s | ding | text label "can" appears | subtitle "can" appears | deterministic_anchored |
| 36.56s | ding | text label "the" appears | subtitle "the" appears | deterministic_anchored |
| 36.83s | pop | text label "actual" appears | subtitle "actual" appears | deterministic_anchored |
| 38.43s | pop | text label "a" appears | subtitle "a" appears | deterministic_anchored |
| 39.09s | pop | — | text label "Q" appears | signal candidate (low confidence) |

</details>

- Source: added in post from an SFX library / editor (library_editor 57%, ai_native 29%, live_sync 14%)
  - Cartoon SFX in 3D / animated videos are also often procedurally synthesised or added from a library (e.g. the capsule-cinema plush recipe synthesises them)
- Remake: Place by timestamp: capsule-cinema SoundEffectsTool / an SFX library, or synthesise procedurally like the plush recipe (pitched to the music key)

## Camera, lighting and editing

- Visual style: Retro archival-inspired motion piece: one consistent AI-generated historical character (William Addis, white-haired older man in a 3-piece suit) + one real archival portrait + one real modern stock ac
- Framing: shot size full-frame graphic 87%, close-up 13%; camera angle eye level; subject is the in-focus region (no face; shot size is an estimate)
- Camera: fixed camera (tripod / mount / on the desk) 53%, handheld 34%, moving camera (gimbal / handheld pan) 13%; typical move pull-out
- Lighting: soft frontal light (flat light). Key light frontal (from the camera side; both sides of the subject about equally bright), at subject height; lighting ratio about 1.1:1 (0.2 stops); soft light (wide lit-to-shadow ramp); colour temperature cool (daylight / cool-white LED); background slightly soft
- Grade: dark and desaturated (cinematic); low saturation, normal contrast, normal blacks, overall cool
- Editing: 18.1 cuts per minute, 3.79s average live-action shot; 4 camera set-up(s) / location(s); 0 jump cut(s) and 0 punch-in(s) within the same set-up; inserts (screenshots / screen recordings / cards / stock) take 62%
- Format: tabletop / object shoot (face as subject 13%, objects / hands as subject 87%, handheld 47%); image readers: 9:16 vertical, 720x1280, 30fps, 39.7s. Instagram reel posted 20/10/2026, 2,495 likes, 23 comments. Creator brand: EarnEdits.com.

**Shooting plan for the remake**

1. Format: tabletop / object shoot
2. Framing: mostly full-frame graphic, eye level
3. Camera: fixed camera (tripod / mount / on the desk) 53%, handheld 34%, moving camera (gimbal / handheld pan) 13%; typical move pull-out
4. Lighting: soft frontal light (flat light) — a large source from the camera side, almost no shadow on the subject: facing a window, a ring light, or a big softbox behind the camera
5. Editing: 18.1 cuts per minute, 3.79s average live-action shot; 4 camera set-up(s) / location(s); 0 jump cut(s) and 0 punch-in(s) within the same set-up; inserts (screenshots / screen recordings / cards / stock) take 62%

Gear:
- one large soft light straight above the desk / behind the camera (or two, symmetrical at 45°)
- white desk or white cards to bounce; shadows go lighter
- Note: background slightly soft

<details><summary>Per-item measurements and image readings (17)</summary>

| Aspect | Item | Verdict | Sources |
|---|---|---|---|
| Framing | shot size | full-frame graphic | measured; agent review |
| Framing | camera angle | eye level | agent review |
| Framing | composition | subject centred, 9:16 vertical | agent review |
| Camera | camera support | template camera move | measured: mixed: fixed camera (tripod / mount / on the desk) 53%, handheld 34%, moving camera (gimbal / handheld pan) 13%; agent review |
| Camera | lens | n/a (graphic/AI still) | agent review |
| Camera | speed | normal | agent review |
| Camera | set-ups / locations | Mostly virtual moves: Ken Burns push/pull over AI stills (shots 1, 4, 6) + template 3D camera through text/cards (8, 9, 13) + one real handheld wide-angle stock clip (shot 10, bathroom). No real camera setups for the historical scenes — all AI/render/graphic. | agent review |
| Camera | likely gear | No camera gear for the bulk: AI image generation + editor/After Effects-style template (or CapCut template) + stock clip. Creator brand on end card: EarnEdits.com. | agent review |
| Lighting | location | graphic stage / bathroom | agent review |
| Lighting | key light | soft frontal | agent review |
| Lighting | soft / hard | soft light (wide lit-to-shadow ramp) | measured; agent review: soft, warm |
| Lighting | colour temperature | cool (daylight / cool-white LED) | measured; agent review: mixed / neutral |
| Lighting | overall lighting | Warm amber practical-style light in the AI lab; dark desaturated jail renders with volumetric shafts; flat even light on the paper/graphic stages; soft frontal bathroom light in the stock clip. | agent review |
| Grade | colour grade | dark and desaturated (cinematic) | measured; agent review: warm amber, dark desaturated cinematic; paper stages warm orange/white; black cards high contrast |
| Grade | overall grade | Dark, desaturated cinematic grade on the jail/AI scenes; warm orange graph-paper stages; pure-black high-contrast cards for the kinetic-type payoff. Overall cool-dark with warm amber accents. | agent review |
| Editing | editing style | 13 tool-detected shots in 39.7s, but shot 11 is a 0.2s flash and shots 2/3/9 are graphic transitions — real content beats are ~9. True pace ~14-16 cuts/min. Cuts land on word pops and SFX hits, not on the music beat (onsets-on-beat ratio 0.10 vs 0.24 chance). Structure: hook lab 0-2.7s, pivot THIS ONE 2.7-4s, year+man 4-9.2s, prison 9.2-12s, invention demo 12-16.5s, release 16.5-17.8s, mass-production 17.8-21.3s, payoff card 21.3-26s, twist setup 26-27.3s, punchline stock 27.3-29.3s, closing argument 29.5-33.9s, end card 33.9-39.7s. | agent review |
| Format | video format | 9:16 vertical, 720x1280, 30fps, 39.7s. Instagram reel posted 20/10/2026, 2,495 likes, 23 comments. Creator brand: EarnEdits.com. | measured: tabletop / object shoot; agent review |

</details>

- Note: lighting ratio, soft / hard, colour temperature and shot size are measured on the subject's pixels (the face when there is one, otherwise the in-focus region, which is an estimate); platform transcodes crush the shadows, so hardness and fill read conservative; camera angle, light source, catchlight and rim light follow the image readers. Where measurement and readers disagree, both are listed.

## Packaging layer (subtitles / styled text / stickers / sound-effect hits)

- 40 subtitle lines (middle/top, up to 4 rows): white text, line height 3.8%; entrance: hard in×32, type-on×3, scale pop×1, slide in×1
- styled text ×1 (large size, brown fill): "TO"
- title ×8: "1780", "HIS SIMO", "HIS SIMPLE IDE", "EVENTUALLY", "BECAME", "SOMETHING" …
- text label ×10 (1 of them follow an object): "Most Greal", "noentions", "Labs.", "come fron", "THIS ONE", "THIS ONE" …
- SFX hits on: subtitle in ×17, title in ×5, text label in ×2
- Exports: `packaging/subtitles.srt`, `packaging/overlays.ass`, `packaging/timeline.json` (SRT is the subtitle timeline; ASS carries colour, outline, position and entrance animation, swap in the original font; timeline.json is the full timeline)

<details><summary>text timeline (58 rows)</summary>

| Time | Kind | Text | Style | In / out | SFX |
|---|---|---|---|---|---|
| 0.00–0.30s | styled text | TO | brown text, brown outline, line height 19.8% (about 253px) | hard out | — |
| 1.00–2.10s | text label | Most Greal | white text, orange outline, line height 3.3% (about 42px) | fade in / fade out | — |
| 1.00–2.10s | text label | noentions | yellow text, yellow outline, line height 4.0% (about 51px) | fade in / fade out | — |
| 1.50–2.10s | text label | Labs. | yellow text, yellow outline, line height 7.6% (about 97px) | hard in | — |
| 2.00–2.30s | text label | come fron | white text, orange outline, line height 3.1% (about 40px) | hard in / hard out | — |
| 3.00–3.10s | text label | THIS ONE | red text, red outline, line height 8.3% (about 106px) | hard in / hard out | — |
| 3.50–3.60s | text label | THIS ONE | red text, red outline, bold, line height 6.2% (about 79px) | hard in / hard out | — |
| 5.50–6.70s | title | 1780 | white text, line height 12.5% (about 160px) | slide in / hard out | ding |
| 7.00–8.60s | text label · follows an object | William Addis | black text, grey outline, white box, line height 6.5% (about 83px) | hard in / fade out | whoosh |
| 12.00–12.10s | text label | he | white text, line height 4.1% (about 53px) | hard in / hard out | — |
| 12.40–12.60s | subtitle | small | white text, line height 4.5% (about 58px) | hard out | whoosh |
| 12.90–13.50s | subtitle | bone, | white text, keywords highlighted in black, line height 4.1% (about 52px) | hard out | — |
| 13.50–13.80s | subtitle | drilled | white text, line height 3.8% (about 48px) | hard in / hard out | whoosh |
| 14.30–15.10s | subtitle | inserted | black text, keywords highlighted in white, line height 3.8% (about 48px) | type-on | — |
| 14.40–14.60s | subtitle | V | orange text, orange outline, keywords highlighted in black, line height 11.7% (about 150px) | hard in / hard out | whoosh |
| 15.50–15.80s | subtitle | animal | white text, line height 3.6% (about 46px) | hard in / hard out | ding |
| 15.80–16.40s | subtitle | bristles. | white text, line height 4.1% (about 52px) | hard in / hard out | — |
| 18.00–18.10s | subtitle | he | red text, red box, line height 3.0% (about 39px) | hard in / hard out | — |
| 18.50–18.60s | subtitle | improved | red text, line height 3.3% (about 42px) | hard in / hard out | — |
| 18.50–18.60s | subtitle | he | red text, line height 2.7% (about 34px) | hard in / hard out | — |
| 19.00–19.10s | subtitle | inproved | brown text, line height 3.7% (about 47px) | hard in / hard out | ding |
| 19.00–19.10s | subtitle | thedesign | red text, line height 3.7% (about 47px) | hard in / hard out | — |
| 19.50–19.60s | subtitle | design and | red text, line height 3.5% (about 45px) | hard in / hard out | ding |
| 19.50–19.60s | subtitle | began prudai | brown text, line height 4.1% (about 52px) | hard in / hard out | — |
| 20.00–20.10s | subtitle | producingtoodraste | brown text, red box, line height 4.0% (about 51px) | hard in / hard out | whoosh |
| 20.00–20.10s | subtitle | began | red text, line height 3.2% (about 41px) | hard in / hard out | — |
| 20.50–20.60s | subtitle | toothbrushes | red text, line height 3.3% (about 42px) | hard in / hard out | ding |
| 20.50–20.60s | subtitle | conmercua | red text, line height 2.7% (about 35px) | hard in / hard out | — |
| 20.50–20.60s | text label | pendheong | red text, line height 4.1% (about 53px) | hard in / hard out | — |
| 22.00–22.10s | title | HIS SIMO | white text, grey outline, line height 5.8% (about 74px) | hard in / hard out | pop |
| 22.50–25.40s | title | HIS SIMPLE IDEA | white text, grey outline, bold, line height 3.1% (about 40px) | fade in / fade out (bounces / changes colour midway) | ding |
| 23.00–25.60s | title | EVENTUALLY | cyan text, bold, line height 3.7% (about 47px) | fade in / fade out (bounces / changes colour midway) | ding |
| 23.50–25.60s | title | BECAME | red text, red outline, bold, line height 4.5% (about 57px) | fade in (bounces / changes colour midway) | — |
| 23.50–25.60s | title · follows an object | SOMETHING | yellow text, yellow outline, keywords highlighted in orange, bold, line height 4.1% (about 53px) | type-on / fade out (bounces / changes colour midway) | — |
| 24.00–25.60s | title · follows an object | BILLIONS | green text, green outline, keywords highlighted in green, bold, line height 5.5% (about 71px) | fade in | ding |
| 24.50–25.60s | title · follows an object | USE EVERY DAY | white text, grey outline, line height 4.3% (about 55px) | type-on | — |
| 26.00–26.60s | subtitle · follows an object | And | grey text, grey outline, keywords highlighted in white, line height 7.8% (about 100px) | pop / fade out | — |
| 26.00–26.60s | subtitle · follows an object | the | grey text, black outline, keywords highlighted in white, line height 8.0% (about 102px) | hard in / shrink out | — |
| 26.50–26.60s | subtitle | strangest | white text, grey outline, line height 6.0% (about 77px) | hard in / hard out | — |
| 26.50–26.60s | subtitle | part | white text, grey outline, line height 5.5% (about 71px) | hard in / hard out | — |
| 29.50–29.60s | subtitle | William Ai | black text, line height 5.2% (about 66px) | hard in / hard out | — |
| 30.00–31.70s | subtitle · follows an object | William Addis | black text, white box, line height 5.0% (about 64px) | slide in / fade out (bounces / changes colour midway) | — |
| 32.00–32.10s | subtitle | William Addis | black text, line height 4.8% (about 61px) | hard in / hard out | ding |
| 32.50–32.60s | subtitle | Then ⏎ has | grey text, line height 4.2% (about 54px) | hard in / hard out | whoosh |
| 33.00–33.10s | subtitle | There ⏎ has | white text, keywords highlighted in black, line height 4.0% (about 51px) | hard in / hard out | ding |
| 33.00–33.10s | subtitle | to ⏎ be | white text, keywords highlighted in black, line height 3.9% (about 50px) | hard in / hard out | — |
| 33.00–33.60s | subtitle | a | black text, line height 2.7% (about 35px) | hard in / hard out | — |
| 33.00–33.60s | subtitle | better | black text, line height 4.4% (about 56px) | hard in / hard out | — |
| 33.50–33.70s | subtitle | There ⏎ has ⏎ to ⏎ be | white text, keywords highlighted in black, line height 3.9% (about 50px) | hard in / hard out | — |
| 33.50–33.60s | subtitle | zoav | grey text, keywords highlighted in black, line height 3.8% (about 48px) | hard in / hard out | — |
| 34.00–34.10s | subtitle | techniques | black text, line height 3.6% (about 46px) | hard in / hard out | whoosh |
| 34.50–34.60s | subtitle | easier | black text, line height 3.0% (about 39px) | hard in / hard out | whoosh |
| 35.00–35.80s | subtitle | understand | white text, line height 3.1% (about 40px) | type-on / hard out | — |
| 35.90–36.10s | subtitle | can | white text, line height 2.8% (about 36px) | hard in / hard out | ding |
| 36.50–36.80s | subtitle | the | black text, line height 3.5% (about 45px) | hard in / hard out | ding |
| 36.80–37.30s | subtitle | actual | white text, line height 3.6% (about 46px) | hard out | pop |
| 38.40–38.80s | subtitle | a | white text, grey outline, bold, line height 2.7% (about 34px) | hard in / hard out | pop |
| 38.40–39.10s | subtitle | EarnEdits.com | grey text, line height 2.5% (about 31px) | type-on / hard out | — |

</details>

Remake: burn subtitles and styled text in with `packaging/overlays.ass` (ffmpeg -vf ass=overlays.ass), or rebuild them from timeline.json in CapCut / Remotion; stickers and GIFs need matching assets (meme / GIF libraries), crops are under packaging/.

## Remake plan

**3 AI video shots + 4 3D render shots → 7 generation units, 7 Seedance 2.5 calls; live action 4 shots → 4 scenes, 4 camera setups; code render / screen capture 2 shots → 1 code project**

- The default engine Seedance 2.0（含 Mini / Fast） cannot generate several shots in one call; with it you would generate shot by shot, 7 times. This plan is for Seedance 2.5 (≤30s per call, multi-shot in one call), 7 calls in total
- Grouping: AI shots in the same scene joined by hard cuts are generated in one call; ≤30s per call; consecutive hard cuts inside a unit preferably ≤8s, at most 10s; split at dissolves / fades and scene changes
- Audio: the model can generate action sound effects and ambience along with the picture; voice-over is better done as separate TTS and mixed in, so copy and timing stay editable
- Packaging: the styled text, text label, title, subtitle on the generated shots is post-production packaging: keep it out of the prompts, erase it from reference frames, and lay it back on from the packaging timeline after generation (assemble --overlays)

### Generation units

| Unit | Shots | Time | Duration | Mode | Continuity |
|---|---|---|---|---|---|
| G1 | #1 | 0.0–2.7s | 2.7s | single shot | first frame: generate an image matching the composition of source shot 1's first frame (shots/shot_001_first.jpg) |
| G2 | #2 | 2.7–4.0s | 1.3s | single shot | first frame: generate an image matching the composition of source shot 2's first frame (shots/shot_002_first.jpg) |
| G3 | #4 | 9.2–12.0s | 2.8s | single shot | first frame: generate an image matching the composition of source shot 4's first frame (shots/shot_004_first.jpg) |
| G4 | #6 | 16.5–17.8s | 1.3s | single shot | first frame: generate an image matching the composition of source shot 6's first frame (shots/shot_006_first.jpg) |
| G5 | #8 | 21.3–26.0s | 4.7s | single shot | first frame: generate an image matching the composition of source shot 8's first frame (shots/shot_008_first.jpg) |
| G6 | #9 | 26.0–27.3s | 1.3s | single shot | first frame: generate an image matching the composition of source shot 9's first frame (shots/shot_009_first.jpg) |
| G7 | #11 | 29.3–29.5s | 0.2s | single shot | first frame: generate an image matching the composition of source shot 11's first frame (shots/shot_011_first.jpg) |

**G1 · AI-generated video · shots #1 · 2.7s**

- References: `@视频1` source clip 0.0–2.7s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- First-frame image prompt: Warm 19th century inventor's laboratory interior, wooden shelves with glass bottles, three men in 1870s suits and waistcoats working at a bench with brass instruments, oil lamp glow, amber warm light, painterly cinematic, vertical 9:16
- Generate 4s and trim to 2.7s (very short shots are unstable when generated on their own)

```text
Vertical 9:16; night / low-light ambient, no dedicated fill, soft light (almost no lit / shadow edge), cool (daylight / cool-white LED), background clearly blurred (shallow depth of field / portrait mode). Follow the action, camera movement and cutting rhythm of @视频1.
Slow cinematic pan right and slight push-in across a still period laboratory illustration
```

<details><summary>English prompt</summary>

```text
Slow cinematic pan right and slight push-in across a still period laboratory illustration
```

</details>

**G2 · 3D render · shots #2 · 1.3s**

- References: `@视频1` source clip 2.7–4.0s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- First-frame image prompt: Dark brick prison cell interior, small barred window high on the wall, volumetric light shafts, moody cinematic, vertical 9:16
- Generate 4s and trim to 1.3s (very short shots are unstable when generated on their own)
- Alternative: a 3D project. Have an LLM write a Blender script or a Three.js scene; model the characters / props once and render each shot from its own camera. Best for multiple angles and character consistency, and changing copy or shots is just a code change

```text
Vertical 9:16; night / low-light ambient, no dedicated fill, soft light (almost no lit / shadow edge), cool (daylight / cool-white LED), background clearly blurred (shallow depth of field / portrait mode). Follow the action, camera movement and cutting rhythm of @视频1.
Camera pulls back slowly; a bone toothbrush falls from top of frame and rotates in the centre; bold red text THIS ONE pops in
```

<details><summary>English prompt</summary>

```text
Camera pulls back slowly; a bone toothbrush falls from top of frame and rotates in the centre; bold red text THIS ONE pops in
```

</details>

**G3 · AI-generated video · shots #4 · 2.8s**

- References: `@视频1` source clip 9.2–12.0s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- First-frame image prompt: 1780 English prison interior, an elderly white-haired gentleman in a dark three-piece suit standing among prisoners in ragged brown clothes behind iron bars, moody cinematic light, painterly, vertical 9:16
- Generate 4s and trim to 2.8s (very short shots are unstable when generated on their own)

```text
Vertical 9:16; night / low-light ambient, no dedicated fill, soft light (almost no lit / shadow edge), cool (daylight / cool-white LED), background clearly blurred (shallow depth of field / portrait mode). Follow the action, camera movement and cutting rhythm of @视频1.
Very slow push-in on a still prison scene
```

<details><summary>English prompt</summary>

```text
Very slow push-in on a still prison scene
```

</details>

**G4 · 3D render · shots #6 · 1.3s**

- References: `@视频1` source clip 16.5–17.8s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- First-frame image prompt: Old brick prison yard, elderly white-haired gentleman in a dark three-piece suit standing alone in the centre, iron barred gates, overcast sky, painterly cinematic, vertical 9:16
- Generate 4s and trim to 1.3s (very short shots are unstable when generated on their own)
- Alternative: a 3D project. Have an LLM write a Blender script or a Three.js scene; model the characters / props once and render each shot from its own camera. Best for multiple angles and character consistency, and changing copy or shots is just a code change

```text
Vertical 9:16; night / low-light ambient, no dedicated fill, soft light (almost no lit / shadow edge), cool (daylight / cool-white LED), background clearly blurred (shallow depth of field / portrait mode). Follow the action, camera movement and cutting rhythm of @视频1.
Slow pull-back; iron bar gates slide open in the foreground as the camera retreats
```

<details><summary>English prompt</summary>

```text
Slow pull-back; iron bar gates slide open in the foreground as the camera retreats
```

</details>

**G5 · AI-generated video · shots #8 · 4.7s**

- References: `@视频1` source clip 21.3–26.0s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- First-frame image prompt: Black rounded rectangle card centred on a dark textured background, vertical 9:16

```text
Vertical 9:16; night / low-light ambient, no dedicated fill, soft light (almost no lit / shadow edge), cool (daylight / cool-white LED), background clearly blurred (shallow depth of field / portrait mode). Follow the action, camera movement and cutting rhythm of @视频1.
Bold condensed words pop in one at a time inside the card, each a different bright colour (white, cyan, red, yellow, green); at the end the card tilts and rotates away in 3D
```

<details><summary>English prompt</summary>

```text
Bold condensed words pop in one at a time inside the card, each a different bright colour (white, cyan, red, yellow, green); at the end the card tilts and rotates away in 3D
```

</details>

**G6 · 3D render · shots #9 · 1.3s**

- References: `@视频1` source clip 26.0–27.3s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- First-frame image prompt: Near-black textured background, vertical 9:16
- Generate 4s and trim to 1.3s (very short shots are unstable when generated on their own)
- Alternative: a 3D project. Have an LLM write a Blender script or a Three.js scene; model the characters / props once and render each shot from its own camera. Best for multiple angles and character consistency, and changing copy or shots is just a code change

```text
Vertical 9:16; night / low-light ambient, no dedicated fill, soft light (almost no lit / shadow edge), cool (daylight / cool-white LED), background clearly blurred (shallow depth of field / portrait mode). Follow the action, camera movement and cutting rhythm of @视频1.
White italic serif words 'And the strangest part' float at different depths; camera flies forward through them
```

<details><summary>English prompt</summary>

```text
White italic serif words 'And the strangest part' float at different depths; camera flies forward through them
```

</details>

**G7 · 3D render · shots #11 · 0.2s**

- References: `@视频1` source clip 29.3–29.5s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- Generate 4s and trim to 0.2s (very short shots are unstable when generated on their own)
- Alternative: a 3D project. Have an LLM write a Blender script or a Three.js scene; model the characters / props once and render each shot from its own camera. Best for multiple angles and character consistency, and changing copy or shots is just a code change

```text
Vertical 9:16; night / low-light ambient, no dedicated fill, soft light (almost no lit / shadow edge), cool (daylight / cool-white LED), background clearly blurred (shallow depth of field / portrait mode). Follow the action, camera movement and cutting rhythm of @视频1.
0.2s white flash transition
```

<details><summary>English prompt</summary>

```text
0.2s white flash transition
```

</details>

### Shooting scenes

Shoot every shot of one scene before moving to the next; within a scene, shoot the wider sizes first and the close-ups last so the lighting is set only once. Leave about 1s of handle at both ends of every take.

**S1**: shots #3 (5.17s on screen); Jail bars dissolve into an orange graph-paper stage. Huge white '1780' appears, then a polaroid of William Addis (real archival B&W portrait) drops in and tilts. Establishes the year and the man.
- Lighting: coloured ambient light (RGB lights / neon), frame right, three-quarter front, about 1.4:1 (0.5 stops), warm (about 3000–4000K)
- Setup full-frame graphic · handheld · static: shots #3, 5.17s on screen, shoot about 7.2s

**S2**: shots #5 (4.5s on screen); Top-down tabletop: hands demonstrate the invention — holding a small bone, drilling/inserting animal bristles. Small white italic serif captions appear one word at a time at bottom centre: 'drilled', 'and', 'bristles.'
- Lighting: soft frontal light (flat light), frontal (from the camera side; both sides of the subject about equally bright), about 1.1:1 (0.2 stops), cool (daylight / cool-white LED)
- Setup full-frame graphic · fixed camera (tripod / mount / on the desk) · static: shots #5, 4.5s on screen, shoot about 6.5s

**S3**: shots #7 (3.5s on screen); White graph-paper stage: four wooden toothbrushes drop in a row while a red ribbon banner scrolls the line 'he improved the design and began producing toothbrushes' in italic serif.
- Lighting: soft frontal light (flat light), frontal (from the camera side; both sides of the subject about equally bright), about 1.0:1 (0.0 stops), cool (daylight / cool-white LED)
- Setup full-frame graphic · fixed camera (tripod / mount / on the desk) · static: shots #7, 3.5s on screen, shoot about 5.5s

**S4**: shots #10 (2.0s on screen); Punchline: real stock clip, wide-angle selfie-style — a young man grins and brushes his teeth with a modern blue toothbrush in a bathroom. The 'and we all still use it every day' payoff.
- Lighting: soft frontal light (flat light), frontal (from the camera side; both sides of the subject about equally bright), about 1.1:1 (0.1 stops), warm (about 3000–4000K)
- Setup close-up · moving camera (gimbal / handheld pan) · pull-out: shots #10, 2.0s on screen, shoot about 4.0s

### Code composition

One Remotion / HTML project rebuilt from the text tracks and layout (text and UI are 100% controllable; changing copy is a data change). An LLM can write this project directly.

- Part 1: shots #12, #13 (29.5–39.7s)

Remake assets (all in the report folder; hand them over together with the data below to whoever writes the code, or to an LLM):
- `shots/shot_XXX_first.jpg` / `_last.jpg`: first / last frame of each shot at full size, for layout, type size and margins
- `shots/shot_XXX_strip.jpg`: key frames about every 0.5 s, to follow the animation
- `shots/shot_XXX_elements.jpg` and `_el_NN.jpg` / `_st_NN.jpg` / `_ly_NN.jpg`: full-size crop of every element once settled, numbered as in the motion timeline; redraw shapes from them, cut out icons, logos and illustrations that cannot be redrawn
- `packaging/overlays.ass`, `packaging/timeline.json`: timing, position and colour of the text

How to build the pictures (by the measured picture type):
- vector shapes: SVG shapes + interpolate() / spring() keyframes, positions and timing measured from the frame

| Shot | Time | Build | Picture | Camera | Colours | On-screen text |
|---|---|---|---|---|---|---|
| #12 | 29.5–33.9s | vector shapes | Closing argument on graph paper: torn red/blue paper shapes, polaroid of AI Addis behind bars, then italic serif text cascading diagonally — 'There has to be a better way'. | picture drifts left | white | — |
| #13 | 33.9–39.7s | vector shapes | End card: black background, rounded-rect card with a colourful dotted rising chart (growth metaphor), floating italic caption words from the closing line, and the 'EarnEdits.com' brand pill top-right. | picture drifts down | ground #17171a · #09080d #333132 #282628 #5e5560 | techniques / easier / understand / can / the / actual |

Per-shot motion timeline (measured: positions in % of frame width / height, colours sampled once the element settles; read together with the key-frame strip)

<details><summary>Motion #12 29.5–33.9s · 0 events</summary>

- No element motion measured (still picture or only slight changes)

</details>

<details><summary>Motion #13 33.9–39.7s · 4 events</summary>

![#13 33.9–39.7s](shots/shot_013_strip.jpg)

- Ground #17171a; other main colours #09080d #333132 #282628 #5e5560
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#13 33.9–39.7s](shots/shot_013_elements.jpg)

- [crop L1](shots/shot_013_ly_01.jpg) [crop L2](shots/shot_013_ly_02.jpg) · Continuous layer: 9% of the frame moves through the whole shot (x 13%–87%, y 18%–76%), e.g. drifting gradients, particle flow, breathing glow
1. 33.93–34.00s · top (x 0%–100%, y 0%–12%) · disappears, instant · #3f0a0c · [crop](shots/shot_013_el_01.jpg)
2. 33.93–34.87s · bottom (x 13%–87%, y 76%–87%) · changes, moves leftward, linear · #2a2829 · [crop](shots/shot_013_el_02.jpg)
3. 33.93–34.33s · bottom (x 13%–87%, y 89%–100%) · disappears, moves rightward, linear · #1d1b1d · [crop](shots/shot_013_el_03.jpg)
4. 34.00–39.67s · middle (x 13%–89%, y 15%–76%) · appears, slides upward, ease-in-out · #312e2d · text “techniques / easier / understand” · [crop](shots/shot_013_el_04.jpg)

</details>

### Real material in the picture (the original files are needed)

4 shots, 15.17s (38%) contain real material (screen recordings, screenshots, photos, embedded video); a model cannot stand in for them:

- Shot #3 (00:04.000): live footage, whole frame
- Shot #5 (00:12.000): live footage, whole frame
- Shot #7 (00:17.833): live footage, whole frame
- Shot #10 (00:27.333): live footage, whole frame

## Shot list

| # | Time | Length | Base picture | Material | Overlays | Camera | Picture | Remake |
|---|---|---|---|---|---|---|---|---|
| 1 | 00:00.000 | 2.67s | AI-generated video 62% | AI-generated | styled text | static (subject moves) | Hook: AI-generated period laboratory, sl… | AI generation (first / last frame) · G1 |
| 2 | 00:02.667 | 1.33s | 3D render 66% | rendered by the creator | text | smooth move | Jail-cell 3D render: barred window, bric… | AI generation / 3D render · G2 |
| 3 | 00:04.000 | 5.17s | live action 64% | the user's real material: live footage | — | handheld shake | Jail bars dissolve into an orange graph-… | reshoot · S1 |
| 4 | 00:09.167 | 2.83s | AI-generated video 61% | AI-generated | — | smooth move | AI jail scene: Addis in his suit among r… | AI generation (first / last frame) · G3 |
| 5 | 00:12.000 | 4.50s | live action 41% | the user's real material: live footage | subtitle, text | static (subject moves) | Top-down tabletop: hands demonstrate the… | reshoot · S2 |
| 6 | 00:16.500 | 1.33s | 3D render 40% | rendered by the creator | — | smooth move | AI prison-yard image of Addis; slow pull… | AI generation / 3D render · G4 |
| 7 | 00:17.833 | 3.50s | live action 47% | the user's real material: live footage | — | static (subject moves) | White graph-paper stage: four wooden too… | reshoot · S3 |
| 8 | 00:21.333 | 4.70s | AI-generated video 43% | AI-generated | subtitle | smooth move | Payoff card: black rounded-rect card wit… | AI generation (first / last frame) · G5 |
| 9 | 00:26.033 | 1.30s | 3D render 90% | rendered by the creator | text | smooth move | Twist setup: white italic serif words 'A… | AI generation / 3D render · G6 |
| 10 | 00:27.333 | 2.00s | live action 74% | the user's real material: live footage | — | smooth move | Punchline: real stock clip, wide-angle s… | reshoot · S4 |
| 11 | 00:29.333 | 0.20s | 3D render 29% | rendered by the creator | — | static | 0.2s flash/white-out transition frame on… | AI generation / 3D render · G7 |
| 12 | 00:29.533 | 4.33s | code / template render 67% | rendered by the creator | — | smooth move | Closing argument on graph paper: torn re… | code render · Part 1 |
| 13 | 00:33.867 | 5.87s | code / template render 89% | rendered by the creator | — | smooth move | End card: black background, rounded-rect… | code render · Part 1 |

## Open questions

- Shot #1 (0.0–2.7s): AI or live action, to confirm: only a sharpness rhythm, no duplicate frames (re-encodes leave it too) and no AIGC label, needs an image reader
- Shot #3 (4.0–9.2s): Tools say live action, the image review says code / template render; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- Shot #4 (9.2–12.0s): AI or live action, to confirm: only a sharpness rhythm, no duplicate frames (re-encodes leave it too) and no AIGC label, needs an image reader
- Shot #5 (12.0–16.5s): live action at only 41% confidence, runner-up ai_video
- Shot #6 (16.5–17.8s): 3D render at only 40% confidence, runner-up ai_video
- Shot #7 (17.8–21.3s): Tools say live action, the image review says code / template render; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- Shot #8 (21.3–26.0s): AI or live action, to confirm: only a sharpness rhythm, no duplicate frames (re-encodes leave it too) and no AIGC label, needs an image reader
- Shot #11 (29.3–29.5s): 3D render at only 29% confidence, runner-up ai_video
- voice source to confirm: leaning to confirm (43%)

## Appendix

### Shot by shot

Evidence, probabilities, text tracks and prompts per shot. Folded by default.

<details><summary>#1 00:00.000–00:02.667 · AI-generated video + code / editor overlays (styled text)</summary>

![shot_001](shots/shot_001.jpg)

- Probabilities: AI-generated video 58%, live action 21%, film / TV footage 5%（fused_agent）
- ⚠️ To confirm: AI or live action, to confirm: only a sharpness rhythm, no duplicate frames (re-encodes leave it too) and no AIGC label, needs an image reader
- Material: AI-generated
- Photographic texture: noise σ=0.91, 231 colours, 5% flat blocks
- Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.20) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Warm 19th-century lab interior with three men in period dress; faces are soft/painterly and one foreground face is smeared — AI-image look, not sensor noise.
- [spideyyy-agent review] No independent motion inside the frame across 0.07s/0.90s/1.73s: figures hold identical poses; only the framing pans/zooms (Ken Burns over a still).
- [spideyyy-agent review] Gold italic serif overlay 'Most Great Inventions come from Labs.' — word-by-word kinetic text composited on top.
- [spideyyy-agent review] Tool evidence: photographic texture but sharpness oscillates with period 2 frames and no duplicate frames (re-encode rhythm); no AIGC label — AI-vs-live undecidable from pixels alone, judgement is mine.
- Picture: Hook: AI-generated period laboratory, slow pan/zoom across the still. Overlay text builds word by word: 'Most Great Inventions come from Labs.' with 'Inventions' in large gold italic serif.
- Camera / lighting: medium close-up; eye level; virtual Ken Burns move over a still; coloured ambient light (RGB lights / neon); key light frame left, three-quarter front; lighting ratio about 1.4:1 (0.5 stops); medium-soft
- Text track (text/bottom): TO
- Text track (text/middle): Labs.
- Text track (title/top): Most Greal / moentonis / Most Great / noentions
- Remake: Source is AI-generated: use the shot's first and last frames for first/last-frame generation to closely match composition and motion; to change the subject, edit the first frame with an image model first
  - First-frame image prompt: Warm 19th century inventor's laboratory interior, wooden shelves with glass bottles, three men in 1870s suits and waistcoats working at a bench with brass instruments, oil lamp glow, amber warm light, painterly cinematic, vertical 9:16
  - Video prompt: Slow cinematic pan right and slight push-in across a still period laboratory illustration

</details>

<details><summary>#2 00:02.667–00:04.000 · 3D render + code / editor overlays (text labels)</summary>

![shot_002](shots/shot_002.jpg)

- Probabilities: 3D render 57%, AI-generated video 25%, code / template render 7%（fused_agent）
- Material: rendered by the creator
- Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.37) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Dark brick jail cell, barred window with volumetric light shafts; geometry is clean and regular, surfaces flat, no sensor noise — render look.
- [spideyyy-agent review] A bone/golden toothbrush falls and rotates rigidly in the centre while red condensed bold text 'THIS ONE' slams in — rigid-body 3D object motion, no deformation.
- [spideyyy-agent review] Camera pulls back smoothly and precisely; no handheld jitter.
- Picture: Jail-cell 3D render: barred window, brick wall, light shafts. A toothbrush drops and spins in frame as huge red condensed text 'THIS ONE' pops in — the pivot line of the whole video.
- Camera / lighting: medium close-up; moving camera (gimbal / handheld pan); soft frontal light (flat light); key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.1:1 (0.1 stops); soft light (almost no lit / shadow edge)
- Text track (text/middle): THIS ONE
- Text track (text/middle): THIS ONE
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender
  - First-frame image prompt: Dark brick prison cell interior, small barred window high on the wall, volumetric light shafts, moody cinematic, vertical 9:16
  - Video prompt: Camera pulls back slowly; a bone toothbrush falls from top of frame and rotates in the centre; bold red text THIS ONE pops in

</details>

<details><summary>#3 00:04.000–00:09.167 · live action; brings in real material (live footage)</summary>

![shot_003](shots/shot_003.jpg)

- Probabilities: live action 64%, AI-generated video 14%, 3D render 12%（fused_agent）
- ⚠️ Disputed: Tools say live action, the image review says code / template render; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- Text on objects in the scene (not subtitles): 1780
- Material: the user's real material: live footage
- Photographic texture: noise σ=2.29, 87 colours, 0% flat blocks
- Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.35) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- Temporal noise 1.00, 40% of pixels unchanged frame to frame: sensor noise is present, consistent with live action
- [spideyyy-agent review] Opens on jail bars (render plate), then hard-cuts to a flat orange grid-paper background — a graphic-design stage, not a filmed location.
- [spideyyy-agent review] Giant white condensed '1780' sits on the paper; then a white polaroid card drops in holding a black-and-white portrait labelled 'William Addis' — the portrait is a real archival photograph (period photographic grain, plausible 19th-century portrait), composited as a still.
- [spideyyy-agent review] Polaroid tilts and drifts; the paper background has a subtle vignette and grid — template motion, no camera.
- Picture: Jail bars dissolve into an orange graph-paper stage. Huge white '1780' appears, then a polaroid of William Addis (real archival B&W portrait) drops in and tilts. Establishes the year and the man.
- Camera / lighting: full-frame graphic; eye level; template camera move; coloured ambient light (RGB lights / neon); key light frame right, three-quarter front; lighting ratio about 1.4:1 (0.5 stops); soft light (wide lit-to-shadow ramp)
- Text track (text/middle): 1780
- Text track (text/middle): William Addis
- Remake: Source is live action: reshoot per the shooting plan (shot size / camera setup / lighting); only fall back to AI image-to-video (first frame as reference) when a shoot is not possible; real material the user must supply: live footage (whole frame)
  - First-frame image prompt: Flat warm-orange graph paper texture background, subtle vignette, vertical 9:16
  - Video prompt: Giant white condensed number 1780 fades in; a white polaroid photo card drops in from top, tilts slightly and settles centre-frame

</details>

<details><summary>#4 00:09.167–00:12.000 · AI-generated video</summary>

![shot_004](shots/shot_004.jpg)

- Probabilities: AI-generated video 58%, live action 19%, 3D render 5%（fused_agent）
- ⚠️ To confirm: AI or live action, to confirm: only a sharpness rhythm, no duplicate frames (re-encodes leave it too) and no AIGC label, needs an image reader
- Material: AI-generated
- Photographic texture: noise σ=0.71, 73 colours, 1% flat blocks
- Per-frame sharpness oscillates periodically (period 4 frames, correlation 0.61) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] William Addis (same white-haired face as shot 6, same suit) stands among prisoners in rags behind bars; faces are soft/painterly, skin over-smooth, background prisoners slightly smeared.
- [spideyyy-agent review] Figures hold identical static poses across 10.13s/11.00s/11.90s — no independent movement; only a slow push-in. Consistent with an AI still + Ken Burns, or a very static AI video.
- [spideyyy-agent review] No sensor noise; lighting is too even and perfect for a real jail set. AI-vs-live undecidable from recompressed pixels alone — judgement is mine, leaning AI because of the repeated identical AI face across shots 4 and 6.
- Picture: AI jail scene: Addis in his suit among ragged prisoners behind bars, slow push-in. The visual 'he was in prison with ordinary inmates' beat.
- Camera / lighting: medium close-up; eye level; virtual Ken Burns move over a still; soft frontal light (flat light); key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.2:1 (0.3 stops); soft light (almost no lit / shadow edge)
- Remake: Source is AI-generated: use the shot's first and last frames for first/last-frame generation to closely match composition and motion; to change the subject, edit the first frame with an image model first
  - First-frame image prompt: 1780 English prison interior, an elderly white-haired gentleman in a dark three-piece suit standing among prisoners in ragged brown clothes behind iron bars, moody cinematic light, painterly, vertical 9:16
  - Video prompt: Very slow push-in on a still prison scene

</details>

<details><summary>#5 00:12.000–00:16.500 · live action + code / editor overlays (subtitles, text labels); brings in real material (live footage)</summary>

![shot_005](shots/shot_005.jpg)

- Probabilities: live action 34%, AI-generated video 26%, 3D render 26%（fused_agent）
- Material: the user's real material: live footage
- Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.19) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Top-down dark wooden table; two hands (shirt cuffs, natural skin texture, visible veins/age) hold a small bone and push bristles into it. Hands are anatomically coherent — fingers, nails and grip look correct, no extra/melted digits.
- [spideyyy-agent review] Hands enter and exit frame with natural motion blur; the bone and bristle tuft behave physically (held, rotated, inserted).
- [spideyyy-agent review] Tool evidence: no flat blocks, photographic texture; temporal noise present. BUT recompression wipes AI tells, so AI video cannot be ruled out — this is my lean, not a verdict. To confirm: original file / higher-bitrate source.
- Picture: Top-down tabletop: hands demonstrate the invention — holding a small bone, drilling/inserting animal bristles. Small white italic serif captions appear one word at a time at bottom centre: 'drilled', 'and', 'bristles.'
- Camera / lighting: full-frame graphic; eye level; template camera move; soft frontal light (flat light); key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.1:1 (0.2 stops); soft light (wide lit-to-shadow ramp)
- Text track (subtitle/middle): he / small / bone, / drilled
- Text track (text/middle): V
- Remake: Source is live action: reshoot per the shooting plan (shot size / camera setup / lighting); only fall back to AI image-to-video (first frame as reference) when a shoot is not possible; real material the user must supply: live footage (whole frame)
  - First-frame image prompt: Top-down view of a dark stained wooden table, a pair of older male hands in a dark suit holding a small animal bone, cinematic low-key light, vertical 9:16
  - Video prompt: Hands rotate a small bone and push a tuft of bristles into a drilled hole; small white italic captions appear word by word at bottom centre

</details>

<details><summary>#6 00:16.500–00:17.833 · 3D render</summary>

![shot_006](shots/shot_006.jpg)

- Probabilities: 3D render 40%, AI-generated video 26%, live action 19%（fused_agent）
- Material: rendered by the creator
- Per-frame sharpness oscillates periodically (period 4 frames, correlation 0.52) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Same white-haired Addis face and suit as shot 4, standing in a prison yard; the man is pixel-identical across 16.57s/16.97s/17.33s/17.73s — frozen pose, only framing changes.
- [spideyyy-agent review] Camera pulls back and the iron gate 'opens' — the bars slide apart as a foreground overlay while the yard image scales; a composite trick, not a filmed gate opening.
- [spideyyy-agent review] Brickwork and sky are painterly-soft; no sensor noise. AI still + Ken Burns + moving bars overlay is the simplest explanation.
- Picture: AI prison-yard image of Addis; slow pull-back as the iron-bar gate overlay slides open, revealing him standing in the yard. The 'release / he got out' beat.
- Camera / lighting: medium close-up; moving camera (gimbal / handheld pan); soft frontal light (flat light); key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.2:1 (0.2 stops); hard light (sharp shadow edge)
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender
  - First-frame image prompt: Old brick prison yard, elderly white-haired gentleman in a dark three-piece suit standing alone in the centre, iron barred gates, overcast sky, painterly cinematic, vertical 9:16
  - Video prompt: Slow pull-back; iron bar gates slide open in the foreground as the camera retreats

</details>

<details><summary>#7 00:17.833–00:21.333 · live action; brings in real material (live footage)</summary>

![shot_007](shots/shot_007.jpg)

- Probabilities: live action 47%, AI-generated video 24%, 3D render 16%（fused_agent）
- ⚠️ Disputed: Tools say live action, the image review says code / template render; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- Material: the user's real material: live footage
- Photographic texture: noise σ=2.26, 73 colours, 0% flat blocks
- Temporal noise 1.04, 38% of pixels unchanged frame to frame: sensor noise is present, consistent with live action
- [spideyyy-agent review] Flat white graph-paper background with a soft vignette — a graphic stage, not a location.
- [spideyyy-agent review] Four wooden toothbrushes (product renders/photos, branded handles) hang/fall in a row; a red ribbon banner scrolls across the top with italic serif text 'he improved the design and began producing toothbrushes'.
- [spideyyy-agent review] Motion is template-like: objects drop in, banner slides, everything moves on straight clean paths with no physics wobble.
- Picture: White graph-paper stage: four wooden toothbrushes drop in a row while a red ribbon banner scrolls the line 'he improved the design and began producing toothbrushes' in italic serif.
- Camera / lighting: full-frame graphic; eye level; template camera move; soft frontal light (flat light); key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.0:1 (0.0 stops); soft light (almost no lit / shadow edge)
- Text track (title/top): he / improved / inproved / thedesign
- Remake: Source is live action: reshoot per the shooting plan (shot size / camera setup / lighting); only fall back to AI image-to-video (first frame as reference) when a shoot is not possible; real material the user must supply: live footage (whole frame)
  - First-frame image prompt: Flat white graph paper texture background, soft vignette, vertical 9:16
  - Video prompt: Four wooden toothbrushes drop in one by one in a row; a red ribbon banner slides across the top with italic text

</details>

<details><summary>#8 00:21.333–00:26.033 · AI-generated video + code / editor overlays (subtitles)</summary>

![shot_008](shots/shot_008.jpg)

- Probabilities: AI-generated video 43%, 3D render 36%, code / template render 7%（fused_agent）
- ⚠️ To confirm: AI or live action, to confirm: only a sharpness rhythm, no duplicate frames (re-encodes leave it too) and no AIGC label, needs an image reader
- Text on objects in the scene (not subtitles): HIS SIMO, BECAME, SOMETH
- Material: AI-generated
- Per-frame sharpness oscillates periodically (period 4 frames, correlation 0.34) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Black rounded-rectangle card (like a phone screen) on a dark textured background; the card itself tilts and rotates away in 3D at the end — an editor/3D-transform move, not a filmed object.
- [spideyyy-agent review] Kinetic type inside the card: 'HIS SIMPLE IDEA' (white) then 'EVENTUALLY' (cyan), 'BECAME' (red), 'SOMETHING' (yellow), 'BILLIONS' (green), 'USE EVERY DAY' (white) — each word pops in one at a time, bold condensed, one colour per word.
- [spideyyy-agent review] Flat colours, hard edges, no noise — built in an editor/template, not filmed.
- Picture: Payoff card: black rounded-rect card with kinetic multicolour words appearing one by one — 'HIS SIMPLE IDEA EVENTUALLY BECAME SOMETHING BILLIONS USE EVERY DAY'. Card tilts away in 3D at the end.
- Camera / lighting: medium close-up; moving camera (gimbal / handheld pan); night / low-light ambient, no dedicated fill; key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.2:1 (0.3 stops); soft light (almost no lit / shadow edge)
- Text track (subtitle/middle): HIS SIMO / BECAME / SOMETH / SOMETHING
- Text track (subtitle/middle): HIS SIMPLE IDEA / EVENTUALLY
- Text track (subtitle/middle): USE EVER / USE EVERY DAY
- Text track (text/middle): And
- Remake: Source is AI-generated: use the shot's first and last frames for first/last-frame generation to closely match composition and motion; to change the subject, edit the first frame with an image model first
  - First-frame image prompt: Black rounded rectangle card centred on a dark textured background, vertical 9:16
  - Video prompt: Bold condensed words pop in one at a time inside the card, each a different bright colour (white, cyan, red, yellow, green); at the end the card tilts and rotates away in 3D

</details>

<details><summary>#9 00:26.033–00:27.333 · 3D render + code / editor overlays (text labels)</summary>

![shot_009](shots/shot_009.jpg)

- Probabilities: 3D render 60%, code / template render 27%, 2D animation 3%（fused_agent）
- Material: rendered by the creator
- Rendered texture: 32% flat colour blocks, 95% of pixels use only 6 colours, 9% axis-aligned edges
- Per-frame sharpness oscillates periodically (period 4 frames, correlation 0.61) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Dark textured background; white italic serif words 'And', 'the', 'strangest', 'part' float scattered in 3D space at different depths and sizes.
- [spideyyy-agent review] Camera flies through the words — they scale and drift past on clean straight paths; a template 3D-camera move through text layers.
- [spideyyy-agent review] Tool evidence: 32% flat colour blocks, 95% of pixels use only 6 colours, 9% axis-aligned edges — rendered/graphic, not photographic.
- Picture: Twist setup: white italic serif words 'And the strangest part' float scattered in dark 3D space as the camera flies through them — the breath before the punchline.
- Camera / lighting: medium close-up; moving camera (gimbal / handheld pan); night / low-light ambient, no dedicated fill; key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.3:1 (0.3 stops); hard light (sharp shadow edge)
- Text track (text/middle): strangest
- Text track (text/middle): And
- Text track (text/middle): the
- Text track (text/middle): part
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender
  - First-frame image prompt: Near-black textured background, vertical 9:16
  - Video prompt: White italic serif words 'And the strangest part' float at different depths; camera flies forward through them

</details>

<details><summary>#10 00:27.333–00:29.333 · live action; brings in real material (live footage)</summary>

![shot_010](shots/shot_010.jpg)

- Probabilities: live action 67%, AI-generated video 17%, film / TV footage 5%（fused_agent）
- Material: the user's real material: live footage
- Photographic texture: noise σ=2.20, 131 colours, 0% flat blocks
- Per-frame sharpness oscillates periodically (period 4 frames, correlation 0.72) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- Temporal noise 1.38, 26% of pixels unchanged frame to frame: sensor noise is present, consistent with live action
- [spideyyy-agent review] Real man in a white vest brushing his teeth in a real bathroom (sink, mirror, shower glass, towel rail visible); wide-angle/GoPro look with natural barrel distortion.
- [spideyyy-agent review] Genuine independent motion: arm moves the brush, toothpaste foam builds, face and eyes shift naturally; hand/fingers anatomically correct, toothbrush flexes against teeth.
- [spideyyy-agent review] Tool evidence: photographic texture, temporal noise 1.38 with sensor noise present — consistent with live action. This is almost certainly stock footage.
- Picture: Punchline: real stock clip, wide-angle selfie-style — a young man grins and brushes his teeth with a modern blue toothbrush in a bathroom. The 'and we all still use it every day' payoff.
- Camera / lighting: close-up; eye level; handheld/wide-angle stock; soft frontal light (flat light); key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.1:1 (0.1 stops); soft light (almost no lit / shadow edge)
- Remake: Source is live action: reshoot per the shooting plan (shot size / camera setup / lighting); only fall back to AI image-to-video (first frame as reference) when a shoot is not possible; real material the user must supply: live footage (whole frame)
  - First-frame image prompt: Real stock footage: young man in a white vest brushing his teeth with a blue toothbrush, wide-angle selfie view in a bright bathroom
  - Video prompt: Use real stock footage of a man brushing his teeth, wide-angle, 2 seconds

</details>

<details><summary>#11 00:29.333–00:29.533 · 3D render</summary>

![shot_011](shots/shot_011.jpg)

- Probabilities: 3D render 29%, AI-generated video 28%, live action 26%（fused_agent）
- Material: rendered by the creator
- Photographic texture: noise σ=1.17, 25 colours, 1% flat blocks
- [spideyyy-agent review] Only 0.2s long (29.33-29.53) — a light paper-texture flash frame between the bathroom clip and the polaroid stage.
- [spideyyy-agent review] No discernible subject; reads as a transition flash/white-out, not a real shot. To confirm: step through frames 880-885 of the source.
- Picture: 0.2s flash/white-out transition frame on light paper texture — a beat gap between the punchline clip and the closing polaroid stage, not a content shot.
- Camera / lighting: medium close-up; fixed camera (tripod / mount / on the desk); high key (bright overall, almost no shadows); key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.1:1 (0.1 stops); soft light (almost no lit / shadow edge)
- Text track (text/middle): William Ai
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender
  - Video prompt: 0.2s white flash transition

</details>

<details><summary>#12 00:29.533–00:33.867 · code / template render</summary>

![shot_012](shots/shot_012.jpg)

- Probabilities: code / template render 47%, AI-generated video 20%, 3D render 13%（fused_agent）
- Material: rendered by the creator
- Per-frame sharpness oscillates periodically (period None frames, correlation 0.00) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] White graph-paper stage with torn red and blue paper shapes sliding in from the corners — flat graphic layers.
- [spideyyy-agent review] A polaroid drops in holding the AI Addis portrait (same AI face as shots 4/6) behind bars, labelled 'William Addis'; then small black italic serif words cascade diagonally: 'There has to be a better way'.
- [spideyyy-agent review] All motion is template moves (cards drop, paper slides, text cascades); the only photographic element is the AI portrait inside the polaroid.
- Picture: Closing argument on graph paper: torn red/blue paper shapes, polaroid of AI Addis behind bars, then italic serif text cascading diagonally — 'There has to be a better way'.
- Text track (text in the picture/middle): William Addis / a / better / zoav
- Text track (text in the picture/middle): Then / has / There
- Text track (text in the picture/middle): to / be
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#13 00:33.867–00:39.733 · code / template render</summary>

![shot_013](shots/shot_013.jpg)

- Probabilities: code / template render 46%, 3D render 38%, screen recording / screenshot 4%（fused_agent）
- Material: rendered by the creator
- Rendered texture: 22% flat colour blocks, 95% of pixels use only 9 colours, 64% axis-aligned edges
- Per-frame sharpness oscillates periodically (period None frames, correlation 0.00) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Black background; a rounded-rect card containing a rising dotted line chart made of small coloured blocks (green/yellow/orange/purple) — a data-viz graphic, built in code/editor.
- [spideyyy-agent review] Small white/black italic caption words drift ('The', 'when', 'techniques', 'easier', 'understand', 'can', 'the', 'actual', 'a') — the voiceover's final line rendered as floating captions.
- [spideyyy-agent review] Top-right pill reads 'EarnEdits.com' with a search icon — the creator's brand watermark/end card. Tool evidence: 22% flat blocks, 95% of pixels use only 9 colours, 64% axis-aligned edges.
- Picture: End card: black background, rounded-rect card with a colourful dotted rising chart (growth metaphor), floating italic caption words from the closing line, and the 'EarnEdits.com' brand pill top-right.
- Text track (text in the picture/middle): techniques
- Text track (text in the picture/top): easier / understand / can / the
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

### Metadata clues

- Encoder: `AVC Coding`

### Notes

- Deterministic forensics is reliable on motion, whole-frame pan/zoom, rendered texture and 24→30 fps conversion; telling live action from AI from 3D relies on the VLM and human review.
- Platform transcoding usually strips metadata; missing metadata proves nothing.
- The full data is in `breakdown.json`; agents read the compact view with `rea-video summary`.

---

## Reviewer addendum (spideyyy-agent, visual review of 13/13 shots)

### SINGLE BIGGEST STRENGTH: STORYTELLING

This video's strongest asset is its **storytelling** — a complete three-act
story with a twist, told in 39.7 seconds. Evidence:

- **0.0–2.7s — false premise:** warm AI lab scene, voiceover + kinetic text
  "Most great inventions come from labs." The viewer is set up to expect a
  lab story.
- **2.7–4.0s — premise inverted in one line:** hard cut to a dark jail cell,
  a toothbrush falls, huge red condensed "THIS ONE" slams in. The entire
  video's hook is this 1.3-second subversion: the exception to the rule.
- **4.0–9.2s — the reveal:** giant white "1780" on orange graph paper, then a
  polaroid of William Addis drops in. Year + man named in 5 seconds.
- **9.2–17.8s — the story:** AI prison scenes, then the hands-on demo (bone,
  drilled holes, animal bristles), then the gate sliding open — cause,
  invention, release.
- **21.3–26.0s — payoff card:** kinetic multicolour words, one at a time:
  "HIS SIMPLE IDEA EVENTUALLY BECAME SOMETHING BILLIONS USE EVERY DAY."
- **26.0–29.3s — twist + punchline:** "And the strangest part" floats in 3D
  space, then a hard cut to a real modern man grinning and brushing his
  teeth — the 1780 invention lands in the present day as a joke.
- **29.5–33.9s — closing thesis:** polaroid of Addis behind bars, italic
  text cascading diagonally: "There has to be a better way." The moral of
  the story, not a CTA.

Every beat earns the next one; no shot exists without a story job. Typography
is a close second (see below), but the type serves the story — the story is
the strength. For the motion-design-craft niche skill, copy the structure
first: **rule → one-line exception → year + person → demo → scale payoff →
twist line → present-day punchline → thesis.**

### Structure / arc (seconds)

| 0–2.7 | Hook: lab premise ("Most great inventions come from labs.") |
| 2.7–4.0 | Pivot: jail cell, falling toothbrush, "THIS ONE" |
| 4.0–9.2 | Reveal: "1780" + William Addis polaroid (real archival portrait) |
| 9.2–12.0 | Prison: AI scene, Addis among inmates |
| 12.0–16.5 | Invention demo: hands, bone, drilled holes, bristles |
| 16.5–17.8 | Release: gate slides open, Addis in the yard |
| 17.8–21.3 | Scale-up: 4 wooden toothbrushes, red ribbon "he improved the design…" |
| 21.3–26.0 | Payoff card: "billions use every day" |
| 26.0–27.3 | Twist setup: "And the strangest part" in 3D space |
| 27.3–29.3 | Punchline: real stock clip, man brushing teeth |
| 29.5–33.9 | Thesis: "There has to be a better way" |
| 33.9–39.7 | End card: dotted rising chart + EarnEdits.com brand pill |

### Typography (line height as % of 1280px frame height)

- **Hero numbers:** "1780" — white condensed bold, **12.5% (~160px)**,
  centred on orange graph paper. The single biggest text moment.
- **Pivot word:** "THIS ONE" — red condensed bold with red outline,
  **8.3% (~106px)** at first pop, 6.2% on the echo. Hard pop-in, 0.1s.
- **Kinetic payoff card (21.3–26.0s):** one word at a time, bold condensed,
  one colour per word — "HIS SIMPLE IDEA" white 3.1%, "EVENTUALLY" cyan
  3.7%, "BECAME" red 4.5%, "SOMETHING" yellow 4.1%, "BILLIONS" green 5.5%,
  "USE EVERY DAY" white 4.3%. Words stay up and accumulate; full sentence
  visible 24.5–25.6s.
- **Hook line (0–2.3s):** mixed system — small white/orange-outline words
  3.1–4.0%, with "Inventions" in large gold italic serif and "Labs." in
  yellow 7.6%. Serif italic = the "historical" voice; condensed bold = the
  "shout" voice.
- **Captions:** word-by-word, NOT one line at a time. Small white italic
  serif, **3.6–4.5% (~46–58px)**, bottom-centre on the demo (12–16.5s);
  small red italic serif 2.7–4.1% on the red ribbon (18–20.6s); small
  black italic serif 2.7–4.4% cascading diagonally on the thesis (33–33.7s);
  floating black/white italic 2.8–3.6% on the end card. Max ~2 words
  visible at once in caption mode; the kinetic card is the exception.
- **Labels:** polaroid captions "William Addis" — black, white box,
  5.0–6.5% (~64–83px). "EarnEdits.com" brand pill — grey, 2.5% (~31px),
  top-right on the end card.
- **Palette:** warm amber/orange paper (#f7e94f yellow, #c4363a red ribbon)
  vs dark jail (desaturated) vs pure-black cards with cyan/red/yellow/green
  type. Two type families only: condensed bold sans (shouts/numbers) +
  italic serif (narration/captions).

### Cut pacing

- Tool count: 13 shots / 39.7s = **18.1 cuts/min, 3.79s average** — but
  shot 11 is a 0.2s flash frame, and shots 2/3/9 are graphic transitions.
  Real content beats: ~9. **Real pace ≈ 14 cuts/min, ~4.4s per beat.**
- Cuts land on word pops and SFX hits, NOT on the music beat
  (onsets-on-beat ratio 0.10 vs 0.24 chance). The edit is driven by the
  voiceover, not the track.
- Camera: almost no real camera. Ken Burns push/pull over AI stills
  (shots 1, 4, 6), template 3D camera through text/cards (8, 9, 13), one
  real handheld wide-angle stock clip (shot 10). Pull-out is the typical
  move.

### Audio / voice / music / SFX

- **Voice:** TTS-style male voiceover, present 68% of runtime, f0 median
  ~199 Hz. Segments: 0–2, 5.5–6.5, 8–11.5, 13–18.5, 21–28.5, 30.5–31.5,
  32.5–39s. Full reconstructed transcript in `whisper-transcript.txt`.
- **Music:** 83.4 BPM, F major, stock-library music, present only 40% of
  runtime (0–8.5, 22–25, 32.5–35.5, 37.5–39s). Section changes at 4.5,
  26.5, 30.5s. Beat strength is weak (0.096) — the track sits under the
  voice, it does not drive the edit.
- **SFX: 27 total, 24 land on text/sticker pops** (tool: low confidence,
  deterministic anchoring). Types: ding, whoosh, pop. What each hit lands
  on: "1780" appears (5.48s, ding), "William Addis" polaroid (6.94s,
  whoosh), "drilled" (13.60s), "animal" (15.55s), ribbon words "improved /
  design and / producing / toothbrushes" (18.98–20.55s), payoff-card words
  "HIS SIMPLE IDEA / EVENTUALLY / BILLIONS" (21.94–24.09s), thesis words
  (32.62–36.83s), end-card (38.43, 39.09s). Rule: **every word-pop gets a
  sound; scene changes get a whoosh; keyword pops get a ding.**
- **Loudness:** RMS −15.6 dBFS, peak −0.7 dBFS.

### Colour grade

Dark and desaturated cinematic on the jail/AI scenes (low saturation, normal
contrast, overall cool); warm amber/orange on the graph-paper stages; pure
black high-contrast cards for the kinetic-type payoff. Warm practical-style
light in the AI lab (~3000–4000K); soft frontal light on the stock clip.

### Verdict (after visual review — read the fusion caveats)

- **Final tool verdict: live action 38% + AI video 26% + code/template 26%
  + 3D render 10%, confidence 0.614** (up from 0.494 pre-review; 3 shots
  relabelled: 5→live, 12→code, 13→code).
- **My judgement (differs from the fused labels on 3 shots):** shots 3 and
  7 are code/editor templates (graph-paper stages with polaroid/ribbon
  graphics), but the fusion follows the tools on the live/code axis and
  keeps them as live_action — treat the fused "live action 38%" as
  overstated; the honest split is closer to AI 26% + code/template ~35% +
  live ~25% + 3D ~10%. Shot 8 (kinetic payoff card) stayed ai_video 0.43
  in the fusion despite my code_render 0.60 — it is plainly an
  editor-built card, not AI video.
- **What is what, shot by shot:** AI stills + Ken Burns (1, 4, 6 — same
  consistent AI Addis face); 3D render (2 — jail cell + falling toothbrush);
  code/editor templates (3, 7, 8, 9, 12, 13); real stock (10 — man brushing
  teeth, the only confident live shot); leaning live but unconfirmed
  (5 — hands + bone, anatomically coherent, no deformation; AI video not
  ruled out); 0.2s flash (11).
- **Real archival material:** exactly one — the B&W portrait of William
  Addis inside the polaroid in shot 3. Everything else "historical" is AI.
- **Uncertainty that stays open:** AI vs live on shots 1, 4, 5, 8 (no AIGC
  label, no duplicate frames, only a re-encode sharpness rhythm — the tool
  says so itself); the exact wording of the closing voiceover line
  (34–39s, OCR fragmentary — see whisper-transcript.txt); shot 11's exact
  content (0.2s flash, to confirm by stepping frames 880–885).

### Build rules for remaking this style

1. Structure first: rule → one-line exception → year + person → demo →
   scale payoff → twist line → present-day punchline → thesis. 40s, ~9 beats.
2. One consistent AI character face across all historical scenes; mix in ONE
   real archival photo for credibility (polaroid treatment).
3. Two type families only: condensed bold sans for shouts/numbers (hero
   number 12.5% of frame height, pivot word ~8%), italic serif for
   narration/captions (3–4.5%).
4. Word-by-word captions synced to the voiceover; one colour per word on the
   payoff card (white/cyan/red/yellow/green).
5. Graph-paper stages (orange for reveal, white for demo/thesis) + pure
   black cards for payoff/end card. Torn-paper shapes and polaroid cards as
   the only "props" on graphic stages.
6. Motion is cheap: Ken Burns over AI stills + template camera moves through
   text. The only real footage needed is one modern stock punchline clip.
7. Music: slow (~83 BPM), quiet, under the voice; SFX on EVERY word-pop
   (ding), every scene change (whoosh). Cuts follow the voice, not the beat.
8. End card: rising dotted chart + brand pill top-right; no CTA text.

### Audio gap note

`--no-stems` was used (memory safety), so no separated vocal/music stems
exist. `stems/original.wav` (16 kHz mono, extracted from the source) is
provided instead. Whisper-small transcription failed twice on this loaded
machine (1st run died silently, 2nd run CPU-starved: ~3s CPU in 110s wall);
the transcript in `whisper-transcript.txt` is reconstructed from the OCR
text timeline and is marked where uncertain. Re-run Whisper on
`stems/original.wav` when the machine is quiet to confirm the closing line.
