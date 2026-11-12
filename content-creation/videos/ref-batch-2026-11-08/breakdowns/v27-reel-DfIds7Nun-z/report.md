# Video breakdown: reel-DfIds7Nun-z.mp4

**Verdict**: code / template render 100%; audio: voice + 78 sound effects; packaging: 41 subtitle lines, 61 sound effects land on text / sticker pops

- 80.15s · 1080×1920 · 60.0fps · 9:16; 2 shots, 40.08s average; transitions: dissolve×1
- Confidence (duration-weighted) 84%; decided by: deterministic forensics + agent image review; spideyyy-agent reviewed 2/2 shots by eye; merged into the verdict
- Remake: code render / screen capture 2 shots → 1 code project (see “Remake plan”)
- ⚠️ 1 open questions, see “Open questions” first: voice source to confirm: leaning to confirm (43%)

<!--mix-->

| Base picture | Duration | Share |
|---|---|---|
| code / template render | 80.15s | 100% |

![storyboard](storyboard.jpg)

## Content and structure

- No whole-video summary (needs the VLM or an agent watching the full video); subtitle text is under “Packaging layer”

## Cast, scenes and props

For the remake, give every character one reference image (`@image`) used across all generation units and copy the look below into the first-frame prompts, so the character stays the same from shot to shot.

| Id | Name | Kind | Look | Role | Voice | Shots |
|---|---|---|---|---|---|---|
| A | Narrator (voice only) | other | never seen | Runs three card experiments (linear scan, bubble sort, binary search) to show ho | male, ~118 Hz, calm explanatory, direct address | — |

**Scenes**

| Scene | Where | When | Set / light | Shots |
|---|---|---|---|---|
| S1 | Dark stage with a single ring of playing cards | entire video (0-80s) | near-black #0c0f0e, lime/white/grey bold type, card ring centre-frame, pill scoreboard under the captions | — |

**Props / products / logos**

- 52-card deck in a ring: Face-up, fanned in a circle, slowly rotating; doubles to 104 red backs (spiral-in); becomes a 1,000,000-card hair-ring in the finale
- Target card (2 of diamonds): Shown face-down in a dashed outline at ring centre, then face-up with a lime border when found; the binary-search midpoint probe is the King of diamonds
- Pill scoreboard: O(n) / O(n^2) / O(log n): Active pill gets a lime outline; each pill accumulates its scaling result: x2, x4, +1
- Centre counter: Big white number + small grey unit (look / looks / comparison / comparisons / cards); lime rays fan from centre to each checked card; O(n^2) test fills the ring
- Coffee-cup illustration: Small white mug with steam, bottom-right ~71s — visual joke that the O(n^2) sort takes so long you can go make coffee
- Under the Silicon end card: Chip icon (white outline, lime lower half, three dots) + 'UNDER THE SILICON' + LIKE (dark pill) and + FOLLOW (solid lime pill)

## Sound

![audio](audio.png)

- loudness -17.5 dBFS, peak -2.1 dBFS
- Sources: Video type: voice-over / talking head + music → voice: TTS voice-over (leaning, to confirm); SFX: added in post from an SFX library / editor (leaning, to confirm)

**Voice**

- 61% of the duration; pitch about 118.2Hz (male-leaning)
- Source: to confirm (tts 43%, human_recording 43%, ai_video_native 14%)
- Remake: capsule-cinema DoubaoTTSTool / UniversalTTSTool (or a MiniMax cloned voice); use duration-controlled TTS when it must fit the original time window

**Music**

- No sustained music bed detected

**Sound effects** (78)

<details><summary>all 60 sound effects</summary>

