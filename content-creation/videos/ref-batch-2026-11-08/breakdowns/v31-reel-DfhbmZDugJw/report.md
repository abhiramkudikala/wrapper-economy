# Video breakdown: reel-DfhbmZDugJw.mp4

**Verdict**: Mixed production: code / template render 100%; overlays: animated sticker / GIF (composited in code / an editor); real material used: screen recording (62.8s); audio: voice + 73 sound effects; packaging: 56 subtitle lines, stickers / GIFs ×1, 63 sound effects land on text / sticker pops

- 62.833s · 1080×1920 · 30.0fps · 9:16; 1 shots, 62.83s average; transitions: —
- Confidence (duration-weighted) 58%; decided by: deterministic forensics + agent image review; spideyyy-agent reviewed 1/1 shots by eye; merged into the verdict
- Remake: code render / screen capture 1 shot → 1 code project (see “Remake plan”)
- ⚠️ 2 open questions, see “Open questions” first: Shot #1 (0.0–62.8s): code / template render at only 58% confidence, runner-up sc…

## SINGLE biggest strength: THE PROOF CARD — one claim, one floating card, zero cuts

The whole 62.8s is a single continuous shot — not one hard cut — and the edit energy comes entirely from white cards floating in and out, word-timed to the VO. Every claim becomes a card the viewer can read at the exact moment it is spoken, and the cards ARE the argument:

- **The hook is a reframe, not a topic:** "Most people are using Claude to edit their reels, and that's the smallest thing it can do." Contradiction + specificity in 3 seconds; the keyword "Claude" lands in italic serif orange while the rest of the caption is black bold sans — the accent word is a different typeface, not just a different colour.
- **Proof arrives as objects:** the 1.5K-followers profile card (with "30 days ago" tag) lands on "less than 30 days ago I had about 1,500 followers"; the growth, the 2M views and the "44 copies in 5 days" are all spoken AND shown as readable cards. No number floats without its card.
- **The offer is the curriculum, shown as cards:** Module 2 "Make the reels", Module 3 "Post to Instagram", Module 4 "Comment to DM", Modules 5+6 "Store + Stripe" — each module is a floating card with a real app screenshot inside. There is no separate pitch section; the product is demonstrated by its own interface.
- **The closer is a single CTA card:** "Comment 'MACHINE'" in a speech bubble over a small orange robot mascot, with handwritten script "& I'll send it to you first" underneath — the comment-to-DM mechanic IS the end card, and the mascot gives a faceless reel a character to remember.
- **Typography steal:** captions bottom-left, black ExtraBold sans, one line at a time; the keyword ("Claude") switches to italic serif in orange. One accent typeface for the one word that matters — cheaper than a colour system and more distinctive.

Why this wins: the reel is a sales funnel (hook → capabilities → proof → curriculum → CTA) but it never feels like an ad, because every beat is carried by a visible object the viewer can read. A remake that copies only the cream background would read as decoration; a remake that copies the one-claim-one-card discipline can work in any style. Flag for the faceless creator-system niche — and directly relevant to our own comment-to-DM / ManyChat topic: this is the format that sells that mechanic.

<!--mix-->

| Base picture | Duration | Share |
|---|---|---|
| code / template render | 62.83s | 100% |

![storyboard](storyboard.jpg)

## Content and structure

- No whole-video summary (needs the VLM or an agent watching the full video); subtitle text is under “Packaging layer”

## Cast, scenes and props

For the remake, give every character one reference image (`@image`) used across all generation units and copy the look below into the first-frame prompts, so the character stays the same from shot to shot.

| Id | Name | Kind | Look | Role | Voice | Shots |
|---|---|---|---|---|---|---|
| A | Narrator (male voice-over) | person | voice only, never seen | sells The Creator Machine: Claude makes reels, connects ManyChat, turns PDFs int | male, brisk, ~170 wpm | — |
| B | Gui Paulino (@guipaulinooo) | person | photo only, inside the Instagram profile card | the creator; proof is his own growth 1.5K to 26K followers | — | — |

**Scenes**

| Scene | Where | When | Set / light | Shots |
|---|---|---|---|---|
| S1 | Abstract cream dotted vector stage (no real location) | present | warm cream #F5EBDD, black text, orange accent, yellow tags, white cards with black outline + hard shadow | — |

**Props / products / logos**

