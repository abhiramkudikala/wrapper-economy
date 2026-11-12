# Video breakdown: reel-DfhDuefvaZb.mp4

**Verdict**: Mixed production: code / template render 45% + live action 23% + 3D render 15% + AI-generated video 13% + still image + pan/zoom 4%; overlays: styled text, text labels, static sticker, subtitles, title (composited in code / an editor); real material used: live footage (14.4s), screen recording (0.5s); audio: voice + music 137.8BPM (stock library music) + 68 sound effects; packaging: 98 subtitle lines, styled text ×2, text labels ×63, stickers / GIFs ×1, 65 sound effects land on text / sticker pops

- 61.3s · 1080×1920 · 30.0fps · 9:16; 25 shots, 2.45s average; transitions: cut×21, dissolve×2, flash cut×1
- Confidence (duration-weighted) 72%; decided by: deterministic forensics + agent image review; spideyyy-agent reviewed 25/25 shots by eye; merged into the verdict
- Remake: 5 AI video shots + 4 3D render shots → 9 generation units, 9 Seedance 2.5 calls; live action 7 shots → 5 scenes, 6 camera setups; code render / screen capture 8 shots → 1 code project (4 parts); still-image move / static frame 1 shot → rebuilt locally (see “Remake plan”)
- ⚠️ 16 open questions, see “Open questions” first: Shot #1 (0.0–3.2s): live action at only 58% confidence, runner-up ai_video

## SINGLE biggest strength: ONE PUNCHLINE PER CUT — the tabloid sprint + the 10-second memo hold

23.5 cuts a minute, 137.8 BPM music, 68 SFX — and every cut lands exactly one punchline. The reel never explains; it accuses, one line at a time:

- **The hook is a question, not a claim:** "NVIDIA. U.S. intelligence memo. SUSPECTED CHINESE SPY?" over the dinner photo — the "?" does the work. The viewer stays for the answer, which is the whole reel. (Note: it LEADS with the answer's shape — the opposite of hold-the-reveal. As a tabloid hook it works because the question, not the name, is the curiosity.)
- **The one slow beat is the whole video's spine:** the full apology memo is held readable on screen for ~10 seconds (9.1–18.8s) — the only slow moment in a 61-second sprint. Everything before it is setup for the document; everything after it is consequences of the document. One long hold earns the right to sprint everywhere else.
- **Giant numbers as the argument:** "billions in nvidia chips" in giant green type; NVDA "-0.0%" then "-4.0%" with a red falling chart; "#1 / #2 — who's on top?" as a ranking card. The numbers are the beats, not decorations on the beats.
- **The loop closer:** it ends on the same dinner photo it opened with — "All because..." — the story closes into a circle, so the reel replays in the viewer's head.
- **Sensational labels as the captions:** "seduced Jensen", "or just a very expensive affair?" — the caption IS the editorial line. (NOT to copy: our verified-facts rule forbids claiming the nature of the relationship beyond the memo. The technique — a fightable caption per cut — is the steal; the wording is not.)

Why this wins: the same NVIDIA story as v32's B&W documentary, told in the opposite grammar — v32 is a thriller that lingers, v33 is a sprint that punches. The steal is the rhythm: one punchline per cut, one long document hold in the middle, a loop closer. Flag for the person/company special niche as the fast alternative to v32's slow grammar.

**Two honest notes.** (1) My judgement vs the tool: I read the Huang/Alice/Trump/Xi photos as REAL photos; the tool calls several of them AI video (13% in the verdict) — recompression, not deformation, is my reading. Treat the photo calls as my judgement. (2) This reel shows Alice Huang's face in close-up (53–58s) and uses "seduced" — both are the opposite of our rules (blurred-face privacy; never claim more than official sources said). Do not copy either.

<!--mix-->
<!--mix-->

| Base picture | Duration | Share |
|---|---|---|
| code / template render | 27.6s | 45% |
| live action | 14.4s | 24% |
| 3D render | 8.9s | 14% |
| AI-generated video | 7.73s | 13% |
| still image + pan/zoom | 2.67s | 4% |

![storyboard](storyboard.jpg)

## Content and structure

- No whole-video summary (needs the VLM or an agent watching the full video); subtitle text is under “Packaging layer”

## Cast, scenes and props

For the remake, give every character one reference image (`@image`) used across all generation units and copy the look below into the first-frame prompts, so the character stays the same from shot to shot.

| Id | Name | Kind | Look | Role | Voice | Shots |
|---|---|---|---|---|---|---|
| A | Narrator (male voice-over) | person | voice only, never seen | tells the Huang affair story at tabloid pace, one punchline per cut | male, fast, punchy | — |
| B | Jensen Huang | person | real photos: dinner photo, keynote, on stage in leather jacket | the subject: married since 1985, memo admission, H200 lobbying | — | — |
| C | Alice Huang | person | real photos, FACE VISIBLE in close-up (53-58s) | the woman in the dinner photo; alleged spy (reported, not proven) | — | — |
| D | Donald Trump | person | real photo, US flag background | 'Trump still calls [him]...' — the defender | — | — |
| E | Xi Jinping | person | real photo, green background | 'China is...' beat | — | — |

**Scenes**

| Scene | Where | When | Set / light | Shots |
|---|---|---|---|---|
| S1 | Dinner photo / event photos | 2026 | real photos, faces visible, US/China flags + NVIDIA logo top bar | — |
| S2 | Memo document (full screen) | Sun 8 Nov 2026 | the apology letter as readable text, held ~10s | — |
| S3 | Black stage: giant text cards, stock chart, Capitol | — | giant white/green type, red -4.0% chart, Capitol photo | — |

**Props / products / logos**

- The apology memo (full text): shown readable for ~10s — the document IS the beat
- NVDA -4.0% red chart: stock slide as a giant red number + falling chart
- Dinner photo (Huang + Alice): opening AND closing image — the loop: 'All because...' returns to it
- #1 / #2 ranking card: 'who's on top?' — NVIDIA is #2 (Apple overtook it)

## Sound

![audio](audio.png)

- loudness -16.4 dBFS, peak -1.9 dBFS; sound runs across cuts, laid in post as one bed (background changes 4.6dB at cuts vs 5.2dB within shots)
- Sources: Video type: voice-over / talking head + music → voice: TTS voice-over; music: stock library music; SFX: added in post from an SFX library / editor (leaning, to confirm)

**Voice**

- 62% of the duration; pitch about 157.5Hz (gender unclear); sung
- Source: TTS voice-over (tts 64%, human_recording 27%, ai_video_native 9%)
  - Voice and background sound run across cuts: the voice-over was laid on separately in post (TTS or a human voice-over)
- Remake: capsule-cinema DoubaoTTSTool / UniversalTTSTool (or a MiniMax cloned voice); use duration-controlled TTS when it must fit the original time window

**Music**

- Tempo: 137.8 BPM (or 68.9/275.6); key F major (confidence 0.885); 56% of the duration (11.5–58.5s); section changes at 7.0s, 13.0s, 33.5s, 41.5s; ending: ends_early
- Cuts vs beat: 38% of cuts land on a beat (chance: about 19%)
- Source: stock library music (existing_library 60%, ai_generated 20%, popular_song 20%)
  - The music is a bed under the picture: in a regular video the bed usually comes from a stock library (prior)
  - How to confirm: Check the music tag on the original Douyin / Xiaohongshu / TikTok post: a song title → existing track; "original sound - @creator" → uploaded by the creator (for music videos, usually an AI song)
  - How to confirm: Run it through Shazam / ACRCloud or another song-ID service: a hit means an existing song
- Remake: The original track leans stock library music: search a library by BPM / mood / key for a similar track, or generate a royalty-free track in a similar style with AI

**Sound effects** (68)

<details><summary>all 60 sound effects</summary>

| Time | Type | Description | On screen | Basis |
|---|---|---|---|---|
| 1.78s | pop | text label "Chinese spy just" appears | text label "Chinese spy just" appears | deterministic_anchored |
| 4.03s | pop | text label "who has a" appears | text label "who has a" appears | deterministic_anchored |
| 4.56s | pop | text label "LORI HUANG · HIS" appears | text label "LORI HUANG · HIS" appears | deterministic_anchored |
| 5.12s | pop | text label "the CEo of" appears | text label "the CEo of" appears | deterministic_anchored |
| 5.57s | whoosh | text label "#1" appears | text label "#1" appears | deterministic_anchored |
| 5.70s | ding | — | text label "WORLD'SMOSTVALUA" appears | signal candidate (low confidence) |
| 7.13s | pop | text label "$4.81" appears | text label "$4.81" appears | deterministic_anchored |
| 7.88s | ding | text label "in the world" appears | text label "in the world" appears | deterministic_anchored |
| 8.60s | pop | text label "2026" appears | subtitle "Subject:Amessage" appears | deterministic_anchored |
| 9.06s | pop | text label "Tomywifeandfamil" appears | text label "Tomywifeandfamil" appears | deterministic_anchored |
| 9.60s | pop | text label "I owemyfamilyand" appears | subtitle "Subject:Amessage" appears | deterministic_anchored |
| 9.91s | pop | text label "from:jensenhuang" appears | text label "from:jensenhuang" appears | deterministic_anchored |
| 10.47s | pop | text label "LeadingNVIDIAist" appears | subtitle "children. There " appears | deterministic_anchored |
| 10.95s | ding | text label "security.Iamprou" appears | text label "security.Iamprou" appears | deterministic_anchored |
| 11.44s | ding | text label "Tomywifeandfamil" appears | text label "Tomywifeandfamil" appears | deterministic_anchored |
| 11.77s | pop | text label "serveyouand" appears | text label "serveyouand" appears | deterministic_anchored |
| 12.12s | pop | text label "jensen huang" appears | text label "jensen huang" appears | deterministic_anchored |
| 13.98s | pop | — | text label "his wife" appears | signal candidate (low confidence) |
| 17.02s | pop | text label "knowanapology" appears | subtitle "Thereisnoexcusef" appears | deterministic_anchored |
| 17.54s | pop | text label "To my wife and f" appears | text label "To my wife and f" appears | deterministic_anchored |
| 19.03s | pop | text label "The woman is" appears | text label "The woman is" appears | deterministic_anchored |
| 19.41s | ding | text label "Alice Huang" appears | text label "Alice Huang" appears | deterministic_anchored |
| 20.13s | pop | text label "AKA HUANG LE" appears | text label "to him" appears | deterministic_anchored |
| 20.83s | pop | text label "and she was" appears | text label "and she was" appears | deterministic_anchored |
| 21.51s | pop | styled text "EXECUTIVE" appears | subtitle "MEGASPEED" appears | deterministic_anchored |
| 21.99s | ding | text label "HATIONAL FYE LTO" appears | subtitle "megaspeed" appears | deterministic_anchored |
| 22.16s | pop | text label "a Singapore" appears | text label "a Singapore" appears | deterministic_anchored |
| 23.05s | ding | text label "company that buy" appears | text label "company that buy" appears | deterministic_anchored |
| 24.11s | pop | text label "300,000" appears | text label "300,000" appears | deterministic_anchored |
| 24.60s | pop | text label "300,000" appears | text label "300,000" appears | deterministic_anchored |
| 26.98s | whoosh | styled text "$2billion" appears | styled text "$2billion" appears | deterministic_anchored |
| 27.96s | pop | text label "them into China" appears | text label "them into China" appears | deterministic_anchored |
| 28.28s | whoosh | — | — | signal candidate (low confidence) |
| 30.39s | ding | text label "keep" appears | text label "keep" appears | deterministic_anchored |
| 31.13s | whoosh | text label "chips away from" appears | text label "China" appears | deterministic_anchored |
| 31.75s | pop | text label "and it might" appears | text label "and it might" appears | deterministic_anchored |
| 32.46s | pop | text label "the oldest trick" appears | text label "the oldest trick" appears | deterministic_anchored |
| 33.33s | pop | text label "in the" appears | subtitle "the oldest trick" appears | deterministic_anchored |
| 33.88s | pop | text label "in the book" appears | text label "in the book" appears | deterministic_anchored |
| 34.41s | pop | text label "Now NVIDIA's boa" appears | text label "Now NVIDIA's boa" appears | deterministic_anchored |
| 35.62s | ding | text label "CheNaudlorkC" appears | text label "CheNaudlorkC" appears | deterministic_anchored |
| 37.92s | pop | text label "in a closed-door" appears | text label "in a closed-door" appears | deterministic_anchored |
| 39.07s | ding | text label "-0.1%" appears | subtitle "NVDA" appears | deterministic_anchored |
| 39.57s | whoosh | text label "slid around 4%" appears | text label "slid around 4%" appears | deterministic_anchored |
| 40.45s | pop | text label "-4.0%" appears | text label "-4.0%" appears | deterministic_anchored |
| 41.91s | ding | text label "OpenAl" appears | text label "OpenAl" appears | deterministic_anchored |
| 42.57s | ding | text label "Microsoft" appears | subtitle "Google" appears | deterministic_anchored |
| 43.49s | ding | text label "TESLA" appears | text label "TESLA" appears | deterministic_anchored |
| 43.87s | pop | text label "the whole Al" appears | text label "the whole Al" appears | deterministic_anchored |
| 44.61s | pop | text label "NVIDIA." appears | subtitle "rests on one mar" appears | deterministic_anchored |
| 47.94s | pop | text label "guy" appears | text label "guy" appears | deterministic_anchored |
| 48.47s | whoosh | text label "the board says" appears | subtitle "NVIDIA'SBOARD" appears | deterministic_anchored |
| 48.62s | ding | text label "no secrets were" appears | text label "no secrets were" appears | deterministic_anchored |
| 50.34s | pop | text label "China is calling" appears | subtitle "CHINA'SGOVERNMEN" appears | deterministic_anchored |
| 51.01s | pop | text label "the whole story" appears | text label "the whole story" appears | deterministic_anchored |
| 51.18s | pop | text label "groundless" appears | text label "groundless" appears | deterministic_anchored |
| 51.68s | pop | text label "and so" appears | text label "and so" appears | deterministic_anchored |
| 53.35s | whoosh | text label "So" appears | text label "So" appears | deterministic_anchored |
| 53.93s | whoosh | text label "So whether this" appears | text label "So whether this" appears | deterministic_anchored |
| 54.46s | ding | text label "ends up being" appears | text label "ends up being" appears | deterministic_anchored |

</details>

- Source: added in post from an SFX library / editor (library_editor 57%, ai_native 29%, live_sync 14%)
  - Cartoon SFX in 3D / animated videos are also often procedurally synthesised or added from a library (e.g. the capsule-cinema plush recipe synthesises them)
- Remake: Place by timestamp: capsule-cinema SoundEffectsTool / an SFX library, or synthesise procedurally like the plush recipe (pitched to the music key)

- Separated stems: `stems/original.wav` (original), `stems/vocals.wav` (dry voice; transient sound effects land here too), `stems/music.wav` (music + ambience)
<!--stems-->

## Camera, lighting and editing

- Visual style: fast tabloid cut: real photos + giant text cards + memo document, no host on camera
- Framing: shot size medium shot 57%, medium close-up 33%, close-up 10%; subject is a face (shot size from face height)
- Camera: moving camera (gimbal / handheld pan) 87%, fixed camera (tripod / mount / on the desk) 13%; typical move push-in
- Lighting: night / low-light ambient, no dedicated fill. Key light frame right, three-quarter front, at subject height; lighting ratio about 1.4:1 (0.5 stops); soft light (wide lit-to-shadow ramp); colour temperature warm (about 3000–4000K); subject and background differ in colour temperature: mixed sources (e.g. warm lamp + cool window light / screen); background slightly soft
- Grade: vivid, high saturation; high saturation, normal contrast, normal blacks, overall cool
- Editing: 23.5 cuts per minute, 2.06s average live-action shot; 5 camera set-up(s) / location(s); 0 jump cut(s) and 0 punch-in(s) within the same set-up; inserts (screenshots / screen recordings / cards / stock) take 76%
- Format: talking head (face as subject 69%, objects / hands as subject 31%, handheld 87%); image readers: 9:16, 1080x1920, 30fps, 61.3s

**Shooting plan for the remake**

1. Format: talking head
2. Framing: mostly medium shot
3. Camera: moving camera (gimbal / handheld pan) 87%, fixed camera (tripod / mount / on the desk) 13%; typical move push-in
4. Lighting: night / low-light ambient, no dedicated fill — the key is whatever is there (street lamps, signs, ceiling lights, screens); the subject sits dark and contrast is set by the surroundings
5. Editing: 23.5 cuts per minute, 2.06s average live-action shot; 5 camera set-up(s) / location(s); 0 jump cut(s) and 0 punch-in(s) within the same set-up; inserts (screenshots / screen recordings / cards / stock) take 76%

Gear:
- phone night / portrait mode; use a street lamp or sign as the key, subject just off-axis below it
- for a cleaner picture: a small dim warm LED (3200K) next to the lens
- Note: subject and background differ in colour temperature: mixed sources (e.g. warm lamp + cool window light / screen)
- Note: background slightly soft

<details><summary>Per-item measurements and image readings (11)</summary>

| Aspect | Item | Verdict | Sources |
|---|---|---|---|
| Framing | shot size | medium shot | measured |
| Camera | camera support | moving camera (gimbal / handheld pan) | measured |
| Camera | set-ups / locations | no real camera work — photos + text cards + still pan/zoom | agent review |
| Camera | likely gear | n/a | agent review |
| Lighting | soft / hard | soft light (wide lit-to-shadow ramp) | measured |
| Lighting | colour temperature | warm (about 3000–4000K) | measured |
| Lighting | overall lighting | mixed: warm event photos, flat black text cards | agent review |
| Grade | colour grade | vivid, high saturation | measured |
| Grade | overall grade | vivid, high saturation; black text cards, green NVIDIA accent, red for the stock drop | agent review |
| Editing | editing style | 23.5 cuts/min, 137.8 BPM music, 68 SFX (65 on text/sticker pops); one punchline per cut; memo held ~10s as the single slow beat | agent review |
| Format | video format | 9:16, 1080x1920, 30fps, 61.3s | measured: talking head; agent review |

</details>

- Note: lighting ratio, soft / hard, colour temperature and shot size are measured on the subject's pixels (the face when there is one, otherwise the in-focus region, which is an estimate); platform transcodes crush the shadows, so hardness and fill read conservative; camera angle, light source, catchlight and rim light follow the image readers. Where measurement and readers disagree, both are listed.

## Packaging layer (subtitles / styled text / stickers / sound-effect hits)

- 98 subtitle lines (bottom/middle/top, up to 6 rows): white text, line height 2.3%; entrance: hard in×54, type-on×13, scale pop×8, fade in×4, slide in×3; keywords change colour as they are spoken
- styled text ×8 (yellow fill, multi-colour / gradient, pop-in entrance, large size, green fill): "EXECUTIVE", "300,000", "300,000", "300,000", "$2billion", "the whole ai e" …
- text label ×163 (5 of them follow an object): "A womanUS", "intelligence", "Chinese spy ju", "seduced Jensen", "FOUNDER & CEO·", "Huang" …
- Stickers / GIFs: static sticker / image ×1
- SFX hits on: text label in ×49, subtitle in ×15, styled text in ×1
- Placed by spoken line ×5 (with new wording they follow the line, not the old second): text label "Megaspeed" → 0.0s into "megaspeed", on "megaspeed", text label "america" → 0.2s before "america spent bill", on "america", text label "So America spe" → 0.2s before "america spent bill", on "americaspent" …
- Exports: `packaging/subtitles.srt`, `packaging/overlays.ass`, `packaging/timeline.json` (SRT is the subtitle timeline; ASS carries colour, outline, position and entrance animation, swap in the original font; timeline.json is the full timeline)

<details><summary>text timeline (120 rows)</summary>

| Time | Kind | Text | Style | In / out | SFX |
|---|---|---|---|---|---|
| 0.00–3.20s | subtitle | NVIDIA. | black text, white box, line height 3.2% (about 61px) | hard out | — |
| 0.00–0.10s | text label | A womanUS | white text, line height 3.3% (about 63px) | hard out | — |
| 0.40–3.20s | subtitle | u.s. intelligence memo | white text, red box, keywords highlighted in red, line height 1.9% (about 37px) | hard in / hard out | — |
| 0.50–0.60s | text label | intelligence | white text, line height 4.7% (about 90px) | hard in / hard out | — |
| 1.00–2.80s | subtitle | SUSPECTEDCHINESE SPY? | black text, black box, keywords highlighted in yellow, line height 1.7% (about 33px) | fade in / hard out | — |
| 1.70–2.70s | subtitle | JENSEN HUANG· CEO | green text, gradient, keywords highlighted in grey, line height 1.9% (about 37px) | pop / hard out | — |
| 1.80–2.80s | text label | Chinese spy just | yellow text, keywords highlighted in white, line height 4.1% (about 78px) | hard in / hard out | pop |
| 2.90–3.30s | text label | seduced Jensen | green text, keywords highlighted in yellow, line height 3.4% (about 66px) | hard in / slide out | — |
| 3.50–3.60s | subtitle | Jensen Huang | black text, line height 6.6% (about 126px) | hard in / hard out | — |
| 3.50–3.60s | text label | FOUNDER & CEO· NVIDIA | black text, line height 1.9% (about 37px) | hard in / hard out | — |
| 3.50–3.60s | text label | Huang | green text, line height 4.1% (about 78px) | hard in / hard out | — |
| 4.00–4.10s | text label | who has a | white text, line height 3.8% (about 72px) | hard in / hard out | pop |
| 4.40–5.30s | subtitle | married since 1985 | black text, white box, keywords highlighted in red, line height 2.7% (about 53px) | hard in / hard out | — |
| 4.50–5.20s | text label · follows an object | LORI HUANG · HIS WIFE | red text, black box, keywords highlighted in white, line height 2.0% (about 39px) | hard in / hard out | pop |
| 4.50–5.30s | text label | +2kids | red text, grey box, line height 2.6% (about 50px) | type-on / hard out | — |
| 4.50–4.60s | text label | wife and kids | yellow text, keywords highlighted in white, line height 3.8% (about 72px) | hard in / hard out | — |
| 5.50–8.50s | subtitle | #2 | green text, line height 5.6% (about 108px) | fade in / hard out | — |
| 5.80–8.50s | subtitle | who's on top? | white text, line height 4.5% (about 85px) | hard in / hard out | — |
| 6.50–8.60s | subtitle · follows an object | NVIDIA. | black text, white outline, line height 3.0% (about 59px) | pop (bounces / changes colour midway) | — |
| 8.50–8.60s | subtitle | S5 | grey text, line height 2.6% (about 50px) | hard in / hard out | — |
| 8.50–9.10s | subtitle | forwhatI did andthehurt I caused,andIacc | black text, line height 1.9% (about 36px) | hard in / hard out | — |
| 8.60–9.10s | subtitle | Subject:Amessagetoourcompany | black text, line height 1.9% (about 37px) | hard in / hard out | pop |
| 8.60–9.10s | subtitle | I owemyfamilyand all ofyou an apology. | black text, line height 1.9% (about 37px) | hard in / hard out | — |
| 8.60–9.10s | subtitle | children.There is no excuse for what I d | black text, line height 2.2% (about 42px) | hard in / hard out | — |
| 8.60–9.10s | subtitle | thatcomeswithit. | black text, line height 1.6% (about 30px) | hard in / hard out | — |
| 9.00–11.10s | subtitle | Regarding thenational security concerns  | white text, line height 1.9% (about 36px) | type-on | — |
| 9.00–9.10s | subtitle | investigation.Isupporttheinvestigationan | black text, line height 1.7% (about 33px) | hard in / hard out | — |
| 9.00–9.10s | subtitle | fully.1loveourcountryandourcompany,andIa | black text, line height 1.6% (about 30px) | hard in / hard out | — |
| 9.00–9.10s | subtitle | Myfamilybearsnoresponsibilityformychoice | black text, line height 1.5% (about 28px) | hard in / hard out | — |
| 9.00–10.60s | subtitle | To my wife and family:I love you.I know  | grey text, line height 1.9% (about 36px) | fade out (bounces / changes colour midway) | — |
| 9.30–12.10s | subtitle | Myfamilybearsnoresponsibilityformychoice | white text, line height 1.8% (about 35px) | hard in / shrink out (bounces / changes colour midway) | — |
| 9.40–9.90s | subtitle | he admitted it | green text, white box, keywords highlighted in black, line height 2.7% (about 52px) | hard in / hard out | — |
| 9.40–12.10s | subtitle | givethemprivacy. | white text, line height 1.9% (about 37px) | hard in / shrink out | — |
| 9.50–12.40s | subtitle | Subject:Amessagetoourcompany | grey text, line height 1.9% (about 37px) | hard in / hard out | pop |
| 9.50–12.10s | subtitle | Iwasunfaithfultomywife.Myactionshurthera | black text, line height 1.6% (about 31px) | hard in / shrink out | — |
| 9.50–10.60s | subtitle | serveyouandbeworthyofyourtrust.Ihavefall | white text, line height 1.9% (about 36px) | hard in | — |
| 10.50–12.10s | subtitle | children. There is no excuse for what I  | black text, line height 2.1% (about 41px) | fade in / hard out | pop |
| 10.50–10.70s | subtitle | shareholdersaroundtheworld:youdeservebet | white text, line height 1.6% (about 30px) | hard in | — |
| 10.50–11.60s | subtitle | from:jensen huang ⏎ to: every nvidia emp | white text, keywords highlighted in green, line height 2.0% (about 39px) | — | — |
| 11.00–12.30s | subtitle | to | grey text, line height 1.3% (about 26px) | fade out | — |
| 11.00–12.30s | subtitle | sunday. nov 2026 | white text, line height 1.9% (about 37px) | hard out | — |
| 11.20–12.40s | subtitle | Tomywifeandfamily:1loveyou.I know an apo | black text, line height 1.9% (about 36px) | hard out | — |
| 11.30–12.40s | subtitle | Tomycolleagues atNVIDIA,including thoseI | black text, line height 1.7% (about 33px) | fade in / hard out | — |
| 12.00–12.10s | subtitle | every nvidia eaptoyee | green text, line height 2.2% (about 42px) | hard in / hard out | — |
| 12.50–14.90s | subtitle | I owe my family and all of you an apolog | white text, grey outline, line height 2.8% (about 54px) | hard in | — |
| 12.50–15.60s | subtitle · follows an object | children.ThereisnoexcuseforwhatI did.Iam | white text, keywords highlighted in yellow, line height 2.6% (about 50px) | type-on (bounces / changes colour midway) | — |
| 12.50–16.60s | subtitle · follows an object | thatcomeswithit. | white text, line height 2.3% (about 44px) | hard in (bounces / changes colour midway) | — |
| 12.50–14.80s | subtitle · follows an object | undo what I have done. I hope our famil  | white text, line height 2.5% (about 47px) | hard in / hard out | — |
| 12.80–14.80s | subtitle | shareholdersaroundtheworld:youdes | white text, line height 2.1% (about 41px) | hard in / hard out | — |
| 15.00–17.10s | subtitle | over time, I can earn back your trust. | black text, line height 2.6% (about 50px) | hard in / hard out | — |
| 15.00–17.10s | subtitle | Tomycolleagues atNVIDIA,includingthoseIh | white text, line height 2.2% (about 42px) | hard in / hard out | — |
| 15.00–17.10s | subtitle | alongsidefordecades,andtoourboard,partne | grey text, line height 2.2% (about 42px) | hard in / hard out | — |
| 15.00–17.10s | subtitle | LeadingNVIDIA istheprivilegeofmylife.Myr | white text, line height 2.3% (about 43px) | hard in / hard out | — |
| 15.50–17.20s | subtitle | forwhatIdidandthehurtIcaused,andIacceptt | white text, line height 2.2% (about 42px) | hard out | — |
| 16.00–17.10s | subtitle | children. | white text, line height 2.7% (about 51px) | hard out | — |
| 17.00–18.60s | subtitle · follows an object | ThereisnoexcuseforwhatI did.Iamdeeply | yellow text, line height 2.9% (about 55px) | slide in / hard out | pop |
| 17.00–18.70s | subtitle | thatcomeswithit. | white text, grey outline, line height 2.4% (about 46px) | hard out | — |
| 17.30–18.70s | subtitle | undo what I have done. I hope our family | white text, grey outline, line height 2.8% (about 54px) | hard in / hard out | — |
| 17.30–18.50s | subtitle | over time, I can earn back your trust. | white text, grey outline, line height 2.5% (about 49px) | hard in | — |
| 17.30–18.70s | subtitle | To my colleagues at NVIDIA, including th | white text, grey outline, line height 2.9% (about 55px) | hard in / hard out | — |
| 17.40–18.50s | subtitle | shareholdersaroundtheworld:youdeservebet | white text, grey outline, line height 2.3% (about 44px) | hard in | — |
| 18.50–18.60s | subtitle | wasunfaithful to my wite.My actionshurt  | white text, yellow outline, line height 2.3% (about 44px) | hard in / hard out | — |
| 18.50–18.60s | subtitle | Tomy wife and family:1 loveyou.Iknowan a | white text, line height 2.5% (about 48px) | hard in / hard out | — |
| 18.50–18.60s | subtitle | Tomy colleaguesatNVIDlA,including thoseI | white text, line height 2.8% (about 53px) | hard out | — |
| 18.90–19.30s | text label | The woman is | white text, line height 3.4% (about 66px) | hard in / hard out | pop |
| 19.40–19.70s | text label | Alice Huang | yellow text, keywords highlighted in green, line height 4.7% (about 90px) | hard in / hard out | ding |
| 19.50–21.40s | subtitle | ALICE HUANG | brown text, keywords highlighted in yellow, line height 1.9% (about 36px) | type-on / hard out | — |
| 20.00–21.40s | text label | AKA HUANG LE | white text, black box, line height 1.7% (about 33px) | hard in / hard out | — |
| 20.00–20.10s | text label | who isn't related | white text, line height 3.0% (about 59px) | hard out | — |
| 20.20–20.70s | text label | to him | grey text, grey outline, keywords highlighted in white, line height 4.1% (about 79px) | hard in / hard out | pop |
| 20.50–21.40s | subtitle | NO RELATION TO JENSEN | black text, line height 1.8% (about 35px) | hard in / hard out | — |
| 20.70–21.10s | text label | and she was | white text, line height 3.3% (about 63px) | hard in / hard out | pop |
| 21.50–23.60s | subtitle | MEGASPEED | black text, keywords highlighted in black, line height 3.7% (about 70px) | hard in / hard out | pop |
| 21.50–23.10s | subtitle | MEGASPEED | grey text, line height 5.1% (about 98px) | hard in / shrink out | — |
| 21.50–23.60s | subtitle · follows an object | SHE WAS AN EXECUTIVE | black text, black outline, keywords highlighted in yellow, line height 1.7% (about 33px) | type-on / hard out | — |
| 21.50–23.60s | styled text | EXECUTIVE | yellow text, yellow outline, keywords highlighted in black, line height 1.5% (about 28px) | slide in | — |
| 21.50–23.60s | text label | HERE | black text, keywords highlighted in white, line height 1.8% (about 35px) | hard in / hard out | — |
| 21.50–21.60s | text label | an executive at | white text, line height 3.4% (about 65px) | hard in / hard out | — |
| 22.00–23.10s | subtitle | megaspeed | white text, line height 5.2% (about 100px) | pop | ding |
| 22.00–22.30s | text label | HATIONAL FYE LTO | grey text, line height 3.5% (about 68px) | hard in / shrink out | — |
| 22.00–22.10s | text label | Megaspeed | yellow text, line height 4.0% (about 76px) | hard in / hard out | — |
| 22.20–22.80s | text label | a Singapore | grey text, grey outline, keywords highlighted in white, line height 4.1% (about 79px) | hard in / hard out | pop |
| 22.50–22.60s | subtitle | SI | brown text, line height 1.9% (about 37px) | hard in / hard out | — |
| 22.80–23.50s | subtitle | SINGAP0RE.1.35°N 103.82°E | black text, line height 1.8% (about 35px) | type-on / hard out | — |
| 23.00–23.90s | text label | company that buys | white text, line height 3.9% (about 74px) | hard out | ding |
| 23.50–25.80s | subtitle | billions in | white text, line height 5.7% (about 109px) | fade out | — |
| 23.50–25.90s | subtitle | nvidia chips | green text, line height 6.6% (about 127px) | hard out | — |
| 25.90–27.50s | subtitle | CHINA | white text, line height 1.6% (about 31px) | hard in / hard out | — |
| 25.90–28.50s | subtitle | SINGAPORE | white text, line height 1.8% (about 35px) | hard in / hard out | — |
| 26.00–28.50s | subtitle | ACCUSED·MEGASPEEDDENIESIT | black text, yellow box, line height 1.7% (about 33px) | type-on / hard out | — |
| 28.50–28.60s | text label | america | blue text, blue outline, line height 3.0% (about 59px) | hard in / hard out | — |
| 28.50–29.40s | text label | So America spent | white text, black box, keywords highlighted in green, line height 3.8% (about 73px) | hard out | — |
| 28.70–31.70s | subtitle | america spent billions | white text, keywords highlighted in green, line height 4.1% (about 79px) | type-on / hard out | — |
| 28.70–31.70s | text label | on chip bans | white text, line height 4.2% (about 81px) | fade in / hard out | — |
| 29.40–30.40s | text label | billions trying to | green text, black box, keywords highlighted in white, line height 4.5% (about 87px) | hard in / hard out | — |
| 30.40–31.00s | text label | keep | white text, black box, line height 3.6% (about 69px) | hard out | ding |
| 30.40–31.00s | text label | NVIDIA'S | green text, black box, line height 3.0% (about 59px) | hard out | — |
| 30.50–31.70s | subtitle | EXPORTBAN | black text, red box, line height 1.8% (about 35px) | hard in / hard out | — |
| 31.00–31.10s | text label | chips away from | white text, black box, line height 3.8% (about 72px) | hard in / hard out | — |
| 31.10–31.70s | text label | China | yellow text, line height 4.1% (about 79px) | — | whoosh |
| 31.70–32.10s | text label | and it might | grey text, keywords highlighted in white, line height 4.1% (about 79px) | hard out | pop |
| 32.40–33.80s | text label | the oldest trick | yellow text, keywords highlighted in white, line height 3.7% (about 70px) | slide in | pop |
| 33.40–34.30s | subtitle | the oldest trick ⏎ in the book | black text, keywords highlighted in yellow, line height 4.6% (about 89px) | type-on / hard out | pop |
| 33.40–33.90s | text label | in the | red text, brown outline, keywords highlighted in white, line height 6.6% (about 126px) | hard in / slide out | — |
| 33.90–34.30s | text label | in the book | white text, line height 3.6% (about 69px) | hard in / hard out | pop |
| 34.40–35.30s | text label | Now NVIDIA's board | green text, keywords highlighted in white, line height 3.4% (about 66px) | hard out | pop |
| 35.00–37.10s | subtitle | NVIDIA BOARD·INDEPENDENT PROBE | white text, red box, line height 2.1% (about 41px) | pop / hard out | — |
| 35.40–35.70s | text label | investigating | green text, black box, line height 3.9% (about 75px) | hard in / hard out | — |
| 35.40–35.70s | text label | China's Top Spy Agency Recruited Woman | black text, line height 2.9% (about 55px) | hard in / hard out | — |
| 35.50–35.60s | text label | CheNaudlorkC | black text, line height 2.2% (about 42px) | hard in / hard out | ding |
| 35.50–35.60s | text label | is | white text, black box, line height 2.3% (about 45px) | hard in / hard out | — |
| 35.50–35.60s | text label | Who Targeted Jensen Huang | black text, line height 3.4% (about 66px) | hard in / hard out | — |
| 35.90–37.10s | subtitle | Che New llork Cimes | black text, line height 3.4% (about 66px) | hard in / hard out | — |
| 35.90–37.10s | text label | China's Top Spy Agency Recruited Woman | black text, line height 3.2% (about 61px) | hard in / hard out | — |
| 36.00–37.10s | text label | WhoTargeted Jensen Huang | black text, line height 3.7% (about 70px) | hard in / hard out | — |
| 36.00–37.00s | subtitle | its own CEo | white text, line height 3.3% (about 63px) | hard in / shrink out | — |
| 37.00–39.20s | subtitle | congress | white text, keywords highlighted in blue, bold, line height 4.2% (about 80px) | hard out | — |
| 37.00–39.20s | text label | wantsahswers | yellow text, blue outline, keywords highlighted in white, bold, line height 4.1% (about 78px) | type-on / hard out | — |
| 37.00–37.80s | subtitle | Congress wants him | green text, keywords highlighted in white, line height 3.9% (about 76px) | hard out | — |
| 37.90–38.50s | text label | in a closed-door | white text, line height 3.0% (about 59px) | — | pop |

</details>

**Stickers / GIFs / picture-in-picture**

| Time | Kind | Position | Motion | Confidence | Crop |
|---|---|---|---|---|---|
| 51.10–52.50s | static sticker / image | x5% y14% w15% h11% | static | medium | ![sticker_01](packaging/sticker_01.jpg) |

| Time | Layer | Spoken line |
|---|---|---|
| 21.50s | styled text "EXECUTIVE" | 0.5s before "megaspeed" |
| 22.00s | text label "Megaspeed" | 0.0s into "megaspeed", on "megaspeed" |
| 28.50s | text label "america" | 0.2s before "america spent bill", on "america" |
| 28.50s | text label "So America spe" | 0.2s before "america spent bill", on "americaspent" |
| 29.40s | text label "billions tryin" | 0.7s into "america spent bill", on "billions" |

Remake: burn subtitles and styled text in with `packaging/overlays.ass` (ffmpeg -vf ass=overlays.ass), or rebuild them from timeline.json in CapCut / Remotion; stickers and GIFs need matching assets (meme / GIF libraries), crops are under packaging/.

## Remake plan

**5 AI video shots + 4 3D render shots → 9 generation units, 9 Seedance 2.5 calls; live action 7 shots → 5 scenes, 6 camera setups; code render / screen capture 8 shots → 1 code project (4 parts); still-image move / static frame 1 shot → rebuilt locally**

- The default engine Seedance 2.0（含 Mini / Fast） cannot generate several shots in one call; with it you would generate shot by shot, 9 times. This plan is for Seedance 2.5 (≤30s per call, multi-shot in one call), 9 calls in total
- Grouping: AI shots in the same scene joined by hard cuts are generated in one call; ≤30s per call; consecutive hard cuts inside a unit preferably ≤8s, at most 10s; split at dissolves / fades and scene changes
- Audio: the model can generate action sound effects and ambience along with the picture; voice-over is better done as separate TTS and mixed in, so copy and timing stay editable
- Packaging: the text label, subtitle, styled text on the generated shots is post-production packaging: keep it out of the prompts, erase it from reference frames, and lay it back on from the packaging timeline after generation (assemble --overlays)

### Generation units

| Unit | Shots | Time | Duration | Mode | Continuity |
|---|---|---|---|---|---|
| G1 | #3 | 4.1–5.7s | 1.6s | single shot | first frame: generate an image matching the composition of source shot 3's first frame (shots/shot_003_first.jpg) |
| G2 | #8 | 21.5–23.7s | 2.2s | single shot | first frame: generate an image matching the composition of source shot 8's first frame (shots/shot_008_first.jpg) |
| G3 | #10 | 28.5–31.7s | 3.1s | single shot | first frame: generate an image matching the composition of source shot 10's first frame (shots/shot_010_first.jpg) |
| G4 | #12 | 34.3–37.1s | 2.8s | single shot | first frame: generate an image matching the composition of source shot 12's first frame (shots/shot_012_first.jpg) |
| G5 | #17 | 46.7–48.5s | 1.8s | single shot | first frame: generate an image matching the composition of source shot 17's first frame (shots/shot_017_first.jpg) |
| G6 | #18 | 48.5–50.3s | 1.8s | single shot | first frame: generate an image matching the composition of source shot 18's first frame (shots/shot_018_first.jpg) |
| G7 | #20 | 52.6–53.8s | 1.1s | single shot | first frame: generate an image matching the composition of source shot 20's first frame (shots/shot_020_first.jpg) |
| G8 | #21 | 53.8–55.1s | 1.4s | single shot | first frame: generate an image matching the composition of source shot 21's first frame (shots/shot_021_first.jpg) |
| G9 | #25 | 60.5–61.3s | 0.8s | single shot | first frame: generate an image matching the composition of source shot 25's first frame (shots/shot_025_first.jpg) |

**G1 · AI-generated video · shots #3 · 1.6s**

- References: `@图片1` character reference images (one frontal face + one half-body per character) so the look stays consistent across shots; `@视频1` source clip 4.1–5.7s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- Generate 4s and trim to 1.6s (very short shots are unstable when generated on their own)

```text
Vertical 9:16; night / low-light ambient, no dedicated fill, soft light (wide lit-to-shadow ramp), cool (daylight / cool-white LED), background clearly blurred (shallow depth of field / portrait mode). Characters follow @图片1. Follow the action, camera movement and cutting rhythm of @视频1.
Real photo, B&W or colour, caption + label overlays.
```

**G2 · AI-generated video · shots #8 · 2.2s**

- References: `@图片1` character reference images (one frontal face + one half-body per character) so the look stays consistent across shots; `@视频1` source clip 21.5–23.7s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- Generate 4s and trim to 2.2s (very short shots are unstable when generated on their own)

```text
Vertical 9:16; night / low-light ambient, no dedicated fill, soft light (wide lit-to-shadow ramp), cool (daylight / cool-white LED), background clearly blurred (shallow depth of field / portrait mode). Characters follow @图片1. Follow the action, camera movement and cutting rhythm of @视频1.
Real photo, B&W or colour, caption + label overlays.
```

**G3 · 3D render · shots #10 · 3.1s**

- References: `@图片1` character reference images (one frontal face + one half-body per character) so the look stays consistent across shots; `@视频1` source clip 28.5–31.7s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- Generate 4s and trim to 3.1s (very short shots are unstable when generated on their own)
- Alternative: a 3D project. Have an LLM write a Blender script or a Three.js scene; model the characters / props once and render each shot from its own camera. Best for multiple angles and character consistency, and changing copy or shots is just a code change

```text
Vertical 9:16; night / low-light ambient, no dedicated fill, soft light (wide lit-to-shadow ramp), cool (daylight / cool-white LED), background clearly blurred (shallow depth of field / portrait mode). Characters follow @图片1. Follow the action, camera movement and cutting rhythm of @视频1.
Real photo composited with flag/graphic overlays.
```

**G4 · 3D render · shots #12 · 2.8s**

- References: `@图片1` character reference images (one frontal face + one half-body per character) so the look stays consistent across shots; `@视频1` source clip 34.3–37.1s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- Generate 4s and trim to 2.8s (very short shots are unstable when generated on their own)
- Alternative: a 3D project. Have an LLM write a Blender script or a Three.js scene; model the characters / props once and render each shot from its own camera. Best for multiple angles and character consistency, and changing copy or shots is just a code change

```text
Vertical 9:16; night / low-light ambient, no dedicated fill, soft light (wide lit-to-shadow ramp), cool (daylight / cool-white LED), background clearly blurred (shallow depth of field / portrait mode). Characters follow @图片1. Follow the action, camera movement and cutting rhythm of @视频1.
Real photo, B&W or colour, caption + label overlays.
```

**G5 · AI-generated video · shots #17 · 1.8s**

- References: `@图片1` character reference images (one frontal face + one half-body per character) so the look stays consistent across shots; `@视频1` source clip 46.7–48.5s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- Generate 4s and trim to 1.8s (very short shots are unstable when generated on their own)

```text
Vertical 9:16; night / low-light ambient, no dedicated fill, soft light (wide lit-to-shadow ramp), cool (daylight / cool-white LED), background clearly blurred (shallow depth of field / portrait mode). Characters follow @图片1. Follow the action, camera movement and cutting rhythm of @视频1.
Real photo, B&W or colour, caption + label overlays.
```

**G6 · 3D render · shots #18 · 1.8s**

- References: `@图片1` character reference images (one frontal face + one half-body per character) so the look stays consistent across shots; `@视频1` source clip 48.5–50.3s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- Generate 4s and trim to 1.8s (very short shots are unstable when generated on their own)
- Alternative: a 3D project. Have an LLM write a Blender script or a Three.js scene; model the characters / props once and render each shot from its own camera. Best for multiple angles and character consistency, and changing copy or shots is just a code change

```text
Vertical 9:16; night / low-light ambient, no dedicated fill, soft light (wide lit-to-shadow ramp), cool (daylight / cool-white LED), background clearly blurred (shallow depth of field / portrait mode). Characters follow @图片1. Follow the action, camera movement and cutting rhythm of @视频1.
Real photo composited with flag/graphic overlays.
```

**G7 · 3D render · shots #20 · 1.1s**

- References: `@图片1` character reference images (one frontal face + one half-body per character) so the look stays consistent across shots; `@视频1` source clip 52.6–53.8s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- Generate 4s and trim to 1.1s (very short shots are unstable when generated on their own)
- Alternative: a 3D project. Have an LLM write a Blender script or a Three.js scene; model the characters / props once and render each shot from its own camera. Best for multiple angles and character consistency, and changing copy or shots is just a code change

```text
Vertical 9:16; night / low-light ambient, no dedicated fill, soft light (wide lit-to-shadow ramp), cool (daylight / cool-white LED), background clearly blurred (shallow depth of field / portrait mode). Characters follow @图片1. Follow the action, camera movement and cutting rhythm of @视频1.
Real photo, B&W or colour, caption + label overlays.
```

**G8 · AI-generated video · shots #21 · 1.4s**

- References: `@图片1` character reference images (one frontal face + one half-body per character) so the look stays consistent across shots; `@视频1` source clip 53.8–55.1s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- Generate 4s and trim to 1.4s (very short shots are unstable when generated on their own)

```text
Vertical 9:16; night / low-light ambient, no dedicated fill, soft light (wide lit-to-shadow ramp), cool (daylight / cool-white LED), background clearly blurred (shallow depth of field / portrait mode). Characters follow @图片1. Follow the action, camera movement and cutting rhythm of @视频1.
Real photo, B&W or colour, caption + label overlays.
```

**G9 · AI-generated video · shots #25 · 0.8s**

- References: `@图片1` character reference images (one frontal face + one half-body per character) so the look stays consistent across shots; `@视频1` source clip 60.5–61.3s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- Generate 4s and trim to 0.8s (very short shots are unstable when generated on their own)

```text
Vertical 9:16; night / low-light ambient, no dedicated fill, soft light (wide lit-to-shadow ramp), cool (daylight / cool-white LED), background clearly blurred (shallow depth of field / portrait mode). Characters follow @图片1. Follow the action, camera movement and cutting rhythm of @视频1.
Real photo, B&W or colour, caption + label overlays.
```

### Shooting scenes

Shoot every shot of one scene before moving to the next; within a scene, shoot the wider sizes first and the close-ups last so the lighting is set only once. Leave about 1s of handle at both ends of every take.

**S1**: shots #1, #11 (5.87s on screen); Real photo, B&W or colour, caption + label overlays.
- Lighting: night / low-light ambient, no dedicated fill, frame left, three-quarter front, about 1.4:1 (0.5 stops), warm (about 3000–4000K)
- Setup medium shot · moving camera (gimbal / handheld pan) · push-in/static: shots #1, #11, 5.87s on screen, shoot about 9.9s

**S2**: shots #2 (0.9s on screen); Real photo, B&W or colour, caption + label overlays.
- Lighting: night / low-light ambient, no dedicated fill, frontal (from the camera side; both sides of the subject about equally bright), about 1.1:1 (0.2 stops), warm (about 3000–4000K)
- Setup medium close-up · moving camera (gimbal / handheld pan) · pull-out: shots #2, 0.9s on screen, shoot about 2.9s

**S3**: shots #13 (2.07s on screen); Real photo, B&W or colour, caption + label overlays.
- Lighting: night / low-light ambient, no dedicated fill, frontal (from the camera side; both sides of the subject about equally bright), about 1.0:1 (0.1 stops), cool (daylight / cool-white LED)
- Setup medium close-up · moving camera (gimbal / handheld pan) · push-in: shots #13, 2.07s on screen, shoot about 4.1s

**S4**: shots #19 (2.33s on screen); Real photo, B&W or colour, caption + label overlays.
- Lighting: single side key, very little fill (high contrast), frame right (side light), about 2.9:1 (1.6 stops), neutral (about 5000K)
- Setup medium shot · moving camera (gimbal / handheld pan) · push-in: shots #19, 2.33s on screen, shoot about 4.3s

**S5**: shots #22, #23 (3.23s on screen); Real photo, B&W or colour, caption + label overlays.
- Lighting: night / low-light ambient, no dedicated fill, frame left, three-quarter front, about 1.9:1 (0.9 stops), neutral (about 5000K)
- Setup medium close-up · fixed camera (tripod / mount / on the desk) · static: shots #23, 1.83s on screen, shoot about 3.8s
- Setup close-up · moving camera (gimbal / handheld pan) · static: shots #22, 1.4s on screen, shoot about 3.4s

### Code composition

One Remotion / HTML project rebuilt from the text tracks and layout (text and UI are 100% controllable; changing copy is a data change). An LLM can write this project directly.

- Part 1: shots #4, #5, #6 (5.7–18.8s)
- Part 2: shots #9 (23.7–28.5s)
- Part 3: shots #14, #15, #16 (39.2–46.7s)
- Part 4: shots #24 (58.4–60.5s)

Remake assets (all in the report folder; hand them over together with the data below to whoever writes the code, or to an LLM):
- `shots/shot_XXX_first.jpg` / `_last.jpg`: first / last frame of each shot at full size, for layout, type size and margins
- `shots/shot_XXX_strip.jpg`: key frames about every 0.5 s, to follow the animation
- `shots/shot_XXX_elements.jpg` and `_el_NN.jpg` / `_st_NN.jpg` / `_ly_NN.jpg`: full-size crop of every element once settled, numbered as in the motion timeline; redraw shapes from them, cut out icons, logos and illustrations that cannot be redrawn
- `packaging/overlays.ass`, `packaging/timeline.json`: timing, position and colour of the text

How to build the pictures (by the measured picture type):
- data chart: SVG / D3 scales for axes and marks, numbers counted up with interpolate(), bars / lines grown with spring()
- UI / document: HTML / CSS cards and layout matched to the frame (radius, shadow, type sizes), elements enter with spring(); a real UI can be screen-recorded
- particles / point cloud: Three.js particle system (points sampled on the target shape, morph between shapes, bloom), rendered frame by frame with @remotion/three
- kinetic type: Word-by-word spring() entrances (offset + scale + opacity), highlight boxes on key words; match font, size and leading from the frame

Particle shots: what shape the particles form in each shot and how it moves decides whether the remake works; chapter cards, labels and counters go in an HTML layer on top. Build shot by shot from the table below, not one shared background.

| Shot | Time | Build | Picture | Camera | Colours | On-screen text |
|---|---|---|---|---|---|---|
| #4 | 5.7–8.6s | data chart | Giant code-rendered text card on black. | static | ground #040a06 · #0d1709 #272c2d #7cb820 #eef1ec | WORLD'SMOSTVALUABLECOMPANIES / who's on top? |
| #5 | 8.6–9.1s | UI / document | Real photo, B&W or colour, caption + label overlays. | static | ground #040409 · #172209 #293d0d #fbfcfd #3e6007 | — |
| #6 | 9.1–18.8s | particles / point cloud | Full apology memo as a readable document, long hold. | static | ground #1b1b1e · #0b0809 #312f2f #727072 #535254 | he admitted it / from:jensenhuang / from:jensen huang / to:every nvidia employee |
| #9 | 23.7–28.5s | data chart | Giant code-rendered text card on black. | static frame, elements move inside it | ground #090204 · #f9c33e #462c1b #7f6434 #c29836 | SINGAPORE / billions in / america |
| #14 | 39.2–40.4s | data chart | Giant code-rendered text card on black. | static | ground #06050a · #0b0d16 | slid around 4% |
| #15 | 40.4–41.3s | kinetic type | Giant code-rendered text card on black. | static | ground #06050a · #0d0d16 #2f171d #4b2124 | — |
| #16 | 41.3–46.7s | kinetic type | Giant code-rendered text card on black. | static | ground #040807 · #f9f9f9 #ddd6ca #242c17 #5a574b | NVIDIA / the whole ai economy / rests on one marriage |
| #24 | 58.4–60.5s | particles / point cloud | Giant code-rendered text card on black. | static frame, elements move inside it | ground #000005 · #12141b #25262c #444140 #6a6559 | is shaking / the whole ai world |

Per-shot motion timeline (measured: positions in % of frame width / height, colours sampled once the element settles; read together with the key-frame strip)

<details><summary>Motion #4 5.7–8.6s · 0 events</summary>

![#4 5.7–8.6s](shots/shot_004_strip.jpg)

- Ground #040a06; other main colours #0d1709 #272c2d #7cb820 #eef1ec
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#4 5.7–8.6s](shots/shot_004_elements.jpg)

- [crop L1](shots/shot_004_ly_01.jpg) [crop L2](shots/shot_004_ly_02.jpg) · Continuous layer: 7% of the frame moves through the whole shot (x 4%–96%, y 45%–78%), e.g. drifting gradients, particle flow, breathing glow

</details>

<details><summary>Motion #5 8.6–9.1s · 2 events</summary>

![#5 8.6–9.1s](shots/shot_005_strip.jpg)

- Ground #040409; other main colours #172209 #293d0d #fbfcfd #3e6007
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#5 8.6–9.1s](shots/shot_005_elements.jpg)

- [crop L1](shots/shot_005_ly_01.jpg) [crop L2](shots/shot_005_ly_02.jpg) · Continuous layer: 3% of the frame moves through the whole shot (x 9%–93%, y 44%–56%), e.g. drifting gradients, particle flow, breathing glow
1. 8.63–9.03s · top right (x 62%–89%, y 18%–31%) · changes, ease-in-out · #1a1513 · [crop](shots/shot_005_el_01.jpg)
2. 9.03–9.10s · middle (x 0%–100%, y 19%–80%) · disappears, instant · #283a05 · text “Subject:Amessagetoourcompany / I owemyfamilyand all ofyou an apology. / Iwasunfaithfultomywife.Myactionshurtherandour” · [crop](shots/shot_005_el_02.jpg)

</details>

<details><summary>Motion #6 9.1–18.8s · 5 events</summary>

![#6 9.1–18.8s](shots/shot_006_strip.jpg)

- Ground #1b1b1e; other main colours #0b0809 #312f2f #727072 #535254
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#6 9.1–18.8s](shots/shot_006_elements.jpg)

- [crop L1](shots/shot_006_ly_01.jpg) [crop L2](shots/shot_006_ly_02.jpg) · Continuous layer: 18% of the frame moves through the whole shot (x 13%–96%, y 30%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 9.27–12.33s · top left (x 4%–42%, y 15%–21%) · changes, moves rightward, ease-out · #0f0c0b · text “he admitted it / from:jensenhuang / from:jensen huang” · [crop](shots/shot_006_el_01.jpg)
2. 12.27–12.67s · bottom right (x 58%–100%, y 70%–71%) · disappears, moves rightward, linear · #535152 · text “VIDIAandwillworkto” · [crop](shots/shot_006_el_02.jpg)
3. 12.33–18.73s · middle (x 4%–100%, y 24%–44%) · changes, moves leftward, ease-in-out · #1b1817 · text “Subject:Amessagetoourcompany / I owemyfamilyand all ofyou anapology. / Iwasunfaithfultomywife.Myactionshurtherandour” · [crop](shots/shot_006_el_03.jpg)
4. 16.80–17.33s · bottom (x 0%–98%, y 56%–97%) · changes, moves downward, ease-in-out · #3c3a3a · text “undowhatIhavedone.Ihopeourfamilywillhealandthat, / overtime,Icanearnbackyourtrust. / TomycolleaguesatNvIDIA,includingthoseIhaveworked” · [crop](shots/shot_006_el_04.jpg)
5. 18.60–18.73s · middle (x 0%–93%, y 31%–44%) · disappears, instant · #706436 · text “I owemyfamilyand all ofyou anapology. / Iwasunfaithfultomywife.Myactionshurtherandour / children.ThereisnoexcuseforwhatI did.Iamdeeplysorry.” · [crop](shots/shot_006_el_05.jpg)

</details>

<details><summary>Motion #9 23.7–28.5s · 1 events</summary>

![#9 23.7–28.5s](shots/shot_009_strip.jpg)

- Ground #090204; other main colours #f9c33e #462c1b #7f6434 #c29836
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#9 23.7–28.5s](shots/shot_009_elements.jpg)

- [crop L1](shots/shot_009_ly_01.jpg) [crop L2](shots/shot_009_ly_02.jpg) · Continuous layer: 17% of the frame moves through the whole shot (x 4%–96%, y 14%–76%), e.g. drifting gradients, particle flow, breathing glow
1. 27.87–28.47s · middle (x 0%–100%, y 0%–90%) · disappears, moves leftward, ease-in · #0a0404 · text “billions in / nvidia chips / 300,000元” · [crop](shots/shot_009_el_01.jpg)

</details>

<details><summary>Motion #14 39.2–40.4s · 1 events</summary>

![#14 39.2–40.4s](shots/shot_014_strip.jpg)

- Ground #06050a; other main colours #0b0d16
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#14 39.2–40.4s](shots/shot_014_elements.jpg)

- S1. never moves: shape / text block · x 10%–34%, y 20%–24% · #fafafd · text “NVDA / OVERNIGHT TRADING” · [crop](shots/shot_014_st_01.jpg)
- S2. never moves: shape / text block · x 78%–90%, y 21%–26% · #f14a4c · [crop](shots/shot_014_st_02.jpg)
- S3. never moves: shape / text block · x 9%–26%, y 25%–27% · #595c64 · text “OVERNIGHT TRADING” · [crop](shots/shot_014_st_03.jpg)
- S4. never moves: shape / text block · x 27%–40%, y 25%–27% · #5c5f67 · text “OVERNIGHT TRADING” · [crop](shots/shot_014_st_04.jpg)
- [crop L1](shots/shot_014_ly_01.jpg) [crop L2](shots/shot_014_ly_02.jpg) · Continuous layer: 15% of the frame moves through the whole shot (x 11%–89%, y 21%–76%), e.g. drifting gradients, particle flow, breathing glow
1. 39.27–40.13s · bottom (x 27%–73%, y 76%–77%) · disappears, moves rightward, ease-in-out · #29272b · text “slid around 4%” · [crop](shots/shot_014_el_01.jpg)

</details>

<details><summary>Motion #15 40.4–41.3s · 0 events</summary>

![#15 40.4–41.3s](shots/shot_015_strip.jpg)

- Ground #06050a; other main colours #0d0d16 #2f171d #4b2124
- No element motion measured (still picture or only slight changes)

</details>

<details><summary>Motion #16 41.3–46.7s · 4 events</summary>

![#16 41.3–46.7s](shots/shot_016_strip.jpg)

- Ground #040807; other main colours #f9f9f9 #ddd6ca #242c17 #5a574b
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#16 41.3–46.7s](shots/shot_016_elements.jpg)

- [crop L1](shots/shot_016_ly_01.jpg) [crop L2](shots/shot_016_ly_02.jpg) · Continuous layer: 15% of the frame moves through the whole shot (x 0%–93%, y 22%–76%), e.g. drifting gradients, particle flow, breathing glow
1. 42.00–46.73s · middle (x 0%–100%, y 0%–78%) · disappears, unfolds downward (draw-on / grow / wipe), ease-out · #141d06 · text “NVIDIA / And since NVIDIA / OpenAl” · [crop](shots/shot_016_el_01.jpg)
2. 44.87–46.67s · bottom (x 31%–73%, y 70%–72%) · changes, moves rightward, ease-in-out · #020306 · [crop](shots/shot_016_el_02.jpg)
3. 46.07–46.67s · middle (x 42%–60%, y 32%–36%) · disappears, linear · #fffdff · text “amazon” · [crop](shots/shot_016_el_03.jpg)
4. 46.53–46.67s · middle (x 42%–60%, y 32%–36%) · disappears, instant · #fffdff · text “amazon” · [crop](shots/shot_016_el_04.jpg)

</details>

<details><summary>Motion #24 58.4–60.5s · 4 events</summary>

![#24 58.4–60.5s](shots/shot_024_strip.jpg)

- Ground #000005; other main colours #12141b #25262c #444140 #6a6559
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#24 58.4–60.5s](shots/shot_024_elements.jpg)

- [crop L1](shots/shot_024_ly_01.jpg) [crop L2](shots/shot_024_ly_02.jpg) · Continuous layer: 36% of the frame moves through the whole shot (x 0%–100%, y 25%–78%), e.g. drifting gradients, particle flow, breathing glow
1. 59.37–60.43s · top (x 0%–100%, y 0%–39%) · disappears, moves rightward, ease-in · #000000 · text “the whole ai world / is shaking” · [crop](shots/shot_024_el_01.jpg)
2. 59.43–60.43s · middle (x 40%–67%, y 32%–43%) · disappears, moves leftward, ease-in-out · #050306 · [crop](shots/shot_024_el_02.jpg)
3. 59.43–60.43s · middle right (x 67%–98%, y 38%–49%) · disappears, moves rightward, ease-in-out · #040307 · [crop](shots/shot_024_el_03.jpg)
4. 59.63–60.43s · middle right (x 82%–100%, y 46%–51%) · disappears, ease-in-out · #3d3937 · [crop](shots/shot_024_el_04.jpg)

</details>

### Local rebuild

- #7 still image + pan/zoom 2.7s: one image + the measured zoom / pan parameters, rendered straight from ffmpeg

### Real material in the picture (the original files are needed)

8 shots, 14.9s (24%) contain real material (screen recordings, screenshots, photos, embedded video); a model cannot stand in for them:

- Shot #1 (00:00.000): live footage, whole frame
- Shot #2 (00:03.233): live footage, whole frame
- Shot #5 (00:08.567): screen recording, part of the frame x8% y44% w84% h13%
- Shot #11 (00:31.667): live footage, whole frame
- Shot #13 (00:37.133): live footage, whole frame
- Shot #19 (00:50.300): live footage, whole frame
- Shot #22 (00:55.133): live footage, whole frame
- Shot #23 (00:56.533): live footage, whole frame

## Shot list

| # | Time | Length | Base picture | Material | Overlays | Camera | Picture | Remake |
|---|---|---|---|---|---|---|---|---|
| 1 | 00:00.000 | 3.23s | live action 58% | the user's real material: live footage | subtitle, text, title | smooth move | Real photo, B&W or colour, caption + lab… | reshoot · S1 |
| 2 | 00:03.233 | 0.90s | live action 66% | the user's real material: live footage | subtitle | smooth move | Real photo, B&W or colour, caption + lab… | reshoot · S2 |
| 3 | 00:04.133 | 1.57s | AI-generated video 44% | AI-generated | subtitle, text | smooth move | Real photo, B&W or colour, caption + lab… | AI generation (first / last frame) · G1 |
| 4 | 00:05.700 | 2.87s | code / template render 94% | rendered by the creator | — | static | Giant code-rendered text card on black. | code render · Part 1 |
| 5 | 00:08.567 | 0.50s | code / template render 61% | mixed (includes real material): screen recording | — | static | Real photo, B&W or colour, caption + lab… | code render · Part 1 |
| 6 | 00:09.067 | 9.73s | code / template render 82% | rendered by the creator | — | static | Full apology memo as a readable document… | code render · Part 1 |
| 7 | 00:18.800 | 2.67s | still image + pan/zoom 83% | to confirm; real or not, to confirm: photo / image | subtitle, text | whole-frame zoom / pan | Still photo with slow pan/zoom. | local ffmpeg move |
| 8 | 00:21.467 | 2.20s | AI-generated video 50% | AI-generated | subtitle, title, styled text | static | Real photo, B&W or colour, caption + lab… | AI generation (first / last frame) · G2 |
| 9 | 00:23.667 | 4.87s | code / template render 93% | rendered by the creator | — | smooth move | Giant code-rendered text card on black. | code render · Part 2 |
| 10 | 00:28.533 | 3.13s | 3D render 49% | rendered by the creator | subtitle, text, title | smooth move | Real photo composited with flag/graphic … | AI generation / 3D render · G3 |
| 11 | 00:31.667 | 2.63s | live action 54% | the user's real material: live footage | subtitle | smooth move | Real photo, B&W or colour, caption + lab… | reshoot · S1 |
| 12 | 00:34.300 | 2.83s | 3D render 51% | rendered by the creator | subtitle, text, title | static | Real photo, B&W or colour, caption + lab… | AI generation / 3D render · G4 |
| 13 | 00:37.133 | 2.07s | live action 60% | the user's real material: live footage | subtitle, title | smooth move | Real photo, B&W or colour, caption + lab… | reshoot · S3 |
| 14 | 00:39.200 | 1.20s | code / template render 92% | rendered by the creator | — | static | Giant code-rendered text card on black. | code render · Part 3 |
| 15 | 00:40.400 | 0.87s | code / template render 92% | rendered by the creator | — | static | Giant code-rendered text card on black. | code render · Part 3 |
| 16 | 00:41.267 | 5.47s | code / template render 94% | rendered by the creator | — | static | Giant code-rendered text card on black. | code render · Part 3 |
| 17 | 00:46.733 | 1.77s | AI-generated video 55% | AI-generated | subtitle, title | static | Real photo, B&W or colour, caption + lab… | AI generation (first / last frame) · G5 |
| 18 | 00:48.500 | 1.80s | 3D render 59% | rendered by the creator | subtitle, title | smooth move | Real photo composited with flag/graphic … | AI generation / 3D render · G6 |
| 19 | 00:50.300 | 2.33s | live action 57% | the user's real material: live footage | subtitle, title, static sticker | smooth move | Real photo, B&W or colour, caption + lab… | reshoot · S4 |
| 20 | 00:52.633 | 1.13s | 3D render 62% | rendered by the creator | subtitle | smooth move | Real photo, B&W or colour, caption + lab… | AI generation / 3D render · G7 |
| 21 | 00:53.767 | 1.37s | AI-generated video 70% | AI-generated | subtitle, text | smooth move | Real photo, B&W or colour, caption + lab… | AI generation (first / last frame) · G8 |
| 22 | 00:55.133 | 1.40s | live action 59% | the user's real material: live footage | subtitle, text | smooth move | Real photo, B&W or colour, caption + lab… | reshoot · S5 |
| 23 | 00:56.533 | 1.83s | live action 58% | the user's real material: live footage | subtitle, text, styled text | static | Real photo, B&W or colour, caption + lab… | reshoot · S5 |
| 24 | 00:58.367 | 2.10s | code / template render 89% | rendered by the creator | — | smooth move | Giant code-rendered text card on black. | code render · Part 4 |
| 25 | 01:00.467 | 0.83s | AI-generated video 53% | AI-generated | subtitle, title | static | Real photo, B&W or colour, caption + lab… | AI generation (first / last frame) · G9 |

## Open questions

- Shot #1 (0.0–3.2s): live action at only 58% confidence, runner-up ai_video
- Shot #3 (4.1–5.7s): Tools say AI-generated video, the image review says live action; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- Shot #5 (8.6–9.1s): Tools say code / template render, the image review says live action; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- Shot #7 (18.8–21.5s): photo / image: real material or generated, to confirm
- Shot #8 (21.5–23.7s): Tools say AI-generated video, the image review says live action; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- Shot #10 (28.5–31.7s): Tools say 3D render, the image review says live action; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- Shot #11 (31.7–34.3s): live action at only 54% confidence, runner-up ai_video
- Shot #12 (34.3–37.1s): Tools say 3D render, the image review says live action; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- Shot #17 (46.7–48.5s): Tools say AI-generated video, the image review says live action; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- Shot #18 (48.5–50.3s): Tools say 3D render, the image review says live action; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- Shot #19 (50.3–52.6s): live action at only 57% confidence, runner-up ai_video
- Shot #20 (52.6–53.8s): Tools say 3D render, the image review says live action; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- Shot #21 (53.8–55.1s): Tools say AI-generated video, the image review says live action; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- Shot #22 (55.1–56.5s): live action at only 59% confidence, runner-up ai_video
- Shot #23 (56.5–58.4s): live action at only 58% confidence, runner-up ai_video
- Shot #25 (60.5–61.3s): Tools say AI-generated video, the image review says live action; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible

## Appendix

### Shot by shot

Evidence, probabilities, text tracks and prompts per shot. Folded by default.

<details><summary>#1 00:00.000–00:03.233 · live action + code / editor overlays (subtitles, text labels, title); brings in real material (live footage)</summary>

![shot_001](shots/shot_001.jpg)

- Probabilities: live action 51%, AI-generated video 30%, film / TV footage 4%（fused_agent）
- Material: the user's real material: live footage
- Low-light shot: 48% of the frame is near-black but grainy (not a solid fill), flat blocks cover only 11% of the lit part, and there is a face: the flat blocks / small palette come from crushed shadows, not counted as rendered texture
- Photographic texture: noise σ=0.13, 164 colours, 24% flat blocks
- The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (79% of the duration): typical of straight-from-phone footage, generators mostly output 24fps
- [spideyyy-agent review] Real photo (Huang / Alice / Trump / Xi / Capitol / dinner photo). Recognisable public images; the tool's ai_video call is recompression noise, not deformation. My judgement, tool said ai_video.
- Picture: Real photo, B&W or colour, caption + label overlays.
- Camera / lighting: medium shot; moving camera (gimbal / handheld pan); night / low-light ambient, no dedicated fill; key light frame left, three-quarter front; lighting ratio about 1.4:1 (0.5 stops); soft light (wide lit-to-shadow ramp)
- Text track (subtitle/bottom): A womanUS / intelligence / thinks is a / Chithinks is a
- Text track (text/middle): u.s. intelligence memo
- Text track (subtitle/middle): SUSPECTED CHINESE SPY? / SUSPECTEDCHINESE SPY?
- Text track (text/middle): JENSEN HUANG· CEO
- Remake: Source is live action: reshoot per the shooting plan (shot size / camera setup / lighting); only fall back to AI image-to-video (first frame as reference) when a shoot is not possible; real material the user must supply: live footage (whole frame)
  - Video prompt: Real photo, B&W or colour, caption + label overlays.

</details>

<details><summary>#2 00:03.233–00:04.133 · live action + code / editor overlays (subtitles); brings in real material (live footage)</summary>

![shot_002](shots/shot_002.jpg)

- Probabilities: live action 59%, AI-generated video 25%, film / TV footage 5%（fused_agent）
- Material: the user's real material: live footage
- Low-light shot: 54% of the frame is near-black but grainy (not a solid fill), flat blocks cover only 1% of the lit part, and there is a face: the flat blocks / small palette come from crushed shadows, not counted as rendered texture
- Photographic texture: noise σ=0.09, 48 colours, 35% flat blocks
- The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (79% of the duration): typical of straight-from-phone footage, generators mostly output 24fps
- Temporal noise 1.03, 38% of pixels unchanged frame to frame: sensor noise is present, consistent with live action
- [spideyyy-agent review] Real photo (Huang / Alice / Trump / Xi / Capitol / dinner photo). Recognisable public images; the tool's ai_video call is recompression noise, not deformation. My judgement, tool said ai_video.
- Picture: Real photo, B&W or colour, caption + label overlays.
- Camera / lighting: medium close-up; moving camera (gimbal / handheld pan); night / low-light ambient, no dedicated fill; key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.1:1 (0.2 stops); soft light (almost no lit / shadow edge)
- Text track (subtitle/bottom): Huang / who has a
- Text track (subtitle/middle): Jensen Huang / FOUNDER & CEO· NVIDIA
- Remake: Source is live action: reshoot per the shooting plan (shot size / camera setup / lighting); only fall back to AI image-to-video (first frame as reference) when a shoot is not possible; real material the user must supply: live footage (whole frame)
  - Video prompt: Real photo, B&W or colour, caption + label overlays.

</details>

<details><summary>#3 00:04.133–00:05.700 · AI-generated video + code / editor overlays (subtitles, text labels)</summary>

![shot_003](shots/shot_003.jpg)

- Probabilities: AI-generated video 44%, 3D render 41%, code / template render 8%（fused_agent）
- ⚠️ To confirm: AI or live action, to confirm: only a sharpness rhythm and no duplicate frames (re-encodes leave it too), the image reader calls it live action, and there is no AIGC label
- ⚠️ Disputed: Tools say AI-generated video, the image review says live action; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- Material: AI-generated
- Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.06) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Real photo (Huang / Alice / Trump / Xi / Capitol / dinner photo). Recognisable public images; the tool's ai_video call is recompression noise, not deformation. My judgement, tool said ai_video.
- Picture: Real photo, B&W or colour, caption + label overlays.
- Camera / lighting: medium close-up; moving camera (gimbal / handheld pan); night / low-light ambient, no dedicated fill; key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.1:1 (0.2 stops); soft light (almost no lit / shadow edge)
- Text track (subtitle/bottom): wife and kids / by the / the cEO
- Text track (subtitle/middle): LORI HUANG ·HIS WIFE / LORI HUANG · HIS WIFE
- Text track (subtitle/middle): married since 1985 / +2kids
- Text track (text/middle): #1
- Remake: Source is AI-generated: use the shot's first and last frames for first/last-frame generation to closely match composition and motion; to change the subject, edit the first frame with an image model first
  - Video prompt: Real photo, B&W or colour, caption + label overlays.

</details>

<details><summary>#4 00:05.700–00:08.567 · code / template render</summary>

![shot_004](shots/shot_004.jpg)

- Probabilities: code / template render 50%, 3D render 40%, 2D animation 3%（fused_agent）
- Material: rendered by the creator
- Rendered texture: 52% flat colour blocks, 95% of pixels use only 6 colours, 43% axis-aligned edges
- [spideyyy-agent review] Code/template text card: giant type on black (billions in nvidia chips; NVDA -4.0% chart; memo document).
- Picture: Giant code-rendered text card on black.
- Text track (text in the picture/bottom): the CEo of / the second most / valuable company / in the world
- Text track (text in the picture/middle): #1 / $5.1T / S5
- Text track (text in the picture/middle): #2 / NVIDIA. / $4.81 / NVIDIA
- Text track (text in the picture/middle): market cap·close of4nov 2026 / marketcap·closeof4nov 2026 / marketcap·closeof4nov2026 / noV
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#5 00:08.567–00:09.067 · code / template render; brings in real material (screen recording)</summary>

![shot_005](shots/shot_005.jpg)

- Probabilities: code / template render 61%, screen recording / screenshot 32%, 3D render 4%（fused_agent）
- ⚠️ Disputed: Tools say code / template render, the image review says live action; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- Material: mixed (includes real material): screen recording
  - screen recording: a light UI panel holding 6 text items (6 of them small type)
- OCR reads 9 lines of small text: the frame holds a UI / document screenshot
- Rendered texture: 60% flat colour blocks, 95% of pixels use only 10 colours, 54% axis-aligned edges
- 97% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- Duplicate frames follow a 24→60 pattern (50%, period 1): a 24/25fps source transcoded up, typical of AI-generated video, 3D / animation renders or cinema footage
- [spideyyy-agent review] Real photo (Huang / Alice / Trump / Xi / Capitol / dinner photo). Recognisable public images; the tool's ai_video call is recompression noise, not deformation. My judgement, tool said ai_video.
- Picture: Real photo, B&W or colour, caption + label overlays.
- Text track (text in the picture/bottom): shareholdersaroundtheworld:youdeservebet / LeadingNVIL / And he has / esponsibility is to
- Text track (text in the picture/bottom): responsibility.IamfullycommittedtoNVIDIA / earnbackyourconfidence. / Regardingthenationalsecurityconcernsrais
- Text track (text in the picture/bottom): NVIDIA'sBoardofDirectorshasinitiatedanin / investigation.Isupporttheinvestigationan / fully.1loveourcountryandourcompany,andIa / toprotectingNvIDIAandsupportingAmerica's
- Text track (text in the picture/bottom): security.Iamproudandgrateful tobeanAmeri / Myfamilybearsnoresponsibilityformychoice
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed; real material the user must supply: screen recording (part of the frame x8% y44% w84% h13%)

</details>

<details><summary>#6 00:09.067–00:18.800 · code / template render</summary>

![shot_006](shots/shot_006.jpg)

- Probabilities: code / template render 76%, screen recording / screenshot 12%, 3D render 3%（fused_agent）
- Material: rendered by the creator
- Motion beats within the shot: 11.90s, 14.70s
- On a dark ground the lit part is almost all fine dots / thin lines (only 9% of lit pixels shade gently, 9 bright peaks per 100 lit pixels): particle / point-cloud / wireframe graphics, not a shaded photo, 3D surface or AI picture
- Rendered texture: 53% flat colour blocks, 95% of pixels use only 20 colours, 27% axis-aligned edges
- [spideyyy-agent review] The apology memo shown as a readable full-screen document, held ~10s. Real memo text, presented as a screen/document card.
- Picture: Full apology memo as a readable document, long hold.
- Text track (text in the picture/bottom): serveyouandbeworthyofyourtrust.I havefal / responsibility.Iam fu / VIDIAandwillworkto / admitted it in
- Text track (text in the picture/bottom): Regarding thenational security concerns  / NVIDIA'sBoardof Directorshasinitiated an / investigation.Isupporttheinvestigationan / NVIDIA'sBoardofDirectorshasinitiatedanin
- Text track (text in the picture/bottom): fully.Ilove ourcountry and our company,a / toprotectingNVIDIA andsupportingAmerica' / security.Iamproud andgratefultobeanAmeri / fully.I love our country and our company
- Text track (text in the picture/bottom): Myfamilybearsnoresponsibilityformychoice / givethemprivacy. / My familybears noresponsibilityformychoi / givethem privacy.
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#7 00:18.800–00:21.467 · still image + pan/zoom + code / editor overlays (subtitles, text labels)</summary>

![shot_007](shots/shot_007.jpg)

- Probabilities: still image + pan/zoom 83%, AI-generated video 4%, 2D animation 3%（fused_agent）
- Still source: unknown
- Material: to confirm; real or not, to confirm: photo / image
- Whole frame moves as one rigid transform (99% inliers, 0.07px residual, no local motion) → pan/zoom on a still image: zoom -1.6%/s, pan 12px/s
- Low-light shot: 54% of the frame is near-black but grainy (not a solid fill), flat blocks cover only 16% of the lit part, and there is a face: the flat blocks / small palette come from crushed shadows, not counted as rendered texture
- Photographic texture: noise σ=0.08, 87 colours, 34% flat blocks
- [spideyyy-agent review] Still photo with slow pan/zoom (Alice close-up).
- Picture: Still photo with slow pan/zoom.
- Text track (subtitle/bottom): The woman is / Alice Huang / who isn't related / to him
- Text track (subtitle/middle): ALICE HUANG / AKA HUANG LE
- Text track (text/middle): NO RELATION TO JENSEN
- Remake: Still-image move: one image + the measured zoom / pan parameters, reproduced exactly with local ffmpeg

</details>

<details><summary>#8 00:21.467–00:23.667 · AI-generated video + code / editor overlays (subtitles, title, styled text)</summary>

![shot_008](shots/shot_008.jpg)

- Probabilities: AI-generated video 50%, 3D render 34%, code / template render 7%（fused_agent）
- ⚠️ To confirm: AI or live action, to confirm: only a sharpness rhythm and no duplicate frames (re-encodes leave it too), the image reader calls it live action, and there is no AIGC label
- ⚠️ Disputed: Tools say AI-generated video, the image review says live action; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- Material: AI-generated
- Photographic texture: noise σ=0.11, 147 colours, 22% flat blocks
- Per-frame sharpness oscillates periodically (period None frames, correlation 0.00) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Real photo (Huang / Alice / Trump / Xi / Capitol / dinner photo). Recognisable public images; the tool's ai_video call is recompression noise, not deformation. My judgement, tool said ai_video.
- Picture: Real photo, B&W or colour, caption + label overlays.
- Camera / lighting: medium shot; fixed camera (tripod / mount / on the desk); night / low-light ambient, no dedicated fill; key light frame right, three-quarter front; lighting ratio about 2.1:1 (1.1 stops); medium-soft
- Text track (subtitle/bottom): an executive at / Megaspeed / a Singapore / company that buys
- Text track (text/middle): MEGASPEED
- Text track (subtitle/middle): MEGASPEED / MEGASPEEO / HATIONAL FYE LTO
- Text track (subtitle/middle): SHEWASANE / EXECUTIVE / HERE / SHE WAS AN
- Remake: Source is AI-generated: use the shot's first and last frames for first/last-frame generation to closely match composition and motion; to change the subject, edit the first frame with an image model first
  - Video prompt: Real photo, B&W or colour, caption + label overlays.

</details>

<details><summary>#9 00:23.667–00:28.533 · code / template render</summary>

![shot_009](shots/shot_009.jpg)

- Probabilities: code / template render 72%, 3D render 19%, screen recording / screenshot 3%（fused_agent）
- Material: rendered by the creator
- The picture is smooth colour gradients with almost no material texture (3% fine-texture pixels; footage, AI and 3D renders keep fabric / skin / noise texture): vector / gradient graphics drawn by code
- Rendered texture: 75% flat colour blocks, 95% of pixels use only 8 colours, 49% axis-aligned edges
- Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.01) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Code/template text card: giant type on black (billions in nvidia chips; NVDA -4.0% chart; memo document).
- Picture: Giant code-rendered text card on black.
- Text track (text in the picture/bottom): billions / 01 / dollars in NVIDIA / chips and is
- Text track (text in the picture/middle): nvidia chips / CHINA
- Text track (text in the picture/middle): 300,000元 / 300,000x / %300,000x / 300,000
- Text track (text in the picture/middle): 300,000 / %300,000x / %300,000元 / 300,000元
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#10 00:28.533–00:31.667 · 3D render + code / editor overlays (subtitles, text labels, title)</summary>

![shot_010](shots/shot_010.jpg)

- Probabilities: 3D render 49%, code / template render 18%, AI-generated video 17%（fused_agent）
- ⚠️ Disputed: Tools say 3D render, the image review says live action; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- Material: rendered by the creator
- Rendered texture: 44% flat colour blocks, 95% of pixels use only 199 colours, 40% axis-aligned edges
- The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (79% of the duration): typical of straight-from-phone footage, generators mostly output 24fps
- [spideyyy-agent review] Real photo composited with graphics (Capitol + flag overlay; Huang on stage). Photo base, code/3D treatment on top.
- Picture: Real photo composited with flag/graphic overlays.
- Camera / lighting: medium close-up; moving camera (gimbal / handheld pan); soft frontal light (flat light); key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.0:1 (0.0 stops); soft light (almost no lit / shadow edge)
- Text track (subtitle/bottom): So America spent / billions trying to / keep / NVIDIA'S
- Text track (text/middle): EXPORTBAN
- Text track (title/top): america spent billions / on chip bans
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender
  - Video prompt: Real photo composited with flag/graphic overlays.

</details>

<details><summary>#11 00:31.667–00:34.300 · live action + code / editor overlays (subtitles); brings in real material (live footage)</summary>

![shot_011](shots/shot_011.jpg)

- Probabilities: live action 47%, AI-generated video 36%, film / TV footage 4%（fused_agent）
- Material: the user's real material: live footage
- Low-light shot: 29% of the frame is near-black but grainy (not a solid fill), flat blocks cover only 2% of the lit part, and there is a face: the flat blocks / small palette come from crushed shadows, not counted as rendered texture
- Photographic texture: noise σ=0.25, 244 colours, 16% flat blocks
- Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.02) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Real photo (Huang / Alice / Trump / Xi / Capitol / dinner photo). Recognisable public images; the tool's ai_video call is recompression noise, not deformation. My judgement, tool said ai_video.
- Picture: Real photo, B&W or colour, caption + label overlays.
- Camera / lighting: medium shot; moving camera (gimbal / handheld pan); night / low-light ambient, no dedicated fill; key light frame right, three-quarter front; lighting ratio about 1.4:1 (0.4 stops); medium-soft
- Text track (subtitle/bottom): and it might / have lost to / the oldest trick / in the book
- Text track (subtitle/middle): the oldest trick / in the / in the book
- Remake: Source is live action: reshoot per the shooting plan (shot size / camera setup / lighting); only fall back to AI image-to-video (first frame as reference) when a shoot is not possible; real material the user must supply: live footage (whole frame)
  - Video prompt: Real photo, B&W or colour, caption + label overlays.

</details>

<details><summary>#12 00:34.300–00:37.133 · 3D render + code / editor overlays (subtitles, text labels, title)</summary>

![shot_012](shots/shot_012.jpg)

- Probabilities: 3D render 51%, code / template render 30%, AI-generated video 12%（fused_agent）
- ⚠️ Disputed: Tools say 3D render, the image review says live action; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- Material: rendered by the creator
- Rendered texture: 71% flat colour blocks, 95% of pixels use only 27 colours, 30% axis-aligned edges
- [spideyyy-agent review] Real photo (Huang / Alice / Trump / Xi / Capitol / dinner photo). Recognisable public images; the tool's ai_video call is recompression noise, not deformation. My judgement, tool said ai_video.
- Picture: Real photo, B&W or colour, caption + label overlays.
- Camera / lighting: medium shot; fixed camera (tripod / mount / on the desk); night / low-light ambient, no dedicated fill; key light frame left, three-quarter front; lighting ratio about 1.8:1 (0.8 stops); soft light (wide lit-to-shadow ramp)
- Text track (subtitle/bottom): Now NVIDIA's board / CheNaudlorkC / is / investigating
- Text track (text/bottom): Who Targeted Jensen Huang
- Text track (text/middle): Che New llork Cimes
- Text track (subtitle/middle): China's Top Spy Agency Recruited Woman / WhoTargeted Jensen Huang
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender
  - Video prompt: Real photo, B&W or colour, caption + label overlays.

</details>

<details><summary>#13 00:37.133–00:39.200 · live action + code / editor overlays (subtitles, title); brings in real material (live footage)</summary>

![shot_013](shots/shot_013.jpg)

- Probabilities: live action 53%, AI-generated video 27%, film / TV footage 5%（fused_agent）
- Material: the user's real material: live footage
- Photographic texture: noise σ=0.18, 185 colours, 17% flat blocks
- The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (79% of the duration): typical of straight-from-phone footage, generators mostly output 24fps
- [spideyyy-agent review] Real photo (Huang / Alice / Trump / Xi / Capitol / dinner photo). Recognisable public images; the tool's ai_video call is recompression noise, not deformation. My judgement, tool said ai_video.
- Picture: Real photo, B&W or colour, caption + label overlays.
- Camera / lighting: medium close-up; moving camera (gimbal / handheld pan); night / low-light ambient, no dedicated fill; key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.0:1 (0.1 stops); soft light (almost no lit / shadow edge)
- Text track (subtitle/bottom): Congress wants him / in a closed-door / briefing / and the stock
- Text track (subtitle/middle): wantsahswers / wantsanswers / NVDA / -0.0%
- Text track (subtitle/middle): CLOSED-DOOR / CLOSED-DOOR BRIEFING
- Text track (title/top): congress
- Remake: Source is live action: reshoot per the shooting plan (shot size / camera setup / lighting); only fall back to AI image-to-video (first frame as reference) when a shoot is not possible; real material the user must supply: live footage (whole frame)
  - Video prompt: Real photo, B&W or colour, caption + label overlays.

</details>

<details><summary>#14 00:39.200–00:40.400 · code / template render</summary>

![shot_014](shots/shot_014.jpg)

- Probabilities: code / template render 72%, 3D render 17%, 2D animation 2%（fused_agent）
- Material: rendered by the creator
- Rendered texture: 92% flat colour blocks, 95% of pixels use only 2 colours, 31% axis-aligned edges
- 99% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- Per-frame sharpness oscillates periodically (period 6 frames, correlation 0.15) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Code/template text card: giant type on black (billions in nvidia chips; NVDA -4.0% chart; memo document).
- Picture: Giant code-rendered text card on black.
- Text track (text in the picture/bottom): slid around 4%
- Text track (text in the picture/middle): NVDA / -0.1% / OVERNIGHT TRADING / 2.2%
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#15 00:40.400–00:41.267 · code / template render</summary>

![shot_015](shots/shot_015.jpg)

- Probabilities: code / template render 73%, 3D render 17%, 2D animation 2%（fused_agent）
- Material: rendered by the creator
- 57% of adjacent frames are exact duplicates, only local elements move (typical of template / motion-graphics animation, or a hold with local motion)
- Rendered texture: 84% flat colour blocks, 95% of pixels use only 8 colours, 25% axis-aligned edges
- 98% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- Duplicate frames follow a 24→60 pattern (57%, period 1): a 24/25fps source transcoded up, typical of AI-generated video, 3D / animation renders or cinema footage
- [spideyyy-agent review] Code/template text card: giant type on black (billions in nvidia chips; NVDA -4.0% chart; memo document).
- Picture: Giant code-rendered text card on black.
- Text track (text in the picture/bottom): overnight / Andovernight
- Text track (text in the picture/middle): NVDA / -4.0% / OVERNIGHT TRADING
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#16 00:41.267–00:46.733 · code / template render</summary>

![shot_016](shots/shot_016.jpg)

- Probabilities: code / template render 65%, 3D render 27%, 2D animation 2%（fused_agent）
- Material: rendered by the creator
- Rendered texture: 69% flat colour blocks, 95% of pixels use only 13 colours, 55% axis-aligned edges
- Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.43) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Code/template text card: giant type on black (billions in nvidia chips; NVDA -4.0% chart; memo document).
- Picture: Giant code-rendered text card on black.
- Text track (text in the picture/bottom): And since NVIDIA / is holding up / the entire Al / trade
- Text track (text in the picture/middle): NVIDIA
- Text track (text in the picture/middle): OpenAl / amazon / XMeta / MMeta
- Text track (text in the picture/middle): Googl / OpenAl / Microsoft / OpenAI
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#17 00:46.733–00:48.500 · AI-generated video + code / editor overlays (subtitles, title)</summary>

![shot_017](shots/shot_017.jpg)

- Probabilities: AI-generated video 48%, live action 23%, 3D render 7%（fused_agent）
- ⚠️ To confirm: AI or live action, to confirm: only a sharpness rhythm and no duplicate frames (re-encodes leave it too), the image reader calls it live action, and there is no AIGC label
- ⚠️ Disputed: Tools say AI-generated video, the image review says live action; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- Material: AI-generated
- A face covers 15% of the frame and appears in 100% of sampled frames: a close-up of a person, flat colour blocks mostly come from walls / clothing, rendered-texture cues down-weighted
- Photographic texture: noise σ=0.08, 95 colours, 36% flat blocks
- Per-frame sharpness oscillates periodically (period 6 frames, correlation 0.06) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- 100% of sampled frames show a frontal face on a fixed camera, voice on the audio track
- [spideyyy-agent review] Real photo (Huang / Alice / Trump / Xi / Capitol / dinner photo). Recognisable public images; the tool's ai_video call is recompression noise, not deformation. My judgement, tool said ai_video.
- Picture: Real photo, B&W or colour, caption + label overlays.
- Camera / lighting: close-up; fixed camera (tripod / mount / on the desk); soft frontal light (flat light); key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.3:1 (0.4 stops); soft light (wide lit-to-shadow ramp)
- Text track (subtitle/bottom): Trump still calls / him an honorable / guy
- Text track (subtitle/middle): "I thi / guy. / "I think he's an honorable / guy."
- Text track (title/top): PRESIDENT TRUMP / PRESIDENTTRUMP
- Remake: Source is AI-generated: use the shot's first and last frames for first/last-frame generation to closely match composition and motion; to change the subject, edit the first frame with an image model first
  - Video prompt: Real photo, B&W or colour, caption + label overlays.

</details>

<details><summary>#18 00:48.500–00:50.300 · 3D render + code / editor overlays (subtitles, title)</summary>

![shot_018](shots/shot_018.jpg)

- Probabilities: 3D render 59%, code / template render 21%, AI-generated video 13%（fused_agent）
- ⚠️ Disputed: Tools say 3D render, the image review says live action; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- Material: rendered by the creator
- Rendered texture: 72% flat colour blocks, 95% of pixels use only 27 colours, 27% axis-aligned edges
- Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.00) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Real photo composited with graphics (Capitol + flag overlay; Huang on stage). Photo base, code/3D treatment on top.
- Picture: Real photo composited with flag/graphic overlays.
- Camera / lighting: medium shot; moving camera (gimbal / handheld pan); night / low-light ambient, no dedicated fill; key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.1:1 (0.2 stops); soft light (almost no lit / shadow edge)
- Text track (subtitle/bottom): the board says / no secrets were / leaked
- Text track (subtitle/middle):  no secrets leaked / no secrets leaked
- Text track (title/top): NVIDIA'S BOARD / NVIDIA'SBOARD
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender
  - Video prompt: Real photo composited with flag/graphic overlays.

</details>

<details><summary>#19 00:50.300–00:52.633 · live action + code / editor overlays (subtitles, title, static sticker); brings in real material (live footage)</summary>

![shot_019](shots/shot_019.jpg)

- Probabilities: live action 50%, AI-generated video 28%, 3D render 6%（fused_agent）
- Material: the user's real material: live footage
- Motion beats within the shot: 51.53s
- The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (79% of the duration): typical of straight-from-phone footage, generators mostly output 24fps
- [spideyyy-agent review] Real photo (Huang / Alice / Trump / Xi / Capitol / dinner photo). Recognisable public images; the tool's ai_video call is recompression noise, not deformation. My judgement, tool said ai_video.
- Picture statistics measured only outside the sticker / GIF region (x20% y0% w80% h100%)
- Picture: Real photo, B&W or colour, caption + label overlays.
- Camera / lighting: medium shot; moving camera (gimbal / handheld pan); single side key, very little fill (high contrast); key light frame right (side light); lighting ratio about 2.9:1 (1.6 stops); medium-soft
- Text track (subtitle/bottom): China is calling / the whole story / groundless / and so
- Text track (subtitle/middle): groundless' / CASE STATUS / CHARGES:
- Text track (title/top): CHINA'SGOVERNMENT
- Remake: Source is live action: reshoot per the shooting plan (shot size / camera setup / lighting); only fall back to AI image-to-video (first frame as reference) when a shoot is not possible; real material the user must supply: live footage (whole frame)
  - Video prompt: Real photo, B&W or colour, caption + label overlays.

</details>

<details><summary>#20 00:52.633–00:53.767 · 3D render + code / editor overlays (subtitles)</summary>

![shot_020](shots/shot_020.jpg)

- Probabilities: 3D render 62%, code / template render 18%, AI-generated video 13%（fused_agent）
- ⚠️ Disputed: Tools say 3D render, the image review says live action; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- Material: rendered by the creator
- Rendered texture: 70% flat colour blocks, 95% of pixels use only 45 colours, 31% axis-aligned edges
- Per-frame sharpness oscillates periodically (period 6 frames, correlation 0.10) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Real photo (Huang / Alice / Trump / Xi / Capitol / dinner photo). Recognisable public images; the tool's ai_video call is recompression noise, not deformation. My judgement, tool said ai_video.
- Picture: Real photo, B&W or colour, caption + label overlays.
- Camera / lighting: medium close-up; moving camera (gimbal / handheld pan); night / low-light ambient, no dedicated fill; key light frame right, three-quarter front; lighting ratio about 2.4:1 (1.3 stops); hard light (sharp shadow edge)
- Text track (subtitle/bottom): nobody has been / So
- Text track (subtitle/middle): CASE STATUS / CHARGES:
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender
  - Video prompt: Real photo, B&W or colour, caption + label overlays.

</details>

<details><summary>#21 00:53.767–00:55.133 · AI-generated video + code / editor overlays (subtitles, text labels)</summary>

![shot_021](shots/shot_021.jpg)

- Probabilities: AI-generated video 75%, AI avatar (talking head) 10%, 3D render 5%（fused_agent）
- ⚠️ To confirm: AI or live action, to confirm: only a sharpness rhythm and no duplicate frames (re-encodes leave it too), the image reader calls it live action, and there is no AIGC label
- ⚠️ Disputed: Tools say AI-generated video, the image review says live action; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- Material: AI-generated
- Low-light shot: 26% of the frame is near-black but grainy (not a solid fill), flat blocks cover only 4% of the lit part, and there is a face: the flat blocks / small palette come from crushed shadows, not counted as rendered texture
- Photographic texture: noise σ=0.30, 262 colours, 7% flat blocks
- Per-frame sharpness oscillates periodically (period 6 frames, correlation 0.03) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Real photo (Huang / Alice / Trump / Xi / Capitol / dinner photo). Recognisable public images; the tool's ai_video call is recompression noise, not deformation. My judgement, tool said ai_video.
- Picture: Real photo, B&W or colour, caption + label overlays.
- Camera / lighting: close-up; moving camera (gimbal / handheld pan); coloured ambient light (RGB lights / neon); key light frame left, three-quarter front; lighting ratio about 1.6:1 (0.7 stops); soft light (wide lit-to-shadow ramp)
- Text track (subtitle/bottom): So whether this / ends up being / a real national
- Text track (text/middle): national security problem?
- Remake: Source is AI-generated: use the shot's first and last frames for first/last-frame generation to closely match composition and motion; to change the subject, edit the first frame with an image model first
  - Video prompt: Real photo, B&W or colour, caption + label overlays.

</details>

<details><summary>#22 00:55.133–00:56.533 · live action + code / editor overlays (subtitles, text labels); brings in real material (live footage)</summary>

![shot_022](shots/shot_022.jpg)

- Probabilities: live action 52%, AI-generated video 30%, film / TV footage 4%（fused_agent）
- Material: the user's real material: live footage
- Low-light shot: 37% of the frame is near-black but grainy (not a solid fill), flat blocks cover only 5% of the lit part, and there is a face: the flat blocks / small palette come from crushed shadows, not counted as rendered texture
- Photographic texture: noise σ=0.24, 115 colours, 10% flat blocks
- The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (79% of the duration): typical of straight-from-phone footage, generators mostly output 24fps
- [spideyyy-agent review] Real photo (Huang / Alice / Trump / Xi / Capitol / dinner photo). Recognisable public images; the tool's ai_video call is recompression noise, not deformation. My judgement, tool said ai_video.
- Picture: Real photo, B&W or colour, caption + label overlays.
- Camera / lighting: close-up; moving camera (gimbal / handheld pan); night / low-light ambient, no dedicated fill; key light frame left, three-quarter front; lighting ratio about 1.9:1 (0.9 stops); soft light (wide lit-to-shadow ramp)
- Text track (subtitle/bottom): security problem / or just a
- Text track (text/middle): national security problem?
- Text track (text/middle): or a very expensive affair?
- Remake: Source is live action: reshoot per the shooting plan (shot size / camera setup / lighting); only fall back to AI image-to-video (first frame as reference) when a shoot is not possible; real material the user must supply: live footage (whole frame)
  - Video prompt: Real photo, B&W or colour, caption + label overlays.

</details>

<details><summary>#23 00:56.533–00:58.367 · live action + code / editor overlays (subtitles, text labels, styled text); brings in real material (live footage)</summary>

![shot_023](shots/shot_023.jpg)

- Probabilities: live action 51%, AI-generated video 31%, film / TV footage 4%（fused_agent）
- Material: the user's real material: live footage
- Low-light shot: 45% of the frame is near-black but grainy (not a solid fill), flat blocks cover only 3% of the lit part, and there is a face: the flat blocks / small palette come from crushed shadows, not counted as rendered texture
- Photographic texture: noise σ=0.23, 175 colours, 17% flat blocks
- The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (79% of the duration): typical of straight-from-phone footage, generators mostly output 24fps
- 100% of sampled frames show a frontal face on a fixed camera, voice on the audio track
- [spideyyy-agent review] Real photo (Huang / Alice / Trump / Xi / Capitol / dinner photo). Recognisable public images; the tool's ai_video call is recompression noise, not deformation. My judgement, tool said ai_video.
- Picture: Real photo, B&W or colour, caption + label overlays.
- Camera / lighting: medium close-up; fixed camera (tripod / mount / on the desk); night / low-light ambient, no dedicated fill; key light frame left, three-quarter front; lighting ratio about 1.4:1 (0.5 stops); soft light (wide lit-to-shadow ramp)
- Text track (subtitle/bottom): very expensive / affair
- Text track (text/middle): national security problem?
- Text track (text/middle): or a very expensive affair?
- Remake: Source is live action: reshoot per the shooting plan (shot size / camera setup / lighting); only fall back to AI image-to-video (first frame as reference) when a shoot is not possible; real material the user must supply: live footage (whole frame)
  - Video prompt: Real photo, B&W or colour, caption + label overlays.

</details>

<details><summary>#24 00:58.367–01:00.467 · code / template render</summary>

![shot_024](shots/shot_024.jpg)

- Probabilities: code / template render 61%, 3D render 25%, 2D animation 3%（fused_agent）
- Material: rendered by the creator
- On a dark ground the lit part is almost all fine dots / thin lines (only 26% of lit pixels shade gently, 13 bright peaks per 100 lit pixels): particle / point-cloud / wireframe graphics, not a shaded photo, 3D surface or AI picture
- Rendered texture: 54% flat colour blocks, 95% of pixels use only 41 colours, 14% axis-aligned edges
- The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (79% of the duration): typical of straight-from-phone footage, generators mostly output 24fps
- [spideyyy-agent review] Code/template text card: giant type on black (billions in nvidia chips; NVDA -4.0% chart; memo document).
- Picture: Giant code-rendered text card on black.
- Text track (text in the picture/bottom): the whole Al / world is shaking / right now
- Text track (text in the picture/middle): is shaking
- Text track (text in the picture/top): the whole ai world
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#25 01:00.467–01:01.300 · AI-generated video + code / editor overlays (subtitles, title)</summary>

![shot_025](shots/shot_025.jpg)

- Probabilities: AI-generated video 50%, live action 26%, stop motion 4%（fused_agent）
- ⚠️ To confirm: AI or 24p camera footage, to confirm: the frame-rate marks only say the source was 24fps, the image reader calls it live action, and there is no AIGC label
- ⚠️ Disputed: Tools say AI-generated video, the image review says live action; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- Material: AI-generated
- 60% of adjacent frames are exact duplicates, only local elements move (typical of template / motion-graphics animation, or a hold with local motion)
- Low-light shot: 49% of the frame is near-black but grainy (not a solid fill), flat blocks cover only 11% of the lit part, and there is a face: the flat blocks / small palette come from crushed shadows, not counted as rendered texture
- Photographic texture: noise σ=0.10, 136 colours, 26% flat blocks
- 96% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- Duplicate frames follow a 24→60 pattern (60%, period 1): a 24/25fps source transcoded up, typical of AI-generated video, 3D / animation renders or cinema footage
- 100% of sampled frames show a frontal face on a fixed camera, voice on the audio track
- [spideyyy-agent review] Real photo (Huang / Alice / Trump / Xi / Capitol / dinner photo). Recognisable public images; the tool's ai_video call is recompression noise, not deformation. My judgement, tool said ai_video.
- Picture: Real photo, B&W or colour, caption + label overlays.
- Camera / lighting: medium shot; fixed camera (tripod / mount / on the desk); night / low-light ambient, no dedicated fill; key light frame left, three-quarter front; lighting ratio about 1.5:1 (0.6 stops); soft light (wide lit-to-shadow ramp)
- Text track (subtitle/bottom): Allbecause / All because
- Text track (title/top): NVIDIA.
- Remake: Source is AI-generated: use the shot's first and last frames for first/last-frame generation to closely match composition and motion; to change the subject, edit the first frame with an image model first
  - Video prompt: Real photo, B&W or colour, caption + label overlays.

</details>

### Metadata clues

- Encoder: `Lavf62.12.102`

### Notes

- Deterministic forensics is reliable on motion, whole-frame pan/zoom, rendered texture and 24→30 fps conversion; telling live action from AI from 3D relies on the VLM and human review.
- Platform transcoding usually strips metadata; missing metadata proves nothing.
- The full data is in `breakdown.json`; agents read the compact view with `rea-video summary`.
