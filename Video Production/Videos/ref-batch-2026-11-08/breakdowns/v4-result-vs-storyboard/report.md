# Video breakdown: 39415c00cad10eda755a02c19b9e6da5ad526307137b822811444d07eed8f935.mp4

**Verdict**: code / template render 100%; audio: voice + 3 sound effects; packaging: 10 subtitle lines, 2 sound effects land on text / sticker pops

- 6.067s · 720×1280 · 30.0fps · 9:16; 1 shots, 6.07s average; transitions: —
- Confidence (duration-weighted) 88%; decided by: deterministic forensics + agent image review; spideyyy-agent reviewed 1/1 shots by eye; merged into the verdict
- Remake: code render / screen capture 1 shot → 1 code project (see “Remake plan”)
- ⚠️ 1 open questions, see “Open questions” first: voice source to confirm: leaning to confirm (43%)

<!--mix-->

| Base picture | Duration | Share |
|---|---|---|
| code / template render | 6.07s | 100% |

![storyboard](storyboard.jpg)

## Content and structure

- No whole-video summary (needs the VLM or an agent watching the full video); subtitle text is under “Packaging layer”

## Cast, scenes and props

- No cast extracted (needs the VLM whole-video pass, or an agent filling top-level `cast` in `review_answers.json`)

**Scenes**

| Scene | Where | When | Set / light | Shots |
|---|---|---|---|---|
| S1 | Result card (top) + Storyboard card (bottom), grey studio ground | 0.0-2.6s | Giant 'your br[brain]in' wordmark; Result in grey-to-black sans with real brain photo, Storyboard as black hand-drawn sketch with 'brain image' annotation | — |
| S2 | Same two cards, same ground | 2.6-6.07s | Brain diagram: Result = photo brain, three sections fill dusty-rose pink one by one with leader-line labels; Storyboard = line sketch of the same divided brain | — |

**Props / products / logos**

- brain photograph: Still asset; grey in beat 1, pink-sectioned in beat 2. Origin to confirm (stock / 3D / AI image).
- hand-drawn storyboard sketch: Static reference drawing; specifies layout, copy and sectioning, not timing or colour.

## Sound

![audio](audio.png)

- loudness -16.5 dBFS, peak -0.8 dBFS
- Sources: Video type: voice-over / talking head + music → voice: TTS voice-over (leaning, to confirm); SFX: added in post from an SFX library / editor (leaning, to confirm)

**Voice**

- 49% of the duration; pitch about 117.3Hz (male-leaning)
- Source: to confirm (tts 43%, human_recording 43%, ai_video_native 14%)
- Remake: capsule-cinema DoubaoTTSTool / UniversalTTSTool (or a MiniMax cloned voice); use duration-controlled TTS when it must fit the original time window

**Music**

- No sustained music bed detected

**Sound effects** (3)

| Time | Type | Description | On screen | Basis |
|---|---|---|---|---|
| 2.08s | ding | text label "addicted" appears | text label "addicted" appears | deterministic_anchored |
| 4.19s | pop | — | text label "endless scrolls" appears | signal candidate (low confidence) |
| 5.31s | pop | — | — | signal candidate (low confidence) |

- Source: added in post from an SFX library / editor (library_editor 57%, ai_native 29%, live_sync 14%)
- Remake: Place by timestamp: capsule-cinema SoundEffectsTool / an SFX library, or synthesise procedurally like the plush recipe (pitched to the music key)

## Camera, lighting and editing

- Visual style: Flat motion-graphics process demo; no people, no faces, no live footage. Serif labels + giant sans wordmark + hand-drawn sketch vs photographic result.
- Editing: 0.0 cuts per minute, 6.07s average shot; no live-action shots

- Note: lighting ratio, soft / hard, colour temperature and shot size are measured on the subject's pixels (the face when there is one, otherwise the in-focus region, which is an estimate); platform transcodes crush the shadows, so hardness and fill read conservative; camera angle, light source, catchlight and rim light follow the image readers. Where measurement and readers disagree, both are listed.

## Packaging layer (subtitles / styled text / stickers / sound-effect hits)

- 10 subtitle lines (bottom/middle, up to 2 rows): white text, line height 2.0%; entrance: type-on×3
- title ×1: "Result"
- text label ×8: "in", "br", "Storyboard", "in", "br", "addicted" …
- SFX hits on: text label in ×2
- Exports: `packaging/subtitles.srt`, `packaging/overlays.ass`, `packaging/timeline.json` (SRT is the subtitle timeline; ASS carries colour, outline, position and entrance animation, swap in the original font; timeline.json is the full timeline)