- Comment MACHINE card + orange robot mascot: CTA end card: comment MACHINE and I'll send it to you first
- 1.5K followers profile card with 30 days ago tag: proof object: growth in under 30 days
- Module cards (2-6): course curriculum as floating cards

## Sound

![audio](audio.png)

- loudness -17.8 dBFS, peak -0.8 dBFS
- Sources: Video type: voice-over / talking head + music → voice: TTS voice-over (leaning, to confirm); SFX: added in post from an SFX library / editor (leaning, to confirm)

**Voice**

- 56% of the duration; pitch about 142.3Hz (male-leaning); sung
- Source: to confirm (tts 43%, human_recording 43%, ai_video_native 14%)
- Remake: capsule-cinema DoubaoTTSTool / UniversalTTSTool (or a MiniMax cloned voice); use duration-controlled TTS when it must fit the original time window

**Music**

- No sustained music bed detected

**Sound effects** (73)

<details><summary>all 60 sound effects</summary>

| Time | Type | Description | On screen | Basis |
|---|---|---|---|---|
| 0.12s | pop | — | text label "edit" appears | signal candidate (low confidence) |
| 0.37s | ding | — | text label "edit" appears | signal candidate (low confidence) |
| 0.56s | ding | text label "edit" appears | text label "edit" appears | deterministic_anchored |
| 5.32s | ding | — | text label "Make a 9:16 reel" appears | signal candidate (low confidence) |
| 7.13s | whoosh | text label "Everybodly'susin" appears | text label "Everybodly'susin" appears | deterministic_anchored |
| 7.54s | pop | text label "Everybodly'susin" appears | text label "Everybodly'susin" appears | deterministic_anchored |
| 9.08s | whoosh | — | text label "Comment" appears | signal candidate (low confidence) |
| 9.58s | whoosh | text label "DM√" appears | text label "DM√" appears | deterministic_anchored |
| 9.94s | pop | text label "Open my guide" appears | text label "Open my guide" appears | deterministic_anchored |
| 10.41s | pop | text label "DM√" appears | text label "DM√" appears | deterministic_anchored |
| 10.93s | pop | — | text label "guide.pdf" appears | signal candidate (low confidence) |
| 11.34s | whoosh | — | — | signal candidate (low confidence) |
| 11.83s | pop | — | text label "GuilhermePaulino" appears | signal candidate (low confidence) |
| 12.95s | ding | text label "One prompt." appears | text label "One prompt." appears | deterministic_anchored |
| 13.41s | whoosh | text label "Showme" appears | text label "Showme" appears | deterministic_anchored |
| 13.83s | ding | text label "Ourversion." appears | text label "Ourversion." appears | deterministic_anchored |
| 15.04s | ding | text label "Unlock the full " appears | text label "Unlock the full " appears | deterministic_anchored |
| 16.37s | pop | text label "PAID" appears | text label "PAID" appears | deterministic_anchored |
| 17.07s | pop | text label "1.5K" appears | text label "1.5K" appears | deterministic_anchored |
| 17.59s | pop | text label "30 days ago" appears | text label "30 days ago" appears | deterministic_anchored |
| 18.10s | ding | — | subtitle "ago, Ihad about" appears | signal candidate (low confidence) |
| 19.21s | pop | — | subtitle "1,500 followers" appears | signal candidate (low confidence) |
| 19.66s | whoosh | — | — | signal candidate (low confidence) |
| 20.09s | whoosh | — | — | signal candidate (low confidence) |
| 21.20s | whoosh | — | text label "0.0M" appears | signal candidate (low confidence) |
| 22.42s | ding | text label "2.5M" appears | text label "2.5M" appears | deterministic_anchored |
| 26.00s | pop | text label "MARS" appears | text label "MARS" appears | deterministic_anchored |
| 26.95s | whoosh | text label "SOSPENT" appears | text label "SOSPENT" appears | deterministic_anchored |
| 28.04s | pop | text label "20" appears | text label "20" appears | deterministic_anchored |
| 28.63s | whoosh | text label "33" appears | text label "33" appears | deterministic_anchored |
| 33.23s | pop | — | — | signal candidate (low confidence) |
| 33.46s | whoosh | — | text label "The Creator Mach" appears | signal candidate (low confidence) |
| 33.77s | whoosh | — | text label "07" appears | signal candidate (low confidence) |
| 34.10s | pop | text label "MINI COURSE - BY" appears | text label "MINI COURSE - BY" appears | deterministic_anchored |
| 35.02s | pop | text label "Divis, your stor" appears | text label "YOUR STYLE" appears | deterministic_anchored |
| 35.53s | pop | text label "A month of reels" appears | text label "A month of reels" appears | deterministic_anchored |
| 36.05s | ding | text label "COMMENT TO DM" appears | text label "COMMENT TO DM" appears | deterministic_anchored |
| 36.39s | pop | text label "s for clients an" appears | text label "s for clients an" appears | deterministic_anchored |
| 36.56s | pop | text label "Or use ManyChat " appears | text label "Or use ManyChat " appears | deterministic_anchored |
| 37.49s | pop | text label "MODULE1" appears | text label "MODULE1" appears | deterministic_anchored |
| 37.84s | pop | text label "CommenttoDM" appears | text label "CommenttoDM" appears | deterministic_anchored |
| 38.63s | pop | — | subtitle "guide with 15 le" appears | signal candidate (low confidence) |
| 38.99s | whoosh | — | — | signal candidate (low confidence) |
| 39.45s | whoosh | — | — | signal candidate (low confidence) |
| 40.11s | pop | text label "Getpaidwith Stri" appears | text label "Getpaidwith Stri" appears | deterministic_anchored |
| 40.62s | pop | text label "The Creator Mac" appears | text label "The Creator Mac" appears | deterministic_anchored |
| 41.13s | whoosh | text label "Module 2-Lesson " appears | text label "Module 2-Lesson " appears | deterministic_anchored |
| 41.59s | whoosh | text label "TUUI S 1 Amonth " appears | text label "TUUI S 1 Amonth " appears | deterministic_anchored |
| 41.95s | whoosh | text label "they're missing," appears | text label "they're missing," appears | deterministic_anchored |
| 42.25s | pop | — | — | signal candidate (low confidence) |
| 43.46s | ding | — | text label "The CreatorMachi" appears | signal candidate (low confidence) |
| 43.72s | whoosh | — | text label "Make your accoun" appears | signal candidate (low confidence) |
| 43.84s | whoosh | — | text label "Make your accoun" appears | signal candidate (low confidence) |
| 44.61s | whoosh | text label "Afinished reel" appears | text label "Afinished reel" appears | deterministic_anchored |
| 46.96s | pop | text label "Yourfirst reel A" appears | text label "Yourfirst reel A" appears | deterministic_anchored |
| 48.63s | pop | text label "The Creator Mach" appears | text label "The Creator Mach" appears | deterministic_anchored |
| 49.09s | ding | text label "Make your style " appears | text label "Make your style " appears | deterministic_anchored |
| 50.04s | pop | — | text label "Install Claude a" appears | signal candidate (low confidence) |
| 52.11s | pop | text label "VCopied" appears | text label "VCopied" appears | deterministic_anchored |
| 53.75s | hit | — | subtitle "copy, even if yo" appears | signal candidate (low confidence) |

