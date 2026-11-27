# Agent supplement — v5 white B2B explainer (spideyyy-agent, manual verification)

## SINGLE BIGGEST STRENGTH: TYPOGRAPHY

The whole video is carried by type alone — no B-roll, no camera, no music bed, no faces — and it still holds attention for 26.4 s. Evidence (all verified frame-by-frame at 1 fps + Whisper transcript):

- **Word-timed kinetic type:** every headline word lands exactly on the spoken word. "Because" types on at 1.5 s as the voice says it; "Your audience / spends" at 3.5 s; the six pill tags slide in ~1 s apart (14.0 / 14.5 / 15.5 / 16.5 / 17.5 / 19.0 s) exactly on "clearer / sharper / more intentional / remove friction / accelerate understanding / make decisions feel effortless".
- **Two-typeface contrast system:** bold grotesque sans for statements ("Attention is expensive", "Trying to understand") vs green italic serif for the emphasis word in the same line ("expensive", "every second", "spends", "Aren't louder."). The serif word is always the idea you remember.
- **Single-word punchline beats:** the video stops and lets ONE word own the frame — "market." in green (11.8–12.6 s), then "Aren't louder." in black italic serif (13.0–13.8 s). Two words, ~2.6 s total, and they are the argument.
- **Type IS the diagram:** the hexagon labels, the testimonial cards, the pill tags and the closing hand-drawn green ellipse circling "It's leverage." (23.5–24.3 s) are all typographic devices, not decoration.
- Steal this, not the colours: word-timed type-on + one serif emphasis word per line + one-word punchline frames.

## Structure / arc (seconds, from 1 fps frames + Whisper)

| Beat | Time | On screen | Voice |
|---|---|---|---|
| 1 Hook | 0.0–1.3 | "Attention is expensive" (expensive = green serif) | "Attention is expensive" |
| 2 Cost of confusion | 1.3–3.5 | Giant clock, hand sweeps; "Because every second your audience spends trying to understand your message" | "because every second your audience spends trying to understand your message" |
| 3 Audience test | 3.5–4.5 | "Your audience spends" + 5 person icons, centre black in focus brackets | (same phrase continues) |
| 4 Proof | 4.5–6.5 | "Trying to understand" over 3 floating 5-star testimonial cards (Sarah K. / James T. / Priya S.), giant pale-green "???" | "is a second of losing prospects," |
| 5 Countdown | 6.5–7.5 | Green ring fills around giant "10"; "Is a second" | "losing momentum and losing opportunities." |
| 6 Cost diagram | 7.5–11.5 | 3 green hexagons build in: Losing prospects / Losing momentum / Losing opportunities | (phrase ends ~10.9 s) |
| 7 Contrast | 11.5–14.5 | "The brands leading the market." ("market." green) → "Aren't louder." (black italic serif) | "The brands leading the market aren't louder," |
| 8 Solution pills | 14.5–21.5 | 6 pill tags slide in, alternating green-filled / white-outlined, over drifting pale-green rings | "they're clearer, sharper, more intentional. They remove friction, they accelerate understanding." |
| 9 Punchline | 21.5–24.5 | "Because clarity isn't an advantage. It's leverage." + hand-drawn green ellipse circles "It's leverage." | "They make decisions feel effortless because clarity isn't an advantage, it's leverage." |
| 10 End card | 24.5–26.4 | Black "divyansh.fx_" logo on white | (voice ends 23.9 s; silence 25.5–26.3 s) |

Full voiceover transcript (local Whisper tiny, en, prob 1.0): "Attention is expensive because every second your audience spends trying to understand your message is a second of losing prospects, losing momentum and losing opportunities. The brands leading the market aren't louder, they're clearer, sharper, more intentional. They remove friction, they accelerate understanding. They make decisions feel effortless because clarity isn't an advantage, it's leverage." Voice segments per tool: 0.0–2.5, 4.0–8.0, 10.0–23.5 s.

## Build rules (concrete numbers for the remake)

