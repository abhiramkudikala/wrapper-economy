# Video breakdown: reel-DeUTOI7NJqz.mp4

**Verdict**: code / template render 100%; real material used: UI screenshot (21.1s); audio: voice + 106 sound effects; packaging: 123 subtitle lines, 44 sound effects land on text / sticker pops

- 158.533s · 1080×1920 · 30.0fps · 9:16; 9 shots, 17.61s average; transitions: dissolve×6, jump cut×2
- Confidence (duration-weighted) 92%; decided by: deterministic forensics + agent image review; spideyyy-agent reviewed 9/9 shots by eye; merged into the verdict
- Remake: code render / screen capture 9 shots → 1 code project (see “Remake plan”)
- ⚠️ 1 open questions, see “Open questions” first: voice source to confirm: leaning to confirm (43%)

## SINGLE biggest strength: THE DIAGRAM IS THE EXPLANATION — one machine per idea, held long enough to read

NOT a compilation: one coherent 158-second explainer, "What is Vector Database? How it works?" — and it breaks the 60-second reel rule on purpose. Only 3 cuts a minute, 17.6-second average shot, 9 long static holds. The motion is INSIDE the diagrams, not between them:

- **The hook is a lived humiliation:** an "API Engineer" resume, CTRL+F, "0 results. No results found! REJECTED." — then the AI shortlists the same resume in 1 second. The viewer has felt this exact screen. The hook is not a claim; it is a memory.
- **One machine per idea:** CTRL+F is a magnifying glass over a resume pile. Meaning is arrows in a space ("VECTOR = ARROW — same meaning, same direction; small angle"). Speed is a road map (HNSW = map zoom-in: Highways / Main roads / Street level, Hyderabad to Bangalore). The brute-force cost is one counter: "31 / 1,00,00,000". Each idea gets exactly one visual machine, and the machine does the explaining — the VO only narrates what the viewer already sees.
- **The chapter nav persists:** "01 CTRL+F · 02 MEANING · 03 SPEED · 04 INTERVIEW" sits at the top of every frame. A 158-second video stays navigable because the viewer always knows which chapter they are in — the same device as a textbook's running head.
- **The trick question + the catch:** "Is the Vector DB match...?" then "A vector DB for every project? No! Few thousand chunks: Postgres pgvector — ENOUGH. Don't over-engineer it." The video teaches the LIMIT of its own subject — that honesty is what makes the viewer trust the rest of it.
- **The closer is a single line:** "BOTTOM LINE: Speed → roads." One sentence that compresses the whole 158 seconds. Then "Preparing for AI interviews? SHARE / Send."

Why this wins: this is the explainer-video skill's ideal form — ELI5, diagram-first, long enough to actually teach. It is the direct model for our AI-concept explainers (MoE, attention, KV cache, and now vector DBs / RAG): a paper stage, a serif voice, one machine per idea, chapters on screen, a trick question, and a bottom line. The steal is the discipline: never cut when a diagram can move instead.

**Flag:** this is a 158s long explainer, not a 60s reel — it works because the chapter nav + one-machine-per-idea hold attention across the length. Do not imitate the length without imitating the structure.

<!--mix-->
<!--mix-->

| Base picture | Duration | Share |
|---|---|---|
| code / template render | 158.53s | 100% |

![storyboard](storyboard.jpg)

## Content and structure

- No whole-video summary (needs the VLM or an agent watching the full video); subtitle text is under “Packaging layer”

## Cast, scenes and props

For the remake, give every character one reference image (`@image`) used across all generation units and copy the look below into the first-frame prompts, so the character stays the same from shot to shot.

| Id | Name | Kind | Look | Role | Voice | Shots |
|---|---|---|---|---|---|---|
| A | Narrator (male voice-over) | person | voice only, never seen | walks the interview question: CTRL+F fails, meaning becomes vectors, HNSW is a m | male, calm, teacher pace | — |
| B | Creator (photo only) | person | real photo, moustache, maroon shirt, arms crossed, inside a phone frame (shot 2 only) | the face of the channel, shown once | — | — |

**Scenes**

| Scene | Where | When | Set / light | Shots |
|---|---|---|---|---|
| S1 | Cream paper stage (no real location) | present | warm cream #F5EBDD, black serif display, mono grey labels, orange/red accents, chapter nav top: 01 CTRL+F / 02 MEANING / 03 SPEED / 04 INTERVIEW | — |

**Props / products / logos**

- API Engineer resume + REJECTED stamp: hook object: CTRL+F finds 0 results; AI shortlists in 1 sec
- Meaning-space arrow diagram: VECTOR = ARROW; same meaning same direction; small angle
- HNSW road map (Hyderabad to Bangalore): highways / main roads / street level = the 3 layers
- Brute-force cost counter 31 / 1,00,00,000: the speed problem as one number

## Sound

![audio](audio.png)

- loudness -16.8 dBFS, peak -2.5 dBFS; each clip carries its own sound (background jumps 26.2dB at cuts vs 8.7dB within shots)
- Sources: Video type: voice-over / talking head + music → voice: TTS voice-over (leaning, to confirm); SFX: added in post from an SFX library / editor (leaning, to confirm)

**Voice**

- 55% of the duration; pitch about 175.0Hz (gender unclear); sung
- Source: to confirm (tts 43%, human_recording 43%, ai_video_native 14%)
- Remake: capsule-cinema DoubaoTTSTool / UniversalTTSTool (or a MiniMax cloned voice); use duration-controlled TTS when it must fit the original time window

**Music**

- No sustained music bed detected

**Sound effects** (106)

<details><summary>all 60 sound effects</summary>

| Time | Type | Description | On screen | Basis |
|---|---|---|---|---|
| 0.14s | whoosh | — | subtitle "AI INTERVIEW PRE" appears | signal candidate (low confidence) |
| 5.05s | pop | — | — | signal candidate (low confidence) |
| 5.25s | ding | — | subtitle "0results" appears | signal candidate (low confidence) |
| 5.36s | pop | — | subtitle "0results" appears | signal candidate (low confidence) |
| 12.53s | ding | — | — | signal candidate (low confidence) |
| 12.88s | ding | — | — | signal candidate (low confidence) |
| 16.51s | pop | — | — | signal candidate (low confidence) |
| 17.18s | ding | — | subtitle "mb" appears | signal candidate (low confidence) |
| 17.98s | hit | — | — | signal candidate (low confidence) |
| 23.79s | whoosh | — | subtitle "RESUME" appears | signal candidate (low confidence) |
| 24.76s | whoosh | — | — | signal candidate (low confidence) |
| 25.45s | whoosh | — | subtitle "SHORTLISTED" appears | signal candidate (low confidence) |
| 27.25s | pop | — | subtitle "BOT" appears | signal candidate (low confidence) |
| 27.47s | pop | — | — | signal candidate (low confidence) |
| 28.25s | hit | — | subtitle "SHORTLISTED" appears | signal candidate (low confidence) |
| 28.54s | pop | — | — | signal candidate (low confidence) |
| 28.68s | pop | — | subtitle "or" appears | signal candidate (low confidence) |
| 32.96s | ding | text label "RAG√" appears | text label "RAG√" appears | deterministic_anchored |
| 33.89s | pop | — | — | signal candidate (low confidence) |
| 34.80s | ding | text label "*WHAT" appears | subtitle "VECTORDB-01CTRL+" appears | deterministic_anchored |
| 35.09s | pop | text label "Most people: cle" appears | text label "Most people: cle" appears | deterministic_anchored |
| 39.62s | ding | — | — | signal candidate (low confidence) |
| 40.72s | ding | text label "REST" appears | text label "REST" appears | deterministic_anchored |
| 40.84s | pop | text label "GRAPH" appears | text label "GRAPH" appears | deterministic_anchored |
| 41.48s | pop | text label "BACKEND" appears | text label "LLM" appears | deterministic_anchored |
| 42.96s | pop | text label "GO" appears | subtitle "API Engineer" appears | deterministic_anchored |
| 43.51s | whoosh | text label "d11H" appears | text label "API Engineer" appears | deterministic_anchored |
| 44.21s | whoosh | — | — | signal candidate (low confidence) |
| 44.93s | ding | — | — | signal candidate (low confidence) |
| 45.06s | whoosh | — | — | signal candidate (low confidence) |
| 46.02s | ding | text label "Normal database?" appears | text label "Normal database?" appears | deterministic_anchored |
| 46.24s | ding | — | subtitle "SQL" appears | signal candidate (low confidence) |
| 51.63s | ding | text label "*VECTORDATABASE" appears | text label "*VECTORDATABASE" appears | deterministic_anchored |
| 53.87s | pop | — | — | signal candidate (low confidence) |
| 56.11s | whoosh | text label "APIENGINEER" appears | text label "APIENGINEER" appears | deterministic_anchored |
| 58.12s | ding | — | — | signal candidate (low confidence) |
| 58.50s | pop | — | — | signal candidate (low confidence) |
| 60.69s | ding | — | subtitle "*VECTOR=ARROW" appears | signal candidate (low confidence) |
| 61.07s | pop | — | — | signal candidate (low confidence) |
| 61.17s | hit | — | — | signal candidate (low confidence) |
| 64.28s | pop | — | subtitle "Samemeaning→same" appears | signal candidate (low confidence) |
| 66.44s | ding | — | — | signal candidate (low confidence) |
| 66.71s | ding | — | — | signal candidate (low confidence) |
| 66.84s | pop | — | — | signal candidate (low confidence) |
| 68.15s | pop | — | — | signal candidate (low confidence) |
| 68.25s | hit | — | — | signal candidate (low confidence) |
| 69.23s | pop | — | — | signal candidate (low confidence) |
| 72.62s | pop | — | — | signal candidate (low confidence) |
| 72.77s | pop | — | — | signal candidate (low confidence) |
| 76.00s | pop | styled text "Cosine Similarit" appears | styled text "Cosine Similarit" appears | deterministic_anchored |
| 77.03s | pop | — | — | signal candidate (low confidence) |
| 77.24s | typing | — | — | signal candidate (low confidence) |
| 77.67s | ding | — | — | signal candidate (low confidence) |
| 77.82s | ding | — | — | signal candidate (low confidence) |
| 78.45s | pop | — | — | signal candidate (low confidence) |
| 78.94s | pop | — | — | signal candidate (low confidence) |
| 79.22s | pop | — | — | signal candidate (low confidence) |
| 80.56s | ding | — | — | signal candidate (low confidence) |
| 80.86s | pop | — | subtitle "Speed?" appears | signal candidate (low confidence) |
| 81.37s | ding | — | — | signal candidate (low confidence) |