</details>

- Source: added in post from an SFX library / editor (library_editor 57%, ai_native 29%, live_sync 14%)
- Remake: Place by timestamp: capsule-cinema SoundEffectsTool / an SFX library, or synthesise procedurally like the plush recipe (pitched to the music key)

- Separated stems: `stems/original.wav` (original), `stems/vocals.wav` (dry voice; transient sound effects land here too), `stems/music.wav` (music + ambience)
<!--stems-->

## Camera, lighting and editing

- Visual style: faceless creator-system sales reel: voice-only narrator, proof cards, course offer
- Editing: 0.0 cuts per minute, 62.83s average shot; no live-action shots

- Note: lighting ratio, soft / hard, colour temperature and shot size are measured on the subject's pixels (the face when there is one, otherwise the in-focus region, which is an estimate); platform transcodes crush the shadows, so hardness and fill read conservative; camera angle, light source, catchlight and rim light follow the image readers. Where measurement and readers disagree, both are listed.

## Packaging layer (subtitles / styled text / stickers / sound-effect hits)

- 56 subtitle lines (bottom/middle, up to 1 rows): black text, keywords highlighted in black, line height 3.9%; entrance: hard in×27, slide in×2, scale pop×2, fade in×1; keywords change colour as they are spoken
- styled text ×1 (large size, orange fill, multi-colour / gradient): "申"
- text label ×670 (10 of them follow an object): "edit", "edit", "SOSPENT", "xedit", "①", "米Claude" …
- Stickers / GIFs: animated sticker / GIF ×1 (1 looping)
- SFX hits on: text label in ×54, subtitle in ×8, styled text in ×1
- Placed by spoken line ×1 (with new wording they follow the line, not the old second): Orange robot mascot + Co → 0.4s into "& Ill send it to y"
- Exports: `packaging/subtitles.srt`, `packaging/overlays.ass`, `packaging/timeline.json` (SRT is the subtitle timeline; ASS carries colour, outline, position and entrance animation, swap in the original font; timeline.json is the full timeline)

