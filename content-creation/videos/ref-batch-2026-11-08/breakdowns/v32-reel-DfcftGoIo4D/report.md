# Video breakdown: reel-DfcftGoIo4D.mp4

**Verdict**: Mixed production: code / template render 51% + 3D render 48% + live action 1%; overlays: styled text, text labels, subtitles, title (composited in code / an editor); real material used: live footage (1.0s); audio: voice + music 107.7BPM (stock library music) + 49 sound effects; packaging: 47 subtitle lines, styled text ×2, text labels ×31, 48 sound effects land on text / sticker pops

- 65.9s · 1080×1920 · 30.0fps · 9:16; 35 shots, 1.88s average; transitions: cut×7, dissolve×25, jump cut×2
- Confidence (duration-weighted) 76%; decided by: deterministic forensics + agent image review; spideyyy-agent reviewed 35/35 shots by eye; merged into the verdict
- Remake: 25 3D render shots → 16 generation units, 16 Seedance 2.5 calls; live action 1 shot → 1 scene, 1 camera setup; code render / screen capture 9 shots → 1 code project (5 parts) (see “Remake plan”)
- ⚠️ 12 open questions, see “Open questions” first: Shot #1 (0.0–1.0s): live action at only 56% confidence, runner-up cg_3d

## SINGLE biggest strength: THE EVIDENCE-OBJECT THRILLER — B&W grade + one giant object per claim

A news story shot like a film. The whole reel is near-monochrome black-and-white, night/low-light, heavy vignette — the grade IS the tone: this is a thriller, not a news explainer. Inside that grade, every abstract claim becomes one huge visual object you cannot miss:

- **The MEMORANDUM (8–15s):** the memo admission is not quoted in text — it is shown top-down as a physical document on a dark desk, pages + a small photo, held for 7 seconds while the VO says "a US memo says the pair [had] a romantic relationship". The document is the proof; the camera just looks at it.
- **The $4.8BN corridor (45–54s):** "Megaspeed's Malaysian affiliates bought $4.8 billion of Nvidia kit" becomes a 3D server corridor with stacked boxes and a giant "$4.8BN" floating above them — one continuous 3D push-in (the tool split it into 9 "shots"; it is one move). Money as architecture.
- **The Capitol (54–66s):** the closing beat — "House Republicans have given Huang until Wednesday" — is a clean 3D US Capitol on black. Authority as an object, not a headline.
- **The annotation labels (13–18s):** Alice Huang's identity is established by on-screen tags, not narration: "ALICE HUANG / NO RELATION / EXECUTIVE" pinned to her full-figure photo. Three tags do the work of a paragraph.
- **The dissolve edit:** 25 dissolves against 7 cuts — slow, dreamlike, documentary pacing. Nothing hurries; the B&W and the dissolves make 66 seconds feel like a film trailer.

Why this wins: the story is the SAME as our NVIDIA video (Jensen Huang affair / Alice Huang / Megaspeed / H200 / House deadline) — and this reel is the better telling. Our version explains with paper cards; this one shows the memo, the money and the Capitol as objects in a thriller. The steal is the grammar, not the topic: B&W grade + one giant evidence object per claim + dissolves, applied to any person/company special.

**Two honest notes.** (1) My judgement vs the tool: I read the Huang/Alice/stage images as REAL press/event photos; the fusion keeps them as code_render/cg_3d (live action 1% in the verdict) because on the AI/live-action axis the fusion follows the tools. Treat the photo calls as my judgement, not the tool's verdict. (2) This reel shows Alice Huang's face unblurred. That is the opposite of our privacy rule (blurred-face figure) — a deliberate difference, not something to copy.

<!--mix-->

| Base picture | Duration | Share |
|---|---|---|
| code / template render | 33.33s | 51% |
| 3D render | 31.6s | 48% |
| live action | 0.97s | 2% |

![storyboard](storyboard.jpg)

## Content and structure

- No whole-video summary (needs the VLM or an agent watching the full video); subtitle text is under “Packaging layer”

## Cast, scenes and props

For the remake, give every character one reference image (`@image`) used across all generation units and copy the look below into the first-frame prompts, so the character stays the same from shot to shot.

| Id | Name | Kind | Look | Role | Voice | Shots |
|---|---|---|---|---|---|---|
| A | Narrator (male voice-over) | person | voice only, never seen | tells the Huang affair / spy-allegation story as a thriller | male, low, slow, documentary | — |
| B | Jensen Huang | person | real event + keynote photos, B&W grade, leather jacket on stage | the subject: NVIDIA CEO, memo admission, H200 lobbying | — | — |
| C | Alice Huang | person | real event photo, full figure in a light dress, FACE VISIBLE (not blurred) | the alleged Chinese intelligence asset; ex-Megaspeed executive; NO RELATION labe | — | — |

**Scenes**

| Scene | Where | When | Set / light | Shots |
|---|---|---|---|---|
| S1 | Taipei bar/event, night | 2026 | B&W event photos, crowd, low light | — |
| S2 | Memo desk (top-down) | — | dark desk, vignette, MEMORANDUM pages + small photo | — |
| S3 | Abstract black stage: globe, network, server corridor, Capitol | — | B&W, near-monochrome, 3D renders + vector diagrams, giant $4.8BN | — |

**Props / products / logos**

- MEMORANDUM document: the evidence object: memo admission shown top-down as a physical document
- $4.8BN in a server corridor: Megaspeed affiliates bought $4.8B of NVIDIA kit, still boxed
- US Capitol 3D model: closing beat: House Republicans, deadline Wednesday 11 Nov
- Dotted globe + network diagram: US agencies / Singapore / China links

## Sound

![audio](audio.png)

- loudness -17.0 dBFS, peak -0.7 dBFS; sound runs across cuts, laid in post as one bed (background changes 6.5dB at cuts vs 7.0dB within shots)
- Sources: Video type: voice-over / talking head + music → voice: TTS voice-over; music: stock library music; SFX: added in post from an SFX library / editor (leaning, to confirm)

**Voice**

- 66% of the duration; pitch about 155.9Hz (gender unclear); sung
- Source: TTS voice-over (tts 64%, human_recording 27%, ai_video_native 9%)
  - Voice and background sound run across cuts: the voice-over was laid on separately in post (TTS or a human voice-over)
- Remake: capsule-cinema DoubaoTTSTool / UniversalTTSTool (or a MiniMax cloned voice); use duration-controlled TTS when it must fit the original time window

**Music**

- Tempo: 107.7 BPM (or 53.8/215.3); key F major (confidence 0.792); 79% of the duration (0.0–61.5s); section changes at 11.0s, 18.0s; ending: ends_early
- Cuts vs beat: 9% of cuts land on a beat (chance: about 20%)
- Source: stock library music (existing_library 60%, ai_generated 20%, popular_song 20%)
  - The music is a bed under the picture: in a regular video the bed usually comes from a stock library (prior)
  - How to confirm: Check the music tag on the original Douyin / Xiaohongshu / TikTok post: a song title → existing track; "original sound - @creator" → uploaded by the creator (for music videos, usually an AI song)
  - How to confirm: Run it through Shazam / ACRCloud or another song-ID service: a hit means an existing song
- Remake: The original track leans stock library music: search a library by BPM / mood / key for a similar track, or generate a royalty-free track in a similar style with AI

**Sound effects** (49)

<details><summary>all 49 sound effects</summary>

| Time | Type | Description | On screen | Basis |
|---|---|---|---|---|
| 1.56s | ding | text label "JENSEN HUANG CEO" appears | text label "JENSEN HUANG CEO" appears | deterministic_anchored |
| 4.99s | whoosh | text label "US INTELLIGENCE" appears | text label "US INTELLIGENCE" appears | deterministic_anchored |
| 6.94s | pop | text label "一六食产" appears | text label "一六食产" appears | deterministic_anchored |
| 9.03s | pop | — | subtitle "the pair" appears | signal candidate (low confidence) |
| 11.33s | pop | styled text "MEMORANDUM" appears | styled text "MEMORANDUM" appears | deterministic_anchored |
| 13.43s | pop | styled text "ALICE HUANG" appears | subtitle "Alice Huang" appears | deterministic_anchored |
| 16.22s | whoosh | text label "EXECUTIVE MEGASP" appears | text label "EXECUTIVE MEGASP" appears | deterministic_anchored |
| 17.98s | pop | text label "DATACENTRES" appears | text label "DATACENTRES" appears | deterministic_anchored |
| 18.44s | whoosh | text label "DATA" appears | subtitle "data center" appears | deterministic_anchored |
| 19.42s | pop | text label "buys Nvidia" appears | text label "buys Nvidia" appears | deterministic_anchored |
| 20.54s | whoosh | text label "chips" appears | text label "chips" appears | deterministic_anchored |
| 21.33s | ding | text label "US agencies" appears | text label "US agencies" appears | deterministic_anchored |
| 22.62s | pop | text label "Beijing's Minist" appears | text label "Beijing's Minist" appears | deterministic_anchored |
| 23.72s | whoosh | text label "Security" appears | text label "Security" appears | deterministic_anchored |
| 24.86s | ding | text label "recruited her" appears | text label "recruited her" appears | deterministic_anchored |
| 25.59s | ding | text label "MEGASPEED" appears | text label "MEGASPEED" appears | deterministic_anchored |
| 26.38s | ding | text label "him" appears | text label "him" appears | deterministic_anchored |
| 27.07s | pop | text label "her alleged" appears | text label "her alleged" appears | deterministic_anchored |
| 28.38s | pop | — | — | signal candidate (low confidence) |
| 29.39s | pop | text label "and push" appears | text label "and push" appears | deterministic_anchored |
| 29.57s | pop | — | text label "and push" appears | signal candidate (low confidence) |
| 30.62s | pop | text label "supply its" appears | text label "supply its" appears | deterministic_anchored |
| 30.93s | whoosh | text label "top chips" appears | text label "top chips" appears | deterministic_anchored |
| 32.90s | ding | text label "Huang did" appears | text label "Huang did" appears | deterministic_anchored |
| 33.30s | ding | text label "press Trump" appears | text label "press Trump" appears | deterministic_anchored |
| 35.24s | ding | text label "LET NVIDIA SELL " appears | text label "LET NVIDIA SELL " appears | deterministic_anchored |
| 36.09s | whoosh | text label "H200s into" appears | text label "H200s into" appears | deterministic_anchored |
| 36.93s | whoosh | text label "China" appears | subtitle "HBM3E·141 GB" appears | deterministic_anchored |
| 38.65s | whoosh | text label "toher" appears | text label "toher" appears | deterministic_anchored |
| 40.14s | ding | text label "officials circul" appears | subtitle "WASHINGTON" appears | deterministic_anchored |
| 42.03s | ding | text label "WASHINGTON" appears | text label "WASHINGTON" appears | deterministic_anchored |
| 42.67s | whoosh | text label "inmay" appears | text label "inmay" appears | deterministic_anchored |
| 44.99s | whoosh | text label "Megaspeed's Mala" appears | text label "Megaspeed's Mala" appears | deterministic_anchored |
| 46.10s | pop | text label "affiliate" appears | text label "affiliate" appears | deterministic_anchored |
| 46.51s | pop | text label "bought $4.8 bill" appears | text label "bought $4.8 bill" appears | deterministic_anchored |
| 49.53s | pop | text label "in under" appears | text label "in under" appears | deterministic_anchored |
| 49.98s | pop | text label "RRIDIA COUIPNENT" appears | text label "RRIDIA COUIPNENT" appears | deterministic_anchored |
| 50.54s | whoosh | text label "NVDIAEQUIPMEN" appears | text label "NVDIAEQUIPMEN" appears | deterministic_anchored |
| 51.10s | pop | text label "US inspectors" appears | text label "US inspectors" appears | deterministic_anchored |
| 52.97s | ding | text label "still boxed" appears | text label "still boxed" appears | deterministic_anchored |
| 54.02s | pop | text label "ON THE MEETINGS" appears | subtitle "NVIDIA" appears | deterministic_anchored |
| 55.04s | pop | text label "wereroutine" appears | text label "wereroutine" appears | deterministic_anchored |
| 56.52s | pop | text label "ON THE SPY CLAIM" appears | subtitle "BEIJING ON THE S" appears | deterministic_anchored |
| 57.98s | ding | text label "claims a" appears | text label "claims a" appears | deterministic_anchored |
| 59.63s | pop | text label "has been" appears | text label "has been" appears | deterministic_anchored |
| 59.99s | pop | text label "0" appears | text label "0" appears | deterministic_anchored |
| 61.52s | pop | — | text label "Republicans have" appears | signal candidate (low confidence) |
| 63.88s | pop | text label "toagree" appears | text label "toagree" appears | deterministic_anchored |
| 64.50s | ding | text label "CLOSED-D00R BRIE" appears | text label "CLOSED-D00R BRIE" appears | deterministic_anchored |

</details>

- Source: added in post from an SFX library / editor (library_editor 57%, ai_native 29%, live_sync 14%)
  - Cartoon SFX in 3D / animated videos are also often procedurally synthesised or added from a library (e.g. the capsule-cinema plush recipe synthesises them)
- Remake: Place by timestamp: capsule-cinema SoundEffectsTool / an SFX library, or synthesise procedurally like the plush recipe (pitched to the music key)

- Separated stems: `stems/original.wav` (original), `stems/vocals.wav` (dry voice; transient sound effects land here too), `stems/music.wav` (music + ambience)
<!--stems-->

## Camera, lighting and editing

- Visual style: cinematic B&W documentary exposé: real photos + 3D renders + code text, no host on camera
- Framing: shot size medium close-up 100%; subject is the in-focus region (no face; shot size is an estimate)
- Camera: moving camera (gimbal / handheld pan) 100%; typical move push-in
- Lighting: night / low-light ambient, no dedicated fill. Key light frontal (from the camera side; both sides of the subject about equally bright), from above (ceiling light / street lamp / high source); lighting ratio about 1.3:1 (0.4 stops); soft light (almost no lit / shadow edge); colour temperature cool (daylight / cool-white LED); background sharp
- Grade: black and white; near monochrome, normal contrast, normal blacks, overall cool
- Editing: 31.0 cuts per minute, 0.97s average live-action shot; 1 camera set-up(s) / location(s); 0 jump cut(s) and 0 punch-in(s) within the same set-up; inserts (screenshots / screen recordings / cards / stock) take 98%

