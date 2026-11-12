# Video breakdown: llm-inference-reference.mp4

**Verdict**: code / template render 100%; real material used: logo / brand mark (20.4s), UI screenshot (9.3s); audio: voice + 96 sound effects; packaging: 198 subtitle lines, 85 sound effects land on text / sticker pops

- 92.533s · 720×1280 · 30.0fps · 9:16; 10 shots, 9.25s average; transitions: cut×6, dissolve×3
- Confidence (duration-weighted) 92%; decided by: deterministic forensics + agent image review; spideyyy-agent reviewed 10/10 shots by eye; merged into the verdict
- Remake: code render / screen capture 10 shots → 1 code project (see “Remake plan”)
- ⚠️ 1 open questions, see “Open questions” first: voice source to confirm: leaning to confirm (43%)

<!--mix-->

| Base picture | Duration | Share |
|---|---|---|
| code / template render | 92.53s | 100% |

![storyboard](storyboard.jpg)

## Content and structure

- No whole-video summary (needs the VLM or an agent watching the full video); subtitle text is under “Packaging layer”

## Cast, scenes and props

- No cast extracted (needs the VLM whole-video pass, or an agent filling top-level `cast` in `review_answers.json`)

**Scenes**

| Scene | Where | When | Set / light | Shots |
|---|---|---|---|---|
| S1 | A flat cream canvas (code-rendered stage, 720x1280) | whole video 0-92.5s | Warm cream background #F4EBCE; dark near-black wipe transitions between scenes; vector cards, grids, bars and diagrams appear, animate and leave; word captions run along the bottom | #1, #2, #3, #4, #5, #6, #7, #8, #9, #10 |

**Props / products / logos**