<details><summary>text timeline (56 rows)</summary>

| Time | Kind | Text | Style | In / out | SFX |
|---|---|---|---|---|---|
| 0.00–1.00s | subtitle | Most people are using | black text, line height 4.0% (about 76px) | hard out | — |
| 1.00–2.00s | subtitle | Claude to edit their | black text, line height 3.3% (about 63px) | hard out | — |
| 2.00–3.30s | subtitle | reels, and that's the | black text, line height 3.8% (about 74px) | hard out | — |
| 3.30–4.90s | subtitle | smallest thing it cando | orange text, keywords highlighted in black, line height 4.4% (about 84px) | hard out | — |
| 5.00–5.60s | subtitle | Nobody's talking about how | black text, line height 3.8% (about 74px) | hard in / hard out | — |
| 6.00–7.30s | subtitle | Claude can make your | black text, line height 4.5% (about 85px) | hard out | — |
| 7.50–7.60s | subtitle | reels for you | black text, line height 4.5% (about 87px) | hard in | — |
| 8.00–9.30s | subtitle | or connect to your | black text, line height 3.3% (about 63px) | hard out | — |
| 9.40–10.70s | subtitle | ManyChat automations | orange text, line height 4.3% (about 83px) | hard in / hard out | — |
| 11.00–11.60s | subtitle | or turn your boring | black text, line height 4.0% (about 77px) | hard in | — |
| 12.00–12.70s | subtitle | One prompt. | orange text, line height 4.3% (about 83px) | hard out | — |
| 12.00–13.50s | subtitle | StanStorePDFsinto | orange text, keywords highlighted in black, line height 3.6% (about 69px) | — | — |
| 13.50–14.90s | subtitle | your own website that | black text, line height 4.6% (about 89px) | hard out | — |
| 14.50–16.60s | subtitle | $9 | blue text, black outline, line height 4.7% (about 90px) | hard in / hard out (bounces / changes colour midway) | — |
| 14.90–16.00s | subtitle | people pay for right | black text, keywords highlighted in orange, line height 4.3% (about 83px) | hard in | — |
| 16.00–17.00s | subtitle | on the page | black text, line height 4.3% (about 83px) | hard out | — |
| 17.00–18.30s | subtitle | Less than 30 days | black text, line height 4.4% (about 84px) | hard in / hard out | — |
| 18.30–19.40s | subtitle | ago, Ihad about | black text, line height 4.0% (about 76px) | hard in / hard out | ding |
| 19.40–20.80s | subtitle | 1,500 followers | orange text, line height 4.5% (about 87px) | hard in / hard out | pop |
| 21.00–21.60s | subtitle | Today, Ihave over | black text, line height 4.2% (about 81px) | hard in | — |
| 22.00–23.60s | subtitle | 26, 000 and over | orange text, keywords highlighted in black, line height 3.8% (about 74px) | — | — |
| 24.00–25.90s | subtitle | 2millionviewswith | orange text, keywords highlighted in black, line height 3.7% (about 71px) | hard out | — |
| 26.00–27.50s | subtitle | reels claude made for me | orange text, keywords highlighted in black, line height 3.8% (about 72px) | hard in / hard out | — |
| 27.50–29.40s | subtitle | And it turned into sales | black text, line height 3.5% (about 68px) | hard in / hard out | — |
| 29.50–30.10s | subtitle | My cartoon guide sold | orange text, keywords highlighted in black, line height 4.1% (about 79px) | hard in | — |
| 30.50–33.00s | subtitle | 44 copies in 5 days | orange text, keywords highlighted in black, line height 5.1% (about 98px) | hard out | — |
| 33.00–33.60s | subtitle | If you're interested in | black text, line height 3.9% (about 74px) | hard out | — |
| 33.50–36.60s | subtitle | TheCreatorMachine | white text, orange box, line height 2.4% (about 46px) | slide in / slide out (bounces / changes colour midway) | — |
| 34.00–35.00s | subtitle | learning this | black text, line height 3.6% (about 70px) | hard out | — |
| 35.00–35.50s | subtitle | or you want to | black text, line height 3.8% (about 74px) | hard in | — |
| 35.20–35.60s | subtitle | learn how to do | black text, line height 3.0% (about 59px) | hard in / hard out | — |
| 36.00–36.60s | subtitle | it stepbystep | orange text, keywords highlighted in black, line height 3.6% (about 70px) | hard out | — |
| 37.00–38.50s | subtitle | I've built an interactive | black text, line height 3.2% (about 61px) | hard out | — |
| 38.50–40.30s | subtitle | guide with 15 lessons | black text, line height 4.2% (about 81px) | hard in / hard out | pop |
| 40.40–41.30s | subtitle | You'll learnhowto | black text, line height 3.2% (about 61px) | hard in / hard out | — |
| 41.00–42.80s | subtitle | Module2·Makethereels | white text, orange box, line height 2.4% (about 46px) | hard in / fade out | — |
| 41.50–41.60s | subtitle | setup Claudeto | orange text, keywords highlighted in black, line height 4.2% (about 81px) | — | — |
| 42.00–43.00s | subtitle | make your reels | black text, line height 4.0% (about 77px) | hard out | — |
| 43.00–43.90s | subtitle | how to connect it | black text, line height 3.3% (about 64px) | hard in / hard out | — |
| 43.50–45.60s | subtitle | Module3·PosttoInstagram | white text, orange outline, line height 2.3% (about 45px) | pop | — |
| 43.90–44.90s | subtitle | to Instagram soit | orange text, keywords highlighted in black, line height 3.7% (about 70px) | hard in / hard out | — |
| 44.90–46.00s | subtitle | poststhemforyou | orange text, line height 4.2% (about 81px) | hard in / hard out | — |
| 46.00–46.10s | subtitle | how to set up | black text, line height 3.8% (about 74px) | hard in / hard out | — |
| 46.00–47.60s | subtitle · follows an object | Module4·CommenttoDM | white text, orange box, line height 2.6% (about 50px) | hard in (bounces / changes colour midway) | — |
| 46.50–48.00s | subtitle | theManyChatautomations | orange text, keywords highlighted in black, line height 3.5% (about 68px) | — | — |
| 48.00–49.50s | subtitle | and everything you need | black text, line height 3.5% (about 68px) | hard out | — |
| 48.50–50.10s | subtitle | Modules5+6·Store+Stripe | white text, orange box, line height 2.5% (about 48px) | slide in | — |
| 49.50–50.10s | subtitle | to build your guides | orange text, keywords highlighted in black, line height 4.1% (about 79px) | hard in / hard out | — |
| 50.50–51.50s | subtitle | All of it is | black text, line height 3.6% (about 70px) | hard out | — |
| 51.00–56.00s | subtitle | Copy | white text, orange box, line height 3.3% (about 63px) | fade in / hard out | — |
| 51.50–52.50s | subtitle | stepby stepwith | orange text, keywords highlighted in black, line height 4.4% (about 85px) | hard in | — |
| 52.50–53.80s | subtitle | everypromptreadyto | orange text, keywords highlighted in black, line height 3.9% (about 75px) | hard out | — |
| 53.80–55.00s | subtitle | copy, even if you've | black text, line height 4.3% (about 83px) | hard in / hard out | hit, ding |
| 55.00–55.60s | subtitle | neveropenedClaude | orange text, line height 4.4% (about 84px) | hard in / hard out | ding |
| 56.00–58.00s | subtitle | It opens November 18th | orange text, keywords highlighted in black, line height 4.5% (about 87px) | hard out | — |
| 59.50–62.80s | subtitle | & Ill send it to you first | orange text, keywords highlighted in white, line height 3.3% (about 63px) | pop | ding, whoosh |

