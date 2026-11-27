# Video breakdown: reel-DfePdhuzGP4.mp4

**Verdict**: Mixed production: code / template render 47% + screen recording / screenshot 45% + 3D render 8%; overlays: text labels, subtitles, title (composited in code / an editor); real material used: UI screenshot (58.3s), screen recording (33.4s); audio: voice + 52 sound effects; packaging: 436 subtitle lines, text labels ×12, 47 sound effects land on text / sticker pops

- 65.567s · 1080×1920 · 30.0fps · 9:16; 13 shots, 5.04s average; transitions: cut×11, dissolve×1
- Confidence (duration-weighted) 48%; decided by: deterministic forensics only; No VLM; live action / AI / 3D are told apart from pixel statistics only, so confidence is limited. An agent that can see images: run rea-video review, look at each shot and merge with apply-review; otherwise configure a VLM (any OpenAI-compatible multimodal model, e.g. Gemini / GPT-4o / Doubao / Qwen-VL): set REA_VLM_BASE_URL, REA_VLM_API_KEY and REA_VLM_MODEL (several models comma-separated as fallbacks), then rerun with --vlm
- Remake: 3 3D render shots → 2 generation units, 2 Seedance 2.5 calls; code render / screen capture 10 shots → 1 code project (3 parts) (see “Remake plan”)
- ⚠️ 10 open questions, see “Open questions” first: Shot #1 (0.0–6.5s): screen recording / screenshot at only 48% confidence, runner…

<!--mix-->

| Base picture | Duration | Share |
|---|---|---|
| code / template render | 30.93s | 47% |
| screen recording / screenshot | 29.7s | 45% |
| 3D render | 4.93s | 8% |

![storyboard](storyboard.jpg)

## Content and structure

- No whole-video summary (needs the VLM or an agent watching the full video); subtitle text is under “Packaging layer”

## Cast, scenes and props

- No cast extracted (needs the VLM whole-video pass, or an agent filling top-level `cast` in `review_answers.json`)

## Sound

![audio](audio.png)

- loudness -17.6 dBFS, peak -0.9 dBFS; sound runs across cuts, laid in post as one bed (background changes 5.8dB at cuts vs 4.1dB within shots)
- Sources: Video type: voice-over / talking head + music → voice: TTS voice-over; SFX: added in post from an SFX library / editor (leaning, to confirm)

**Voice**

- 70% of the duration; pitch about 144.8Hz (male-leaning)
- Source: TTS voice-over (tts 64%, human_recording 27%, ai_video_native 9%)
  - Voice and background sound run across cuts: the voice-over was laid on separately in post (TTS or a human voice-over)
- Remake: capsule-cinema DoubaoTTSTool / UniversalTTSTool (or a MiniMax cloned voice); use duration-controlled TTS when it must fit the original time window

**Music**

- No sustained music bed detected

**Sound effects** (52)

<details><summary>all 52 sound effects</summary>

| Time | Type | Description | On screen | Basis |
|---|---|---|---|---|
| 0.55s | whoosh | text label "01" appears | subtitle "The skill" appears | deterministic_anchored |
| 1.04s | ding | text label "your_account" appears | subtitle "9:41" appears | deterministic_anchored |
| 2.16s | pop | — | — | signal candidate (low confidence) |
| 2.84s | pop | text label "Nobodytellsyou f" appears | text label "Nobodytellsyou f" appears | deterministic_anchored |
| 3.05s | hit | text label "Stop posting" appears | subtitle "YourName" appears | deterministic_anchored |
| 3.18s | pop | — | subtitle "YourName" appears | signal candidate (low confidence) |
| 3.91s | whoosh | — | subtitle "DRAFT" appears | signal candidate (low confidence) |
| 4.62s | whoosh | text label "daily.Post this" appears | subtitle "112" appears | deterministic_anchored |
| 4.95s | pop | text label "3reelsthat uses." appears | text label "3reelsthat uses." appears | deterministic_anchored |
| 5.40s | ding | text label "acameracrew." appears | text label "acameracrew." appears | deterministic_anchored |
| 5.54s | whoosh | text label "You donot need a" appears | subtitle "M" appears | deterministic_anchored |
| 6.12s | pop | text label "Stearuhis" appears | subtitle "YourName 48 post" appears | deterministic_anchored |
| 7.05s | whoosh | text label "·Lyon" appears | text label "·Lyon" appears | deterministic_anchored |
| 9.14s | whoosh | — | subtitle "About" appears | signal candidate (low confidence) |
| 9.29s | pop | — | — | signal candidate (low confidence) |
| 9.54s | ding | text label "schincariol   in" appears | subtitle "DRAFT" appears | deterministic_anchored |
| 10.52s | whoosh | text label ".claude-plugin" appears | subtitle "Thirteen Claude " appears | deterministic_anchored |
| 11.47s | pop | text label " ig-reel  ig-vir" appears | subtitle "my-reels-claude" appears | deterministic_anchored |
| 12.63s | ding | text label " ig-reel  ig-vir" appears | text label " ig-reel  ig-vir" appears | deterministic_anchored |
| 15.44s | hit | — | subtitle "like a little te" appears | signal candidate (low confidence) |
| 15.87s | whoosh | — | — | signal candidate (low confidence) |
| 19.96s | pop | text label ""Nobodytellsyouh" appears | subtitle "85.6" appears | deterministic_anchored |
| 21.41s | pop | counter "44.0" appears | counter "44.0" appears | deterministic_anchored |
| 22.07s | ding | counter "85.6" appears | counter "85.6" appears | deterministic_anchored |
| 23.50s | pop | text label "anpther_creator " appears | text label "anpther_creator " appears | deterministic_anchored |
| 25.00s | hit | text label "another_creatorT" appears | subtitle "9:41" appears | deterministic_anchored |
| 26.11s | pop | text label "an" appears | text label "an" appears | deterministic_anchored |
| 26.74s | pop | static sticker / image appears | — | deterministic_anchored |
| 28.10s | pop | text label "viewer_4 Lovethe" appears | text label "viewer_4 Lovethe" appears | deterministic_anchored |
| 28.48s | whoosh | text label "viewer_4" appears | subtitle "SKILL" appears | deterministic_anchored |
| 30.84s | whoosh | text label "your" appears | text label "your" appears | deterministic_anchored |
| 31.61s | pop | styled text "86" appears | subtitle "my-reels-claude" appears | deterministic_anchored |
| 32.62s | ding | styled text "Rest" appears | styled text "Rest" appears | deterministic_anchored |
| 36.48s | ding | text label "The craziest one" appears | text label "The craziest one" appears | deterministic_anchored |
| 36.93s | whoosh | — | subtitle "guess again." appears | signal candidate (low confidence) |
| 41.11s | pop | — | text label "9:41" appears | signal candidate (low confidence) |
| 43.10s | hit | text label "niche.o1 niche.o" appears | text label "niche.o1 niche.o" appears | deterministic_anchored |
| 43.41s | pop | text label "@niche_05 @niche" appears | subtitle "Scanning your ni" appears | deterministic_anchored |
| 45.10s | pop | text label "7.4x" appears | text label "7.4x" appears | deterministic_anchored |
| 47.09s | pop | text label "#22ContrarianFli" appears | subtitle "#6TheReceipt" appears | deterministic_anchored |
| 48.63s | hit | text label ""Nobody tellsyou" appears | subtitle "@niche_02·7.4x·#" appears | deterministic_anchored |
| 48.98s | ding | text label ""Nobody tells yo" appears | subtitle "@niche_02·7.4x·#" appears | deterministic_anchored |
| 50.62s | pop | text label "yourversion·fory" appears | text label "yourversion·fory" appears | deterministic_anchored |
| 51.88s | whoosh | — | subtitle "voice.md·inyourv" appears | signal candidate (low confidence) |
| 54.58s | hit | — | subtitle "creator_16" appears | signal candidate (low confidence) |
| 55.47s | pop | text label "creator_22" appears | subtitle "creator_20" appears | deterministic_anchored |
| 57.12s | ding | text label "HowcanI helpyou " appears | subtitle "04" appears | deterministic_anchored |
| 60.45s | pop | text label "https:  github.c" appears | text label "https:  github.c" appears | deterministic_anchored |
| 62.08s | pop | text label "Replyto Claude.." appears | text label "Replyto Claude.." appears | deterministic_anchored |
| 62.69s | hit | — | text label "Post" appears | signal candidate (low confidence) |
| 64.01s | whoosh | text label "Add a comment..." appears | subtitle "Newmessage" appears | deterministic_anchored |
| 65.07s | ding | — | — | signal candidate (low confidence) |

</details>

- Source: added in post from an SFX library / editor (library_editor 57%, ai_native 29%, live_sync 14%)
  - Cartoon SFX in 3D / animated videos are also often procedurally synthesised or added from a library (e.g. the capsule-cinema plush recipe synthesises them)
