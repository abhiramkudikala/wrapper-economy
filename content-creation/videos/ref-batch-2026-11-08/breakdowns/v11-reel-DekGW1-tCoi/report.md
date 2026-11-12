# Video breakdown: reel-DekGW1-tCoi.mp4

**Verdict**: Mixed production: 3D render 95% + still image + pan/zoom 5%; overlays: styled text, text labels, subtitles, title (composited in code / an editor); real material used: UI screenshot (4.4s); audio: voice + music 110.0BPM (stock library music) + 13 sound effects; packaging: 12 subtitle lines, styled text ×3, text labels ×30, 7 sound effects land on text / sticker pops

- 18.567s · 720×1280 · 30.0fps · 9:16; 7 shots, 2.65s average; transitions: cut×6
- Confidence (duration-weighted) 84%; decided by: deterministic forensics + agent image review; spideyyy-agent reviewed 7/7 shots by eye; merged into the verdict
- Remake: 6 3D render shots → 2 generation units, 2 Seedance 2.5 calls; still-image move / static frame 1 shot → rebuilt locally (see “Remake plan”)

<!--mix-->

| Base picture | Duration | Share |
|---|---|---|
| 3D render | 17.7s | 95% |
| still image + pan/zoom | 0.87s | 5% |

![storyboard](storyboard.jpg)

## Content and structure

- No whole-video summary (needs the VLM or an agent watching the full video); subtitle text is under “Packaging layer”

## Cast, scenes and props

- No cast extracted (needs the VLM whole-video pass, or an agent filling top-level `cast` in `review_answers.json`)

**Scenes**

| Scene | Where | When | Set / light | Shots |
|---|---|---|---|---|
| S1 | White void studio (virtual 3D space) | n/a | Bright white, soft shadows, blueprint grid lines, dictionary text blocks | #1, #2, #3, #4, #5, #6, #7 |

**Props / products / logos**