</details>

**Stickers / GIFs / picture-in-picture**

| Time | Kind | Position | Motion | Confidence | Crop |
|---|---|---|---|---|---|
| 59.90–62.70s | animated sticker / GIF | x35% y46% w25% h14% | loops every 0.70s | confirmed | ![sticker_01](packaging/sticker_01.jpg) |

| Time | Layer | Spoken line |
|---|---|---|
| 59.90s | Orange robot mascot + Co | 0.4s into "& Ill send it to y" |

Remake: burn subtitles and styled text in with `packaging/overlays.ass` (ffmpeg -vf ass=overlays.ass), or rebuild them from timeline.json in CapCut / Remotion; stickers and GIFs need matching assets (meme / GIF libraries), crops are under packaging/.

## Remake plan

**code render / screen capture 1 shot → 1 code project**

### Code composition

One Remotion / HTML project rebuilt from the text tracks and layout (text and UI are 100% controllable; changing copy is a data change). An LLM can write this project directly.

- Part 1: shots #1 (0.0–62.8s)

Remake assets (all in the report folder; hand them over together with the data below to whoever writes the code, or to an LLM):
- `shots/shot_XXX_first.jpg` / `_last.jpg`: first / last frame of each shot at full size, for layout, type size and margins
- `shots/shot_XXX_strip.jpg`: key frames about every 0.5 s, to follow the animation
- `shots/shot_XXX_elements.jpg` and `_el_NN.jpg` / `_st_NN.jpg` / `_ly_NN.jpg`: full-size crop of every element once settled, numbered as in the motion timeline; redraw shapes from them, cut out icons, logos and illustrations that cannot be redrawn
- `packaging/overlays.ass`, `packaging/timeline.json`: timing, position and colour of the text