- Remake: Place by timestamp: capsule-cinema SoundEffectsTool / an SFX library, or synthesise procedurally like the plush recipe (pitched to the music key)

## Camera, lighting and editing

- Framing: shot size medium shot 100%; subject is the in-focus region (no face; shot size is an estimate)
- Camera: fixed camera (tripod / mount / on the desk) 100%
- Lighting: soft frontal light (flat light). Key light frontal (from the camera side; both sides of the subject about equally bright), at subject height; lighting ratio about 1.0:1 (0.1 stops); soft light (wide lit-to-shadow ramp); colour temperature cool (daylight / cool-white LED); background clearly blurred (shallow depth of field / portrait mode)
- (not live footage: the above describes the light in the picture, for generation prompts, not a shooting plan)
- Grade: natural (close to the original colours); low saturation, normal contrast, normal blacks, overall neutral
- Editing: 11.0 cuts per minute, 5.04s average shot; no live-action shots

<details><summary>Per-item measurements and image readings (5)</summary>

| Aspect | Item | Verdict | Sources |
|---|---|---|---|
| Framing | shot size | medium shot | measured |
| Camera | camera support | fixed camera (tripod / mount / on the desk) | measured |
| Lighting | soft / hard | soft light (wide lit-to-shadow ramp) | measured |
| Lighting | colour temperature | cool (daylight / cool-white LED) | measured |
| Grade | colour grade | natural (close to the original colours) | measured |

</details>

- Note: lighting ratio, soft / hard, colour temperature and shot size are measured on the subject's pixels (the face when there is one, otherwise the in-focus region, which is an estimate); platform transcodes crush the shadows, so hardness and fill read conservative; camera angle, light source, catchlight and rim light follow the image readers. Where measurement and readers disagree, both are listed.

## Packaging layer (subtitles / styled text / stickers / sound-effect hits)

- 436 subtitle lines (bottom/middle/top, up to 5 rows): grey text, line height 1.7%; entrance: hard in×260, scale pop×66, type-on×19, slide in×7, fade in×7; keywords change colour as they are spoken
- styled text ×4 (multi-colour / gradient, thick outline, green fill, pop-in entrance): "Code", "86", "Rest", "agent-skill"
- text label ×190 (3 of them follow an object): "YourName", ";ollowing", "posts", "owner·Lyon", "01", "1" …
- counter ×3: "44.0", "85.6", "8.8"
- SFX hits on: subtitle in ×27, text label in ×17, counter_in ×2, styled text in ×1
- Placed by spoken line ×1 (with new wording they follow the line, not the old second): text label "Add a comment." → 0.6s into "commentskill", on "comment"
- Exports: `packaging/subtitles.srt`, `packaging/overlays.ass`, `packaging/timeline.json` (SRT is the subtitle timeline; ASS carries colour, outline, position and entrance animation, swap in the original font; timeline.json is the full timeline)

<details><summary>text timeline (120 rows)</summary>