| Time | Kind | Text | Style | In / out | SFX |
|---|---|---|---|---|---|
| 0.00–2.50s | subtitle | your | white text, line height 2.0% (about 26px) | hard out | — |
| 0.00–2.50s | subtitle | your | white text, line height 2.0% (about 26px) | — | — |
| 0.00–2.50s | subtitle | brainimage | white text, keywords highlighted in grey, line height 2.0% (about 26px) | — | — |
| 0.00–2.50s | subtitle | is notbrokenit's just | white text, line height 2.0% (about 26px) | — | — |
| 0.50–2.10s | subtitle · follows an object | is not broken. it's just | black text, line height 2.0% (about 26px) | type-on / hard out | — |
| 2.50–6.10s | subtitle | quick hits | white text, line height 2.4% (about 31px) | — | — |
| 2.50–6.10s | subtitle | endless ⏎ scrolls | white text, line height 2.0% (about 25px) | — | — |
| 2.50–6.10s | subtitle | noise | white text, line height 1.9% (about 24px) | — | — |
| 3.00–6.10s | subtitle | quick hits | black text, line height 2.6% (about 33px) | type-on | — |
| 5.00–6.10s | subtitle | noise | black text, line height 2.0% (about 25px) | type-on | — |

Remake: burn subtitles and styled text in with `packaging/overlays.ass` (ffmpeg -vf ass=overlays.ass), or rebuild them from timeline.json in CapCut / Remotion; stickers and GIFs need matching assets (meme / GIF libraries), crops are under packaging/.

## Remake plan

**code render / screen capture 1 shot → 1 code project**

### Code composition

One Remotion / HTML project rebuilt from the text tracks and layout (text and UI are 100% controllable; changing copy is a data change). An LLM can write this project directly.

- Part 1: shots #1 (0.0–6.1s)

Remake assets (all in the report folder; hand them over together with the data below to whoever writes the code, or to an LLM):
- `shots/shot_XXX_first.jpg` / `_last.jpg`: first / last frame of each shot at full size, for layout, type size and margins
- `shots/shot_XXX_strip.jpg`: key frames about every 0.5 s, to follow the animation
- `shots/shot_XXX_elements.jpg` and `_el_NN.jpg` / `_st_NN.jpg` / `_ly_NN.jpg`: full-size crop of every element once settled, numbered as in the motion timeline; redraw shapes from them, cut out icons, logos and illustrations that cannot be redrawn
- `packaging/overlays.ass`, `packaging/timeline.json`: timing, position and colour of the text

How to build the pictures (by the measured picture type):
- kinetic type: Word-by-word spring() entrances (offset + scale + opacity), highlight boxes on key words; match font, size and leading from the frame

| Shot | Time | Build | Picture | Camera | Colours | On-screen text |
|---|---|---|---|---|---|---|
| #1 | 0.0–6.1s | kinetic type | One continuous static 9:16 shot, split-screen comparison. TOP card labelled 'Result' (serif), BOTTOM card labelled 'Storyboard' (serif), both cream cards on a light-grey ground. Beat 1 (0.0-2.6s): wordmark 'your br[brain photo]in' — the brain photo replaces the letter 'a' in 'brain'; subline 'is not broken, it's just' types on, then 'addicted' pops in. The Storyboard card shows the same layout as a hand-drawn sketch, with 'brain image' written inside the sketched brain outline. Beat 2 (2.6-6.07s): hard swap to a brain diagram — Result shows a photo brain divided into three sections that colour in dusty-rose pink one by one with leader-line labels 'quick hits' (left), 'endless scrolls' (right), 'noise' (below); Storyboard shows the same diagram as a line sketch with the same three labels. Voiceover throughout: 'Your brain's not broken. It's just addicted. Addicted to quick hits, endless scrolls, and noise.' | static | ground #ccc9ca · #dedfe0 #fdfcf0 | Storyboard / Result |

Per-shot motion timeline (measured: positions in % of frame width / height, colours sampled once the element settles; read together with the key-frame strip)

<details><summary>Motion #1 0.0–6.1s · 1 events</summary>

