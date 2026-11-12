# Video breakdown: reel-DeXDu86snYE.mp4

**Verdict**: Mixed production: 3D render 78% + code / template render 22%; overlays: styled text, static sticker, subtitles, title (composited in code / an editor); audio: voice + music 80.7BPM (stock library music) + 35 sound effects; packaging: 22 subtitle lines, styled text ×5, text labels ×13, stickers / GIFs ×3, 26 sound effects land on text / sticker pops

- 29.6s · 720×1280 · 30.0fps · 9:16; 5 shots, 5.92s average; transitions: cut×4
- Confidence (duration-weighted) 88%; decided by: deterministic forensics + agent image review; spideyyy-agent reviewed 5/5 shots by eye; merged into the verdict
- Remake: 4 3D render shots → 3 generation units, 3 Seedance 2.5 calls; code render / screen capture 1 shot → 1 code project (see “Remake plan”)
- ⚠️ 1 open questions, see “Open questions” first: voice source to confirm: leaning to confirm (43%)

<!--mix-->

| Base picture | Duration | Share |
|---|---|---|
| 3D render | 23.0s | 78% |
| code / template render | 6.6s | 22% |

![storyboard](storyboard.jpg)

## Content and structure

- No whole-video summary (needs the VLM or an agent watching the full video); subtitle text is under “Packaging layer”

## Cast, scenes and props

For the remake, give every character one reference image (`@image`) used across all generation units and copy the look below into the first-frame prompts, so the character stays the same from shot to shot.

| Id | Name | Kind | Look | Role | Voice | Shots |
|---|---|---|---|---|---|---|
| A | The balloon | product | Glossy saturated-orange latex balloon, perfect ellipsoid, soft white specular band, small knotted tail at the bottom | Protagonist — the object the viewer is made to wait for; revealed at ~12s to be  | — | #1, #2, #3, #4, #5 |
| B | The needle | other | Long thin steel needle, vertical, reflective shaft, sharp point | Antagonist / promise — descends for 23 seconds and finally pops the balloon | — | #1, #2, #3, #4, #5 |

**Scenes**

| Scene | Where | When | Set / light | Shots |
|---|---|---|---|---|
| S1 | Black void (3D scene) | Whole video | Pure black background, single warm key light from upper right, orange balloon as the only object | #1, #2, #3, #4, #5 |
| S2 | Phone mockup (composited Instagram feed) | ~16-21.7s | iPhone-style frame centred on black, 'For you' feed, 'your.brand' / 'FYD Studios' accounts, fast clips inside | #2 |

**Props / products / logos**