| Time | Kind | Text | Style | In / out | SFX |
|---|---|---|---|---|---|
| 0.00–0.10s | subtitle | L | grey text, white box, line height 2.2% (about 42px) | hard out | — |
| 0.00–0.30s | subtitle | your_account - | black text, line height 3.3% (about 63px) | hard out | — |
| 0.00–0.20s | subtitle | 12 | black text, line height 3.3% (about 63px) | hard out | — |
| 0.00–1.40s | subtitle | Claude just killed | black text, line height 2.9% (about 55px) | hard out | — |
| 0.50–6.10s | subtitle | The skill | black text, white outline, line height 2.3% (about 44px) | type-on / shrink out | whoosh |
| 0.50–0.60s | subtitle | your_account | grey text, line height 3.0% (about 59px) | hard in / hard out | — |
| 0.50–0.60s | subtitle | Your Name ⏎ 48 | black text, line height 2.9% (about 56px) | hard in / hard out | — |
| 0.50–0.60s | subtitle | 112 | grey text, line height 3.1% (about 60px) | hard in / hard out | — |
| 1.00–2.40s | subtitle | 9:41 | black text, line height 2.2% (about 42px) | pop / hard out (bounces / changes colour midway) | ding |
| 1.00–2.40s | subtitle | 112 | black text, line height 2.4% (about 46px) | pop / hard out (bounces / changes colour midway) | — |
| 1.00–2.50s | subtitle | 0 ⏎ posts | black text, line height 2.2% (about 43px) | type-on / hard out (bounces / changes colour midway) | — |
| 1.00–2.40s | subtitle | followers | black text, line height 1.8% (about 35px) | hard in / hard out (bounces / changes colour midway) | — |
| 1.00–2.50s | subtitle | Cafe owner·Lyon | black text, line height 2.5% (about 48px) | slide in / hard out (bounces / changes colour midway) | — |
| 1.00–2.50s | subtitle | Edit profile | black text, line height 2.3% (about 45px) | slide in / hard out (bounces / changes colour midway) | — |
| 1.00–2.50s | subtitle | Share profile | black text, line height 2.3% (about 45px) | pop / hard out (bounces / changes colour midway) | — |
| 1.30–2.40s | subtitle | M | grey text, line height 1.9% (about 36px) | hard in / hard out | — |
| 1.40–2.40s | subtitle | Instagram. | orange text, white outline, line height 2.7% (about 52px) | hard in / hard out | — |
| 2.50–6.10s | subtitle | 9:41 | black text, line height 1.6% (about 31px) | pop / fade out (bounces / changes colour midway) | — |
| 2.50–6.50s | subtitle | your_account | black text, line height 2.0% (about 39px) | pop / hard out | — |
| 2.50–2.60s | subtitle | Name ⏎ 48 | black text, line height 1.8% (about 35px) | hard in / hard out | — |
| 2.50–6.50s | subtitle | Cafe owner·Lyon | white text, line height 1.9% (about 37px) | hard out | — |
| 2.50–6.10s | subtitle | Editprofile | white text, black outline, line height 1.8% (about 35px) | type-on / hard out (bounces / changes colour midway) | — |
| 2.50–6.10s | subtitle | Shareprofile | white text, black outline, line height 1.7% (about 33px) | type-on / hard out (bounces / changes colour midway) | — |
| 2.50–3.50s | subtitle | Now you can automate | grey text, keywords highlighted in black, line height 2.7% (about 52px) | hard in / shrink out | — |
| 2.90–6.50s | subtitle | howslowthe | orange text, orange outline, line height 1.5% (about 28px) | hard in | — |
| 2.90–6.20s | subtitle | DRAFT | orange text, line height 1.4% (about 27px) | hard in / shrink out | — |
| 3.00–5.60s | subtitle | YourName | black text, line height 1.8% (about 34px) | pop / fade out | hit, pop |
| 3.00–4.60s | subtitle | 48 ⏎ followers | black text, line height 1.7% (about 33px) | type-on / hard out | — |
| 3.00–6.10s | subtitle | instead. | white text, line height 1.6% (about 30px) | pop / shrink out | — |
| 3.00–6.40s | subtitle | DRAFT | orange text, bold, line height 1.6% (about 30px) | pop / hard out | — |
| 3.50–6.10s | subtitle | Thisreplacedmy | green text, white outline, line height 2.0% (about 39px) | pop / shrink out | — |
| 3.50–5.60s | subtitle | DRAFT | orange text, keywords highlighted in white, line height 1.4% (about 27px) | pop / hard out | — |
| 3.50–4.90s | subtitle | your entire Instagram | grey text, keywords highlighted in black, line height 2.7% (about 51px) | hard out | — |
| 3.90–6.10s | subtitle | DRAFT | orange text, line height 1.4% (about 27px) | pop / shrink out | whoosh |
| 4.00–4.80s | subtitle | $90editingapp. | green text, white outline, line height 2.1% (about 41px) | pop / shrink out | — |
| 4.00–6.10s | subtitle | Ipostedfor30 ⏎ days.Here are | black text, line height 1.7% (about 33px) | type-on / hard out | — |
| 4.00–6.50s | subtitle | DRAFT | white text, line height 1.3% (about 26px) | pop / hard out | — |
| 4.50–6.10s | subtitle | 112 | black text, line height 1.7% (about 33px) | — | whoosh |
| 4.50–5.80s | subtitle | Stealthis ⏎ caption.lttook ⏎ meayear. | blue text, line height 1.6% (about 31px) | pop / fade out | — |
| 4.90–6.50s | subtitle | 3reelsthat ⏎ work.#2nobody ⏎ uses. | grey text, line height 1.6% (about 30px) | type-on / hard out | — |
| 5.00–5.60s | subtitle | 48 ⏎ posts | black text, line height 1.6% (about 31px) | pop / hard out | — |
| 5.00–5.60s | subtitle · follows an object | 8 | black text, line height 1.6% (about 31px) | pop / hard out | — |
| 5.00–6.10s | subtitle | following | black text, line height 1.9% (about 36px) | pop / hard out | — |
| 5.00–6.30s | subtitle | content with Claude | black text, line height 2.3% (about 44px) | hard in / hard out | — |
| 5.00–6.50s | subtitle | DRAFT | orange text, line height 1.6% (about 31px) | pop / hard out | — |
| 5.30–6.10s | subtitle | DRAFT | orange text, white outline, line height 1.6% (about 31px) | pop / shrink out | — |
| 5.50–5.60s | subtitle | M | grey text, line height 1.5% (about 28px) | — | whoosh |
| 5.50–6.10s | subtitle | You are doing ⏎ hooks wrong. | white text, line height 2.0% (about 38px) | hard in / hard out | — |
| 5.50–5.80s | subtitle | thenumbers. | black text, line height 1.6% (about 30px) | hard out | — |
| 5.50–6.10s | subtitle | Thisisthenew ⏎ link in bio. | orange text, brown outline, line height 1.7% (about 33px) | pop / hard out | — |
| 5.60–6.30s | subtitle | DR*r | white text, orange box, line height 1.2% (about 22px) | hard in / hard out | — |
| 6.00–6.10s | subtitle | YourName ⏎ 48 ⏎ posts | black text, line height 1.8% (about 35px) | hard in | pop |
| 6.00–6.10s | subtitle | caption.Ittook ⏎ meayear. | blue text, line height 1.7% (about 33px) | hard in / hard out | — |
| 6.40–7.50s | subtitle | and it's completely | black text, white box, line height 2.7% (about 53px) | hard in / shrink out | — |
| 6.50–7.60s | subtitle | Your Name ⏎ 48 | black text, line height 1.9% (about 37px) | hard in / hard out (bounces / changes colour midway) | — |
| 6.50–7.60s | subtitle | 112 | black text, line height 2.0% (about 39px) | hard in / hard out (bounces / changes colour midway) | — |
| 6.50–7.60s | subtitle | 9 ⏎ posts | black text, line height 1.7% (about 33px) | hard in / hard out (bounces / changes colour midway) | — |
| 6.50–8.10s | subtitle | Edit profile | black text, grey outline, line height 1.8% (about 35px) | hard out (bounces / changes colour midway) | — |
| 6.50–8.10s | subtitle | Share profile | black text, grey outline, line height 1.8% (about 35px) | hard in / hard out (bounces / changes colour midway) | — |
| 6.50–8.10s | subtitle | M | grey text, grey outline, line height 1.8% (about 34px) | hard out | — |
| 6.50–7.10s | subtitle | Stop posting ⏎ instead. | grey text, line height 2.1% (about 41px) | hard out | — |
| 6.50–8.10s | subtitle | This replaced my ⏎ $90 editing app. | green text, line height 2.3% (about 45px) | hard out (bounces / changes colour midway) | — |
| 6.50–6.60s | subtitle | $90 editing app. | grey text, line height 2.4% (about 46px) | hard in / hard out | — |
| 6.50–7.60s | subtitle | instead. | grey text, line height 2.0% (about 39px) | hard in (bounces / changes colour midway) | — |
| 6.50–8.10s | subtitle | DRAFT | brown text, line height 1.6% (about 31px) | slide out (bounces / changes colour midway) | — |
| 6.50–8.00s | subtitle | DRAFT | orange text, white outline, line height 1.6% (about 30px) | hard out (bounces / changes colour midway) | — |
| 6.50–7.80s | subtitle | DRAE | orange text, bold, line height 1.4% (about 27px) | hard out (bounces / changes colour midway) | — |
| 6.50–7.60s | subtitle | Ste th s ⏎ nIttook | grey text, keywords highlighted in blue, line height 1.9% (about 36px) | hard out (bounces / changes colour midway) | — |
| 6.50–8.10s | subtitle | Free·MIT·noAPI key | black text, white outline, line height 2.7% (about 51px) | hard out (bounces / changes colour midway) | — |
| 6.50–8.10s | subtitle | DRAFT | brown text, line height 1.6% (about 30px) | hard out (bounces / changes colour midway) | — |
| 6.50–8.10s | subtitle | DRAFT | orange text, line height 1.3% (about 26px) | hard in / hard out (bounces / changes colour midway) | — |
| 6.50–8.00s | subtitle | DRAFT | brown text, line height 1.6% (about 30px) | hard in / hard out (bounces / changes colour midway) | — |
| 6.50–8.10s | subtitle | You do not need ⏎ a camera crew. | brown text, orange outline, line height 1.9% (about 37px) | hard out (bounces / changes colour midway) | — |
| 6.50–8.10s | subtitle | This is the new ⏎ link in bio. | brown text, line height 1.9% (about 37px) | hard out (bounces / changes colour midway) | — |
| 6.50–8.10s | subtitle | 3reels that ⏎ work.#2nobody | black text, line height 1.9% (about 36px) | hard out (bounces / changes colour midway) | — |
| 6.50–8.10s | subtitle | a camera crew. | brown text, line height 1.5% (about 29px) | hard in / hard out (bounces / changes colour midway) | — |
| 6.50–8.10s | subtitle | uses. | black text, line height 1.6% (about 30px) | hard in / hard out (bounces / changes colour midway) | — |
| 6.50–8.00s | subtitle | DRAFT | orange text, brown outline, line height 1.6% (about 30px) | hard out (bounces / changes colour midway) | — |
| 6.50–8.10s | subtitle | Ipostedfor30 ⏎ days.Her ⏎ thenuml | black text, line height 1.9% (about 36px) | hard out (bounces / changes colour midway) | — |
| 7.00–7.60s | subtitle | how slow the | brown text, line height 1.7% (about 33px) | hard in / hard out | — |
| 7.00–7.60s | subtitle | daily.Post this | grey text, line height 1.9% (about 36px) | hard in | — |
| 7.00–7.10s | subtitle | ir. | blue text, line height 1.6% (about 30px) | — | — |
| 7.50–7.60s | subtitle | 48 | black text, line height 2.1% (about 41px) | hard in / hard out | — |
| 7.50–7.60s | subtitle | followers | black text, line height 1.6% (about 30px) | hard in / hard out | — |
| 7.50–7.60s | subtitle | Nobody tells you ⏎ first1,000 ⏎ follower | brown text, grey outline, line height 1.9% (about 36px) | hard in | — |
| 7.50–7.60s | subtitle | free. | black text, line height 2.9% (about 55px) | hard out | — |
| 8.00–9.00s | subtitle | Here's how it works. | grey text, keywords highlighted in black, line height 2.5% (about 47px) | hard in / shrink out | — |
| 8.30–9.20s | subtitle | Qgithub.com ⏎ Jakeschincariol ⏎ instagra | white text, grey outline, line height 1.4% (about 28px) | hard in / hard out | — |
| 8.30–9.20s | subtitle | Security and quality | white text, keywords highlighted in grey, line height 1.4% (about 27px) | hard in / hard out | — |
| 8.30–9.20s | subtitle |  Insights | grey text, keywords highlighted in grey, line height 1.4% (about 27px) | hard in / hard out | — |
| 8.30–9.20s | subtitle | <>Code | grey text, line height 1.2% (about 23px) | hard in / hard out | — |
| 8.30–9.20s | subtitle | Notifications | white text, keywords highlighted in grey, line height 1.5% (about 28px) | hard in / hard out | — |
| 8.30–9.20s | subtitle | main | grey text, white outline, keywords highlighted in grey, line height 1.3% (about 26px) | hard in / hard out | — |
| 8.30–9.20s | subtitle | Restore sentence capitals after a delet. | grey text, keywords highlighted in grey, line height 1.2% (about 23px) | hard in / hard out | — |
| 8.30–9.30s | subtitle | off 26 scored hook formulas, a ⏎ linter, | white text, keywords highlighted in grey, line height 1.4% (about 27px) | hard in / hard out | — |
| 8.30–9.20s | subtitle | 2months ago | grey text, keywords highlighted in grey, line height 1.6% (about 30px) | hard in / hard out | — |
| 8.30–9.20s | subtitle | The Instagram agent skill: 13 Claude sk. | white text, keywords highlighted in grey, line height 1.4% (about 26px) | hard in / hard out | — |
| 8.30–9.20s | subtitle | The Instagram agent skill: 13 Claude ski | grey text, line height 1.2% (about 22px) | hard in / hard out | — |
| 8.30–9.20s | subtitle | Contributors 2 | black text, line height 1.2% (about 24px) | hard in / hard out | — |
| 8.30–9.20s | subtitle | claude Claude | orange text, line height 1.1% (about 22px) | hard in / hard out | — |
| 8.30–9.20s | subtitle | nothing to connect. | white text, line height 1.3% (about 25px) | hard in / hard out | — |
| 8.30–9.20s | subtitle | One of them writes your Reels off 26 hoo | white text, line height 1.5% (about 28px) | hard in / hard out | — |
| 8.30–9.20s | subtitle | out of 100 and rewrites what lost points | white text, keywords highlighted in grey, line height 1.2% (about 22px) | hard in / hard out | — |
| 8.30–9.20s | subtitle | Languages ⏎ Python 100% | white text, keywords highlighted in grey, line height 1.3% (about 26px) | hard in / hard out | — |
| 8.30–9.20s | subtitle | And one is the humanizer, which is the r | white text, keywords highlighted in grey, line height 1.3% (about 25px) | hard in / hard out | — |
| 8.30–9.20s | subtitle | Nothing gets posted until you say yes. T | grey text, keywords highlighted in black, line height 1.2% (about 24px) | hard in / hard out | — |
| 8.30–9.20s | subtitle | Paste this into Claude: | grey text, keywords highlighted in grey, line height 1.3% (about 26px) | hard in / hard out | — |
| 8.30–9.20s | subtitle | cp-rinstagram-agent-skill ⏎ skills ⏎ ig- | grey text, keywords highlighted in grey, line height 1.4% (about 27px) | hard in / hard out | — |
| 8.40–9.10s | subtitle | instagram-agent-skill | grey text, line height 1.6% (about 31px) | hard in / shrink out | — |
| 8.40–8.90s | subtitle | viral research skill, a caption | white text, keywords highlighted in grey, line height 1.3% (about 26px) | hard in / hard out | — |
| 8.40–8.90s | subtitle | 2months ago | white text, line height 1.5% (about 28px) | hard in | — |
| 8.40–9.00s | subtitle | 三 | white text, keywords highlighted in grey, line height 1.0% (about 20px) | hard in | — |
| 8.40–8.80s | subtitle | README | grey text, keywords highlighted in black, line height 1.0% (about 20px) | hard in / shrink out | — |
| 8.40–9.10s | subtitle | MIT license | white text, keywords highlighted in grey, line height 1.3% (about 25px) | hard in | — |
| 8.40–8.90s | subtitle | TheInstagram agent skill | black text, line height 2.1% (about 41px) | hard in / shrink out | — |
| 8.40–8.90s | subtitle | Thirteen Claude skilsthat run an nstagra | white text, keywords highlighted in grey, line height 1.5% (about 28px) | hard in / shrink out | — |
| 8.40–8.90s | subtitle | One of them writes yourReels off 26 hook | white text, line height 1.5% (about 28px) | hard in / shrink out | — |
| 8.40–9.20s | subtitle | Languages | grey text, line height 1.6% (about 31px) | hard in / hard out | — |
| 8.50–9.10s | subtitle | Jakeschincariol ⏎  instagram-agent-skill | grey text, line height 1.4% (about 26px) | type-on / shrink out | — |
| 8.50–9.10s | subtitle | Issues35 | white text, line height 1.3% (about 26px) | pop / shrink out | — |