- **Format:** 720×1280, 9:16, 30 fps, H.264 + AAC, 26.37 s. One continuous code/template render; **0 hard cuts, 0 cuts/min** — 8 beats joined by in-frame swaps/slides/wipes, avg beat ~3.3 s.
- **Palette (sampled from frames):** stage pure white #FFFFFF; type near-black #090C0B / #131313; single accent vivid green — hexagon fill #1DBC0A, pills #1FE106–#32D927, soft glow halo #E7FFE2 around green words/pills. Saturation ~0.03 outside the green.
- **Typography (measured):** hero sans headline cap height ~65 px = **5.1% of frame height** ("Attention", 720×1280); secondary headline ~59 px = 4.6% ("Trying to understand"); subline/small text ~41 px = 3.2% ("market."); pill text cap ~30–35 px ≈ 2.5%. Emphasis words switch to green italic serif in the same line. Centre-aligned, generous white space — never more than one idea per frame. Max ~3 words per hero line, ~19 chars per pill tag line.
- **Caption system:** there are NO burned-in captions/subtitles as a separate layer — the kinetic headline text IS the caption layer (do not count on-screen text as an overlay; it is the picture). Words type on / pop in word-timed to the voice; emphasis words change colour (black → green) as spoken. Small grey subline under hero lines carries the full sentence once (~3.2% of frame height).
- **Diagrams:** 3 flat green hexagons, ~250 px tall = 19.6% of frame height, 27.5% of frame width, white line icons inside (people+target / rocket+speedometer / money-bag+bar-chart), leader lines to small black labels above/below, black corner ticks on hexagon edges. Build in one by one ~1 s apart (7.0 / 8.4 / 10.0 s).
- **Pill tags:** 6 tags, alternating green-filled (white text) / white with black outline (black text); slide in from alternating sides ~1 s apart (14.0–19.0 s); all six stay up until ~21.1 s.
- **Motion:** type-on, slide-in, scale pops, clock-hand rotation, ring fill; slow drift of pale-green background rings. No camera moves (no camera at all). Transitions are hard graphic swaps / slide-ins, never fades or cross-dissolves.
- **Audio/voice:** voiceover only, f0 median 177.8 Hz, 76% of duration; tool leans TTS voice-over (to confirm — clean studio sound, no room tone). **NO music bed** (tool: music present=false; verified: voice gaps 2.5–4.0 s and 8.0–10.0 s measure −17/−15 dB mean — that energy is SFX, not music; end card 23.9–26.4 s is −31.3 dB mean with true silence 25.5–26.3 s). Loudness: integrated −14.22 LUFS, true peak +0.52 dBTP, LRA 4.3 LU (ffmpeg loudnorm on stems/original.wav); tool RMS −17.2 dBFS, peak −1.1 dBFS.
- **SFX: 16 total** (6 ding, 6 whoosh, 4 pop), all landing on text/pill entrances, none on a music beat (no music): ding 1.64 "Because" in, 3.47 "Your audience" in, 5.24/5.41 testimonial card text in, 6.56 countdown "14" in, 8.39 "Losing momentum" in; pop 7.05 "Losing prospects" hexagon in, 7.98 hexagon build, 9.61 (unanchored), 24.59 end-card logo pop; whoosh 8.19, 10.05 "Losing opportunities" in, 14.51 "Sharper" in, 15.60 "More intentional" in, 17.58 "They accelerate understanding" in, 19.03 "They make decisions feel effortless" in. Rule: one SFX per element entrance, ding for text, whoosh for pill slide-ins, pop for diagrams/logo.
- **Colour grade:** none — flat high-key white, no grain, no vignette, no shadows except a soft drop shadow under the clock hand and the green glow halo.
- **B-roll:** none. Only embedded stills: 3 tiny circular testimonial avatar photos (~5–6 s, origin to confirm: stock vs AI portrait undecidable at this size). Everything else is code-rendered vector.
- **Defects worth noting (do NOT copy):** the first pill tag reads "They're cleare." — a typo in the source (extra "e"); the voice says "clearer". The diagonal "divyansh.fx" watermark is visible during the clock scene (~2–3 s). OCR of the tool misreads animated type-on fragments ("ying to", "14", "ppp", "daa") — those are mid-animation frames, not real text.