- FRAMES TO IMPACT countdown (shots #1, #2): Large white numerals 209→001, bottom-centre, 0-7.7s; turns orange under 040; the hook that makes viewers wait
- 'watching X.Xs' pill (shots #2, #3, #4, #5): Small dark pill with orange dot, top-centre, live elapsed timer 7.5-29.5s; narrates the viewer's own retention back to them
- Wireframe mesh overlay (shots #2): Orange triangle mesh over the dented balloon + micro-labels 'balloon_latex.mesh 127,680 polys / needle_steel.mesh 1.0 mm / no camera. no balloon.', ~12-14.5s — 
- FYD Studios logo (shots #5): Flat orange 4-point-star mark + 'FYD STUDIOS' wordmark, ~24-29.6s
- DM 'POP' CTA pill (shots #5): Outlined pill, 'DM "POP" for a free ad idea', + 'fydstudios.com', ~26-29.6s

## Sound

![audio](audio.png)

- loudness -16.9 dBFS, peak -1.8 dBFS; each clip carries its own sound (background jumps 11.3dB at cuts vs 7.0dB within shots)
- Sources: Video type: voice-over / talking head + music → voice: TTS voice-over (leaning, to confirm); music: stock library music; SFX: added in post from an SFX library / editor (leaning, to confirm)

**Voice**

- 32% of the duration; pitch about 128.2Hz (male-leaning); sung
- Source: to confirm (tts 43%, human_recording 43%, ai_video_native 14%)
- Remake: capsule-cinema DoubaoTTSTool / UniversalTTSTool (or a MiniMax cloned voice); use duration-controlled TTS when it must fit the original time window

**Music**

- Tempo: 80.7 BPM (or 40.4/161.5); key F major (confidence 0.885); 57% of the duration (0.0–17.0s); section changes at 7.0s, 16.0s; ending: ends_early
- Cuts vs beat: 0% of cuts land on a beat (chance: about 11%)
- Source: stock library music (existing_library 60%, ai_generated 20%, popular_song 20%)
  - The music is a bed under the picture: in a regular video the bed usually comes from a stock library (prior)
  - How to confirm: Check the music tag on the original Douyin / Xiaohongshu / TikTok post: a song title → existing track; "original sound - @creator" → uploaded by the creator (for music videos, usually an AI song)
  - How to confirm: Run it through Shazam / ACRCloud or another song-ID service: a hit means an existing song
- Remake: The original track leans stock library music: search a library by BPM / mood / key for a similar track, or generate a royalty-free track in a similar style with AI

**Sound effects** (35)

<details><summary>all 35 sound effects</summary>

| Time | Type | Description | On screen | Basis |
|---|---|---|---|---|
| 0.61s | pop | text label "189" appears | counter "189" appears | deterministic_anchored |
| 0.99s | whoosh | text label "174" appears | counter "174" appears | deterministic_anchored |
| 1.62s | pop | text label "159" appears | counter "159" appears | deterministic_anchored |
| 1.99s | whoosh | text label "144" appears | counter "144" appears | deterministic_anchored |
| 2.58s | pop | text label "129" appears | counter "129" appears | deterministic_anchored |
| 3.00s | whoosh | text label "114" appears | counter "114" appears | deterministic_anchored |
| 3.45s | ding | text label "099" appears | counter "099" appears | deterministic_anchored |
| 4.04s | pop | text label "084" appears | counter "084" appears | deterministic_anchored |
| 4.49s | whoosh | text label "069" appears | counter "069" appears | deterministic_anchored |
| 4.97s | ding | text label "054" appears | counter "054" appears | deterministic_anchored |
| 5.47s | ding | text label "039" appears | counter "039" appears | deterministic_anchored |
| 6.11s | ding | text label "024" appears | counter "024" appears | deterministic_anchored |
| 7.49s | ding | text label "watching 17.7s N" appears | counter "watching 17.7s N" appears | deterministic_anchored |
| 10.97s | pop | styled text "that" appears | subtitle "A balloon that" appears | deterministic_anchored |
| 12.06s | whoosh | text label "balloon_latex.me" appears | subtitle "327,680po1ys 1.0" appears | deterministic_anchored |
| 12.99s | ding | text label "noballoon" appears | subtitle "And you're still" appears | deterministic_anchored |
| 14.51s | ding | text label "waiting for it t" appears | subtitle "waiting for it t" appears | deterministic_anchored |
| 15.31s | pop | — | — | signal candidate (low confidence) |
| 17.53s | pop | — | subtitle "that was" appears | signal candidate (low confidence) |
| 17.72s | whoosh | — | — | signal candidate (low confidence) |
| 19.18s | ding | — | subtitle "We" appears | signal candidate (low confidence) |
| 21.08s | pop | text label "can't scroll pas" appears | styled text "can't scroll pas" appears | deterministic_anchored |
| 21.52s | click | — | counter "watching 23.2s" appears | signal candidate (low confidence) |
| 21.65s | pop | — | counter "watching 23.2s" appears | signal candidate (low confidence) |
| 21.86s | ding | — | cut | signal candidate (low confidence) |
| 22.93s | hit | — | cut | signal candidate (low confidence) |
| 22.99s | hit | — | cut | signal candidate (low confidence) |
| 24.46s | pop | text label "STUDIOS" appears | title "FYD" appears | deterministic_anchored |
| 25.01s | pop | — | — | signal candidate (low confidence) |
| 25.47s | whoosh | — | subtitle "STUDIOS" appears | signal candidate (low confidence) |
| 25.95s | ding | — | text label "DM"Pop"for a fre" appears | signal candidate (low confidence) |
| 26.62s | pop | — | subtitle "fydstudios.com" appears | signal candidate (low confidence) |
| 26.96s | pop | — | — | signal candidate (low confidence) |
| 27.88s | pop | — | — | signal candidate (low confidence) |
| 28.09s | ding | — | — | signal candidate (low confidence) |

</details>

- Source: added in post from an SFX library / editor (library_editor 57%, ai_native 29%, live_sync 14%)
- Remake: Place by timestamp: capsule-cinema SoundEffectsTool / an SFX library, or synthesise procedurally like the plush recipe (pitched to the music key)

## Camera, lighting and editing

- Visual style: Glossy 3D product-render minimalism: one orange balloon on a black void, warm specular, flat orange/white typography, meta retention-hook copy
- Framing: shot size medium close-up 94%, close-up 6%; subject is the in-focus region (no face; shot size is an estimate)
- Camera: fixed camera (tripod / mount / on the desk) 89%, moving camera (gimbal / handheld pan) 11%; typical move push-in
- Lighting: night / low-light ambient, no dedicated fill. Key light frame right (side light), from above (ceiling light / street lamp / high source); lighting ratio about 3.2:1 (1.7 stops); hard light (sharp shadow edge); colour temperature neutral (about 5000K); subject and background differ in colour temperature: mixed sources (e.g. warm lamp + cool window light / screen); background clearly blurred (shallow depth of field / portrait mode)
- (not live footage: the above describes the light in the picture, for generation prompts, not a shooting plan)
- Grade: vivid, high saturation; high saturation, normal contrast, normal blacks, overall neutral
- Editing: 8.1 cuts per minute, 5.92s average shot; no live-action shots

<details><summary>Per-item measurements and image readings (9)</summary>

| Aspect | Item | Verdict | Sources |
|---|---|---|---|
| Framing | shot size | medium close-up | measured |
| Camera | camera support | fixed camera (tripod / mount / on the desk) | measured |
| Camera | set-ups / locations | Virtual 3D camera only: locked-off wide (0-1.8s), slow macro push-in on the balloon crown (1.8-16s), held macro for the pierce/pop (21.7-24s). No real camera. | agent review |
| Camera | likely gear | Blender / Cinema 4D / Houdini-style 3D render (balloon soft-body + needle), composited and captioned in an editor (After Effects / CapCut-class tool); phone mockup is a UI composite | agent review |
| Lighting | soft / hard | hard light (sharp shadow edge) | measured |
| Lighting | colour temperature | neutral (about 5000K) | measured |
| Lighting | overall lighting | 3D studio lighting, not photographed: warm key from upper frame-right, soft specular band across the balloon, pure black void background, no fill — the balloon's own bounce lights the dent interior. Wireframe reveal (12-14.5s) is lit by the mesh itself. | agent review |
| Grade | colour grade | vivid, high saturation | measured |
| Grade | overall grade | Vivid high-saturation orange (#E85A17-ish) on black; neutral-to-warm; crushed blacks, glossy highlights; captions white with the key word in orange; logo flat orange gradient | agent review |

</details>

- Note: lighting ratio, soft / hard, colour temperature and shot size are measured on the subject's pixels (the face when there is one, otherwise the in-focus region, which is an estimate); platform transcodes crush the shadows, so hardness and fill read conservative; camera angle, light source, catchlight and rim light follow the image readers. Where measurement and readers disagree, both are listed.

## Packaging layer (subtitles / styled text / stickers / sound-effect hits)

- 22 subtitle lines (bottom/middle/top, up to 2 rows): black text, keywords highlighted in grey, line height 2.2%; entrance: hard in×9, type-on×7, fade in×1, scale pop×1; keywords change colour as they are spoken
- styled text ×5 (large size, multi-colour / gradient, tilted, orange fill, moves with the picture, no outline or box): "for 7", "that", "that was your ", "can't scroll", "can't scroll p"
- title ×2: "FYD", "STUDIOS"
- text label ×14: "REC00:00:04:07", "balloon_latex.", "no camera.no b", "1.0mm", "noballoon", "nocamera." …
- counter ×16: "204", "189", "174", "159", "144", "129" …
- Stickers / GIFs: '100MM MACRO' top-right camera-HUD label (follows the '85MM' label of shot 001) ×1, Orange wireframe triangle-mesh overlay over the dented balloon (3D viewport reveal, not a sticker) ×1, Phone mockup frame (iPhone-style device + Instagram feed UI) composited over black, with clips playing inside ×1
- SFX hits on: counter_in ×15, subtitle in ×8, cut ×3, styled text in ×1, title in ×1, text label in ×1
- Placed by spoken line ×7 (with new wording they follow the line, not the old second): text label "1.0mm" → 0.0s into "327,680po1ys 1.0mm", on "10mm", text label "FYD Studios" → 2.5s into "FYD Studios", on "fydstudios", Orange wireframe triangl → 0.0s into "327,680po1ys 1.0mm" …
- Exports: `packaging/subtitles.srt`, `packaging/overlays.ass`, `packaging/timeline.json` (SRT is the subtitle timeline; ASS carries colour, outline, position and entrance animation, swap in the original font; timeline.json is the full timeline)

<details><summary>text timeline (55 rows)</summary>

| Time | Kind | Text | Style | In / out | SFX |
|---|---|---|---|---|---|
| 0.00–1.80s | subtitle | 85MM | black text, keywords highlighted in grey, line height 1.9% (about 24px) | hard out | — |
| 0.00–7.70s | text label | REC00:00:04:07 | black text, keywords highlighted in grey, line height 1.7% (about 22px) | hard out | — |
| 0.00–7.60s | subtitle | FRAMES TO IMPACT | black text, line height 1.5% (about 19px) | fade out | — |
| 0.00–0.10s | counter | 204 | white text, black outline, line height 4.8% (about 61px) | hard out | — |
| 0.50–0.60s | counter | 189 | white text, brown outline, line height 4.8% (about 62px) | hard in / hard out | pop |
| 1.00–1.10s | counter | 174 | white text, black outline, line height 4.9% (about 63px) | hard in / hard out | whoosh |
| 1.50–1.60s | counter | 159 | white text, black outline, line height 4.9% (about 63px) | hard in / hard out | pop |
| 1.80–7.70s | subtitle | 100MMMACRO | black text, bold, line height 1.5% (about 19px) | hard in / fade out | — |
| 2.00–2.10s | counter | 144 | white text, black outline, line height 5.0% (about 64px) | hard in / hard out | whoosh |
| 2.50–2.60s | counter | 129 | white text, line height 5.0% (about 64px) | hard in / hard out | pop |
| 3.00–3.10s | counter | 114 | white text, black outline, line height 5.0% (about 64px) | hard in / hard out | whoosh |
| 3.50–3.70s | counter | 099 | white text, brown outline, line height 4.8% (about 62px) | hard in / hard out | ding |
| 4.00–4.10s | counter | 084 | white text, black outline, line height 4.9% (about 63px) | hard in / hard out | pop |
| 4.50–4.60s | counter | 069 | white text, black outline, line height 4.8% (about 62px) | hard in / hard out | whoosh |
| 5.00–5.10s | counter | 054 | white text, brown outline, line height 4.9% (about 63px) | hard in / hard out | ding |
| 5.50–5.60s | counter | 039 | orange text, keywords highlighted in brown, line height 4.8% (about 61px) | hard in / hard out | ding |
| 6.00–6.10s | counter | 024 | orange text, keywords highlighted in brown, line height 4.9% (about 63px) | hard in / hard out | ding |
| 6.50–7.10s | counter | 001 | orange text, keywords highlighted in brown, line height 4.8% (about 61px) | fade in | — |
| 7.50–21.10s | counter | watching 17.7s ⏎ Now imagine | black text, keywords highlighted in white, line height 2.0% (about 26px) | fade in / shrink out | ding |
| 7.50–10.80s | subtitle · follows an object | You just watched a balloon | white text, white outline, keywords highlighted in brown, line height 2.9% (about 37px) | type-on / fade out | — |
| 8.50–10.80s | subtitle | for 7 seconds. | brown text, line height 4.6% (about 59px) | hard out | — |
| 9.50–9.70s | styled text | for 7 | white text, brown outline, keywords highlighted in orange, line height 4.8% (about 61px) | hard in / hard out | — |
| 11.00–12.60s | subtitle · follows an object | A balloon that | orange text, white outline, line height 2.7% (about 34px) | type-on / fade out (bounces / changes colour midway) | pop |
| 11.00–11.30s | styled text | that | orange text, line height 3.0% (about 38px) | hard in / slide out | — |
| 11.50–12.60s | subtitle | doesn't exist. | black text, keywords highlighted in orange, line height 4.4% (about 56px) | type-on / hard out | — |
| 12.00–14.10s | subtitle | 327,680po1ys ⏎ 1.0mm | black text, keywords highlighted in grey, line height 1.7% (about 22px) | hard in / hard out (bounces / changes colour midway) | whoosh |
| 12.00–14.10s | text label | balloon_latex.mesh ⏎ needle_steel.mesh | black text, keywords highlighted in orange, line height 1.5% (about 19px) | hard in / hard out | — |
| 12.00–12.60s | text label | no camera.no balloon | black text, line height 1.7% (about 22px) | hard in / hard out | — |
| 12.00–12.10s | text label | 1.0mm | brown text, keywords highlighted in brown, line height 1.6% (about 20px) | hard in / hard out | — |
| 13.00–15.90s | subtitle · follows an object | And you're still here, | black text, white outline, line height 2.8% (about 36px) | type-on / hard out (bounces / changes colour midway) | ding |
| 13.00–13.60s | text label | noballoon | black text, keywords highlighted in grey, line height 1.6% (about 20px) | hard in / hard out | — |
| 13.00–13.60s | text label | nocamera. | black text, keywords highlighted in grey, line height 1.3% (about 17px) | hard in / hard out | — |
| 13.50–13.60s | subtitle | needle steel mesh | black text, line height 1.9% (about 25px) | hard in / hard out | — |
| 14.00–14.10s | subtitle | nocamera ne balloon | black text, keywords highlighted in grey, line height 1.6% (about 21px) | hard in / hard out | — |
| 14.00–14.10s | subtitle | 1-0mm | black text, keywords highlighted in grey, line height 1.6% (about 20px) | hard in / hard out | — |
| 14.50–15.60s | subtitle · follows an object | waiting for it to pop. | white text, brown outline, keywords highlighted in orange, line height 5.7% (about 73px) | type-on / hard out | ding |
| 15.00–16.10s | text label | your.brand | white text, line height 2.8% (about 36px) | hard out | — |
| 16.00–19.10s | subtitle · follows an object | Now imagine | black text, white outline, line height 3.0% (about 39px) | type-on / hard out | — |
| 16.00–21.10s | text label | 9:41 | white text, line height 1.7% (about 22px) | pop / hard out (bounces / changes colour midway) | — |
| 16.00–16.10s | text label | For you | white text, line height 3.2% (about 41px) | hard in / hard out | — |
| 16.50–21.10s | text label | Foryou | black text, white outline, line height 2.1% (about 27px) | fade in | — |
| 16.50–18.10s | text label | your.brand | grey text, keywords highlighted in white, line height 2.0% (about 25px) | slide in (bounces / changes colour midway) | — |
| 16.50–21.10s | subtitle | FYD Studios | black text, line height 2.0% (about 26px) | fade in / hard out (bounces / changes colour midway) | — |
| 17.50–17.60s | subtitle | that was | white text, line height 4.9% (about 63px) | hard in / hard out | pop |
| 18.00–19.10s | styled text | that was your brand. | orange text, keywords highlighted in white, line height 6.0% (about 77px) | hard in / hard out | — |
| 19.00–19.10s | subtitle | We | black text, white outline, line height 2.7% (about 34px) | hard out | ding |
| 19.00–21.10s | text label | FYD Studios | black text, white outline, line height 2.0% (about 26px) | fade in / hard out | — |
| 19.50–21.10s | subtitle · follows an object | We make films people | black text, white outline, line height 3.0% (about 38px) | type-on / hard out | — |
| 19.50–20.70s | styled text | can't scroll | orange text, line height 4.3% (about 55px) | type-on / hard out | — |
| 20.00–20.10s | subtitle | FYDStudios | black text, white outline, line height 1.8% (about 23px) | hard in / hard out | — |
| 21.00–21.10s | styled text | can't scroll past. | orange text, line height 5.3% (about 68px) | hard in / hard out | pop |
| 21.00–21.10s | text label | 46EEK572 | grey text, grey outline, line height 2.7% (about 35px) | hard in / hard out | — |
| 21.50–22.60s | subtitle | 22.7s | black text, line height 1.9% (about 24px) | hard in / hard out | — |
| 25.40–29.60s | subtitle | STUDIOS | orange text, keywords highlighted in brown, line height 2.3% (about 30px) | hard in | whoosh |
| 26.50–29.60s | subtitle | fydstudios.com | grey text, line height 1.7% (about 22px) | pop | pop |

</details>

**Stickers / GIFs / picture-in-picture**

| Time | Kind | Position | Motion | Confidence | Crop |
|---|---|---|---|---|---|
| 1.80–7.70s | '100MM MACRO' top-right camera-HUD label (follows the '85MM' label of shot 001) | top-right corner | static | confirmed | — |
| 12.00–14.50s | Orange wireframe triangle-mesh overlay over the dented balloon (3D viewport reveal, not a sticker) | full frame, over the balloon | static | confirmed | — |
| 16.00–21.70s | Phone mockup frame (iPhone-style device + Instagram feed UI) composited over black, with clips playing inside | centred, ~60% of frame height | static | confirmed | — |

| Time | Layer | Spoken line |
|---|---|---|
| 12.00s | text label "1.0mm" | 0.0s into "327,680po1ys 1.0mm", on "10mm" |
| 12.00s | Orange wireframe triangl | 0.0s into "327,680po1ys 1.0mm" |
| 16.00s | Phone mockup frame (iPho | 0.5s before "FYD Studios" |
| 18.00s | styled text "that was your " | 1.5s into "FYD Studios" |
| 19.00s | text label "FYD Studios" | 2.5s into "FYD Studios", on "fydstudios" |
| 19.50s | styled text "can't scroll" | 3.0s into "FYD Studios" |
| 21.00s | styled text "can't scroll p" | 4.5s into "FYD Studios" |

Remake: burn subtitles and styled text in with `packaging/overlays.ass` (ffmpeg -vf ass=overlays.ass), or rebuild them from timeline.json in CapCut / Remotion; stickers and GIFs need matching assets (meme / GIF libraries), crops are under packaging/.

## Remake plan

**4 3D render shots → 3 generation units, 3 Seedance 2.5 calls; code render / screen capture 1 shot → 1 code project**

- The default engine Seedance 2.0（含 Mini / Fast） cannot generate several shots in one call; with it you would generate shot by shot, 4 times. This plan is for Seedance 2.5 (≤30s per call, multi-shot in one call), 3 calls in total
- Grouping: AI shots in the same scene joined by hard cuts are generated in one call; ≤30s per call; consecutive hard cuts inside a unit preferably ≤8s, at most 10s; split at dissolves / fades and scene changes
- Audio: the model can generate action sound effects and ambience along with the picture; voice-over is better done as separate TTS and mixed in, so copy and timing stay editable
- Packaging: the subtitle, text label, counter, styled text, sticker on the generated shots is post-production packaging: keep it out of the prompts, erase it from reference frames, and lay it back on from the packaging timeline after generation (assemble --overlays)

### Generation units

| Unit | Shots | Time | Duration | Mode | Continuity |
|---|---|---|---|---|---|
| G1 | #1 | 0.0–1.8s | 1.8s | single shot | first frame: generate an image matching the composition of source shot 1's first frame (shots/shot_001_first.jpg) |
| G2 | #2 | 1.8–21.7s | 19.9s | single shot | first frame: generate an image matching the composition of source shot 2's first frame (shots/shot_002_first.jpg) |
| G3 | #3–#4 | 21.7–23.0s | 1.3s | multi-shot | first frame = last frame of G2, continue the action |

**G1 · 3D render · shots #1 · 1.8s**

- References: `@视频1` source clip 0.0–1.8s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- First-frame image prompt: 黑色背景中央一个橙色气球，表面光滑有高光，顶部一根垂直钢针正向下逼近，电影感3D渲染，竖屏9:16
- Generate 4s and trim to 1.8s (very short shots are unstable when generated on their own)
- Alternative: a 3D project. Have an LLM write a Blender script or a Three.js scene; model the characters / props once and render each shot from its own camera. Best for multiple angles and character consistency, and changing copy or shots is just a code change

```text
Vertical 9:16; night / low-light ambient, no dedicated fill, hard light (sharp shadow edge), neutral (about 5000K), background clearly blurred (shallow depth of field / portrait mode). Follow the action, camera movement and cutting rhythm of @视频1.
钢针从画面顶部匀速垂直下降，气球静止，镜头缓慢推近，倒计时数字不断减少
```

<details><summary>English prompt</summary>

```text
A steel needle descends vertically from the top of frame toward a glossy orange balloon centred on a pure black background; slow push-in; a large countdown number ticks down at the bottom.
```

</details>

**G2 · 3D render · shots #2 · 19.9s**

- References: `@视频1` source clip 1.8–21.7s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- First-frame image prompt: 黑色背景上橙色气球顶部被钢针压出深窝的微距特写，3D渲染，高光柔和，竖屏9:16
- Alternative: a 3D project. Have an LLM write a Blender script or a Three.js scene; model the characters / props once and render each shot from its own camera. Best for multiple angles and character consistency, and changing copy or shots is just a code change

```text
Vertical 9:16; night / low-light ambient, no dedicated fill, hard light (sharp shadow edge), neutral (about 5000K), background clearly blurred (shallow depth of field / portrait mode). Follow the action, camera movement and cutting rhythm of @视频1.
钢针缓慢压入气球顶部形成深窝，气球表面平滑变形，镜头缓慢推近；随后画面切换成线框网格透视，再切到手机样机播放快剪蒙太奇
```

<details><summary>English prompt</summary>

```text
Extreme macro of a steel needle pressing a deep dent into the crown of a glossy orange balloon, smooth 3D soft-body deformation, slow push-in; the render briefly switches to an orange wireframe mesh, then cuts to a phone mockup playing a fast montage.
```

</details>

**G3 · 3D render · shots #3, #4 · 1.3s**

- References: `@视频1` source clip 21.7–23.0s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- First-frame image prompt: 橙色气球顶部深窝特写，钢针尖端触到窝底，黑色背景，3D渲染微距
- Alternative: a 3D project. Have an LLM write a Blender script or a Three.js scene; model the characters / props once and render each shot from its own camera. Best for multiple angles and character consistency, and changing copy or shots is just a code change

```text
Vertical 9:16; night / low-light ambient, no dedicated fill, hard light (sharp shadow edge), neutral (about 5000K), background clearly blurred (shallow depth of field / portrait mode). Follow the action, camera movement and cutting rhythm of @视频1. Hard cuts between shots.
Shot 1 (0.0–0.5s): 针尖轻触气球凹陷底部，画面几乎静止，等待引爆
Shot 2 (0.5–1.3s): 钢针刺入气球，表面被拉长、变薄、发白，紧绷到极限
```

<details><summary>English prompt</summary>

```text
Shot 1 (0.0-0.5s): Macro of a needle tip touching the floor of a deep dent in a glossy orange balloon on black; near-static hold, tension before the pop.
Shot 2 (0.5-1.3s): A needle pierces a glossy orange balloon; the membrane stretches, thins and turns pale around the puncture, macro 3D render.
```

</details>

### Code composition

One Remotion / HTML project rebuilt from the text tracks and layout (text and UI are 100% controllable; changing copy is a data change). An LLM can write this project directly.

- Part 1: shots #5 (23.0–29.6s)

Remake assets (all in the report folder; hand them over together with the data below to whoever writes the code, or to an LLM):
- `shots/shot_XXX_first.jpg` / `_last.jpg`: first / last frame of each shot at full size, for layout, type size and margins
- `shots/shot_XXX_strip.jpg`: key frames about every 0.5 s, to follow the animation
- `shots/shot_XXX_elements.jpg` and `_el_NN.jpg` / `_st_NN.jpg` / `_ly_NN.jpg`: full-size crop of every element once settled, numbered as in the motion timeline; redraw shapes from them, cut out icons, logos and illustrations that cannot be redrawn
- `packaging/overlays.ass`, `packaging/timeline.json`: timing, position and colour of the text

How to build the pictures (by the measured picture type):
- data chart: SVG / D3 scales for axes and marks, numbers counted up with interpolate(), bars / lines grown with spring()

| Shot | Time | Build | Picture | Camera | Colours | On-screen text |
|---|---|---|---|---|---|---|
| #5 | 23.0–29.6s | data chart | Segment A (~23.0-24.0s): the balloon finally pops — orange latex shards scatter across the black frame as the needle retracts upward. Segment B (~24.0-29.6s): black screen, the FYD Studios 4-point-star mark fades/scales in (orange gradient), 'FYD STUDIOS' wordmark below it, then the pill CTA 'DM "POP" for a free ad idea' and 'fydstudios.com' fade in. The 'watching X.Xs' pill keeps counting to 29.5s. | static | ground #060203 · #fda75e #2a1109 #502b1e #e15916 | watching 23.2s / watching 23.7s / watching 24.2s / watching24.7s / watching25.2s / watching 25.7s |

Per-shot motion timeline (measured: positions in % of frame width / height, colours sampled once the element settles; read together with the key-frame strip)

<details><summary>Motion #5 23.0–29.6s · 8 events</summary>

![#5 23.0–29.6s](shots/shot_005_strip.jpg)

- Ground #060203; other main colours #fda75e #2a1109 #502b1e #e15916
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#5 23.0–29.6s](shots/shot_005_elements.jpg)

- S1. never moves: shape / text block · x 40%–47%, y 8%–10% · #514f52 · [crop](shots/shot_005_st_01.jpg)
- Continuous layer: 2% of the frame moves through the whole shot (x 20%–80%, y 8%–55%), e.g. drifting gradients, particle flow, breathing glow
1. 23.07–23.87s · top (x 47%–60%, y 0%–21%) · disappears, unfolds upward (draw-on / grow / wipe), ease-in-out · #36302f · text “watching 23.2s / watching 23.7s / watching 24.2s” · [crop](shots/shot_005_el_01.jpg)
2. 23.13–23.60s · top right (x 56%–100%, y 9%–35%) · disappears, moves rightward, linear · #ff7a36 · [crop](shots/shot_005_el_02.jpg)
3. 23.20–23.33s · top left (x 0%–22%, y 15%–31%) · changes, moves leftward, instant · #0a0301 · [crop](shots/shot_005_el_03.jpg)
4. 23.40–23.80s · bottom right (x 71%–91%, y 89%–100%) · changes, moves rightward, ease-in-out · #020003 · [crop](shots/shot_005_el_04.jpg)
5. 23.47–23.67s · bottom right (x 93%–100%, y 76%–87%) · disappears, moves downward, linear · #3c170a · [crop](shots/shot_005_el_05.jpg)
6. 23.47–23.67s · bottom left (x 0%–4%, y 76%–82%) · disappears, ease-out · #381706 · [crop](shots/shot_005_el_06.jpg)
7. 26.47–26.93s · bottom (x 22%–78%, y 75%–80%) · changes, ease-out · #451915 · text “STUDIOS / DM "pop" for a free ad idea / DM"Pop"for a free ad idea” · [crop](shots/shot_005_el_07.jpg)
8. 26.73–26.93s · bottom (x 40%–58%, y 81%–84%) · appears, slides rightward, linear · #363336 · text “fydstudios.com” · [crop](shots/shot_005_el_08.jpg)

</details>

## Shot list

| # | Time | Length | Base picture | Material | Overlays | Camera | Picture | Remake |
|---|---|---|---|---|---|---|---|---|
| 1 | 00:00.000 | 1.80s | 3D render 86% | rendered by the creator | subtitle, title | smooth move | Wide shot, full orange balloon centred o… | AI generation / 3D render · G1 |
| 2 | 00:01.800 | 19.87s | 3D render 88% | rendered by the creator | subtitle, title, styled text, static sticker | static (subject moves) | Segment A (1.8–~16s): extreme macro of t… | AI generation / 3D render · G2 |
| 3 | 00:21.667 | 0.53s | 3D render 88% | rendered by the creator | title | static | Hard cut back from the phone mockup to t… | AI generation / 3D render · G3 |
| 4 | 00:22.200 | 0.80s | 3D render 89% | rendered by the creator | title | smooth move | The needle pierces the balloon membrane:… | AI generation / 3D render · G3 |
| 5 | 00:23.000 | 6.60s | code / template render 90% | rendered by the creator | — | static | Segment A (~23.0-24.0s): the balloon fin… | code render · Part 1 |

## Open questions

- voice source to confirm: leaning to confirm (43%)

## Appendix

### Shot by shot

Evidence, probabilities, text tracks and prompts per shot. Folded by default.

<details><summary>#1 00:00.000–00:01.800 · 3D render + code / editor overlays (subtitles, title)</summary>

![shot_001](shots/shot_001.jpg)

- Probabilities: 3D render 78%, code / template render 6%, AI-generated video 5%（fused_agent）
- Material: rendered by the creator
- Rendered texture: 52% flat colour blocks, 95% of pixels use only 36 colours, 34% axis-aligned edges
- [spideyyy-agent review] Perfect balloon geometry: smooth ellipsoid, stable specular highlight, no deformation or flicker across 4 sampled frames
- [spideyyy-agent review] Flat pure-black background, zero sensor noise, 95% of pixels use only 36 colours (tool)
- [spideyyy-agent review] Needle descends in a perfectly straight vertical line with constant speed — keyframed 3D motion, not a physical rig
- [spideyyy-agent review] Countdown numerals and REC/85MM labels are composited overlays, not in-scene objects
- Picture: Wide shot, full orange balloon centred on black void, steel needle descending vertically from top frame edge toward the balloon crown. Slow push-in. Composited camera HUD: red REC dot + running timecode top-left, '85MM' top-right, 'FRAMES TO IMPACT' + large countdown numerals (209→160) bottom-centre. No cut inside the shot.
- Camera / lighting: medium close-up; moving camera (gimbal / handheld pan); night / low-light ambient, no dedicated fill; key light frame right (side light); lighting ratio about 2.6:1 (1.4 stops); hard light (sharp shadow edge)
- Text track (subtitle/bottom): FRAMES TO IMPACT / 204 / 189 / 174
- Text track (title/top): REC00:00:00:07 / 85MM / REC00:00:00:22 / REC00:00:01:07
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender
  - First-frame image prompt: 黑色背景中央一个橙色气球，表面光滑有高光，顶部一根垂直钢针正向下逼近，电影感3D渲染，竖屏9:16
  - Video prompt: 钢针从画面顶部匀速垂直下降，气球静止，镜头缓慢推近，倒计时数字不断减少

</details>

<details><summary>#2 00:01.800–00:21.667 · 3D render + code / editor overlays (subtitles, title, styled text, static sticker)</summary>

![shot_002](shots/shot_002.jpg)

- Probabilities: 3D render 70%, code / template render 15%, AI-generated video 5%（fused_agent）
- Text on objects in the scene (not subtitles): 9:41, For you, Foryou
- Material: rendered by the creator
- Motion beats within the shot: 9.30s, 15.77s
- Rendered texture: 50% flat colour blocks, 95% of pixels use only 59 colours, 49% axis-aligned edges
- Per-frame sharpness oscillates periodically (period 3 frames, correlation 0.76) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Macro close-up of the balloon crown denting under the needle: deformation is smooth, symmetric and physically plausible for a 3D soft-body sim, with zero texture boiling or flicker
- [spideyyy-agent review] At ~12-14.5s the render switches to an orange wireframe mesh over the dent — the video itself reveals the CGI construction, with on-screen text 'balloon_latex.mesh 127,680 polys / needle_steel.mesh 1.0 mm / no camera. no balloon.'
- [spideyyy-agent review] From ~16s the frame is a composited phone mockup (Instagram-style 'For you' feed, account 'your.brand' / 'FYD Studios') with fast clips playing inside the phone screen — a code/editor composite, not a camera shot
- [spideyyy-agent review] Tool merged two different segments into one 19.9s shot; see split_suggestion
- [spideyyy-agent review] This shot looks like several cuts merged; suggest splitting at 00:16.000 (3D render→code / template render): Hard cut at ~16s from full-screen 3D balloon to phone-mockup composite; the two halves have different production methods
- Picture: Segment A (1.8–~16s): extreme macro of the balloon crown as the needle presses a deep dent into it; camera slowly pushes in and reframes. Countdown runs 155→001, then captions appear word-by-word: 'You just watched a balloon for 7 seconds.' / 'A balloon that doesn't exist.' / 'And you're still here, waiting for it to pop.' A persistent 'watching X.Xs' pill appears top-centre from ~7.5s. Segment B (~16–21.7s): hard cut to a phone mockup centred on black; inside the phone a fast montage plays (snack/product ad, motorbike rider, sports car rear, couple by a car) while captions read 'Now imagine that was your brand.' / 'We make films people can't scroll past.'
- Camera / lighting: medium close-up; fixed camera (tripod / mount / on the desk); night / low-light ambient, no dedicated fill; key light frame right (side light); lighting ratio about 3.2:1 (1.7 stops); hard light (sharp shadow edge)
- Text track (subtitle/bottom): FRAMES TO IMPACT / 144 / 129 / 114
- Text track (subtitle/bottom): balloon latex.mesh / 327,680p01ys / needle_steel/mesh / 1.0mm
- Text track (subtitle/middle): You just / You just watched a / You just watched a balloon / A balloon
- Text track (subtitle/middle): 9:41 / For you / Foryou / your.brand
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender
  - First-frame image prompt: 黑色背景上橙色气球顶部被钢针压出深窝的微距特写，3D渲染，高光柔和，竖屏9:16
  - Video prompt: 钢针缓慢压入气球顶部形成深窝，气球表面平滑变形，镜头缓慢推近；随后画面切换成线框网格透视，再切到手机样机播放快剪蒙太奇

</details>

<details><summary>#3 00:21.667–00:22.200 · 3D render + code / editor overlays (title)</summary>

![shot_003](shots/shot_003.jpg)

- Probabilities: 3D render 72%, code / template render 13%, AI-generated video 5%（fused_agent）
- Material: rendered by the creator
- The picture is large saturated colour fields with almost no material texture (9% fine-texture pixels; footage, AI and 3D renders keep fabric / skin / noise texture): vector / gradient graphics drawn by code
- Rendered texture: 59% flat colour blocks, 95% of pixels use only 55 colours, 62% axis-aligned edges
- [spideyyy-agent review] DISAGREE with tool (code_render 60%): these frames are the same 3D balloon macro as shot_002 — same dent geometry, same lighting, same 'watching 21.8s' pill, needle touching the dent floor
- [spideyyy-agent review] No vector/flat-colour fields: the image is a continuous shaded 3D surface with soft specular falloff
- [spideyyy-agent review] The 21.67s boundary is just the cut back from the phone mockup to the full-screen balloon; nothing about the picture itself is code-rendered
- Picture: Hard cut back from the phone mockup to the full-screen 3D balloon macro. Needle tip touches the floor of the dent; balloon surface glows where the needle presses. 'watching 21.8s' pill persists top-centre. Static framing, subject barely moves — a held breath before the pop.
- Camera / lighting: close-up; fixed camera (tripod / mount / on the desk); night / low-light ambient, no dedicated fill; key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.0:1 (0.0 stops); soft light (almost no lit / shadow edge)
- Text track (title/top): watching / 22.2s
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender
  - First-frame image prompt: 橙色气球顶部深窝特写，钢针尖端触到窝底，黑色背景，3D渲染微距
  - Video prompt: 针尖轻触气球凹陷底部，画面几乎静止，等待引爆

</details>

<details><summary>#4 00:22.200–00:23.000 · 3D render + code / editor overlays (title)</summary>

![shot_004](shots/shot_004.jpg)

- Probabilities: 3D render 71%, code / template render 14%, AI-generated video 4%（fused_agent）
- Material: rendered by the creator
- The picture is large saturated colour fields with almost no material texture (6% fine-texture pixels; footage, AI and 3D renders keep fabric / skin / noise texture): vector / gradient graphics drawn by code
- Rendered texture: 59% flat colour blocks, 95% of pixels use only 47 colours, 61% axis-aligned edges
- [spideyyy-agent review] DISAGREE with tool (code_render 67%): needle visibly pierces and stretches the balloon membrane; the surface deforms and thins around the puncture with continuous shading — a 3D sim, not flat vector art
- [spideyyy-agent review] Lighting and specular stay consistent with shots 002/003; the 22.2s boundary is an artefact of the brightness change as the membrane stretches, not a production change
- Picture: The needle pierces the balloon membrane: the orange surface stretches, thins and turns translucent white around the puncture point as the needle sinks in. Camera holds the macro framing. The pop itself lands just after this shot ends (~23.0-23.5s).
- Camera / lighting: close-up; moving camera (gimbal / handheld pan); night / low-light ambient, no dedicated fill; key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.1:1 (0.1 stops); soft light (almost no lit / shadow edge)
- Text track (title/top): watching / 22.7s
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender
  - First-frame image prompt: 钢针刺穿橙色气球表面，膜被拉伸变薄发白，微距3D渲染
  - Video prompt: 钢针刺入气球，表面被拉长、变薄、发白，紧绷到极限

</details>

<details><summary>#5 00:23.000–00:29.600 · code / template render</summary>

![shot_005](shots/shot_005.jpg)

- Probabilities: code / template render 58%, 3D render 29%, AI-generated video 4%（fused_agent）
- Material: rendered by the creator
- Rendered texture: 72% flat colour blocks, 95% of pixels use only 8 colours, 35% axis-aligned edges
- 96% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- [spideyyy-agent review] First frame (23.07s) still shows the whole 3D balloon with the needle at its crown, then orange latex shards fly (~23.5s, confirmed in 1fps frames) — the pop is 3D, same render as shots 001-004
- [spideyyy-agent review] From ~24s the frame is pure black with a flat orange 4-point-star logo, 'FYD STUDIOS' wordmark, pill CTA 'DM POP for a free ad idea' and 'fydstudios.com' — flat vector/code graphics, 96% of background pixels never change (tool)
- [spideyyy-agent review] Tool merged the 3D pop and the code logo outro into one shot; see split_suggestion
- [spideyyy-agent review] This shot looks like several cuts merged; suggest splitting at 00:24.000 (3D render→code / template render): Pop (3D) ends ~24s; logo/CTA outro (code render) runs 24-29.6s
- Picture: Segment A (~23.0-24.0s): the balloon finally pops — orange latex shards scatter across the black frame as the needle retracts upward. Segment B (~24.0-29.6s): black screen, the FYD Studios 4-point-star mark fades/scales in (orange gradient), 'FYD STUDIOS' wordmark below it, then the pill CTA 'DM "POP" for a free ad idea' and 'fydstudios.com' fade in. The 'watching X.Xs' pill keeps counting to 29.5s.
- Text track (text in the picture/bottom): FYD / STUDIOS
- Text track (text in the picture/bottom): STUDIOS / DM "pop" for a free ad idea / fydstudios.com / DM"Pop"for a free ad idea
- Text track (text in the picture/middle): FYD / FY! / FY!!
- Text track (text in the picture/top): watching 23.2s / watching 23.7s / watching 24.2s / watching24.7s
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

### Metadata clues

- Encoder: `AVC Coding`

### Notes

- Deterministic forensics is reliable on motion, whole-frame pan/zoom, rendered texture and 24→30 fps conversion; telling live action from AI from 3D relies on the VLM and human review.
- Platform transcoding usually strips metadata; missing metadata proves nothing.
- The full data is in `breakdown.json`; agents read the compact view with `rea-video summary`.

---

## Reviewer addendum — spideyyy-agent (visual review + Whisper, 2026-11-08)

### What the reel is
A 29.6s FYD Studios self-promo ad. A steel needle descends onto a glossy orange balloon for 23 seconds — and the balloon only pops at ~23.5s. The video narrates the viewer's own behaviour back to them ("You just watched a balloon for 7 seconds… A balloon that doesn't exist… And you're still here, waiting for it to pop."), reveals mid-way that the balloon is pure CGI (wireframe + mesh stats), then pitches "Now imagine that was your brand", and closes on the FYD Studios logo + "DM 'POP' for a free ad idea" (fydstudios.com).

### SINGLE BIGGEST STRENGTH: HOOKING
The entire video is one retention trap, and it works on three stacked hooks: (1) a live **"FRAMES TO IMPACT" countdown (209→001, 0–7.7s)** starts in the first frame — no intro, no branding, the payoff is promised immediately and then withheld; (2) the balloon **never pops when expected** — the needle touches the dent at ~7s and just keeps pressing, so the viewer waits through the whole pitch for the pop that only lands at ~23.5s; (3) a persistent **"● watching X.Xs" pill (7.5–29.5s)** turns the viewer's own watch time into the content — the video tells you, live, how long it has held you. Copy this, not the balloon: promise a payoff in frame 1, delay it past the pitch, and show the viewer their own retention.

### Real structure (corrects the tool's shot list)
The tool reports 5 shots, but shots 003/004 are the same continuous 3D balloon take split by a brightness change, and shots 002/005 each merge two different productions. The real edit is 5 segments / 4 hard cuts:
- 0–1.8s — wide 3D: whole balloon + descending needle, REC HUD, "85MM", countdown 209→160.
- 1.8–~16s — macro 3D: needle presses a deep dent; countdown 155→001; wireframe reveal ~12–14.5s ("balloon_latex.mesh 127,680 polys / needle_steel.mesh 1.0 mm / no camera. no balloon."); captions + watching pill.
- ~16–21.7s — phone mockup (code composite): Instagram-style feed ("your.brand" / "FYD Studios") playing a fast montage (snack ad, motorbike, sports car, couple by a car); captions "Now imagine that was your brand." / "We make films people can't scroll past."
- 21.7–~24s — back to 3D balloon: needle pierces (~22.5s), balloon **pops ~23.5s**, orange latex shards fly.
- ~24–29.6s — logo outro (code render): orange 4-point-star mark, "FYD STUDIOS", CTA pill "DM 'POP' for a free ad idea", fydstudios.com.

### Voiceover — confirmed by Whisper-small (stems/whisper-small.txt)
There IS a spoken male voiceover, line-timed to the captions (not word-by-word captions):
- [6.4–10.2] "You just watched a balloon for 7 seconds."
- [10.8–12.4] "A balloon that doesn't exist."
- [12.9–15.5] "And you're still here, waiting for it to pop."
- [16.1–18.4] "Now imagine that was your brand."
- [19.1–21.5] "We make films people can't scroll past."
- [24.0–28.3] "FYD Studios. DM 'POP' for a free ad idea."
Tool's "TTS (leaning, to confirm)" is unconfirmed either way — Whisper proves the words, not the voice's origin. No VO in the first 6.4s: the countdown + music carry the hook alone.

### Build rules (for the next HyperFrames/Remotion build)
- **Typography:** bold grotesque sans (Inter/Archivo-class), white with the key word in orange (#E85A17-ish). Caption lines 4.4–6.0% of frame height (56–77px at 1280h): "doesn't exist." 4.4%, "for 7 seconds." 4.6%, "can't scroll past." 5.3%, "waiting for it to pop." 5.7%, "that was your brand." 6.0%. Countdown numerals 4.8–5.0% (~61–64px). HUD micro-labels 1.5–1.9% (~19–24px). Logo "FYD" 10.1% (~129px), "STUDIOS" 2.3% (~29px), CTA pill 2.2% (~28px).
- **Caption system:** line-based, not word-by-word; each line appears as the VO speaks it; the emphasised word pops larger in orange ("7", "doesn't exist", "pop", "your brand", "can't scroll past"). Max ~2 rows, centred lower-third (y ≈ 0.72–0.78 of frame height for the countdown; captions sit mid-lower frame).
- **Cut pacing:** 4 hard cuts / 29.6s = 8.1 cuts/min, avg segment ~5.9s — but the dominant take is one continuous 21.7s 3D shot. The pacing trick is slowness, not cutting. Cuts do NOT land on the music beat (beat-synced: False).
- **Music:** 80.7 BPM, F major, 0–17s only, section changes at 7.0s and 16.0s; stock-library bed (leaning, to confirm); ends early — the last 12s are VO + SFX only.
- **SFX:** 35 per packaging analysis, 26 landing on text/sticker pops; 16 salient transients detected in the audio (7 pop, 4 ding, 2 whoosh, 2 hit, 1 click). The pop SFX lands on the balloon pop ~23.5s.
- **Colour grade:** vivid, high saturation, orange-on-black, crushed blacks, glossy highlights; warm key from upper frame-right in the 3D scene.
- **Verdict (after review):** 3D render 78% + code/template render 22%, confidence 0.642 → 0.881. Zero live action, zero confirmed AI video — the video itself proves the 3D (wireframe + mesh stats on screen). Rebuild the balloon in Blender/Houdini (soft-body dent + burst), the phone mockup and logo outro in code.

### Corrections to tool output
- shot_003 and shot_004 relabelled code_render → cg_3d (same 3D balloon macro; the boundaries are a brightness change at needle contact and the pierce, not a production change).
- split_suggestion added: shot_002 at 16.0s (3D balloon → phone-mockup composite); shot_005 at 24.0s (3D pop → code logo outro).
- OCR fixes: "127,680 polys" (tool read 327,680), countdown starts at 209 (tool read 204), CTA is DM "POP" (Whisper heard "DMS Pop").
- Uncertainty: origin of the clips inside the phone mockup (stock / client work / AI video) is unconfirmed — to confirm from the creator; voice TTS-vs-human unconfirmed; music stock-vs-AI unconfirmed.
