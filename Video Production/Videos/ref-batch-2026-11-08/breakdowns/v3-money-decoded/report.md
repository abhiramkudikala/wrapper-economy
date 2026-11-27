# Video breakdown: 8096e5b3ed27841949aac8cd6e8cf0c2b9b152c592059ce2b89c4843a3359346.mp4

**Verdict**: Mixed production: code / template render 100%; overlays: static sticker (composited in code / an editor); real material used: UI screenshot (44.8s); audio: voice + music 94.0BPM (stock library music) + 90 sound effects; packaging: 78 subtitle lines, stickers / GIFs ×3, 90 sound effects land on text / sticker pops

- 78.2s · 720×1280 · 30.0fps · 9:16; 4 shots, 19.55s average; transitions: jump cut×3
- Confidence (duration-weighted) 84%; decided by: deterministic forensics + agent image review; spideyyy-agent reviewed 4/4 shots by eye; merged into the verdict
- Remake: code render / screen capture 4 shots → 1 code project (see “Remake plan”)

<!--mix-->

| Base picture | Duration | Share |
|---|---|---|
| code / template render | 78.2s | 100% |

![storyboard](storyboard.jpg)

## Content and structure

- No whole-video summary (needs the VLM or an agent watching the full video); subtitle text is under “Packaging layer”

## Cast, scenes and props

For the remake, give every character one reference image (`@image`) used across all generation units and copy the look below into the first-frame prompts, so the character stays the same from shot to shot.