## Uncertainty (what could not be settled)

- Voice: human vs TTS — tool leans TTS (43% TTS / 43% human recording); f0 median 177.8 Hz, gender uncertain. **To confirm:** needs a listening check against a known TTS voice or the creator's other videos.
- Testimonial avatars: stock photo vs AI portrait — undecidable at ~60 px diameter. **To confirm:** reverse-image search or the creator's source files.
- Exact font: grotesque sans + italic serif pairing, not identified (no font ID tool run). Closest rebuild: Inter/Archivo Bold for sans + Playfair Display Italic for the green serif emphasis. **To confirm** by font matching.
- Music: none detected by two independent checks (tool classifier + per-segment volumedetect); a very quiet bed under the voice cannot be 100% excluded, but the gaps contain only SFX-level energy. Treated as no music.

## Provenance / how this report was made

- rea-video tools-only mode (no VLM, no API keys): first `decompose` run was OOM-killed (exit 137) during voice-separation while 5 sibling rea-video jobs ran in parallel on a 7.7 GB machine; retried with `--no-stems` and completed exit 0. Stems folder therefore holds only `original.wav` (saved from the first run); vocals/music separation was skipped, not failed silently.
- Visual review: agent viewed storyboard.jpg + shot_001.jpg/strip/elements + all 26 frames at 1 fps; review merged via `apply-review --by spideyyy-agent` (1/1 shots); confidence 0.732 → **0.887**; shot code_render 0.89.
- Manual verification: Whisper tiny transcript (~/whispenv), ffmpeg loudnorm + volumedetect per segment, PIL pixel measurements (type heights, hexagon size, green samples #1DBC0A).

---
# Video breakdown: 496ac0e52c3d533eaf21257f1ffb2cffca02d7932e893f96f9b69ff25beb612c.mp4

**Verdict**: code / template render 100%; audio: voice + 16 sound effects; packaging: 10 subtitle lines, 15 sound effects land on text / sticker pops

- 26.367s · 720×1280 · 30.0fps · 9:16; 1 shots, 26.37s average; transitions: —
- Confidence (duration-weighted) 89%; decided by: deterministic forensics + agent image review; spideyyy-agent reviewed 1/1 shots by eye; merged into the verdict
- Remake: code render / screen capture 1 shot → 1 code project (see “Remake plan”)
- ⚠️ 1 open questions, see “Open questions” first: voice source to confirm: leaning to confirm (43%)

<!--mix-->

| Base picture | Duration | Share |
|---|---|---|
| code / template render | 26.37s | 100% |

![storyboard](storyboard.jpg)

## Content and structure

- No whole-video summary (needs the VLM or an agent watching the full video); subtitle text is under “Packaging layer”

## Cast, scenes and props

For the remake, give every character one reference image (`@image`) used across all generation units and copy the look below into the first-frame prompts, so the character stays the same from shot to shot.

| Id | Name | Kind | Look | Role | Voice | Shots |
|---|---|---|---|---|---|---|
| A | Narrator (voiceover only) | other | Never seen on screen | Narrates the full script in 5 phrases, 0-23.9s | Single voiceover, f0 median 177.8 Hz per tool analysis; tool leans TTS voice-ove | — |

**Scenes**

| Scene | Where | When | Set / light | Shots |
|---|---|---|---|---|
| S1 | White stage, centre frame | 0.0-1.3s | Hero headline 'Attention is expensive', 'expensive' green italic serif, pale-green ring arcs top-left/bottom-right | — |
| S2 | White stage, giant clock face | 1.3-3.5s | Oversized clock arc (green line, tick marks, black ornate hand sweeping), "Because every second..." with "every second" in green script; small grey subline below | — |
| S3 | White stage, audience icons | 3.5-4.5s | 'Your audience spends' with 5 person icons (centre black in green focus brackets, others green, outer two blurred), green corner brackets framing the scene | — |
| S4 | White stage, testimonial cards | 4.5-6.5s | 'Trying to understand' hero line over 3 floating white 5-star review cards (Sarah K. / James T. / Priya S.) and giant pale-green '???' | — |
| S5 | White stage, countdown ring | 6.5-7.5s | Circular progress ring filling green around a giant '10', caption 'Is a second' typing in below | — |
| S6 | White stage, hexagon diagram | 7.5-11.5s | Three green hexagons with white line icons and leader-line labels build in sequence: Losing prospects / Losing momentum / Losing opportunities | — |
| S7 | White stage, punchline words + pill tags | 11.5-21.5s | Single-word punchlines ('market.' green, "Aren't louder." italic serif) then 6 pill tags slide in one by one, alternating green-filled / white-outlined, over drifting pale-green rings | — |
| S8 | White stage, closing line + end card | 21.5-26.4s | "Because clarity isn't an advantage. It's leverage." with a hand-drawn green ellipse circling "It's leverage."; then black 'divyansh.fx_' logo end card on white | — |

**Props / products / logos**

- Green hexagon diagram (x3): Flat green hexagons ~250px tall with white line icons: people+target, rocket+speedometer, money-bag+bar-chart. Black corner ticks on hexagon edges.
- Pill tags (x6): Alternating green-filled (white text) / white with black outline (black text); slide in from alternating sides, ~1s apart, 14.0-19.0s; all six stay up until ~21
- Giant clock + countdown ring: Clock arc with green progress line and tick marks (1.3-3.5s); countdown ring filling green around "10" (6.5-7.5s).
- Testimonial cards (x3): White rounded cards with avatar, name, role, quote, green 5-star 5.00. Sarah K. (Marketing Director, Brightwell), James T. (Founder, StartBase), Priya S. (Produ

## Sound

![audio](audio.png)

- loudness -17.2 dBFS, peak -1.1 dBFS
- Sources: Video type: voice-over / talking head + music → voice: TTS voice-over (leaning, to confirm); SFX: added in post from an SFX library / editor (leaning, to confirm)

**Voice**

- 76% of the duration; pitch about 177.8Hz (gender unclear)
- Source: to confirm (tts 43%, human_recording 43%, ai_video_native 14%)
- Remake: capsule-cinema DoubaoTTSTool / UniversalTTSTool (or a MiniMax cloned voice); use duration-controlled TTS when it must fit the original time window

**Music**

- No sustained music bed detected

**Sound effects** (16)

<details><summary>all 16 sound effects</summary>

| Time | Type | Description | On screen | Basis |
|---|---|---|---|---|
| 1.64s | ding | text label "Because" appears | text label "Because" appears | deterministic_anchored |
| 3.47s | ding | — | text label "Your audience" appears | signal candidate (low confidence) |
| 5.24s | ding | text label "Weloved the desg" appears | text label "Weloved the desg" appears | deterministic_anchored |
| 5.41s | ding | text label "SarahK. at Brigh" appears | text label "product actually" appears | deterministic_anchored |
| 6.56s | ding | text label "Is a second" appears | subtitle "14" appears | deterministic_anchored |
| 7.05s | pop | text label "Losing prospects" appears | text label "Losing prospects" appears | deterministic_anchored |
| 7.98s | pop | text label "ppp" appears | text label "ppp" appears | deterministic_anchored |
| 8.19s | whoosh | — | text label "ppp" appears | signal candidate (low confidence) |
| 8.39s | ding | — | text label "Losing momentum" appears | signal candidate (low confidence) |
| 9.61s | pop | — | — | signal candidate (low confidence) |
| 10.05s | whoosh | text label "Losing opportuni" appears | text label "Losing opportuni" appears | deterministic_anchored |
| 14.51s | whoosh | text label "Sharper" appears | text label "Sharper" appears | deterministic_anchored |
| 15.60s | whoosh | text label "More intentional" appears | text label "More intentional" appears | deterministic_anchored |
| 17.58s | whoosh | text label "They accelerate " appears | text label "They accelerate " appears | deterministic_anchored |
| 19.03s | whoosh | text label "wmake decisi" appears | text label "wmake decisi" appears | deterministic_anchored |
| 24.59s | pop | — | subtitle "X" appears | signal candidate (low confidence) |

</details>

- Source: added in post from an SFX library / editor (library_editor 57%, ai_native 29%, live_sync 14%)
- Remake: Place by timestamp: capsule-cinema SoundEffectsTool / an SFX library, or synthesise procedurally like the plush recipe (pitched to the music key)

## Camera, lighting and editing

- Visual style: Faceless B2B motion-graphics explainer; no on-screen people, no characters, no faces except three tiny testimonial avatars. Voiceover-only narration.
- Editing: 0.0 cuts per minute, 26.37s average shot; no live-action shots

- Note: lighting ratio, soft / hard, colour temperature and shot size are measured on the subject's pixels (the face when there is one, otherwise the in-focus region, which is an estimate); platform transcodes crush the shadows, so hardness and fill read conservative; camera angle, light source, catchlight and rim light follow the image readers. Where measurement and readers disagree, both are listed.

## Packaging layer (subtitles / styled text / stickers / sound-effect hits)

- 10 subtitle lines (middle, up to 1 rows): black text, line height 5.6%; entrance: hard in×5, fade in×2, type-on×1; keywords change colour as they are spoken; bounce / colour-change motion inside lines
- styled text ×2 (green fill, thick outline): "★★★★★5.00", "★★★★★5.00"
- text label ×39 (4 of them follow an object): "Because", "Becauseeveryse", "message", "Your audience", "Your audience ", "deciding ifyou" …
- SFX hits on: text label in ×13, subtitle in ×2
- Exports: `packaging/subtitles.srt`, `packaging/overlays.ass`, `packaging/timeline.json` (SRT is the subtitle timeline; ASS carries colour, outline, position and entrance animation, swap in the original font; timeline.json is the full timeline)

| Time | Kind | Text | Style | In / out | SFX |
|---|---|---|---|---|---|
| 0.00–1.30s | subtitle | Attention is expensive | black text, keywords highlighted in green, line height 5.8% (about 74px) | hard out | — |
| 4.00–4.10s | subtitle | ying to | grey text, line height 5.9% (about 75px) | hard in / hard out | — |
| 4.50–5.90s | subtitle | Trying to understand | black text, line height 5.2% (about 66px) | hard in / hard out | — |
| 6.50–6.60s | subtitle | 14 | grey text, black outline, line height 8.7% (about 111px) | hard in / hard out | ding |
| 11.80–12.60s | subtitle · follows an object | market. | green text, green outline, line height 4.0% (about 51px) | fade in / hard out | — |
| 13.00–13.80s | subtitle · follows an object | Aren'tloud | black text, line height 5.3% (about 68px) | fade in / hard out | — |
| 21.50–23.20s | subtitle · follows an object | Because clarity isn't an advantage | black text, line height 3.6% (about 46px) | type-on / hard out | — |
| 23.50–24.30s | subtitle | antage It's leverage. | grey text, keywords highlighted in black, line height 6.2% (about 79px) | hard out | — |
| 24.50–26.40s | subtitle | X | black text, line height 6.8% (about 87px) | hard in (bounces / changes colour midway) | pop |
| 24.50–26.40s | subtitle | divyansh.fx_ | black text, line height 2.8% (about 36px) | hard in (bounces / changes colour midway) | — |

Remake: burn subtitles and styled text in with `packaging/overlays.ass` (ffmpeg -vf ass=overlays.ass), or rebuild them from timeline.json in CapCut / Remotion; stickers and GIFs need matching assets (meme / GIF libraries), crops are under packaging/.

## Remake plan

**code render / screen capture 1 shot → 1 code project**

### Code composition

One Remotion / HTML project rebuilt from the text tracks and layout (text and UI are 100% controllable; changing copy is a data change). An LLM can write this project directly.

- Part 1: shots #1 (0.0–26.4s)

Remake assets (all in the report folder; hand them over together with the data below to whoever writes the code, or to an LLM):
- `shots/shot_XXX_first.jpg` / `_last.jpg`: first / last frame of each shot at full size, for layout, type size and margins
- `shots/shot_XXX_strip.jpg`: key frames about every 0.5 s, to follow the animation
- `shots/shot_XXX_elements.jpg` and `_el_NN.jpg` / `_st_NN.jpg` / `_ly_NN.jpg`: full-size crop of every element once settled, numbered as in the motion timeline; redraw shapes from them, cut out icons, logos and illustrations that cannot be redrawn
- `packaging/overlays.ass`, `packaging/timeline.json`: timing, position and colour of the text

How to build the pictures (by the measured picture type):
- UI / document: HTML / CSS cards and layout matched to the frame (radius, shadow, type sizes), elements enter with spring(); a real UI can be screen-recorded

| Shot | Time | Build | Picture | Camera | Colours | On-screen text |
|---|---|---|---|---|---|---|
| #1 | 0.0–26.4s | UI / document | One continuous 26.4s code/template motion-graphics explainer, 720x1280 9:16, white stage + single bright-green accent, no camera, no people on screen, voiceover only. Beats: (0.0-1.3s) hero 'Attention is expensive' with 'expensive' in green italic serif; (1.3-3.5s) giant clock face, black hand sweeps, 'Because every second your audience spends trying to understand your message' with 'every second' in green script; (3.5-4.5s) 'Your audience spends' with five person icons, centre one black in a focus frame; (4.5-6.5s) 'Trying to understand' over three floating 5-star testimonial cards (Sarah K. / James T. / Priya S.) with giant pale-green '???' behind; (6.5-7.5s) countdown ring filling green around a big '10', 'Is a second'; (7.5-11.5s) three green hexagons build in one by one with leader-line labels 'Losing prospects' (people/target icon), 'Losing momentum' (rocket/speedometer icon), 'Losing opportunities' (money-bag/chart icon); (11.5-14.5s) single-word punchlines 'The brands leading the market.' ('market.' green) then "Aren't louder." in black italic serif; (14.5-21.5s) six pill tags slide in one by one, alternating green-filled / white-outlined: "They're cleare." [sic], 'Sharper', 'More intentional', 'They remove friction', 'They accelerate understanding', 'They make decisions feel effortless', over drifting pale-green rings; (21.5-24.5s) 'Because clarity isn't an advantage. It's leverage.' with a hand-drawn green ellipse circling 'It's leverage.'; (24.5-26.4s) end card: black 'divyansh.fx_' logo on white. | static | ground #fcfdff ·  | confused about how it works and / Losing prospects / Losing momentum |

Per-shot motion timeline (measured: positions in % of frame width / height, colours sampled once the element settles; read together with the key-frame strip)

<details><summary>Motion #1 0.0–26.4s · 2 events</summary>

![#1 0.0–26.4s](shots/shot_001_strip.jpg)

- Ground #fcfdff; other main colours —
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#1 0.0–26.4s](shots/shot_001_elements.jpg)

1. 13.93–19.40s · middle (x 0%–100%, y 0%–96%) · appears, slides upward, ease-in-out · #e9f7e7 · text “Attention / Attention is exp / Attention is expensive” · [crop](shots/shot_001_el_01.jpg)
2. 26.13–26.33s · middle (x 40%–60%, y 45%–54%) · disappears, linear · #747275 · text “Attention / Attention is exp / Attention is expensive” · [crop](shots/shot_001_el_02.jpg)

</details>

## Shot list

| # | Time | Length | Base picture | Material | Overlays | Camera | Picture | Remake |
|---|---|---|---|---|---|---|---|---|
| 1 | 00:00.000 | 26.37s | code / template render 89% | rendered by the creator | — | static | One continuous 26.4s code/template motio… | code render · Part 1 |

## Open questions

- voice source to confirm: leaning to confirm (43%)

## Appendix

### Shot by shot

Evidence, probabilities, text tracks and prompts per shot. Folded by default.

<details><summary>#1 00:00.000–00:26.367 · code / template render</summary>

![shot_001](shots/shot_001.jpg)

- Probabilities: code / template render 84%, screen recording / screenshot 7%, 2D animation 2%（fused_agent）
- Material: rendered by the creator
- Motion beats within the shot: 11.00s, 19.10s
- OCR reads 5 lines of small text: the frame holds a UI / document screenshot
- Rendered texture: 87% flat colour blocks, 95% of pixels use only 2 colours, 50% axis-aligned edges
- 96% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- Nearly colourless frame (saturation 0.03) with only 2 colours: a flat UI / document picture, not a shaded 3D render
- [spideyyy-agent review] Single continuous 26.37s shot, zero hard cuts; every scene change is an in-frame graphic swap / wipe / slide, never a camera cut.
- [spideyyy-agent review] Pure-white #FFFFFF stage for the whole video; one vivid green accent sampled #1DBC0A (hexagon fill), soft light-green glow halo around pills and green words.
- [spideyyy-agent review] Geometrically perfect flat vector shapes: three green hexagons (~250px tall, 19.6% of frame height) with white line icons, perfect circles (clock arc, countdown ring), pill tags with exact corner radii.
- [spideyyy-agent review] Zero camera evidence: no sensor noise, no texture, no motion blur, no depth of field, no perspective, no lighting falloff; background pixels frozen except the animated element itself.
- Picture: One continuous 26.4s code/template motion-graphics explainer, 720x1280 9:16, white stage + single bright-green accent, no camera, no people on screen, voiceover only. Beats: (0.0-1.3s) hero 'Attention is expensive' with 'expensive' in green italic serif; (1.3-3.5s) giant clock face, black hand sweeps, 'Because every second your audience spends trying to understand your message' with 'every second' in green script; (3.5-4.5s) 'Your audience spends' with five person icons, centre one black in a focus frame; (4.5-6.5s) 'Trying to understand' over three floating 5-star testimonial cards (Sarah K. / James T. / Priya S.) with giant pale-green '???' behind; (6.5-7.5s) countdown ring filling green around a big '10', 'Is a second'; (7.5-11.5s) three green hexagons build in one by one with leader-line labels 'Losing prospects' (people/target icon), 'Losing momentum' (rocket/speedometer icon), 'Losing opportunities' (money-bag/chart icon); (11.5-14.5s) single-word punchlines 'The brands leading the market.' ('market.' green) then "Aren't louder." in black italic serif; (14.5-21.5s) six pill tags slide in one by one, alternating green-filled / white-outlined: "They're cleare." [sic], 'Sharper', 'More intentional', 'They remove friction', 'They accelerate understanding', 'They make decisions feel effortless', over drifting pale-green rings; (21.5-24.5s) 'Because clarity isn't an advantage. It's leverage.' with a hand-drawn green ellipse circling 'It's leverage.'; (24.5-26.4s) end card: black 'divyansh.fx_' logo on white.
- Text track (text in the picture/bottom): Because / every / everysecond / Becauseeverysecondyouraudience
- Text track (text in the picture/bottom): Becauseeverysecond youraudience / spendstrying tounderstand your / message / Is a s
- Text track (text in the picture/bottom): confused about how it works and
- Text track (text in the picture/middle): Attention / Attention is exp / Attention is expensive / ying to
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

### Notes

- Deterministic forensics is reliable on motion, whole-frame pan/zoom, rendered texture and 24→30 fps conversion; telling live action from AI from 3D relies on the VLM and human review.
- Platform transcoding usually strips metadata; missing metadata proves nothing.
- The full data is in `breakdown.json`; agents read the compact view with `rea-video summary`.