| Time | Type | Description | On screen | Basis |
|---|---|---|---|---|
| 0.35s | ding | — | — | signal candidate (low confidence) |
| 1.06s | hit | text label "o(logn)" appears | text label "o(logn)" appears | deterministic_anchored |
| 3.58s | whoosh | — | — | signal candidate (low confidence) |
| 5.58s | pop | — | text label "everyone" appears | signal candidate (low confidence) |
| 6.46s | whoosh | — | text label "it" appears | signal candidate (low confidence) |
| 7.48s | pop | text label "Here's the trick" appears | text label "Here's the trick" appears | deterministic_anchored |
| 8.16s | pop | text label "double the cards" appears | text label "double the cards" appears | deterministic_anchored |
| 8.30s | whoosh | — | text label "double the cards" appears | signal candidate (low confidence) |
| 9.03s | pop | text label "and" appears | text label "and" appears | deterministic_anchored |
| 9.31s | ding | text label "the" appears | text label "the" appears | deterministic_anchored |
| 9.50s | whoosh | text label "count" appears | text label "count" appears | deterministic_anchored |
| 11.09s | ding | text label "Test one" appears | text label "Test one" appears | deterministic_anchored |
| 13.04s | pop | text label "one card at" appears | text label "one card at" appears | deterministic_anchored |
| 13.20s | ding | — | — | signal candidate (low confidence) |
| 13.98s | whoosh | — | text label "a time" appears | signal candidate (low confidence) |
| 16.42s | pop | text label "32" appears | subtitle "it's the very" appears | deterministic_anchored |
| 17.47s | ding | text label "46" appears | text label "46" appears | deterministic_anchored |
| 17.94s | click | — | subtitle "o(n)" appears | signal candidate (low confidence) |
| 18.01s | typing | — | subtitle "o(n)" appears | signal candidate (low confidence) |
| 18.40s | ding | — | — | signal candidate (low confidence) |
| 18.56s | whoosh | — | — | signal candidate (low confidence) |
| 19.11s | pop | — | — | signal candidate (low confidence) |
| 19.76s | whoosh | — | cut | signal candidate (low confidence) |
| 19.83s | pop | — | text label "Double the deck" appears | signal candidate (low confidence) |
| 19.97s | ding | text label "Double the deck" appears | text label "Double the deck" appears | deterministic_anchored |
| 21.94s | pop | text label "104" appears | text label "104" appears | deterministic_anchored |
| 23.79s | ding | — | — | signal candidate (low confidence) |
| 24.44s | whoosh | — | text label "X2" appears | signal candidate (low confidence) |
| 24.84s | ding | text label "×2" appears | text label "×2" appears | deterministic_anchored |
| 25.59s | ding | text label "X2" appears | text label "X2" appears | deterministic_anchored |
| 25.90s | pop | — | text label "O(n)" appears | signal candidate (low confidence) |
| 26.16s | ding | — | text label "O(n)" appears | signal candidate (low confidence) |
| 28.20s | pop | — | — | signal candidate (low confidence) |
| 28.30s | pop | — | — | signal candidate (low confidence) |
| 29.56s | ding | — | subtitle "2" appears | signal candidate (low confidence) |
| 34.41s | pop | text label "about one" appears | text label "about one" appears | deterministic_anchored |
| 35.50s | ding | text label "of" appears | text label "of" appears | deterministic_anchored |
| 35.82s | ding | text label "cards" appears | text label "cards" appears | deterministic_anchored |
| 36.14s | pop | — | — | signal candidate (low confidence) |
| 38.05s | whoosh | text label "times" appears | text label "times" appears | deterministic_anchored |
| 38.51s | ding | text label "pairs" appears | text label "pairs" appears | deterministic_anchored |
| 39.04s | pop | text label "5,300" appears | text label "5,300" appears | deterministic_anchored |
| 39.60s | whoosh | — | — | signal candidate (low confidence) |
| 40.31s | click | — | text label "That's" appears | signal candidate (low confidence) |
| 40.73s | pop | — | — | signal candidate (low confidence) |
| 40.96s | pop | — | subtitle "O(n²)" appears | signal candidate (low confidence) |
| 42.81s | whoosh | text label "Test three" appears | text label "Test three" appears | deterministic_anchored |
| 43.95s | pop | text label "the deck sorted" appears | text label "the deck sorted" appears | deterministic_anchored |
| 45.58s | whoosh | — | — | signal candidate (low confidence) |
| 47.51s | ding | text label "(u bo1)0" appears | text label "(u bo1)0" appears | deterministic_anchored |
| 48.51s | whoosh | text label "too far" appears | text label "too far" appears | deterministic_anchored |
| 51.14s | pop | — | subtitle "2" appears | signal candidate (low confidence) |
| 51.69s | whoosh | — | text label "left" appears | signal candidate (low confidence) |
| 52.40s | ding | text label "again" appears | text label "again" appears | deterministic_anchored |
| 56.70s | pop | — | — | signal candidate (low confidence) |
| 57.04s | click | — | text label "seven" appears | signal candidate (low confidence) |
| 57.24s | whoosh | — | — | signal candidate (low confidence) |
| 60.45s | pop | text label "+1" appears | subtitle "O(log n)" appears | deterministic_anchored |
| 62.12s | ding | text label "Now" appears | text label "Now" appears | deterministic_anchored |
| 62.57s | ding | text label "125,662" appears | text label "125,662" appears | deterministic_anchored |

</details>

- Source: added in post from an SFX library / editor (library_editor 57%, ai_native 29%, live_sync 14%)
- Remake: Place by timestamp: capsule-cinema SoundEffectsTool / an SFX library, or synthesise procedurally like the plush recipe (pitched to the music key)

## Camera, lighting and editing

- Visual style: Faceless motion-graphics explainer; no presenter on screen. Single male voice-over (pitch ~118 Hz per tool forensics; TTS vs human recording undecided 43/43 — to confirm).
- Editing: 0.7 cuts per minute, 40.08s average shot; no live-action shots

- Note: lighting ratio, soft / hard, colour temperature and shot size are measured on the subject's pixels (the face when there is one, otherwise the in-focus region, which is an estimate); platform transcodes crush the shadows, so hardness and fill read conservative; camera angle, light source, catchlight and rim light follow the image readers. Where measurement and readers disagree, both are listed.

## Packaging layer (subtitles / styled text / stickers / sound-effect hits)

- 41 subtitle lines (middle/top, up to 2 rows): white text, line height 3.4%; entrance: hard in×22, scale pop×5, fade in×3, slide in×1; keywords change colour as they are spoken
- styled text ×1 (large size, multi-colour / gradient): "XD"
- text label ×108 (3 of them follow an object): "O(n) O(n²) O(l", "o(logn)", "Programmers", "these", "everyone", "it" …
- counter ×2: "18", "20"
- SFX hits on: text label in ×51, subtitle in ×8, counter_in ×1, styled text in ×1
- Exports: `packaging/subtitles.srt`, `packaging/overlays.ass`, `packaging/timeline.json` (SRT is the subtitle timeline; ASS carries colour, outline, position and entrance animation, swap in the original font; timeline.json is the full timeline)

<details><summary>text timeline (41 rows)</summary>