- Wireframe glasses (3D model) (shots #1): Floats over the INVISIBLE title
- Corinthian column (3D model) (shots #2): Rises bottom-left against blueprint background
- Spiral notepad + 2 pens (3D models) (shots #3, #4): 'if your script is Weak' written on it, red oval around Weak
- Magnifying glass + grey brick wall (3D models) (shots #5): Lens reveals 'hides the Problem'
- Antique metal key (3D model) (shots #6): Stands vertical inside corner brackets under STRUCTURE
- SCRIPT framework book/guide cover (shots #7): White cover, dark-red title, inside dashed circle; CTA prop

## Sound

![audio](audio.png)

- loudness -15.6 dBFS, peak -0.5 dBFS; sound runs across cuts, laid in post as one bed (background changes 8.4dB at cuts vs 10.3dB within shots)
- Sources: Video type: voice-over / talking head + music → voice: TTS voice-over; music: stock library music; SFX: added in post from an SFX library / editor (leaning, to confirm)

**Voice**

- 62% of the duration; pitch about 397.3Hz (female-leaning); sung
- Source: TTS voice-over (tts 64%, human_recording 27%, ai_video_native 9%)
  - Voice and background sound run across cuts: the voice-over was laid on separately in post (TTS or a human voice-over)
- Remake: capsule-cinema DoubaoTTSTool / UniversalTTSTool (or a MiniMax cloned voice); use duration-controlled TTS when it must fit the original time window

**Music**

- Tempo: 110.0 BPM (or 55.0/219.9); key F major (confidence 0.782); 56% of the duration (4.0–18.0s); section changes at 4.0s, 12.0s; ending: ends_early
- Cuts vs beat: 17% of cuts land on a beat (chance: about 14%)
- Source: stock library music (existing_library 60%, ai_generated 20%, popular_song 20%)
  - The music is a bed under the picture: in a regular video the bed usually comes from a stock library (prior)
  - How to confirm: Check the music tag on the original Douyin / Xiaohongshu / TikTok post: a song title → existing track; "original sound - @creator" → uploaded by the creator (for music videos, usually an AI song)
  - How to confirm: Run it through Shazam / ACRCloud or another song-ID service: a hit means an existing song
- Remake: The original track leans stock library music: search a library by BPM / mood / key for a similar track, or generate a royalty-free track in a similar style with AI

**Sound effects** (13)

<details><summary>all 13 sound effects</summary>

| Time | Type | Description | On screen | Basis |
|---|---|---|---|---|
| 0.58s | whoosh | text label "iS" appears | subtitle "Your" appears | deterministic_anchored |
| 1.06s | ding | text label "H" appears | text label "H" appears | deterministic_anchored |
| 2.01s | ding | text label "content IADIOIDL" appears | text label "content IADIOIDL" appears | deterministic_anchored |
| 3.12s | ding | text label "footage to craft" appears | subtitle "X4" appears | deterministic_anchored |
| 6.01s | whoosh | text label "felbityalowingsy" appears | text label "felbityalowingsy" appears | deterministic_anchored |
| 11.52s | ding | — | — | signal candidate (low confidence) |
| 12.06s | whoosh | — | — | signal candidate (low confidence) |
| 14.27s | whoosh | — | — | signal candidate (low confidence) |
| 15.08s | pop | styled text "Want my" appears | styled text "Want my" appears | deterministic_anchored |
| 17.00s | pop | styled text "structure" appears | styled text "structure" appears | deterministic_anchored |
| 18.12s | whoosh | — | — | signal candidate (low confidence) |
| 18.26s | ding | — | — | signal candidate (low confidence) |
| 18.40s | ding | — | — | signal candidate (low confidence) |

</details>

- Source: added in post from an SFX library / editor (library_editor 57%, ai_native 29%, live_sync 14%)
  - Cartoon SFX in 3D / animated videos are also often procedurally synthesised or added from a library (e.g. the capsule-cinema plush recipe synthesises them)
- Remake: Place by timestamp: capsule-cinema SoundEffectsTool / an SFX library, or synthesise procedurally like the plush recipe (pitched to the music key)

## Camera, lighting and editing

- Visual style: Minimalist white 3D motion design, editorial/architectural - no people, no faces, no live footage. One hero 3D object per scene + giant condensed typography + small dictionary-definition text blocks.
- Framing: shot size medium close-up 52%, medium shot 48%; subject is the in-focus region (no face; shot size is an estimate)
- Camera: moving camera (gimbal / handheld pan) 85%, fixed camera (tripod / mount / on the desk) 15%; typical move pan / track
- Lighting: high key (bright overall, almost no shadows). Key light frontal (from the camera side; both sides of the subject about equally bright), at subject height; lighting ratio about 1.1:1 (0.1 stops); soft light (wide lit-to-shadow ramp); colour temperature cool (daylight / cool-white LED); background clearly blurred (shallow depth of field / portrait mode)
- (not live footage: the above describes the light in the picture, for generation prompts, not a shooting plan)
- Grade: black and white; near monochrome, normal contrast, lifted blacks (greyish shadows), overall cool
- Editing: 19.4 cuts per minute, 2.65s average shot; no live-action shots

<details><summary>Per-item measurements and image readings (9)</summary>

| Aspect | Item | Verdict | Sources |
|---|---|---|---|
| Framing | shot size | medium close-up | measured |
| Camera | camera support | moving camera (gimbal / handheld pan) | measured |
| Camera | set-ups / locations | No live camera: every shot is a virtual camera move inside a 3D scene - slow pan/track/dolly in all 7 shots, plus a punch-in zoom at 9.23s (shot 4, same scene as shot 3). No handheld shake; moves are smooth ease-in-out. | agent review |
| Camera | likely gear | 3D render (Blender / Cinema 4D style) composited in an editor (After Effects style); no physical camera. | agent review |
| Lighting | soft / hard | soft light (wide lit-to-shadow ramp) | measured |
| Lighting | colour temperature | cool (daylight / cool-white LED) | measured |
| Lighting | overall lighting | Bright high-key white void, soft frontal daylight, very soft drop shadows under objects, cool white. Near-monochrome; the only colour is the dark-red accent on punch words. | agent review |
| Grade | colour grade | black and white | measured |
| Grade | overall grade | Near-monochrome white/grey/black with a single dark-red accent (#7d0206) for the punch words USELESS / OVEREDITING / STRUCTURE. Low saturation, normal contrast, lifted whites; clean editorial/architectural look. | agent review |

</details>

- Note: lighting ratio, soft / hard, colour temperature and shot size are measured on the subject's pixels (the face when there is one, otherwise the in-focus region, which is an estimate); platform transcodes crush the shadows, so hardness and fill read conservative; camera angle, light source, catchlight and rim light follow the image readers. Where measurement and readers disagree, both are listed.

## Packaging layer (subtitles / styled text / stickers / sound-effect hits)

- 12 subtitle lines (middle/top, up to 10 rows): grey text, grey outline, line height 4.5%; entrance: hard in×11, scale pop×1; keywords change colour as they are spoken
- styled text ×3 (large size, tilted, blue fill, multi-colour / gradient, pop-in entrance): "出", "Want my", "structure"
- text label ×30 (1 of them follow an object): "iS", "H", "ntontotheccitn", "tunaranaton", "ROCEL", "XZ" …
- SFX hits on: text label in ×3, subtitle in ×2, styled text in ×2
- Placed by spoken line ×3 (with new wording they follow the line, not the old second): styled text "出" → 0.5s into "content", styled text "Want my" → 0.0s into "framework", styled text "structure" → 2.0s into "framework"
- Exports: `packaging/subtitles.srt`, `packaging/overlays.ass`, `packaging/timeline.json` (SRT is the subtitle timeline; ASS carries colour, outline, position and entrance animation, swap in the original font; timeline.json is the full timeline)

<details><summary>text timeline (45 rows)</summary>

| Time | Kind | Text | Style | In / out | SFX |
|---|---|---|---|---|---|
| 0.50–2.20s | subtitle · follows an object | Your | grey text, white outline, line height 4.9% (about 62px) | hard in / hard out (bounces / changes colour midway) | whoosh |
| 0.50–1.80s | subtitle | content | grey text, grey outline, line height 6.9% (about 88px) | hard in / fade out (bounces / changes colour midway) | — |
| 0.50–2.10s | text label · follows an object | iS | grey text, grey outline, line height 3.2% (about 41px) | hard in / hard out (bounces / changes colour midway) | — |
| 1.00–1.10s | text label | H | blue text, black outline, keywords highlighted in orange, line height 15.2% (about 195px) | hard in / hard out | ding |
| 1.00–1.10s | text label | ntontotheccitngprocot | orange text, bold, line height 1.4% (about 18px) | hard in / hard out | — |
| 1.00–1.10s | text label | tunaranaton | grey text, gradient, line height 1.2% (about 15px) | hard in / hard out | — |
| 1.00–1.60s | text label | ROCEL | white text, line height 1.4% (about 18px) | pop | — |
| 1.00–1.10s | text label | XZ | grey text, line height 1.3% (about 17px) | hard in / hard out | — |
| 1.00–1.10s | styled text | 出 | white text, line height 18.4% (about 236px) | hard in / hard out | — |
| 1.50–1.60s | text label | DAI | white text, line height 0.9% (about 11px) | hard in / hard out | — |
| 2.00–2.10s | text label | content ⏎ IADIOIDLE | grey text, grey outline, line height 10.9% (about 140px) | hard in / hard out | ding |
| 2.40–3.60s | subtitle · follows an object | VideoEditing- | grey text, line height 3.0% (about 38px) | hard in / hard out | — |
| 2.40–3.10s | text label | Videoediting isthecreativeprocessof ⏎ se | grey text, line height 2.2% (about 29px) | hard in / hard out | — |
| 2.50–2.60s | text label | MIQIDLE | brown text, gradient, keywords highlighted in red, line height 12.6% (about 161px) | hard in / hard out | — |
| 2.50–2.60s | text label | HDIDLL | grey text, grey outline, line height 11.9% (about 153px) | hard in / hard out | — |
| 2.90–3.20s | text label | JOIDIE ⏎ DIDLL | grey text, gradient, keywords highlighted in red, line height 11.4% (about 146px) | hard in / hard out | — |
| 2.90–3.20s | text label | visualnarrativesforaudiences | grey text, line height 1.9% (about 25px) | hard in / hard out | — |
| 3.00–3.60s | subtitle | X4 | blue text, keywords highlighted in blue, line height 2.3% (about 29px) | hard in / hard out | ding |
| 3.00–3.60s | subtitle | not ag Editing | grey text, grey outline, line height 6.1% (about 78px) | hard in / hard out | — |
| 3.00–3.10s | text label | footage to craftcoherent,engaging | white text, line height 2.3% (about 29px) | hard in / hard out | — |
| 3.40–3.60s | text label | QIDLE | brown text, keywords highlighted in red, line height 11.2% (about 144px) | hard in / hard out | — |
| 3.40–3.60s | text label | OIDLE | black text, grey outline, keywords highlighted in red, line height 12.7% (about 162px) | hard in / hard out | — |
| 3.40–4.00s | text label | selecting,arranging,andreiing ⏎ footage  | grey text, keywords highlighted in grey, line height 2.2% (about 28px) | hard in / hard out | — |
| 3.50–3.60s | subtitle | problem | grey text, grey outline, line height 5.4% (about 69px) | hard in / hard out | — |
| 3.50–3.60s | subtitle | Video editing is the creative process of | grey text, keywords highlighted in grey, line height 2.3% (about 30px) | hard in / hard out | — |
| 5.00–5.70s | text label | fe ⏎ bity,alowingsystemsto | grey text, gradient, line height 2.0% (about 26px) | hard in / hard out | — |
| 5.00–5.10s | text label | topreaure.gowth,andchange | white text, keywords highlighted in grey, line height 1.8% (about 23px) | hard in / hard out | — |
| 5.00–5.10s | text label | agopsdyersecontextsand | grey text, gradient, line height 1.6% (about 21px) | hard in / hard out | — |
| 5.90–6.20s | text label | felbityalowingsyetemsto ⏎ opeatecoherent | grey text, line height 1.8% (about 23px) | hard in / hard out | whoosh |
| 7.00–8.70s | subtitle · follows an object | jfyour script is | white text, grey outline, line height 5.6% (about 72px) | hard in / slide out | — |
| 7.50–8.80s | subtitle | Weak | grey text, grey outline, line height 5.1% (about 65px) | pop / hard out | — |
| 10.90–11.10s | text label | lnidesthe | grey text, line height 4.4% (about 56px) | hard in / hard out | — |
| 11.00–12.30s | text label | hides the ⏎ Problem | grey text, line height 5.3% (about 67px) | type-on / hard out | — |
| 13.30–13.60s | text label | Structure- ⏎ Structureistheorganized ⏎ a | grey text, line height 1.4% (about 18px) | hard in / hard out | — |
| 13.40–13.70s | subtitle | aggebogyandidea ⏎ ferbiyalowingaytemsto | grey text, line height 1.8% (about 24px) | hard in | — |
| 13.40–13.70s | text label | topresre.gowth,andchange ⏎ acrossdiyerss | grey text, line height 1.5% (about 19px) | hard in / hard out | — |
| 13.40–13.70s | text label | sreacfelsencs | grey text, gradient, line height 1.7% (about 22px) | hard in / hard out | — |
| 13.70–14.50s | subtitle | Structureistheorganized ⏎ arrangementofp | grey text, line height 1.5% (about 19px) | hard in | — |
| 13.80–14.20s | text label | frameworkthatguideshow | grey text, line height 1.7% (about 22px) | hard in / hard out | — |
| 13.80–14.20s | text label | laggebiogyanddas, | grey text, line height 1.9% (about 25px) | hard in / hard out | — |
| 13.80–14.20s | text label | acrossdiyersecontexisand | grey text, line height 1.6% (about 21px) | hard out | — |
| 15.00–18.20s | styled text | Want my | blue text, keywords highlighted in grey, line height 5.2% (about 67px) | hard in / fade out | pop |
| 15.00–18.60s | text label | SCRIPT | brown text, line height 9.2% (about 118px) | hard in | — |
| 15.00–18.60s | subtitle | framework | grey text, grey outline, line height 4.1% (about 53px) | hard in | — |
| 17.00–18.60s | styled text | structure | grey text, keywords highlighted in grey, line height 4.5% (about 58px) | pop | pop |

</details>

| Time | Layer | Spoken line |
|---|---|---|
| 1.00s | styled text "出" | 0.5s into "content" |
| 15.00s | styled text "Want my" | 0.0s into "framework" |
| 17.00s | styled text "structure" | 2.0s into "framework" |

Remake: burn subtitles and styled text in with `packaging/overlays.ass` (ffmpeg -vf ass=overlays.ass), or rebuild them from timeline.json in CapCut / Remotion; stickers and GIFs need matching assets (meme / GIF libraries), crops are under packaging/.

## Remake plan

**6 3D render shots → 2 generation units, 2 Seedance 2.5 calls; still-image move / static frame 1 shot → rebuilt locally**

- The default engine Seedance 2.0（含 Mini / Fast） cannot generate several shots in one call; with it you would generate shot by shot, 6 times. This plan is for Seedance 2.5 (≤30s per call, multi-shot in one call), 2 calls in total
- Grouping: AI shots in the same scene joined by hard cuts are generated in one call; ≤30s per call; consecutive hard cuts inside a unit preferably ≤8s, at most 10s; split at dissolves / fades and scene changes
- Audio: the model can generate action sound effects and ambience along with the picture; voice-over is better done as separate TTS and mixed in, so copy and timing stay editable
- Packaging: the subtitle, text label, styled text on the generated shots is post-production packaging: keep it out of the prompts, erase it from reference frames, and lay it back on from the packaging timeline after generation (assemble --overlays)

### Generation units

| Unit | Shots | Time | Duration | Mode | Continuity |
|---|---|---|---|---|---|
| G1 | #1–#3 | 0.0–9.2s | 9.2s | multi-shot | first frame: generate an image matching the composition of source shot 1's first frame (shots/shot_001_first.jpg) |
| G2 | #5–#7 | 10.1–18.6s | 8.5s | multi-shot | first frame: generate an image matching the composition of source shot 5's first frame (shots/shot_005_first.jpg) |

**G1 · 3D render · shots #1, #2, #3 · 9.2s**

- References: `@视频1` source clip 0.0–9.2s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- First-frame image prompt: Minimalist white 3D motion-design scene, bright high-key studio void, soft shadows, one hero 3D object, huge condensed typography, dark red accent, editorial blueprint details, 9:16 vertical
- Alternative: a 3D project. Have an LLM write a Blender script or a Three.js scene; model the characters / props once and render each shot from its own camera. Best for multiple angles and character consistency, and changing copy or shots is just a code change

```text
Vertical 9:16; high key (bright overall, almost no shadows), soft light (almost no lit / shadow edge), cool (daylight / cool-white LED), background clearly blurred (shallow depth of field / portrait mode). Follow the action, camera movement and cutting rhythm of @视频1. Hard cuts between shots.
Shot 1 (0.0–4.1s): Slow camera pan/track across a clean white 3D scene; hero object drifts in with ease-in-out; giant condensed title text pops in with a scale pop; soft shadows; 30fps
Shot 2 (4.1–6.5s): Slow camera pan/track across a clean white 3D scene; hero object drifts in with ease-in-out; giant condensed title text pops in with a scale pop; soft shadows; 30fps
Shot 3 (6.5–9.2s): Slow camera pan/track across a clean white 3D scene; hero object drifts in with ease-in-out; giant condensed title text pops in with a scale pop; soft shadows; 30fps
```

<details><summary>English prompt</summary>

```text
Shot 1 (0.0-4.1s): Slow camera pan/track across a clean white 3D scene; hero object drifts in with ease-in-out; giant condensed title text pops in with a scale pop; soft shadows; 30fps
Shot 2 (4.1-6.5s): Slow camera pan/track across a clean white 3D scene; hero object drifts in with ease-in-out; giant condensed title text pops in with a scale pop; soft shadows; 30fps
Shot 3 (6.5-9.2s): Slow camera pan/track across a clean white 3D scene; hero object drifts in with ease-in-out; giant condensed title text pops in with a scale pop; soft shadows; 30fps
```

</details>

**G2 · 3D render · shots #5, #6, #7 · 8.5s**

- References: `@视频1` source clip 10.1–18.6s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- First-frame image prompt: Minimalist white 3D motion-design scene, bright high-key studio void, soft shadows, one hero 3D object, huge condensed typography, dark red accent, editorial blueprint details, 9:16 vertical
- Alternative: a 3D project. Have an LLM write a Blender script or a Three.js scene; model the characters / props once and render each shot from its own camera. Best for multiple angles and character consistency, and changing copy or shots is just a code change

```text
Vertical 9:16; high key (bright overall, almost no shadows), soft light (almost no lit / shadow edge), cool (daylight / cool-white LED), background clearly blurred (shallow depth of field / portrait mode). Follow the action, camera movement and cutting rhythm of @视频1. Hard cuts between shots.
Shot 1 (0.0–2.7s): Slow camera pan/track across a clean white 3D scene; hero object drifts in with ease-in-out; giant condensed title text pops in with a scale pop; soft shadows; 30fps
Shot 2 (2.7–4.7s): Slow camera pan/track across a clean white 3D scene; hero object drifts in with ease-in-out; giant condensed title text pops in with a scale pop; soft shadows; 30fps
Shot 3 (4.7–8.5s): Slow camera pan/track across a clean white 3D scene; hero object drifts in with ease-in-out; giant condensed title text pops in with a scale pop; soft shadows; 30fps
```

<details><summary>English prompt</summary>

```text
Shot 1 (0.0-2.7s): Slow camera pan/track across a clean white 3D scene; hero object drifts in with ease-in-out; giant condensed title text pops in with a scale pop; soft shadows; 30fps
Shot 2 (2.7-4.7s): Slow camera pan/track across a clean white 3D scene; hero object drifts in with ease-in-out; giant condensed title text pops in with a scale pop; soft shadows; 30fps
Shot 3 (4.7-8.5s): Slow camera pan/track across a clean white 3D scene; hero object drifts in with ease-in-out; giant condensed title text pops in with a scale pop; soft shadows; 30fps
```

</details>

### Local rebuild

- #4 still image + pan/zoom 0.9s: one image + the measured zoom / pan parameters, rendered straight from ffmpeg

### Real material in the picture (the original files are needed)

2 shots, 4.4s (24%) contain real material (screen recordings, screenshots, photos, embedded video); a model cannot stand in for them:

- Shot #2 (00:04.133): UI screenshot, part of the frame x7% y53% w33% h22%
- Shot #6 (00:12.800): UI screenshot, part of the frame x11% y53% w29% h16%

## Shot list

| # | Time | Length | Base picture | Material | Overlays | Camera | Picture | Remake |
|---|---|---|---|---|---|---|---|---|
| 1 | 00:00.000 | 4.13s | 3D render 82% | rendered by the creator | subtitle, title, styled text | smooth move | White void, camera tracks right across a… | AI generation / 3D render · G1 |
| 2 | 00:04.133 | 2.37s | 3D render 81% | mixed (includes real material): UI screenshot | subtitle | smooth move | A Corinthian column (3D model) rises bot… | AI generation / 3D render · G1 |
| 3 | 00:06.500 | 2.73s | 3D render 87% | rendered by the creator | text, subtitle | smooth move | Top-down 3D scene: a spiral notepad on a… | AI generation / 3D render · G1 |
| 4 | 00:09.233 | 0.87s | still image + pan/zoom 75% | rendered by the creator | subtitle, text | whole-frame zoom / pan | Same notepad scene as shot 3, punch-in: … | local ffmpeg move |
| 5 | 00:10.100 | 2.70s | 3D render 83% | rendered by the creator | subtitle | static | Dark-red condensed 'OVEREDITING' spans t… | AI generation / 3D render · G2 |
| 6 | 00:12.800 | 2.03s | 3D render 86% | mixed (includes real material): UI screenshot | subtitle, text | smooth move | Huge dark-red 'STRUCTURE' with italic 'S… | AI generation / 3D render · G2 |
| 7 | 00:14.833 | 3.73s | 3D render 89% | rendered by the creator | text, styled text | smooth move | CTA: a white book/guide cover reading 'S… | AI generation / 3D render · G2 |

## Open questions

- Nothing needs a second look

## Appendix

### Shot by shot

Evidence, probabilities, text tracks and prompts per shot. Folded by default.

<details><summary>#1 00:00.000–00:04.133 · 3D render + code / editor overlays (subtitles, title, styled text)</summary>

![shot_001](shots/shot_001.jpg)

- Probabilities: 3D render 70%, AI-generated video 11%, code / template render 9%（fused_agent）
- Text on objects in the scene (not subtitles): content, comtnt, XZ, is, IS, iS
- Material: rendered by the creator
- Rendered texture: 64% flat colour blocks, 95% of pixels use only 77 colours, 30% axis-aligned edges
- Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.22) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Clean 3D render: glasses are a stable 3D model with consistent soft shadow, no deformation or flicker across frames
- [spideyyy-agent review] Giant 'INVISIBLE' type is flat graphic type composited over the 3D scene, with a red strike line
- [spideyyy-agent review] No photographic noise; near-monochrome white/grey palette
- [spideyyy-agent review] Blueprint grid and axis labels are designed scene dressing, not a real screenshot
- Picture: White void, camera tracks right across a 3D scene: wireframe glasses float over giant condensed type 'INVISIBLE' struck through with a red line; small serif text 'Your content is' appears beside it; faint blueprint grid lines and axis labels (XZ, X4) float in the background; a small dictionary-style definition of 'Video Editing' sits bottom-right. The hook beat.
- Camera / lighting: medium close-up; moving camera (gimbal / handheld pan); high key (bright overall, almost no shadows); key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.0:1 (0.1 stops); soft light (almost no lit / shadow edge)
- Text track (text/bottom): 出
- Text track (subtitle/bottom): visualnarrativesforaudiences / Visualnarrativesforaudiences
- Text track (text/middle): Your
- Text track (subtitle/middle): content / comtnt / XZ / rot ah Editing
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender
  - First-frame image prompt: Minimalist white 3D motion-design scene, bright high-key studio void, soft shadows, one hero 3D object, huge condensed typography, dark red accent, editorial blueprint details, 9:16 vertical
  - Video prompt: Slow camera pan/track across a clean white 3D scene; hero object drifts in with ease-in-out; giant condensed title text pops in with a scale pop; soft shadows; 30fps

</details>

<details><summary>#2 00:04.133–00:06.500 · 3D render + code / editor overlays (subtitles); brings in real material (UI screenshot)</summary>

![shot_002](shots/shot_002.jpg)

- Probabilities: 3D render 72%, AI-generated video 9%, code / template render 7%（fused_agent）
- Text on objects in the scene (not subtitles): topreaure.gowth,andchange, agopsdyersecontextsand, operatecoherentiywhileadapting, Structu e, Structure, Structure-
- Material: mixed (includes real material): UI screenshot
  - UI screenshot: a light UI panel holding 15 text items (15 of them small type)
- Rendered texture: 39% flat colour blocks, 95% of pixels use only 60 colours, 27% axis-aligned edges
- Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.31) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Column capital ornament stays geometrically identical across frames - a stable 3D model, not AI video (no morphing/flicker)
- [spideyyy-agent review] Soft consistent shadow under the capital; flat white void background
- [spideyyy-agent review] The 'UI screenshot' the tool flagged is the typeset dictionary definition block - designed text in the scene, not a real screenshot
- [spideyyy-agent review] No photographic texture or noise anywhere
- Picture: A Corinthian column (3D model) rises bottom-left against a faint architectural blueprint background; bold type 'Structure Problem' sits centre; a small dictionary definition block for 'Structure' is typeset mid-frame. Camera pans right as the column grows.
- Camera / lighting: medium close-up; moving camera (gimbal / handheld pan); high key (bright overall, almost no shadows); key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.1:1 (0.1 stops); soft light (wide lit-to-shadow ramp)
- Text track (subtitle/bottom): topreaure.gowth,andchange / agopsdyersecontextsand / operatecoherentiywhileadapting / topresure.growth.andchange
- Text track (subtitle/middle): It'sa / Probl / Problem / Problerm
- Text track (subtitle/middle): Structu e / Structure
- Text track (subtitle/middle): Structure- / Structureistheorganized / arrangementofpartswithina / wholesapinstabiity,funtn,
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender; real material the user must supply: UI screenshot (part of the frame x7% y53% w33% h22%)
  - First-frame image prompt: Minimalist white 3D motion-design scene, bright high-key studio void, soft shadows, one hero 3D object, huge condensed typography, dark red accent, editorial blueprint details, 9:16 vertical
  - Video prompt: Slow camera pan/track across a clean white 3D scene; hero object drifts in with ease-in-out; giant condensed title text pops in with a scale pop; soft shadows; 30fps

</details>

<details><summary>#3 00:06.500–00:09.233 · 3D render + code / editor overlays (text labels, subtitles)</summary>

![shot_003](shots/shot_003.jpg)

- Probabilities: 3D render 75%, code / template render 9%, AI-generated video 6%（fused_agent）
- Text on objects in the scene (not subtitles): jfyour script is, Weak
- Material: rendered by the creator
- Rendered texture: 51% flat colour blocks, 95% of pixels use only 75 colours, 52% axis-aligned edges
- Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.37) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Notepad paper, spiral binding and pens are stable 3D models with physically consistent soft shadows
- [spideyyy-agent review] Text sits ON the notepad surface as in-scene text, with the red oval drawn over 'Weak'
- [spideyyy-agent review] Geometry identical frame to frame; zero flicker or deformation
- [spideyyy-agent review] Clean high-key white, no photographic noise
- Picture: Top-down 3D scene: a spiral notepad on a white surface with two pens top and bottom; italic serif text 'if your script is' writes onto the notepad, 'Weak' appears with a hand-drawn red oval circled around it; 'MOTION DESIGN' in grey condensed type fades in below.
- Camera / lighting: medium close-up; moving camera (gimbal / handheld pan); high key (bright overall, almost no shadows); key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.1:1 (0.1 stops); soft light (almost no lit / shadow edge)
- Text track (subtitle/middle): jfyour script is / Weak
- Text track (text/middle): Weak
- Text track (subtitle/middle): MOTION DESIGN / USEIESS
- Text track (text/middle): ifyourscriptis
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender
  - First-frame image prompt: Minimalist white 3D motion-design scene, bright high-key studio void, soft shadows, one hero 3D object, huge condensed typography, dark red accent, editorial blueprint details, 9:16 vertical
  - Video prompt: Slow camera pan/track across a clean white 3D scene; hero object drifts in with ease-in-out; giant condensed title text pops in with a scale pop; soft shadows; 30fps

</details>

<details><summary>#4 00:09.233–00:10.100 · still image + pan/zoom (designed / rendered graphic) + code / editor overlays (subtitles, text labels)</summary>

![shot_004](shots/shot_004.jpg)

- Probabilities: still image + pan/zoom 75%, screen recording / screenshot 11%, AI-generated video 10%（fused_agent）
- Still source: graphic
- Material: rendered by the creator
- Whole frame moves as one rigid transform (97% inliers, 0.05px residual, no local motion) → pan/zoom on a still image: zoom -0.2%/s, pan 45px/s
- Rendered texture: 43% flat colour blocks, 95% of pixels use only 121 colours, 42% axis-aligned edges
- [spideyyy-agent review] Same notepad and pen models as shot 3, geometry identical - this is a punch-in on the same scene, not a new shot
- [spideyyy-agent review] Whole frame moves as one rigid zoom, which is why the tool read it as still+pan/zoom
- [spideyyy-agent review] 'USELESS' is flat composited title type, dark red (#7d0206)
- Picture: Same notepad scene as shot 3, punch-in: 'USELESS' in huge dark-red condensed capitals slams in below the notepad. Only 0.87 s - a zoom/punch transition beat on the same 3D scene, not a new scene.
- Text track (subtitle/middle): ifyour script is / OVEREDITING
- Text track (text/middle): Weak
- Text track (text/middle): USELESS
- Remake: Still-image move: one image + the measured zoom / pan parameters, reproduced exactly with local ffmpeg

</details>

<details><summary>#5 00:10.100–00:12.800 · 3D render + code / editor overlays (subtitles)</summary>

![shot_005](shots/shot_005.jpg)

- Probabilities: 3D render 73%, AI-generated video 10%, code / template render 8%（fused_agent）
- Material: rendered by the creator
- Rendered texture: 61% flat colour blocks, 95% of pixels use only 120 colours, 42% axis-aligned edges
- Per-frame sharpness oscillates periodically (period 4 frames, correlation 0.52) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Magnifying glass is a stable 3D model - rim, handle and lens distortion stay consistent across frames
- [spideyyy-agent review] Brick wall is a flat designed texture, not a photograph
- [spideyyy-agent review] The lens reveal ('hides the Problem' visible only inside the glass) is a composited mask effect
- [spideyyy-agent review] No flicker, deformation or photographic noise
- Picture: Dark-red condensed 'OVEREDITING' spans the top; a 3D magnifying glass slides across a grey brick wall; inside the lens, small text 'hides the Problem' is revealed. A small definition paragraph sits top-centre.
- Camera / lighting: medium shot; fixed camera (tripod / mount / on the desk); high key (bright overall, almost no shadows); key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.0:1 (0.1 stops); soft light (almost no lit / shadow edge)
- Text track (subtitle/middle): OVEREDITING / OEEITING
- Text track (subtitle/middle): lnidesthe / Problem / hides the
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender
  - First-frame image prompt: Minimalist white 3D motion-design scene, bright high-key studio void, soft shadows, one hero 3D object, huge condensed typography, dark red accent, editorial blueprint details, 9:16 vertical
  - Video prompt: Slow camera pan/track across a clean white 3D scene; hero object drifts in with ease-in-out; giant condensed title text pops in with a scale pop; soft shadows; 30fps

</details>

<details><summary>#6 00:12.800–00:14.833 · 3D render + code / editor overlays (subtitles, text labels); brings in real material (UI screenshot)</summary>

![shot_006](shots/shot_006.jpg)

- Probabilities: 3D render 73%, code / template render 10%, AI-generated video 6%（fused_agent）
- Text on objects in the scene (not subtitles): STRUCTURE
- Material: mixed (includes real material): UI screenshot
  - UI screenshot: a light UI panel holding 13 text items (13 of them small type)
- Rendered texture: 69% flat colour blocks, 95% of pixels use only 63 colours, 42% axis-aligned edges
- Per-frame sharpness oscillates periodically (period 4 frames, correlation 0.38) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Key is a stable 3D model - teeth, bow and shaft geometry identical across frames, consistent drop shadow
- [spideyyy-agent review] Corner brackets are flat graphic marks; 'STRUCTURE' is composited title type
- [spideyyy-agent review] The tool-flagged 'screenshot' is the typeset definition text block, not a real UI screenshot
- [spideyyy-agent review] No photographic noise; white void background
- Picture: Huge dark-red 'STRUCTURE' with italic 'Solves it' beneath; an antique metal key (3D model) stands vertically right of centre inside corner-bracket marks; a dictionary definition of 'Structure' is typeset as a small text block on the left.
- Camera / lighting: medium shot; moving camera (gimbal / handheld pan); high key (bright overall, almost no shadows); key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.1:1 (0.2 stops); soft light (almost no lit / shadow edge)
- Text track (text/middle): STRUCTURE
- Text track (subtitle/middle): Siructure / Structure- / Structureistheorganized / anangementofparts withina
- Text track (subtitle/middle): Solves it / Sohvesit
- Text track (subtitle/middle): frameworkthatguideshow / eemetsreate,nractandendure / overtime.Fourdinarchitecture, / aggebogyandidea
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender; real material the user must supply: UI screenshot (part of the frame x11% y53% w29% h16%)
  - First-frame image prompt: Minimalist white 3D motion-design scene, bright high-key studio void, soft shadows, one hero 3D object, huge condensed typography, dark red accent, editorial blueprint details, 9:16 vertical
  - Video prompt: Slow camera pan/track across a clean white 3D scene; hero object drifts in with ease-in-out; giant condensed title text pops in with a scale pop; soft shadows; 30fps

</details>

<details><summary>#7 00:14.833–00:18.567 · 3D render + code / editor overlays (text labels, styled text)</summary>

![shot_007](shots/shot_007.jpg)

- Probabilities: 3D render 71%, code / template render 15%, AI-generated video 5%（fused_agent）
- Material: rendered by the creator
- Motion beats within the shot: 16.37s
- Rendered texture: 61% flat colour blocks, 95% of pixels use only 40 colours, 37% axis-aligned edges
- Per-frame sharpness oscillates periodically (period 4 frames, correlation 0.54) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Book cover is a clean 3D/card render with soft shadow, stable geometry
- [spideyyy-agent review] Dashed circle and pill button are flat vector-style graphics composited over the scene
- [spideyyy-agent review] 'Want my' and '"structure"' are styled overlay text with pop-in entrances
- [spideyyy-agent review] No faces, no photographic material, no flicker
- Picture: CTA: a white book/guide cover reading 'SCRIPT framework' in dark red sits inside a dashed circle; 'Want my' above it; a pill-shaped button reading '"structure"' pops in below. Slow zoom out to end.
- Camera / lighting: medium shot; moving camera (gimbal / handheld pan); high key (bright overall, almost no shadows); key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.2:1 (0.2 stops); soft light (almost no lit / shadow edge)
- Text track (text/bottom): structure
- Text track (text/middle): SCRIPT
- Text track (text/middle): framework
- Text track (title/top): Want my
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender
  - First-frame image prompt: Minimalist white 3D motion-design scene, bright high-key studio void, soft shadows, one hero 3D object, huge condensed typography, dark red accent, editorial blueprint details, 9:16 vertical
  - Video prompt: Slow camera pan/track across a clean white 3D scene; hero object drifts in with ease-in-out; giant condensed title text pops in with a scale pop; soft shadows; 30fps

</details>

### Metadata clues

- Encoder: `AVC Coding`

### Notes

- Deterministic forensics is reliable on motion, whole-frame pan/zoom, rendered texture and 24→30 fps conversion; telling live action from AI from 3D relies on the VLM and human review.
- Platform transcoding usually strips metadata; missing metadata proves nothing.
- The full data is in `breakdown.json`; agents read the compact view with `rea-video summary`.

## Agent review notes (spideyyy-agent, visual review of 7/7 shots)

### SINGLE BIGGEST STRENGTH: TYPOGRAPHY
The punch words ARE the video. Each beat is one giant condensed word, dark red (#7d0206), 11–19% of frame height, landing exactly on the spoken word — and the 3D objects are just supporting props around it:
- "INVISIBLE" 1.3–3.6s, ~11–13% of frame height, struck through with a red line, while the voice says "Your content is invisible" (0.0–3.6s)
- "USELESS" 8.5–9.6s, ~19% of frame height, slamming in under the notepad as the voice says "motion design is useless"
- "OVEREDITING" 10.0–12.6s, ~15% of frame height, as the voice says "Over-editing hides the problem"
- "STRUCTURE" 13.0–14.6s, ~16% of frame height, as the voice says "Structure solves it"
The type carries the whole argument; remove the 3D objects and the reel still works. That is the copyable rule: one punch word per beat, huge, one accent colour, word-timed.

### Full voiceover (Whisper-small, stems/transcript.txt)
- [0.0–3.6] "Your content is invisible, and it's not an editing problem."
- [4.6–5.7] "It's a structure problem."
- [6.5–9.6] "If your script is weak, motion design is useless."
- [10.1–11.9] "Over-editing hides the problem."
- [12.8–14.0] "Structure solves it."
- [14.8–16.0] "Want my script framework?"
- [16.5–17.2] "Comment structure."
Female voiceover; the tool labels the voice "TTS" and its style "singing" — the "singing" label is a tool artefact (this is spoken narration, not sung). TTS vs human is to confirm by listening; the delivery is clean, evenly paced professional VO.

### Structure / arc (seconds)
- 0.0–4.1 Hook: "Your content is INVISIBLE" — glasses + giant struck-through type
- 4.1–6.5 Diagnosis: "It's a Structure Problem" — Corinthian column rises, blueprint background
- 6.5–10.1 Proof: notepad "if your script is Weak" → punch-in "USELESS" (0.87s)
- 10.1–12.8 Twist: "OVEREDITING hides the Problem" — magnifying glass over brick wall
- 12.8–14.8 Solution: "STRUCTURE Solves it" — antique key
- 14.8–18.6 CTA: "Want my SCRIPT framework?" book cover + pill button "structure" (comment trigger)

### Reviewer disagreements with the tool (my judgement, not the tool's verdict)
- Shot 4 (9.23–10.10s, tool: still_motion 0.75) is NOT a distinct shot: it is a 0.87s punch-in zoom on the same 3D notepad scene as shot 3 — same models, identical geometry, only framing changes. Real pace is 6 scenes, ~3.1s each, not 7 shots.
- "Real material: UI screenshot (4.4s)" in shots 2 and 6 is a misread in my judgement: the flagged regions are typeset dictionary-definition text blocks composited inside the 3D scene, not real screenshots. No real photographic/UI material in this reel as far as I can see from the frames.
- AI vs 3D: the tool leans 3D render (95%) with AI video as runner-up (up to 0.25 on shot 1). I agree with 3D: the ornate column capital, the key's teeth, the notepad spiral and the glasses stay geometrically identical across frames with zero flicker or morphing — AI video would wobble on those details. Confident this is a Blender/Cinema 4D-style 3D render composited in an editor, not AI video. (Pixel-level certainty is impossible on a recompressed Instagram download — to confirm, the creator's own project file would settle it.)

### Build rules to copy
- Typography: hero punch words in a heavy condensed sans, dark red #7d0206 on white, 11–19% of frame height (INVISIBLE ~12%, USELESS ~19%, OVEREDITING ~15%, STRUCTURE ~16%); supporting serif italic for the setup line ("if your script is", ~5–6% of frame height); small dictionary-definition text blocks in grey, ~1.5–2% of frame height, as scene dressing. One accent colour only.
- Captions: NOT word-by-word captions — the spoken lines appear as designed scene text / titles, not a caption track. The 12 "subtitle lines" the tool found are the OCR of in-scene text. Subtitle-style small grey text appears only as the definition blocks.
- Cut pacing: 6 real scenes in 18.6s, ~3.1s each (~19 cuts/min on the tool count); all hard cuts except the punch-in zoom at 9.23s; cuts land on voice beats, not the music beat.
- Camera: slow continuous pan/track/dolly inside the 3D scene in every shot; no shake; ease-in-out moves.
- Colour grade: near-monochrome white/grey/black, cool daylight, soft shadows; single dark-red accent.
- Music: 110 BPM, F major, stock-library bed; sections 4.0–11.0s and 14.5–18.0s (drops out under the CTA); not beat-synced to the cuts.
- SFX: 13 total — 5 whoosh, 6 ding, 2 pop; 7 land on text/sticker pops (0.58s whoosh on "Your" in, 1.06s ding, 2.01s ding, 3.12s ding, 6.01s whoosh, 15.08s pop on "Want my", 17.0s pop on the "structure" pill). SFX count from the tool is low-confidence — the anchored list above is the usable one.
- B-roll / props: one hero 3D object per scene (glasses, column, notepad+pens, magnifying glass+brick wall, antique key, book cover). All rendered, none photographic — rebuild as 3D models or clean vector/3D-style graphics, never stock photos.
- Audio: voice ratio 0.618, RMS −15.6 dBFS, peak −0.5 dBFS; voice segments 0–3.5, 5–8.5, 10.5–11.5, 12.5–13.5, 15–17.5s.
- Stems: NOT separated — decompose ran with --no-stems (memory). stems/ holds original.wav + Whisper-small transcript only. Separated vocals/music stems were not produced; re-run `rea-video stems` on a quiet machine if needed.