**Shooting plan for the remake**

1. Framing: mostly medium close-up
2. Camera: moving camera (gimbal / handheld pan) 100%; typical move push-in
3. Lighting: night / low-light ambient, no dedicated fill — the key is whatever is there (street lamps, signs, ceiling lights, screens); the subject sits dark and contrast is set by the surroundings
4. Editing: 31.0 cuts per minute, 0.97s average live-action shot; 1 camera set-up(s) / location(s); 0 jump cut(s) and 0 punch-in(s) within the same set-up; inserts (screenshots / screen recordings / cards / stock) take 98%

Gear:
- find a spot with a desk lamp / mood light and put the object under it
- for a cleaner picture: a small dim LED from high side on the object
- Note: background sharp

<details><summary>Per-item measurements and image readings (10)</summary>

| Aspect | Item | Verdict | Sources |
|---|---|---|---|
| Framing | shot size | medium close-up | measured |
| Camera | camera support | moving camera (gimbal / handheld pan) | measured |
| Camera | set-ups / locations | no real camera work — photos + 3D push-ins + static holds | agent review |
| Camera | likely gear | n/a | agent review |
| Lighting | soft / hard | soft light (almost no lit / shadow edge) | measured |
| Lighting | colour temperature | cool (daylight / cool-white LED) | measured |
| Lighting | overall lighting | B&W, night / low-light, frontal key, cool, shallow depth of field in photos | agent review |
| Grade | colour grade | black and white | measured |
| Grade | overall grade | black and white, near-monochrome, normal contrast, overall cool | agent review |
| Editing | editing style | 31 cuts/min (tool count inflated by over-segmentation of the corridor push-in and the static Alice shot); real pace ~1 cut per 2s; cuts on narration beats | agent review |

</details>

- Note: lighting ratio, soft / hard, colour temperature and shot size are measured on the subject's pixels (the face when there is one, otherwise the in-focus region, which is an estimate); platform transcodes crush the shadows, so hardness and fill read conservative; camera angle, light source, catchlight and rim light follow the image readers. Where measurement and readers disagree, both are listed.

## Packaging layer (subtitles / styled text / stickers / sound-effect hits)

- 47 subtitle lines (bottom/middle/top, up to 2 rows): black text, keywords highlighted in grey, line height 2.1%; entrance: hard in×18, scale pop×8, fade in×6, type-on×3, slide in×1; keywords change colour as they are spoken
- styled text ×3 (large size, tilted, multi-colour / gradient, pop-in entrance): "食", "MEMORANDUM", "ALICE HUANG"
- text label ×86: "三六食府", "JENSEN HUANG C", "一六食府", "US INTELLIGENC", "SUSPECTED CHIN", "一六食产" …
- SFX hits on: text label in ×40, subtitle in ×7, styled text in ×1
- Placed by spoken line ×3 (with new wording they follow the line, not the old second): styled text "ALICE HUANG" → 0.1s into "Alice Huang", on "alicehuang", text label "EXECUTIVE MEGA" → 0.4s into "executive at", on "executive", styled text "MEMORANDUM" → 0.0s into "theFT"
- Exports: `packaging/subtitles.srt`, `packaging/overlays.ass`, `packaging/timeline.json` (SRT is the subtitle timeline; ASS carries colour, outline, position and entrance animation, swap in the original font; timeline.json is the full timeline)

<details><summary>text timeline (80 rows)</summary>

| Time | Kind | Text | Style | In / out | SFX |
|---|---|---|---|---|---|
| 0.00–0.60s | text label | 三六食府 | grey text, line height 19.0% (about 365px) | hard out | — |
| 0.00–0.60s | subtitle | 探预的制 | grey text, keywords highlighted in black, line height 6.8% (about 131px) | hard out | — |
| 0.00–0.10s | subtitle | this is | black text, keywords highlighted in grey, line height 2.3% (about 45px) | hard out | — |
| 0.50–1.20s | subtitle | Jensen Huang | black text, line height 2.7% (about 53px) | fade out | — |
| 1.50–1.80s | subtitle | the head | grey text, line height 2.3% (about 45px) | hard in | — |
| 2.00–2.80s | subtitle | ofNvidia | grey text, line height 2.5% (about 47px) | hard in / hard out | — |
| 3.00–7.70s | subtitle | TAIPEI | black text, line height 1.6% (about 30px) | pop / fade out | — |
| 3.00–4.00s | subtitle | Taipei bar | black text, grey outline, line height 2.7% (about 52px) | fade in | — |
| 4.00–5.10s | subtitle | woman | grey text, line height 2.5% (about 48px) | hard out | — |
| 5.00–7.10s | text label | US INTELLIGENCE | black text, keywords highlighted in grey, line height 1.3% (about 26px) | pop (bounces / changes colour midway) | whoosh |
| 5.50–5.60s | subtitle | believes was | grey text, line height 2.3% (about 44px) | hard out | — |
| 6.20–6.80s | subtitle | a Chinese | grey text, keywords highlighted in white, line height 2.7% (about 52px) | hard in / hard out | — |
| 6.90–7.70s | text label | 一六食产 | black text, line height 23.1% (about 444px) | hard in / hard out | pop |
| 6.90–7.50s | subtitle | spy | grey text, keywords highlighted in white, line height 2.3% (about 44px) | pop / hard out | — |
| 7.90–8.40s | subtitle | aUs | black text, line height 2.8% (about 54px) | hard in / shrink out | — |
| 8.50–9.00s | subtitle | memo says | black text, line height 2.3% (about 44px) | hard in / hard out | — |
| 9.00–9.10s | subtitle | the pair | black text, line height 3.0% (about 59px) | hard in / hard out | pop |
| 9.50–10.40s | subtitle | aromantic | grey text, line height 2.2% (about 42px) | pop | — |
| 10.40–11.30s | subtitle | relationship | grey text, line height 2.7% (about 51px) | hard out | — |
| 11.40–12.80s | styled text | MEMORANDUM | grey text, keywords highlighted in grey, line height 5.9% (about 114px) | hard out | pop |
| 11.40–11.80s | subtitle | theFT | grey text, line height 2.3% (about 45px) | hard in / hard out | — |
| 12.00–13.10s | subtitle | reports she's | grey text, keywords highlighted in white, line height 2.5% (about 48px) | fade in | — |
| 13.40–14.30s | subtitle | Alice Huang | grey text, line height 2.7% (about 51px) | fade in / hard out | pop |
| 13.50–17.10s | styled text | ALICE HUANG | black text, keywords highlighted in grey, line height 1.8% (about 34px) | pop / fade out (bounces / changes colour midway) | — |
| 14.50–15.50s | subtitle | no relation | grey text, line height 1.9% (about 37px) | type-on / hard out | — |
| 14.90–17.10s | subtitle | NO RELATION | black text, keywords highlighted in grey, line height 1.6% (about 30px) | fade in / shrink out | — |
| 15.50–15.90s | subtitle | she's an | grey text, line height 2.3% (about 44px) | hard in | — |
| 15.90–16.70s | subtitle | executive at | grey text, line height 1.8% (about 35px) | hard in / hard out | — |
| 16.30–17.60s | text label | EXECUTIVE ⏎ MEGASPEED | grey text, keywords highlighted in grey, line height 1.7% (about 32px) | hard in / hard out | whoosh |
| 16.30–17.60s | text label | MEGASPEED | black text, line height 1.3% (about 26px) | hard in / fade out | — |
| 16.80–18.10s | subtitle | a Singapore | grey text, line height 2.3% (about 45px) | hard in / hard out | — |
| 18.40–18.90s | subtitle | data center | white text, grey box, line height 1.7% (about 33px) | pop / hard out | whoosh |
| 19.00–20.60s | subtitle | SINGAPORE ⏎ DATA CENIRES | white text, keywords highlighted in grey, line height 1.7% (about 33px) | hard in / hard out | — |
| 21.50–22.70s | subtitle | ALICE HUANG ⏎ MEGASPEED | black text, line height 1.7% (about 32px) | pop / hard out | — |
| 25.00–26.00s | subtitle | RECRUITED | black text, line height 1.8% (about 34px) | slide in / hard out (bounces / changes colour midway) | — |
| 27.00–27.10s | text label | her alleged | black text, grey outline, line height 2.3% (about 45px) | hard in / hard out | pop |
| 27.30–27.70s | text label | brief was | black text, bold, line height 2.4% (about 46px) | fade in / hard out | — |
| 28.90–29.20s | text label | intelligence | black text, line height 3.1% (about 60px) | hard in / fade out | — |
| 29.40–29.90s | text label | and push | black text, white outline, line height 2.3% (about 45px) | slide out | pop, pop |
| 30.00–30.50s | text label | Nvidia to | black text, grey outline, line height 2.4% (about 46px) | hard in / hard out | — |
| 30.50–30.60s | text label | supply its | black text, grey outline, line height 2.8% (about 54px) | hard in / hard out | pop |
| 30.90–32.20s | text label | top chips | black text, grey outline, line height 2.5% (about 49px) | fade in / fade out | whoosh |
| 33.90–35.00s | subtitle | LOBBIED TRUMP.2026 | black text, line height 1.9% (about 36px) | hard in / hard out | — |
| 35.00–35.80s | subtitle | Nvidia sell | black text, keywords highlighted in grey, line height 2.3% (about 44px) | fade in / hard out | — |
| 35.50–35.60s | subtitle | LOBBIED TRUMP.2026 | black text, keywords highlighted in grey, line height 1.6% (about 30px) | — | — |
| 35.90–38.00s | subtitle | NVIDIA H200 | grey text, line height 2.0% (about 38px) | hard in / hard out | — |
| 36.90–37.90s | subtitle | HBM3E·141 GB | black text, line height 1.5% (about 28px) | fade in / hard out | whoosh |
| 39.40–40.10s | subtitle | NO LINK ESTABLISHED | black text, line height 1.3% (about 26px) | hard in | — |
| 40.10–40.60s | subtitle | WASHINGTON | white text, line height 1.6% (about 30px) | hard out | ding |
| 40.10–40.70s | subtitle | MEMO:CIRCILAJED | white text, line height 1.8% (about 35px) | hard in / hard out | — |
| 42.50–44.60s | subtitle | WASHINGTON ⏎ MEHDEIRCHLATED | white text, line height 1.2% (about 24px) | type-on / hard out | — |
| 44.90–46.00s | text label | Megaspeed's Malaysian | black text, grey outline, line height 2.7% (about 51px) | hard in / hard out | whoosh |
| 46.00–46.50s | text label | affiliate | black text, keywords highlighted in grey, line height 2.7% (about 52px) | hard in / hard out | pop |
| 46.50–48.50s | text label | bought $4.8 billion | black text, white outline, line height 2.4% (about 46px) | hard out | pop |
| 46.80–50.60s | text label | $4.8BN | white text, line height 8.2% (about 157px) | fade in / hard out | — |
| 48.50–48.60s | text label | of Nvidia | black text, grey outline, line height 2.6% (about 50px) | hard in / hard out | — |
| 48.60–49.10s | text label | kit | grey text, keywords highlighted in grey, line height 2.4% (about 46px) | hard in / hard out | — |
| 49.40–49.90s | text label | in under | grey text, line height 2.3% (about 45px) | hard in / hard out | pop |
| 50.00–50.10s | text label | RRIDIA COUIPNENT ⏎ 9020202 | black text, keywords highlighted in grey, line height 1.6% (about 30px) | hard in / hard out | pop |
| 50.00–51.00s | text label | two years | black text, grey outline, line height 2.5% (about 49px) | hard in / hard out | — |
| 50.50–50.60s | text label | NVDIAEQUIPMEN | black text, line height 1.3% (about 26px) | hard in / hard out | whoosh |
| 51.00–51.60s | text label | US inspectors | black text, white outline, keywords highlighted in grey, line height 2.9% (about 55px) | hard out | pop |
| 52.00–52.10s | text label | found some | grey text, line height 2.9% (about 55px) | hard out | — |
| 52.20–52.60s | text label | of it | black text, grey outline, line height 2.5% (about 48px) | hard in / hard out | — |
| 53.00–54.00s | text label | still boxed | black text, grey outline, line height 2.5% (about 47px) | hard in / hard out | ding |
| 54.00–56.10s | subtitle | NVIDIA | grey text, line height 2.1% (about 41px) | pop | pop |
| 55.50–56.60s | subtitle | "Routine | white text, black outline, line height 4.9% (about 95px) | pop / hard out | — |
| 56.50–59.10s | subtitle | BEIJING ⏎ ON THE SPY CLAIMS | black text, keywords highlighted in grey, line height 1.7% (about 33px) | hard out | pop |
| 58.10–59.30s | subtitle | smear | black text, line height 1.8% (about 35px) | hard in / hard out | — |
| 58.50–59.10s | subtitle | BEIJING | black text, keywords highlighted in grey, line height 1.9% (about 36px) | — | — |
| 58.50–59.50s | subtitle | "A smear | white text, black outline, line height 5.5% (about 107px) | pop / hard out | — |
| 59.50–61.20s | subtitle | CHARGES FILED | grey text, line height 1.6% (about 30px) | hard out | — |
| 59.50–59.60s | subtitle | noone | black text, black outline, bold, line height 1.8% (about 35px) | hard in / hard out | — |
| 61.40–62.20s | text label | Republicans have | black text, line height 2.5% (about 48px) | hard in / fade out | pop |
| 62.30–62.90s | text label | given Huang | black text, line height 2.7% (about 52px) | hard in / hard out | — |
| 63.80–64.30s | text label | toagree | black text, white outline, line height 2.5% (about 48px) | hard in / hard out | pop |
| 64.00–65.60s | subtitle | HOUSE REPUBLICANS | black text, keywords highlighted in grey, line height 1.2% (about 24px) | hard in / hard out | — |
| 64.00–65.60s | subtitle | RESP0NDBY>WED11N0V | black text, keywords highlighted in grey, line height 1.5% (about 28px) | type-on / hard out | — |
| 64.50–65.60s | text label | CLOSED-D00R BRIEFING18NOV | black text, line height 1.6% (about 30px) | pop / fade out | ding |
| 64.50–65.60s | text label | briefing | black text, keywords highlighted in white, line height 2.8% (about 54px) | — | — |

</details>