| Time | Kind | Text | Style | In / out | SFX |
|---|---|---|---|---|---|
| 0.00–3.60s | subtitle | O(n) ⏎ O(n²) | white text, black outline, keywords highlighted in green, line height 6.3% (about 122px) | — | — |
| 6.00–6.60s | subtitle | gets | green text, line height 3.8% (about 72px) | pop / hard out | — |
| 10.00–10.60s | subtitle | o(n) | white text, line height 3.0% (about 59px) | hard in | — |
| 10.00–10.10s | subtitle | O(n²) | grey text, keywords highlighted in white, line height 3.0% (about 59px) | hard in / hard out | — |
| 10.50–10.60s | subtitle | (zu)o | white text, line height 3.3% (about 63px) | — | — |
| 11.00–17.60s | subtitle | (u)o | white text, line height 3.4% (about 65px) | hard in / hard out | — |
| 11.00–12.60s | subtitle | O(n²) | white text, line height 3.0% (about 59px) | hard in / hard out | — |
| 13.00–13.10s | subtitle | (Zu)o | white text, line height 3.0% (about 59px) | — | — |
| 13.50–13.60s | subtitle | O(n²) | white text, line height 3.0% (about 59px) | — | — |
| 14.00–20.10s | subtitle | (zu)o | white text, line height 3.0% (about 59px) | hard in / hard out | — |
| 15.40–16.50s | subtitle | Unlucky | green text, line height 4.2% (about 81px) | hard in / hard out | — |
| 16.50–16.60s | subtitle | it's the very | white text, black outline, line height 4.4% (about 84px) | hard in / hard out | pop |
| 18.00–19.60s | subtitle | o(n) | white text, line height 3.3% (about 63px) | hard in | click, typing |
| 20.00–25.60s | subtitle | (u)o | white text, line height 3.4% (about 65px) | hard in / hard out | — |
| 20.50–20.60s | subtitle | O(n²) | white text, line height 3.0% (about 59px) | hard in / hard out | — |
| 21.00–25.60s | subtitle | (zu)o | white text, line height 3.0% (about 59px) | hard out | — |
| 26.00–62.60s | subtitle | O(n) x2 | green text, keywords highlighted in white, line height 2.9% (about 55px) | hard out | — |
| 26.00–26.60s | subtitle | O(n²) | white text, line height 3.0% (about 59px) | hard in | — |
| 27.00–41.60s | subtitle | (zu)o | white text, line height 3.3% (about 63px) | hard in / hard out | — |
| 29.50–30.40s | subtitle | 2 | white text, line height 4.9% (about 94px) | fade in / hard out | ding |
| 30.40–31.00s | subtitle | swap | grey text, line height 2.9% (about 55px) | hard in / hard out | — |
| 30.40–30.80s | subtitle | 3 | white text, black outline, line height 4.5% (about 87px) | hard in / hard out | — |
| 30.80–31.10s | subtitle | 5 | white text, black outline, line height 4.5% (about 87px) | hard out | — |
| 31.50–31.80s | subtitle | 6 | white text, black outline, line height 5.1% (about 98px) | hard in / hard out | — |
| 32.00–32.10s | subtitle | 275 | white text, line height 4.9% (about 94px) | hard in / hard out | — |
| 32.50–32.60s | subtitle | 1,064 | white text, black outline, line height 5.9% (about 114px) | hard in / hard out | — |
| 33.00–34.40s | subtitle |  comparisons | white text, line height 3.0% (about 59px) | pop / hard out | — |
| 33.00–36.10s | subtitle | 1,298 | white text, black outline, line height 5.7% (about 109px) | fade in (bounces / changes colour midway) | — |
| 36.50–36.60s | subtitle | 0 | black text, white box, line height 4.5% (about 85px) | hard in / hard out | — |
| 37.00–37.10s | subtitle | O | white text, bold, line height 3.8% (about 74px) | hard in / hard out | — |
| 41.00–42.10s | subtitle | O(n²) | green text, line height 3.8% (about 74px) | pop / hard out | pop |
| 41.80–62.50s | subtitle | 0(n²) x4 | green text, keywords highlighted in white, line height 3.0% (about 59px) | hard out | — |
| 51.00–52.10s | subtitle | 2 | black text, keywords highlighted in white, line height 4.1% (about 78px) | pop | pop |
| 52.40–53.20s | subtitle | 3 | black text, line height 3.3% (about 63px) | hard in | — |
| 53.20–53.60s | subtitle | 5 | white text, line height 4.3% (about 83px) | pop / hard out | — |
| 53.60–54.60s | subtitle | 6 | white text, line height 3.7% (about 70px) | fade out | — |
| 55.50–55.60s | subtitle | 6 | black text, white outline, line height 3.3% (about 63px) | hard in / hard out | — |
| 57.00–60.60s | subtitle | 7 | white text, line height 3.5% (about 68px) | fade in (bounces / changes colour midway) | — |
| 60.50–61.60s | subtitle | O(log n) | green text, line height 4.0% (about 76px) | hard out | pop |
| 67.50–72.70s | subtitle | 1,000,000 | green text, line height 3.5% (about 68px) | slide in / hard out | — |
| 77.90–80.20s | subtitle | LIKE | white text, line height 2.8% (about 54px) | hard in | pop |

</details>

Remake: burn subtitles and styled text in with `packaging/overlays.ass` (ffmpeg -vf ass=overlays.ass), or rebuild them from timeline.json in CapCut / Remotion; stickers and GIFs need matching assets (meme / GIF libraries), crops are under packaging/.

## Remake plan

**code render / screen capture 2 shots → 1 code project**

### Code composition

One Remotion / HTML project rebuilt from the text tracks and layout (text and UI are 100% controllable; changing copy is a data change). An LLM can write this project directly.

- Part 1: shots #1, #2 (0.0–80.2s)

Remake assets (all in the report folder; hand them over together with the data below to whoever writes the code, or to an LLM):
- `shots/shot_XXX_first.jpg` / `_last.jpg`: first / last frame of each shot at full size, for layout, type size and margins
- `shots/shot_XXX_strip.jpg`: key frames about every 0.5 s, to follow the animation
- `shots/shot_XXX_elements.jpg` and `_el_NN.jpg` / `_st_NN.jpg` / `_ly_NN.jpg`: full-size crop of every element once settled, numbered as in the motion timeline; redraw shapes from them, cut out icons, logos and illustrations that cannot be redrawn
- `packaging/overlays.ass`, `packaging/timeline.json`: timing, position and colour of the text