</details>

| Time | Layer | Spoken line |
|---|---|---|
| 63.50s | text label "Add a comment." | 0.6s into "commentskill", on "comment" |

Remake: burn subtitles and styled text in with `packaging/overlays.ass` (ffmpeg -vf ass=overlays.ass), or rebuild them from timeline.json in CapCut / Remotion; stickers and GIFs need matching assets (meme / GIF libraries), crops are under packaging/.

## Remake plan

**3 3D render shots → 2 generation units, 2 Seedance 2.5 calls; code render / screen capture 10 shots → 1 code project (3 parts)**

- The default engine Seedance 2.0（含 Mini / Fast） cannot generate several shots in one call; with it you would generate shot by shot, 3 times. This plan is for Seedance 2.5 (≤30s per call, multi-shot in one call), 2 calls in total
- Grouping: AI shots in the same scene joined by hard cuts are generated in one call; ≤30s per call; consecutive hard cuts inside a unit preferably ≤8s, at most 10s; split at dissolves / fades and scene changes
- Audio: the model can generate action sound effects and ambience along with the picture; voice-over is better done as separate TTS and mixed in, so copy and timing stay editable
- Packaging: the subtitle, text label on the generated shots is post-production packaging: keep it out of the prompts, erase it from reference frames, and lay it back on from the packaging timeline after generation (assemble --overlays)

### Generation units

| Unit | Shots | Time | Duration | Mode | Continuity |
|---|---|---|---|---|---|
| G1 | #7, #9 | 37.7–38.7s, 41.1–41.3s | 1.2s | multi-shot | first frame: generate an image matching the composition of source shot 7's first frame (shots/shot_007_first.jpg) |
| G2 | #13 | 61.9–65.6s | 3.7s | single shot | first frame: generate an image matching the composition of source shot 13's first frame (shots/shot_013_first.jpg) |

**G1 · 3D render · shots #7, #9 · 1.2s**

- References: `@视频1` source clip 37.7–38.7s, 41.1–41.3s (inserted shots removed, pieces joined): reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- In the final cut these shots are separated by inserts: generate them back to back and put the inserts back in the edit
- Alternative: a 3D project. Have an LLM write a Blender script or a Three.js scene; model the characters / props once and render each shot from its own camera. Best for multiple angles and character consistency, and changing copy or shots is just a code change
- Shots #7, #9 have no prompt

```text
Vertical 9:16; soft frontal light (flat light), soft light (almost no lit / shadow edge), cool (daylight / cool-white LED), background clearly blurred (shallow depth of field / portrait mode). Follow the action, camera movement and cutting rhythm of @视频1. Hard cuts between shots.
Shot 1 (0.0–1.1s): (prompt missing: run --vlm or have the agent write one from the frames)
Shot 2 (1.1–1.2s): (prompt missing: run --vlm or have the agent write one from the frames)
```

**G2 · 3D render · shots #13 · 3.7s**

- References: `@视频1` source clip 61.9–65.6s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- Alternative: a 3D project. Have an LLM write a Blender script or a Three.js scene; model the characters / props once and render each shot from its own camera. Best for multiple angles and character consistency, and changing copy or shots is just a code change
- Shots #13 have no prompt

```text
Vertical 9:16; soft frontal light (flat light), soft light (almost no lit / shadow edge), cool (daylight / cool-white LED), background clearly blurred (shallow depth of field / portrait mode). Follow the action, camera movement and cutting rhythm of @视频1.
(prompt missing: run --vlm or have the agent write one from the frames)
```

### Code composition

One Remotion / HTML project rebuilt from the text tracks and layout (text and UI are 100% controllable; changing copy is a data change). An LLM can write this project directly.

- Part 1: shots #1, #2, #3, #4, #5, #6 (0.0–37.7s); #1, #3, #5 use real screen recordings
- Part 2: shots #8 (38.7–41.1s)
- Part 3: shots #10, #11, #12 (41.3–61.9s); #10, #11 use real screen recordings

Remake assets (all in the report folder; hand them over together with the data below to whoever writes the code, or to an LLM):
- `shots/shot_XXX_first.jpg` / `_last.jpg`: first / last frame of each shot at full size, for layout, type size and margins
- `shots/shot_XXX_strip.jpg`: key frames about every 0.5 s, to follow the animation
- `shots/shot_XXX_elements.jpg` and `_el_NN.jpg` / `_st_NN.jpg` / `_ly_NN.jpg`: full-size crop of every element once settled, numbered as in the motion timeline; redraw shapes from them, cut out icons, logos and illustrations that cannot be redrawn
- `packaging/overlays.ass`, `packaging/timeline.json`: timing, position and colour of the text

How to build the pictures (by the measured picture type):
- data chart: SVG / D3 scales for axes and marks, numbers counted up with interpolate(), bars / lines grown with spring()
- vector shapes: SVG shapes + interpolate() / spring() keyframes, positions and timing measured from the frame

| Shot | Time | Build | Picture | Camera | Colours | On-screen text |
|---|---|---|---|---|---|---|
| #1 | 0.0–6.5s | data chart | (to fill from the images: what the elements form and how they move) | static frame, elements move inside it | ground #e9ddcf · #f6f7f9 #dccbba #1d1d1d #c8ae9f | The skill / 01 / 9:41 / your_account |
| #2 | 6.5–8.0s | data chart | (to fill from the images: what the elements form and how they move) | static | ground #7a6d64 · #888584 #181615 #aaa39f #cbc3bd | Your Name / 9 / 48 / 112 / posts / followers |
| #3 | 8.0–11.4s | data chart | (to fill from the images: what the elements form and how they move) | static | ground #fcfafc · #edecf1 #e1dedd #e1cdba #85817c | 01 / The skill / Qgithub.com/Jakeschincariol/instagram-agent-skill |
| #4 | 11.4–23.7s | data chart | (to fill from the images: what the elements form and how they move) | static | ground #e7ddcf · #1d1d1b #d7cdbd #f8f8f8 #392e29 | agent-skill/skills/ig-* / ~/.claude/skills/ / 01 / The skill / cp -r instagran- / agent-skill/skills/ig-*~/.claude/skills/ |
| #5 | 23.7–31.3s | data chart | (to fill from the images: what the elements form and how they move) | static | ground #e6ddd1 · #fbfcfd #ddcfbf #1e1d1c #d3c3b3 | STRONG / notrecordedyet / The team / 02 / Onotrecordedyet / 9:41 |
| #6 | 31.3–37.7s | data chart | (to fill from the images: what the elements form and how they move) | static | ground #e7ddcf · #222120 #1a1918 #d8cbbc #fafbfc | Theteam / 02 / The team / my-reels-claude |
| #8 | 38.7–41.1s | vector shapes | (to fill from the images: what the elements form and how they move) | static | ground #16130f · #746e66 #271c17 #e4ded3 #918a80 | eels-claude / 03 / The craziest one |
| #10 | 41.3–43.2s | data chart | (to fill from the images: what the elements form and how they move) | static | ground #e6dcce · #f8f9fb #d8cbbc #181818 #d3d9e4 | 03 / The craziest one / 9:41 |
| #11 | 43.2–53.6s | data chart | (to fill from the images: what the elements form and how they move) | static | ground #dccfc2 · #1c1c1a #ede1d6 #f7f8fa #473b34 | 03 / Thecraziest one / The craziest one / my-reels-claude / /ig-viral / what works in your niche |
| #12 | 53.6–61.9s | data chart | (to fill from the images: what the elements form and how they move) | static frame, elements move inside it | ground #f2efe9 · #f9f8f6 #d9ccbd #e6dfd6 #b5b2ab | creator_21 / 03 / The craziest one / Setup / 04 / 9:41 |