- practicalskills.ai wordmark + brain-and-gear logo (shots #1, #2, #3, #4, #5, #6, #7, #8, #9, #10): Persistent bottom-centre watermark (0-88.9s, small) and large centre in the CTA (88.7-92.5s); '.ai' in orange
- vLLM wordmark (shots #4, #9): Real brand wordmark; large in shot 4 (with the orange '3') and as a small label in shot 9
- GPU chip icon (shots #1, #2, #4): Grey flat chip glyph, top-centre in shots 1-2, below the inference-engine window in shot 4
- Pink brain icon (shots #4): Flat brain glyph labelled TRAINED MODEL inside the inference-engine window
- CACHE HIT stamp (shots #8): Tilted green outline stamp that pops onto the prefix-caching scene

## Sound

![audio](audio.png)

- loudness -16.9 dBFS, peak -0.9 dBFS; each clip carries its own sound (background jumps 21.0dB at cuts vs 5.5dB within shots)
- Sources: Video type: voice-over / talking head + music → voice: TTS voice-over (leaning, to confirm); SFX: added in post from an SFX library / editor (leaning, to confirm)

**Voice**

- 42% of the duration; pitch about 121.2Hz (male-leaning); sung
- Source: to confirm (tts 43%, human_recording 43%, ai_video_native 14%)
- Remake: capsule-cinema DoubaoTTSTool / UniversalTTSTool (or a MiniMax cloned voice); use duration-controlled TTS when it must fit the original time window

**Music**

- No sustained music bed detected

**Sound effects** (96)

<details><summary>all 60 sound effects</summary>

| Time | Type | Description | On screen | Basis |
|---|---|---|---|---|
| 0.42s | ding | — | subtitle "LLM INFERENCE EN" appears | signal candidate (low confidence) |
| 2.58s | ding | — | — | signal candidate (low confidence) |
| 3.23s | whoosh | — | — | signal candidate (low confidence) |
| 4.95s | ding | — | subtitle "an" appears | signal candidate (low confidence) |
| 5.27s | pop | — | subtitle "every user sends" appears | signal candidate (low confidence) |
| 5.54s | typing | — | subtitle "chatbot every" appears | signal candidate (low confidence) |
| 6.07s | pop | — | text label "Support chat" appears | signal candidate (low confidence) |
| 6.93s | hit | text label "and" appears | subtitle "What's your refu" appears | deterministic_anchored |
| 7.35s | ding | — | — | signal candidate (low confidence) |
| 8.59s | pop | text label "sent" appears | text label "sent" appears | deterministic_anchored |
| 9.09s | whoosh | text label "30" appears | text label "30" appears | deterministic_anchored |
| 10.03s | pop | styled text "Request2" appears | styled text "Request2" appears | deterministic_anchored |
| 10.62s | whoosh | styled text "Request3" appears | styled text "Request3" appears | deterministic_anchored |
| 11.45s | pop | text label "to store its" appears | subtitle "to store its" appears | deterministic_anchored |
| 12.53s | pop | text label "context so if" appears | subtitle "if" appears | deterministic_anchored |
| 12.72s | pop | — | subtitle "context" appears | signal candidate (low confidence) |
| 14.98s | ding | text label "like" appears | subtitle "like" appears | deterministic_anchored |
| 16.05s | whoosh | text label "GPU" appears | text label "GPU" appears | deterministic_anchored |
| 16.87s | ding | text label "more" appears | subtitle "more" appears | deterministic_anchored |
| 18.09s | ding | text label "managing" appears | subtitle "MANAGING MEMORY" appears | deterministic_anchored |
| 19.05s | ding | — | subtitle "USEFUL WORK" appears | signal candidate (low confidence) |
| 21.47s | ding | text label "it's the" appears | subtitle "it's the" appears | deterministic_anchored |
| 22.15s | ding | — | subtitle "that executes" appears | signal candidate (low confidence) |
| 23.01s | ding | text label "that" appears | subtitle "that" appears | deterministic_anchored |
| 23.89s | pop | text label "model" appears | subtitle "model" appears | deterministic_anchored |
| 24.82s | pop | — | text label "yscheduling" appears | signal candidate (low confidence) |
| 25.04s | pop | text label "TRAINED MODEL" appears | text label "TRAINED MODEL" appears | deterministic_anchored |
| 25.50s | pop | text label "and" appears | text label "and" appears | deterministic_anchored |
| 25.87s | ding | — | subtitle "MEMORY" appears | signal candidate (low confidence) |
| 26.92s | ding | text label "VLLM" appears | text label "VLLM" appears | deterministic_anchored |
| 28.06s | ding | counter "2" appears | counter "2" appears | deterministic_anchored |
| 28.94s | ding | — | subtitle "KEY TECHNIQUES" appears | signal candidate (low confidence) |
| 30.96s | whoosh | static sticker / image appears | subtitle "Slot4" appears | deterministic_anchored |
| 32.59s | pop | static sticker / image appears | — | deterministic_anchored |
| 32.76s | whoosh | text label "to" appears | text label "to" appears | deterministic_anchored |
| 33.13s | pop | text label "finish" appears | text label "finish" appears | deterministic_anchored |
| 34.17s | ding | text label "as" appears | text label "as" appears | deterministic_anchored |
| 36.51s | whoosh | text label "BATCHING" appears | text label "BATCHING" appears | deterministic_anchored |
| 36.93s | whoosh | text label "so the" appears | text label "so the" appears | deterministic_anchored |
| 37.09s | ding | text label "busy" appears | text label "busy" appears | deterministic_anchored |
| 37.48s | ding | text label "Slot4" appears | subtitle "BUSY" appears | deterministic_anchored |
| 38.12s | ding | — | text label "Asnq" appears | signal candidate (low confidence) |
| 38.63s | pop | — | text label "different" appears | signal candidate (low confidence) |
| 43.56s | whoosh | — | subtitle "back" appears | signal candidate (low confidence) |
| 44.31s | pop | text label "earlier tokens i" appears | text label "earlier tokens i" appears | deterministic_anchored |
| 44.84s | pop | — | text label "of earlier" appears | signal candidate (low confidence) |
| 45.58s | ding | — | counter "0.73-0.630.37 0." appears | signal candidate (low confidence) |
| 46.54s | pop | — | subtitle "0.67-0.50 0.810." appears | signal candidate (low confidence) |
| 47.50s | pop | text label "K 0.44-0.380.68 " appears | text label "K 0.44-0.380.68 " appears | deterministic_anchored |
| 47.72s | ding | — | — | signal candidate (low confidence) |
| 48.40s | pop | — | subtitle "REQUEST3" appears | signal candidate (low confidence) |
| 48.82s | pop | text label "request" appears | subtitle "each" appears | deterministic_anchored |
| 50.78s | whoosh | text label "wastes" appears | subtitle "block" appears | deterministic_anchored |
| 51.19s | pop | static sticker / image appears | — | deterministic_anchored |
| 52.71s | whoosh | — | — | signal candidate (low confidence) |
| 54.54s | ding | — | — | signal candidate (low confidence) |
| 54.86s | whoosh | — | — | signal candidate (low confidence) |
| 54.95s | whoosh | — | — | signal candidate (low confidence) |
| 55.38s | pop | text label "blocks" appears | text label "blocks" appears | deterministic_anchored |
| 55.61s | whoosh | text label "live" appears | text label "live" appears | deterministic_anchored |

</details>

- Source: added in post from an SFX library / editor (library_editor 57%, ai_native 29%, live_sync 14%)
- Remake: Place by timestamp: capsule-cinema SoundEffectsTool / an SFX library, or synthesise procedurally like the plush recipe (pitched to the music key)

- Separated stems: `stems/original.wav` (original), `stems/vocals.wav` (dry voice; transient sound effects land here too), `stems/music.wav` (music + ambience)
<!--stems-->

## Camera, lighting and editing

- Visual style: Flat vector motion-graphics explainer, 9:16 vertical. Cream canvas (#F4EBCE) with warm-black text, bright orange accent, blue/purple/pink/green data colours. Bold sans titles, word-by-word bottom capt
- Editing: 5.8 cuts per minute, 9.25s average shot; no live-action shots

- Note: lighting ratio, soft / hard, colour temperature and shot size are measured on the subject's pixels (the face when there is one, otherwise the in-focus region, which is an estimate); platform transcodes crush the shadows, so hardness and fill read conservative; camera angle, light source, catchlight and rim light follow the image readers. Where measurement and readers disagree, both are listed.

## Packaging layer (subtitles / styled text / stickers / sound-effect hits)

- 198 subtitle lines (bottom/middle/top, up to 5 rows): black text, keywords highlighted in black, line height 2.5%; entrance: hard in×111, scale pop×31, slide in×8, type-on×8, fade in×5; keywords change colour as they are spoken
- styled text ×15 (multi-colour / gradient, pop-in entrance, yellow fill, thick outline, large size, tilted, red fill, blue fill, green fill): "users", "Request2", "Request 1", "Request3", "REQUEST 2", "4" …
- title ×1: "VLLM"
- text label ×221 (19 of them follow an object): "practicalskill", "REQUESTS  SEC", "LM NN", "Support chat", "Support chat", "Items" …
- counter ×8: "2", "3", "-0.83", "0.73-0.630.37 ", "-0.260.23", "0.50" …
- SFX hits on: text label in ×53, subtitle in ×28, styled text in ×2, counter_in ×2
- Exports: `packaging/subtitles.srt`, `packaging/overlays.ass`, `packaging/timeline.json` (SRT is the subtitle timeline; ASS carries colour, outline, position and entrance animation, swap in the original font; timeline.json is the full timeline)

<details><summary>text timeline (120 rows)</summary>

| Time | Kind | Text | Style | In / out | SFX |
|---|---|---|---|---|---|
| 0.00–0.60s | subtitle | do inference | black text, line height 3.1% (about 40px) | hard out | — |
| 0.00–0.60s | subtitle | how | orange text, keywords highlighted in orange, line height 2.9% (about 37px) | — | — |
| 0.50–4.20s | subtitle | LLM ⏎ INFERENCE ⏎ ENGINES | black text, line height 4.7% (about 60px) | fade in / hard out | ding |
| 0.50–2.10s | subtitle · follows an object | engines like | orange text, keywords highlighted in black, line height 2.9% (about 37px) | hard in / shrink out | — |
| 1.00–1.60s | subtitle · follows an object | like vllm | black text, line height 3.0% (about 39px) | — | — |
| 1.50–2.10s | subtitle | vllm | black text, line height 3.0% (about 39px) | hard in / hard out | — |
| 2.30–3.10s | subtitle | at | black text, line height 2.5% (about 32px) | hard in / hard out | — |
| 2.30–3.50s | subtitle | serve llms | orange text, keywords highlighted in black, line height 2.8% (about 36px) | hard in / hard out | — |
| 3.50–4.40s | subtitle | imagine | black text, line height 3.0% (about 39px) | hard in | — |
| 3.50–4.40s | subtitle | scale | black text, line height 2.9% (about 38px) | hard in / hard out | — |
| 4.40–5.10s | subtitle | ai | black text, line height 3.0% (about 38px) | hard in | — |
| 4.40–4.70s | subtitle | you're | orange text, keywords highlighted in orange, line height 3.2% (about 41px) | hard in / hard out | — |
| 4.50–5.10s | subtitle · follows an object | running | orange text, keywords highlighted in black, line height 2.9% (about 38px) | pop / shrink out | — |
| 5.00–5.10s | subtitle | an | orange text, keywords highlighted in orange, line height 2.4% (about 31px) | hard in | ding |
| 5.30–5.60s | subtitle | every user sends | black text, line height 3.0% (about 38px) | hard in / hard out | pop |
| 5.50–6.10s | subtitle · follows an object | chatbot every | orange text, keywords highlighted in black, line height 3.0% (about 38px) | hard out | typing |
| 5.60–6.70s | subtitle | sends | black text, line height 3.1% (about 40px) | hard in | — |
| 5.90–6.10s | subtitle | user | black text, line height 2.5% (about 32px) | hard in / hard out | — |
| 6.00–9.70s | subtitle | Support chat | black text, line height 3.0% (about 39px) | slide in / hard out | — |
| 6.40–9.70s | subtitle | Do you ship to Canada? | black text, line height 3.5% (about 45px) | hard in / hard out | — |
| 6.50–7.60s | subtitle | the | orange text, keywords highlighted in black, bold, line height 2.8% (about 36px) | shrink out | — |
| 7.00–9.70s | subtitle | What's your refund policy? | white text, black box, line height 2.4% (about 31px) | hard in / hard out | hit |
| 7.00–7.20s | subtitle | and | black text, line height 2.7% (about 35px) | hard in / hard out | — |
| 7.00–7.60s | subtitle | a prompt and | orange text, keywords highlighted in black, line height 2.9% (about 38px) | hard in / hard out | — |
| 7.80–8.80s | subtitle | model | black text, line height 2.7% (about 35px) | hard in / hard out | — |
| 7.80–8.80s | subtitle | generates | orange text, keywords highlighted in black, line height 2.9% (about 36px) | hard in / hard out | — |
| 8.00–8.30s | subtitle | tokens one | black text, line height 2.8% (about 36px) | hard in / hard out | — |
| 8.00–9.10s | subtitle | can | black text, white outline, line height 1.9% (about 24px) | type-on / hard out (bounces / changes colour midway) | — |
| 8.00–9.10s | subtitle | TOKENS | white text, line height 2.4% (about 31px) | pop / slide out | — |
| 8.50–8.70s | subtitle | 5 | orange text, keywords highlighted in orange, line height 2.3% (about 29px) | hard in / hard out | — |
| 8.50–8.80s | subtitle | one | orange text, keywords highlighted in orange, line height 2.5% (about 32px) | hard in / hard out | — |
| 8.80–10.00s | subtitle · follows an object | each | orange text, keywords highlighted in black, line height 3.0% (about 39px) | hard in / hard out | — |
| 8.80–10.00s | subtitle | at a time | orange text, keywords highlighted in black, line height 2.7% (about 34px) | hard in / hard out | — |
| 9.90–13.10s | subtitle | 15tokens | blue text, line height 2.3% (about 30px) | hard in / hard out | — |
| 10.00–13.10s | subtitle | 13tokens | blue text, line height 2.3% (about 30px) | pop / hard out | — |
| 10.00–10.60s | subtitle | memory | orange text, keywords highlighted in black, line height 3.3% (about 42px) | hard in / hard out | — |
| 10.00–10.60s | subtitle · follows an object | request needs | orange text, keywords highlighted in black, line height 2.9% (about 38px) | hard in / hard out | — |
| 10.50–10.60s | subtitle | nd6 | black text, line height 2.7% (about 35px) | hard in / hard out | — |
| 11.00–12.10s | subtitle | growing | orange text, keywords highlighted in black, bold, line height 3.4% (about 44px) | hard out | — |
| 11.50–12.10s | subtitle | to store its | orange text, keywords highlighted in black, line height 2.9% (about 36px) | hard in / hard out | pop |
| 11.50–12.40s | subtitle | to | black text, line height 2.5% (about 32px) | hard in | — |
| 12.40–12.70s | subtitle | context so if | orange text, keywords highlighted in black, line height 3.0% (about 39px) | hard in / hard out | — |
| 12.60–13.40s | subtitle | if | black text, line height 2.7% (about 34px) | slide out | pop |
| 12.70–13.50s | subtitle | context | black text, line height 2.9% (about 37px) | hard in | pop |
| 13.00–19.80s | subtitle | GPU | white text, grey outline, line height 2.8% (about 36px) | pop / shrink out | — |
| 13.00–13.60s | subtitle | serve requests naively | black text, line height 2.7% (about 34px) | type-on / hard out | — |
| 13.50–14.50s | subtitle | you serve | orange text, keywords highlighted in black, line height 3.1% (about 39px) | shrink out | — |
| 13.60–14.40s | subtitle | naively | black text, line height 3.8% (about 48px) | hard in / slide out | — |
| 13.60–14.40s | subtitle | requests | black text, line height 2.7% (about 34px) | hard in / hard out | — |
| 14.50–15.10s | subtitle | framework | black text, line height 2.9% (about 36px) | hard out | — |
| 14.50–15.50s | subtitle | with a | black text, line height 3.0% (about 39px) | shrink out | — |
| 15.00–15.10s | subtitle | like | black text, line height 2.9% (about 37px) | hard in / hard out | ding |
| 15.50–16.60s | subtitle | pytorch the gpu | orange text, keywords highlighted in black, bold, line height 3.6% (about 46px) | hard out | — |
| 15.50–16.60s | subtitle | spends | black text, line height 3.4% (about 43px) | hard out | — |
| 16.00–20.00s | subtitle | time | orange text, line height 1.7% (about 22px) | hard in / hard out (bounces / changes colour midway) | — |
| 16.00–16.20s | subtitle | gpu | black text, line height 3.0% (about 39px) | hard out | — |
| 16.90–17.20s | subtitle | more | yellow text, line height 2.4% (about 31px) | hard in / hard out | ding |
| 17.00–17.60s | subtitle · follows an object | time | orange text, keywords highlighted in black, line height 3.1% (about 39px) | hard in / hard out | — |
| 17.00–17.60s | subtitle · follows an object | waiting and | black text, line height 3.1% (about 40px) | pop / hard out | — |
| 17.40–20.00s | subtitle | WAITING | black text, line height 2.1% (about 27px) | hard in / hard out | — |
| 17.50–17.60s | subtitle | and | black text, line height 2.8% (about 36px) | hard in | — |
| 18.00–20.00s | subtitle | MANAGING MEMORY | black text, line height 1.9% (about 25px) | pop / hard out | ding |
| 18.00–18.60s | subtitle | managing | orange text, line height 3.2% (about 41px) | hard out | — |
| 18.00–19.10s | subtitle | than doing | orange text, keywords highlighted in black, bold, line height 3.5% (about 45px) | slide out | — |
| 18.50–18.80s | subtitle | memory | yellow text, orange outline, line height 2.4% (about 31px) | hard in / hard out | — |
| 19.00–20.00s | subtitle | USEFUL WORK | green text, white outline, line height 2.0% (about 26px) | pop / hard out | ding |
| 19.00–19.10s | subtitle | managing memory than  | black text, line height 2.9% (about 37px) | hard in / hard out | — |
| 19.40–19.70s | subtitle | useful | orange text, line height 3.1% (about 40px) | hard in / hard out | — |
| 19.40–20.00s | subtitle | work | orange text, line height 2.9% (about 37px) | hard in | — |
| 19.40–20.10s | subtitle | where | black text, line height 2.8% (about 35px) | hard in / shrink out | — |
| 20.00–20.20s | subtitle | useful work that's | orange text, orange outline, line height 2.6% (about 33px) | hard in / hard out | — |
| 20.50–26.60s | subtitle | INFERENCE ENGINE | black text, line height 1.7% (about 22px) | pop / shrink out | — |
| 20.50–20.60s | subtitle | inference engine comes | black text, line height 3.0% (about 39px) | hard in | — |
| 20.50–20.80s | subtitle | an | yellow text, orange outline, line height 2.3% (about 30px) | hard in / hard out | — |
| 20.50–21.70s | subtitle | comes | black text, line height 2.4% (about 31px) | hard in | — |
| 20.80–21.10s | subtitle | an inference | orange text, keywords highlighted in black, line height 2.7% (about 34px) | hard in / hard out | — |
| 20.80–21.10s | subtitle | engine | black text, line height 2.7% (about 34px) | hard in / hard out | — |
| 21.50–22.10s | subtitle · follows an object | it's the | black text, line height 3.2% (about 40px) | — | ding |
| 22.00–23.60s | subtitle | that executes | black text, line height 2.7% (about 35px) | hard out | ding |
| 22.00–23.60s | subtitle | software that | orange text, keywords highlighted in black, line height 2.9% (about 37px) | hard out | — |
| 22.50–26.80s | subtitle | GPU | white text, grey outline, line height 2.6% (about 34px) | pop / hard out | — |
| 23.00–23.10s | subtitle | that | black text, line height 3.2% (about 41px) | hard out | ding |
| 23.00–24.10s | subtitle | MODEL | black text, line height 2.0% (about 26px) | hard out | — |
| 23.80–24.80s | subtitle | model | black text, line height 2.9% (about 38px) | hard in | pop |
| 23.80–24.80s | subtitle | trained | orange text, keywords highlighted in black, line height 2.9% (about 37px) | — | — |
| 23.80–24.10s | subtitle | a | yellow text, line height 1.9% (about 25px) | hard in / hard out | — |
| 24.00–24.10s | subtitle | TRAINED | yellow text, line height 1.9% (about 24px) | hard out | — |
| 24.50–24.60s | subtitle | TRAINED MODEL | white text, line height 2.1% (about 27px) | hard in / hard out | — |
| 24.80–25.20s | subtitle | requests and | black text, line height 3.0% (about 39px) | hard in / slide out | — |
| 25.00–26.90s | subtitle | SCHEDULER | orange text, line height 2.0% (about 26px) | pop / hard out | — |
| 25.00–26.60s | subtitle | R1 ⏎ R2 | black text, white outline, line height 1.6% (about 20px) | type-on / shrink out (bounces / changes colour midway) | — |
| 25.50–26.60s | subtitle | R3 | black text, line height 1.6% (about 21px) | fade in / shrink out | — |
| 26.00–26.90s | subtitle | MEMORY | orange text, line height 2.0% (about 26px) | pop / hard out | ding |
| 26.00–26.60s | subtitle | R4 | black text, line height 1.8% (about 23px) | pop / hard out | — |
| 28.90–29.50s | subtitle | KEY TECHNIQUES | grey text, keywords highlighted in black, line height 2.0% (about 26px) | hard in / hard out | ding |
| 29.40–30.50s | subtitle · follows an object | first continuous | orange text, keywords highlighted in black, line height 3.0% (about 39px) | hard in / shrink out (bounces / changes colour midway) | — |
| 30.50–40.60s | subtitle | STATIC BATCH | grey text, line height 1.9% (about 25px) | pop / hard out (bounces / changes colour midway) | — |
| 30.50–40.10s | subtitle | Slot2 | grey text, line height 1.9% (about 24px) | pop | — |
| 30.50–31.80s | subtitle | instead of | black text, line height 3.0% (about 39px) | hard out | — |
| 30.80–39.60s | subtitle | Slot3 | grey text, line height 1.6% (about 20px) | pop | — |
| 30.90–40.10s | subtitle | Slot4 | grey text, line height 1.8% (about 23px) | hard in | whoosh |
| 31.80–32.80s | subtitle | for a | orange text, keywords highlighted in black, bold, line height 3.2% (about 41px) | — | — |
| 33.50–40.60s | subtitle | IDLE | orange text, line height 2.1% (about 27px) | hard in / hard out | — |
| 33.90–38.40s | subtitle | Slot1 | grey text, line height 1.8% (about 23px) | type-on / fade out | — |
| 34.00–40.10s | subtitle | Slot3 | grey text, line height 1.9% (about 24px) | fade in / shrink out | — |
| 34.00–40.10s | subtitle | Slot4 | grey text, line height 1.8% (about 23px) | pop / shrink out | — |
| 36.50–36.80s | subtitle | the gpu stays | black text, line height 3.7% (about 47px) | hard in / hard out | — |
| 37.50–40.10s | subtitle | BUSY | green text, keywords highlighted in green, line height 2.2% (about 28px) | hard in / hard out | ding |
| 38.80–39.20s | subtitle | have | black text, line height 2.5% (about 32px) | hard in / hard out | — |
| 40.00–40.10s | subtitle | 3 | grey text, line height 1.0% (about 13px) | hard in / hard out | — |
| 40.00–40.10s | subtitle | Slot4 | grey text, line height 1.8% (about 23px) | hard in | — |
| 40.50–41.10s | subtitle | paged | black text, line height 3.0% (about 39px) | hard in | — |
| 41.40–42.10s | subtitle | attention | orange text, keywords highlighted in orange, line height 3.0% (about 39px) | hard in / hard out | — |
| 42.40–43.60s | subtitle | can ⏎ be ⏎ sent | black text, white outline, line height 1.5% (about 19px) | type-on | — |
| 43.50–46.60s | subtitle | back | grey text, line height 1.9% (about 25px) | slide in / shrink out (bounces / changes colour midway) | whoosh |
| 43.80–48.00s | subtitle | K ⏎ 0.44-0.380.68 | blue text, white outline, line height 1.5% (about 19px) | type-on | — |
| 43.80–46.20s | subtitle | 0.44-0.380.68 | blue text, line height 1.9% (about 25px) | hard in / shrink out | — |
| 43.90–45.10s | subtitle | 0.90-0.490.06 ⏎ -0.840.570.50 | blue text, white outline, line height 1.8% (about 24px) | fade in / shrink out | — |
| 44.00–46.60s | subtitle | sent | grey text, keywords highlighted in black, line height 1.7% (about 22px) | — | — |
| 44.00–45.10s | subtitle | 0.11-0.440.52 ⏎ 0.39 ⏎ 0.02 ⏎ 1.00 ⏎ -0. | blue text, line height 1.9% (about 24px) | pop / hard out | — |

</details>

Remake: burn subtitles and styled text in with `packaging/overlays.ass` (ffmpeg -vf ass=overlays.ass), or rebuild them from timeline.json in CapCut / Remotion; stickers and GIFs need matching assets (meme / GIF libraries), crops are under packaging/.

## Remake plan

**code render / screen capture 10 shots → 1 code project**

### Code composition

One Remotion / HTML project rebuilt from the text tracks and layout (text and UI are 100% controllable; changing copy is a data change). An LLM can write this project directly.

- Part 1: shots #1, #2, #3, #4, #5, #6, #7, #8, #9, #10 (0.0–92.5s)

Remake assets (all in the report folder; hand them over together with the data below to whoever writes the code, or to an LLM):
- `shots/shot_XXX_first.jpg` / `_last.jpg`: first / last frame of each shot at full size, for layout, type size and margins
- `shots/shot_XXX_strip.jpg`: key frames about every 0.5 s, to follow the animation
- `shots/shot_XXX_elements.jpg` and `_el_NN.jpg` / `_st_NN.jpg` / `_ly_NN.jpg`: full-size crop of every element once settled, numbered as in the motion timeline; redraw shapes from them, cut out icons, logos and illustrations that cannot be redrawn
- `packaging/overlays.ass`, `packaging/timeline.json`: timing, position and colour of the text

How to build the pictures (by the measured picture type):
- kinetic type: Word-by-word spring() entrances (offset + scale + opacity), highlight boxes on key words; match font, size and leading from the frame
- vector shapes: SVG shapes + interpolate() / spring() keyframes, positions and timing measured from the frame
- data chart: SVG / D3 scales for axes and marks, numbers counted up with interpolate(), bars / lines grown with spring()
- line art / dots: SVG paths drawn on with stroke-dashoffset, or Canvas flow lines from a noise field / dots placed on a target shape; match stroke width, colour and density from the frame

| Shot | Time | Build | Picture | Camera | Colours | On-screen text |
|---|---|---|---|---|---|---|
| #1 | 0.0–13.1s | kinetic type | Hook + problem setup on the cream canvas. A 'Support chat' card sits centre; chat bubbles pop in one by one ('Do you ship to Canada?', "What's your refund policy?", 'Items can be sent back'), a 'TOKENS 5' counter ticks, then three Request pills (Request 1: 32 tokens, Request 2: 22, Request 3: 25) appear at top with dashed arrows dropping into a 'GPU memory' grid whose coloured squares (blue, pink, purple) fill cell by cell. Bottom word captions, practicalskills.ai watermark bottom-centre. | static | ground #f6edce · #eae0c6 #5c6af6 #cfbfa9 #ee608f | practicalskills.ai / LLM / INFERENCE / Suppor' / Support chat |
| #2 | 13.1–20.1s | vector shapes | The cost of naive serving. A grey GPU chip icon sits top-centre; coloured request dots fly in toward it. Below, a horizontal 'GPU' time bar (orange/grey/green segments) fills left to right with a moving playhead line and a 'time' arrow; under it three stacked bars grow: 'WAITING' (long, orange), 'MANAGING MEMORY' (grey), 'USEFUL WORK' (short, green). An orange flame icon appears above the GPU. Ends with an orange bar wiping up from the bottom (transition). | static frame, elements move inside it | ground #f1e5cd · #efdecc #9a9d93 #63676f #f49d0a | practicalskills.ai / USEFUL WORK / GPU / WAITING / MANAGING MEMORY |
| #3 | 20.1–20.2s | vector shapes | Transition flash: one near-black frame inside the orange wipe from shot 2 to shot 4. No content of its own. | static | ground #f6ebcf · #f7efd2 #ede5c8 | that's / ai |
| #4 | 20.2–29.5s | data chart | Definition of an inference engine. A cream 'INFERENCE ENGINE' window card (macOS traffic-light dots) fades in centre and fills in: pink brain icon labelled 'TRAINED MODEL', then a 'SCHEDULER' block (R1-R4 horizontal blue bars) and a 'MEMORY' grid. A vertical line drops from the card to a GPU chip icon below. The card then slides left and the vLLM wordmark pops in right with a huge orange '3' and 'KEY TECHNIQUES' beneath it. | static | ground #f6eed1 · #f0e6ca #fc691f #5c574c #d3bb9e | practicalskills.ai / GPU / INFERENCE ENGINE / TRAINED / MODEL / INFERENCEENGINE |
| #5 | 29.5–40.6s | data chart | Technique 1: continuous batching. Big black title 'CONTINUOUS BATCHING' top. A 'STATIC BATCH' panel (4 slots, blue bars with tan IDLE gaps that shift as requests finish) sits above a 'CONTINUOUS' panel (4 slots, solid blue bars filling, green 'BUSY' pill). The static bars animate to show idle gaps, then the continuous bars fill solid to show the GPU staying busy. | static | ground #f3ebce · #246dfc #f0c68a #babcb6 #8078b8 | practicalskills.ai / Slot4 / CONTINUOUS / BATCHING |
| #6 | 40.6–49.2s | line art / dots | Technique 2 setup: paged attention, part 1. Title 'PAGED ATTENTION' top. Token pills ('Items can be sent back in 30 days') sit left of two matrices labelled K and V — grids of small decimal numbers. The frame then shows four 'REQUEST 1-4' tables (grids of numbers) side by side. | static | ground #f7edd0 · #ede2cc #d2c9d3 #e1c5ac #9a948e | practicalskills.ai / PAGED / ATTENMON / ATTENMION / ATTENTION |
| #7 | 49.2–63.1s | data chart | Technique 2, part 2: the block table. A large empty grid (light tan cells) fills the frame; blue squares drop in one by one at scattered positions, then pink, purple and dark squares join until the grid is a mosaic. Below, a 'Block table' card (columns 0 1 2 3, values 3 17 42 66) and 'LIKE OS PAGES' with coloured dots and a green check appear. | static | ground #f5eace · #6063fa #ef608b #e1d4bf #d9b3c9 | practicalskills.ai / GPUMEMORY / GPU MEMORY / GPU |
| #8 | 63.1–81.5s | kinetic type | Technique 3: prefix caching. Title 'PREFIX CACHING' top. Left: a row of green 'CACHED' token blocks with a dashed arrow down to three rows of token blocks (green shared prefix boxed in orange, 'SAME PREFIX' label; blue, purple and pink tails). Right: a 'System prompt — 500 tokens' card, three black chat bubbles ('Where's my order?', 'Can I return shoes?', 'Do you ship to Canada?') whose grey token blocks fill green one row at a time, a tilted green 'CACHE HIT' stamp, and a 'PREFILL WORK' bar with a short orange segment. | static | ground #f3ebce · #dcd2b6 #a1b399 #151410 #279467 | practicalskills.ai / PREFIX / CACHING / PREAX / PREFX |
| #9 | 81.5–88.7s | kinetic type | Payoff. A transformer stack diagram (Embedding, Attention, Feed-forward, xN) with token pills ('What's your refund policy?') below it, and the big title 'WHAT IT CAN DO'. Then a vLLM grid (R1-R12) fills with green checkmarks, 'HOW' appears, and 'HOW EFFICIENTLY' replaces it with EFFICIENTLY in orange. | static | ground #f6ebcf · #dccbbb #86bca3 #f97736 #b8ada2 | practicalskills.ai / Feed-forward / Items |
| #10 | 88.7–92.5s | kinetic type | CTA / outro on the cream canvas. Three rows: a thumbs-up icon + 'LIKE', a green bookmark + 'SAVE', a blue paper plane + 'SHARE' — big black bold words. Below: 'Follow me for more such AI insights' and the large practicalskills.ai wordmark with its brain-and-gear logo, centred. | static | ground #fcf2c9 · #12120b #e0d0a8 #ab9f84 #34352e | practicalskills.ai / LIKE / SAVE / SHARE / Follow me for more such Al insights |

Per-shot motion timeline (measured: positions in % of frame width / height, colours sampled once the element settles; read together with the key-frame strip)

<details><summary>Motion #1 0.0–13.1s · 2 events</summary>

![#1 0.0–13.1s](shots/shot_001_strip.jpg)

- Ground #f6edce; other main colours #eae0c6 #5c6af6 #cfbfa9 #ee608f
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#1 0.0–13.1s](shots/shot_001_elements.jpg)

- S1. never moves: shape / text block · x 27%–34%, y 93%–97% · #646b7b · [crop](shots/shot_001_st_01.jpg)
- S2. never moves: shape / text block · x 35%–73%, y 93%–97% · #403b2f · text “practicalskills.ai” · [crop](shots/shot_001_st_02.jpg)
- Continuous layer: 2% of the frame moves through the whole shot (x 18%–76%, y 18%–89%), e.g. drifting gradients, particle flow, breathing glow
1. 4.07–4.40s · middle (x 4%–96%, y 14%–76%) · disappears, moves leftward, ease-in-out · #dec5b0 · text “LLM / INFERENCE / ENGINES” · [crop](shots/shot_001_el_01.jpg)
2. 6.47–11.20s · bottom right (x 76%–82%, y 85%–90%) · disappears, ease-in-out · #6c6558 · [crop](shots/shot_001_el_02.jpg)

</details>

<details><summary>Motion #2 13.1–20.1s (dissolve in) · 1 events</summary>

![#2 13.1–20.1s (dissolve in)](shots/shot_002_strip.jpg)

- Ground #f1e5cd; other main colours #efdecc #9a9d93 #63676f #f49d0a
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#2 13.1–20.1s (dissolve in)](shots/shot_002_elements.jpg)

- S1. never moves: shape / text block · x 0%–100%, y 0%–10% · #f7e9d0 · [crop](shots/shot_002_st_01.jpg)
- Continuous layer: 3% of the frame moves through the whole shot (x 7%–82%, y 12%–89%), e.g. drifting gradients, particle flow, breathing glow
1. 19.63–20.03s · middle (x 0%–100%, y 10%–100%) · appears, slides leftward, ease-in · #ff6216 · text “GPU / you / serve requests naively” · [crop](shots/shot_002_el_01.jpg)

</details>

<details><summary>Motion #3 20.1–20.2s · 0 events</summary>

![#3 20.1–20.2s](shots/shot_003_strip.jpg)

- Ground #f6ebcf; other main colours #f7efd2 #ede5c8
- No element motion measured (still picture or only slight changes)

</details>

<details><summary>Motion #4 20.2–29.5s · 10 events</summary>

![#4 20.2–29.5s](shots/shot_004_strip.jpg)

- Ground #f6eed1; other main colours #f0e6ca #fc691f #5c574c #d3bb9e
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#4 20.2–29.5s](shots/shot_004_elements.jpg)

- Continuous layer: 2% of the frame moves through the whole shot (x 11%–78%, y 16%–89%), e.g. drifting gradients, particle flow, breathing glow
1. 20.27–20.33s · top (x 0%–100%, y 0%–10%) · disappears, instant · #12110e · [crop](shots/shot_004_el_01.jpg)
2. 20.27–29.47s · bottom (x 49%–71%, y 85%–86%) · disappears, ease-in-out · #f66c28 · text “inference engine comes / engine / it's the” · [crop](shots/shot_004_el_02.jpg)
3. 22.67–26.93s · bottom (x 40%–60%, y 71%–80%) · changes, moves leftward, ease-out · #f4eace · text “GPU” · [crop](shots/shot_004_el_03.jpg)
4. 24.87–26.13s · bottom (x 36%–80%, y 82%–85%) · changes, ease-out · #f3e9cd · text “efficiently by / yscheduling / efficiently by scheduling” · [crop](shots/shot_004_el_04.jpg)
5. 25.13–27.00s · middle left (x 11%–38%, y 41%–57%) · changes, moves downward, ease-in-out · #f8eed2 · text “SCHEDULER / 123456 / R1” · [crop](shots/shot_004_el_05.jpg)
6. 26.87–27.00s · top (x 0%–93%, y 0%–11%) · changes, moves leftward, instant · #f6ecd0 · [crop](shots/shot_004_el_06.jpg)
7. 26.87–27.80s · top (x 24%–73%, y 24%–33%) · changes, moves rightward, ease-in-out · #c6b2bd · text “TRAINED MODEL” · [crop](shots/shot_004_el_07.jpg)
8. 28.13–28.27s · middle (x 40%–60%, y 46%–60%) · appears, instant · #ff6318 · [crop](shots/shot_004_el_08.jpg)
9. 28.87–29.33s · middle (x 36%–64%, y 65%–68%) · appears, ease-in-out · #99917a · [crop](shots/shot_004_el_09.jpg)
10. 29.47–29.53s · bottom (x 0%–100%, y 85%–100%) · appears, instant · #ff6317 · text “an / inference engine comes / practicalskills.ai” · [crop](shots/shot_004_el_10.jpg)

</details>

<details><summary>Motion #5 29.5–40.6s · 2 events</summary>

![#5 29.5–40.6s](shots/shot_005_strip.jpg)

- Ground #f3ebce; other main colours #246dfc #f0c68a #babcb6 #8078b8
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#5 29.5–40.6s](shots/shot_005_elements.jpg)

- [crop L1](shots/shot_005_ly_01.jpg) [crop L2](shots/shot_005_ly_02.jpg) · Continuous layer: 5% of the frame moves through the whole shot (x 7%–89%, y 11%–89%), e.g. drifting gradients, particle flow, breathing glow
1. 29.60–29.73s · top (x 0%–100%, y 0%–1%) · changes, instant · #f8eed1 · [crop](shots/shot_005_el_01.jpg)
2. 29.60–29.73s · middle (x 0%–100%, y 4%–99%) · disappears, instant · #141310 · text “CONTINUOUS / BATCHING / first continuous” · [crop](shots/shot_005_el_02.jpg)

</details>

<details><summary>Motion #6 40.6–49.2s · 4 events</summary>

![#6 40.6–49.2s](shots/shot_006_strip.jpg)

- Ground #f7edd0; other main colours #ede2cc #d2c9d3 #e1c5ac #9a948e
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#6 40.6–49.2s](shots/shot_006_elements.jpg)

- [crop L1](shots/shot_006_ly_01.jpg) [crop L2](shots/shot_006_ly_02.jpg) · Continuous layer: 7% of the frame moves through the whole shot (x 13%–91%, y 11%–89%), e.g. drifting gradients, particle flow, breathing glow
1. 40.67–40.87s · top (x 0%–100%, y 0%–21%) · changes, moves upward, ease-in-out · #f4eccd · text “PAGED / ATTENMON / ATTENMION” · [crop](shots/shot_006_el_01.jpg)
2. 40.67–40.80s · top (x 18%–82%, y 11%–22%) · changes, instant · #ddd4bd · text “PAGED / ATTENMON / ATTENMION” · [crop](shots/shot_006_el_02.jpg)
3. 40.67–40.80s · middle (x 0%–100%, y 24%–100%) · disappears, instant · #ff6317 · text “lengths second / paged / practicalskills.ai” · [crop](shots/shot_006_el_03.jpg)
4. 48.73–48.80s · top (x 22%–78%, y 11%–22%) · changes, instant · #908777 · text “PAGED / ATTENMON / ATTENMION” · [crop](shots/shot_006_el_04.jpg)

</details>

<details><summary>Motion #7 49.2–63.1s (dissolve in) · 10 events</summary>

![#7 49.2–63.1s (dissolve in)](shots/shot_007_strip.jpg)

- Ground #f5eace; other main colours #6063fa #ef608b #e1d4bf #d9b3c9
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#7 49.2–63.1s (dissolve in)](shots/shot_007_elements.jpg)

- S1. never moves: shape / text block · x 28%–33%, y 93%–95% · #727a6d · [crop](shots/shot_007_st_01.jpg)
- S2. never moves: horizontal line · x 35%–73%, y 93%–95% · #413b2e · text “practicalskills.ai” · [crop](shots/shot_007_st_02.jpg)
- Continuous layer: 2% of the frame moves through the whole shot (x 22%–78%, y 24%–89%), e.g. drifting gradients, particle flow, breathing glow
1. 49.27–49.33s · top (x 33%–78%, y 11%–22%) · disappears, instant · #7f7565 · [crop](shots/shot_007_el_01.jpg)
2. 53.13–53.47s · middle (x 4%–93%, y 11%–60%) · disappears, moves rightward, ease-out · #edb2b0 · text “GPUMEMORY / GPU MEMORY / GPU” · [crop](shots/shot_007_el_02.jpg)
3. 53.13–53.27s · bottom left (x 0%–11%, y 64%–71%) · disappears, moves downward, instant · #191210 · [crop](shots/shot_007_el_03.jpg)
4. 56.07–56.67s · middle (x 22%–73%, y 16%–55%) · changes, unfolds downward (draw-on / grow / wipe), ease-in-out · #8ba4e5 · text “GPUMEMORY / GPU MEMORY” · [crop](shots/shot_007_el_04.jpg)
5. 57.67–57.93s · bottom left (x 9%–51%, y 62%–79%) · changes, unfolds upward (draw-on / grow / wipe), ease-out · #dad0b9 · text “Block table / 17 / 42” · [crop](shots/shot_007_el_05.jpg)
6. 60.13–62.07s · middle (x 7%–93%, y 22%–61%) · appears, slides upward, linear · #8a66cc · [crop](shots/shot_007_el_06.jpg)
7. 60.13–61.80s · bottom (x 27%–87%, y 64%–73%) · changes, unfolds rightward (draw-on / grow / wipe), ease-in-out · #ba91b7 · text “FRAGMENTED / 17 / 42” · [crop](shots/shot_007_el_07.jpg)
8. 62.00–62.60s · bottom (x 51%–62%, y 70%–74%) · appears, linear · #68a88a · [crop](shots/shot_007_el_08.jpg)
9. 62.67–62.80s · bottom (x 16%–82%, y 64%–74%) · changes, moves leftward, instant · #aeaaa9 · text “FRAGMENTED / Block table / 17” · [crop](shots/shot_007_el_09.jpg)
10. 63.00–63.07s · bottom (x 0%–100%, y 95%–100%) · appears, instant · #ff6317 · text “practicalskills.ai” · [crop](shots/shot_007_el_10.jpg)

</details>

<details><summary>Motion #8 63.1–81.5s · 7 events</summary>

![#8 63.1–81.5s](shots/shot_008_strip.jpg)

- Ground #f3ebce; other main colours #dcd2b6 #a1b399 #151410 #279467
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#8 63.1–81.5s](shots/shot_008_elements.jpg)

- Continuous layer: 2% of the frame moves through the whole shot (x 7%–76%, y 15%–89%), e.g. drifting gradients, particle flow, breathing glow
1. 63.13–63.27s · middle (x 0%–100%, y 0%–74%) · disappears, instant · #12110e · text “PREFIX / CACHING / PREAX” · [crop](shots/shot_008_el_01.jpg)
2. 69.00–69.40s · middle (x 0%–96%, y 0%–69%) · disappears, moves leftward, ease-in · #4a8c76 · text “PREFIX / CACHING / PREAX” · [crop](shots/shot_008_el_02.jpg)
3. 70.20–70.73s · middle left (x 7%–13%, y 41%–61%) · appears, slides downward, ease-in-out · #a86ce2 · [crop](shots/shot_008_el_03.jpg)
4. 70.93–71.27s · top (x 7%–93%, y 11%–32%) · changes, moves rightward, ease-in-out · #e2d9bd · text “PREFIX / CACHING / PREAX” · [crop](shots/shot_008_el_04.jpg)
5. 73.27–73.93s · middle (x 20%–87%, y 21%–64%) · appears, unfolds downward (draw-on / grow / wipe), linear · #1a1611 · text “CACHING / CACHED” · [crop](shots/shot_008_el_05.jpg)
6. 75.47–77.20s · middle (x 13%–87%, y 14%–62%) · changes, unfolds downward (draw-on / grow / wipe), ease-in-out · #518c5f · text “PREFIX / CACHING / PREAX” · [crop](shots/shot_008_el_06.jpg)
7. 78.53–79.20s · middle (x 11%–73%, y 19%–63%) · changes, moves leftward, linear · #a1a78d · text “CACHING / CACHED” · [crop](shots/shot_008_el_07.jpg)

</details>

<details><summary>Motion #9 81.5–88.7s · 5 events</summary>

![#9 81.5–88.7s](shots/shot_009_strip.jpg)

- Ground #f6ebcf; other main colours #dccbbb #86bca3 #f97736 #b8ada2
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#9 81.5–88.7s](shots/shot_009_elements.jpg)

- [crop L1](shots/shot_009_ly_01.jpg) [crop L2](shots/shot_009_ly_02.jpg) · Continuous layer: 6% of the frame moves through the whole shot (x 24%–80%, y 12%–90%), e.g. drifting gradients, particle flow, breathing glow
1. 81.53–81.67s · middle (x 0%–100%, y 0%–100%) · disappears, moves upward, instant · #13120f · text “your / model / practicalskills.ai” · [crop](shots/shot_009_el_01.jpg)
2. 82.00–82.67s · middle (x 16%–78%, y 18%–90%) · changes, moves upward, ease-in-out · #d4c6ba · text “your / model / Embedding” · [crop](shots/shot_009_el_02.jpg)
3. 83.27–83.87s · middle (x 16%–84%, y 21%–90%) · changes, unfolds upward (draw-on / grow / wipe), ease-out · #d4b4aa · text “your / model / Embedding” · [crop](shots/shot_009_el_03.jpg)
4. 85.20–86.40s · bottom (x 4%–96%, y 52%–90%) · changes, moves rightward, ease-in-out · #b5b7c3 · text “your / model / so your” · [crop](shots/shot_009_el_04.jpg)
5. 86.80–87.53s · bottom (x 22%–93%, y 56%–90%) · changes, moves rightward, ease-in-out · #acbea6 · text “your / model / so your” · [crop](shots/shot_009_el_05.jpg)

</details>

<details><summary>Motion #10 88.7–92.5s (dissolve in) · 3 events</summary>

![#10 88.7–92.5s (dissolve in)](shots/shot_010_strip.jpg)

- Ground #fcf2c9; other main colours #12120b #e0d0a8 #ab9f84 #34352e
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#10 88.7–92.5s (dissolve in)](shots/shot_010_elements.jpg)

1. 88.73–88.93s · middle (x 7%–93%, y 11%–66%) · changes, moves upward, linear · #fdf1c8 · text “LIKE / SAVE / SHARE” · [crop](shots/shot_010_el_01.jpg)
2. 88.73–88.93s · bottom (x 18%–82%, y 68%–79%) · changes, linear · #f9eac6 · text “practicalskills.ai” · [crop](shots/shot_010_el_02.jpg)
3. 88.73–88.93s · bottom (x 27%–73%, y 94%–96%) · changes, linear · #fff2c8 · [crop](shots/shot_010_el_03.jpg)

</details>

### Real material in the picture (the original files are needed)

3 shots, 20.4s (22%) contain real material (screen recordings, screenshots, photos, embedded video); a model cannot stand in for them:

- Shot #4 (00:20.200): UI screenshot, part of the frame x7% y17% w85% h62%
- Shot #4 (00:20.200): logo / brand mark, part of the frame
- Shot #9 (01:21.467): logo / brand mark, part of the frame
- Shot #10 (01:28.667): logo / brand mark, part of the frame

## Shot list

| # | Time | Length | Base picture | Material | Overlays | Camera | Picture | Remake |
|---|---|---|---|---|---|---|---|---|
| 1 | 00:00.000 | 13.10s | code / template render 94% | rendered by the creator | — | static | Hook + problem setup on the cream canvas… | code render · Part 1 |
| 2 | 00:13.100 | 6.97s | code / template render 92% | rendered by the creator | — | smooth move | The cost of naive serving. A grey GPU ch… | code render · Part 1 |
| 3 | 00:20.067 | 0.13s | code / template render 94% | rendered by the creator | — | — | Transition flash: one near-black frame i… | code render · Part 1 |
| 4 | 00:20.200 | 9.33s | code / template render 94% | mixed (includes real material): UI screenshot, logo / brand mark | — | static | Definition of an inference engine. A cre… | code render · Part 1 |
| 5 | 00:29.533 | 11.07s | code / template render 85% | rendered by the creator | — | static | Technique 1: continuous batching. Big bl… | code render · Part 1 |
| 6 | 00:40.600 | 8.60s | code / template render 94% | rendered by the creator | — | static | Technique 2 setup: paged attention, part… | code render · Part 1 |
| 7 | 00:49.200 | 13.87s | code / template render 94% | rendered by the creator | — | static | Technique 2, part 2: the block table. A … | code render · Part 1 |
| 8 | 01:03.067 | 18.40s | code / template render 93% | rendered by the creator | — | static | Technique 3: prefix caching. Title 'PREF… | code render · Part 1 |
| 9 | 01:21.467 | 7.20s | code / template render 92% | mixed (includes real material): logo / brand mark | — | static | Payoff. A transformer stack diagram (Emb… | code render · Part 1 |
| 10 | 01:28.667 | 3.87s | code / template render 93% | mixed (includes real material): logo / brand mark | — | static | CTA / outro on the cream canvas. Three r… | code render · Part 1 |

## Open questions

- voice source to confirm: leaning to confirm (43%)

## Appendix

### Shot by shot

Evidence, probabilities, text tracks and prompts per shot. Folded by default.

<details><summary>#1 00:00.000–00:13.100 · code / template render</summary>

![shot_001](shots/shot_001.jpg)

- Probabilities: code / template render 82%, 3D render 8%, 2D animation 4%（fused_agent）
- Material: rendered by the creator
- Rendered texture: 65% flat colour blocks, 95% of pixels use only 9 colours, 42% axis-aligned edges
- 96% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- [spideyyy-agent review] Flat cream background, 95% of pixels use only 9 colours, 65% flat colour blocks (tool evidence).
- [spideyyy-agent review] Chat cards, chat bubbles, token counter and the GPU-memory grid are flat vector shapes with hard edges; no texture, grain or shading.
- [spideyyy-agent review] Background never changes while local elements move (2D compositing / code motion graphics).
- Picture: Hook + problem setup on the cream canvas. A 'Support chat' card sits centre; chat bubbles pop in one by one ('Do you ship to Canada?', "What's your refund policy?", 'Items can be sent back'), a 'TOKENS 5' counter ticks, then three Request pills (Request 1: 32 tokens, Request 2: 22, Request 3: 25) appear at top with dashed arrows dropping into a 'GPU memory' grid whose coloured squares (blue, pink, purple) fill cell by cell. Bottom word captions, practicalskills.ai watermark bottom-centre.
- Text track (text in the picture/bottom): how / do inference / inference / do
- Text track (text in the picture/bottom): practicalskills.ai
- Text track (text in the picture/bottom): users / TOKENS / 5
- Text track (text in the picture/middle): ENGINES / Support chat / Do you ship to Canada? / GPU
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#2 00:13.100–00:20.067 · code / template render</summary>

![shot_002](shots/shot_002.jpg)

- Probabilities: code / template render 82%, 3D render 6%, 2D animation 4%（fused_agent）
- Material: rendered by the creator
- Rendered texture: 83% flat colour blocks, 95% of pixels use only 5 colours, 33% axis-aligned edges
- 98% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- [spideyyy-agent review] 83% flat colour blocks, 5-colour palette, 98% of background pixels static while elements move (tool evidence).
- [spideyyy-agent review] GPU chip icon, coloured request dots and the time bars are flat vector shapes; the flame icon is a flat glyph.
- Picture: The cost of naive serving. A grey GPU chip icon sits top-centre; coloured request dots fly in toward it. Below, a horizontal 'GPU' time bar (orange/grey/green segments) fills left to right with a moving playhead line and a 'time' arrow; under it three stacked bars grow: 'WAITING' (long, orange), 'MANAGING MEMORY' (grey), 'USEFUL WORK' (short, green). An orange flame icon appears above the GPU. Ends with an orange bar wiping up from the bottom (transition).
- Text track (text in the picture/bottom): you / serve requests naively / requests / naively
- Text track (text in the picture/bottom): practicalskills.ai
- Text track (text in the picture/bottom): USEFUL WORK
- Text track (text in the picture/middle): GPU
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#3 00:20.067–00:20.200 · code / template render</summary>

![shot_003](shots/shot_003.jpg)

- Probabilities: code / template render 71%, 3D render 19%, 2D animation 4%（fused_agent）
- Material: rendered by the creator
- Rendered texture: 95% flat colour blocks, 95% of pixels use only 2 colours, 51% axis-aligned edges
- [spideyyy-agent review] Single 0.13 s near-black frame; the caption word 'that's' carries across it and the next frame is the cream canvas again.
- [spideyyy-agent review] It is the middle of the orange wipe transition that ends shot 2, not a scene. Tool's cg_3d label (0.62) is a false split on a transition flash.
- Picture: Transition flash: one near-black frame inside the orange wipe from shot 2 to shot 4. No content of its own.
- Text track (text in the picture/bottom): that's
- Text track (text in the picture/bottom): ai
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#4 00:20.200–00:29.533 · code / template render; brings in real material (UI screenshot, logo / brand mark)</summary>

![shot_004](shots/shot_004.jpg)

- Probabilities: code / template render 84%, 3D render 6%, 2D animation 4%（fused_agent）
- Material: mixed (includes real material): UI screenshot, logo / brand mark
  - UI screenshot: a light UI panel holding 10 text items (10 of them small type)
- 54% of adjacent frames are exact duplicates, only local elements move (typical of template / motion-graphics animation, or a hold with local motion)
- Rendered texture: 74% flat colour blocks, 95% of pixels use only 6 colours, 41% axis-aligned edges
- 98% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- Duplicate frames follow a 24→60 pattern (54%, period 1): a 24/25fps source transcoded up, typical of AI-generated video, 3D / animation renders or cinema footage
- [spideyyy-agent review] 74% flat colour blocks, 6-colour palette, 98% of background static (tool evidence).
- [spideyyy-agent review] The 'INFERENCE ENGINE' window is a flat macOS-style card (traffic-light dots); the brain icon, scheduler bars and memory grid are flat vector.
- Picture: Definition of an inference engine. A cream 'INFERENCE ENGINE' window card (macOS traffic-light dots) fades in centre and fills in: pink brain icon labelled 'TRAINED MODEL', then a 'SCHEDULER' block (R1-R4 horizontal blue bars) and a 'MEMORY' grid. A vertical line drops from the card to a GPU chip icon below. The card then slides left and the vLLM wordmark pops in right with a huge orange '3' and 'KEY TECHNIQUES' beneath it.
- Text track (text in the picture/bottom): an / inference engine comes / an inference / engine
- Text track (text in the picture/bottom): practicalskills.ai
- Text track (text in the picture/bottom): GPU
- Text track (text in the picture/middle): TRAINED MODEL / VLLM
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed; real material the user must supply: UI screenshot (part of the frame x7% y17% w85% h62%), logo / brand mark (part of the frame)

</details>

<details><summary>#5 00:29.533–00:40.600 · code / template render</summary>

![shot_005](shots/shot_005.jpg)

- Probabilities: code / template render 78%, screen recording / screenshot 10%, 3D render 4%（fused_agent）
- Material: rendered by the creator
- OCR reads 6 lines of small text: the frame holds a UI / document screenshot
- Rendered texture: 65% flat colour blocks, 95% of pixels use only 24 colours, 56% axis-aligned edges
- 97% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- [spideyyy-agent review] 65% flat colour blocks, 97% of background static while bars animate (tool evidence).
- [spideyyy-agent review] The comparison chart is flat vector (blue bars, tan IDLE gaps, BUSY pill); no real UI chrome, no cursor, no window frame — the tool's screen_capture runner-up (0.29) is rejected on visual inspection.
- Picture: Technique 1: continuous batching. Big black title 'CONTINUOUS BATCHING' top. A 'STATIC BATCH' panel (4 slots, blue bars with tan IDLE gaps that shift as requests finish) sits above a 'CONTINUOUS' panel (4 slots, solid blue bars filling, green 'BUSY' pill). The static bars animate to show idle gaps, then the continuous bars fill solid to show the GPU staying busy.
- Text track (text in the picture/bottom): first continuous / batching / instead / of waiting
- Text track (text in the picture/bottom): practicalskills.ai
- Text track (text in the picture/bottom): Slot4 / Slot / 4
- Text track (text in the picture/middle): STATIC BATCH / Slot 1 / Slot1 / IDLE
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#6 00:40.600–00:49.200 · code / template render</summary>

![shot_006](shots/shot_006.jpg)

- Probabilities: code / template render 85%, 3D render 5%, 2D animation 4%（fused_agent）
- Material: rendered by the creator
- 52% of adjacent frames are exact duplicates, only local elements move (typical of template / motion-graphics animation, or a hold with local motion)
- On a light ground the dark part is almost all thin lines / dots (only 25% shade gently): line art, generative strokes or dot graphics, not a shaded photo or 3D surface
- Rendered texture: 71% flat colour blocks, 95% of pixels use only 21 colours, 43% axis-aligned edges
- 97% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- Duplicate frames follow a 24→60 pattern (52%, period 1): a 24/25fps source transcoded up, typical of AI-generated video, 3D / animation renders or cinema footage
- [spideyyy-agent review] 71% flat colour blocks, 21-colour palette, 97% of background static (tool evidence).
- [spideyyy-agent review] K/V matrices are flat grids of decimal numbers; the request tables are flat vector grids.
- Picture: Technique 2 setup: paged attention, part 1. Title 'PAGED ATTENTION' top. Token pills ('Items can be sent back in 30 days') sit left of two matrices labelled K and V — grids of small decimal numbers. The frame then shows four 'REQUEST 1-4' tables (grids of numbers) side by side.
- Text track (text in the picture/bottom): lengths second / paged / attention / while generating
- Text track (text in the picture/bottom): practicalskills.ai
- Text track (text in the picture/middle): Items / can / be / K
- Text track (text in the picture/middle): sent / back / -0.260.230.39 / 0.800.53-0.43
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#7 00:49.200–01:03.067 · code / template render</summary>

![shot_007](shots/shot_007.jpg)

- Probabilities: code / template render 80%, 3D render 9%, 2D animation 4%（fused_agent）
- Material: rendered by the creator
- Rendered texture: 68% flat colour blocks, 95% of pixels use only 7 colours, 47% axis-aligned edges
- [spideyyy-agent review] 68% flat colour blocks, 7-colour palette (tool evidence).
- [spideyyy-agent review] The block table is a flat 2D grid of squares that fill one by one; no 3D shading, perspective or lighting — the tool's cg_3d runner-up (0.29) is rejected.
- Picture: Technique 2, part 2: the block table. A large empty grid (light tan cells) fills the frame; blue squares drop in one by one at scattered positions, then pink, purple and dark squares join until the grid is a mosaic. Below, a 'Block table' card (columns 0 1 2 3, values 3 17 42 66) and 'LIKE OS PAGES' with coloured dots and a green check appear.
- Text track (text in the picture/bottom): request storing / each / cache / one
- Text track (text in the picture/bottom): practicalskills.ai
- Text track (text in the picture/bottom): 3 / 17 / 42 / 66
- Text track (text in the picture/middle): FRAGMENTED / Block table / 1 / 2
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#8 01:03.067–01:21.467 · code / template render</summary>

![shot_008](shots/shot_008.jpg)

- Probabilities: code / template render 83%, 3D render 6%, 2D animation 4%（fused_agent）
- Material: rendered by the creator
- 62% of adjacent frames are exact duplicates, only local elements move (typical of template / motion-graphics animation, or a hold with local motion)
- Rendered texture: 72% flat colour blocks, 95% of pixels use only 11 colours, 37% axis-aligned edges
- 97% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- Duplicate frames follow a 24→60 pattern (62%, period 1): a 24/25fps source transcoded up, typical of AI-generated video, 3D / animation renders or cinema footage
- [spideyyy-agent review] 72% flat colour blocks, 11-colour palette, 97% of background static (tool evidence).
- [spideyyy-agent review] Token blocks, chat bubbles, the 'CACHE HIT' stamp and the prefill bar are all flat vector shapes.
- Picture: Technique 3: prefix caching. Title 'PREFIX CACHING' top. Left: a row of green 'CACHED' token blocks with a dashed arrow down to three rows of token blocks (green shared prefix boxed in orange, 'SAME PREFIX' label; blue, purple and pink tails). Right: a 'System prompt — 500 tokens' card, three black chat bubbles ('Where's my order?', 'Can I return shoes?', 'Do you ship to Canada?') whose grey token blocks fill green one row at a time, a tilted green 'CACHE HIT' stamp, and a 'PREFILL WORK' bar with a short orange segment.
- Text track (text in the picture/bottom): prefix / caching this / prefix caching / this
- Text track (text in the picture/bottom): practicalskills.ai
- Text track (text in the picture/middle): CACHED / Answer from the refund and shipping poli / Keep answers short and polite. / Keepanswers shortand polite.
- Text track (text in the picture/middle): SAME PREFIX / PREFILL WORK
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#9 01:21.467–01:28.667 · code / template render; brings in real material (logo / brand mark)</summary>

![shot_009](shots/shot_009.jpg)

- Probabilities: code / template render 82%, 3D render 6%, 2D animation 4%（fused_agent）
- Material: mixed (includes real material): logo / brand mark
- Rendered texture: 75% flat colour blocks, 95% of pixels use only 14 colours, 49% axis-aligned edges
- 96% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- [spideyyy-agent review] 75% flat colour blocks, 14-colour palette, 96% of background static (tool evidence).
- [spideyyy-agent review] The transformer stack (Embedding / Attention / Feed-forward) and the vLLM R1-R12 grid are flat vector diagrams.
- Picture: Payoff. A transformer stack diagram (Embedding, Attention, Feed-forward, xN) with token pills ('What's your refund policy?') below it, and the big title 'WHAT IT CAN DO'. Then a vLLM grid (R1-R12) fills with green checkmarks, 'HOW' appears, and 'HOW EFFICIENTLY' replaces it with EFFICIENTLY in orange.
- Text track (text in the picture/bottom): SO / your / model / so your
- Text track (text in the picture/bottom): practicalskills.ai
- Text track (text in the picture/bottom): EFFICIENTLY / EFFCIENTLY / practicaskills.Xi
- Text track (text in the picture/middle): Embedding / What's / your refund policy? / Attention
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed; real material the user must supply: logo / brand mark (part of the frame)

</details>

<details><summary>#10 01:28.667–01:32.533 · code / template render; brings in real material (logo / brand mark)</summary>

![shot_010](shots/shot_010.jpg)

- Probabilities: code / template render 83%, 3D render 6%, 2D animation 4%（fused_agent）
- Material: mixed (includes real material): logo / brand mark
- 95% of adjacent frames are exact duplicates, only local elements move (typical of template / motion-graphics animation, or a hold with local motion)
- Rendered texture: 82% flat colour blocks, 95% of pixels use only 9 colours, 37% axis-aligned edges
- 100% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- [spideyyy-agent review] 82% flat colour blocks, 9-colour palette, 95% of adjacent frames exact duplicates (tool evidence).
- [spideyyy-agent review] LIKE / SAVE / SHARE with flat thumbs-up, bookmark and paper-plane icons; no camera, no texture.
- Picture: CTA / outro on the cream canvas. Three rows: a thumbs-up icon + 'LIKE', a green bookmark + 'SAVE', a blue paper plane + 'SHARE' — big black bold words. Below: 'Follow me for more such AI insights' and the large practicalskills.ai wordmark with its brain-and-gear logo, centred.
- Text track (text in the picture/bottom): practicalskills.ai
- Text track (text in the picture/middle): LIKE
- Text track (text in the picture/middle): SAVE
- Text track (text in the picture/middle): SHARE
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed; real material the user must supply: logo / brand mark (part of the frame)

</details>

### Notes

- Deterministic forensics is reliable on motion, whole-frame pan/zoom, rendered texture and 24→30 fps conversion; telling live action from AI from 3D relies on the VLM and human review.
- Platform transcoding usually strips metadata; missing metadata proves nothing.
- The full data is in `breakdown.json`; agents read the compact view with `rea-video summary`.