| Time | Layer | Spoken line |
|---|---|---|
| 11.40s | styled text "MEMORANDUM" | 0.0s into "theFT" |
| 13.50s | styled text "ALICE HUANG" | 0.1s into "Alice Huang", on "alicehuang" |
| 16.30s | text label "EXECUTIVE MEGA" | 0.4s into "executive at", on "executive" |

Remake: burn subtitles and styled text in with `packaging/overlays.ass` (ffmpeg -vf ass=overlays.ass), or rebuild them from timeline.json in CapCut / Remotion; stickers and GIFs need matching assets (meme / GIF libraries), crops are under packaging/.

## Remake plan

**25 3D render shots → 16 generation units, 16 Seedance 2.5 calls; live action 1 shot → 1 scene, 1 camera setup; code render / screen capture 9 shots → 1 code project (5 parts)**

- The default engine Seedance 2.0（含 Mini / Fast） cannot generate several shots in one call; with it you would generate shot by shot, 25 times. This plan is for Seedance 2.5 (≤30s per call, multi-shot in one call), 16 calls in total
- Grouping: AI shots in the same scene joined by hard cuts are generated in one call; ≤30s per call; consecutive hard cuts inside a unit preferably ≤8s, at most 10s; split at dissolves / fades and scene changes
- Audio: the model can generate action sound effects and ambience along with the picture; voice-over is better done as separate TTS and mixed in, so copy and timing stay editable
- Packaging: the subtitle, text label, styled text on the generated shots is post-production packaging: keep it out of the prompts, erase it from reference frames, and lay it back on from the packaging timeline after generation (assemble --overlays)

### Generation units

| Unit | Shots | Time | Duration | Mode | Continuity |
|---|---|---|---|---|---|
| G1 | #4, #6, #7 | 5.6–6.5s, 6.9–9.2s | 3.2s | multi-shot | first frame: generate an image matching the composition of source shot 4's first frame (shots/shot_004_first.jpg) |
| G2 | #8–#9 | 9.2–11.3s | 2.1s | multi-shot | first frame: generate an image matching the composition of source shot 8's first frame (shots/shot_008_first.jpg) |
| G3 | #10–#12 | 11.3–14.8s | 3.5s | multi-shot | first frame: generate an image matching the composition of source shot 10's first frame (shots/shot_010_first.jpg) |
| G4 | #13 | 14.8–15.8s | 1.0s | single shot | first frame: generate an image matching the composition of source shot 13's first frame (shots/shot_013_first.jpg) |
| G5 | #14 | 15.8–16.4s | 0.6s | single shot | first frame: generate an image matching the composition of source shot 14's first frame (shots/shot_014_first.jpg) |
| G6 | #15, #18, #22 | 16.4–17.7s, 26.9–32.9s, 44.7–45.2s | 7.8s | multi-shot | first frame: generate an image matching the composition of source shot 15's first frame (shots/shot_015_first.jpg) |
| G7 | #23 | 45.2–47.5s | 2.3s | single shot | first frame: generate an image matching the composition of source shot 23's first frame (shots/shot_023_first.jpg) |
| G8 | #24 | 47.5–48.6s | 1.1s | single shot | first frame: generate an image matching the composition of source shot 24's first frame (shots/shot_024_first.jpg) |
| G9 | #25 | 48.6–49.1s | 0.6s | single shot | first frame: generate an image matching the composition of source shot 25's first frame (shots/shot_025_first.jpg) |
| G10 | #26 | 49.1–49.9s | 0.7s | single shot | first frame: generate an image matching the composition of source shot 26's first frame (shots/shot_026_first.jpg) |
| G11 | #27 | 49.9–52.5s | 2.6s | single shot | first frame: generate an image matching the composition of source shot 27's first frame (shots/shot_027_first.jpg) |
| G12 | #28 | 52.5–52.9s | 0.5s | single shot | first frame: generate an image matching the composition of source shot 28's first frame (shots/shot_028_first.jpg) |
| G13 | #29 | 52.9–53.4s | 0.5s | single shot | first frame: generate an image matching the composition of source shot 29's first frame (shots/shot_029_first.jpg) |
| G14 | #30, #32, #33 | 53.4–54.1s, 61.4–62.7s | 2.0s | multi-shot | first frame: generate an image matching the composition of source shot 30's first frame (shots/shot_030_first.jpg) |
| G15 | #34 | 62.7–63.2s | 0.5s | single shot | first frame: generate an image matching the composition of source shot 34's first frame (shots/shot_034_first.jpg) |
| G16 | #35 | 63.2–65.9s | 2.7s | single shot | first frame: generate an image matching the composition of source shot 35's first frame (shots/shot_035_first.jpg) |

**G1 · 3D render · shots #4, #6, #7 · 3.2s**

- References: `@视频1` source clip 5.6–6.5s, 6.9–9.2s (inserted shots removed, pieces joined): reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- In the final cut these shots are separated by inserts: generate them back to back and put the inserts back in the edit
- Alternative: a 3D project. Have an LLM write a Blender script or a Three.js scene; model the characters / props once and render each shot from its own camera. Best for multiple angles and character consistency, and changing copy or shots is just a code change

```text
Vertical 9:16; night / low-light ambient, no dedicated fill, soft light (almost no lit / shadow edge), cool (daylight / cool-white LED), background clearly blurred (shallow depth of field / portrait mode). Follow the action, camera movement and cutting rhythm of @视频1. Hard cuts between shots.
Shot 1 (0.0–0.9s): Real event photo: Huang walking / Alice Huang full figure, B&W grade, caption + label overlays.
Shot 2 (0.9–2.0s): Real event photo: Huang walking / Alice Huang full figure, B&W grade, caption + label overlays.
Shot 3 (2.0–3.2s): Top-down MEMORANDUM document on a dark desk, vignette lighting.
```

**G2 · 3D render · shots #8, #9 · 2.1s**

- References: `@视频1` source clip 9.2–11.3s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- Alternative: a 3D project. Have an LLM write a Blender script or a Three.js scene; model the characters / props once and render each shot from its own camera. Best for multiple angles and character consistency, and changing copy or shots is just a code change

```text
Vertical 9:16; night / low-light ambient, no dedicated fill, soft light (almost no lit / shadow edge), cool (daylight / cool-white LED), background clearly blurred (shallow depth of field / portrait mode). Follow the action, camera movement and cutting rhythm of @视频1. Hard cuts between shots.
Shot 1 (0.0–0.7s): Top-down MEMORANDUM document on a dark desk, vignette lighting.
Shot 2 (0.7–2.1s): Top-down MEMORANDUM document on a dark desk, vignette lighting.
```

**G3 · 3D render · shots #10, #11, #12 · 3.5s**

- References: `@视频1` source clip 11.3–14.8s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- Alternative: a 3D project. Have an LLM write a Blender script or a Three.js scene; model the characters / props once and render each shot from its own camera. Best for multiple angles and character consistency, and changing copy or shots is just a code change

```text
Vertical 9:16; night / low-light ambient, no dedicated fill, soft light (almost no lit / shadow edge), cool (daylight / cool-white LED), background clearly blurred (shallow depth of field / portrait mode). Follow the action, camera movement and cutting rhythm of @视频1. Hard cuts between shots.
Shot 1 (0.0–0.6s): Top-down MEMORANDUM document on a dark desk, vignette lighting.
Shot 2 (0.6–1.5s): Top-down MEMORANDUM document on a dark desk, vignette lighting.
Shot 3 (1.5–3.5s): Top-down MEMORANDUM document on a dark desk, vignette lighting.
```

**G4 · 3D render · shots #13 · 1.0s**

- References: `@视频1` source clip 14.8–15.8s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- Generate 4s and trim to 1.0s (very short shots are unstable when generated on their own)
- Alternative: a 3D project. Have an LLM write a Blender script or a Three.js scene; model the characters / props once and render each shot from its own camera. Best for multiple angles and character consistency, and changing copy or shots is just a code change

```text
Vertical 9:16; night / low-light ambient, no dedicated fill, soft light (almost no lit / shadow edge), cool (daylight / cool-white LED), background clearly blurred (shallow depth of field / portrait mode). Follow the action, camera movement and cutting rhythm of @视频1.
Static full-figure photo of Alice Huang with annotation labels.
```

**G5 · 3D render · shots #14 · 0.6s**

- References: `@视频1` source clip 15.8–16.4s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- Generate 4s and trim to 0.6s (very short shots are unstable when generated on their own)
- Alternative: a 3D project. Have an LLM write a Blender script or a Three.js scene; model the characters / props once and render each shot from its own camera. Best for multiple angles and character consistency, and changing copy or shots is just a code change

```text
Vertical 9:16; night / low-light ambient, no dedicated fill, soft light (almost no lit / shadow edge), cool (daylight / cool-white LED), background clearly blurred (shallow depth of field / portrait mode). Follow the action, camera movement and cutting rhythm of @视频1.
Static full-figure photo of Alice Huang with annotation labels.
```

**G6 · 3D render · shots #15, #18, #22 · 7.8s**

- References: `@视频1` source clip 16.4–17.7s, 26.9–32.9s, 44.7–45.2s (inserted shots removed, pieces joined): reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- In the final cut these shots are separated by inserts: generate them back to back and put the inserts back in the edit
- Alternative: a 3D project. Have an LLM write a Blender script or a Three.js scene; model the characters / props once and render each shot from its own camera. Best for multiple angles and character consistency, and changing copy or shots is just a code change

```text
Vertical 9:16; night / low-light ambient, no dedicated fill, soft light (almost no lit / shadow edge), cool (daylight / cool-white LED), background clearly blurred (shallow depth of field / portrait mode). Follow the action, camera movement and cutting rhythm of @视频1. Hard cuts between shots.
Shot 1 (0.0–1.3s): Static full-figure photo of Alice Huang with annotation labels.
Shot 2 (1.3–7.3s): Huang on stage in his leather jacket, dark B&W grade.
Shot 3 (7.3–7.8s): 3D server corridor push-in, stacked boxes, giant $4.8BN text.
```

**G7 · 3D render · shots #23 · 2.3s**

- References: `@视频1` source clip 45.2–47.5s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- Generate 4s and trim to 2.3s (very short shots are unstable when generated on their own)
- Alternative: a 3D project. Have an LLM write a Blender script or a Three.js scene; model the characters / props once and render each shot from its own camera. Best for multiple angles and character consistency, and changing copy or shots is just a code change

```text
Vertical 9:16; night / low-light ambient, no dedicated fill, soft light (almost no lit / shadow edge), cool (daylight / cool-white LED), background clearly blurred (shallow depth of field / portrait mode). Follow the action, camera movement and cutting rhythm of @视频1.
3D server corridor push-in, stacked boxes, giant $4.8BN text.
```

**G8 · 3D render · shots #24 · 1.1s**

- References: `@视频1` source clip 47.5–48.6s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- Generate 4s and trim to 1.1s (very short shots are unstable when generated on their own)
- Alternative: a 3D project. Have an LLM write a Blender script or a Three.js scene; model the characters / props once and render each shot from its own camera. Best for multiple angles and character consistency, and changing copy or shots is just a code change

```text
Vertical 9:16; night / low-light ambient, no dedicated fill, soft light (almost no lit / shadow edge), cool (daylight / cool-white LED), background clearly blurred (shallow depth of field / portrait mode). Follow the action, camera movement and cutting rhythm of @视频1.
3D server corridor push-in, stacked boxes, giant $4.8BN text.
```

**G9 · 3D render · shots #25 · 0.6s**

- References: `@视频1` source clip 48.6–49.1s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- Generate 4s and trim to 0.6s (very short shots are unstable when generated on their own)
- Alternative: a 3D project. Have an LLM write a Blender script or a Three.js scene; model the characters / props once and render each shot from its own camera. Best for multiple angles and character consistency, and changing copy or shots is just a code change

```text
Vertical 9:16; night / low-light ambient, no dedicated fill, soft light (almost no lit / shadow edge), cool (daylight / cool-white LED), background clearly blurred (shallow depth of field / portrait mode). Follow the action, camera movement and cutting rhythm of @视频1.
3D server corridor push-in, stacked boxes, giant $4.8BN text.
```

**G10 · 3D render · shots #26 · 0.7s**

- References: `@视频1` source clip 49.1–49.9s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- Generate 4s and trim to 0.7s (very short shots are unstable when generated on their own)
- Alternative: a 3D project. Have an LLM write a Blender script or a Three.js scene; model the characters / props once and render each shot from its own camera. Best for multiple angles and character consistency, and changing copy or shots is just a code change

```text
Vertical 9:16; night / low-light ambient, no dedicated fill, soft light (almost no lit / shadow edge), cool (daylight / cool-white LED), background clearly blurred (shallow depth of field / portrait mode). Follow the action, camera movement and cutting rhythm of @视频1.
3D server corridor push-in, stacked boxes, giant $4.8BN text.
```

**G11 · 3D render · shots #27 · 2.6s**

- References: `@视频1` source clip 49.9–52.5s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- Generate 4s and trim to 2.6s (very short shots are unstable when generated on their own)
- Alternative: a 3D project. Have an LLM write a Blender script or a Three.js scene; model the characters / props once and render each shot from its own camera. Best for multiple angles and character consistency, and changing copy or shots is just a code change

```text
Vertical 9:16; night / low-light ambient, no dedicated fill, soft light (almost no lit / shadow edge), cool (daylight / cool-white LED), background clearly blurred (shallow depth of field / portrait mode). Follow the action, camera movement and cutting rhythm of @视频1.
3D server corridor push-in, stacked boxes, giant $4.8BN text.
```

**G12 · 3D render · shots #28 · 0.5s**

- References: `@视频1` source clip 52.5–52.9s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- Generate 4s and trim to 0.5s (very short shots are unstable when generated on their own)
- Alternative: a 3D project. Have an LLM write a Blender script or a Three.js scene; model the characters / props once and render each shot from its own camera. Best for multiple angles and character consistency, and changing copy or shots is just a code change

```text
Vertical 9:16; night / low-light ambient, no dedicated fill, soft light (almost no lit / shadow edge), cool (daylight / cool-white LED), background clearly blurred (shallow depth of field / portrait mode). Follow the action, camera movement and cutting rhythm of @视频1.
3D server corridor push-in, stacked boxes, giant $4.8BN text.
```