</details>

- Source: added in post from an SFX library / editor (library_editor 57%, ai_native 29%, live_sync 14%)
- Remake: Place by timestamp: capsule-cinema SoundEffectsTool / an SFX library, or synthesise procedurally like the plush recipe (pitched to the music key)

- Separated stems: `stems/original.wav` (original), `stems/vocals.wav` (dry voice; transient sound effects land here too), `stems/music.wav` (music + ambience)
<!--stems-->

## Camera, lighting and editing

- Visual style: diagram-first ELI5 explainer: cream paper stage, serif display type, mono labels, chapter nav — the diagram IS the explanation
- Editing: 3.0 cuts per minute, 17.61s average shot; no live-action shots

- Note: lighting ratio, soft / hard, colour temperature and shot size are measured on the subject's pixels (the face when there is one, otherwise the in-focus region, which is an estimate); platform transcodes crush the shadows, so hardness and fill read conservative; camera angle, light source, catchlight and rim light follow the image readers. Where measurement and readers disagree, both are listed.

## Packaging layer (subtitles / styled text / stickers / sound-effect hits)

- 123 subtitle lines (bottom/middle/top, up to 2 rows): grey text, line height 1.6%; entrance: hard in×40, scale pop×32, type-on×15, fade in×3, slide in×1; keywords change colour as they are spoken
- styled text ×11 (multi-colour / gradient, pop-in entrance, orange fill, large size, thick outline): "NEXT HOT QUEST", "JAVA", "REDIS", "SEARCH", "INDEX", "CONTROLFPROBLE" …
- title ×1: "Highways"
- text label ×84: "What is Vector", "How it works?", "CUTTO:", "口", "RAG√", "Most people: c" …
- SFX hits on: subtitle in ×25, text label in ×16, styled text in ×2, title in ×1
- Exports: `packaging/subtitles.srt`, `packaging/overlays.ass`, `packaging/timeline.json` (SRT is the subtitle timeline; ASS carries colour, outline, position and entrance animation, swap in the original font; timeline.json is the full timeline)

<details><summary>text timeline (120 rows)</summary>