Per-shot motion timeline (measured: positions in % of frame width / height, colours sampled once the element settles; read together with the key-frame strip)

<details><summary>Motion #1 0.0–6.5s · 4 events</summary>

![#1 0.0–6.5s](shots/shot_001_strip.jpg)

- Ground #e9ddcf; other main colours #f6f7f9 #dccbba #1d1d1d #c8ae9f
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#1 0.0–6.5s](shots/shot_001_elements.jpg)

- [crop L1](shots/shot_001_ly_01.jpg) [crop L2](shots/shot_001_ly_02.jpg) · Continuous layer: 10% of the frame moves through the whole shot (x 13%–89%, y 11%–90%), e.g. drifting gradients, particle flow, breathing glow
1. 0.20–0.60s · top left (x 4%–24%, y 9%–10%) · appears, ease-in-out · #d6bcb5 · text “The skill / 01” · [crop](shots/shot_001_el_01.jpg)
2. 2.40–3.13s · middle (x 29%–73%, y 31%–57%) · changes, moves leftward, ease-in-out · #f1e3da · text “your_account / YourName / 48” · [crop](shots/shot_001_el_02.jpg)
3. 3.13–4.53s · middle (x 29%–73%, y 35%–60%) · appears, unfolds downward (draw-on / grow / wipe), ease-in-out · #201d1d · text “your_account / YourName / 48” · [crop](shots/shot_001_el_03.jpg)
4. 5.60–5.67s · bottom right (x 62%–82%, y 74%–89%) · appears, instant · #191817 · text “12 / ;ollowing / 112” · [crop](shots/shot_001_el_04.jpg)

</details>

<details><summary>Motion #2 6.5–8.0s · 0 events</summary>

![#2 6.5–8.0s](shots/shot_002_strip.jpg)

- Ground #7a6d64; other main colours #888584 #181615 #aaa39f #cbc3bd
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#2 6.5–8.0s](shots/shot_002_elements.jpg)

- S1. never moves: horizontal line · x 4%–24%, y 9%–10% · #efeae8 · text “01 / The skill / Cafe owner·Lyon” · [crop](shots/shot_002_st_01.jpg)
- S2. never moves: shape / text block · x 76%–82%, y 74%–80% · #171411 · [crop](shots/shot_002_st_02.jpg)
- [crop L1](shots/shot_002_ly_01.jpg) [crop L2](shots/shot_002_ly_02.jpg) · Continuous layer: 25% of the frame moves through the whole shot (x 7%–100%, y 0%–100%), e.g. drifting gradients, particle flow, breathing glow

</details>

<details><summary>Motion #3 8.0–11.4s · 6 events</summary>

![#3 8.0–11.4s](shots/shot_003_strip.jpg)

- Ground #fcfafc; other main colours #edecf1 #e1dedd #e1cdba #85817c
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#3 8.0–11.4s](shots/shot_003_elements.jpg)

- [crop L1](shots/shot_003_ly_01.jpg) [crop L2](shots/shot_003_ly_02.jpg) · Continuous layer: 48% of the frame moves through the whole shot (x 0%–100%, y 0%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 8.10–8.30s · top (x 7%–100%, y 5%–11%) · disappears, moves rightward, linear · #fefcfe · text “01 / The skill” · [crop](shots/shot_003_el_01.jpg)
2. 8.10–8.30s · middle (x 16%–96%, y 42%–91%) · disappears, moves rightward, linear · #e5ccbb · text “ Readme / The Instagram agent skill: 13 Claude sk.  / 2 months ago” · [crop](shots/shot_003_el_02.jpg)
3. 11.10–11.30s · middle (x 0%–100%, y 31%–100%) · disappears, moves downward, ease-in · #fbf9fc · text “Go to file / <>Code / About” · [crop](shots/shot_003_el_03.jpg)
4. 11.23–11.30s · top (x 0%–100%, y 0%–24%) · changes, instant · #cec0b3 · text “01 / The skill / Qgithub.com/Jakeschincariol/instagram-agent-skill” · [crop](shots/shot_003_el_04.jpg)
5. 11.23–11.30s · top (x 9%–100%, y 25%–30%) · disappears, instant · #000000 · text “<>Code / Issues35 /  Pullreques” · [crop](shots/shot_003_el_05.jpg)
6. 11.30–11.37s · top (x 47%–64%, y 29%–30%) · appears, instant · #f5f3f5 · text “Go to file / <>Code” · [crop](shots/shot_003_el_06.jpg)

</details>

<details><summary>Motion #4 11.4–23.7s · 1 events</summary>

![#4 11.4–23.7s](shots/shot_004_strip.jpg)

- Ground #e7ddcf; other main colours #1d1d1b #d7cdbd #f8f8f8 #392e29
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#4 11.4–23.7s](shots/shot_004_elements.jpg)

- [crop L1](shots/shot_004_ly_01.jpg) [crop L2](shots/shot_004_ly_02.jpg) · Continuous layer: 6% of the frame moves through the whole shot (x 4%–98%, y 20%–96%), e.g. drifting gradients, particle flow, breathing glow
1. 19.83–20.17s · top right (x 73%–87%, y 21%–26%) · disappears, moves downward, linear · #c57a52 · [crop](shots/shot_004_el_01.jpg)

</details>

<details><summary>Motion #5 23.7–31.3s · 4 events</summary>

![#5 23.7–31.3s](shots/shot_005_strip.jpg)

- Ground #e6ddd1; other main colours #fbfcfd #ddcfbf #1e1d1c #d3c3b3
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#5 23.7–31.3s](shots/shot_005_elements.jpg)

- [crop L1](shots/shot_005_ly_01.jpg) [crop L2](shots/shot_005_ly_02.jpg) · Continuous layer: 7% of the frame moves through the whole shot (x 4%–96%, y 0%–88%), e.g. drifting gradients, particle flow, breathing glow
1. 23.80–23.87s · bottom (x 20%–96%, y 69%–80%) · changes, instant · #fefcfe · text “Whichonewould / Post / /ig-comment·aquestion·1of9types” · [crop](shots/shot_005_el_01.jpg)
2. 24.53–24.87s · bottom (x 20%–82%, y 65%–74%) · disappears, moves rightward, ease-in · #e7edf0 · text “Whichonewould / Post / Whichonewouldyoufilmfirst?” · [crop](shots/shot_005_el_02.jpg)
3. 29.00–29.07s · bottom (x 20%–82%, y 69%–75%) · disappears, instant · #f5e2d7 · text “Whichonewould / Post / /ig-comment·aquestion·1of9types” · [crop](shots/shot_005_el_03.jpg)
4. 31.27–31.33s · top right (x 73%–87%, y 0%–9%) · appears, instant · #442c23 · [crop](shots/shot_005_el_04.jpg)

</details>

<details><summary>Motion #6 31.3–37.7s · 1 events</summary>

![#6 31.3–37.7s](shots/shot_006_strip.jpg)

- Ground #e7ddcf; other main colours #222120 #1a1918 #d8cbbc #fafbfc
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#6 31.3–37.7s](shots/shot_006_elements.jpg)

- S1. never moves: shape / text block · x 73%–97%, y 41%–60% · #222120 · [crop](shots/shot_006_st_01.jpg)
- S2. never moves: vertical line · x 98%–100%, y 50%–71% · #e0d6c8 · [crop](shots/shot_006_st_02.jpg)
- S3. never moves: shape / text block · x 82%–84%, y 54%–60% · #222120 · [crop](shots/shot_006_st_03.jpg)
- S4. never moves: shape / text block · x 91%–100%, y 76%–82% · #e2d7c8 · [crop](shots/shot_006_st_04.jpg)
- S5. never moves: shape / text block · x 80%–86%, y 85%–91% · #fefcfe · [crop](shots/shot_006_st_05.jpg)
- S6. never moves: shape / text block · x 56%–64%, y 88%–95% · #fefcfe · [crop](shots/shot_006_st_06.jpg)
- S7. never moves: shape / text block · x 0%–14%, y 92%–100% · #e7decf · [crop](shots/shot_006_st_07.jpg)
- S8. never moves: shape / text block · x 58%–86%, y 92%–100% · #fefcfe · text “86” · [crop](shots/shot_006_st_08.jpg)
- [crop L1](shots/shot_006_ly_01.jpg) [crop L2](shots/shot_006_ly_02.jpg) · Continuous layer: 5% of the frame moves through the whole shot (x 2%–98%, y 18%–99%), e.g. drifting gradients, particle flow, breathing glow
1. 31.37–31.43s · bottom (x 16%–100%, y 60%–100%) · changes, instant · #191817 · text “And one plans your whole / 9:41 / your_account” · [crop](shots/shot_006_el_01.jpg)

</details>

<details><summary>Motion #8 38.7–41.1s (dissolve in) · 4 events</summary>

![#8 38.7–41.1s (dissolve in)](shots/shot_008_strip.jpg)

- Ground #16130f; other main colours #746e66 #271c17 #e4ded3 #918a80
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#8 38.7–41.1s (dissolve in)](shots/shot_008_elements.jpg)

- S1. never moves: horizontal line · x 4%–38%, y 9%–10% · #efeae8 · text “03 / The craziest one” · [crop](shots/shot_008_st_01.jpg)
- S2. never moves: shape / text block · x 26%–73%, y 17%–27% · #e7decf · [crop](shots/shot_008_st_02.jpg)
1. 38.80–38.93s · top (x 0%–100%, y 0%–39%) · changes, instant · #746f65 · text “03 / The craziest one / eels-claude” · [crop](shots/shot_008_el_01.jpg)
2. 38.80–38.93s · middle (x 0%–100%, y 38%–45%) · changes, moves downward, instant · #2a1d14 · text “eels-claude” · [crop](shots/shot_008_el_02.jpg)
3. 38.80–38.93s · middle left (x 0%–64%, y 46%–49%) · changes, moves leftward, instant · #342925 · text “iral / what works in your niche” · [crop](shots/shot_008_el_03.jpg)
4. 38.80–38.93s · middle (x 0%–100%, y 50%–52%) · changes, moves leftward, instant · #2b1d15 · [crop](shots/shot_008_el_04.jpg)

</details>

<details><summary>Motion #10 41.3–43.2s · 0 events</summary>

![#10 41.3–43.2s](shots/shot_010_strip.jpg)

- Ground #e6dcce; other main colours #f8f9fb #d8cbbc #181818 #d3d9e4
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#10 41.3–43.2s](shots/shot_010_elements.jpg)

- S1. never moves: shape / text block · x 4%–96%, y 0%–11% · #191817 · text “03 / The craziest one” · [crop](shots/shot_010_st_01.jpg)
- S2. never moves: shape / text block · x 4%–9%, y 1%–2% · #1a1918 · [crop](shots/shot_010_st_02.jpg)
- S3. never moves: shape / text block · x 49%–53%, y 59%–65% · #fefcfe · [crop](shots/shot_010_st_03.jpg)
- S4. never moves: shape / text block · x 49%–58%, y 66%–82% · #fffcfe · text “It goes through the / accounts in your niche / ranks thereels byhow” · [crop](shots/shot_010_st_04.jpg)
- S5. never moves: shape / text block · x 36%–47%, y 80%–82% · #f9f6f3 · text “niche.o1 / niche.oT” · [crop](shots/shot_010_st_05.jpg)
- S6. never moves: shape / text block · x 27%–31%, y 81%–82% · #f9f6f2 · [crop](shots/shot_010_st_06.jpg)
- S7. never moves: shape / text block · x 64%–73%, y 81%–82% · #f7f4ef · [crop](shots/shot_010_st_07.jpg)
- [crop L1](shots/shot_010_ly_01.jpg) [crop L2](shots/shot_010_ly_02.jpg) · Continuous layer: 6% of the frame moves through the whole shot (x 18%–87%, y 16%–89%), e.g. drifting gradients, particle flow, breathing glow

</details>

<details><summary>Motion #11 43.2–53.6s · 1 events</summary>

![#11 43.2–53.6s](shots/shot_011_strip.jpg)

- Ground #dccfc2; other main colours #1c1c1a #ede1d6 #f7f8fa #473b34
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#11 43.2–53.6s](shots/shot_011_elements.jpg)

- S1. never moves: shape / text block · x 89%–92%, y 96%–100% · #ddbea6 · [crop](shots/shot_011_st_01.jpg)
- Continuous layer: 2% of the frame moves through the whole shot (x 7%–87%, y 19%–94%), e.g. drifting gradients, particle flow, breathing glow
1. 48.60–48.87s · middle (x 2%–98%, y 14%–56%) · disappears, moves leftward, ease-in-out · #645749 · text “my-reels-claude / /ig-viral / what works in your niche” · [crop](shots/shot_011_el_01.jpg)

</details>

<details><summary>Motion #12 53.6–61.9s · 4 events</summary>

![#12 53.6–61.9s](shots/shot_012_strip.jpg)

- Ground #f2efe9; other main colours #f9f8f6 #d9ccbd #e6dfd6 #b5b2ab
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#12 53.6–61.9s](shots/shot_012_elements.jpg)

- [crop L1](shots/shot_012_ly_01.jpg) [crop L2](shots/shot_012_ly_02.jpg) · Continuous layer: 16% of the frame moves through the whole shot (x 0%–87%, y 1%–94%), e.g. drifting gradients, particle flow, breathing glow
1. 56.50–61.83s · bottom left (x 0%–4%, y 40%–100%) · changes, moves downward, ease-out · #e7decf · [crop](shots/shot_012_el_01.jpg)
2. 56.57–57.10s · top (x 4%–100%, y 9%–48%) · disappears, moves upward, ease-in-out · #d7d0bf · text “03 / The craziest one / 9:41” · [crop](shots/shot_012_el_02.jpg)
3. 56.63–61.83s · bottom right (x 91%–100%, y 50%–100%) · changes, moves downward, ease-out · #e8d0bb · [crop](shots/shot_012_el_03.jpg)
4. 59.97–60.77s · middle (x 33%–89%, y 9%–83%) · changes, moves leftward, ease-in-out · #e1d0c7 · text “creator_14 / creator_15 / No more scrolling for” · [crop](shots/shot_012_el_04.jpg)

</details>

### Real material in the picture (the original files are needed)

10 shots, 61.97s (94%) contain real material (screen recordings, screenshots, photos, embedded video); a model cannot stand in for them:

- Shot #1 (00:00.000): screen recording, whole frame
- Shot #1 (00:00.000): UI screenshot, part of the frame x14% y12% w75% h79%
- Shot #2 (00:06.500): UI screenshot, part of the frame x4% y0% w93% h80%
- Shot #3 (00:08.033): screen recording, whole frame
- Shot #3 (00:08.033): UI screenshot, part of the frame x0% y46% w75% h20%
- Shot #4 (00:11.367): UI screenshot, part of the frame x0% y0% w100% h40%
- Shot #5 (00:23.733): screen recording, whole frame
- Shot #5 (00:23.733): UI screenshot, part of the frame x17% y16% w68% h72%
- Shot #6 (00:31.300): UI screenshot, part of the frame x3% y18% w94% h61%
- Shot #10 (00:41.267): screen recording, whole frame
- Shot #10 (00:41.267): UI screenshot, part of the frame x17% y16% w69% h72%
- Shot #11 (00:43.200): screen recording, whole frame
- Shot #11 (00:43.200): UI screenshot, part of the frame x3% y18% w93% h61%
- Shot #12 (00:53.567): UI screenshot, part of the frame x4% y19% w93% h62%
- Shot #13 (01:01.867): screen recording, part of the frame x17% y15% w69% h72%

## Shot list

| # | Time | Length | Base picture | Material | Overlays | Camera | Picture | Remake |
|---|---|---|---|---|---|---|---|---|
| 1 | 00:00.000 | 6.50s | screen recording / screenshot 48% | the user's real material: screen recording, UI screenshot | — | static (subject moves) | — | screen recording · Part 1 |
| 2 | 00:06.500 | 1.53s | code / template render 68% | mixed (includes real material): UI screenshot | — | static | — | code render · Part 1 |
| 3 | 00:08.033 | 3.33s | screen recording / screenshot 48% | the user's real material: screen recording, UI screenshot | — | static | — | screen recording · Part 1 |
| 4 | 00:11.367 | 12.37s | code / template render 43% | mixed (includes real material): UI screenshot | — | static | — | code render · Part 1 |
| 5 | 00:23.733 | 7.57s | screen recording / screenshot 43% | the user's real material: screen recording, UI screenshot | — | static | — | screen recording · Part 1 |
| 6 | 00:31.300 | 6.37s | code / template render 52% | mixed (includes real material): UI screenshot | — | static | — | code render · Part 1 |
| 7 | 00:37.667 | 1.07s | 3D render 55% | rendered by the creator | subtitle, text, title | static | — | AI generation / 3D render · G1 |
| 8 | 00:38.733 | 2.37s | code / template render 82% | rendered by the creator | — | static | — | code render · Part 2 |
| 9 | 00:41.100 | 0.17s | 3D render 66% | rendered by the creator | text, subtitle, title | static (subject moves) | — | AI generation / 3D render · G1 |
| 10 | 00:41.267 | 1.93s | screen recording / screenshot 47% | the user's real material: screen recording, UI screenshot | — | static | — | screen recording · Part 3 |
| 11 | 00:43.200 | 10.37s | screen recording / screenshot 50% | the user's real material: screen recording, UI screenshot | — | static | — | screen recording · Part 3 |
| 12 | 00:53.567 | 8.30s | code / template render 45% | mixed (includes real material): UI screenshot | — | static (subject moves) | — | code render · Part 3 |
| 13 | 01:01.867 | 3.70s | 3D render 40% | mixed (includes real material): screen recording | subtitle, text, title | static | — | AI generation / 3D render · G2 |

## Open questions

- Shot #1 (0.0–6.5s): screen recording / screenshot at only 48% confidence, runner-up code_render
- Shot #3 (8.0–11.4s): screen recording / screenshot at only 48% confidence, runner-up code_render
- Shot #4 (11.4–23.7s): code / template render at only 43% confidence, runner-up screen_capture
- Shot #5 (23.7–31.3s): screen recording / screenshot at only 43% confidence, runner-up code_render
- Shot #6 (31.3–37.7s): code / template render at only 52% confidence, runner-up screen_capture
- Shot #7 (37.7–38.7s): 3D render at only 55% confidence, runner-up code_render
- Shot #10 (41.3–43.2s): screen recording / screenshot at only 47% confidence, runner-up code_render
- Shot #11 (43.2–53.6s): screen recording / screenshot at only 50% confidence, runner-up code_render
- Shot #12 (53.6–61.9s): code / template render at only 45% confidence, runner-up screen_capture
- Shot #13 (61.9–65.6s): 3D render at only 40% confidence, runner-up code_render

## Appendix

### Shot by shot

Evidence, probabilities, text tracks and prompts per shot. Folded by default.

<details><summary>#1 00:00.000–00:06.500 · screen recording / screenshot; brings in real material (screen recording, UI screenshot)</summary>

![shot_001](shots/shot_001.jpg)

- Probabilities: screen recording / screenshot 48%, code / template render 34%, 3D render 12%（deterministic）
- Material: the user's real material: screen recording, UI screenshot
  - UI screenshot: a light UI panel holding 13 text items (13 of them small type)
- OCR reads 10 lines of small text: the frame holds a UI / document screenshot
- Rendered texture: 55% flat colour blocks, 95% of pixels use only 21 colours, 49% axis-aligned edges
- Text track (text in the picture/bottom): YourName / 12 / Claude just killed / 0
- Text track (text in the picture/bottom): posts / ;ollowing / owner·Lyon / DRAFT
- Text track (text in the picture/bottom): owner·Lyon / Edit profile / Shareprofile
- Text track (text in the picture/bottom): DRAFT
- Remake: Screen recording / screenshot: rebuild from a real screen recording or web screenshot; real material the user must supply: screen recording (whole frame), UI screenshot (part of the frame x14% y12% w75% h79%)

</details>

<details><summary>#2 00:06.500–00:08.033 · code / template render; brings in real material (UI screenshot)</summary>

![shot_002](shots/shot_002.jpg)

- Probabilities: code / template render 68%, 3D render 13%, AI-generated video 10%（deterministic）
- Material: mixed (includes real material): UI screenshot
  - UI screenshot: a light UI panel holding 46 text items (46 of them small type)
- 54% of adjacent frames are exact duplicates, only local elements move (typical of template / motion-graphics animation, or a hold with local motion)
- OCR reads 9 lines of small text: the frame holds a UI / document screenshot
- Rendered texture: 40% flat colour blocks, 95% of pixels use only 75 colours, 49% axis-aligned edges
- 97% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- Duplicate frames follow a 24→60 pattern (54%, period 1): a 24/25fps source transcoded up, typical of AI-generated video, 3D / animation renders or cinema footage
- Text track (text in the picture/bottom): DRAFT / and it's completely / free. / Here's how it works.
- Text track (text in the picture/middle): M / Nobody tells you / Stop posting / This replaced my
- Text track (text in the picture/middle): how slow the / daily.Post this / $90 editing app. / first1,000
- Text track (text in the picture/middle): DRAFT / DRM / Ipostedfor30 / You are doing
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed; real material the user must supply: UI screenshot (part of the frame x4% y0% w93% h80%)

</details>

<details><summary>#3 00:08.033–00:11.367 · screen recording / screenshot; brings in real material (screen recording, UI screenshot)</summary>

![shot_003](shots/shot_003.jpg)

- Probabilities: screen recording / screenshot 48%, code / template render 17%, AI-generated video 15%（deterministic）
- Material: the user's real material: screen recording, UI screenshot
  - UI screenshot: a light UI panel holding 16 text items (16 of them small type)
- Motion beats within the shot: 9.10s
- OCR reads 14 lines of small text: the frame holds a UI / document screenshot
- Rendered texture: 37% flat colour blocks, 95% of pixels use only 32 colours, 29% axis-aligned edges
- Text track (text in the picture/bottom): dashes, the slop vocabulary and the invi / scores what is left against a five-check / Nothing gets posted until you say yes. T / Install
- Text track (text in the picture/bottom): Paste this into Claude: / https://github.com/Jakes / Here's how it works. / Install this skill, thet
- Text track (text in the picture/bottom): Or doit yourself, in Claude Code: / cp-rinstagram-agent-skill/skills/ig-*~/. / cp-r instagram-agent-skill/skills/ig-*~/ / shows you exactlywhat thefeeds
- Text track (text in the picture/bottom): Nothing gets posted until you say yes.Th / Install
- Remake: Screen recording / screenshot: rebuild from a real screen recording or web screenshot; real material the user must supply: screen recording (whole frame), UI screenshot (part of the frame x0% y46% w75% h20%)

</details>

<details><summary>#4 00:11.367–00:23.733 · code / template render; brings in real material (UI screenshot)</summary>

![shot_004](shots/shot_004.jpg)

- Probabilities: code / template render 43%, screen recording / screenshot 43%, 3D render 9%（deterministic）
- Material: mixed (includes real material): UI screenshot
  - UI screenshot: a light UI panel holding 9 text items (9 of them small type)
- Motion beats within the shot: 13.57s, 17.37s, 19.13s
- OCR reads 10 lines of small text: the frame holds a UI / document screenshot
- Rendered texture: 68% flat colour blocks, 95% of pixels use only 18 colours, 54% axis-aligned edges
- Text track (text in the picture/bottom): slashcommand / /ig-dm / Keyword delivery,first message,follow-up / /ig-repurpose
- Text track (text in the picture/bottom): and it's not one skill / it's thirteen. / Each one has its own / 9:41
- Text track (text in the picture/bottom): another_creator
- Text track (text in the picture/middle): *Welcome to Claude Code! / /help for help,/status for your current  / cwd:~/my-reels / *Welcome toClaudeCode！
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed; real material the user must supply: UI screenshot (part of the frame x0% y0% w100% h40%)

</details>

<details><summary>#5 00:23.733–00:31.300 · screen recording / screenshot; brings in real material (screen recording, UI screenshot)</summary>

![shot_005](shots/shot_005.jpg)

- Probabilities: screen recording / screenshot 43%, code / template render 43%, 3D render 9%（deterministic）
- Material: the user's real material: screen recording, UI screenshot
  - UI screenshot: a light UI panel holding 15 text items (15 of them small type)
- Motion beats within the shot: 24.50s, 26.33s
- OCR reads 9 lines of small text: the frame holds a UI / document screenshot
- Rendered texture: 56% flat colour blocks, 95% of pixels use only 23 colours, 55% axis-aligned edges
- Text track (text in the picture/bottom): Anotheronewrites / commentsforother / people's posts. / One drafts replies to
- Text track (text in the picture/bottom): /ig-comment·aquestion·1of9types / Lovethe7amshot / Draftreply:Thankyou,thatlightisthebestpa / Draftreply:Thankyou,that light is thebes
- Text track (text in the picture/middle): another_creator / Comments / EXAMPLE / viewer_1
- Text track (text in the picture/middle): another_creatorTwowaystoopenacafeor / Whichonewouldyoupick? / ay / Whichonewouldyoufilmfirst?
- Remake: Screen recording / screenshot: rebuild from a real screen recording or web screenshot; real material the user must supply: screen recording (whole frame), UI screenshot (part of the frame x17% y16% w68% h72%)

</details>

<details><summary>#6 00:31.300–00:37.667 · code / template render; brings in real material (UI screenshot)</summary>

![shot_006](shots/shot_006.jpg)

- Probabilities: code / template render 52%, screen recording / screenshot 37%, 3D render 6%（deterministic）
- Material: mixed (includes real material): UI screenshot
  - UI screenshot: a light UI panel holding 19 text items (19 of them small type)
- OCR reads 7 lines of small text: the frame holds a UI / document screenshot
- Rendered texture: 62% flat colour blocks, 95% of pixels use only 20 colours, 51% axis-aligned edges
- Text track (text in the picture/bottom): And one plans your whole / 9:41 / week / what to post
- Text track (text in the picture/bottom): your_account / 86
- Text track (text in the picture/middle): /ig-plan·your week / MON / TUE / /ig-plan·yourweek
- Text track (text in the picture/middle): Reel / Carousel / Rest / Story
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed; real material the user must supply: UI screenshot (part of the frame x3% y18% w94% h61%)

</details>

<details><summary>#7 00:37.667–00:38.733 · 3D render + code / editor overlays (subtitles, text labels, title)</summary>

![shot_007](shots/shot_007.jpg)

- Probabilities: 3D render 55%, code / template render 37%, screen recording / screenshot 2%（deterministic）
- Material: rendered by the creator
- Rendered texture: 81% flat colour blocks, 95% of pixels use only 9 colours, 65% axis-aligned edges
- Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.36) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- Camera / lighting: medium shot; fixed camera (tripod / mount / on the desk); night / low-light ambient, no dedicated fill; key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.0:1 (0.1 stops); soft light (wide lit-to-shadow ramp)
- Text track (subtitle/bottom): Butthen / there'sthecraziest
- Text track (text/middle): eels-claude
- Text track (subtitle/middle): iral / what works in your niche
- Text track (title/top): 03 / Thecraziestone / The craziestone
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender

</details>

<details><summary>#8 00:38.733–00:41.100 · code / template render</summary>

![shot_008](shots/shot_008.jpg)

- Probabilities: code / template render 82%, 3D render 11%, screen recording / screenshot 1%（deterministic）
- Material: rendered by the creator
- Motion beats within the shot: 39.27s
- 83% of adjacent frames are exact duplicates, only local elements move (typical of template / motion-graphics animation, or a hold with local motion)
- Rendered texture: 74% flat colour blocks, 95% of pixels use only 21 colours, 65% axis-aligned edges
- 98% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- Text track (text in the picture/bottom): there'sthecraziest / one / the virality skill. / 9:41
- Text track (text in the picture/bottom): 9.41 / niohe_01
- Text track (text in the picture/middle): eels-claude
- Text track (text in the picture/middle): iral / what works in your niche
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#9 00:41.100–00:41.267 · 3D render + code / editor overlays (text labels, subtitles, title)</summary>

![shot_009](shots/shot_009.jpg)

- Probabilities: 3D render 66%, code / template render 25%, screen recording / screenshot 2%（deterministic）
- Material: rendered by the creator
- Rendered texture: 68% flat colour blocks, 95% of pixels use only 21 colours, 60% axis-aligned edges
- Camera / lighting: medium shot; fixed camera (tripod / mount / on the desk); night / low-light ambient, no dedicated fill; key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.1:1 (0.1 stops); soft light (almost no lit / shadow edge)
- Text track (text/bottom): the virality skill.
- Text track (text/middle): els-claude
- Text track (subtitle/middle): iral / what works in your niche
- Text track (title/top): Thecraziestone / 03
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender

</details>

<details><summary>#10 00:41.267–00:43.200 · screen recording / screenshot; brings in real material (screen recording, UI screenshot)</summary>

![shot_010](shots/shot_010.jpg)

- Probabilities: screen recording / screenshot 47%, code / template render 30%, 3D render 17%（deterministic）
- Material: the user's real material: screen recording, UI screenshot
  - UI screenshot: a light UI panel holding 10 text items (10 of them small type)
- OCR reads 7 lines of small text: the frame holds a UI / document screenshot
- Rendered texture: 47% flat colour blocks, 95% of pixels use only 24 colours, 69% axis-aligned edges
- Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.20) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- Text track (text in the picture/bottom): It goes through the / accounts in your niche / niche.o1 / niche.oT
- Text track (text in the picture/bottom): ntche_03 / miche_oa / micneo / niche_Oa
- Text track (text in the picture/middle): niche_01 / niche_02
- Text track (text in the picture/middle): niche_03 / niche_04
- Remake: Screen recording / screenshot: rebuild from a real screen recording or web screenshot; real material the user must supply: screen recording (whole frame), UI screenshot (part of the frame x17% y16% w69% h72%)

</details>

<details><summary>#11 00:43.200–00:53.567 · screen recording / screenshot; brings in real material (screen recording, UI screenshot)</summary>

![shot_011](shots/shot_011.jpg)

- Probabilities: screen recording / screenshot 50%, code / template render 29%, 3D render 14%（deterministic）
- Material: the user's real material: screen recording, UI screenshot
  - UI screenshot: a light UI panel holding 19 text items (19 of them small type)
- Motion beats within the shot: 48.57s, 50.20s
- OCR reads 8 lines of small text: the frame holds a UI / document screenshot
- Rendered texture: 56% flat colour blocks, 95% of pixels use only 30 colours, 57% axis-aligned edges
- Text track (text in the picture/bottom): ranks the reelsby how / 9:41 / ranksthereelsbyhow / far they beat their own
- Text track (text in the picture/bottom): niche_01 / niche_02
- Text track (text in the picture/middle): /ig-viral / what works in your niche / Scanning your niche·8/8 accounts / Scanningyourniche·8/8 accounts
- Text track (text in the picture/middle): Ranked by multiple over each account's o / @niche_04 / 2.2 / 2.2#
- Remake: Screen recording / screenshot: rebuild from a real screen recording or web screenshot; real material the user must supply: screen recording (whole frame), UI screenshot (part of the frame x3% y18% w93% h61%)

</details>

<details><summary>#12 00:53.567–01:01.867 · code / template render; brings in real material (UI screenshot)</summary>

![shot_012](shots/shot_012.jpg)

- Probabilities: code / template render 45%, screen recording / screenshot 41%, 3D render 9%（deterministic）
- Material: mixed (includes real material): UI screenshot
  - UI screenshot: a light UI panel holding 10 text items (10 of them small type)
- Motion beats within the shot: 56.47s, 57.97s
- OCR reads 8 lines of small text: the frame holds a UI / document screenshot
- Rendered texture: 65% flat colour blocks, 95% of pixels use only 18 colours, 62% axis-aligned edges
- Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.24) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- Text track (text in the picture/bottom): No more scrolling for / hours hunting for / crea / content ideas.
- Text track (text in the picture/bottom): creator_22 / HowcanI helpyou today? / How canI help you today? / How can I helpyou today?
- Text track (text in the picture/middle): creator_14 / 04 / Biorewrite
- Text track (text in the picture/middle): creator_15 / swipe-file.md·ideasready
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed; real material the user must supply: UI screenshot (part of the frame x4% y19% w93% h62%)

</details>

<details><summary>#13 01:01.867–01:05.567 · 3D render + code / editor overlays (subtitles, text labels, title); brings in real material (screen recording)</summary>

![shot_013](shots/shot_013.jpg)

- Probabilities: 3D render 40%, code / template render 37%, screen recording / screenshot 17%（deterministic）
- Material: mixed (includes real material): screen recording
  - screen recording: a light UI panel holding 10 text items (10 of them small type)
- Rendered texture: 51% flat colour blocks, 95% of pixels use only 22 colours, 57% axis-aligned edges
- Camera / lighting: medium shot; fixed camera (tripod / mount / on the desk); soft frontal light (flat light); key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.0:1 (0.1 stops); soft light (almost no lit / shadow edge)
- Text track (subtitle/bottom): Add a comment... / setup guide / SKI / Post
- Text track (text/bottom): Reply
- Text track (text/middle): The Instagram agent skill
- Text track (subtitle/middle): Comments / younow / SKILL / you now
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender; real material the user must supply: screen recording (part of the frame x17% y15% w69% h72%)

</details>

### Metadata clues

- Encoder: `Lavf62.12.102`

### Notes

- Deterministic forensics is reliable on motion, whole-frame pan/zoom, rendered texture and 24→30 fps conversion; telling live action from AI from 3D relies on the VLM and human review.
- Platform transcoding usually strips metadata; missing metadata proves nothing.
- The full data is in `breakdown.json`; agents read the compact view with `rea-video summary`.