**G13 · 3D render · shots #29 · 0.5s**

- References: `@视频1` source clip 52.9–53.4s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- Generate 4s and trim to 0.5s (very short shots are unstable when generated on their own)
- Alternative: a 3D project. Have an LLM write a Blender script or a Three.js scene; model the characters / props once and render each shot from its own camera. Best for multiple angles and character consistency, and changing copy or shots is just a code change

```text
Vertical 9:16; night / low-light ambient, no dedicated fill, soft light (almost no lit / shadow edge), cool (daylight / cool-white LED), background clearly blurred (shallow depth of field / portrait mode). Follow the action, camera movement and cutting rhythm of @视频1.
3D server corridor push-in, stacked boxes, giant $4.8BN text.
```

**G14 · 3D render · shots #30, #32, #33 · 2.0s**

- References: `@视频1` source clip 53.4–54.1s, 61.4–62.7s (inserted shots removed, pieces joined): reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- In the final cut these shots are separated by inserts: generate them back to back and put the inserts back in the edit
- Alternative: a 3D project. Have an LLM write a Blender script or a Three.js scene; model the characters / props once and render each shot from its own camera. Best for multiple angles and character consistency, and changing copy or shots is just a code change

```text
Vertical 9:16; night / low-light ambient, no dedicated fill, soft light (almost no lit / shadow edge), cool (daylight / cool-white LED), background clearly blurred (shallow depth of field / portrait mode). Follow the action, camera movement and cutting rhythm of @视频1. Hard cuts between shots.
Shot 1 (0.0–0.7s): 3D server corridor push-in, stacked boxes, giant $4.8BN text.
Shot 2 (0.7–1.4s): US Capitol 3D model on black, closing beat.
Shot 3 (1.4–2.0s): US Capitol 3D model on black, closing beat.
```

**G15 · 3D render · shots #34 · 0.5s**

- References: `@视频1` source clip 62.7–63.2s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- Generate 4s and trim to 0.5s (very short shots are unstable when generated on their own)
- Alternative: a 3D project. Have an LLM write a Blender script or a Three.js scene; model the characters / props once and render each shot from its own camera. Best for multiple angles and character consistency, and changing copy or shots is just a code change

```text
Vertical 9:16; night / low-light ambient, no dedicated fill, soft light (almost no lit / shadow edge), cool (daylight / cool-white LED), background clearly blurred (shallow depth of field / portrait mode). Follow the action, camera movement and cutting rhythm of @视频1.
US Capitol 3D model on black, closing beat.
```

**G16 · 3D render · shots #35 · 2.7s**

- References: `@视频1` source clip 63.2–65.9s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- Generate 4s and trim to 2.7s (very short shots are unstable when generated on their own)
- Alternative: a 3D project. Have an LLM write a Blender script or a Three.js scene; model the characters / props once and render each shot from its own camera. Best for multiple angles and character consistency, and changing copy or shots is just a code change

```text
Vertical 9:16; night / low-light ambient, no dedicated fill, soft light (almost no lit / shadow edge), cool (daylight / cool-white LED), background clearly blurred (shallow depth of field / portrait mode). Follow the action, camera movement and cutting rhythm of @视频1.
US Capitol 3D model on black, closing beat.
```

### Shooting scenes

Shoot every shot of one scene before moving to the next; within a scene, shoot the wider sizes first and the close-ups last so the lighting is set only once. Leave about 1s of handle at both ends of every take.

**S1**: shots #1 (0.97s on screen); Real event photo: Huang walking / Alice Huang full figure, B&W grade, caption + label overlays.
- Lighting: night / low-light ambient, no dedicated fill, frontal (from the camera side; both sides of the subject about equally bright), about 1.3:1 (0.4 stops), cool (daylight / cool-white LED)
- Setup medium close-up · moving camera (gimbal / handheld pan) · push-in: shots #1, 0.97s on screen, shoot about 3.0s

### Code composition

One Remotion / HTML project rebuilt from the text tracks and layout (text and UI are 100% controllable; changing copy is a data change). An LLM can write this project directly.

- Part 1: shots #2, #3 (1.0–5.6s)
- Part 2: shots #5 (6.5–6.9s)
- Part 3: shots #16, #17 (17.7–26.9s)
- Part 4: shots #19, #20, #21 (32.9–44.7s)
- Part 5: shots #31 (54.1–61.4s)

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
| #2 | 1.0–3.9s | particles / point cloud | Real event photo: Huang walking / Alice Huang full figure, B&W grade, caption + label overlays. | push in 3%/s, picture drifts up | ground #020106 · #0d0c10 #19191b #7c7b7d #9c9a9d | TAIPEI |
| #3 | 3.9–5.6s | particles / point cloud | Real event photo: Huang walking / Alice Huang full figure, B&W grade, caption + label overlays. | picture drifts left | ground #000005 · #0b0b0f #bdbbbd #1e1d20 #a6a5a7 | TAIPEI |
| #5 | 6.5–6.9s | particles / point cloud | Real event photo: Huang walking / Alice Huang full figure, B&W grade, caption + label overlays. | push in 2%/s, picture drifts up | ground #020106 · #0e0d12 #908e90 #7e7d7f #68676b | a Chinese / TAIPEI |
| #16 | 17.7–21.4s | line art / dots | Vector diagram: dotted globe / network map on black or white. | static | ground #f8f9fb · #f2f4f7 #ecedef #e1e2e4 #d5d6d7 | SINGAPORE |
| #17 | 21.4–26.9s | particles / point cloud | Vector diagram: dotted globe / network map on black or white. | static | ground #000005 · #0f0f13 #252427 | RECRUITED / BEIJING / MINISTRY OF STATE SECURITY |
| #19 | 32.9–35.8s | particles / point cloud | Dark transitional frame with faint figure. | push in 2%/s | ground #000005 · #0e0d12 #201f22 #343337 #4e4d51 | — |
| #20 | 35.8–40.1s | particles / point cloud | Vector diagram: dotted globe / network map on black or white. | static | ground #000005 · #020305 #06050a #0c0e12 | — |
| #21 | 40.1–44.7s | line art / dots | Vector diagram: dotted globe / network map on black or white. | static frame, elements move inside it | ground #f8f9fb · #e5e6e8 #dedfe0 #eeeff1 | — |
| #31 | 54.1–61.4s | particles / point cloud | Long static transitional shot. | static | ground #000005 · #0a0a0e | — |

Per-shot motion timeline (measured: positions in % of frame width / height, colours sampled once the element settles; read together with the key-frame strip)

<details><summary>Motion #2 1.0–3.9s (dissolve in) · 1 events</summary>