| Time | Kind | Text | Style | In / out | SFX |
|---|---|---|---|---|---|
| 0.00–17.10s | subtitle | AI INTERVIEW PREP | grey text, white outline, line height 1.8% (about 35px) | hard out | whoosh |
| 0.00–17.10s | subtitle | RESUME | grey text, white outline, line height 1.6% (about 31px) | hard out | — |
| 0.00–17.10s | subtitle | API Engineer | grey text, line height 3.7% (about 70px) | hard out | — |
| 0.70–17.10s | subtitle | CTRL+F | black text, line height 1.9% (about 36px) | pop / hard out | — |
| 0.70–5.00s | subtitle | Find... | grey text, line height 1.7% (about 33px) | pop | — |
| 2.00–17.10s | subtitle · follows an object | BackendDeveloper | grey text, line height 2.1% (about 41px) | type-on / hard out | — |
| 5.30–16.60s | subtitle | 0results | grey text, line height 1.6% (about 31px) | hard out | ding, pop |
| 5.30–17.10s | subtitle | No results found! | black text, line height 2.5% (about 48px) | pop / hard out | — |
| 7.70–17.10s | subtitle | REJECTED | black text, white outline, line height 4.1% (about 78px) | hard in / hard out | — |
| 17.10–17.90s | subtitle | mb | black text, line height 4.3% (about 83px) | hard in / slide out | ding |
| 17.10–21.10s | subtitle | CTRL+F | white text, black outline, black box, line height 2.3% (about 45px) | hard in / hard out | — |
| 18.90–21.10s | subtitle | Ja...? | black text, line height 4.6% (about 89px) | hard out | — |
| 22.50–28.50s | subtitle | AI FRESHER | white text, black outline, line height 1.9% (about 36px) | hard in / shrink out | — |
| 22.50–28.50s | subtitle | HR SHORTLIST | grey text, line height 1.5% (about 28px) | fade in / shrink out | — |
| 22.50–29.30s | subtitle | JOINED YESTERDAY | grey text, keywords highlighted in black, line height 1.3% (about 26px) | type-on / fade out | — |
| 23.80–28.50s | subtitle | RESUME | grey text, line height 1.8% (about 35px) | pop / shrink out | whoosh |
| 23.80–29.30s | subtitle | API Engineer | black text, grey outline, line height 2.3% (about 44px) | pop / hard out | — |
| 24.40–29.30s | subtitle | 1SEC | black text, white outline, line height 2.1% (about 41px) | pop / hard out | — |
| 25.50–29.30s | subtitle | SHORTLISTED | grey text, white outline, line height 3.0% (about 57px) | hard in / hard out | whoosh |
| 27.10–28.50s | subtitle | BOT | grey text, line height 1.3% (about 26px) | pop | pop |
| 27.70–28.50s | subtitle | Vector | grey text, line height 7.3% (about 140px) | pop / hard out (bounces / changes colour midway) | — |
| 28.10–29.30s | subtitle | SHORTLISTED | grey text, line height 3.1% (about 60px) | hard out | hit |
| 28.80–29.30s | subtitle | or | black text, line height 4.9% (about 94px) | hard in / hard out | pop |
| 29.10–29.20s | subtitle | RESUME | white text, line height 1.6% (about 30px) | hard out | — |
| 29.10–29.20s | subtitle | API Engineer | grey text, line height 2.4% (about 46px) | hard in / hard out | — |
| 29.10–29.20s | subtitle | 1SEC | grey text, line height 2.3% (about 45px) | hard in / hard out | — |
| 29.60–35.90s | subtitle | * AI INTERVIEWS | grey text, line height 1.2% (about 24px) | hard in / hard out | — |
| 29.60–32.10s | subtitle | LAST VIDE0 | grey text, line height 1.4% (about 28px) | hard in | — |
| 29.70–35.10s | subtitle | RAG√ ⏎ LAST VIDE0 | black text, line height 1.7% (about 32px) | — | — |
| 31.00–35.10s | subtitle | VECTORDB | black text, line height 1.7% (about 33px) | pop | — |
| 32.90–35.90s | subtitle | END | black text, white outline, line height 1.6% (about 31px) | hard in / hard out | — |
| 33.60–35.90s | subtitle | TRICK QUESTION | orange text, white outline, line height 1.5% (about 28px) | hard in / hard out | — |
| 34.70–35.90s | subtitle | VECTORDB-01CTRL+F | orange text, grey outline, line height 1.3% (about 26px) | hard out | ding |
| 35.70–35.80s | subtitle | TRICK QUESTION | grey text, keywords highlighted in red, line height 1.2% (about 24px) | hard in / hard out | — |
| 35.70–35.80s | subtitle | END | black text, line height 1.6% (about 31px) | hard out | — |
| 35.70–35.80s | subtitle | TORDB | black text, white outline, line height 1.8% (about 35px) | hard out | — |
| 35.70–35.80s | subtitle | OT QUESTION | grey text, line height 1.3% (about 26px) | hard out | — |
| 36.30–45.60s | subtitle | *WHATDIDTHEAIDO? | grey text, line height 1.3% (about 26px) | type-on | — |
| 38.30–45.80s | subtitle | LAKHSOFRESUMES | white text, keywords highlighted in black, line height 1.6% (about 30px) | type-on / hard out | — |
| 40.30–45.00s | subtitle | CACHE | white text, line height 1.3% (about 26px) | pop / shrink out (bounces / changes colour midway) | — |
| 41.00–44.40s | subtitle | PROFILE | grey text, line height 1.2% (about 23px) | pop / shrink out (bounces / changes colour midway) | — |
| 41.00–45.80s | subtitle | CRORESOFCHUNKS | black text, white outline, line height 1.3% (about 26px) | type-on / hard out | — |
| 41.60–45.80s | subtitle | QuERY:BackendDeveloper | black text, white outline, line height 2.1% (about 41px) | pop / hard out | — |
| 42.90–43.20s | subtitle | API ⏎ Engineer | white text, bold, line height 2.3% (about 44px) | hard out | pop |
| 44.60–45.80s | subtitle | VECTOR:DB-01CTRL+F.O2 MEANING | grey text, line height 1.3% (about 26px) | hard out | — |
| 44.60–45.70s | subtitle | ndDeveloper | grey text, line height 2.2% (about 42px) | hard out | — |
| 45.60–45.70s | subtitle | 03SPEED·O4INTERVIEW | white text, keywords highlighted in grey, line height 1.3% (about 26px) | hard out | — |
| 45.60–45.70s | subtitle | P | grey text, line height 1.6% (about 30px) | hard in / hard out | — |
| 46.20–50.60s | subtitle | SQL | grey text, black outline, line height 1.6% (about 31px) | pop / hard out | ding |
| 46.60–50.60s | subtitle | VECTORDB-01CTRL+F | white text, grey outline, line height 1.3% (about 26px) | hard out | — |
| 47.60–50.30s | subtitle | BackendDeveloper | white text, line height 2.0% (about 39px) | type-on / hard out | — |
| 47.60–50.60s | subtitle | θrows | white text, black outline, line height 2.3% (about 45px) | pop / hard out | — |
| 48.10–50.70s | subtitle | EXACT WORDS ONLY | black text, line height 1.3% (about 26px) | type-on / hard out | — |
| 52.80–60.60s | subtitle | WORDS | grey text, line height 1.3% (about 26px) | type-on / hard out | — |
| 53.50–60.60s | subtitle | MEANING | white text, line height 1.6% (about 30px) | pop / hard out | — |
| 57.50–60.60s | subtitle | NUMBERS LIST | grey text, black outline, line height 1.6% (about 30px) | hard in / hard out | — |
| 57.50–57.60s | subtitle | [0.12 | grey text, line height 2.3% (about 45px) | hard in / hard out | — |
| 57.90–60.60s | subtitle | [0.12,-0.48,0.91,0.07, | orange text, keywords highlighted in grey, line height 1.9% (about 37px) | type-on / hard out | — |
| 58.80–60.60s | subtitle | Embedding | black text, line height 5.3% (about 102px) | hard in / hard out | — |
| 58.90–60.60s | subtitle | = Vector | grey text, line height 4.4% (about 84px) | slide in / hard out | — |
| 60.80–79.80s | subtitle | *VECTOR=ARROW | grey text, line height 1.6% (about 30px) | type-on / hard out | ding |
| 60.80–79.80s | subtitle | MEANING SPACE | grey text, line height 1.2% (about 24px) | pop / hard out | — |
| 62.60–79.80s | subtitle | RESTAPIDeveloper | grey text, line height 1.6% (about 31px) | hard out | — |
| 62.70–79.80s | subtitle | APIEngineer | black text, line height 1.8% (about 35px) | hard in / hard out | — |
| 64.10–72.80s | subtitle | Samemeaning→samedirection | black text, white outline, line height 1.9% (about 37px) | hard in | pop |
| 64.70–79.80s | subtitle | GraphicDesigner | white text, line height 1.9% (about 37px) | pop / hard out | — |
| 65.40–79.40s | subtitle · follows an object | QUERY·BackendDeveLoper | grey text, black box, line height 1.9% (about 36px) | pop / hard out | — |
| 71.70–79.80s | subtitle | SMALL ANGL | orange text, line height 1.6% (about 30px) | hard out | — |
| 76.60–78.00s | subtitle | QUERY· | grey text, black outline, line height 1.5% (about 28px) | hard in / hard out | — |
| 79.90–92.90s | subtitle | *BRUTEFORCECOST | black text, line height 1.3% (about 26px) | hard in / hard out | — |
| 80.30–83.00s | subtitle | VECTOR DB-01CTRL+F | white text, line height 1.3% (about 26px) | — | — |
| 81.00–93.00s | subtitle | Speed? | black text, line height 5.2% (about 100px) | hard in / hard out | pop |
| 81.90–92.60s | subtitle | 40 ⏎ 1,00,00,000 | grey text, keywords highlighted in black, line height 2.0% (about 39px) | pop / shrink out (bounces / changes colour midway) | — |
| 84.30–88.20s | subtitle | VECTORDB-O1CTRL+F | white text, line height 1.3% (about 26px) | — | — |
| 89.70–93.00s | subtitle | Smart algorithm: | black text, white outline, line height 2.6% (about 50px) | hard in / hard out | — |
| 93.00–98.40s | subtitle | *HNSW=MAPZOOM-IN | grey text, line height 1.3% (about 26px) | hard out | whoosh |
| 93.10–98.40s | subtitle | MAPS | grey text, line height 1.8% (about 35px) | pop / hard out | — |
| 94.20–98.40s | subtitle | .O4INTERVIEW | white text, grey outline, line height 1.3% (about 26px) | hard out | — |
| 94.50–98.40s | subtitle | HYDERABAD | black text, grey outline, line height 1.3% (about 26px) | fade in / hard out | pop |
| 95.10–98.40s | subtitle | BANGALORE·FLAT | red text, line height 1.3% (about 26px) | type-on / hard out (bounces / changes colour midway) | — |
| 97.60–98.40s | subtitle | LANES FIRST? | black text, line height 1.7% (about 33px) | hard in / hard out | — |
| 98.40–109.40s | subtitle | *3LAYERS | grey text, line height 1.6% (about 30px) | hard out | — |
| 98.40–122.10s | subtitle | TOP | grey text, line height 1.5% (about 28px) | hard out | — |
| 98.40–109.40s | subtitle | BANGALORE | grey text, line height 1.2% (about 24px) | fade in / hard out | — |
| 101.40–104.80s | subtitle | .O4INTERVIEW | grey text, line height 1.3% (about 26px) | — | — |
| 102.40–122.10s | subtitle | MIDDLE | grey text, line height 1.6% (about 30px) | pop / hard out | — |
| 103.70–109.40s | subtitle | Mainroads | black text, grey outline, line height 2.0% (about 39px) | pop / hard out | — |
| 105.70–122.20s | subtitle | BOTTOM | grey text, line height 1.6% (about 30px) | pop / hard out | pop |
| 106.80–109.40s | subtitle | Streetlevel | black text, white outline, line height 2.1% (about 41px) | hard in / hard out | — |
| 108.30–109.40s | subtitle | STOP | black text, line height 1.5% (about 29px) | pop / hard out (bounces / changes colour midway) | — |
| 108.70–122.20s | subtitle | .O4INTERVIEW | grey text, line height 1.3% (about 26px) | hard out | hit |
| 109.40–122.10s | subtitle | Morenodes | black text, white outline, line height 2.0% (about 39px) | hard in / hard out | — |
| 109.40–122.10s | subtitle | All chunks | black text, white outline, line height 2.3% (about 45px) | hard in / hard out | — |
| 109.70–111.70s | subtitle | W | black text, line height 1.8% (about 35px) | hard in / hard out | — |
| 118.90–122.20s | subtitle | CRORES | black text, white outline, line height 1.9% (about 37px) | pop / hard out | — |
| 120.20–121.60s | subtitle | QUERY. | grey text, line height 1.3% (about 26px) | hard out | ding |
| 124.80–131.20s | subtitle | alwaystheexact ⏎ nearestneighbour? | black text, line height 2.5% (about 48px) | type-on / hard out | — |
| 127.50–131.20s | subtitle | MOST PEOPLE | grey text, line height 1.5% (about 28px) | type-on / hard out | — |
| 127.90–131.20s | subtitle | YES | grey text, white outline, line height 3.0% (about 59px) | hard in / hard out | — |
| 132.80–140.80s | subtitle | FOUND | grey text, line height 1.4% (about 27px) | pop / hard out | ding |
| 135.40–140.10s | subtitle | Approximate | black text, line height 5.0% (about 96px) | pop | — |
| 138.70–140.80s | subtitle | a little less | grey text, line height 1.6% (about 31px) | pop / hard out | — |
| 138.70–140.10s | subtitle | ACCURACY | black text, line height 1.6% (about 30px) | pop (bounces / changes colour midway) | — |
| 139.70–140.90s | subtitle | VECTOR DB-01 CTRL+F.02 MEANING | grey text, line height 1.3% (about 26px) | hard out | — |
| 140.00–140.10s | subtitle | SPEED | grey text, line height 1.6% (about 30px) | hard in / hard out | pop |
| 140.70–140.80s | subtitle | 3SPEED.04INTERVIEW | white text, line height 1.3% (about 26px) | hard out | pop |
| 140.70–140.80s | subtitle | ED | grey text, line height 1.2% (about 24px) | hard in / hard out | — |
| 140.70–140.80s | subtitle | FOUND | grey text, line height 1.4% (about 27px) | hard in / hard out | — |
| 140.70–140.80s | subtitle | ir | grey text, line height 2.6% (about 50px) | hard in / hard out | — |
| 140.70–140.80s | subtitle | a little less | grey text, keywords highlighted in black, line height 1.6% (about 31px) | hard out | — |
| 141.10–149.00s | subtitle | VECTORDB-O1CTRL+F | grey text, line height 1.2% (about 24px) | — | — |
| 141.40–149.40s | subtitle | A vector DB for | black text, line height 3.6% (about 68px) | pop / hard out | — |
| 144.70–149.40s | subtitle | FEW THOUSAND CHUNKS | black text, line height 1.3% (about 26px) | hard in / hard out | — |
| 146.00–149.40s | subtitle | POSTGRES | grey text, black outline, line height 1.6% (about 30px) | pop / hard out | — |
| 147.30–149.40s | subtitle | PGVECTOR·ENOUGH√ | white text, keywords highlighted in black, line height 1.3% (about 26px) | hard in / hard out | — |
| 147.80–149.40s | subtitle | DON'TOVER-ENGINEERIT | orange text, line height 4.1% (about 79px) | hard in / hard out | — |
| 149.70–153.70s | subtitle | * BOTTOM LINE | grey text, line height 1.4% (about 26px) | type-on / hard out | — |
| 152.50–153.70s | subtitle · follows an object | Speed → roads. | black text, line height 6.1% (about 117px) | type-on / hard out | ding |
| 153.90–158.50s | subtitle | Preparing for Al interviews? | black text, line height 3.2% (about 61px) | hard in | — |
| 154.00–154.90s | subtitle | SHARE | white text, keywords highlighted in grey, line height 1.3% (about 26px) | hard in / hard out | — |

</details>

Remake: burn subtitles and styled text in with `packaging/overlays.ass` (ffmpeg -vf ass=overlays.ass), or rebuild them from timeline.json in CapCut / Remotion; stickers and GIFs need matching assets (meme / GIF libraries), crops are under packaging/.

## Remake plan

**code render / screen capture 9 shots → 1 code project**

### Code composition

One Remotion / HTML project rebuilt from the text tracks and layout (text and UI are 100% controllable; changing copy is a data change). An LLM can write this project directly.

- Part 1: shots #1, #2, #3, #4, #5, #6, #7, #8, #9 (0.0–158.5s)

Remake assets (all in the report folder; hand them over together with the data below to whoever writes the code, or to an LLM):
- `shots/shot_XXX_first.jpg` / `_last.jpg`: first / last frame of each shot at full size, for layout, type size and margins
- `shots/shot_XXX_strip.jpg`: key frames about every 0.5 s, to follow the animation
- `shots/shot_XXX_elements.jpg` and `_el_NN.jpg` / `_st_NN.jpg` / `_ly_NN.jpg`: full-size crop of every element once settled, numbered as in the motion timeline; redraw shapes from them, cut out icons, logos and illustrations that cannot be redrawn
- `packaging/overlays.ass`, `packaging/timeline.json`: timing, position and colour of the text

How to build the pictures (by the measured picture type):
- line art / dots: SVG paths drawn on with stroke-dashoffset, or Canvas flow lines from a noise field / dots placed on a target shape; match stroke width, colour and density from the frame
- vector shapes: SVG shapes + interpolate() / spring() keyframes, positions and timing measured from the frame
- data chart: SVG / D3 scales for axes and marks, numbers counted up with interpolate(), bars / lines grown with spring()

| Shot | Time | Build | Picture | Camera | Colours | On-screen text |
|---|---|---|---|---|---|---|
| #1 | 0.0–17.1s | line art / dots | Hook — the rejected resume vs the 1-second AI shortlist. | static | ground #f8f7f5 · #ede8df #d8d1cb #c0beb8 #a7a2a0 | Bothmeanthesamework! / REJECTED / AI INTERVIEW PREP / What is Vector Database? / AI INTERVIEWPREP / How it works? |
| #2 | 17.1–21.1s | vector shapes | Creator photo inside a phone frame (transition beat). | static | ground #f9f7f3 · #eae5da #bfb6ae #691e26 #c08f7b | CTRL+F |
| #3 | 21.1–46.6s | line art / dots | CTRL+F fails; meaning becomes vectors (arrows in meaning space). | static | ground #f8f7f5 · #f3eeeb #e6e1de #a39d9a #c4bbb9 | SQL / CUT TO: / * AI INTERVIEWS / VECTOR DB-01 CTRL+F·02 MEANING·03 SPEED·84 INTERVIEW / *WHATDIDTHEAIDO? / VECTORDB-O1CTRL+F |
| #4 | 46.6–60.6s | data chart | The brute-force problem: meaning yes, speed no. | static | ground #f8f7f5 · #181514 #ebe8e3 #242320 #d3cecb | Embedding / = Vector / VECTOR DB-O1 CTRL+F.02 MEANING·03 SPEED.84 INTERVIEW / Normal database? / VECTOR DB-01 CTRL+F.02MEANING·03 SPEED·84 INTERVIEW / VECTOR DB-O1CTRL+F.02MEANING·03 SPEED.84 INTERVIEW |
| #5 | 60.6–81.7s | data chart | HNSW as a road map: highways, main roads, street level. | static | ground #f8f7f5 ·  | MEANING SPACE / SMALL ANGL / VECTORDB-01CTRL+F.02MEANING·03 SPEED.84 INTERVIEW / VECTOR DB-01 CTRL+F·02 MEANING.03 SPEED.84 INTERVIEW / *VECTOR =ARROW / VECTOR DB-01 CTRL+F.02 MEANING·03 SPEED.84 INTERVIEW |
| #6 | 81.7–92.9s | line art / dots | Approximate vs exact: a little less accuracy, much more speed. | static | ground #f8f7f5 · #f7f5f1 #e3dfdc #ccbeba | Smart algorithm: / HNSW / VECT0R DB-01CTRL+F.02 MEANING.03SPEED·84 INTERVIEW / *BRUTEFORCECOST / VECTORDB-O1CTRL+F / ·O2 MEANING·O3 SPEED.O4 INTERVIEW |
| #7 | 92.9–124.2s | data chart | Trick question + full-scan failure. | static | ground #f8f7f5 ·  | API Engineer / VECTOR DB-θ1 CTRL+F.02 MEANING·03 SPEED·84 INTERVIEW / *HNSW=MAP / VECTOR DB-01 CTRL+F.02 MEANING.03 SPEED / .84INTERVIEW / *3LAYERS |
| #8 | 124.2–149.3s | data chart | The catch: don't over-engineer — Postgres pgvector is enough for small data. | static | ground #f8f7f5 · #181514 #e9e2df #ccc2bf #2a292c | FEW THOUSAND CHUNKS / VECTOR DB-01 CTRL+F.02 MEANING.03 SPEED.04 INTERVIEW / TRICKQUESTION / VECTOR DB-01 CTRL+F.02 MEANING.03 SPEED·4 INTERVIEW / FULLSCAN / ECTOR DB-81CTRL+F.02MEANING·03 SPEED·O4 INTERVIEW |
| #9 | 149.3–158.5s | line art / dots | Bottom line + follow CTA. | static | ground #f8f7f5 · #e6e5e3 #cac8c8 #aba9a9 | every project? / PGVECTOR·ENOUGH√ / 04 INTERVIEW / DNE CATCH / *BOTTOM LINE / Preparing for Al interviews? |

Per-shot motion timeline (measured: positions in % of frame width / height, colours sampled once the element settles; read together with the key-frame strip)

<details><summary>Motion #1 0.0–17.1s · 5 events</summary>

![#1 0.0–17.1s](shots/shot_001_strip.jpg)

- Ground #f8f7f5; other main colours #ede8df #d8d1cb #c0beb8 #a7a2a0
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#1 0.0–17.1s](shots/shot_001_elements.jpg)

- S1. never moves: shape / text block · x 13%–32%, y 12%–14% · #a8a6a3 · text “AI INTERVIEW PREP / AI INTERVIEWPREP” · [crop](shots/shot_001_st_01.jpg)
- S2. never moves: shape / text block · x 33%–42%, y 12%–14% · #a3a5a5 · [crop](shots/shot_001_st_02.jpg)
- S3. never moves: shape / text block · x 7%–30%, y 14%–18% · #2b2825 · text “AI INTERVIEW PREP / How it works? / AI INTERVIEWPREP” · [crop](shots/shot_001_st_03.jpg)
- S4. never moves: shape / text block · x 31%–80%, y 14%–18% · #2a2724 · text “What is Vector Database?” · [crop](shots/shot_001_st_04.jpg)
- S5. never moves: shape / text block · x 7%–38%, y 18%–21% · #8d8a87 · text “How it works?” · [crop](shots/shot_001_st_05.jpg)
- S6. never moves: horizontal line · x 18%–69%, y 48%–51% · #d4cdc3 · [crop](shots/shot_001_st_06.jpg)
- S7. never moves: shape / text block · x 22%–31%, y 53%–55% · #d4cdc3 · [crop](shots/shot_001_st_07.jpg)
- S8. never moves: horizontal line · x 18%–64%, y 58%–60% · #d4cdc3 · [crop](shots/shot_001_st_08.jpg)
1. 0.93–1.07s · top (x 7%–84%, y 25%–31%) · appears, slides leftward, instant · #efe8dd · text “CTRL+F / Backend Developer / 0results” · [crop](shots/shot_001_el_01.jpg)
2. 5.53–5.80s · middle left (x 7%–42%, y 32%–35%) · appears, linear · #908d8b · text “Noresultsfound! / No results found!” · [crop](shots/shot_001_el_02.jpg)
3. 10.60–10.80s · middle (x 20%–73%, y 50%–57%) · changes, scales up, ease-in-out · #aca399 · text “REJECTED” · [crop](shots/shot_001_el_03.jpg)
4. 13.73–13.87s · bottom (x 36%–51%, y 72%–75%) · appears, instant · #9a9794 · [crop](shots/shot_001_el_04.jpg)
5. 14.47–14.60s · bottom (x 51%–76%, y 72%–75%) · appears, instant · #a29f9c · text “Bothmeanthesamework!” · [crop](shots/shot_001_el_05.jpg)

</details>

<details><summary>Motion #2 17.1–21.1s · 6 events</summary>

![#2 17.1–21.1s](shots/shot_002_strip.jpg)

- Ground #f9f7f3; other main colours #eae5da #bfb6ae #691e26 #c08f7b
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#2 17.1–21.1s](shots/shot_002_elements.jpg)

- S1. never moves: shape / text block · x 8%–86%, y 17%–78% · #87837e · text “CTRL+F / 30YEARS / 30YEARSINDUSTRY” · [crop](shots/shot_002_st_01.jpg)
- S2. never moves: shape / text block · x 12%–36%, y 51%–55% · #181514 · text “CTRL+F” · [crop](shots/shot_002_st_02.jpg)
- S3. never moves: shape / text block · x 56%–60%, y 52%–54% · #472f31 · [crop](shots/shot_002_st_03.jpg)
- [crop L1](shots/shot_002_ly_01.jpg) [crop L2](shots/shot_002_ly_02.jpg) · Continuous layer: 18% of the frame moves through the whole shot (x 9%–84%, y 26%–54%), e.g. drifting gradients, particle flow, breathing glow
- In sequence: 4 same-size elements, 0.91s apart, about 0.20s each (items 2, 3, 5, 6 below)
1. 17.37–17.57s · top left (x 27%–38%, y 19%–23%) · appears, linear · #7c746f · [crop](shots/shot_002_el_01.jpg)
2. 17.97–18.17s · top (x 38%–67%, y 19%–24%) · appears, linear · #888079 · [crop](shots/shot_002_el_02.jpg)
3. 18.77–18.97s · middle left (x 16%–49%, y 57%–62%) · appears, linear · #d5a695 · text “30YEARS / 30YEARSINDUSTRY” · [crop](shots/shot_002_el_03.jpg)
4. 18.83–18.97s · top (x 18%–82%, y 26%–27%) · appears, instant · #80786d · [crop](shots/shot_002_el_04.jpg)
5. 19.77–20.03s · middle (x 49%–84%, y 57%–62%) · appears, linear · #5f5953 · text “30YEARSINDUSTRY” · [crop](shots/shot_002_el_05.jpg)
6. 20.70–20.90s · middle (x 38%–62%, y 62%–69%) · appears, slides leftward, linear · #5b554e · [crop](shots/shot_002_el_06.jpg)

</details>

<details><summary>Motion #3 21.1–46.6s · 13 events</summary>

![#3 21.1–46.6s](shots/shot_003_strip.jpg)

- Ground #f8f7f5; other main colours #f3eeeb #e6e1de #a39d9a #c4bbb9
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#3 21.1–46.6s](shots/shot_003_elements.jpg)

1. 28.00–45.93s · middle left (x 7%–44%, y 54%–61%) · changes, moves leftward, ease-in-out · #faf7f4 · [crop](shots/shot_003_el_01.jpg)
2. 28.67–45.87s · middle (x 7%–76%, y 61%–72%) · changes, moves downward, ease-out · #faf7f4 · [crop](shots/shot_003_el_02.jpg)
3. 29.20–45.87s · middle left (x 0%–53%, y 44%–73%) · disappears, moves leftward, ease-out · #575453 · [crop](shots/shot_003_el_03.jpg)
4. 29.27–29.53s · top (x 29%–47%, y 14%–18%) · disappears, moves leftward, linear · #e5e2e0 · text “Normal database?” · [crop](shots/shot_003_el_04.jpg)
5. 34.40–45.87s · middle (x 40%–60%, y 50%–62%) · changes, moves downward, ease-in-out · #faf7f4 · [crop](shots/shot_003_el_05.jpg)
6. 35.13–45.87s · middle (x 24%–76%, y 49%–74%) · changes, moves leftward, ease-in-out · #faf7f4 · [crop](shots/shot_003_el_06.jpg)
7. 35.80–45.80s · top right (x 67%–84%, y 16%–22%) · disappears, moves leftward, ease-out · #e5e5ed · [crop](shots/shot_003_el_07.jpg)
8. 35.80–45.93s · middle left (x 0%–44%, y 51%–71%) · changes, unfolds leftward (draw-on / grow / wipe), ease-in-out · #faf7f4 · [crop](shots/shot_003_el_08.jpg)
9. 40.73–45.87s · middle (x 7%–89%, y 49%–64%) · changes, unfolds downward (draw-on / grow / wipe), ease-out · #faf7f4 · [crop](shots/shot_003_el_09.jpg)
10. 43.20–45.87s · bottom (x 36%–67%, y 59%–78%) · disappears, moves downward, ease-in-out · #ede7de · [crop](shots/shot_003_el_10.jpg)
11. 45.67–46.27s · top (x 7%–91%, y 11%–20%) · appears, slides downward, linear · #a9a6a3 · text “CUT TO: / * AI INTERVIEWS / VECTOR DB-01 CTRL+F·02 MEANING·03 SPEED·84 INTERVIEW” · [crop](shots/shot_003_el_11.jpg)
12. 45.67–45.93s · middle (x 0%–73%, y 40%–78%) · disappears, moves leftward, ease-in-out · #e0dad6 · [crop](shots/shot_003_el_12.jpg)
13. 46.47–46.53s · middle (x 7%–84%, y 25%–46%) · appears, instant · #656461 · text “RAG√ / LAST VIDE0 / SQL” · [crop](shots/shot_003_el_13.jpg)

</details>

<details><summary>Motion #4 46.6–60.6s (dissolve in) · 11 events</summary>

![#4 46.6–60.6s (dissolve in)](shots/shot_004_strip.jpg)

- Ground #f8f7f5; other main colours #181514 #ebe8e3 #242320 #d3cecb
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#4 46.6–60.6s (dissolve in)](shots/shot_004_elements.jpg)

1. 49.53–50.73s · middle right (x 53%–87%, y 60%–72%) · changes, moves leftward, ease-in-out · #faf7f4 · [crop](shots/shot_004_el_01.jpg)
2. 50.60–51.00s · top right (x 60%–100%, y 11%–14%) · changes, moves rightward, linear · #faf7f4 · [crop](shots/shot_004_el_02.jpg)
3. 50.60–50.80s · top left (x 7%–58%, y 16%–20%) · disappears, moves leftward, linear · #868380 · text “Normal database? / *VECTORDATABASE / WORDS” · [crop](shots/shot_004_el_03.jpg)
4. 50.60–50.80s · top (x 7%–84%, y 25%–36%) · disappears, moves leftward, linear · #191515 · text “SQL / SELECT*FROM / APIENGINEER” · [crop](shots/shot_004_el_04.jpg)
5. 50.67–50.80s · middle (x 13%–53%, y 61%–72%) · disappears, moves leftward, instant · #e7cfc8 · text “= Vector” · [crop](shots/shot_004_el_05.jpg)
6. 50.73–50.87s · middle left (x 0%–7%, y 60%–72%) · disappears, moves downward, instant · #e8d3d0 · [crop](shots/shot_004_el_06.jpg)
7. 52.73–52.80s · top left (x 7%–31%, y 19%–24%) · appears, instant · #efe8de · text “Normal database? / WORDS” · [crop](shots/shot_004_el_07.jpg)
8. 56.47–56.60s · top left (x 9%–40%, y 28%–34%) · appears, scales up, instant · #f0e8df · text “SQL / SELECT*FROM / APIENGINEER” · [crop](shots/shot_004_el_08.jpg)
9. 60.47–60.53s · top (x 7%–71%, y 15%–24%) · changes, instant · #7d7b79 · text “Normal database? / *VECTORDATABASE / WORDS” · [crop](shots/shot_004_el_09.jpg)
10. 60.47–60.53s · middle (x 7%–84%, y 28%–45%) · changes, instant · #837d7d · text “SQL / SELECT*FROM / APIENGINEER” · [crop](shots/shot_004_el_10.jpg)
11. 60.47–60.53s · middle left (x 7%–51%, y 49%–55%) · changes, instant · #bab7b4 · text “Embedding” · [crop](shots/shot_004_el_11.jpg)

</details>

<details><summary>Motion #5 60.6–81.7s (dissolve in) · 18 events</summary>

![#5 60.6–81.7s (dissolve in)](shots/shot_005_strip.jpg)

- Ground #f8f7f5; other main colours —
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#5 60.6–81.7s (dissolve in)](shots/shot_005_elements.jpg)

1. 60.63–79.77s · middle (x 49%–84%, y 48%–59%) · appears, slides rightward, ease-in-out · #efe8dd · text “GraphicDesigner / Graphic Designer” · [crop](shots/shot_005_el_01.jpg)
2. 60.63–60.70s · middle left (x 9%–33%, y 62%–64%) · disappears, instant · #e5dfdd · text “Samemeaning→samedirection / Small angle” · [crop](shots/shot_005_el_02.jpg)
3. 64.63–79.90s · middle (x 56%–73%, y 50%–52%) · disappears, ease-in-out · #efe8dd · text “GraphicDesigner / Graphic Designer” · [crop](shots/shot_005_el_03.jpg)
4. 64.90–79.90s · middle (x 56%–73%, y 52%–55%) · disappears, ease-in-out · #eee7dc · text “GraphicDesigner / Graphic Designer” · [crop](shots/shot_005_el_04.jpg)
5. 76.23–79.90s · bottom (x 7%–60%, y 66%–72%) · changes, moves leftward, ease-in-out · #faf7f4 · [crop](shots/shot_005_el_05.jpg)
6. 79.70–80.37s · top (x 7%–69%, y 18%–24%) · disappears, moves leftward, linear · #918e8f · text “*VECTOR =ARROW / QUERY·BackendDeveloper / MEANING SPACE” · [crop](shots/shot_005_el_06.jpg)
7. 79.70–79.97s · middle (x 7%–84%, y 36%–45%) · disappears, moves leftward, ease-in-out · #efe8dd · text “APIEngineer / SMALL ANGL” · [crop](shots/shot_005_el_07.jpg)
8. 79.70–79.97s · middle left (x 9%–51%, y 49%–55%) · disappears, scales up, ease-in-out · #efe8dd · [crop](shots/shot_005_el_08.jpg)
9. 79.70–79.90s · middle left (x 9%–33%, y 60%–62%) · disappears, linear · #a19e9d · text “Samemeaning→samedirection / Small angle” · [crop](shots/shot_005_el_09.jpg)
10. 79.77–79.83s · top right (x 69%–82%, y 21%–34%) · disappears, instant · #efe8dd · text “APIEngineer” · [crop](shots/shot_005_el_10.jpg)
11. 79.77–79.97s · top (x 9%–67%, y 25%–32%) · disappears, moves leftward, ease-in · #efe8dd · text “MEANING SPACE / Chef / RESTAPIDeveloper” · [crop](shots/shot_005_el_11.jpg)
12. 79.77–79.90s · middle (x 38%–84%, y 48%–60%) · disappears, moves leftward, instant · #efe8dd · text “GraphicDesigner / Graphic Designer” · [crop](shots/shot_005_el_12.jpg)
13. 79.77–79.97s · bottom left (x 0%–51%, y 66%–71%) · disappears, moves leftward, linear · #9b9895 · [crop](shots/shot_005_el_13.jpg)
14. 79.77–79.90s · bottom left (x 0%–29%, y 72%–75%) · disappears, moves leftward, instant · #c2c1c0 · [crop](shots/shot_005_el_14.jpg)
15. 79.83–79.97s · middle left (x 0%–4%, y 18%–62%) · changes, instant · #faf7f4 · [crop](shots/shot_005_el_15.jpg)
16. 80.97–81.23s · top (x 51%–73%, y 18%–24%) · appears, slides leftward, ease-out · #8f8c89 · text “Speed?” · [crop](shots/shot_005_el_16.jpg)
17. 81.63–81.70s · top left (x 9%–38%, y 25%–31%) · appears, instant · #f0e9e3 · text “MEANING SPACE / Chef”
18. 81.63–81.70s · middle left (x 7%–38%, y 54%–56%) · appears, instant · #e7e4e1

</details>

<details><summary>Motion #6 81.7–92.9s (dissolve in) · 7 events</summary>

![#6 81.7–92.9s (dissolve in)](shots/shot_006_strip.jpg)

- Ground #f8f7f5; other main colours #f7f5f1 #e3dfdc #ccbeba
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#6 81.7–92.9s (dissolve in)](shots/shot_006_elements.jpg)

- S1. never moves: shape / text block · x 7%–16%, y 12%–14% · #dbd8d6 · [crop](shots/shot_006_st_01.jpg)
- S2. never moves: shape / text block · x 17%–20%, y 12%–14% · #dddad8 · [crop](shots/shot_006_st_02.jpg)
- S3. never moves: shape / text block · x 28%–33%, y 12%–14% · #d9d6d7 · [crop](shots/shot_006_st_03.jpg)
- S4. never moves: shape / text block · x 47%–54%, y 12%–14% · #ddd9d7 · text “VECT0R DB-01CTRL+F.02 MEANING.03SPEED·84 INTERVIEW / VECTOR DB-01CTRL+F.02 MEANING·03 SPEED.84 INTERVIEW / VECT0R DB-01CTRL+F.02 MEANING.03SPEED.84 INTERVIEW” · [crop](shots/shot_006_st_04.jpg)
- S5. never moves: shape / text block · x 78%–91%, y 12%–14% · #d9d6d3 · [crop](shots/shot_006_st_05.jpg)
1. 81.73–89.73s · middle (x 9%–84%, y 25%–59%) · disappears, unfolds rightward (draw-on / grow / wipe), ease-out · #efe8e0 · text “SUPERSLOW / SUPER SLOW” · [crop](shots/shot_006_el_01.jpg)
2. 83.60–85.20s · middle (x 11%–82%, y 25%–51%) · changes, unfolds downward (draw-on / grow / wipe), linear · #f7f1ed · [crop](shots/shot_006_el_02.jpg)
3. 89.60–89.67s · middle left (x 7%–40%, y 54%–56%) · disappears, instant · #bdb9b6 · text “1/1,00,00,000 / 40/1,00,00,000” · [crop](shots/shot_006_el_03.jpg)
4. 92.80–92.87s · top left (x 7%–42%, y 18%–24%) · disappears, instant · #908d8a · text “*BRUTEFORCECOST / Meaningv / Meaning ” · [crop](shots/shot_006_el_04.jpg)
5. 92.80–92.87s · top (x 51%–73%, y 18%–24%) · disappears, instant · #898683 · text “Speed?” · [crop](shots/shot_006_el_05.jpg)
6. 92.80–92.87s · middle left (x 7%–38%, y 61%–64%) · disappears, instant · #827f7c · text “Smart algorithm:” · [crop](shots/shot_006_el_06.jpg)
7. 92.80–92.87s · bottom (x 7%–71%, y 65%–72%) · disappears, instant · #cf8775 · text “HNSW” · [crop](shots/shot_006_el_07.jpg)

</details>

<details><summary>Motion #7 92.9–124.2s (dissolve in) · 10 events</summary>

![#7 92.9–124.2s (dissolve in)](shots/shot_007_strip.jpg)

- Ground #f8f7f5; other main colours —
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#7 92.9–124.2s (dissolve in)](shots/shot_007_elements.jpg)

1. 93.00–122.33s · middle (x 13%–80%, y 31%–39%) · disappears, moves leftward, ease-out · #f4ece6 · text “Highways” · [crop](shots/shot_007_el_01.jpg)
2. 93.00–93.07s · bottom (x 7%–67%, y 71%–72%) · disappears, instant · #f0e5e4 · [crop](shots/shot_007_el_02.jpg)
3. 98.40–122.40s · middle (x 0%–91%, y 15%–70%) · disappears, moves leftward, ease-in-out · #efe8dd · text “*HNSW=MAP / MAPS / *3LAYERS” · [crop](shots/shot_007_el_03.jpg)
4. 98.40–98.60s · top (x 7%–84%, y 18%–22%) · disappears, moves leftward, ease-in-out · #efe8dd · text “*HNSW=MAP / MAPS / *3LAYERS” · [crop](shots/shot_007_el_04.jpg)
5. 98.40–98.60s · middle (x 7%–84%, y 55%–56%) · disappears, moves leftward, linear · #efe8dd · text “BOTTOM” · [crop](shots/shot_007_el_05.jpg)
6. 122.13–122.33s · middle (x 7%–84%, y 41%–64%) · disappears, moves leftward, linear · #efe8dd · text “MIDDLE / Morenodes / BOTTOM” · [crop](shots/shot_007_el_06.jpg)
7. 122.13–122.33s · bottom (x 7%–71%, y 65%–71%) · disappears, moves leftward, linear · #efe8dd · text “API Engineer” · [crop](shots/shot_007_el_07.jpg)
8. 122.80–123.13s · top left (x 7%–49%, y 15%–20%) · appears, unfolds rightward (draw-on / grow / wipe), ease-in · #cb765f · text “*HNSW=MAP / MAPS / *3LAYERS” · [crop](shots/shot_007_el_08.jpg)
9. 124.07–124.13s · top (x 11%–60%, y 25%–29%) · appears, instant · #d0c6c0 · text “TOP / Highways / Fewnodes” · [crop](shots/shot_007_el_09.jpg)
10. 124.07–124.13s · middle (x 11%–82%, y 41%–42%) · appears, instant · #ede6e0 · text “MIDDLE” · [crop](shots/shot_007_el_10.jpg)

</details>

<details><summary>Motion #8 124.2–149.3s (dissolve in) · 11 events</summary>

![#8 124.2–149.3s (dissolve in)](shots/shot_008_strip.jpg)

- Ground #f8f7f5; other main colours #181514 #e9e2df #ccc2bf #2a292c
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#8 124.2–149.3s (dissolve in)](shots/shot_008_elements.jpg)

1. 131.10–141.17s · top (x 0%–100%, y 11%–14%) · changes, ease-in-out · #faf7f4 · text “VECTOR DB-01 CTRL+F.02 MEANING.03 SPEED.04 INTERVIEW / VECTOR DB-01 CTRL+F.02 MEANING.03 SPEED·4 INTERVIEW / ECTOR DB-81CTRL+F.02MEANING·03 SPEED·O4 INTERVIEW” · [crop](shots/shot_008_el_01.jpg)
2. 131.10–131.37s · top (x 7%–84%, y 15%–43%) · disappears, moves rightward, linear · #efe8dd · text “TRICKQUESTION / IstheVectorDBmatch / FULLSCAN” · [crop](shots/shot_008_el_02.jpg)
3. 140.17–141.03s · bottom (x 7%–82%, y 68%–71%) · changes, moves leftward, ease-out · #faf7f4 · [crop](shots/shot_008_el_03.jpg)
4. 140.77–141.03s · middle (x 7%–84%, y 15%–57%) · disappears, moves leftward, ease-in-out · #efe8dd · text “TRICKQUESTION / IstheVectorDBmatch / FULLSCAN” · [crop](shots/shot_008_el_04.jpg)
5. 141.57–141.90s · top left (x 7%–53%, y 18%–28%) · appears, slides downward, linear · #999694 · text “TRICKQUESTION / IstheVectorDBmatch / FULLSCAN” · [crop](shots/shot_008_el_05.jpg)
6. 143.83–144.03s · top left (x 7%–22%, y 29%–34%) · appears, linear · #989592 · text “No!” · [crop](shots/shot_008_el_06.jpg)
7. 144.50–144.70s · middle left (x 9%–38%, y 36%–39%) · appears, linear · #e9e5de · text “FEW THOUSAND CHUNKS” · [crop](shots/shot_008_el_07.jpg)
8. 146.10–146.37s · middle (x 7%–82%, y 40%–56%) · appears, slides rightward, ease-out · #181514 · text “Approximate / ANN / NearestNeighbour” · [crop](shots/shot_008_el_08.jpg)
9. 147.23–147.37s · middle left (x 7%–36%, y 55%–56%) · appears, instant · #a4a19f · text “CCURACY / PGVECTOR·ENOUGH√” · [crop](shots/shot_008_el_09.jpg)
10. 147.77–147.97s · middle (x 7%–73%, y 60%–68%) · appears, linear · #e7cfc7 · text “DON'TOVER-ENGINEERIT” · [crop](shots/shot_008_el_10.jpg)
11. 149.23–149.30s · middle (x 7%–80%, y 18%–56%) · changes, instant · #2c2928 · text “TRICKQUESTION / IstheVectorDBmatch / FULLSCAN” · [crop](shots/shot_008_el_11.jpg)

</details>

<details><summary>Motion #9 149.3–158.5s (dissolve in) · 12 events</summary>

![#9 149.3–158.5s (dissolve in)](shots/shot_009_strip.jpg)

- Ground #f8f7f5; other main colours #e6e5e3 #cac8c8 #aba9a9
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#9 149.3–158.5s (dissolve in)](shots/shot_009_elements.jpg)

1. 149.37–149.43s · top (x 7%–91%, y 11%–14%) · disappears, instant · #dfdcda · text “04 INTERVIEW / DNE CATCH / *BOTTOM LINE” · [crop](shots/shot_009_el_01.jpg)
2. 149.37–149.43s · top left (x 7%–53%, y 15%–21%) · disappears, instant · #aaa7a4 · text “DNE CATCH / A vector DB for / *BOTTOM LINE” · [crop](shots/shot_009_el_02.jpg)
3. 149.37–149.43s · middle (x 7%–82%, y 22%–56%) · disappears, instant · #43403f · text “every project? / No! / FEW THOUSAND CHUNHS” · [crop](shots/shot_009_el_03.jpg)
4. 149.37–149.43s · middle (x 7%–73%, y 60%–66%) · disappears, instant · #ebd3cb · text “DON'T OVER-ENGINEER IT / Stay tuned.” · [crop](shots/shot_009_el_04.jpg)
5. 153.63–153.77s · top left (x 7%–27%, y 12%–14%) · disappears, moves leftward, instant · #aaa7a4 · text “DNE CATCH / *BOTTOM LINE” · [crop](shots/shot_009_el_05.jpg)
6. 153.63–154.03s · middle (x 7%–82%, y 24%–50%) · changes, moves rightward, linear · #dfe2e8 · text “every project? / No! / FEW THOUSAND CHUNHS” · [crop](shots/shot_009_el_06.jpg)
7. 153.63–153.90s · middle right (x 71%–100%, y 24%–49%) · changes, moves upward, ease-in-out · #faf7f4 · [crop](shots/shot_009_el_07.jpg)
8. 153.77–154.03s · top (x 7%–71%, y 15%–20%) · appears, slides leftward, linear · #7c7976 · text “DNE CATCH / A vector DB for / *BOTTOM LINE” · [crop](shots/shot_009_el_08.jpg)
9. 154.83–155.17s · middle (x 33%–60%, y 31%–51%) · changes, moves upward, linear · #efe8dd · text “Meaning → arrows. / SHARE / Send” · [crop](shots/shot_009_el_09.jpg)
10. 155.70–155.90s · middle (x 33%–56%, y 35%–39%) · appears, slides rightward, linear · #f7f3ee · text “Meaning → arrows. / SHARE” · [crop](shots/shot_009_el_10.jpg)
11. 156.97–157.23s · middle left (x 7%–44%, y 64%–70%) · appears, linear · #969390 · text “DON'T OVER-ENGINEER IT / Stay tuned.” · [crop](shots/shot_009_el_11.jpg)
12. 157.37–157.70s · bottom right (x 73%–82%, y 65%–70%) · appears, linear · #efded8 · [crop](shots/shot_009_el_12.jpg)

</details>

### Real material in the picture (the original files are needed)

1 shots, 21.1s (13%) contain real material (screen recordings, screenshots, photos, embedded video); a model cannot stand in for them:

- Shot #5 (01:00.567): UI screenshot, part of the frame x7% y22% w77% h37%

## Shot list

| # | Time | Length | Base picture | Material | Overlays | Camera | Picture | Remake |
|---|---|---|---|---|---|---|---|---|
| 1 | 00:00.000 | 17.10s | code / template render 87% | rendered by the creator | — | static | Hook — the rejected resume vs the 1-seco… | code render · Part 1 |
| 2 | 00:17.100 | 3.97s | code / template render 86% | rendered by the creator | — | static | Creator photo inside a phone frame (tran… | code render · Part 1 |
| 3 | 00:21.067 | 25.53s | code / template render 94% | rendered by the creator | — | static | CTRL+F fails; meaning becomes vectors (a… | code render · Part 1 |
| 4 | 00:46.600 | 13.97s | code / template render 94% | rendered by the creator | — | static | The brute-force problem: meaning yes, sp… | code render · Part 1 |
| 5 | 01:00.567 | 21.10s | code / template render 91% | mixed (includes real material): UI screenshot | — | static | HNSW as a road map: highways, main roads… | code render · Part 1 |
| 6 | 01:21.667 | 11.27s | code / template render 94% | rendered by the creator | — | static | Approximate vs exact: a little less accu… | code render · Part 1 |
| 7 | 01:32.933 | 31.23s | code / template render 91% | rendered by the creator | — | static | Trick question + full-scan failure. | code render · Part 1 |
| 8 | 02:04.167 | 25.13s | code / template render 92% | rendered by the creator | — | static | The catch: don't over-engineer — Postgre… | code render · Part 1 |
| 9 | 02:29.300 | 9.23s | code / template render 93% | rendered by the creator | — | static | Bottom line + follow CTA. | code render · Part 1 |

## Open questions

- voice source to confirm: leaning to confirm (43%)

## Appendix

### Shot by shot

Evidence, probabilities, text tracks and prompts per shot. Folded by default.

<details><summary>#1 00:00.000–00:17.100 · code / template render</summary>

![shot_001](shots/shot_001.jpg)

- Probabilities: code / template render 83%, screen recording / screenshot 9%, 2D animation 2%（fused_agent）
- Material: rendered by the creator
- 94% of adjacent frames are exact duplicates, only local elements move (typical of template / motion-graphics animation, or a hold with local motion)
- On a light ground the dark part is almost all thin lines / dots (only 11% shade gently): line art, generative strokes or dot graphics, not a shaded photo or 3D surface
- Rendered texture: 82% flat colour blocks, 95% of pixels use only 5 colours, 37% axis-aligned edges
- 100% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- [spideyyy-agent review] Hook: AI INTERVIEW PREP title, API Engineer resume card, CTRL+F 0 results, REJECTED stamp, 1-sec shortlist. Flat cream paper stage, serif display type.
- Picture: Hook — the rejected resume vs the 1-second AI shortlist.
- Text track (text in the picture/bottom): Bothmeanthesamework!
- Text track (text in the picture/middle): RESUME / API Engineer
- Text track (text in the picture/middle): CTRL+F / Backend Developer / 0results / Noresultsfound!
- Text track (text in the picture/middle): REJECTED
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#2 00:17.100–00:21.067 · code / template render</summary>

![shot_002](shots/shot_002.jpg)

- Probabilities: code / template render 80%, live action 5%, 3D render 4%（fused_agent）
- Material: rendered by the creator
- Rendered texture: 76% flat colour blocks, 95% of pixels use only 19 colours, 57% axis-aligned edges
- 97% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- Duplicate frames follow a 24→60 pattern (50%, period 2): a 24/25fps source transcoded up, typical of AI-generated video, 3D / animation renders or cinema footage
- [spideyyy-agent review] Phone frame containing a REAL PHOTO of a man (moustache, maroon shirt, arms crossed) — the creator, inside a code-rendered card. Photo is embedded, not the base picture.
- Picture: Creator photo inside a phone frame (transition beat).
- Text track (text in the picture/middle): CTRL+F
- Text track (text in the picture/middle): 30YEARS / 30YEARSINDUSTRY
- Text track (text in the picture/top): Jwuodg...? / oda...?
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#3 00:21.067–00:46.600 · code / template render</summary>

![shot_003](shots/shot_003.jpg)

- Probabilities: code / template render 84%, 3D render 8%, 2D animation 2%（fused_agent）
- Material: rendered by the creator
- Motion beats within the shot: 27.27s, 40.37s, 43.17s
- 82% of adjacent frames are exact duplicates, only local elements move (typical of template / motion-graphics animation, or a hold with local motion)
- On a light ground the dark part is almost all thin lines / dots (only 11% shade gently): line art, generative strokes or dot graphics, not a shaded photo or 3D surface
- Rendered texture: 93% flat colour blocks, 95% of pixels use only 1 colours, 35% axis-aligned edges
- 100% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- [spideyyy-agent review] Chapter 01 CTRL+F + Chapter 02 MEANING: normal database SELECT * FROM, 0 rows; words become number lists [0.12, -0.48, 0.91, 0.07]; VECTOR = ARROW; meaning-space diagram, same meaning same direction, small angle.
- Picture: CTRL+F fails; meaning becomes vectors (arrows in meaning space).
- Text track (text in the picture/middle): RAG√ / LAST VIDE0 / SELE
- Text track (text in the picture/middle): SQL
- Text track (text in the picture/top): CUT TO: / * AI INTERVIEWS / VECTOR DB-01 CTRL+F·02 MEANING·03 SPEED· / *WHATDIDTHEAIDO?
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#4 00:46.600–01:00.567 · code / template render</summary>

![shot_004](shots/shot_004.jpg)

- Probabilities: code / template render 76%, 3D render 15%, 2D animation 2%（fused_agent）
- Material: rendered by the creator
- Motion beats within the shot: 50.33s
- 84% of adjacent frames are exact duplicates, only local elements move (typical of template / motion-graphics animation, or a hold with local motion)
- Rendered texture: 91% flat colour blocks, 95% of pixels use only 2 colours, 42% axis-aligned edges
- 100% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- [spideyyy-agent review] Chapter 03 SPEED opens: BRUTE FORCE COST, Meaning vs Speed, 31 / 1,00,00,000 chunks.
- Picture: The brute-force problem: meaning yes, speed no.
- Text track (text in the picture/middle): SQL / SELECT*FROM / APIENGINEER / AI
- Text track (text in the picture/middle): NUMBERSLIST / [0.12,-0.48,0.91,0.07,
- Text track (text in the picture/middle): Embedding
- Text track (text in the picture/middle): = Vector
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#5 01:00.567–01:21.667 · code / template render; brings in real material (UI screenshot)</summary>

![shot_005](shots/shot_005.jpg)

- Probabilities: code / template render 75%, 3D render 14%, 2D animation 2%（fused_agent）
- Material: mixed (includes real material): UI screenshot
  - UI screenshot: a light UI panel holding 6 text items (6 of them small type)
- Motion beats within the shot: 79.77s
- 93% of adjacent frames are exact duplicates, only local elements move (typical of template / motion-graphics animation, or a hold with local motion)
- OCR reads 5 lines of small text: the frame holds a UI / document screenshot
- Rendered texture: 83% flat colour blocks, 95% of pixels use only 2 colours, 29% axis-aligned edges
- 100% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- [spideyyy-agent review] HNSW = MAP ZOOM-IN: Hyderabad to Bangalore map, 3 layers — Highways (few nodes), Main roads (more nodes), Street level (all chunks).
- Picture: HNSW as a road map: highways, main roads, street level.
- Text track (text in the picture/middle): MEANING SPACE
- Text track (text in the picture/middle): Chef / RESTAPIDeveloper / APIEngineer
- Text track (text in the picture/middle): GraphicDesigner / Graphic Designer
- Text track (text in the picture/middle): Samemeaning→samedirection / Small angle
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed; real material the user must supply: UI screenshot (part of the frame x7% y22% w77% h37%)

</details>

<details><summary>#6 01:21.667–01:32.933 · code / template render</summary>

![shot_006](shots/shot_006.jpg)

- Probabilities: code / template render 85%, 3D render 7%, 2D animation 2%（fused_agent）
- Material: rendered by the creator
- Motion beats within the shot: 83.70s
- 88% of adjacent frames are exact duplicates, only local elements move (typical of template / motion-graphics animation, or a hold with local motion)
- On a light ground the dark part is almost all thin lines / dots (only 3% shade gently): line art, generative strokes or dot graphics, not a shaded photo or 3D surface
- Rendered texture: 83% flat colour blocks, 95% of pixels use only 3 colours, 30% axis-aligned edges
- 100% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- [spideyyy-agent review] Approximate search: MOST PEOPLE YES FOUND, a little less accuracy — the tradeoff, stated plainly.
- Picture: Approximate vs exact: a little less accuracy, much more speed.
- Text track (text in the picture/middle): 1/1,00,00,000 / 40/1,00,00,000 / SUPERSLOW / SUPER SLOW
- Text track (text in the picture/middle): Smart algorithm:
- Text track (text in the picture/middle): HNSW
- Text track (text in the picture/top): VECT0R DB-01CTRL+F.02 MEANING.03SPEED·84 / *BRUTEFORCECOST / VECTORDB-O1CTRL+F / ·O2 MEANING·O3 SPEED.O4 INTERVIEW
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#7 01:32.933–02:04.167 · code / template render</summary>

![shot_007](shots/shot_007.jpg)

- Probabilities: code / template render 74%, 3D render 15%, 2D animation 2%（fused_agent）
- Material: rendered by the creator
- Motion beats within the shot: 98.37s, 122.10s
- 92% of adjacent frames are exact duplicates, only local elements move (typical of template / motion-graphics animation, or a hold with local motion)
- OCR reads 6 lines of small text: the frame holds a UI / document screenshot
- Rendered texture: 84% flat colour blocks, 95% of pixels use only 2 colours, 21% axis-aligned edges
- 100% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- [spideyyy-agent review] Chapter 04 INTERVIEW: TRICK QUESTION (Is the Vector DB match...?), FULL SCAN — BEST BARELY MISSED.
- Picture: Trick question + full-scan failure.
- Text track (text in the picture/middle): TOP / BANGALORE / Highways / Fewnodes
- Text track (text in the picture/middle): MIDDLE / Morenodes
- Text track (text in the picture/middle): BOTTOM / All chunks
- Text track (text in the picture/middle): API Engineer
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#8 02:04.167–02:29.300 · code / template render</summary>

![shot_008](shots/shot_008.jpg)

- Probabilities: code / template render 76%, 3D render 14%, 2D animation 2%（fused_agent）
- Material: rendered by the creator
- Motion beats within the shot: 131.13s, 133.03s, 140.80s, 146.10s
- 85% of adjacent frames are exact duplicates, only local elements move (typical of template / motion-graphics animation, or a hold with local motion)
- Rendered texture: 90% flat colour blocks, 95% of pixels use only 2 colours, 32% axis-aligned edges
- 100% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- [spideyyy-agent review] ONE CATCH: A vector DB for every project? No! FEW THOUSAND CHUNKS: POSTGRES PGVECTOR ENOUGH. DON'T OVER-ENGINEER IT.
- Picture: The catch: don't over-engineer — Postgres pgvector is enough for small data.
- Text track (text in the picture/middle): IstheVectorDBmatch / BEST·RARELY MISSED / FOUND / every project?
- Text track (text in the picture/middle): Approximate / ANN / POSTGRES / CREATEEXTENSIONVeCtor;
- Text track (text in the picture/middle): NearestNeighbour / CCURACY / alittleless / PGVECTOR·ENOUGH√
- Text track (text in the picture/middle): PEED / DON'TOVER-ENGINEERIT
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#9 02:29.300–02:38.533 · code / template render</summary>

![shot_009](shots/shot_009.jpg)

- Probabilities: code / template render 83%, 3D render 8%, 2D animation 2%（fused_agent）
- Material: rendered by the creator
- 81% of adjacent frames are exact duplicates, only local elements move (typical of template / motion-graphics animation, or a hold with local motion)
- On a light ground the dark part is almost all thin lines / dots (only 9% shade gently): line art, generative strokes or dot graphics, not a shaded photo or 3D surface
- Rendered texture: 90% flat colour blocks, 95% of pixels use only 3 colours, 21% axis-aligned edges
- 100% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- [spideyyy-agent review] BOTTOM LINE: Speed leads to roads. Closer: Preparing for AI interviews? SHARE / Send / Stay tuned. Phone + earphones image.
- Picture: Bottom line + follow CTA.
- Text track (text in the picture/middle): every project?
- Text track (text in the picture/middle): No! / Meaning → arrows. / SHARE
- Text track (text in the picture/middle): FEW THOUSAND CHUNHS / Send / Sent
- Text track (text in the picture/middle): POSTGRES / CREATE EXTENSION VeCtor
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

### Metadata clues

- Encoder: `Lavf62.12.102`

### Notes

- Deterministic forensics is reliable on motion, whole-frame pan/zoom, rendered texture and 24→30 fps conversion; telling live action from AI from 3D relies on the VLM and human review.
- Platform transcoding usually strips metadata; missing metadata proves nothing.
- The full data is in `breakdown.json`; agents read the compact view with `rea-video summary`.