How to build the pictures (by the measured picture type):
- vector shapes: SVG shapes + interpolate() / spring() keyframes, positions and timing measured from the frame
- data chart: SVG / D3 scales for axes and marks, numbers counted up with interpolate(), bars / lines grown with spring()

| Shot | Time | Build | Picture | Camera | Colours | On-screen text |
|---|---|---|---|---|---|---|
| #1 | 0.0–61.9s | vector shapes | 0.0-61.9s: one continuous motion-graphics scene on a near-black stage. A ring of 52 playing cards (face-up, fanned in a circle, slowly rotating) is the single central visual. Opens with a centre stack O(n)/O(n^2)/O(log n) with the active item in lime; karaoke captions run across the top (past words grey, current word lime, upcoming white). Three experiments run on the same ring: Test 1 O(n) linear scan for the 2 of diamonds (52 looks worst case, 104 with a doubled deck, pill becomes 'O(n) x2'); Test 2 O(n^2) bubble sort comparing neighbours (1,298 comparisons, ~5,300 doubled, pill 'O(n^2) x4', ring interior fills with a dense lime all-pairs web and the deck ends sorted); Test 3 O(log n) binary search on the now-sorted deck (6 looks, 7 doubled, pill 'O(log n) +1', wrong halves dim and split apart). A big centre counter (looks/comparisons) and thin lime rays track the work done. | static | ground #0c0f0e · #161614 #4a4746 #33312d #434d26 | Programmers / these / everyone / gets / it / Here's |
| #2 | 61.9–80.2s | data chart | 61.9-80.15s: finale and outro, same code-rendered scene. The ring scales to a million cards (dense hair-ring, '1,000,000 cards'), then splits into three stacked mini-rings that fill in one by one: O(log n) 20 looks (a few lime rays), O(n) 1,000,000 (disc glows lime), O(n^2) 500,000,000,000 (dense lime web, counter visibly counts up through 219,109,463,722). A small coffee-cup illustration appears bottom-right as a visual joke ('Go make...'). Recap: opening ring + centre stack now reading O(n) x2 / O(n^2) x4 / O(log n) +1 while the voice lands the thesis ('So O isn't how fast your [algorithm is]. It's [about how the work grows] when the list gets big'), camera pushes into the ring, then a static end card: Under the Silicon chip logo, LIKE (dark pill) and + FOLLOW (solid lime pill). | static | ground #0c0f0e · #171715 #c1ee3a #31312d #555a49 | Now / Now make it / O(n) x2 / O(logn) +1 / million cards / a |

Per-shot motion timeline (measured: positions in % of frame width / height, colours sampled once the element settles; read together with the key-frame strip)

<details><summary>Motion #1 0.0–61.9s · 10 events</summary>