![#2 1.0–3.9s (dissolve in)](shots/shot_002_strip.jpg)

- Ground #020106; other main colours #0d0c10 #19191b #7c7b7d #9c9a9d
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#2 1.0–3.9s (dissolve in)](shots/shot_002_elements.jpg)

- [crop L1](shots/shot_002_ly_01.jpg) [crop L2](shots/shot_002_ly_02.jpg) · Continuous layer: 14% of the frame moves through the whole shot (x 0%–93%, y 15%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 1.03–1.57s · middle right (x 62%–82%, y 31%–35%) · disappears, moves rightward, ease-in-out · #353335 · text “JENSEN HUANG” · [crop](shots/shot_002_el_01.jpg)

</details>

<details><summary>Motion #3 3.9–5.6s (dissolve in) · 6 events</summary>

![#3 3.9–5.6s (dissolve in)](shots/shot_003_strip.jpg)

- Ground #000005; other main colours #0b0b0f #bdbbbd #1e1d20 #a6a5a7
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#3 3.9–5.6s (dissolve in)](shots/shot_003_elements.jpg)

- [crop L1](shots/shot_003_ly_01.jpg) [crop L2](shots/shot_003_ly_02.jpg) · Continuous layer: 40% of the frame moves through the whole shot (x 0%–100%, y 6%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 4.00–4.80s · top right (x 49%–100%, y 6%–50%) · appears, slides rightward, ease-in-out · #7a787a · text “一六食府” · [crop](shots/shot_003_el_01.jpg)
2. 4.00–4.53s · middle left (x 2%–47%, y 31%–74%) · disappears, moves downward, ease-out · #181618 · text “US INTELLIGENCE / US INTELIIGENCE” · [crop](shots/shot_003_el_02.jpg)
3. 4.00–4.60s · bottom (x 27%–40%, y 78%–86%) · disappears, unfolds upward (draw-on / grow / wipe), ease-out · #131113 · [crop](shots/shot_003_el_03.jpg)
4. 4.07–4.80s · middle left (x 0%–20%, y 54%–65%) · changes, scales up, ease-in · #010001 · [crop](shots/shot_003_el_04.jpg)
5. 4.13–4.87s · bottom right (x 56%–100%, y 56%–100%) · appears, slides leftward, ease-in · #807e7f · [crop](shots/shot_003_el_05.jpg)
6. 4.33–5.00s · top (x 51%–78%, y 22%–28%) · appears, scales up, linear · #282628 · [crop](shots/shot_003_el_06.jpg)

</details>

<details><summary>Motion #5 6.5–6.9s (dissolve in) · 3 events</summary>

![#5 6.5–6.9s (dissolve in)](shots/shot_005_strip.jpg)

- Ground #020106; other main colours #0e0d12 #908e90 #7e7d7f #68676b
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#5 6.5–6.9s (dissolve in)](shots/shot_005_elements.jpg)

- S1. never moves: shape / text block · x 6%–14%, y 13%–15% · #272527 · text “TAIPEI” · [crop](shots/shot_005_st_01.jpg)
- S2. never moves: shape / text block · x 36%–42%, y 21%–23% · #1e1c1e · [crop](shots/shot_005_st_02.jpg)
- S3. never moves: shape / text block · x 29%–43%, y 25%–32% · #211f21 · text “US INTELLIGENCE” · [crop](shots/shot_005_st_03.jpg)
- S4. never moves: shape / text block · x 76%–86%, y 32%–39% · #262426 · [crop](shots/shot_005_st_04.jpg)
- S5. never moves: shape / text block · x 78%–86%, y 40%–47% · #242224 · [crop](shots/shot_005_st_05.jpg)
- S6. never moves: shape / text block · x 85%–94%, y 53%–69% · #1e1c1e · [crop](shots/shot_005_st_06.jpg)
- S7. never moves: shape / text block · x 78%–81%, y 62%–66% · #282628 · [crop](shots/shot_005_st_07.jpg)
- S8. never moves: shape / text block · x 41%–44%, y 81%–86% · #1c1a1c · [crop](shots/shot_005_st_08.jpg)
- [crop L1](shots/shot_005_ly_01.jpg) [crop L2](shots/shot_005_ly_02.jpg) · Continuous layer: 11% of the frame moves through the whole shot (x 9%–80%, y 20%–82%), e.g. drifting gradients, particle flow, breathing glow
1. 6.57–6.83s · top (x 7%–67%, y 19%–38%) · changes, moves rightward, ease-in-out · #817f81 · text “US INTELLIGENCE / SUSPECTED CHINESE SPY” · [crop](shots/shot_005_el_01.jpg)
2. 6.57–6.83s · middle (x 36%–82%, y 39%–78%) · changes, ease-in-out · #b2b0b2 · text “a Chinese” · [crop](shots/shot_005_el_02.jpg)
3. 6.57–6.83s · bottom (x 40%–76%, y 79%–100%) · changes, moves downward, ease-in-out · #797779 · [crop](shots/shot_005_el_03.jpg)

</details>

<details><summary>Motion #16 17.7–21.4s · 3 events</summary>

![#16 17.7–21.4s](shots/shot_016_strip.jpg)

- Ground #f8f9fb; other main colours #f2f4f7 #ecedef #e1e2e4 #d5d6d7
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#16 17.7–21.4s](shots/shot_016_elements.jpg)

- Continuous layer: 2% of the frame moves through the whole shot (x 27%–67%, y 25%–84%), e.g. drifting gradients, particle flow, breathing glow
1. 17.77–21.17s · top (x 0%–100%, y 0%–65%) · disappears, moves upward, ease-out · #e6e4e6 · text “SINGAPORE / DATACENTRES / DATA” · [crop](shots/shot_016_el_01.jpg)
2. 17.97–18.97s · bottom right (x 67%–100%, y 66%–100%) · changes, moves downward, linear · #f9f7f9 · [crop](shots/shot_016_el_02.jpg)
3. 20.83–21.23s · middle (x 16%–84%, y 19%–83%) · changes, moves upward, ease-in · #faf8fa · text “SINGAPORE / DATACENTRES / a Singapore” · [crop](shots/shot_016_el_03.jpg)

</details>

<details><summary>Motion #17 21.4–26.9s · 7 events</summary>

![#17 21.4–26.9s](shots/shot_017_strip.jpg)

- Ground #000005; other main colours #0f0f13 #252427
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#17 21.4–26.9s](shots/shot_017_elements.jpg)

- Continuous layer: 2% of the frame moves through the whole shot (x 4%–71%, y 41%–82%), e.g. drifting gradients, particle flow, breathing glow
1. 22.60–25.20s · bottom left (x 0%–64%, y 56%–96%) · changes, unfolds downward (draw-on / grow / wipe), ease-in-out · #060406 · text “ALICE HUANG / MEGASPEED / US agencies” · [crop](shots/shot_017_el_01.jpg)
2. 24.73–26.47s · top (x 0%–100%, y 0%–50%) · appears, unfolds leftward (draw-on / grow / wipe), ease-out · #3d3b3d · text “BEIJING / MINISTRY OF STATE SECURITY / RECRUITED” · [crop](shots/shot_017_el_02.jpg)
3. 24.73–26.73s · middle (x 29%–69%, y 36%–59%) · appears, slides rightward, ease-in-out · #5e5c5e · text “BEIJING” · [crop](shots/shot_017_el_03.jpg)
4. 24.80–25.27s · bottom left (x 2%–56%, y 51%–97%) · changes, unfolds upward (draw-on / grow / wipe), ease-in · #151315 · text “ALICE HUANG / MEGASPEED / US agencies” · [crop](shots/shot_017_el_04.jpg)
5. 25.87–26.47s · top (x 38%–82%, y 6%–7%) · appears, slides leftward, ease-in · #1b191b · text “BEIJING / MINISTRY OF STATE SECURITY” · [crop](shots/shot_017_el_05.jpg)
6. 25.87–26.73s · middle (x 0%–73%, y 35%–60%) · changes, scales up, ease-in-out · #615f61 · text “BEIJING” · [crop](shots/shot_017_el_06.jpg)
7. 26.07–26.27s · middle left (x 0%–20%, y 51%–66%) · changes, moves leftward, linear · #040204 · [crop](shots/shot_017_el_07.jpg)

</details>

<details><summary>Motion #19 32.9–35.8s (dissolve in) · 2 events</summary>

![#19 32.9–35.8s (dissolve in)](shots/shot_019_strip.jpg)

- Ground #000005; other main colours #0e0d12 #201f22 #343337 #4e4d51
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#19 32.9–35.8s (dissolve in)](shots/shot_019_elements.jpg)

- [crop L1](shots/shot_019_ly_01.jpg) [crop L2](shots/shot_019_ly_02.jpg) · Continuous layer: 15% of the frame moves through the whole shot (x 7%–84%, y 32%–78%), e.g. drifting gradients, particle flow, breathing glow
1. 35.67–35.73s · bottom left (x 7%–38%, y 69%–78%) · disappears, instant · #393739 · text “LOBBIED TRUMP.2026 / L0BBIEDTRUMP.2026 / LET NVIDIA SELL H2OOS TO CHINA” · [crop](shots/shot_019_el_01.jpg)
2. 35.73–35.80s · middle (x 36%–62%, y 31%–47%) · disappears, instant · #b3b1b3 · [crop](shots/shot_019_el_02.jpg)

</details>

<details><summary>Motion #20 35.8–40.1s (dissolve in) · 6 events</summary>

![#20 35.8–40.1s (dissolve in)](shots/shot_020_strip.jpg)

- Ground #000005; other main colours #020305 #06050a #0c0e12
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#20 35.8–40.1s (dissolve in)](shots/shot_020_elements.jpg)

- [crop L1](shots/shot_020_ly_01.jpg) [crop L2](shots/shot_020_ly_02.jpg) · Continuous layer: 4% of the frame moves through the whole shot (x 4%–87%, y 35%–75%), e.g. drifting gradients, particle flow, breathing glow
1. 35.87–36.53s · middle (x 20%–84%, y 32%–75%) · changes, moves downward, ease-out · #070507 · text “H200s into / HOPPER GPU / China” · [crop](shots/shot_020_el_01.jpg)
2. 36.07–37.87s · middle right (x 69%–89%, y 30%–62%) · changes, moves leftward, ease-out · #121012 · text “HOPPER GPU / ALICE HUANG” · [crop](shots/shot_020_el_02.jpg)
3. 37.73–38.00s · middle (x 13%–84%, y 29%–73%) · disappears, moves upward, ease-out · #1d1b1d · text “NVIDIA H200 / H200s into / HOPPER GPU” · [crop](shots/shot_020_el_03.jpg)
4. 37.87–37.93s · middle right (x 69%–91%, y 30%–39%) · disappears, instant · #252325 · text “HOPPER GPU” · [crop](shots/shot_020_el_04.jpg)
5. 37.87–37.93s · bottom right (x 76%–93%, y 72%–76%) · disappears, instant · #211f21 · text “SXM MODULE” · [crop](shots/shot_020_el_05.jpg)
6. 38.67–40.07s · middle (x 13%–82%, y 18%–73%) · disappears, unfolds upward (draw-on / grow / wipe), ease-in · #121012 · text “NVIDIA H200 / H200s into / HOPPER GPU” · [crop](shots/shot_020_el_06.jpg)

</details>

<details><summary>Motion #21 40.1–44.7s · 4 events</summary>

![#21 40.1–44.7s](shots/shot_021_strip.jpg)

- Ground #f8f9fb; other main colours #e5e6e8 #dedfe0 #eeeff1
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#21 40.1–44.7s](shots/shot_021_elements.jpg)

- [crop L1](shots/shot_021_ly_01.jpg) [crop L2](shots/shot_021_ly_02.jpg) · Continuous layer: 9% of the frame moves through the whole shot (x 18%–84%, y 25%–75%), e.g. drifting gradients, particle flow, breathing glow
1. 40.63–42.03s · top (x 24%–93%, y 19%–46%) · changes, moves upward, linear · #eae8ea · [crop](shots/shot_021_el_01.jpg)
2. 41.10–42.57s · middle (x 20%–93%, y 22%–57%) · changes, moves downward, linear · #e6e4e6 · text “WASHINGTON / WASHINGTON: / BEIJING” · [crop](shots/shot_021_el_02.jpg)
3. 44.23–44.63s · middle right (x 56%–84%, y 39%–54%) · disappears, linear · #e1dfe1 · text “WASHINGTON” · [crop](shots/shot_021_el_03.jpg)
4. 44.50–44.63s · top (x 22%–89%, y 0%–57%) · changes, unfolds upward (draw-on / grow / wipe), instant · #e9e7e9 · text “WASHINGTON / WASHINGTON: / BEIJING” · [crop](shots/shot_021_el_04.jpg)

</details>

<details><summary>Motion #31 54.1–61.4s (dissolve in) · 6 events</summary>

![#31 54.1–61.4s (dissolve in)](shots/shot_031_strip.jpg)

- Ground #000005; other main colours #0a0a0e
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#31 54.1–61.4s (dissolve in)](shots/shot_031_elements.jpg)

- Continuous layer: 2% of the frame moves through the whole shot (x 29%–71%, y 40%–74%), e.g. drifting gradients, particle flow, breathing glow
1. 54.20–54.27s · top right (x 69%–93%, y 18%–28%) · disappears, instant · #151315 · [crop](shots/shot_031_el_01.jpg)
2. 54.20–54.27s · top left (x 7%–27%, y 18%–28%) · disappears, instant · #141214 · [crop](shots/shot_031_el_02.jpg)
3. 54.20–54.27s · middle (x 24%–73%, y 29%–45%) · disappears, instant · #21201f · text “NVIDIA / ON THE MEETINGS / BEIJING” · [crop](shots/shot_031_el_03.jpg)
4. 60.87–61.40s · middle (x 44%–56%, y 44%–53%) · disappears, ease-in-out · #a6a5a6 · text “ON THE MEETINGS / "Routine / "Routine'” · [crop](shots/shot_031_el_04.jpg)
5. 61.20–61.40s · middle (x 2%–100%, y 26%–96%) · appears, slides downward, ease-in-out · #413f41 · text “NVIDIA / ON THE MEETINGS / Nvidia says” · [crop](shots/shot_031_el_05.jpg)
6. 61.40–61.47s · top left (x 16%–29%, y 12%–15%) · appears, instant · #141214 · [crop](shots/shot_031_el_06.jpg)

</details>

### Real material in the picture (the original files are needed)

1 shots, 0.97s (2%) contain real material (screen recordings, screenshots, photos, embedded video); a model cannot stand in for them:

- Shot #1 (00:00.000): live footage, whole frame

## Shot list

| # | Time | Length | Base picture | Material | Overlays | Camera | Picture | Remake |
|---|---|---|---|---|---|---|---|---|
| 1 | 00:00.000 | 0.97s | live action 56% | the user's real material: live footage | subtitle | smooth move | Real event photo: Huang walking / Alice … | reshoot · S1 |
| 2 | 00:00.967 | 2.97s | code / template render 57% | rendered by the creator | — | smooth move | Real event photo: Huang walking / Alice … | code render · Part 1 |
| 3 | 00:03.933 | 1.67s | code / template render 40% | rendered by the creator | — | smooth move | Real event photo: Huang walking / Alice … | code render · Part 1 |
| 4 | 00:05.600 | 0.90s | 3D render 34% | rendered by the creator | subtitle, title | smooth move | Real event photo: Huang walking / Alice … | AI generation / 3D render · G1 |
| 5 | 00:06.500 | 0.43s | code / template render 36% | rendered by the creator | — | smooth move | Real event photo: Huang walking / Alice … | code render · Part 2 |
| 6 | 00:06.933 | 1.13s | 3D render 32% | rendered by the creator | subtitle, title | handheld shake | Real event photo: Huang walking / Alice … | AI generation / 3D render · G1 |
| 7 | 00:08.067 | 1.17s | 3D render 66% | rendered by the creator | subtitle | smooth move | Top-down MEMORANDUM document on a dark d… | AI generation / 3D render · G1 |
| 8 | 00:09.233 | 0.70s | 3D render 63% | rendered by the creator | text | smooth move | Top-down MEMORANDUM document on a dark d… | AI generation / 3D render · G2 |
| 9 | 00:09.933 | 1.37s | 3D render 64% | rendered by the creator | subtitle | smooth move | Top-down MEMORANDUM document on a dark d… | AI generation / 3D render · G2 |
| 10 | 00:11.300 | 0.60s | 3D render 60% | rendered by the creator | text, styled text | smooth move | Top-down MEMORANDUM document on a dark d… | AI generation / 3D render · G3 |
| 11 | 00:11.900 | 0.87s | 3D render 60% | rendered by the creator | text, styled text | smooth move | Top-down MEMORANDUM document on a dark d… | AI generation / 3D render · G3 |
| 12 | 00:12.767 | 2.07s | 3D render 70% | rendered by the creator | subtitle, styled text | handheld shake | Top-down MEMORANDUM document on a dark d… | AI generation / 3D render · G3 |
| 13 | 00:14.833 | 1.00s | 3D render 42% | rendered by the creator | subtitle, text, styled text | smooth move | Static full-figure photo of Alice Huang … | AI generation / 3D render · G4 |
| 14 | 00:15.833 | 0.57s | 3D render 34% | rendered by the creator | text, styled text | static | Static full-figure photo of Alice Huang … | AI generation / 3D render · G5 |
| 15 | 00:16.400 | 1.30s | 3D render 38% | rendered by the creator | subtitle, text, styled text | static | Static full-figure photo of Alice Huang … | AI generation / 3D render · G6 |
| 16 | 00:17.700 | 3.70s | code / template render 92% | rendered by the creator | — | static | Vector diagram: dotted globe / network m… | code render · Part 3 |
| 17 | 00:21.400 | 5.47s | code / template render 91% | rendered by the creator | — | static | Vector diagram: dotted globe / network m… | code render · Part 3 |
| 18 | 00:26.867 | 6.00s | 3D render 44% | rendered by the creator | subtitle | smooth move | Huang on stage in his leather jacket, da… | AI generation / 3D render · G6 |
| 19 | 00:32.867 | 2.93s | code / template render 91% | rendered by the creator; real or not, to confirm: embedded video clip | — | smooth move | Dark transitional frame with faint figur… | code render · Part 4 |
| 20 | 00:35.800 | 4.30s | code / template render 93% | rendered by the creator | — | static | Vector diagram: dotted globe / network m… | code render · Part 4 |
| 21 | 00:40.100 | 4.57s | code / template render 93% | rendered by the creator | — | static (subject moves) | Vector diagram: dotted globe / network m… | code render · Part 4 |
| 22 | 00:44.667 | 0.53s | 3D render 89% | rendered by the creator | text | smooth move | 3D server corridor push-in, stacked boxe… | AI generation / 3D render · G6 |
| 23 | 00:45.200 | 2.30s | 3D render 87% | rendered by the creator | subtitle, text | smooth move | 3D server corridor push-in, stacked boxe… | AI generation / 3D render · G7 |
| 24 | 00:47.500 | 1.07s | 3D render 85% | rendered by the creator | subtitle, text | smooth move | 3D server corridor push-in, stacked boxe… | AI generation / 3D render · G8 |
| 25 | 00:48.567 | 0.57s | 3D render 84% | rendered by the creator | text | smooth move | 3D server corridor push-in, stacked boxe… | AI generation / 3D render · G9 |
| 26 | 00:49.133 | 0.73s | 3D render 84% | rendered by the creator | text | smooth move | 3D server corridor push-in, stacked boxe… | AI generation / 3D render · G10 |
| 27 | 00:49.867 | 2.60s | 3D render 87% | rendered by the creator | subtitle | smooth move | 3D server corridor push-in, stacked boxe… | AI generation / 3D render · G11 |
| 28 | 00:52.467 | 0.47s | 3D render 88% | rendered by the creator | text | smooth move | 3D server corridor push-in, stacked boxe… | AI generation / 3D render · G12 |
| 29 | 00:52.933 | 0.47s | 3D render 88% | rendered by the creator | text | smooth move | 3D server corridor push-in, stacked boxe… | AI generation / 3D render · G13 |
| 30 | 00:53.400 | 0.73s | 3D render 89% | rendered by the creator | text, subtitle | static (subject moves) | 3D server corridor push-in, stacked boxe… | AI generation / 3D render · G14 |
| 31 | 00:54.133 | 7.30s | code / template render 93% | rendered by the creator | — | static | Long static transitional shot. | code render · Part 5 |
| 32 | 01:01.433 | 0.70s | 3D render 86% | rendered by the creator | text, title | smooth move | US Capitol 3D model on black, closing be… | AI generation / 3D render · G14 |
| 33 | 01:02.133 | 0.53s | 3D render 86% | rendered by the creator | text, title | smooth move | US Capitol 3D model on black, closing be… | AI generation / 3D render · G14 |
| 34 | 01:02.667 | 0.50s | 3D render 87% | rendered by the creator | text, title | smooth move | US Capitol 3D model on black, closing be… | AI generation / 3D render · G15 |
| 35 | 01:03.167 | 2.73s | 3D render 91% | rendered by the creator | subtitle, title | smooth move | US Capitol 3D model on black, closing be… | AI generation / 3D render · G16 |

## Open questions

- Shot #1 (0.0–1.0s): live action at only 56% confidence, runner-up cg_3d
- Shot #2 (1.0–3.9s): Tools say code / template render, the image review says live action; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- Shot #3 (3.9–5.6s): Tools say code / template render, the image review says live action; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- Shot #4 (5.6–6.5s): Tools say 3D render, the image review says live action; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- Shot #5 (6.5–6.9s): Tools say code / template render, the image review says live action; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- Shot #6 (6.9–8.1s): Tools say 3D render, the image review says live action; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- Shot #11 (11.9–12.8s): 3D render at only 60% confidence, runner-up live_action
- Shot #13 (14.8–15.8s): Tools say 3D render, the image review says live action; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- Shot #14 (15.8–16.4s): Tools say 3D render, the image review says live action; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- Shot #15 (16.4–17.7s): Tools say 3D render, the image review says live action; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- Shot #18 (26.9–32.9s): Tools say 3D render, the image review says live action; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- Shot #19 (32.9–35.8s): embedded video clip: real material or generated, to confirm

## Appendix

### Shot by shot

Evidence, probabilities, text tracks and prompts per shot. Folded by default.

<details><summary>#1 00:00.000–00:00.967 · live action + code / editor overlays (subtitles); brings in real material (live footage)</summary>

![shot_001](shots/shot_001.jpg)

- Probabilities: live action 50%, 3D render 33%, film / TV footage 4%（fused_agent）
- Material: the user's real material: live footage
- Photographic texture: noise σ=4.61, 17 colours, 0% flat blocks
- Per-frame sharpness oscillates periodically (period 6 frames, correlation 0.46) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- Temporal noise 2.04, 14% of pixels unchanged frame to frame: sensor noise is present, consistent with live action
- [spideyyy-agent review] Real event photo (Jensen Huang walking a Taipei crowd; Alice Huang full figure in a dress). Photographic texture + sensor noise present per tool evidence; my judgement, tool said cg_3d.
- Picture: Real event photo: Huang walking / Alice Huang full figure, B&W grade, caption + label overlays.
- Camera / lighting: medium close-up; moving camera (gimbal / handheld pan); night / low-light ambient, no dedicated fill; key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.3:1 (0.4 stops); soft light (almost no lit / shadow edge)
- Text track (subtitle/bottom): this is / Jensen Huang
- Text track (text/middle): 三六食府
- Text track (subtitle/middle): 探预的制 / 探预约制
- Remake: Source is live action: reshoot per the shooting plan (shot size / camera setup / lighting); only fall back to AI image-to-video (first frame as reference) when a shoot is not possible; real material the user must supply: live footage (whole frame)
  - Video prompt: Real event photo: Huang walking / Alice Huang full figure, B&W grade, caption + label overlays.

</details>

<details><summary>#2 00:00.967–00:03.933 · code / template render</summary>

![shot_002](shots/shot_002.jpg)

- Probabilities: code / template render 57%, 3D render 24%, live action 7%（fused_agent）
- ⚠️ Disputed: Tools say code / template render, the image review says live action; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- Material: rendered by the creator
- On a dark ground the lit part is almost all fine dots / thin lines (only 18% of lit pixels shade gently, 6 bright peaks per 100 lit pixels): particle / point-cloud / wireframe graphics, not a shaded photo, 3D surface or AI picture
- Rendered texture: 8% flat colour blocks, 95% of pixels use only 8 colours, 13% axis-aligned edges
- Per-frame sharpness oscillates periodically (period 6 frames, correlation 0.13) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Real event photo (Jensen Huang walking a Taipei crowd; Alice Huang full figure in a dress). Photographic texture + sensor noise present per tool evidence; my judgement, tool said cg_3d.
- Picture: Real event photo: Huang walking / Alice Huang full figure, B&W grade, caption + label overlays.
- Text track (text in the picture/bottom): Jensen Huang / the head / ofNvidia / of Nvidia
- Text track (text in the picture/middle): JENSEN HUANG / CEONVIDIA / CEDNVIDIA
- Text track (text in the picture/top): TAIPEI
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#3 00:03.933–00:05.600 · code / template render</summary>

![shot_003](shots/shot_003.jpg)

- Probabilities: code / template render 40%, 3D render 30%, AI-generated video 17%（fused_agent）
- ⚠️ Disputed: Tools say code / template render, the image review says live action; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- Material: rendered by the creator
- On a dark ground the lit part is almost all fine dots / thin lines (only 25% of lit pixels shade gently, 6 bright peaks per 100 lit pixels): particle / point-cloud / wireframe graphics, not a shaded photo, 3D surface or AI picture
- Rendered texture: 25% flat colour blocks, 95% of pixels use only 10 colours, 14% axis-aligned edges
- Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.27) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Real event photo (Jensen Huang walking a Taipei crowd; Alice Huang full figure in a dress). Photographic texture + sensor noise present per tool evidence; my judgement, tool said cg_3d.
- Picture: Real event photo: Huang walking / Alice Huang full figure, B&W grade, caption + label overlays.
- Text track (text in the picture/bottom): woman / US intelligence / Us intelligence / believes was
- Text track (text in the picture/middle): 一六食府 / US INTELLIGENCE / US INTELIIGENCE
- Text track (text in the picture/top): TAIPEI
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#4 00:05.600–00:06.500 · 3D render + code / editor overlays (subtitles, title)</summary>

![shot_004](shots/shot_004.jpg)

- Probabilities: 3D render 34%, code / template render 30%, AI-generated video 18%（fused_agent）
- ⚠️ Disputed: Tools say 3D render, the image review says live action; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- Material: rendered by the creator
- Rendered texture: 22% flat colour blocks, 95% of pixels use only 11 colours, 14% axis-aligned edges
- [spideyyy-agent review] Real event photo (Jensen Huang walking a Taipei crowd; Alice Huang full figure in a dress). Photographic texture + sensor noise present per tool evidence; my judgement, tool said cg_3d.
- Picture: Real event photo: Huang walking / Alice Huang full figure, B&W grade, caption + label overlays.
- Camera / lighting: medium close-up; moving camera (gimbal / handheld pan); low key (subject lit on its own, background held black); key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.1:1 (0.2 stops); soft light (almost no lit / shadow edge)
- Text track (subtitle/middle): 一六食府 / US INTELLIGENCE
- Text track (title/top): TAIPEI
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender
  - Video prompt: Real event photo: Huang walking / Alice Huang full figure, B&W grade, caption + label overlays.

</details>

<details><summary>#5 00:06.500–00:06.933 · code / template render</summary>

![shot_005](shots/shot_005.jpg)

- Probabilities: code / template render 36%, 3D render 25%, AI-generated video 20%（fused_agent）
- ⚠️ Disputed: Tools say code / template render, the image review says live action; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- Material: rendered by the creator
- On a dark ground the lit part is almost all fine dots / thin lines (only 26% of lit pixels shade gently, 5 bright peaks per 100 lit pixels): particle / point-cloud / wireframe graphics, not a shaded photo, 3D surface or AI picture
- [spideyyy-agent review] Real event photo (Jensen Huang walking a Taipei crowd; Alice Huang full figure in a dress). Photographic texture + sensor noise present per tool evidence; my judgement, tool said cg_3d.
- Picture: Real event photo: Huang walking / Alice Huang full figure, B&W grade, caption + label overlays.
- Text track (text in the picture/bottom): a Chinese
- Text track (text in the picture/middle): 食 / US INTELLIGENCE / SUSPECTED CHINESE SPY
- Text track (text in the picture/top): TAIPEI
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#6 00:06.933–00:08.067 · 3D render + code / editor overlays (subtitles, title)</summary>

![shot_006](shots/shot_006.jpg)

- Probabilities: 3D render 32%, code / template render 29%, live action 17%（fused_agent）
- ⚠️ Disputed: Tools say 3D render, the image review says live action; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- Material: rendered by the creator
- Per-frame sharpness oscillates periodically (period 6 frames, correlation 0.02) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Real event photo (Jensen Huang walking a Taipei crowd; Alice Huang full figure in a dress). Photographic texture + sensor noise present per tool evidence; my judgement, tool said cg_3d.
- Picture: Real event photo: Huang walking / Alice Huang full figure, B&W grade, caption + label overlays.
- Camera / lighting: medium close-up; handheld; low key (subject lit on its own, background held black); key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.1:1 (0.2 stops); soft light (almost no lit / shadow edge)
- Text track (subtitle/bottom): spy / aUs
- Text track (subtitle/middle): 一六食产 / US INTELLIGENCE / SUSPECTED CHINESE SPY
- Text track (text/middle): MEMORANDUM
- Text track (title/top): TAIPEI
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender
  - Video prompt: Real event photo: Huang walking / Alice Huang full figure, B&W grade, caption + label overlays.

</details>

<details><summary>#7 00:08.067–00:09.233 · 3D render + code / editor overlays (subtitles)</summary>

![shot_007](shots/shot_007.jpg)

- Probabilities: 3D render 60%, live action 23%, film / TV footage 3%（fused_agent）
- Material: rendered by the creator
- Rendered texture: 31% flat colour blocks, 95% of pixels use only 16 colours, 10% axis-aligned edges
- Per-frame sharpness oscillates periodically (period 6 frames, correlation 0.17) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Top-down memorandum document on a dark desk. Perfectly clean vignette lighting reads 3D-rendered, but a printed document photo cannot be ruled out from pixels alone.
- Picture: Top-down MEMORANDUM document on a dark desk, vignette lighting.
- Camera / lighting: medium shot; moving camera (gimbal / handheld pan); low key (subject lit on its own, background held black); key light frame right, three-quarter front; lighting ratio about 2.1:1 (1.1 stops); medium-soft
- Text track (subtitle/bottom): memo says / the pair
- Text track (text/middle): MEMORANDUM
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender
  - Video prompt: Top-down MEMORANDUM document on a dark desk, vignette lighting.

</details>

<details><summary>#8 00:09.233–00:09.933 · 3D render + code / editor overlays (text labels)</summary>

![shot_008](shots/shot_008.jpg)

- Probabilities: 3D render 58%, live action 26%, film / TV footage 4%（fused_agent）
- Material: rendered by the creator
- Rendered texture: 29% flat colour blocks, 95% of pixels use only 18 colours, 16% axis-aligned edges
- Temporal noise 1.03, 39% of pixels unchanged frame to frame: sensor noise is present, consistent with live action
- [spideyyy-agent review] Top-down memorandum document on a dark desk. Perfectly clean vignette lighting reads 3D-rendered, but a printed document photo cannot be ruled out from pixels alone.
- Picture: Top-down MEMORANDUM document on a dark desk, vignette lighting.
- Camera / lighting: medium shot; moving camera (gimbal / handheld pan); low key (subject lit on its own, background held black); key light frame right, three-quarter front; lighting ratio about 1.6:1 (0.7 stops); hard light (sharp shadow edge)
- Text track (text/bottom): aromantie
- Text track (text/middle): MEMORANDUM
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender
  - Video prompt: Top-down MEMORANDUM document on a dark desk, vignette lighting.

</details>

<details><summary>#9 00:09.933–00:11.300 · 3D render + code / editor overlays (subtitles)</summary>

![shot_009](shots/shot_009.jpg)

- Probabilities: 3D render 59%, live action 25%, film / TV footage 4%（fused_agent）
- Material: rendered by the creator
- Rendered texture: 27% flat colour blocks, 95% of pixels use only 18 colours, 18% axis-aligned edges
- Per-frame sharpness oscillates periodically (period 6 frames, correlation 0.02) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- Temporal noise 1.06, 35% of pixels unchanged frame to frame: sensor noise is present, consistent with live action
- [spideyyy-agent review] Top-down memorandum document on a dark desk. Perfectly clean vignette lighting reads 3D-rendered, but a printed document photo cannot be ruled out from pixels alone.
- Picture: Top-down MEMORANDUM document on a dark desk, vignette lighting.
- Camera / lighting: medium close-up; moving camera (gimbal / handheld pan); low key (subject lit on its own, background held black); key light frame left, three-quarter front; lighting ratio about 1.4:1 (0.5 stops); medium-soft
- Text track (subtitle/bottom): aromantic / relationship
- Text track (text/middle): MEMORANDUM
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender
  - Video prompt: Top-down MEMORANDUM document on a dark desk, vignette lighting.

</details>

<details><summary>#10 00:11.300–00:11.900 · 3D render + code / editor overlays (text labels, styled text)</summary>

![shot_010](shots/shot_010.jpg)

- Probabilities: 3D render 56%, live action 28%, film / TV footage 4%（fused_agent）
- Material: rendered by the creator
- Rendered texture: 25% flat colour blocks, 95% of pixels use only 19 colours, 12% axis-aligned edges
- Temporal noise 1.11, 34% of pixels unchanged frame to frame: sensor noise is present, consistent with live action
- [spideyyy-agent review] Top-down memorandum document on a dark desk. Perfectly clean vignette lighting reads 3D-rendered, but a printed document photo cannot be ruled out from pixels alone.
- Picture: Top-down MEMORANDUM document on a dark desk, vignette lighting.
- Camera / lighting: medium close-up; moving camera (gimbal / handheld pan); low key (subject lit on its own, background held black); key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.3:1 (0.4 stops); soft light (almost no lit / shadow edge)
- Text track (text/bottom): theFT
- Text track (text/middle): MEMORANDUM
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender
  - Video prompt: Top-down MEMORANDUM document on a dark desk, vignette lighting.

</details>

<details><summary>#11 00:11.900–00:12.767 · 3D render + code / editor overlays (text labels, styled text)</summary>

![shot_011](shots/shot_011.jpg)

- Probabilities: 3D render 55%, live action 29%, film / TV footage 4%（fused_agent）
- Material: rendered by the creator
- Rendered texture: 23% flat colour blocks, 95% of pixels use only 21 colours, 12% axis-aligned edges
- Temporal noise 1.14, 29% of pixels unchanged frame to frame: sensor noise is present, consistent with live action
- [spideyyy-agent review] Top-down memorandum document on a dark desk. Perfectly clean vignette lighting reads 3D-rendered, but a printed document photo cannot be ruled out from pixels alone.
- Picture: Top-down MEMORANDUM document on a dark desk, vignette lighting.
- Camera / lighting: medium shot; moving camera (gimbal / handheld pan); night / low-light ambient, no dedicated fill; key light frame right, three-quarter front; lighting ratio about 1.6:1 (0.7 stops); medium-soft
- Text track (text/bottom): reports she's
- Text track (text/middle): MEMORANDUM
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender
  - Video prompt: Top-down MEMORANDUM document on a dark desk, vignette lighting.

</details>

<details><summary>#12 00:12.767–00:14.833 · 3D render + code / editor overlays (subtitles, styled text)</summary>

![shot_012](shots/shot_012.jpg)

- Probabilities: 3D render 65%, live action 17%, AI-generated video 3%（fused_agent）
- Material: rendered by the creator
- Rendered texture: 30% flat colour blocks, 95% of pixels use only 8 colours, 15% axis-aligned edges
- Per-frame sharpness oscillates periodically (period 6 frames, correlation 0.26) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Top-down memorandum document on a dark desk. Perfectly clean vignette lighting reads 3D-rendered, but a printed document photo cannot be ruled out from pixels alone.
- Picture: Top-down MEMORANDUM document on a dark desk, vignette lighting.
- Camera / lighting: medium close-up; handheld; night / low-light ambient, no dedicated fill; key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.2:1 (0.2 stops); medium-soft
- Text track (subtitle/bottom): reports she's / Alice Huang / no relation
- Text track (title/top): ALICE HUANG
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender
  - Video prompt: Top-down MEMORANDUM document on a dark desk, vignette lighting.

</details>

<details><summary>#13 00:14.833–00:15.833 · 3D render + code / editor overlays (subtitles, text labels, styled text)</summary>

![shot_013](shots/shot_013.jpg)

- Probabilities: 3D render 42%, AI-generated video 32%, code / template render 15%（fused_agent）
- ⚠️ Disputed: Tools say 3D render, the image review says live action; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- Material: rendered by the creator
- Per-frame sharpness oscillates periodically (period 5 frames, correlation 0.36) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Same real event photo of Alice Huang as shots 4-6, held static with annotation labels (ALICE HUANG / NO RELATION / EXECUTIVE).
- Picture: Static full-figure photo of Alice Huang with annotation labels.
- Camera / lighting: medium close-up; moving camera (gimbal / handheld pan); night / low-light ambient, no dedicated fill; key light frame left, three-quarter front; lighting ratio about 2.0:1 (1.0 stops); medium-soft
- Text track (subtitle/bottom): no relation / she's an
- Text track (text/middle): NO RELATION
- Text track (title/top): ALICE HUANG
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender
  - Video prompt: Static full-figure photo of Alice Huang with annotation labels.

</details>

<details><summary>#14 00:15.833–00:16.400 · 3D render + code / editor overlays (text labels, styled text)</summary>

![shot_014](shots/shot_014.jpg)

- Probabilities: 3D render 34%, AI-generated video 32%, code / template render 15%（fused_agent）
- ⚠️ Disputed: Tools say 3D render, the image review says live action; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- Material: rendered by the creator
- [spideyyy-agent review] Same real event photo of Alice Huang as shots 4-6, held static with annotation labels (ALICE HUANG / NO RELATION / EXECUTIVE).
- Picture: Static full-figure photo of Alice Huang with annotation labels.
- Camera / lighting: medium close-up; fixed camera (tripod / mount / on the desk); night / low-light ambient, no dedicated fill; key light frame left, three-quarter front; lighting ratio about 2.1:1 (1.0 stops); medium-soft
- Text track (text/bottom): executive at
- Text track (text/middle): NO RELATION
- Text track (title/top): ALICE HUANG
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender
  - Video prompt: Static full-figure photo of Alice Huang with annotation labels.

</details>

<details><summary>#15 00:16.400–00:17.700 · 3D render + code / editor overlays (subtitles, text labels, styled text)</summary>

![shot_015](shots/shot_015.jpg)

- Probabilities: 3D render 38%, AI-generated video 35%, code / template render 15%（fused_agent）
- ⚠️ Disputed: Tools say 3D render, the image review says live action; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- Material: rendered by the creator
- Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.07) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Same real event photo of Alice Huang as shots 4-6, held static with annotation labels (ALICE HUANG / NO RELATION / EXECUTIVE).
- Picture: Static full-figure photo of Alice Huang with annotation labels.
- Camera / lighting: medium close-up; fixed camera (tripod / mount / on the desk); night / low-light ambient, no dedicated fill; key light frame left, three-quarter front; lighting ratio about 2.1:1 (1.1 stops); medium-soft
- Text track (subtitle/bottom): Megaspeed / a Singapore
- Text track (text/middle): NO RELATION
- Text track (subtitle/middle): EXECUTIVE / MEGASPEED
- Text track (title/top): ALICE HUANG
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender
  - Video prompt: Static full-figure photo of Alice Huang with annotation labels.

</details>

<details><summary>#16 00:17.700–00:21.400 · code / template render</summary>

![shot_016](shots/shot_016.jpg)

- Probabilities: code / template render 73%, 3D render 16%, 2D animation 2%（fused_agent）
- Material: rendered by the creator
- On a light ground the dark part is almost all thin lines / dots (only 7% shade gently): line art, generative strokes or dot graphics, not a shaded photo or 3D surface
- Rendered texture: 15% flat colour blocks, 95% of pixels use only 3 colours, 15% axis-aligned edges
- Per-frame sharpness oscillates periodically (period 6 frames, correlation 0.05) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- Nearly colourless frame (saturation 0.01) with only 3 colours: a flat UI / document picture, not a shaded 3D render
- [spideyyy-agent review] Vector diagram (dotted globe / network map). Flat vector fills, no photographic texture.
- Picture: Vector diagram: dotted globe / network map on black or white.
- Text track (text in the picture/bottom): a Singapore / data center / firm that / buys Nvidia
- Text track (text in the picture/bottom): MEGASPEED / BUYS NVIDIA CHIPS
- Text track (text in the picture/middle): SINGAPORE / DATACENTRES / DATA / CENTRES
- Text track (text in the picture/middle): SINGAPORE
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#17 00:21.400–00:26.867 · code / template render</summary>

![shot_017](shots/shot_017.jpg)

- Probabilities: code / template render 65%, 3D render 23%, screen recording / screenshot 3%（fused_agent）
- Material: rendered by the creator
- On a dark ground the lit part is almost all fine dots / thin lines (only 17% of lit pixels shade gently, 10 bright peaks per 100 lit pixels): particle / point-cloud / wireframe graphics, not a shaded photo, 3D surface or AI picture
- Rendered texture: 27% flat colour blocks, 95% of pixels use only 1 colours, 14% axis-aligned edges
- Per-frame sharpness oscillates periodically (period 6 frames, correlation 0.08) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Vector diagram (dotted globe / network map). Flat vector fills, no photographic texture.
- Picture: Vector diagram: dotted globe / network map on black or white.
- Text track (text in the picture/bottom): ALICE HUANG / MEGASPEED / US agencies / Beijing's Ministry
- Text track (text in the picture/middle): BEIJING / MINISTRY OF STATE SECURITY
- Text track (text in the picture/middle): RECRUITED
- Text track (text in the picture/middle): ALICE HUANG / MEGASPEED / JENSENHUANG / NVIDIA
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#18 00:26.867–00:32.867 · 3D render + code / editor overlays (subtitles)</summary>

![shot_018](shots/shot_018.jpg)

- Probabilities: 3D render 44%, code / template render 32%, AI-generated video 15%（fused_agent）
- ⚠️ Disputed: Tools say 3D render, the image review says live action; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- Material: rendered by the creator
- Rendered texture: 31% flat colour blocks, 95% of pixels use only 5 colours, 11% axis-aligned edges
- Per-frame sharpness oscillates periodically (period None frames, correlation 0.00) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Huang on stage in leather jacket. Reads as a real keynote photo; dark grade makes pixels alone inconclusive.
- Picture: Huang on stage in his leather jacket, dark B&W grade.
- Camera / lighting: medium close-up; moving camera (gimbal / handheld pan); night / low-light ambient, no dedicated fill; key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.3:1 (0.3 stops); soft light (almost no lit / shadow edge)
- Text track (subtitle/bottom): her alleged / brief was / intelligence / and push
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender
  - Video prompt: Huang on stage in his leather jacket, dark B&W grade.

</details>

<details><summary>#19 00:32.867–00:35.800 · code / template render</summary>

![shot_019](shots/shot_019.jpg)

- Probabilities: code / template render 51%, 3D render 37%, AI-generated video 3%（fused_agent）
- Material: rendered by the creator; real or not, to confirm: embedded video clip
- On a dark ground the lit part is almost all fine dots / thin lines (only 19% of lit pixels shade gently, 6 bright peaks per 100 lit pixels): particle / point-cloud / wireframe graphics, not a shaded photo, 3D surface or AI picture
- Rendered texture: 55% flat colour blocks, 95% of pixels use only 9 colours, 12% axis-aligned edges
- Per-frame sharpness oscillates periodically (period None frames, correlation 0.00) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Dark transitional frame, mostly black with faint figure. Code/template treatment.
- Picture: Dark transitional frame with faint figure.
- Text track (text in the picture/bottom): Huang did / press Trump / LOBBIED TRUMP.2026 / Nvidia setl
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#20 00:35.800–00:40.100 · code / template render</summary>

![shot_020](shots/shot_020.jpg)

- Probabilities: code / template render 67%, 3D render 24%, 2D animation 2%（fused_agent）
- Material: rendered by the creator
- On a dark ground the lit part is almost all fine dots / thin lines (only 14% of lit pixels shade gently, 21 bright peaks per 100 lit pixels): particle / point-cloud / wireframe graphics, not a shaded photo, 3D surface or AI picture
- Rendered texture: 25% flat colour blocks, 95% of pixels use only 1 colours, 27% axis-aligned edges
- Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.03) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Vector diagram (dotted globe / network map). Flat vector fills, no photographic texture.
- Picture: Vector diagram: dotted globe / network map on black or white.
- Text track (text in the picture/bottom): H200s into / China / HBM3E·141 GB / SXM MODULE
- Text track (text in the picture/middle): NVIDIA H200 / HOPPER GPU
- Text track (text in the picture/middle): H200 LOBBYING / ALICE HUANG / NO LINK ESTABLISHED
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#21 00:40.100–00:44.667 · code / template render</summary>

![shot_021](shots/shot_021.jpg)

- Probabilities: code / template render 75%, 3D render 15%, 2D animation 2%（fused_agent）
- Material: rendered by the creator
- On a light ground the dark part is almost all thin lines / dots (only 19% shade gently): line art, generative strokes or dot graphics, not a shaded photo or 3D surface
- Rendered texture: 36% flat colour blocks, 95% of pixels use only 3 colours, 13% axis-aligned edges
- Per-frame sharpness oscillates periodically (period 6 frames, correlation 0.00) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- Nearly colourless frame (saturation 0.01) with only 3 colours: a flat UI / document picture, not a shaded 3D render
- [spideyyy-agent review] Vector diagram (dotted globe / network map). Flat vector fills, no photographic texture.
- Picture: Vector diagram: dotted globe / network map on black or white.
- Text track (text in the picture/bottom): officials circulated / the memo / just before / Trump flew
- Text track (text in the picture/middle): WASHINGTON / MEMO:CIRCILAJED / WASHINGTON: / MEHDEIRCHLATED
- Text track (text in the picture/middle): WASHINGTON: / MEMO:CTRCUEATED: / WASHINGTON / ERGULATED
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#22 00:44.667–00:45.200 · 3D render + code / editor overlays (text labels)</summary>

![shot_022](shots/shot_022.jpg)

- Probabilities: 3D render 62%, code / template render 24%, AI-generated video 3%（fused_agent）
- Material: rendered by the creator
- On a dark ground the lit part is almost all fine dots / thin lines (only 26% of lit pixels shade gently, 7 bright peaks per 100 lit pixels): particle / point-cloud / wireframe graphics, not a shaded photo, 3D surface or AI picture
- Rendered texture: 29% flat colour blocks, 95% of pixels use only 6 colours, 12% axis-aligned edges
- [spideyyy-agent review] 3D-rendered dark server corridor, stacked boxes, light beams, giant $4.8BN text. One continuous push-in over-segmented by the tool into 9 shots; my judgement, tool said code_render.
- Picture: 3D server corridor push-in, stacked boxes, giant $4.8BN text.
- Camera / lighting: medium shot; moving camera (gimbal / handheld pan); night / low-light ambient, no dedicated fill; key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.0:1 (0.1 stops); soft light (almost no lit / shadow edge)
- Text track (text/bottom): Megaspeed's Malaysian
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender
  - Video prompt: 3D server corridor push-in, stacked boxes, giant $4.8BN text.

</details>

<details><summary>#23 00:45.200–00:47.500 · 3D render + code / editor overlays (subtitles, text labels)</summary>

![shot_023](shots/shot_023.jpg)

- Probabilities: 3D render 63%, code / template render 21%, AI-generated video 3%（fused_agent）
- Material: rendered by the creator
- On a dark ground the lit part is almost all fine dots / thin lines (only 27% of lit pixels shade gently, 7 bright peaks per 100 lit pixels): particle / point-cloud / wireframe graphics, not a shaded photo, 3D surface or AI picture
- Rendered texture: 20% flat colour blocks, 95% of pixels use only 7 colours, 13% axis-aligned edges
- Per-frame sharpness oscillates periodically (period None frames, correlation 0.00) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] 3D-rendered dark server corridor, stacked boxes, light beams, giant $4.8BN text. One continuous push-in over-segmented by the tool into 9 shots; my judgement, tool said code_render.
- Picture: 3D server corridor push-in, stacked boxes, giant $4.8BN text.
- Camera / lighting: medium shot; moving camera (gimbal / handheld pan); night / low-light ambient, no dedicated fill; key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.1:1 (0.1 stops); soft light (almost no lit / shadow edge)
- Text track (subtitle/bottom): Megaspeed's Malaysian / affiliate / bought $4.8 billion
- Text track (text/middle): $4.3BN
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender
  - Video prompt: 3D server corridor push-in, stacked boxes, giant $4.8BN text.

</details>

<details><summary>#24 00:47.500–00:48.567 · 3D render + code / editor overlays (subtitles, text labels)</summary>

![shot_024](shots/shot_024.jpg)

- Probabilities: 3D render 64%, code / template render 18%, AI-generated video 3%（fused_agent）
- Material: rendered by the creator
- On a dark ground the lit part is almost all fine dots / thin lines (only 29% of lit pixels shade gently, 7 bright peaks per 100 lit pixels): particle / point-cloud / wireframe graphics, not a shaded photo, 3D surface or AI picture
- Per-frame sharpness oscillates periodically (period 6 frames, correlation 0.55) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] 3D-rendered dark server corridor, stacked boxes, light beams, giant $4.8BN text. One continuous push-in over-segmented by the tool into 9 shots; my judgement, tool said code_render.
- Picture: 3D server corridor push-in, stacked boxes, giant $4.8BN text.
- Camera / lighting: medium shot; moving camera (gimbal / handheld pan); night / low-light ambient, no dedicated fill; key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.1:1 (0.2 stops); soft light (almost no lit / shadow edge)
- Text track (subtitle/bottom): bought $4.8 billion / of Nvidia
- Text track (text/middle): $4.8BN
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender
  - Video prompt: 3D server corridor push-in, stacked boxes, giant $4.8BN text.

</details>

<details><summary>#25 00:48.567–00:49.133 · 3D render + code / editor overlays (text labels)</summary>

![shot_025](shots/shot_025.jpg)

- Probabilities: 3D render 63%, code / template render 17%, AI-generated video 4%（fused_agent）
- Material: rendered by the creator
- [spideyyy-agent review] 3D-rendered dark server corridor, stacked boxes, light beams, giant $4.8BN text. One continuous push-in over-segmented by the tool into 9 shots; my judgement, tool said code_render.
- Picture: 3D server corridor push-in, stacked boxes, giant $4.8BN text.
- Camera / lighting: medium shot; moving camera (gimbal / handheld pan); night / low-light ambient, no dedicated fill; key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.1:1 (0.2 stops); soft light (almost no lit / shadow edge)
- Text track (text/bottom): kit
- Text track (text/middle): $4.8BN
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender
  - Video prompt: 3D server corridor push-in, stacked boxes, giant $4.8BN text.

</details>

<details><summary>#26 00:49.133–00:49.867 · 3D render + code / editor overlays (text labels)</summary>

![shot_026](shots/shot_026.jpg)

- Probabilities: 3D render 63%, code / template render 17%, AI-generated video 4%（fused_agent）
- Material: rendered by the creator
- [spideyyy-agent review] 3D-rendered dark server corridor, stacked boxes, light beams, giant $4.8BN text. One continuous push-in over-segmented by the tool into 9 shots; my judgement, tool said code_render.
- Picture: 3D server corridor push-in, stacked boxes, giant $4.8BN text.
- Camera / lighting: medium shot; moving camera (gimbal / handheld pan); night / low-light ambient, no dedicated fill; key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.1:1 (0.2 stops); soft light (almost no lit / shadow edge)
- Text track (text/bottom): in under
- Text track (text/middle): $4.8BN
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender
  - Video prompt: 3D server corridor push-in, stacked boxes, giant $4.8BN text.

</details>

<details><summary>#27 00:49.867–00:52.467 · 3D render + code / editor overlays (subtitles)</summary>

![shot_027](shots/shot_027.jpg)

- Probabilities: 3D render 64%, code / template render 21%, film / TV footage 3%（fused_agent）
- Material: rendered by the creator
- On a dark ground the lit part is almost all fine dots / thin lines (only 25% of lit pixels shade gently, 6 bright peaks per 100 lit pixels): particle / point-cloud / wireframe graphics, not a shaded photo, 3D surface or AI picture
- Rendered texture: 15% flat colour blocks, 95% of pixels use only 10 colours, 16% axis-aligned edges
- Per-frame sharpness oscillates periodically (period 5 frames, correlation 0.27) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] 3D-rendered dark server corridor, stacked boxes, light beams, giant $4.8BN text. One continuous push-in over-segmented by the tool into 9 shots; my judgement, tool said code_render.
- Picture: 3D server corridor push-in, stacked boxes, giant $4.8BN text.
- Camera / lighting: medium shot; moving camera (gimbal / handheld pan); night / low-light ambient, no dedicated fill; key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.1:1 (0.1 stops); soft light (almost no lit / shadow edge)
- Text track (subtitle/bottom): two years / US inspectors / found some
- Text track (subtitle/middle): $4.8BN / RRIDIA COUIPNENT / NVDIAEQUIPMEN
- Text track (subtitle/middle): JUN / 9020202 / JUN024-FED2026
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender
  - Video prompt: 3D server corridor push-in, stacked boxes, giant $4.8BN text.

</details>

<details><summary>#28 00:52.467–00:52.933 · 3D render + code / editor overlays (text labels)</summary>

![shot_028](shots/shot_028.jpg)

- Probabilities: 3D render 61%, code / template render 24%, 2D animation 3%（fused_agent）
- Material: rendered by the creator
- On a dark ground the lit part is almost all fine dots / thin lines (only 23% of lit pixels shade gently, 6 bright peaks per 100 lit pixels): particle / point-cloud / wireframe graphics, not a shaded photo, 3D surface or AI picture
- Rendered texture: 12% flat colour blocks, 95% of pixels use only 13 colours, 15% axis-aligned edges
- Temporal noise 0.87, 48% of pixels unchanged frame to frame: sensor noise is present, consistent with live action
- [spideyyy-agent review] 3D-rendered dark server corridor, stacked boxes, light beams, giant $4.8BN text. One continuous push-in over-segmented by the tool into 9 shots; my judgement, tool said code_render.
- Picture: 3D server corridor push-in, stacked boxes, giant $4.8BN text.
- Camera / lighting: medium close-up; moving camera (gimbal / handheld pan); low key (subject lit on its own, background held black); key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.0:1 (0.0 stops); soft light (almost no lit / shadow edge)
- Text track (text/bottom): of it
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender
  - Video prompt: 3D server corridor push-in, stacked boxes, giant $4.8BN text.

</details>

<details><summary>#29 00:52.933–00:53.400 · 3D render + code / editor overlays (text labels)</summary>

![shot_029](shots/shot_029.jpg)

- Probabilities: 3D render 61%, code / template render 24%, film / TV footage 3%（fused_agent）
- Material: rendered by the creator
- On a dark ground the lit part is almost all fine dots / thin lines (only 23% of lit pixels shade gently, 6 bright peaks per 100 lit pixels): particle / point-cloud / wireframe graphics, not a shaded photo, 3D surface or AI picture
- Rendered texture: 10% flat colour blocks, 95% of pixels use only 13 colours, 16% axis-aligned edges
- Temporal noise 1.23, 34% of pixels unchanged frame to frame: sensor noise is present, consistent with live action
- [spideyyy-agent review] 3D-rendered dark server corridor, stacked boxes, light beams, giant $4.8BN text. One continuous push-in over-segmented by the tool into 9 shots; my judgement, tool said code_render.
- Picture: 3D server corridor push-in, stacked boxes, giant $4.8BN text.
- Camera / lighting: medium close-up; moving camera (gimbal / handheld pan); low key (subject lit on its own, background held black); key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.0:1 (0.0 stops); soft light (almost no lit / shadow edge)
- Text track (text/bottom): still boxed
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender
  - Video prompt: 3D server corridor push-in, stacked boxes, giant $4.8BN text.

</details>

<details><summary>#30 00:53.400–00:54.133 · 3D render + code / editor overlays (text labels, subtitles)</summary>

![shot_030](shots/shot_030.jpg)

- Probabilities: 3D render 60%, code / template render 26%, 2D animation 3%（fused_agent）
- Material: rendered by the creator
- On a dark ground the lit part is almost all fine dots / thin lines (only 22% of lit pixels shade gently, 7 bright peaks per 100 lit pixels): particle / point-cloud / wireframe graphics, not a shaded photo, 3D surface or AI picture
- Rendered texture: 9% flat colour blocks, 95% of pixels use only 13 colours, 15% axis-aligned edges
- Temporal noise 0.94, 44% of pixels unchanged frame to frame: sensor noise is present, consistent with live action
- [spideyyy-agent review] 3D-rendered dark server corridor, stacked boxes, light beams, giant $4.8BN text. One continuous push-in over-segmented by the tool into 9 shots; my judgement, tool said code_render.
- Picture: 3D server corridor push-in, stacked boxes, giant $4.8BN text.
- Camera / lighting: medium close-up; fixed camera (tripod / mount / on the desk); night / low-light ambient, no dedicated fill; key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.0:1 (0.0 stops); soft light (almost no lit / shadow edge)
- Text track (text/bottom): still boxed
- Text track (subtitle/middle): NVIDIA / THE MEETINOS
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender
  - Video prompt: 3D server corridor push-in, stacked boxes, giant $4.8BN text.

</details>

<details><summary>#31 00:54.133–01:01.433 · code / template render</summary>

![shot_031](shots/shot_031.jpg)

- Probabilities: code / template render 72%, 3D render 18%, 2D animation 2%（fused_agent）
- Material: rendered by the creator
- 55% of adjacent frames are exact duplicates, only local elements move (typical of template / motion-graphics animation, or a hold with local motion)
- On a dark ground the lit part is almost all fine dots / thin lines (only 22% of lit pixels shade gently, 16 bright peaks per 100 lit pixels): particle / point-cloud / wireframe graphics, not a shaded photo, 3D surface or AI picture
- Rendered texture: 20% flat colour blocks, 95% of pixels use only 1 colours, 23% axis-aligned edges
- Duplicate frames follow a 24→60 pattern (55%, period 1): a 24/25fps source transcoded up, typical of AI-generated video, 3D / animation renders or cinema footage
- [spideyyy-agent review] Long static transitional shot; judged from the storyboard grid only, not closely viewed.
- Picture: Long static transitional shot.
- Text track (text in the picture/bottom): Nvidia says / the meetings / wereroutine / Beijing calls
- Text track (text in the picture/middle): NVIDIA / ON THE MEETINGS / BEIJING / ON THE SPY CLAIMS
- Text track (text in the picture/middle): "Routine / "Routine' / "A smear / 0
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#32 01:01.433–01:02.133 · 3D render + code / editor overlays (text labels, title)</summary>

![shot_032](shots/shot_032.jpg)

- Probabilities: 3D render 70%, code / template render 13%, film / TV footage 3%（fused_agent）
- Material: rendered by the creator
- Temporal noise 1.01, 40% of pixels unchanged frame to frame: sensor noise is present, consistent with live action
- [spideyyy-agent review] US Capitol as a clean 3D model: perfect geometry, studio lighting, no photographic noise. My judgement, tool said cg_3d only 30-55% with live_action runner-up.
- Picture: US Capitol 3D model on black, closing beat.
- Camera / lighting: medium close-up; moving camera (gimbal / handheld pan); night / low-light ambient, no dedicated fill; key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.1:1 (0.2 stops); soft light (almost no lit / shadow edge)
- Text track (text/bottom): Republicans have
- Text track (title/top): HOUSE REPUBLICANS / CHINA / FOREIGN AFFAIRS ·INTELLIGENCE / CHINA·FOREIGN AFFAIRS·INTELLIGENCE
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender
  - Video prompt: US Capitol 3D model on black, closing beat.

</details>

<details><summary>#33 01:02.133–01:02.667 · 3D render + code / editor overlays (text labels, title)</summary>

![shot_033](shots/shot_033.jpg)

- Probabilities: 3D render 67%, code / template render 16%, film / TV footage 3%（fused_agent）
- Material: rendered by the creator
- Temporal noise 0.80, 58% of pixels unchanged frame to frame: sensor noise is present, consistent with live action
- [spideyyy-agent review] US Capitol as a clean 3D model: perfect geometry, studio lighting, no photographic noise. My judgement, tool said cg_3d only 30-55% with live_action runner-up.
- Picture: US Capitol 3D model on black, closing beat.
- Camera / lighting: medium close-up; moving camera (gimbal / handheld pan); night / low-light ambient, no dedicated fill; key light frame left, three-quarter front; lighting ratio about 1.5:1 (0.6 stops); hard light (sharp shadow edge)
- Text track (text/bottom): given Huang
- Text track (title/top): HOUSE REPUBLICANS
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender
  - Video prompt: US Capitol 3D model on black, closing beat.

</details>

<details><summary>#34 01:02.667–01:03.167 · 3D render + code / editor overlays (text labels, title)</summary>

![shot_034](shots/shot_034.jpg)

- Probabilities: 3D render 71%, code / template render 13%, film / TV footage 3%（fused_agent）
- Material: rendered by the creator
- Temporal noise 1.14, 40% of pixels unchanged frame to frame: sensor noise is present, consistent with live action
- [spideyyy-agent review] US Capitol as a clean 3D model: perfect geometry, studio lighting, no photographic noise. My judgement, tool said cg_3d only 30-55% with live_action runner-up.
- Picture: US Capitol 3D model on black, closing beat.
- Camera / lighting: medium close-up; moving camera (gimbal / handheld pan); night / low-light ambient, no dedicated fill; key light frame left, three-quarter front; lighting ratio about 1.8:1 (0.9 stops); hard light (sharp shadow edge)
- Text track (text/bottom): untilWednesday
- Text track (title/top): HOUSE REPUBLICANS / CHINA·FOREIGN AFFAIRS·INTELLIGENCE
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender
  - Video prompt: US Capitol 3D model on black, closing beat.

</details>

<details><summary>#35 01:03.167–01:05.900 · 3D render + code / editor overlays (subtitles, title)</summary>

![shot_035](shots/shot_035.jpg)

- Probabilities: 3D render 74%, code / template render 14%, AI-generated video 3%（fused_agent）
- Material: rendered by the creator
- Rendered texture: 26% flat colour blocks, 95% of pixels use only 9 colours, 32% axis-aligned edges
- Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.03) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] US Capitol as a clean 3D model: perfect geometry, studio lighting, no photographic noise. My judgement, tool said cg_3d only 30-55% with live_action runner-up.
- Picture: US Capitol 3D model on black, closing beat.
- Camera / lighting: medium close-up; moving camera (gimbal / handheld pan); night / low-light ambient, no dedicated fill; key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.3:1 (0.4 stops); soft light (wide lit-to-shadow ramp)
- Text track (subtitle/bottom): RESPOND BY,WED11 untilWednesday / toagree / RESP0NDBY>WED11N0V / RESPONDBYWED11NOV
- Text track (title/top): HOUSE REPUBLICANS / CHINA ·FOREIGN AFFAIRS·INTELLIGENCE / JSEREPUBLICANS
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender
  - Video prompt: US Capitol 3D model on black, closing beat.

</details>

### Metadata clues

- Encoder: `Lavf62.12.102`

### Notes

- Deterministic forensics is reliable on motion, whole-frame pan/zoom, rendered texture and 24→30 fps conversion; telling live action from AI from 3D relies on the VLM and human review.
- Platform transcoding usually strips metadata; missing metadata proves nothing.
- The full data is in `breakdown.json`; agents read the compact view with `rea-video summary`.