How to build the pictures (by the measured picture type):
- UI / document: HTML / CSS cards and layout matched to the frame (radius, shadow, type sizes), elements enter with spring(); a real UI can be screen-recorded

| Shot | Time | Build | Picture | Camera | Colours | On-screen text |
|---|---|---|---|---|---|---|
| #1 | 0.0–62.8s | UI / document | One continuous 62.8s code-rendered explainer on a cream dotted stage: floating white cards (profile card, app screenshots, Comment MACHINE card, orange robot mascot) animate in/out word-timed to a male VO selling 'The Creator Machine' (Claude workflow course, opens Nov 18). | static frame, elements move inside it | ground #f6efe9 · #e9dcd3 #d9c2b6 #e3713e #d27255 | — |

Per-shot motion timeline (measured: positions in % of frame width / height, colours sampled once the element settles; read together with the key-frame strip)

<details><summary>Motion #1 0.0–62.8s · 11 events</summary>

![#1 0.0–62.8s](shots/shot_001_strip.jpg)

- Ground #f6efe9; other main colours #e9dcd3 #d9c2b6 #e3713e #d27255
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#1 0.0–62.8s](shots/shot_001_elements.jpg)

- [crop L1](shots/shot_001_ly_01.jpg) [crop L2](shots/shot_001_ly_02.jpg) · Continuous layer: 11% of the frame moves through the whole shot (x 11%–87%, y 22%–72%), e.g. drifting gradients, particle flow, breathing glow
1. 2.27–58.07s · middle left (x 0%–64%, y 19%–50%) · disappears, moves downward, ease-in-out · #e7c7a6 · text “edit / xedit / SOSPENT” · [crop](shots/shot_001_el_01.jpg)
2. 5.00–48.33s · bottom (x 9%–91%, y 69%–74%) · appears, unfolds upward (draw-on / grow / wipe), ease-in-out · #5f5551 · text “Most people are using / Claude to edit their / reels, and that's the” · [crop](shots/shot_001_el_02.jpg)
3. 12.07–50.73s · middle (x 20%–84%, y 12%–69%) · disappears, moves upward, ease-in · #e4dedb · text “edit / xedit / SOSPENT” · [crop](shots/shot_001_el_03.jpg)
4. 14.40–50.73s · middle (x 0%–78%, y 12%–65%) · disappears, moves leftward, ease-in · #dcc7be · text “edit / xedit / SOSPENT” · [crop](shots/shot_001_el_04.jpg)
5. 37.07–50.73s · middle left (x 0%–24%, y 56%–67%) · disappears, unfolds leftward (draw-on / grow / wipe), ease-in-out · #bc6331 · [crop](shots/shot_001_el_05.jpg)
6. 46.13–58.13s · bottom (x 16%–91%, y 76%–79%) · changes, ease-out · #f7f0e6 · [crop](shots/shot_001_el_06.jpg)
7. 58.07–58.13s · bottom (x 20%–80%, y 70%–75%) · disappears, instant · #cca994 · text “Most people are using / Claude to edit their / reels, and that's the” · [crop](shots/shot_001_el_07.jpg)
8. 58.27–58.80s · middle (x 13%–91%, y 24%–48%) · appears, slides rightward, ease-out · #ebdcd2 · text “edit / xedit / SOSPENT” · [crop](shots/shot_001_el_08.jpg)
9. 59.47–62.73s · middle (x 20%–84%, y 28%–56%) · changes, moves downward, linear · #d97b65 · text “edit / xedit / SOSPENT” · [crop](shots/shot_001_el_09.jpg)
10. 59.73–59.93s · middle (x 29%–71%, y 64%–68%) · appears, linear · #d9b19e · [crop](shots/shot_001_el_10.jpg)
11. 61.27–62.73s · middle (x 27%–78%, y 26%–60%) · changes, moves downward, linear · #e2bdac · text “edit / SOSPENT / MARS” · [crop](shots/shot_001_el_11.jpg)

</details>

### Real material in the picture (the original files are needed)

1 shots, 62.83s (100%) contain real material (screen recordings, screenshots, photos, embedded video); a model cannot stand in for them:

- Shot #1 (00:00.000): screen recording, part of the frame x10% y15% w80% h46%

## Shot list

| # | Time | Length | Base picture | Material | Overlays | Camera | Picture | Remake |
|---|---|---|---|---|---|---|---|---|
| 1 | 00:00.000 | 62.83s | code / template render 58% | mixed (includes real material): screen recording | animated sticker / GIF | smooth move | One continuous 62.8s code-rendered expla… | code render · Part 1 |

## Open questions

- Shot #1 (0.0–62.8s): code / template render at only 58% confidence, runner-up screen_capture
- voice source to confirm: leaning to confirm (43%)

## Appendix

### Shot by shot

Evidence, probabilities, text tracks and prompts per shot. Folded by default.

<details><summary>#1 00:00.000–01:02.833 · code / template render + code / editor overlays (animated sticker / GIF); brings in real material (screen recording)</summary>

![shot_001](shots/shot_001.jpg)

- Probabilities: code / template render 52%, screen recording / screenshot 36%, 3D render 3%（fused_agent）
- Material: mixed (includes real material): screen recording
  - screen recording: a light UI panel holding 9 text items (9 of them small type)
- Motion beats within the shot: 7.00s, 11.97s, 15.63s, 25.27s, 32.93s, 40.17s, 55.97s, 57.63s
- OCR reads 6 lines of small text: the frame holds a UI / document screenshot
- Rendered texture: 30% flat colour blocks, 95% of pixels use only 7 colours, 41% axis-aligned edges
- [spideyyy-agent review] Flat cream dotted background with thick-outline white cards and hard drop shadows — a composited stage, not a filmed scene
- [spideyyy-agent review] Cards contain real UI: Claude/app screenshots and an Instagram profile card (@guipaulinooo, 1.5K followers)
- [spideyyy-agent review] Elements float/slide in and out with zero hard cuts for 62.8s — one continuous template render
- [spideyyy-agent review] No camera noise, no natural light, no human on camera; narrator is voice-only
- Picture: One continuous 62.8s code-rendered explainer on a cream dotted stage: floating white cards (profile card, app screenshots, Comment MACHINE card, orange robot mascot) animate in/out word-timed to a male VO selling 'The Creator Machine' (Claude workflow course, opens Nov 18).
- Text track (text in the picture/bottom): Most people are using / Claude to edit their / reels, and that's the / smallest thing it cando
- Text track (text in the picture/middle): edit / xedit / SOSPENT / MARS
- Text track (text in the picture/middle): edit / ×edit / xedit / ①
- Text track (text in the picture/middle): edit / xedit / Xedit / ×edit
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed; real material the user must supply: screen recording (part of the frame x10% y15% w80% h46%)

</details>

### Metadata clues

- Encoder: `Lavf62.12.102`

### Notes

- Deterministic forensics is reliable on motion, whole-frame pan/zoom, rendered texture and 24→30 fps conversion; telling live action from AI from 3D relies on the VLM and human review.
- Platform transcoding usually strips metadata; missing metadata proves nothing.
- The full data is in `breakdown.json`; agents read the compact view with `rea-video summary`.