| Id | Name | Kind | Look | Role | Voice | Shots |
|---|---|---|---|---|---|---|
| A | MD (the teacher/host) | cartoon character | White faceless round head (two black dot eyes), black baseball cap worn backwards with a gold 'MD' logo, black-and-cream varsity jacket with 'MD MONEY DECODED' on the chest, black cargo pants with a small gold MD, black/gold/white high-top sneakers. Poses: arms crossed, pointing right, open palm, ha | Explainer/host - does almost all the gesturing and pointing; the only character  | Male-leaning TTS voice-over, ~122.5 Hz (tool measurement; to confirm by listenin | #1, #2, #3, #4 |
| B | Victor (to confirm - the word 'Victor' a | cartoon character | White faceless round head (two black dot eyes), beige/cream hoodie with 'MD MONEY DECODED' on the chest, black joggers with a small gold MD, same black/gold/white sneakers as character A. Poses: open-palm gesture, hand on head, both hands on head, arms crossed, thinking hand-on-chin. | Listener/student - reacts to the host (gestures, holds his head, thinks); absent | Same voice-over; this character does not speak on screen. | #1, #3, #4 |

**Scenes**

| Scene | Where | When | Set / light | Shots |
|---|---|---|---|---|
| S1 | Nowhere - a plain cream paper background (#F4E9DF) with no location, no set, no  | Entire video | Solid warm-cream background; characters stand full-body in the lower half, icons appear in the upper third, one caption word sits mid-frame at ~40% height. | #1, #2, #3, #4 |

**Props / products / logos**

- MD MONEY DECODED brand logo (shots #1, #2, #3, #4): Gold 'MD' + 'MONEY DECODED' text on the cap, jacket chest, hoodie chest and pant legs of both characters.
- Flat vector icons (pop in above the characters) (shots #1, #3, #4): Money-desk pictogram with $ signs; red prohibition circle over a face; DIGITAL PRODUCT chip; TT text-tool icon; money stacks + red '?'; crossed-out location pin
- Money Decoded Instagram profile screenshot (shots #4): White profile card: 14 posts, 12.7K followers, 5 following; bio 'FOLLOW TO BE A BILLIONAIRE / Wealth - Buisness - Online Income'; link thefacelesspagemethod.com

## Sound

![audio](audio.png)

- loudness -17.2 dBFS, peak -1.0 dBFS; sound runs across cuts, laid in post as one bed (background changes 7.9dB at cuts vs 9.5dB within shots)
- Sources: Video type: voice-over / talking head + music → voice: TTS voice-over; music: stock library music; SFX: added in post from an SFX library / editor (leaning, to confirm)

**Voice**

- 74% of the duration; pitch about 122.5Hz (male-leaning)
- Source: TTS voice-over (tts 64%, human_recording 27%, ai_video_native 9%)
  - Voice and background sound run across cuts: the voice-over was laid on separately in post (TTS or a human voice-over)
- Remake: capsule-cinema DoubaoTTSTool / UniversalTTSTool (or a MiniMax cloned voice); use duration-controlled TTS when it must fit the original time window

**Music**

- Tempo: 94.0 BPM (or 47.0/187.9); key F major (confidence 0.846); 93% of the duration (0.0–77.5s); section changes at 5.0s, 15.5s, 21.5s, 49.0s, 53.0s, 73.0s; ending: cut off hard
- Cuts vs beat: 33% of cuts land on a beat (chance: about 20%)
- Source: stock library music (existing_library 63%, popular_song 23%, ai_generated 13%)
  - The music is a bed under the picture: in a regular video the bed usually comes from a stock library (prior)
  - The voice is speech / narration, not singing (sustained-pitch ratio 0.25): a regular "voice-over + music bed" video
  - The music is hard-cut at the end (still at full level when the video stops): typical of a trimmed existing track
  - How to confirm: Check the music tag on the original Douyin / Xiaohongshu / TikTok post: a song title → existing track; "original sound - @creator" → uploaded by the creator (for music videos, usually an AI song)
  - How to confirm: Run it through Shazam / ACRCloud or another song-ID service: a hit means an existing song
- Remake: The original track leans stock library music: search a library by BPM / mood / key for a similar track, or generate a royalty-free track in a similar style with AI

**Sound effects** (90)

<details><summary>all 60 sound effects</summary>

| Time | Type | Description | On screen | Basis |
|---|---|---|---|---|
| 1.51s | ding | text label "building" appears | subtitle "building" appears | deterministic_anchored |
| 2.33s | pop | text label "online" appears | subtitle "online" appears | deterministic_anchored |
| 3.59s | hit | text label "without" appears | subtitle "without" appears | deterministic_anchored |
| 3.89s | pop | text label "showing" appears | subtitle "showing" appears | deterministic_anchored |
| 4.55s | pop | text label "face" appears | subtitle "face" appears | deterministic_anchored |
| 5.49s | whoosh | text label "MONEY" appears | subtitle "MD" appears | deterministic_anchored |
| 7.06s | pop | text label "more" appears | subtitle "more" appears | deterministic_anchored |
| 7.49s | pop | text label "possible" appears | subtitle "possible" appears | deterministic_anchored |
| 8.29s | whoosh | styled text "MD" appears | text label "MD" appears | deterministic_anchored |
| 8.57s | pop | text label "biggest" appears | subtitle "biggest" appears | deterministic_anchored |
| 8.80s | pop | text label "digital" appears | subtitle "digital" appears | deterministic_anchored |
| 9.57s | pop | text label "brands" appears | subtitle "brands" appears | deterministic_anchored |
| 12.37s | pop | text label "what" appears | subtitle "what" appears | deterministic_anchored |
| 14.55s | pop | text label "products" appears | subtitle "products" appears | deterministic_anchored |
| 15.26s | pop | text label "affiliate" appears | subtitle "affiliate" appears | deterministic_anchored |
| 16.62s | pop | text label "build" appears | subtitle "build" appears | deterministic_anchored |
| 17.00s | ding | text label "content" appears | subtitle "content" appears | deterministic_anchored |
| 17.50s | whoosh | text label "channels" appears | subtitle "channels" appears | deterministic_anchored |
| 17.97s | pop | text label "value" appears | subtitle "value" appears | deterministic_anchored |
| 20.39s | pop | text label "personality" appears | subtitle "personality" appears | deterministic_anchored |
| 21.40s | whoosh | text label "camera" appears | subtitle "camera" appears | deterministic_anchored |
| 21.77s | ding | text label "no" appears | subtitle "no" appears | deterministic_anchored |
| 22.45s | pop | text label "talking" appears | subtitle "talking" appears | deterministic_anchored |
| 22.72s | ding | text label "head" appears | subtitle "head" appears | deterministic_anchored |
| 23.53s | pop | text label "exactly" appears | subtitle "exactly" appears | deterministic_anchored |
| 24.47s | ding | text label "面" appears | text label "面" appears | deterministic_anchored |
| 25.94s | pop | text label "screen" appears | subtitle "screen" appears | deterministic_anchored |
| 26.96s | hit | text label "footage" appears | subtitle "footage" appears | deterministic_anchored |
| 27.17s | ding | text label "or" appears | subtitle "or" appears | deterministic_anchored |
| 27.98s | ding | text label "AI" appears | text label "AI" appears | deterministic_anchored |
| 28.40s | whoosh | text label "tools" appears | subtitle "tools" appears | deterministic_anchored |
| 29.07s | pop | text label "audience" appears | subtitle "never" appears | deterministic_anchored |
| 29.59s | pop | text label "sees" appears | subtitle "sees" appears | deterministic_anchored |
| 31.66s | pop | text label "money" appears | subtitle "money" appears | deterministic_anchored |
| 36.44s | pop | text label "template" appears | subtitle "template" appears | deterministic_anchored |
| 36.84s | ding | text label "a" appears | subtitle "a" appears | deterministic_anchored |
| 37.27s | pop | text label "membership" appears | subtitle "membership" appears | deterministic_anchored |
| 37.41s | pop | text label "Membership" appears | text label "Membership" appears | deterministic_anchored |
| 37.92s | pop | text label "product" appears | subtitle "product" appears | deterministic_anchored |
| 38.06s | pop | text label "review" appears | subtitle "review" appears | deterministic_anchored |
| 39.42s | ding | text label "traffic" appears | text label "traffic" appears | deterministic_anchored |
| 39.78s | whoosh | text label "and" appears | text label "and" appears | deterministic_anchored |
| 40.25s | ding | text label "algorithms" appears | text label "algorithms" appears | deterministic_anchored |
| 41.02s | ding | text label "rest" appears | text label "rest" appears | deterministic_anchored |
| 42.40s | pop | text label "lower" appears | text label "lower" appears | deterministic_anchored |
| 43.63s | pop | text label "higher" appears | subtitle "SCALABILITY" appears | deterministic_anchored |
| 44.02s | pop | text label "scalability" appears | text label "scalability" appears | deterministic_anchored |
| 44.91s | pop | text label "MONEY" appears | text label "risk" appears | deterministic_anchored |
| 45.95s | pop | text label "personal" appears | subtitle "PERSONALBRAND" appears | deterministic_anchored |
| 46.59s | pop | text label "brand" appears | text label "brand" appears | deterministic_anchored |
| 46.88s | hit | text label "attacks" appears | text label "attacks" appears | deterministic_anchored |
| 47.50s | pop | text label "location" appears | text label "location" appears | deterministic_anchored |
| 47.67s | pop | text label "leaks" appears | text label "leaks" appears | deterministic_anchored |
| 48.99s | pop | text label "privacy" appears | text label "privacy" appears | deterministic_anchored |
| 49.98s | pop | text label "24 7" appears | text label "24 7" appears | deterministic_anchored |
| 51.11s | pop | text label "work" appears | text label "work" appears | deterministic_anchored |
| 51.63s | pop | text label "24" appears | text label "7" appears | deterministic_anchored |
| 53.06s | ding | text label "building" appears | text label "building" appears | deterministic_anchored |
| 53.91s | ding | text label "quietly" appears | text label "quietly" appears | deterministic_anchored |
| 54.55s | pop | text label "ATTENTION!" appears | text label "ATTENTION!" appears | deterministic_anchored |

</details>

- Source: added in post from an SFX library / editor (library_editor 57%, ai_native 29%, live_sync 14%)

## Camera, lighting and editing

- Visual style: Flat 2D faceless-character explainer: cream paper background, black/white/gold branded streetwear characters, one-word-at-a-time black captions, flat vector icons popping in above the characters.
- Editing: 2.3 cuts per minute, 19.55s average shot; no live-action shots

- Note: lighting ratio, soft / hard, colour temperature and shot size are measured on the subject's pixels (the face when there is one, otherwise the in-focus region, which is an estimate); platform transcodes crush the shadows, so hardness and fill read conservative; camera angle, light source, catchlight and rim light follow the image readers. Where measurement and readers disagree, both are listed.

## Packaging layer (subtitles / styled text / stickers / sound-effect hits)

- 78 subtitle lines (middle/top, up to 2 rows): black text, line height 4.2%; entrance: hard in×54, scale pop×9, type-on×1; keywords change colour as they are spoken
- styled text ×6 (multi-colour / gradient, pop-in entrance, large size, thick outline, tilted, orange fill, brown fill): "MD", "S", "MONEY", "MD", "AJNOW", "MD"
- text label ×109: "S", "S", "MONEY", "MD", "DECODED", "MONEY" …
- Stickers / GIFs: static sticker / image ×1, Instagram profile screenshot card (Money Decoded, 12.7K followers) shown as the end CTA - the tool read its text as subtitle lines but it is one embedded screenshot, not captions. ×1, The word-by-word caption track (124 words, one word at a time, black rounded sans, centred mid-frame) - the tool's 'subtitle' list mostly caught clothing-logo OCR instead; the real captions are the y~0.34-0.44 labels. ×1
- SFX hits on: text label in ×50, subtitle in ×39, styled text in ×1
- 1 persistent layers (unchanged across cuts: lay each on once for its span, not per shot): The word-by-word caption 0.0–78.2s
- Exports: `packaging/subtitles.srt`, `packaging/overlays.ass`, `packaging/timeline.json` (SRT is the subtitle timeline; ASS carries colour, outline, position and entrance animation, swap in the original font; timeline.json is the full timeline)

<details><summary>text timeline (78 rows)</summary>

| Time | Kind | Text | Style | In / out | SFX |
|---|---|---|---|---|---|
| 0.00–3.10s | subtitle | S ⏎ S | black text, line height 4.8% (about 61px) | — | — |
| 0.00–0.10s | subtitle | Victor | black text, line height 4.4% (about 56px) | hard out | — |
| 0.00–0.80s | subtitle | MD ⏎ MONEY | black text, line height 1.8% (about 23px) | hard out | — |
| 0.10–0.70s | subtitle | how | black text, line height 4.5% (about 57px) | hard in / hard out | — |
| 0.50–0.60s | subtitle | S | black text, bold, line height 2.8% (about 36px) | hard in | — |
| 0.80–1.10s | subtitle | people | black text, line height 5.5% (about 71px) | hard out | — |
| 1.40–1.90s | subtitle | building | black text, line height 5.5% (about 71px) | hard in / hard out | ding |
| 1.90–2.30s | subtitle | real | black text, line height 4.2% (about 54px) | hard in / hard out | — |
| 2.00–2.10s | subtitle | S | black text, bold, line height 2.8% (about 36px) | hard in | — |
| 2.30–2.80s | subtitle | online | black text, grey outline, line height 4.1% (about 52px) | hard in / hard out | pop |
| 2.80–3.50s | subtitle | income | black text, line height 4.1% (about 53px) | hard in / hard out | — |
| 3.50–3.80s | subtitle | without | black text, line height 4.3% (about 55px) | hard in / hard out | hit |
| 3.80–4.20s | subtitle | showing | black text, line height 5.2% (about 66px) | hard in / hard out | pop |
| 4.50–5.40s | subtitle | face | black text, line height 4.9% (about 63px) | hard in / hard out | pop |
| 5.50–6.80s | subtitle | MD | black text, line height 2.3% (about 30px) | hard in / hard out | whoosh |
| 5.50–6.80s | subtitle | possible | black text, line height 5.2% (about 67px) | hard out | — |
| 7.00–7.30s | subtitle | more | black text, line height 3.3% (about 42px) | hard in / hard out | pop |
| 7.50–8.10s | subtitle | possible | black text, line height 5.9% (about 76px) | hard in / hard out | pop |
| 8.50–8.70s | subtitle | biggest | black text, line height 5.9% (about 75px) | hard in / hard out | pop |
| 8.70–9.10s | subtitle | digital | black text, line height 6.1% (about 78px) | hard in / hard out | pop |
| 9.50–9.90s | subtitle | brands | black text, line height 4.7% (about 60px) | hard in / hard out | pop |
| 10.00–11.50s | subtitle | completely | black text, line height 5.4% (about 69px) | pop / hard out | — |
| 11.50–12.20s | subtitle | faceless | black text, line height 4.9% (about 63px) | hard in / hard out | — |
| 12.00–13.70s | subtitle | MONEY | black text, line height 1.6% (about 20px) | type-on / hard out (bounces / changes colour midway) | — |
| 12.40–13.60s | subtitle | what | black text, line height 5.0% (about 64px) | hard in / hard out | pop |
| 13.80–15.00s | subtitle | DIGITALPRODUCT | black text, line height 2.0% (about 26px) | hard in | — |
| 13.90–14.10s | subtitle | digital | black text, line height 5.4% (about 69px) | hard in / hard out | — |
| 14.50–14.60s | subtitle | products | black text, line height 4.9% (about 63px) | hard in | pop |
| 14.60–15.20s | subtitle | run | white text, bold, line height 3.2% (about 41px) | hard out | — |
| 15.00–16.70s | subtitle | AFFILIATEPROGRAM | black text, line height 2.3% (about 29px) | hard out | — |
| 15.30–15.80s | subtitle | affiliate | black text, line height 4.4% (about 56px) | hard in / hard out | pop |
| 15.80–16.50s | subtitle | systems | black text, line height 4.5% (about 57px) | hard in / hard out | — |
| 16.50–16.70s | subtitle | build | black text, line height 4.4% (about 56px) | hard in / hard out | pop |
| 16.90–17.40s | subtitle | content | black text, grey outline, line height 3.4% (about 43px) | hard in / hard out | ding |
| 17.40–17.90s | subtitle | channels | black text, white outline, line height 3.9% (about 50px) | hard in / hard out | whoosh |
| 18.00–18.10s | subtitle | value | black text, line height 4.6% (about 59px) | hard in / hard out | pop |
| 18.50–19.90s | subtitle | information | black text, line height 4.1% (about 52px) | hard out (bounces / changes colour midway) | — |
| 19.90–20.30s | subtitle | not | black text, white outline, line height 3.9% (about 50px) | hard in / hard out | — |
| 20.40–21.20s | subtitle | personality | black text, line height 4.9% (about 63px) | hard in / hard out | pop |
| 21.40–21.70s | subtitle | camera | black text, white outline, line height 2.8% (about 36px) | hard in / hard out | whoosh |
| 21.70–22.20s | subtitle | no | black text, white outline, line height 3.2% (about 41px) | hard in / hard out | ding |
| 22.40–22.80s | subtitle | talking | black text, line height 5.5% (about 70px) | hard in / hard out | pop |
| 22.80–23.40s | subtitle | head | black text, line height 4.4% (about 56px) | hard in / hard out | ding |
| 23.50–24.30s | subtitle | exactly | black text, line height 4.8% (about 62px) | pop / hard out | pop |
| 24.50–24.70s | subtitle | voice | black text, line height 4.0% (about 51px) | hard in / hard out | — |
| 25.00–25.50s | subtitle | overs | black text, line height 3.1% (about 40px) | hard in | — |
| 25.10–25.60s | subtitle | text | black text, line height 4.1% (about 52px) | hard out | — |
| 26.00–26.90s | subtitle | screen | black text, line height 2.8% (about 36px) | pop / hard out | pop |
| 26.90–27.20s | subtitle | footage | black text, line height 5.2% (about 67px) | hard in / hard out | hit |
| 27.20–27.70s | subtitle | or | black text, line height 3.3% (about 42px) | hard in / hard out | ding |
| 27.90–28.30s | subtitle | AI | black text, line height 4.4% (about 56px) | hard in / hard out | — |
| 28.30–29.00s | subtitle | tools | black text, line height 4.4% (about 56px) | hard in / hard out | whoosh |
| 28.50–28.60s | subtitle | Q | cyan text, black outline, bold, line height 3.7% (about 47px) | hard in / hard out | — |
| 29.00–29.10s | subtitle | audience | black text, line height 4.1% (about 52px) | hard in / hard out | — |
| 29.10–29.60s | subtitle | never | black text, white outline, line height 2.9% (about 37px) | hard in / hard out | pop |
| 29.60–30.30s | subtitle | sees | black text, line height 3.1% (about 40px) | hard out | pop |
| 30.50–30.60s | subtitle | behind | black text, grey outline, line height 4.2% (about 54px) | hard in / hard out | — |
| 30.50–31.70s | subtitle | how | white text, line height 4.8% (about 62px) | hard out | — |
| 31.00–31.40s | subtitle | it | black text, white outline, line height 4.5% (about 57px) | hard in / hard out | — |
| 31.70–33.40s | subtitle | money | black text, line height 4.5% (about 57px) | hard in / hard out | pop |
| 33.50–34.40s | subtitle | systems | black text, line height 4.5% (about 57px) | hard in / hard out | — |
| 34.40–34.80s | subtitle | create | black text, line height 3.4% (about 43px) | hard in / hard out | — |
| 34.80–36.30s | subtitle | guide | black text, line height 5.8% (about 74px) | hard out | — |
| 36.30–37.40s | subtitle | 夏 | yellow text, keywords highlighted in yellow, line height 3.4% (about 44px) | hard in / hard out | — |
| 36.40–36.80s | subtitle | template | black text, line height 4.5% (about 57px) | hard in / hard out | pop |
| 36.80–37.20s | subtitle | a | black text, black outline, line height 2.3% (about 29px) | hard in / hard out | ding |
| 37.30–37.90s | subtitle | membership | black text, line height 4.8% (about 62px) | hard in / hard out | pop |
| 37.90–38.10s | subtitle | product | black text, line height 5.1% (about 65px) | hard in / hard out | pop |
| 38.10–38.60s | subtitle | review | black text, grey outline, line height 3.8% (about 49px) | hard in / hard out | pop |
| 43.50–44.70s | subtitle | SCALABILITY | black text, line height 2.7% (about 34px) | hard in / hard out | pop |
| 46.00–47.50s | subtitle | PERSONALBRAND | grey text, line height 2.0% (about 26px) | pop / hard out | pop |
| 52.50–56.60s | subtitle | MONEY | grey text, keywords highlighted in grey, line height 1.2% (about 16px) | pop | — |
| 70.50–72.10s | subtitle | 14 | black text, white outline, line height 2.0% (about 26px) | pop / hard out | — |
| 70.50–78.10s | subtitle | following | grey text, keywords highlighted in grey, line height 2.5% (about 32px) | pop / hard out | — |
| 70.50–77.60s | subtitle | thefacelesspagemethod.com ⏎ go ⏎ ref-eb1 | blue text, white outline, line height 2.4% (about 31px) | pop | — |
| 70.50–75.10s | subtitle | MD | black text, bold, line height 1.2% (about 15px) | pop | — |
| 72.50–77.60s | subtitle | gohere. | grey text, line height 1.7% (about 22px) | hard out | pop |
| 74.50–78.20s | subtitle | MD | black text, bold, line height 1.2% (about 15px) | — | — |

</details>

**Stickers / GIFs / picture-in-picture**

| Time | Kind | Position | Motion | Confidence | Crop |
|---|---|---|---|---|---|
| 31.70–33.30s | static sticker / image | x20% y9% w65% h29% | static | confirmed | ![sticker_01](packaging/sticker_01.jpg) |
| 70.50–78.20s | Instagram profile screenshot card (Money Decoded, 12.7K followers) shown as the end CTA - the tool read its text as subtitle lines but it is one embedded screenshot, not captions. | Upper half of frame, white card | static | confirmed | — |
| 0.00–78.20s | The word-by-word caption track (124 words, one word at a time, black rounded sans, centred mid-frame) - the tool's 'subtitle' list mostly caught clothing-logo OCR instead; the real captions are the y~0.34-0.44 labels. | Mid-frame, ~40% height | static | confirmed | — |

Remake: burn subtitles and styled text in with `packaging/overlays.ass` (ffmpeg -vf ass=overlays.ass), or rebuild them from timeline.json in CapCut / Remotion; stickers and GIFs need matching assets (meme / GIF libraries), crops are under packaging/.

## Remake plan

**code render / screen capture 4 shots → 1 code project**

### Code composition

One Remotion / HTML project rebuilt from the text tracks and layout (text and UI are 100% controllable; changing copy is a data change). An LLM can write this project directly.

- Part 1: shots #1, #2, #3, #4 (0.0–78.2s)

Remake assets (all in the report folder; hand them over together with the data below to whoever writes the code, or to an LLM):
- `shots/shot_XXX_first.jpg` / `_last.jpg`: first / last frame of each shot at full size, for layout, type size and margins
- `shots/shot_XXX_strip.jpg`: key frames about every 0.5 s, to follow the animation
- `shots/shot_XXX_elements.jpg` and `_el_NN.jpg` / `_st_NN.jpg` / `_ly_NN.jpg`: full-size crop of every element once settled, numbered as in the motion timeline; redraw shapes from them, cut out icons, logos and illustrations that cannot be redrawn
- `packaging/overlays.ass`, `packaging/timeline.json`: timing, position and colour of the text

How to build the pictures (by the measured picture type):
- vector shapes: SVG shapes + interpolate() / spring() keyframes, positions and timing measured from the frame
- UI / document: HTML / CSS cards and layout matched to the frame (radius, shadow, type sizes), elements enter with spring(); a real UI can be screen-recorded

| Shot | Time | Build | Picture | Camera | Colours | On-screen text |
|---|---|---|---|---|---|---|
| #1 | 0.0–6.8s | vector shapes | Static cream-paper scene, locked-off. Two white faceless cartoon characters stand side by side: left, varsity-jacket character (black backwards cap, gold MD logo, black/cream jacket, black cargo pants, black-gold sneakers) arms crossed; right, beige-hoodie character (same sneakers) gesturing with an open palm, then touching his head. Above them a flat black icon pops in: a person at a desk with a phone, money bag and floating $ signs (0-3.6s), replaced by a red circle-slash over a masked face (3.6-5.5s). One black word at a time appears centred mid-frame, synced to the voice-over. No camera movement. | static | ground #f4e9df · #19181a #d3c9c1 #2b2726 #b4aba4 | MD / S |
| #2 | 6.8–13.7s | vector shapes | Same static cream scene, now a solo shot: the varsity-jacket character alone, centre-left, pointing right with his left hand while his right hand stays in his pocket (7.3-12.2s). At ~13.6s a hard swap to the beige-hoodie character alone, both hands on his head. No icon graphic in this segment. Word captions continue mid-frame ('biggest digital brands completely faceless'). No camera movement. | static | ground #f5eae0 · #1c1b1d #ded3c7 #c7bbae #ad9f93 | MD |
| #3 | 13.7–33.4s | vector shapes | Both characters back in frame on the same static cream background. A sequence of flat vector icons pops in above them, one per idea: a 'DIGITAL PRODUCT' chip icon, a red prohibition sign over a face, a 'TT' text-tool icon, and green money stacks with a big red question mark (the 'how does it make money' beat, 31.7-33.3s). The varsity character points and gestures; the hoodie character listens arms-crossed. Word captions continue mid-frame. No camera movement. | static | ground #f4e9df · #221e1f #cbc2b6 #575d3e #9e9187 | MD / 面 / TT / AI |
| #4 | 33.4–78.2s | UI / document | Longest segment, same static cream scene, both characters. Icon beats above them: crossed-out location pin, money with a rising bar-chart on a monitor, a 5-star review card, a gear with a money bag plus a shushing hand, and a famous person on stage before a crowd. The varsity character points and gestures; the hoodie character thinks (hand on chin) and listens. Final 8 seconds: a screenshot of the Money Decoded Instagram profile (12.7K followers) is displayed as a white card while the caption words finish and the varsity character points at the viewer. No camera movement. | static | ground #f4e9df · #fbfcfd #19181a #d0cac3 #b3aead | MD / D / 24/7 / ATTENTION! |

Per-shot motion timeline (measured: positions in % of frame width / height, colours sampled once the element settles; read together with the key-frame strip)

<details><summary>Motion #1 0.0–6.8s · 3 events</summary>

![#1 0.0–6.8s](shots/shot_001_strip.jpg)

- Ground #f4e9df; other main colours #19181a #d3c9c1 #2b2726 #b4aba4
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#1 0.0–6.8s](shots/shot_001_elements.jpg)

- S1. never moves: horizontal line · x 0%–100%, y 0%–1% · #bdb1a9 · [crop](shots/shot_001_st_01.jpg)
- S2. never moves: shape / text block · x 8%–37%, y 45%–90% · #1d191a · [crop](shots/shot_001_st_02.jpg)
- S3. never moves: shape / text block · x 80%–84%, y 70%–72% · #252326 · text “MD” · [crop](shots/shot_001_st_03.jpg)
- S4. never moves: shape / text block · x 73%–76%, y 74%–78% · #282629 · [crop](shots/shot_001_st_04.jpg)
- S5. never moves: shape / text block · x 82%–87%, y 75%–80% · #1a181b · text “MD” · [crop](shots/shot_001_st_05.jpg)
- S6. never moves: horizontal line · x 0%–100%, y 99%–100% · #9f9a93 · [crop](shots/shot_001_st_06.jpg)
1. 0.80–5.47s · bottom right (x 56%–96%, y 45%–90%) · changes, ease-in-out · #907663 · text “MD / MONEY / PECODED” · [crop](shots/shot_001_el_01.jpg)
2. 3.60–3.67s · top (x 22%–76%, y 9%–31%) · changes, instant · #f63f34 · [crop](shots/shot_001_el_02.jpg)
3. 5.53–5.60s · top (x 29%–71%, y 8%–30%) · disappears, instant · #df1603 · [crop](shots/shot_001_el_03.jpg)

</details>

<details><summary>Motion #2 6.8–13.7s · 3 events</summary>

![#2 6.8–13.7s](shots/shot_002_strip.jpg)

- Ground #f5eae0; other main colours #1c1b1d #ded3c7 #c7bbae #ad9f93
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#2 6.8–13.7s](shots/shot_002_elements.jpg)

- S1. never moves: horizontal line · x 0%–100%, y 0%–1% · #bdb1a8 · [crop](shots/shot_002_st_01.jpg)
- S2. never moves: horizontal line · x 0%–100%, y 99%–100% · #9f9a94 · [crop](shots/shot_002_st_02.jpg)
1. 7.30–12.17s · middle (x 31%–64%, y 35%–40%) · disappears, moves downward, ease-in-out · #615653 · text “more / possible / biggest” · [crop](shots/shot_002_el_01.jpg)
2. 12.17–12.50s · middle (x 36%–64%, y 41%–90%) · changes, moves upward, ease-in-out · #ebdcce · text “MD / MONEY” · [crop](shots/shot_002_el_02.jpg)
3. 13.57–13.70s · middle (x 9%–91%, y 42%–90%) · changes, instant · #b6aa9f · text “MD / MONEY” · [crop](shots/shot_002_el_03.jpg)

</details>

<details><summary>Motion #3 13.7–33.4s · 7 events</summary>

![#3 13.7–33.4s](shots/shot_003_strip.jpg)

- Ground #f4e9df; other main colours #221e1f #cbc2b6 #575d3e #9e9187
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#3 13.7–33.4s](shots/shot_003_elements.jpg)

- S1. never moves: horizontal line · x 0%–100%, y 0%–1% · #bdb1a6 · [crop](shots/shot_003_st_01.jpg)
- S2. never moves: shape / text block · x 16%–22%, y 57%–61% · #201e21 · [crop](shots/shot_003_st_02.jpg)
- S3. never moves: shape / text block · x 27%–29%, y 72%–80% · #211f22 · [crop](shots/shot_003_st_03.jpg)
- S4. never moves: shape / text block · x 16%–20%, y 76%–79% · #201e21 · [crop](shots/shot_003_st_04.jpg)
- S5. never moves: shape / text block · x 84%–87%, y 79%–81% · #1b191c · [crop](shots/shot_003_st_05.jpg)
- S6. never moves: horizontal line · x 0%–100%, y 99%–100% · #9f9a94 · [crop](shots/shot_003_st_06.jpg)
- Continuous layer: 3% of the frame moves through the whole shot (x 18%–62%, y 12%–88%), e.g. drifting gradients, particle flow, breathing glow
1. 13.80–30.73s · top (x 38%–56%, y 9%–14%) · appears, ease-in-out · #e73631 · [crop](shots/shot_003_el_01.jpg)
2. 14.53–31.00s · middle left (x 16%–49%, y 39%–45%) · disappears, moves leftward, ease-in-out · #91857f · text “digital / products / run” · [crop](shots/shot_003_el_02.jpg)
3. 15.20–31.47s · top (x 36%–60%, y 5%–12%) · disappears, ease-in-out · #59595a · [crop](shots/shot_003_el_03.jpg)
4. 18.20–31.47s · top (x 29%–71%, y 5%–11%) · disappears, moves leftward, ease-in-out · #8a8081 · [crop](shots/shot_003_el_04.jpg)
5. 31.47–31.80s · bottom right (x 62%–96%, y 46%–90%) · changes, unfolds downward (draw-on / grow / wipe), instant · #c9bdb3 · text “MONEY / MD” · [crop](shots/shot_003_el_05.jpg)
6. 31.73–31.80s · top (x 20%–84%, y 10%–36%) · appears, instant · #8d9245 · text “DIGITALPRODUCT / AFFILIATEPROGRAM / TT” · [crop](shots/shot_003_el_06.jpg)
7. 31.73–31.80s · bottom left (x 11%–38%, y 82%–90%) · changes, instant · #8d8178 · [crop](shots/shot_003_el_07.jpg)

</details>

<details><summary>Motion #4 33.4–78.2s · 14 events</summary>

![#4 33.4–78.2s](shots/shot_004_strip.jpg)

- Ground #f4e9df; other main colours #fbfcfd #19181a #d0cac3 #b3aead
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#4 33.4–78.2s](shots/shot_004_elements.jpg)

- S1. never moves: horizontal line · x 0%–100%, y 0%–1% · #bdb0aa · [crop](shots/shot_004_st_01.jpg)
- S2. never moves: shape / text block · x 84%–87%, y 75%–78% · #1b191c · [crop](shots/shot_004_st_02.jpg)
- S3. never moves: shape / text block · x 18%–20%, y 76%–79% · #1e1c1f · [crop](shots/shot_004_st_03.jpg)
- S4. never moves: horizontal line · x 0%–100%, y 99%–100% · #9f9a93 · [crop](shots/shot_004_st_04.jpg)
- In sequence: 3 same-size elements, 1.37s apart, about 41.80s each (items 2, 3, 5 below)
1. 33.70–78.03s · middle left (x 16%–47%, y 40%–44%) · disappears, ease-in-out · #857973 · text “systems / create / guide” · [crop](shots/shot_004_el_01.jpg)
2. 35.30–78.10s · top (x 38%–62%, y 11%–32%) · disappears, ease-in-out · #090203 · text “Membership / SCALABILITY / PERSONALBRAND” · [crop](shots/shot_004_el_02.jpg)
3. 36.30–78.10s · top (x 33%–67%, y 9%–34%) · disappears, ease-in-out · #37302f · text “Membership / SCALABILITY / PERSONALBRAND” · [crop](shots/shot_004_el_03.jpg)
4. 37.37–78.10s · top (x 29%–71%, y 6%–24%) · disappears, ease-in-out · #bcb160 · text “24/7 / ATTENTION!” · [crop](shots/shot_004_el_04.jpg)
5. 38.03–78.10s · top (x 31%–69%, y 14%–29%) · disappears, ease-in-out · #3f3634 · text “PERSONALBRAND / 24/7 / ATTENTION!” · [crop](shots/shot_004_el_05.jpg)
6. 44.77–67.97s · middle right (x 62%–96%, y 40%–79%) · changes, ease-in-out · #94877f · text “risk / MONEY / MD” · [crop](shots/shot_004_el_06.jpg)
7. 48.63–78.10s · top (x 27%–73%, y 6%–21%) · disappears, ease-in-out · #e13a39 · text “24/7 / ATTENTION!” · [crop](shots/shot_004_el_07.jpg)
8. 52.83–78.10s · top (x 18%–82%, y 11%–29%) · changes, ease-out · #f7eade · text “PERSONALBRAND / 24/7 / ATTENTION!” · [crop](shots/shot_004_el_08.jpg)
9. 54.70–78.10s · top (x 13%–87%, y 9%–30%) · disappears, ease-in-out · #659170 · text “Membership / PERSONALBRAND / 24/7” · [crop](shots/shot_004_el_09.jpg)
10. 61.23–78.10s · top (x 9%–91%, y 16%–27%) · disappears, ease-in-out · #0e0a0d · text “ATTENTION!” · [crop](shots/shot_004_el_10.jpg)
11. 64.17–78.10s · top (x 11%–93%, y 9%–23%) · disappears, moves leftward, ease-out · #a6a0a3 · text “24/7 / ATTENTION!” · [crop](shots/shot_004_el_11.jpg)
12. 67.97–68.10s · bottom right (x 62%–91%, y 80%–90%) · changes, instant · #76624b · [crop](shots/shot_004_el_12.jpg)
13. 70.63–78.10s · top (x 9%–91%, y 5%–36%) · disappears, ease-in-out · #436a6c · text “Membership / SCALABILITY / PERSONALBRAND” · [crop](shots/shot_004_el_13.jpg)
14. 70.63–70.70s · bottom left (x 7%–40%, y 45%–91%) · changes, instant · #938680 · [crop](shots/shot_004_el_14.jpg)

</details>

### Real material in the picture (the original files are needed)

1 shots, 44.83s (57%) contain real material (screen recordings, screenshots, photos, embedded video); a model cannot stand in for them:

- Shot #4 (00:33.367): UI screenshot, part of the frame

## Shot list

| # | Time | Length | Base picture | Material | Overlays | Camera | Picture | Remake |
|---|---|---|---|---|---|---|---|---|
| 1 | 00:00.000 | 6.77s | code / template render 85% | rendered by the creator | static sticker | static | Static cream-paper scene, locked-off. Tw… | code render · Part 1 |
| 2 | 00:06.767 | 6.97s | code / template render 85% | rendered by the creator | static sticker | static | Same static cream scene, now a solo shot… | code render · Part 1 |
| 3 | 00:13.733 | 19.63s | code / template render 84% | rendered by the creator | static sticker | static | Both characters back in frame on the sam… | code render · Part 1 |
| 4 | 00:33.367 | 44.83s | code / template render 84% | mixed (includes real material): UI screenshot | static sticker | static | Longest segment, same static cream scene… | code render · Part 1 |

## Open questions

- Nothing needs a second look

## Appendix

### Shot by shot

Evidence, probabilities, text tracks and prompts per shot. Folded by default.

<details><summary>#1 00:00.000–00:06.767 · code / template render + code / editor overlays (static sticker)</summary>

![shot_001](shots/shot_001.jpg)

- Probabilities: code / template render 55%, 2D animation 22%, AI-generated video 9%（fused_agent）
- Material: rendered by the creator
- 89% of adjacent frames are exact duplicates, only local elements move (typical of template / motion-graphics animation, or a hold with local motion)
- Rendered texture: 31% flat colour blocks, 95% of pixels use only 21 colours, 21% axis-aligned edges
- 100% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- [spideyyy-agent review] Same static cream-paper background (#F4E9DF) in every frame; 89% of adjacent frames are exact duplicates, only local elements move (tool evidence, matches what I see).
- [spideyyy-agent review] Two flat 2D illustrated characters with stable linework: no deformation, flicker or texture boiling across the shot; poses change by hard swap, not by continuous motion (arms crossed -> open palm -> hand on head).
- [spideyyy-agent review] Icons pop in/out above the characters with hard cuts: money-desk pictogram with $ signs (0-3.6s), then red crossed-out face icon (3.6-5.5s).
- [spideyyy-agent review] Word-by-word black captions centred mid-frame (y~40%): 'Victor / how people building real online income without showing face / possible'.
- [spideyyy-agent review] Character stills may be AI-generated images (consistent branded character, detailed sneakers) but the motion is puppet/rig pose-swapping, not AI video: no temporal flicker. Undecidable from pixels alone.
- Picture: Static cream-paper scene, locked-off. Two white faceless cartoon characters stand side by side: left, varsity-jacket character (black backwards cap, gold MD logo, black/cream jacket, black cargo pants, black-gold sneakers) arms crossed; right, beige-hoodie character (same sneakers) gesturing with an open palm, then touching his head. Above them a flat black icon pops in: a person at a desk with a phone, money bag and floating $ signs (0-3.6s), replaced by a red circle-slash over a masked face (3.6-5.5s). One black word at a time appears centred mid-frame, synced to the voice-over. No camera movement.
- Text track (text in the picture/bottom): MD
- Text track (text in the picture/middle): Victor / how / people / building
- Text track (text in the picture/middle): MD / MONEY / PECODED / DECODED
- Text track (text in the picture/top): S
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#2 00:06.767–00:13.733 · code / template render + code / editor overlays (static sticker)</summary>

![shot_002](shots/shot_002.jpg)

- Probabilities: code / template render 55%, 2D animation 22%, 3D render 9%（fused_agent）
- Material: rendered by the creator
- 85% of adjacent frames are exact duplicates, only local elements move (typical of template / motion-graphics animation, or a hold with local motion)
- Rendered texture: 31% flat colour blocks, 95% of pixels use only 6 colours, 19% axis-aligned edges
- 100% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- [spideyyy-agent review] 85% duplicate adjacent frames; static cream background; flat colour blocks, 95% of pixels in only 6 colours (tool).
- [spideyyy-agent review] Only the varsity-jacket character on screen for most of the shot, pointing right; at 13.6s a hard swap to the hoodie character alone, both hands on his head (mind-blown pose). Pose changes are instant swaps of the same illustration, not animated movement.
- [spideyyy-agent review] No icon above the characters in this segment; captions continue word by word: 'more / possible / biggest digital brands completely faceless / what'.
- [spideyyy-agent review] Linework perfectly stable frame to frame; no AI-video flicker or deformation.
- Picture: Same static cream scene, now a solo shot: the varsity-jacket character alone, centre-left, pointing right with his left hand while his right hand stays in his pocket (7.3-12.2s). At ~13.6s a hard swap to the beige-hoodie character alone, both hands on his head. No icon graphic in this segment. Word captions continue mid-frame ('biggest digital brands completely faceless'). No camera movement.
- Text track (text in the picture/middle): more / possible / biggest / digital
- Text track (text in the picture/middle): MD
- Text track (text in the picture/middle): MD / MONEY
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#3 00:13.733–00:33.367 · code / template render + code / editor overlays (static sticker)</summary>

![shot_003](shots/shot_003.jpg)

- Probabilities: code / template render 53%, 2D animation 23%, AI-generated video 10%（fused_agent）
- Material: rendered by the creator
- Motion beats within the shot: 21.23s, 23.37s, 26.87s, 27.67s, 31.43s
- 87% of adjacent frames are exact duplicates, only local elements move (typical of template / motion-graphics animation, or a hold with local motion)
- Rendered texture: 26% flat colour blocks, 95% of pixels use only 23 colours, 18% axis-aligned edges
- 100% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- [spideyyy-agent review] 87% duplicate adjacent frames; static background; flat vector icons pop in/out with hard cuts.
- [spideyyy-agent review] Icons in sequence: 'DIGITAL PRODUCT' chip with a cube (13.8s), red crossed-out face (20.3s), 'TT' text-tool icon in a corner-bracket frame (26.8s), green money stacks + coins + big red question mark (31.7-33.3s).
- [spideyyy-agent review] Captions word by word: 'digital products run affiliate systems / build content channels / value information not personality / camera no talking head / exactly voice overs text screen footage or AI tools / audience never sees behind / how it money'.
- [spideyyy-agent review] Characters swap poses by hard cut (pointing, open palm, arms crossed, hand on head); linework stable, no flicker.
- Picture: Both characters back in frame on the same static cream background. A sequence of flat vector icons pops in above them, one per idea: a 'DIGITAL PRODUCT' chip icon, a red prohibition sign over a face, a 'TT' text-tool icon, and green money stacks with a big red question mark (the 'how does it make money' beat, 31.7-33.3s). The varsity character points and gestures; the hoodie character listens arms-crossed. Word captions continue mid-frame. No camera movement.
- Text track (text in the picture/bottom): MD
- Text track (text in the picture/middle): DIGITALPRODUCT / AFFILIATEPROGRAM
- Text track (text in the picture/middle): digital / products / run / affiliate
- Text track (text in the picture/middle): MD / MONEY / M
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#4 00:33.367–01:18.200 · code / template render + code / editor overlays (static sticker); brings in real material (UI screenshot)</summary>

![shot_004](shots/shot_004.jpg)

- Probabilities: code / template render 53%, 2D animation 22%, AI-generated video 9%（fused_agent）
- Material: mixed (includes real material): UI screenshot
- Motion beats within the shot: 44.70s, 45.87s, 52.70s, 56.90s, 58.03s, 61.17s, 64.03s, 65.33s, 66.63s, 67.97s, 69.37s, 70.60s
- 86% of adjacent frames are exact duplicates, only local elements move (typical of template / motion-graphics animation, or a hold with local motion)
- OCR reads 5 lines of small text: the frame holds a UI / document screenshot
- Rendered texture: 27% flat colour blocks, 95% of pixels use only 22 colours, 18% axis-aligned edges
- 100% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- [spideyyy-agent review] 86% duplicate adjacent frames; static cream background; icons pop in/out: red crossed-out location pin (48.6s), money + rising-chart monitor (52.8s), 5-star review card, gear + money bag + shush-hand icon (54.7s), famous person on a stage with a crowd (61.2s).
- [spideyyy-agent review] At 70.5-78.2s a real Instagram profile screenshot is shown as a white card above the characters: 'Money Decoded', 14 posts, 12.7K followers, 5 following, bio 'FOLLOW TO BE A BILLIONAIRE / Wealth - Buisness - Online Income / Explore The system', link thefacelesspagemethod.com/go/ref-eb164ae1fd... (OCR of the card; 'Buisness' is spelled that way on the card).
- [spideyyy-agent review] Captions word by word through the whole 44.8s: 'systems create guide template a membership product review site traffic and algorithms rest / no face lower risk higher scalability / personal brand attacks location leaks no privacy issues / pure systems work 24/7 / building wealth quietly everyone else fighting attention / the edge most you famous make online / smart build machines don't face / visibility optional flow not setup system personality / if serious building faceless online business linked complete system bio / if to learning'.
- [spideyyy-agent review] Characters keep swapping the same small set of poses (pointing, thinking hand-on-chin, arms crossed); no continuous animation, no flicker.
- Picture: Longest segment, same static cream scene, both characters. Icon beats above them: crossed-out location pin, money with a rising bar-chart on a monitor, a 5-star review card, a gear with a money bag plus a shushing hand, and a famous person on stage before a crowd. The varsity character points and gestures; the hoodie character thinks (hand on chin) and listens. Final 8 seconds: a screenshot of the Money Decoded Instagram profile (12.7K followers) is displayed as a white card while the caption words finish and the varsity character points at the viewer. No camera movement.
- Text track (text in the picture/bottom): MD
- Text track (text in the picture/middle): systems / create / a / guide
- Text track (text in the picture/middle): Membership / SCALABILITY / PERSONALBRAND / ExploreThesystem
- Text track (text in the picture/middle): MONEY / MD / DECODED / M
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed; real material the user must supply: UI screenshot (part of the frame)

</details>

### Notes

- Deterministic forensics is reliable on motion, whole-frame pan/zoom, rendered texture and 24→30 fps conversion; telling live action from AI from 3D relies on the VLM and human review.
- Platform transcoding usually strips metadata; missing metadata proves nothing.
- The full data is in `breakdown.json`; agents read the compact view with `rea-video summary`.

---

## Reviewer addendum — spideyyy-agent (visual review of 4/4 shots, 2026-11-08)

### Single biggest strength: CAPTIONS

The word-by-word caption system is what carries this video. Evidence: 124 caption words over 78.2 s, one word at a time, median 0.50 s apart (~1.6 words/s, zero dead air); 90 SFX hits (54 pops, 23 dings, 8 whooshes, 5 hits) land on the word/icon pops; black rounded sans, median 57 px on a 1280 px frame (**4.5% of frame height**, range 25–77 px / 1.9–6.0%), centred mid-frame at ~40% height, no outline, no pill background. Every word is synced to the voice-over — the captions ARE the edit, because nothing else moves: static background, no camera motion, no transitions. (Close second: storytelling — a tight arc in 78 s: hook → reframe → mechanism → objection-handling → payoff → CTA. But the captions are the mechanism that makes the arc land.)

### Corrections to the tool's verdict (my judgement, not the tool's)

- **The 4 "shots" are not cuts.** The whole 78.2 s is ONE continuous static composition. The boundaries at 6.77 s / 13.73 s / 33.37 s are layout toggles (hoodie character exits at 6.8 s, returns at 13.7 s; icon set changes at 33.4 s). Real edit pace is not "2.3 cuts/min, 19.55 s average shot" — it is ~1.6 caption-word changes per second plus an icon pop every ~5–10 s plus a pose swap on each idea change.
- **"Real material: UI screenshot (44.8 s)" is wrong.** The Instagram profile screenshot appears only in the last **7.7 s (70.5–78.2 s)**, as the end CTA card. The other 37 s of shot #4 are the same template composition. The tool's fusion attributed the whole shot to the screenshot because the asset was listed on shot #4.
- **What the picture actually is (my label split, per shot): code_render 0.50 / anim_2d 0.35 / ai_video 0.10 / cg_3d 0.05.** The tool's top label (code_render) stands, but the characters are flat 2D illustrations animated by pose-swapping (a small set of pre-drawn poses: arms crossed, pointing, open palm, hand-on-head, both-hands-on-head, thinking) — i.e. rigged/puppet 2D animation composited in a motion-graphics template, not video generation and not 3D. The character stills themselves may be AI-generated images (consistent branded character, detailed sneakers) — undecidable from pixels alone, so I keep ai_video at 0.10 and label the image source "graphic".
- **The tool's "19 subtitle lines" mostly caught clothing-logo OCR** ("MD", "MONEY", "DECODED" on the jackets). The real caption track is the 124 words at y ≈ 0.34–0.44 (see "missed" in review_answers.json). The reconstructed script is in the "Structure / script" section below.
- **"Victor" (on screen at 0.0 s) — to confirm.** It may be the hoodie character's name or the person being addressed; the video never explains it. Do not copy the name into our own videos without deciding what it means.
- **Voice = TTS (tool, 64% TTS vs 27% human) — to confirm by listening.** I did not listen to the isolated voice; the tool's pitch (122.5 Hz, male-leaning) and segment analysis are the evidence.

### Structure / script (reconstructed from the caption track, 124 words)

- **0.0–6.8 s — Hook.** "Victor — how [are] people building real online income without showing [their] face? [Is it] possible?" Icons: money-desk pictogram → crossed-out face. Both characters.
- **6.8–13.7 s — Reframe.** "More [than that — is it] possible? The biggest digital brands [are] completely faceless. What [do they sell]?" Solo varsity character pointing, then solo hoodie character, hands on head. No icon.
- **13.7–33.4 s — Mechanism (4 systems).** "Digital products. Run affiliate systems. Build content channels. Value [over] information, not personality. Camera? No talking head. Exactly: voice-overs, text, screen footage or AI tools. Audience never sees [who's] behind [it]. How [does] it [make] money?" Icons: DIGITAL PRODUCT chip → crossed-out face → TT text-tool icon → money stacks + red "?".
- **33.4–53 s — Offer + objection-handling.** "Systems create [a] guide, template, a membership, product review, site traffic and algorithms. [The] rest? No face. Lower risk, higher scalability. [No] personal-brand attacks, location leaks, no privacy issues. Pure systems work 24/7." Icons: crossed-out location pin → money + rising-chart monitor → 5-star review card → gear + money bag + shush hand.
- **53–70.5 s — Payoff.** "Building wealth quietly [while] everyone else [is] fighting [for] attention. The edge most [people miss]: you [don't have to be] famous [to] make [money] online. Smart [people] build machines, don't [show their] face. Visibility [is] optional. [Cash] flow, not [a] setup [or] system [or] personality." Icon: famous person on stage before a crowd.
- **70.5–78.2 s — CTA.** "If [you're] serious [about] building [a] faceless online business — [link in bio for the] complete system. Bio. If [you want] to [keep] learning…" Instagram profile card (Money Decoded, 12.7 K followers, link thefacelesspagemethod.com/go/ref-eb164ae1fd…) + varsity character pointing at the viewer.
- Note: bracketed words are my reconstruction of the spoken sentence — the captions show one word at a time and drop small function words ("are", "their", "is", "it", "the", "a", "to"); the voice-over is the authority, captions are the evidence. The caption OCR also contains noise ("αll" for "all", "PECODED" for "DECODED").

### Build rules for our own videos (copy these numbers)

- **Format:** 9:16, 720×1280, 30 fps, 78 s. One static scene, zero camera movement, zero transitions — hard cuts only.
- **Background:** solid warm cream **#F4E9DF**; palette black + white + gold brand accents + red prohibition circles; small green (money) and red ("?") icon pops only.
- **Characters:** two full-body flat 2D faceless characters (white round heads, dot eyes), branded streetwear, standing lower half of frame; a library of ~6 pre-drawn poses each, swapped with hard cuts on idea changes — no continuous animation, no walk cycles.
- **Icons:** one flat vector icon per idea, upper third of frame (y ≈ 5–35%), pop in with a hard cut, hold 3–7 s, pop out. ~10 icons per 78 s. Red circle-slash = the recurring "no X" visual.
- **Captions:** one word at a time, black rounded sans, **median 4.5% of frame height** (57 px @ 1280), centred at ~40% frame height, no outline, no background. One word every ~0.5 s, synced to the voice. No full sentences on screen, ever.
- **SFX:** 90 hits / 78 s (≈ 1.15/s): pop on ~every word (54), ding on emphasis words (23), whoosh on icon/section changes (8), hit on punch words (5).
- **Music:** 94 BPM, F major, stock-library bed under the whole video (93% of duration), section changes at 5.0 / 15.5 / 21.5 / 49.0 / 53.0 / 73.0 s, hard cut-off at the end (not faded).
- **Voice:** male-leaning voice-over, ~122.5 Hz, 74% of duration (tool: TTS-leaning, to confirm); loudness −17.2 dBFS, peak −1.0 dBFS.
- **CTA:** last ~8 s = a real screenshot card (profile/account) + the host character pointing at the viewer.

### How this run went (provenance)

- Full `decompose` was OOM-killed twice (exit 137, both times during the UVR voice/music stem separation, while 3 sibling batch jobs ran concurrently on a 7.7 GB machine). Completed on the third run with `--no-stems --workers 1` (~26 min). Consequence: `stems/` holds only `original.wav` — no `vocals.wav` / `music.wav`. Audio analysis (BPM, key, voice ratio, SFX) still ran on the original audio and is unaffected.
- Confidence 0.667 → **0.845** after visual review of 4/4 shots. No VLM was used (tools-only mode, per instructions).