![#1 0.0–61.9s](shots/shot_001_strip.jpg)

- Ground #0c0f0e; other main colours #161614 #4a4746 #33312d #434d26
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#1 0.0–61.9s](shots/shot_001_elements.jpg)

- [crop L1](shots/shot_001_ly_01.jpg) [crop L2](shots/shot_001_ly_02.jpg) · Continuous layer: 14% of the frame moves through the whole shot (x 11%–89%, y 15%–75%), e.g. drifting gradients, particle flow, breathing glow
1. 14.40–61.73s · middle right (x 60%–91%, y 34%–76%) · changes, unfolds downward (draw-on / grow / wipe), ease-in-out · #978f8e · [crop](shots/shot_001_el_01.jpg)
2. 16.00–60.93s · middle (x 29%–67%, y 64%–69%) · disappears, unfolds leftward (draw-on / grow / wipe), ease-out · #cac1c2 · [crop](shots/shot_001_el_02.jpg)
3. 17.20–50.27s · middle left (x 22%–33%, y 41%–54%) · disappears, unfolds upward (draw-on / grow / wipe), ease-in-out · #e1d8d9 · [crop](shots/shot_001_el_03.jpg)
4. 41.33–41.73s · middle (x 29%–60%, y 42%–62%) · disappears, unfolds upward (draw-on / grow / wipe), ease-in-out · #373d2e · text “O(n) / o(logn) / O(n²)” · [crop](shots/shot_001_el_04.jpg)
5. 60.67–60.80s · top (x 42%–71%, y 14%–19%) · appears, instant · #637333 · text “Programmers / these / gets” · [crop](shots/shot_001_el_05.jpg)
6. 60.80–61.27s · middle (x 36%–71%, y 44%–63%) · disappears, moves upward, linear · #14150e · text “O(n) / o(logn) / O(n²)” · [crop](shots/shot_001_el_06.jpg)
7. 61.13–61.80s · top (x 13%–89%, y 22%–28%) · changes, unfolds leftward (draw-on / grow / wipe), ease-in-out · #272723 · text “o(n) / O(n²) / O(log n)” · [crop](shots/shot_001_el_07.jpg)
8. 61.53–61.87s · bottom (x 24%–55%, y 69%–76%) · appears, slides leftward, linear · #bcb7b9 · [crop](shots/shot_001_el_08.jpg)
9. 61.67–61.87s · middle (x 58%–76%, y 39%–49%) · appears, slides leftward, ease-in · #c2bec0 · [crop](shots/shot_001_el_09.jpg)
10. 61.87–61.93s · top (x 0%–100%, y 0%–10%) · changes, instant · #665656 · [crop](shots/shot_001_el_10.jpg)

</details>

<details><summary>Motion #2 61.9–80.2s (dissolve in) · 13 events</summary>

![#2 61.9–80.2s (dissolve in)](shots/shot_002_strip.jpg)

- Ground #0c0f0e; other main colours #171715 #c1ee3a #31312d #555a49
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#2 61.9–80.2s (dissolve in)](shots/shot_002_elements.jpg)

- [crop L1](shots/shot_002_ly_01.jpg) [crop L2](shots/shot_002_ly_02.jpg) · Continuous layer: 4% of the frame moves through the whole shot (x 18%–67%, y 15%–75%), e.g. drifting gradients, particle flow, breathing glow
1. 64.43–77.43s · middle (x 29%–69%, y 48%–51%) · changes, moves leftward, ease-in · #1d1c1b · text “980,426 / o(n) / O(n)” · [crop](shots/shot_002_el_01.jpg)
2. 64.50–77.23s · middle left (x 16%–38%, y 30%–80%) · disappears, unfolds downward (draw-on / grow / wipe), ease-in-out · #402e2d · [crop](shots/shot_002_el_02.jpg)
3. 70.17–77.23s · bottom left (x 13%–40%, y 70%–81%) · disappears, unfolds leftward (draw-on / grow / wipe), ease-in-out · #bcd056 · [crop](shots/shot_002_el_03.jpg)
4. 71.03–77.37s · bottom (x 13%–100%, y 72%–84%) · disappears, moves rightward, ease-in-out · #889e37 · text “9,598,535,495 / 105,656,502,168 / 393,801,031,152” · [crop](shots/shot_002_el_04.jpg)
5. 72.43–77.03s · middle (x 13%–89%, y 35%–76%) · changes, moves upward, linear · #191817 · text “53 / cards / 125,662” · [crop](shots/shot_002_el_05.jpg)
6. 72.70–77.37s · bottom (x 31%–93%, y 72%–84%) · disappears, moves rightward, ease-in-out · #908f49 · text “9,598,535,495 / 105,656,502,168 / 393,801,031,152” · [crop](shots/shot_002_el_06.jpg)
7. 74.30–77.97s · middle (x 11%–89%, y 32%–76%) · disappears, moves leftward, linear · #cec6c3 · text “53 / cards / 125,662” · [crop](shots/shot_002_el_07.jpg)
8. 76.77–77.57s · middle (x 0%–100%, y 0%–100%) · disappears, moves leftward, ease-in-out · #ded6d6 · text “Now / O(n) x2 / 0(n²) x4” · [crop](shots/shot_002_el_08.jpg)
9. 76.97–77.43s · top (x 13%–89%, y 14%–28%) · changes, moves leftward, ease-in-out · #5e653c · text “Now / O(n) x2 / 0(n²) x4” · [crop](shots/shot_002_el_09.jpg)
10. 77.43–77.63s · top left (x 0%–24%, y 0%–6%) · disappears, linear · #e6e3e4 · [crop](shots/shot_002_el_10.jpg)
11. 77.43–77.63s · top right (x 82%–100%, y 0%–6%) · disappears, linear · #e6e4e6 · [crop](shots/shot_002_el_11.jpg)
12. 77.70–78.03s · top (x 38%–62%, y 14%–31%) · appears, slides leftward, linear · #c4e336 · text “Now / 0(n²) x4 / Now make it” · [crop](shots/shot_002_el_12.jpg)
13. 78.23–80.10s · middle right (x 53%–87%, y 52%–60%) · appears, linear · #c4f232 · text “o(n) / 26,131 / 744,919” · [crop](shots/shot_002_el_13.jpg)

</details>

## Shot list

| # | Time | Length | Base picture | Material | Overlays | Camera | Picture | Remake |
|---|---|---|---|---|---|---|---|---|
| 1 | 00:00.000 | 61.90s | code / template render 84% | rendered by the creator | — | static | 0.0-61.9s: one continuous motion-graphic… | code render · Part 1 |
| 2 | 01:01.900 | 18.25s | code / template render 84% | rendered by the creator | — | static | 61.9-80.15s: finale and outro, same code… | code render · Part 1 |

## Open questions

- voice source to confirm: leaning to confirm (43%)

## Appendix

### Shot by shot

Evidence, probabilities, text tracks and prompts per shot. Folded by default.

<details><summary>#1 00:00.000–01:01.900 · code / template render</summary>

![shot_001](shots/shot_001.jpg)

- Probabilities: code / template render 44%, 3D render 37%, AI-generated video 8%（fused_agent）
- Material: rendered by the creator
- Motion beats within the shot: 15.35s, 19.85s, 25.58s, 29.25s, 36.62s, 41.37s, 47.10s, 55.08s
- Rendered texture: 37% flat colour blocks, 95% of pixels use only 21 colours, 15% axis-aligned edges
- [spideyyy-agent review] Background is pixel-frozen near-black (#0c0f0e): 37% flat colour blocks, 95% of pixels use only 21 colours, 15% axis-aligned edges; noise_sigma 0.05 (far below live-action >1)
- [spideyyy-agent review] Whole scene is vector UI: bold rounded-sans text stack, pill tags, counters, lime rays — a template/motion-graphics composition, not a filmed set (no hands, table, camera shake; static virtual camera)
- [spideyyy-agent review] Playing cards are geometrically perfect and stable for 61.9s with zero deformation, flicker or texture drift; the floating ring arrangement is physically impossible as a live shoot — 3D-rendered card assets composited inside the code-rendered scene
- [spideyyy-agent review] Encoder Lavf62.12.102 (ffmpeg export), 60fps, no camera metadata
- [spideyyy-agent review] Tool's AI-video share (16%) is too high in my judgement: no morphing, no flicker, no anatomy/text errors anywhere in 80s — AI video of this length with zero artefacts is unlikely; I put ai_video at 0.06
- Picture: 0.0-61.9s: one continuous motion-graphics scene on a near-black stage. A ring of 52 playing cards (face-up, fanned in a circle, slowly rotating) is the single central visual. Opens with a centre stack O(n)/O(n^2)/O(log n) with the active item in lime; karaoke captions run across the top (past words grey, current word lime, upcoming white). Three experiments run on the same ring: Test 1 O(n) linear scan for the 2 of diamonds (52 looks worst case, 104 with a doubled deck, pill becomes 'O(n) x2'); Test 2 O(n^2) bubble sort comparing neighbours (1,298 comparisons, ~5,300 doubled, pill 'O(n^2) x4', ring interior fills with a dense lime all-pairs web and the deck ends sorted); Test 3 O(log n) binary search on the now-sorted deck (6 looks, 7 doubled, pill 'O(log n) +1', wrong halves dim and split apart). A big centre counter (looks/comparisons) and thin lime rays track the work done.
- Text track (text in the picture/middle): O(n) / o(n) / O(n²)
- Text track (text in the picture/middle): O(n²) / O(n2) / O(log n) / comparisons
- Text track (text in the picture/middle): o(logn) / O(log n) / look / 2
- Text track (text in the picture/middle): o(n) / O(n²) / O(log n) / (zu)o
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#2 01:01.900–01:20.150 · code / template render</summary>

![shot_002](shots/shot_002.jpg)

- Probabilities: code / template render 43%, 3D render 38%, AI-generated video 8%（fused_agent）
- Material: rendered by the creator
- Motion beats within the shot: 63.95s, 72.38s, 76.58s
- Rendered texture: 39% flat colour blocks, 95% of pixels use only 15 colours, 17% axis-aligned edges
- [spideyyy-agent review] Same frozen near-black stage: 39% flat colour blocks, 95% of pixels use only 15 colours, 17% axis-aligned edges; noise_sigma 0.047
- [spideyyy-agent review] Finale is pure vector/data-viz: the card ring becomes a 1,000,000-card hair-ring, then splits into three small stacked rings (O(log n) 20 / O(n) 1,000,000 / O(n^2) 500,000,000,000) with count-up numbers — a code-built chart, not footage
- [spideyyy-agent review] Recap returns to the opening composition with the results baked into the centre stack (O(n) x2 / O(n^2) x4 / O(log n) +1), then a slow push-in through the ring; end card is a static logo lockup (chip icon + UNDER THE SILICON + LIKE / +FOLLOW pills)
- [spideyyy-agent review] Same no-artefact argument as shot 1 against AI video: perfect geometry, no flicker, no deformation
- Picture: 61.9-80.15s: finale and outro, same code-rendered scene. The ring scales to a million cards (dense hair-ring, '1,000,000 cards'), then splits into three stacked mini-rings that fill in one by one: O(log n) 20 looks (a few lime rays), O(n) 1,000,000 (disc glows lime), O(n^2) 500,000,000,000 (dense lime web, counter visibly counts up through 219,109,463,722). A small coffee-cup illustration appears bottom-right as a visual joke ('Go make...'). Recap: opening ring + centre stack now reading O(n) x2 / O(n^2) x4 / O(log n) +1 while the voice lands the thesis ('So O isn't how fast your [algorithm is]. It's [about how the work grows] when the list gets big'), camera pushes into the ring, then a static end card: Under the Silicon chip logo, LIKE (dark pill) and + FOLLOW (solid lime pill).
- Text track (text in the picture/bottom): 9,598,535,495 / 105,656,502,168 / 393,801,031,152 / 500,000,000,000
- Text track (text in the picture/middle): O(n) x2 / 0(n²) x4 / O(logn) +1 / O（n）x2
- Text track (text in the picture/middle): 53 / cards / 125,662 / 980,426
- Text track (text in the picture/middle): O(logn) / 7 / O(log n) / 18
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

### Metadata clues

- Encoder: `Lavf62.12.102`

### Notes

- Deterministic forensics is reliable on motion, whole-frame pan/zoom, rendered texture and 24→30 fps conversion; telling live action from AI from 3D relies on the VLM and human review.
- Platform transcoding usually strips metadata; missing metadata proves nothing.
- The full data is in `breakdown.json`; agents read the compact view with `rea-video summary`.

## Agent supplement (spideyyy-agent, visual review + Whisper-small transcription)

### Single biggest strength: VISUALS
One central visual metaphor — a ring of playing cards — carries the entire 80-second
explanation, and the metaphor itself does the teaching. The ring is not a backdrop; it is
the apparatus: it rotates, it doubles (a second deck spirals in, 52 → 104 cards), it
sorts itself (bubble sort), it splits in half (binary search — the wrong half literally
dims and pulls apart), it becomes a hair-ring of a million cards, then splits into three
mini-rings for the finale comparison. Every abstract claim is a physical change to the
same object the viewer has been watching since second 0, so the viewer never has to
re-learn a new diagram. Evidence: 0–4s the ring + O(n)/O(n²)/O(log n) stack; 20–23s the
doubled 104-card ring with "104 looks"; 33–34s the ring interior filled with a dense lime
all-pairs web at "1,298 comparisons"; 51–52s the ring split into two arcs at "Middle of
what's left"; 63–70s the million-card hair-ring splitting into three stacked rings
(O(log n) 20 / O(n) 1,000,000 / O(n²) 500,000,000,000). No other reference in this batch
teaches by mutating one object this way.

### Full voice-over transcript (Whisper-small, en prob 1.00; `manual/whisper-transcript.txt`)
```
[0.0-3.9]   O of N, O of N squared, O of log N.
[4.4-6.7]   Programmers say these like everyone gets it.
[7.1-10.2]  Here's the trick, double the cards and count the work.
[10.9-14.3] Test one, find the two of diamonds, one card at a time.
[15.4-19.1] Unlucky, it's the very last card, 52 looks.
[19.9-22.5] Double the deck, same bad luck, 104.
[23.3-26.7] Twice the cards, twice the work, that's O of N.
[27.3-28.8] Test two, bubble sort.
[29.3-31.5] Compare neighbors, swap them if they're backwards.
[32.6-36.1] 1298 comparisons, about one for every pair of cards.
[36.6-40.0] Double the deck, four times the pairs, about 5,300.
[40.7-42.0] That's O of N squared.
[42.8-44.8] Test three, the deck sorted now.
[45.1-46.8] Find the two starting in the middle.
[47.3-50.7] King of diamonds, too far, so the whole back half is out.
[51.1-53.6] Middle of what's left, again, again.
[54.0-55.8] Six looks, there's the two.
[56.3-59.7] Double the deck, seven looks at most, just one more.
[60.2-63.6] That's O of log N, now make it a million cards.
[64.2-67.7] O of log N, 20 looks, O of N, a million.
[68.2-72.1] O of N squared, half a trillion, go make a coffee.
[72.6-75.1] So O isn't how fast your code runs,
[75.5-77.4] it's what happens when the list gets big.
[77.9-79.4] Like and follow for more tech.
```
Note: the captions on screen are this voice-over verbatim, word-by-word karaoke.
Two Whisper hearings to flag: "Programmers say these like everyone gets it" (odd grammar,
but the on-screen captions show the same words: Programmers / these like / everyone gets it);
"seven looks at most" (caption shows "seven" + counter 7).

### Structure / arc (seconds)
- 0–4 Hook: ring + centre stack; lime highlight cycles O(n) → O(n²) → all white.
- 4–11 Hook VO: "Programmers say these like everyone gets it. Here's the trick, double the
  cards and count the work."
- 11–27 Test 1 — O(n): linear scan for the 2♦, 52 looks worst case; double deck → 104 looks;
  pill becomes "O(n) ×2".
- 27–43 Test 2 — O(n²): bubble sort, compare neighbours, swap if backwards; 1,298
  comparisons; double deck → ≈5,300; pill becomes "O(n²) ×4". Ring ends sorted.
- 43–62 Test 3 — O(log n): binary search on the now-sorted deck (the K♦ midpoint probe is
  "too far", back half eliminated); 6 looks; double deck → 7 looks ("just one more");
  pill becomes "O(log n) +1".
- 62–72 Finale: a million cards — O(log n) 20 looks vs O(n) 1,000,000 vs O(n²)
  500,000,000,000 (counter counts up through 219,109,463,722 mid-count); coffee-cup joke.
- 73–78 Recap: opening composition with results baked in — O(n) ×2 / O(n²) ×4 / O(log n) +1;
  thesis "So O isn't how fast your code runs, it's what happens when the list gets big";
  slow push-in through the ring.
- 78–80 End card: Under the Silicon logo + LIKE / + FOLLOW pills; "Like and follow for more tech."

### The numbers (on-screen, verified from frames + OCR text track)
- O(n): 52 looks → 104 looks (×2). O(n²): 1,298 comparisons → ≈5,300 (×4).
  O(log n): 6 looks → 7 looks (+1). At n = 1,000,000: 20 / 1,000,000 / 500,000,000,000.
- Cross-checks: log2(52) ≈ 5.7 → 6 ✓; log2(10⁶) ≈ 19.9 → 20 ✓;
  10⁶×(10⁶−1)/2 ≈ 5×10¹¹ ✓. The video itself says "about one for every pair of cards",
  so 1,298 (vs textbook all-pairs 1,326) is the video's own simulated bubble-sort count for
  its shuffle, presented as "about" — not an error to correct, just an approximation.

### Typography (sizes from the packaging timeline, % of 1920px frame height)
- Centre stack O(n)/O(n²)/O(log n): 6.3% (~122px), bold rounded geometric sans (Poppins /
  Plus Jakarta Sans ExtraBold look), active = lime, done = white, upcoming = dark grey.
- Karaoke captions (top band, ~17–20% from top): 3.0–4.4% (59–84px); same family, bold;
  spoken words grey, current word lime (~#c1ee3a), upcoming white; entrances hard-in ×22,
  scale-pop ×5, fade-in ×3, slide-in ×1.
- Pill tags: ~2.9–3.0% (55–59px) inside rounded-rect pills; active pill = lime outline,
  inactive = dark fill + thin grey outline.
- Centre counter: 4.5–5.9% (87–114px) white extra-bold + small grey unit word (~2%);
  "1,298" at 5.7% (~109px).
- End card "SILICON": ~7.3% (~140px) extra-bold white; "UNDER THE" lime letterspaced caps.
- Ground #0c0f0e; accent lime ~#c1ee3a / #c4f232; 95% of pixels use only 15–21 colours.

### Captions
- Word-by-word karaoke, NOT one line at a time: the whole phrase is shown, words flip
  grey → lime → white as spoken. Max ~4 words per phrase ("Compare neighbors, swap them
  if they're backwards" is split across phrases). No pill background, no outline on caption
  words (outline appears only on some counter/pill text in the OCR data). Captions sit at
  the TOP of frame, never the bottom — the centre of frame belongs to the ring.

### Cut pacing
- Zero hard cuts: 2 shots in 80.15s = 0.7 cuts/min, 40.08s average shot; one dissolve at
  61.9s. All transitions are morphs inside one continuous animation (stack → pills, deck
  spiral-in, ring split, ring → three rings, push-in). Caption phrases change every ~1.5–3s;
  the fastest motion is the counter count-ups (~3–4s each). Motion beats (tool): 15.35,
  19.85, 25.58, 29.25, 36.62, 41.37, 47.10, 55.08, 63.95, 72.38, 76.58s.

### Audio / voice / music / SFX
- Voice: single male narrator, 61.1% of duration, 17 phrase segments; pitch median 118.2 Hz,
  f0 CV 0.51 (expressive, not flat). Source undecided: tool says TTS 43% / human recording
  43% — to confirm; do not claim either.
- Music: NO sustained bed and NO measurable BPM — but the waveform plot shows TWO short
  music stings, 60.0–62.5s and 65.5–68.5s (5.5s total, 6.9% of duration), under the finale
  reveal. The tool's "Music: False" means "no sustained bed", not "no music at all".
- SFX: 78 events in the packaging timeline (60 itemised in the table above), 61 landing on
  text/sticker pops; 38 salient transients in the raw audio — 14 whoosh, 13 pop, 7 ding,
  3 click, 1 typing. Hits land on caption-word appearances, pill appearances, counter
  changes and the ×2/×4/+1 fly-ups. Not beat-synced (no music bed to sync to).
- Loudness −17.5 dBFS, peak −2.1 dBFS, silence ratio 17.5%.

### Colour grade
- Flat near-black stage #0c0f0e throughout; no grade shifts between sections. Strict
  three-colour system (white / grey / lime) + the cards' own red/black faces. The lime
  accent does all the emphasis work: active word, active pill, rays, payoff numbers,
  glow on the O(n) finale disc, web on the O(n²) disc.

### Build rules (to remake this in Remotion/HTML)
1. One persistent stage, never a new scene per beat: a card ring (SVG/CSS 3D or pre-rendered
   card sprites on a circle), centre counter, pill scoreboard, top karaoke captions.
2. State changes ARE the edit: rotate the ring slowly throughout; spiral a second deck in to
   double n; dim + split the ring to show halving; fill the ring interior with a lime
   all-pairs web for O(n²); shrink the ring to a hair-ring and split it into three for the
   finale. No hard cuts.
3. The pill scoreboard is the persistent results layer: O(n) / O(n²) / O(log n) pills under
   the captions; active pill gets the lime outline; when a test's scaling result lands, fly
   the multiplier (×2 / ×4 / +1) from the counter up into the pill.
4. Counters count up live (interpolate), with the unit word under the number ("looks" /
   "comparisons"); draw one thin lime ray per unit of work checked.
5. Karaoke: phrase shown whole at top (~3.5% cap height); spoken = grey, current = lime,
   upcoming = white; hard-in per word, pop on payoff words/numbers.
6. SFX: a soft pop/ding on every caption-word appearance and counter tick; whoosh on the
   deck-doubling and ring-split morphs. No music bed — save two short stings for the finale.
7. End on the thesis with the results baked into the opening composition, then push in and
   hold a logo + LIKE/FOLLOW end card ~2s.

### vs v20 (AI-explainer flagship, @speedy_devv) — one-central-metaphor vs word-chip diagrams
- v20's grammar is MANY diagrams: a fresh word-chip diagram per beat (labelled chips + curved
  arcs, "thicker line = matters more"), plus real UI screenshots and a source footer. The
  viewer re-reads a new diagram every few seconds.
- v27's grammar is ONE object + state changes: the same card ring is the experiment, the
  evidence and the recap. Nothing new to parse per beat — the viewer watches the object
  change, and the change IS the argument (double the deck → double the looks).
- Shared DNA: dark stage, kinetic type, lime/white/grey discipline, numbers as payoffs,
  faceless, no B-roll. Difference for our builds: v20 fits topics that need many labelled
  parts (how a model learns); v27 fits topics where ONE mechanism can be run as an
  experiment with a visible counter (complexity, scaling, trade-offs). The pill scoreboard
  (persistent ×2/×4/+1 results) is v27's device that v20 lacks — steal it for any
  multi-way comparison video.

### Uncertainty / to confirm
- Voice source: TTS vs human recording is 43/43 — undecided. (f0 CV 0.51 is expressive;
  not evidence either way.)
- Card faces: 3D-rendered vs photographed card assets composited in — undecidable from
  pixels; my judgement is 3D-rendered assets (perfect geometry, zero flicker, impossible
  floating ring), labelled as judgement, not the tool's verdict.
- AI-video share: tool said 16%; my visual review puts it at 0.06 — no deformation,
  flicker or text errors anywhere in 80s. Labelled as my judgement.
- OCR noise in the packaging timeline: "(zu)o" / "(u)o" are misreads of O(n)-style glyphs;
  the "XD" styled-text entry is an OCR artefact, not real on-screen text.
- The tool's "Music: False" needs the sting nuance above (two 2.5–3s segments, 60.0–62.5s
  and 65.5–68.5s).
- Whisper hearings: "Programmers say these like everyone gets it" matches the on-screen
  captions word for word, so it stands; "seven looks at most" is the only slightly
  uncertain phrase (caption shows "seven" + counter 7).

### Working material
- `manual/` — 1 fps frames (f_001–f_080.jpg), contact sheet (contact.jpg), audio.wav,
  Whisper-small transcript (whisper-transcript.txt), frame-by-frame notes (NOTES.md),
  caption crop (caption_47s.png).
- `stems/original.wav` — original audio (16 kHz mono; --no-stems run, so no separated
  vocals/music stems were produced).
- rea-video ran cleanly (decompose ~110 min under heavy parallel load on this 7.7 GB box;
  no fallback needed). Confidence 0.421 → 0.837 after visual review of 2/2 shots.