![#1 0.0–6.1s](shots/shot_001_strip.jpg)

- Ground #ccc9ca; other main colours #dedfe0 #fdfcf0
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#1 0.0–6.1s](shots/shot_001_elements.jpg)

- S1. never moves: shape / text block · x 24%–31%, y 31%–36% · #fffdef · text “br” · [crop](shots/shot_001_st_01.jpg)
- S2. never moves: shape / text block · x 38%–51%, y 31%–37% · #fffdef · text “is not broken. it's just” · [crop](shots/shot_001_st_02.jpg)
- S3. never moves: shape / text block · x 29%–33%, y 62%–66% · #fffdef · text “br / quick hits” · [crop](shots/shot_001_st_03.jpg)
- S4. never moves: shape / text block · x 51%–56%, y 65%–66% · #fffdef · text “brainimage” · [crop](shots/shot_001_st_04.jpg)
- S5. never moves: shape / text block · x 58%–62%, y 68%–69% · #fffdef · [crop](shots/shot_001_st_05.jpg)
1. 2.60–2.67s · middle (x 24%–78%, y 57%–75%) · disappears, instant · #afaca4 · text “your / br / in” · [crop](shots/shot_001_el_01.jpg)

</details>

## Shot list

| # | Time | Length | Base picture | Material | Overlays | Camera | Picture | Remake |
|---|---|---|---|---|---|---|---|---|
| 1 | 00:00.000 | 6.07s | code / template render 88% | rendered by the creator | — | static | One continuous static 9:16 shot, split-s… | code render · Part 1 |

## Open questions

- voice source to confirm: leaning to confirm (43%)

## Appendix

### Shot by shot

Evidence, probabilities, text tracks and prompts per shot. Folded by default.

<details><summary>#1 00:00.000–00:06.067 · code / template render</summary>

![shot_001](shots/shot_001.jpg)

- Probabilities: code / template render 79%, 3D render 7%, screen recording / screenshot 6%（fused_agent）
- Material: rendered by the creator
- 90% of adjacent frames are exact duplicates, only local elements move (typical of template / motion-graphics animation, or a hold with local motion)
- Rendered texture: 84% flat colour blocks, 95% of pixels use only 5 colours, 46% axis-aligned edges
- 100% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- [spideyyy-agent review] Split-screen 2D motion-graphics composition: two flat cream cards on a static grey ground; 90% of adjacent frames are exact duplicates and 100% of background pixels never change, only local elements move
- [spideyyy-agent review] Typography is the picture: giant 'br/in' wordmark, serif 'Result'/'Storyboard' labels, type-on subline — all axis-aligned flat vector type, 95% of pixels use only 5 colours
- [spideyyy-agent review] The brain in the Result card is a STILL photo asset, not video: geometry perfectly stable across all frames, zero flicker/deformation, it only changes by colour-mask fills (grey -> pink sections); no camera motion, no Ken Burns, no motion blur
- [spideyyy-agent review] The Storyboard card is a hand-drawn sketch that never moves for the full 6.07s — it is the static reference, the Result card does all the moving
- [spideyyy-agent review] No sensor noise, no handheld shake, no depth-of-field breathing: nothing filmed; no AI-video artefacts (no boiling texture, no morphing) in the moving parts
- Picture: One continuous static 9:16 shot, split-screen comparison. TOP card labelled 'Result' (serif), BOTTOM card labelled 'Storyboard' (serif), both cream cards on a light-grey ground. Beat 1 (0.0-2.6s): wordmark 'your br[brain photo]in' — the brain photo replaces the letter 'a' in 'brain'; subline 'is not broken, it's just' types on, then 'addicted' pops in. The Storyboard card shows the same layout as a hand-drawn sketch, with 'brain image' written inside the sketched brain outline. Beat 2 (2.6-6.07s): hard swap to a brain diagram — Result shows a photo brain divided into three sections that colour in dusty-rose pink one by one with leader-line labels 'quick hits' (left), 'endless scrolls' (right), 'noise' (below); Storyboard shows the same diagram as a line sketch with the same three labels. Voiceover throughout: 'Your brain's not broken. It's just addicted. Addicted to quick hits, endless scrolls, and noise.'
- Text track (text in the picture/bottom): addicted / noise
- Text track (text in the picture/middle): your / br / in / quick
- Text track (text in the picture/middle): Storyboard
- Text track (text in the picture/middle): your / br / in / brainimage
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

### Notes

- Deterministic forensics is reliable on motion, whole-frame pan/zoom, rendered texture and 24→30 fps conversion; telling live action from AI from 3D relies on the VLM and human review.
- Platform transcoding usually strips metadata; missing metadata proves nothing.
- The full data is in `breakdown.json`; agents read the compact view with `rea-video summary`.

---

## Agent visual review — spideyyy-agent (added after apply-review)

### SINGLE BIGGEST STRENGTH: storytelling

The split-screen storyboard-vs-result comparison IS the story. In 6 seconds, with zero explanation, it shows the viewer the entire production method twice: sketch → polished frame for the wordmark (beat 1), then sketch → polished frame for the brain diagram (beat 2). The Storyboard card never moves — it is the "before" — while the Result card animates — the "after" — so the contrast itself proves the creator's craft and makes the viewer trust the planning behind the polish. Evidence: at 0.00s both cards already state the full idea (wordmark + sketch side by side); at ~2.6s the same mapping repeats for a second concept; the voiceover's two sentences map 1:1 onto the two beats. Runner-up: visuals — the brain photograph replacing the letter "a" in "brain" is a single-image idea that carries the whole hook.

### Structure / arc (seconds)

| Beat | Time | What happens |
|---|---|---|
| 1 — Wordmark | 0.0–2.6s | Result: giant "your br[🧠]in" fades grey → black; subline "is not broken, it's just" types on (~0.5–1.5s); "addicted" pops in ~2.0s with a ding. Storyboard: full hand-drawn sketch of the same layout, static, "brain image" annotated inside the sketched brain. |
| Swap | ~2.6s | Hard instant cut inside the single shot: wordmark disappears, brain diagram appears — lands on the repeated word "Addicted" (2.64s). |
| 2 — Brain diagram | 2.6–6.07s | Result: photo brain, three sections fill dusty-rose pink one by one with leader-line labels "quick hits" → "endless scrolls" → "noise". Storyboard: line sketch of the same divided brain, static, same three labels. |

No cuts in the edit (0 cuts/min, 1 continuous shot). The "edit" is two animated beats + one internal swap. No camera movement of any kind.

### Voiceover (transcribed with Whisper small, word timings)

> "Your brain's not broken. It's just addicted. Addicted to quick hits, endless scrolls, and noise." (0.0–5.7s, 16 words)

Word timings: Your 0.00–0.18 · brain's 0.18–0.56 · not 0.56–0.70 · broken. 0.70–1.06 · It's 1.40–1.56 · just 1.56–1.72 · addicted. 1.72–2.28 · Addicted 2.64–3.04 · to 3.04–3.20 · quick 3.20–3.44 · hits, 3.44–3.84 · endless 4.20–4.44 · scrolls, 4.44–5.28 · and 5.40–5.42 · noise. 5.42–5.74. Male-leaning voice, median pitch 117.3 Hz, -16.5 dBFS RMS, peak -0.8 dBFS. TTS vs human recording: **to confirm** — the tool splits 43% / 43% and the audio alone cannot settle it.

### Voice ↔ visual sync table

| Spoken word | Word time | Visual lands | Verdict |
|---|---|---|---|
| "brain's" | 0.18–0.56s | Wordmark already on screen at 0.00s in grey, turns black ~0.5s | On time (establishing frame) |
| "not broken" | 0.56–1.06s | "is not broken, it's just" types on ~0.5–1.5s | Word-timed ✓ |
| "addicted." | 1.72–2.28s | "addicted" pops in ~2.0s + ding SFX at 2.08s | On the word ✓ |
| "Addicted" | 2.64–3.04s | Beat swap at ~2.6s, brain diagram appears | On the word ✓ |
| "quick hits" | 3.20–3.84s | Label + pink left section visible by 3.03s | ~0.2s EARLY |
| "endless scrolls" | 4.20–5.28s | Label visible by ~3.54s; pop SFX at 4.19s | Label ~0.7s early; SFX exactly on "endless" ✓ |
| "noise" | 5.42–5.74s | "no" typing at ~4.55s, complete by ~5.06s; pop SFX at 5.31s | Label ~0.4–0.9s early; SFX 0.11s before the word |

Beat 1 sync is tight. Beat 2 labels lead the voice by 0.2–0.7s — the SFX, not the labels, are the on-beat anchors in beat 2. Against our own sync rule (visuals land exactly when the voice says them), beat 2 is a small, real miss worth fixing in a remake: hold each label + pink fill until its word starts.

### Storyboard → Result: what the sketch specifies vs what the result adds

What the sketch specifies (locked before production):
- Layout: two stacked cards, serif label centred above each, wordmark centred in the card.
- Copy: "your brain" / "is not broken, it's just addicted" and the three section labels "quick hits" / "endless scrolls" / "noise" with their positions (left / right / below) and leader lines.
- Composition trick: the brain sits where the "a" of "brain" goes; the brain is divided into exactly three sections.
- Asset note: "brain image" written inside the sketched brain outline — the sketch literally instructs which asset to drop in.

What the result adds (everything the sketch cannot show):
- The real asset: a photographic brain (grey in beat 1, pink-sectioned in beat 2).
- Colour: grey → black type fade, dusty-rose pink section fills (#d2a3a8–#e5bec1).
- Motion and timing: type-on subline, "addicted" pop, sequential section fills, the ~2.6s beat swap.
- Sound: voiceover + 1 ding + 2 pops.
- Framing: the serif "Result" / "Storyboard" labels that turn two cards into a before/after argument.

Lesson for planning a shot: a storyboard that locks layout + copy + sectioning + asset notes is enough — timing, colour, motion and sound are decided at the build stage, not in the sketch. The sketch's job here is to prove the idea works on paper before any asset is sourced.

### Typography — build rules (sizes as % of frame height, 1280px frame)

Measured from OCR bounding boxes (tool) + frame inspection:
- "Result" / "Storyboard" labels: **3.5–3.6%** (~45px), thin Didone-style serif, black, centred above each card.
- Giant wordmark "br" / "in": **9.8–10.2%** (~125–130px), bold-ish grotesque sans, black (Result) / hand-drawn marker (Storyboard). The brain photo sits between "br" and "in" at the same cap height.
- "your": **2.0%** (~26px), small sans, tucked above "br".
- "is not broken, it's just": **2.0%** (~26px), small sans, centred under the wordmark.
- "addicted": **4.1–4.2%** (~53px), sans, centred under the subline.
- Diagram labels "quick hits" / "endless scrolls" / "noise": **1.9–2.6%** (~24–33px), plain sans, black, with thin leader lines to the brain sections.
- No burned-in captions/subtitles: all text IS the picture (the tool's "10 subtitle lines" are OCR reads of this in-picture type, not a caption layer). No caption system to copy — the VO is carried entirely by on-screen type.

### Cut pacing

- 0 cuts, 1 shot, 6.07s average shot length, 0 cuts/min. Real pace = 2 beats in 6s (beat 1: 2.6s, beat 2: 3.5s), one hard internal swap at 2.6s. No transitions, no camera moves.

### Audio / music / SFX

- Voice: present, 49% of duration, male-leaning 117.3 Hz (TTS vs human: to confirm).
- Music: **none** — no music bed, no BPM, no key. The VO + SFX carry all the audio.
- SFX: **3 total** — ding at 2.08s (lands on "addicted" pop-in), pop at 4.19s (lands exactly on spoken "endless"), pop at 5.31s (0.11s before spoken "noise"). All three are post-production library SFX (leaning, to confirm). SFX rate: ~30/min.

### Colour grade

Near-monochrome, very bright: ground grey #dedfe0 (sampled #e0e0e0), cards warm cream #fdfcf0 / #feffef, type pure black, saturation 0.03, luma ~231, 95% of pixels use only 5 colours. Single accent: dusty-rose pink section fills (~#d2a3a8 avg, #e5bec1 median). No grade shifts between beats — the palette is identical in both cards; only the pink fill changes.

### Verdict (agent judgement)

**Code / template render** — 100% of duration, confidence 0.88 after visual review (tool deterministic 0.81 → 0.88; runner-up cg_3d 0.07). My judgement agrees with the tool: this is a 2D motion-graphics composition (Remotion / HTML+GSAP / AE template) built from flat vector cards + type + two still assets (brain photo, hand sketch). The brain is a still photo asset, not AI video — geometry is perfectly stable, zero flicker/deformation, it changes only by colour-mask fills. Its origin (stock photo vs 3D render vs AI image) is **undecidable from pixels alone — to confirm**; for a remake, source a real brain photo (stock) rather than generating one. No live action, no AI video, no 3D motion. Rebuild route: one Remotion/HTML project, 100% code — no generative model needed.

### Uncertainty / to confirm

- Brain photo origin: stock vs 3D render vs AI image — undecidable from pixels; needs the creator's source.
- Voice source: TTS vs human recording — 43% / 43% split; cannot be settled from the audio alone.
- Exact SFX identities: ding/pop types are the tool's low-confidence transient classification; library names unknown.
- Stems note: this run used `--no-stems` (the voice-separation step dies silently in this environment — two attempts ended after "separating stems" with no output and exit 0, most likely the ONNX model step failing under memory pressure from parallel batch runs). `stems/` therefore contains only `original.wav`; vocals/music separation was not produced. Audio analysis above (Whisper transcript + word timings + tool audio forensics) covers the voice and SFX without it.
