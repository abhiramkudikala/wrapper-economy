# Video breakdown: d7d532523ee813017b575c02bb921afe2e9140331302b709beef7450577a72e3.mp4

**Verdict**: Mixed production: 2D animation 71% + AI-generated video 12% + code / template render 10% + screen recording / screenshot 6% (83% of the duration lacks evidence for live action vs AI, to confirm); overlays: styled text, subtitles, title (composited in code / an editor); real material used: UI screenshot (12.5s), screen recording (10.1s); audio: voice + 75 sound effects; packaging: 255 subtitle lines, styled text ×2, text labels ×121, 65 sound effects land on text / sticker pops

- 61.7s · 720×1280 · 30.0fps · 9:16; 13 shots, 4.75s average; transitions: cut×12
- Confidence (duration-weighted) 65%; decided by: deterministic forensics + agent image review; spideyyy-agent reviewed 13/13 shots by eye; merged into the verdict
- Remake: 9 2D animation shots + 1 AI video shot → 7 generation units, 7 Seedance 2.5 calls; code render / screen capture 3 shots → 1 code project (2 parts) (see “Remake plan”)
- ⚠️ 11 open questions, see “Open questions” first: Shot #1 (0.0–2.8s): 2D animation rests on a single image reader (the tools canno…

<!--mix-->

| Base picture | Duration | Share |
|---|---|---|
| 2D animation | 44.03s | 71% |
| AI-generated video | 7.4s | 12% |
| code / template render | 6.37s | 10% |
| screen recording / screenshot | 3.9s | 6% |

![storyboard](storyboard.jpg)

## Content and structure

- No whole-video summary (needs the VLM or an agent watching the full video); subtitle text is under “Packaging layer”

## Cast, scenes and props

For the remake, give every character one reference image (`@image`) used across all generation units and copy the look below into the first-frame prompts, so the character stays the same from shot to shot.

| Id | Name | Kind | Look | Role | Voice | Shots |
|---|---|---|---|---|---|---|
| A | Dan (avatar host) | cartoon character | Flat vector cartoon man: curly black hair, full black beard and moustache, thick black outline, grey-brown hooded sweatshirt; identical line art in every shot, poses swap discretely (pointing, hands on cheeks, thumbs up, arms raised). | Host / narrator stand-in for the faceless creator; present bottom-centre in ever | Male voice, Indian English with Telugu code-mix, f0 median ~163 Hz; the video it | #1, #2, #3, #4, #5, #6, #7, #8, #9, #11, #12, #13 |

**Scenes**

| Scene | Where | When | Set / light | Shots |
|---|---|---|---|---|
| S1 | Cream vector stage (no real location) | whole video | Flat warm-cream background, faint radial rays, no perspective, no shadows except a soft drop shadow under the avatar; top caption line + giant keyword + graphic card + avatar + checklist card layout r | #1, #2, #3, #4, #5, #6, #7, #8, #9, #10, #11, #12 |
| S2 | Purple CTA stage | 55.5-61.7s | Solid flat purple background, S-K-I-L-L letter tiles, comments mock, white follow card. | #13 |

**Props / products / logos**

- THE SYSTEM - CARD No. 0002 checklist (shots #2, #3, #4, #5, #6, #7, #8, #9, #11, #12, #13): Persistent small card bottom-right listing hook patterns / zoom-whip-bounce / word captions / voice+sfx / safe zone / self check; present in shots 2-13.
- Instagram insights/reel screenshots (@dan.ai.telugu) (shots #1, #12): Real screenshots: reel insights 145K-193K views, reel cards. The only real material in the video.
- Claude Code terminal mock (shots #11): Drawn dark editor window, 'make a reel about my system' prompt, script/voice/animation/render checklist.
- dan.ai.telugu follow card (shots #13): Drawn profile card, 'Explore AI with rare skills', Follow -> Following toggle.

## Sound

![audio](audio.png)

- loudness -16.9 dBFS, peak 0.0 dBFS; sound runs across cuts, laid in post as one bed (background changes 14.6dB at cuts vs 9.5dB within shots)
- Sources: Video type: voice-over / talking head + music → voice: TTS voice-over; SFX: added in post from an SFX library / editor (leaning, to confirm)

**Voice**

- 60% of the duration; pitch about 162.7Hz (gender unclear)
- Source: TTS voice-over (tts 64%, human_recording 27%, ai_video_native 9%)
  - Voice and background sound run across cuts: the voice-over was laid on separately in post (TTS or a human voice-over)
- Remake: capsule-cinema DoubaoTTSTool / UniversalTTSTool (or a MiniMax cloned voice); use duration-controlled TTS when it must fit the original time window

**Music**

- No sustained music bed detected

**Sound effects** (75)

<details><summary>all 60 sound effects</summary>

| Time | Type | Description | On screen | Basis |
|---|---|---|---|---|
| 0.57s | ding | text label "114K" appears | text label "114K" appears | deterministic_anchored |
| 1.07s | ding | text label "Odan.al.telogu" appears | subtitle "Reels" appears | deterministic_anchored |
| 1.44s | whoosh | text label "Claude thoreels " appears | subtitle "almost 2 lakh vi" appears | deterministic_anchored |
| 2.68s | ding | — | subtitle "FOR YOU" appears | signal candidate (low confidence) |
| 3.53s | ding | — | subtitle "hookpatterns wor" appears | signal candidate (low confidence) |
| 3.94s | whoosh | text label "No.8002 hookpatt" appears | subtitle "voice+sfx" appears | deterministic_anchored |
| 5.06s | ding | text label "system" appears | subtitle "endukantemoodu n" appears | deterministic_anchored |
| 5.62s | ding | text label "NOV" appears | text label "NOV" appears | deterministic_anchored |
| 5.99s | whoosh | text label "youa" appears | subtitle "andaru idhe ches" appears | deterministic_anchored |
| 6.25s | whoosh | — | — | signal candidate (low confidence) |
| 7.38s | ding | text label "THE SYSTEH·CARD" appears | subtitle "  ai-animated re" appears | deterministic_anchored |
| 9.27s | ding | — | — | signal candidate (low confidence) |
| 9.44s | pop | — | subtitle "l ai-animated" appears | signal candidate (low confidence) |
| 10.46s | ding | text label "selfcheck" appears | — | deterministic_anchored |
| 10.97s | ding | text label "safezone" appears | subtitle "voiceover, capti" appears | deterministic_anchored |
| 12.06s | hit | text label "safezone" appears | — | deterministic_anchored |
| 13.02s | ding | text label "No.0002" appears | subtitle "口 口" appears | deterministic_anchored |
| 13.53s | pop | text label "NOMPT" appears | subtitle "  04-whoknows" appears | deterministic_anchored |
| 14.52s | whoosh | — | — | signal candidate (low confidence) |
| 15.91s | pop | text label "zoom·whip·bounce" appears | — | deterministic_anchored |
| 16.05s | ding | text label "THE SYSTEN·CARD " appears | — | deterministic_anchored |
| 16.49s | whoosh | — | subtitle "  05-firstcome" appears | signal candidate (low confidence) |
| 17.04s | whoosh | text label "001" appears | subtitle "NOW SERVING" appears | deterministic_anchored |
| 18.82s | pop | — | text label "FU" appears | signal candidate (low confidence) |
| 20.11s | pop | — | subtitle "zoom·whip·bounce" appears | signal candidate (low confidence) |
| 20.41s | ding | text label "FIRSTCOME,FIRSTS" appears | subtitle "First come, firs" appears | deterministic_anchored |
| 21.86s | pop | text label "ai_reel_2.mp4" appears | text label "ai_reel_2.mp4" appears | deterministic_anchored |
| 24.11s | pop | text label "AI SLO" appears | subtitle "ga" appears | deterministic_anchored |
| 24.29s | ding | text label "mp4" appears | text label "mp4" appears | deterministic_anchored |
| 27.52s | pop | — | subtitle "Reels" appears | signal candidate (low confidence) |
| 27.73s | pop | — | — | signal candidate (low confidence) |
| 27.79s | pop | — | cut | signal candidate (low confidence) |
| 28.05s | whoosh | text label "stop the scroll " appears | subtitle "I 09-inside·capt" appears | deterministic_anchored |
| 28.57s | whoosh | text label "  myreels," appears | subtitle "rules 1 3" appears | deterministic_anchored |
| 28.94s | ding | counter "193K" appears | subtitle "teesina hook pat" appears | deterministic_anchored |
| 29.87s | pop | counter "2,01" appears | counter "2,01" appears | deterministic_anchored |
| 31.02s | ding | text label "Whip pan" appears | subtitle "Prathi cut ki zo" appears | deterministic_anchored |
| 31.52s | ding | text label "03" appears | subtitle "motion.py" appears | deterministic_anchored |
| 33.48s | pop | text label "0 Zoomkick" appears | text label "0 Zoomkick" appears | deterministic_anchored |
| 34.52s | pop | text label "word" appears | subtitle "  preview" appears | deterministic_anchored |
| 35.09s | hit | text label "THE SYSTEM·CARD" appears | text label "THE SYSTEM·CARD" appears | deterministic_anchored |
| 35.62s | hit | text label "THE SYSTEMCARD h" appears | subtitle "00:02.66" appears | deterministic_anchored |
| 36.19s | ding | text label "selfcheck" appears | text label "selfcheck" appears | deterministic_anchored |
| 36.49s | pop | — | text label "-0.12s·early" appears | signal candidate (low confidence) |
| 36.66s | pop | — | text label "-0.12s·early" appears | signal candidate (low confidence) |
| 36.94s | ding | text label "zoom·whip·bounce" appears | subtitle "screen meeda pad" appears | deterministic_anchored |
| 37.17s | ding | — | subtitle "screen meeda pad" appears | signal candidate (low confidence) |
| 37.56s | pop | — | text label "screen" appears | signal candidate (low confidence) |
| 38.01s | ding | — | subtitle "ElevenLabs" appears | signal candidate (low confidence) |
| 38.24s | ding | — | text label "selfcheck" appears | signal candidate (low confidence) |
| 38.44s | whoosh | text label "CUT" appears | text label "selfcheck" appears | deterministic_anchored |
| 41.12s | pop | text label "CE" appears | text label "CE" appears | deterministic_anchored |
| 42.04s | pop | text label "topbarx" appears | text label "topbarx" appears | deterministic_anchored |
| 43.26s | ding | counter "98" appears | counter "98" appears | deterministic_anchored |
| 43.48s | whoosh | text label "nothingcovered" appears | text label "nothingcovered" appears | deterministic_anchored |
| 47.64s | pop | text label "3.6" appears | subtitle "weakmoments" appears | deterministic_anchored |
| 48.00s | click | text label "4.2" appears | text label "4.2" appears | deterministic_anchored |
| 48.91s | pop | text label "Claude Code lo o" appears | subtitle "  13-oneline" appears | deterministic_anchored |
| 49.91s | ding | text label "script·done" appears | text label "script·done" appears | deterministic_anchored |
| 53.03s | ding | text label "118K" appears | subtitle "chupinchatledu." appears | deterministic_anchored |

</details>

- Source: added in post from an SFX library / editor (library_editor 57%, ai_native 29%, live_sync 14%)
- Remake: Place by timestamp: capsule-cinema SoundEffectsTool / an SFX library, or synthesise procedurally like the plush recipe (pitched to the music key)

## Camera, lighting and editing

- Visual style: Flat 2D vector motion graphics on a warm cream background with purple/blue accents: one consistent cartoon avatar host, bold black keyword typography with blue/purple highlights, a persistent 'THE SYS
- Framing: shot size medium close-up 100%; subject is the in-focus region (no face; shot size is an estimate)
- Camera: fixed camera (tripod / mount / on the desk) 100%
- Lighting: backlit / background brighter than subject. Key light frontal (from the camera side; both sides of the subject about equally bright), from above (ceiling light / street lamp / high source); lighting ratio about 1.2:1 (0.3 stops); medium-soft; colour temperature neutral (about 5000K); background slightly soft
- (not live footage: the above describes the light in the picture, for generation prompts, not a shooting plan)
- Grade: natural (close to the original colours); low saturation, normal contrast, normal blacks, overall neutral
- Editing: 11.7 cuts per minute, 4.75s average shot; no live-action shots

<details><summary>Per-item measurements and image readings (9)</summary>

| Aspect | Item | Verdict | Sources |
|---|---|---|---|
| Framing | shot size | medium close-up | measured |
| Camera | camera support | fixed camera (tripod / mount / on the desk) | measured |
| Camera | set-ups / locations | No real camera. All movement is digital: slide-ins, whip-pans, zooms and Ken Burns on flat artwork inside a motion-graphics editor. | agent review |
| Camera | likely gear | No camera; built in a motion-graphics editor (After Effects / CapCut-style) from illustrated assets plus real Instagram screenshots. | agent review |
| Lighting | soft / hard | medium-soft | measured |
| Lighting | colour temperature | neutral (about 5000K) | measured |
| Lighting | overall lighting | No real lighting: flat vector illustration with even fill, no key/fill/rim, no shadows except a soft drawn drop shadow under the avatar. | agent review |
| Grade | colour grade | natural (close to the original colours) | measured |
| Grade | overall grade | Warm cream base (#E8E2D4-ish), low saturation, neutral contrast; purple (#7B61FF-ish) and blue accents; final 6s switch to a solid flat purple stage. | agent review |

</details>

- Note: lighting ratio, soft / hard, colour temperature and shot size are measured on the subject's pixels (the face when there is one, otherwise the in-focus region, which is an estimate); platform transcodes crush the shadows, so hardness and fill read conservative; camera angle, light source, catchlight and rim light follow the image readers. Where measurement and readers disagree, both are listed.

## Packaging layer (subtitles / styled text / stickers / sound-effect hits)

- 255 subtitle lines (bottom/middle/top, up to 6 rows): white text, keywords highlighted in black, line height 1.9%; entrance: hard in×135, fade in×20, scale pop×13, slide in×10, type-on×9; keywords change colour as they are spoken
- styled text ×3 (purple fill, thick outline, large size, tilted, blue fill, multi-colour / gradient, pop-in entrance): "6", "193K→2L", "user_r..."
- text label ×150 (4 of them follow an object): "2K", "@dan.ai.telugu", "114K", "@dan.ai.telugu", "Odan.al.telogu", "169K" …
- counter ×6: "86", "98", "8", "193K", "2,01", "98"
- SFX hits on: subtitle in ×38, text label in ×25, counter_in ×2, cut ×1
- Placed by spoken line ×24 (with new wording they follow the line, not the old second): text label "system" → 0.4s after "exact system meeku", on "system", text label "CALENDAR" → 0.5s before "andaru idhe chesta", on "ndar", text label "NOMPT" → 0.3s after "anni oka prompt nu", on "ompt" …
- Exports: `packaging/subtitles.srt`, `packaging/overlays.ass`, `packaging/timeline.json` (SRT is the subtitle timeline; ASS carries colour, outline, position and entrance animation, swap in the original font; timeline.json is the full timeline)

<details><summary>text timeline (120 rows)</summary>

| Time | Kind | Text | Style | In / out | SFX |
|---|---|---|---|---|---|
| 0.00–2.70s | subtitle | VIEWS193K | white text, keywords highlighted in black, line height 1.8% (about 23px) | hard out | — |
| 0.00–2.70s | subtitle |  ⏎  ⏎ 01-thereel | grey text, line height 1.8% (about 23px) | hard out | — |
| 0.00–1.30s | subtitle | Na recent reel ki | grey text, keywords highlighted in black, line height 3.0% (about 39px) | hard out | — |
| 0.00–0.60s | subtitle | Reels | black text, keywords highlighted in white, line height 2.1% (about 26px) | — | — |
| 0.00–0.10s | subtitle | ippudu andaru | black text, line height 2.3% (about 29px) | hard out | — |
| 0.00–0.10s | text label | 2K | white text, black box, line height 6.2% (about 79px) | hard out | — |
| 0.00–2.10s | subtitle | 3,274 | black text, keywords highlighted in white, line height 1.4% (about 18px) | fade out (bounces / changes colour midway) | — |
| 0.00–2.10s | subtitle | 98 | grey text, keywords highlighted in white, line height 1.2% (about 16px) | fade out (bounces / changes colour midway) | — |
| 0.00–2.10s | text label | @dan.ai.telugu ⏎ Claude thoreelselacheyy | grey text, keywords highlighted in white, line height 2.3% (about 29px) | — | — |
| 0.50–0.60s | text label | 114K | white text, black box, line height 5.9% (about 76px) | hard in / hard out | ding |
| 0.50–2.20s | text label | @dan.ai.telugu·howTmakere | white text, line height 3.9% (about 50px) | fade in / hard out | — |
| 1.00–2.10s | subtitle | Reels | grey text, keywords highlighted in white, line height 2.2% (about 28px) | fade in / hard out | ding |
| 1.00–2.10s | text label | Odan.al.telogu | grey text, bold, line height 1.3% (about 17px) | pop | — |
| 1.00–1.30s | text label | 169K | white text, black box, line height 5.9% (about 76px) | hard in | — |
| 1.30–2.70s | subtitle | vachayi. | grey text, line height 3.2% (about 41px) | hard in / hard out | — |
| 1.50–2.10s | subtitle | almost 2 lakh views | grey text, keywords highlighted in black, line height 3.9% (about 50px) | hard in / hard out | whoosh |
| 1.50–2.10s | subtitle | ippudu andaru ⏎ reels | black text, line height 2.2% (about 29px) | type-on / hard out | — |
| 1.50–1.60s | subtitle | reels | green text, line height 2.3% (about 29px) | hard in / hard out | — |
| 1.50–2.10s | subtitle | 2,874 ⏎ 98 | white text, blue box, line height 3.2% (about 41px) | fade in / hard out | — |
| 1.50–1.70s | text label | Claude thoreels ela cheyya... | grey text, keywords highlighted in white, line height 2.3% (about 29px) | hard in / hard out | — |
| 2.00–2.10s | subtitle | Views | black text, line height 2.1% (about 27px) | hard in / hard out | — |
| 2.00–2.10s | subtitle | □98 | black text, line height 2.4% (about 31px) | hard in / hard out | — |
| 2.80–7.00s | subtitle | FOR YOU | white text, keywords highlighted in white, line height 1.6% (about 21px) | slide in | ding |
| 2.90–4.60s | subtitle | exact system meeku istha | grey text, keywords highlighted in grey, line height 3.7% (about 47px) | hard in / hard out | — |
| 3.00–6.60s | subtitle |  ⏎  ⏎ 02-the.system | grey text, keywords highlighted in white, line height 1.8% (about 23px) | — | — |
| 3.00–7.00s | subtitle | THE SYSTEM | blue text, keywords highlighted in black, line height 3.0% (about 39px) | hard in | — |
| 3.00–6.60s | subtitle · follows an object | SYS | purple text, blue box, keywords highlighted in white, line height 1.4% (about 18px) | hard in / fade out (bounces / changes colour midway) | — |
| 3.00–5.60s | subtitle | 6parts | black text, grey outline, line height 2.0% (about 26px) | hard in / fade out (bounces / changes colour midway) | — |
| 3.50–5.60s | subtitle · follows an object | hookpatterns ⏎ word captions | white text, line height 2.0% (about 26px) | hard in / slide out | ding |
| 4.00–4.70s | subtitle | voice+sfx | white text, line height 1.9% (about 25px) | pop | whoosh |
| 5.00–5.60s | subtitle | endukantemoodu nelallo | white text, keywords highlighted in black, line height 3.5% (about 45px) | hard out | ding |
| 5.00–5.60s | text label | system | white text, line height 4.5% (about 57px) | fade in / fade out | — |
| 5.00–7.10s | subtitle | wordcaptions | white text, keywords highlighted in yellow, line height 2.1% (about 28px) | slide in / shrink out | — |
| 5.50–5.60s | text label | NOV | black text, white outline, line height 3.8% (about 49px) | hard in / hard out | ding |
| 5.50–6.10s | text label |  ⏎  ⏎ today | white text, grey outline, line height 2.2% (about 28px) | slide in / fade out | — |
| 5.50–7.10s | subtitle | hookpatterns ⏎ zoom·whip·bounce ⏎ voice+ | white text, keywords highlighted in yellow, line height 2.0% (about 25px) | pop / slide out | — |
| 5.50–6.60s | text label | CALENDAR | blue text, blue box, line height 2.6% (about 33px) | fade in / fade out (bounces / changes colour midway) | — |
| 6.00–6.90s | subtitle | andaru idhe chestaru. | grey text, keywords highlighted in black, line height 2.9% (about 37px) | type-on / hard out | whoosh |
| 6.00–6.60s | text label | youa | white text, line height 5.5% (about 71px) | type-on / hard out | — |
| 6.00–6.20s | text label | 2 | black text, white box, line height 5.8% (about 74px) | hard in | — |
| 6.00–6.60s | subtitle | 6parts | grey text, grey outline, keywords highlighted in grey, line height 1.3% (about 17px) | fade in | — |
| 6.50–6.60s | text label | 3 | blue text, white box, line height 5.5% (about 71px) | hard in / hard out | — |
| 6.50–6.60s | text label | months | white text, keywords highlighted in grey, line height 2.1% (about 27px) | hard in / hard out | — |
| 7.00–13.10s | subtitle | 1 ⏎ 03-early | white text, keywords highlighted in grey, line height 1.9% (about 24px) | — | — |
| 7.00–13.10s | subtitle | YOU ARE HERE | white text, line height 1.6% (about 20px) | — | — |
| 7.00–8.90s | subtitle | Ippudu ee Al animated | white text, black outline, keywords highlighted in black, line height 4.1% (about 52px) | hard out | — |
| 7.00–8.90s | subtitle | reels | grey text, line height 2.9% (about 37px) | pop / hard out | — |
| 7.00–13.70s | subtitle | EARLYDAYS | blue text, keywords highlighted in black, bold, line height 2.8% (about 36px) | hard out | — |
| 7.30–9.60s | subtitle | you are here | blue text, line height 1.6% (about 20px) | hard in / fade out (bounces / changes colour midway) | — |
| 7.40–9.30s | subtitle |  ⏎  ⏎ ai-animated reels·adoption | white text, keywords highlighted in grey, line height 1.7% (about 22px) | hard in / hard out | ding |
| 7.40–12.60s | text label | THE SYSTEH·CARD | grey text, line height 2.1% (about 27px) | hard in / fade out | — |
| 7.50–9.10s | subtitle | time | white text, line height 1.3% (about 17px) | hard in / fade out (bounces / changes colour midway) | — |
| 7.50–8.10s | subtitle | hookpatterns ⏎ wordcaptions | white text, keywords highlighted in black, line height 2.0% (about 25px) | hard in / hard out | — |
| 7.50–8.60s | subtitle · follows an object | safezone | white text, bold, line height 1.5% (about 19px) | hard in / hard out | — |
| 8.00–8.10s | subtitle | voice+sfx | white text, line height 1.9% (about 24px) | hard in / hard out | — |
| 8.50–9.60s | subtitle | hookpatterns ⏎ wordcaptions ⏎ voice+sfx  | white text, line height 1.9% (about 25px) | type-on / hard out | — |
| 8.90–10.00s | subtitle | early | white text, line height 3.2% (about 41px) | hard in / hard out | — |
| 9.50–9.60s | subtitle | l ⏎ ai-animated | grey text, line height 1.6% (about 20px) | hard in / hard out | pop |
| 9.50–9.60s | text label | Al-animated reels | white text, blue box, keywords highlighted in purple, line height 2.1% (about 27px) | hard in / hard out | — |
| 10.00–10.60s | subtitle | Real motion graphics, | blue text, keywords highlighted in black, line height 4.0% (about 51px) | hard in / hard out | — |
| 10.00–13.10s | subtitle |  ⏎  ⏎ your prompt | grey text, line height 1.3% (about 17px) | fade in / fade out (bounces / changes colour midway) | — |
| 10.00–10.10s | subtitle | makel | white text, line height 2.2% (about 28px) | hard in / hard out | — |
| 10.00–11.60s | subtitle | 口 ⏎ 口 | white text, black outline, bold, line height 1.0% (about 13px) | hard in (bounces / changes colour midway) | — |
| 10.00–10.40s | text label | 口 | white text, black outline, bold, line height 0.9% (about 12px) | hard in | — |
| 11.00–12.10s | subtitle | voiceover, captions, | grey text, keywords highlighted in black, line height 3.6% (about 46px) | shrink out | ding |
| 11.50–13.70s | subtitle · follows an object | voiceover | white text, black outline, line height 2.3% (about 30px) | hard in / hard out | — |
| 11.50–12.60s | subtitle | 口 ⏎ 口 | white text, black outline, bold, line height 1.0% (about 13px) | hard in | — |
| 12.50–13.10s | subtitle | anni oka prompt nunchi. | grey text, keywords highlighted in blue, line height 3.6% (about 46px) | fade out | — |
| 13.10–13.60s | subtitle | 口 ⏎ 口 | white text, black outline, bold, line height 1.1% (about 14px) | hard in / hard out | ding |
| 13.40–13.70s | text label | NOMPT | blue text, white outline, line height 4.6% (about 59px) | hard in / hard out | — |
| 13.50–16.50s | subtitle |  ⏎  ⏎ 04-whoknows | white text, line height 1.8% (about 23px) | — | pop |
| 13.50–16.50s | subtitle | KNOWIT1% | white text, keywords highlighted in white, line height 1.8% (about 23px) | — | — |
| 13.50–14.60s | subtitle | Kaani inka chala mandiki | white text, keywords highlighted in black, line height 3.7% (about 47px) | hard out | — |
| 13.50–13.60s | subtitle | hookpatterns | white text, line height 2.1% (about 27px) | hard in / hard out | — |
| 13.50–13.60s | subtitle | word captions ⏎ voice+sfx ⏎ safezone | white text, keywords highlighted in yellow, line height 1.9% (about 25px) | hard out | — |
| 13.90–16.50s | subtitle | NOBODYKNOWS | blue text, keywords highlighted in black, bold, line height 3.0% (about 38px) | hard out | — |
| 14.00–16.10s | subtitle |  ⏎  ⏎  know it's possible | white text, keywords highlighted in grey, line height 2.1% (about 27px) | fade in (bounces / changes colour midway) | — |
| 14.00–15.20s | subtitle | 0% | blue text, keywords highlighted in white, line height 3.3% (about 42px) | fade in / fade out | — |
| 14.00–15.80s | subtitle | THE SYSTEN·CARD | white text, keywords highlighted in black, line height 2.1% (about 27px) | hard in / fade out | — |
| 14.00–16.50s | subtitle | teliyadu. | grey text, line height 3.0% (about 39px) | hard out | — |
| 14.10–16.10s | subtitle | selfcheck | white text, keywords highlighted in grey, line height 1.7% (about 22px) | hard in / slide out | — |
| 15.00–16.10s | subtitle | idi possible ani kuda | white text, black outline, keywords highlighted in black, line height 3.8% (about 48px) | hard out | — |
| 15.50–16.10s | text label | 1% | blue text, line height 2.8% (about 35px) | fade in / hard out | — |
| 16.50–21.50s | subtitle |  ⏎  ⏎ 05-firstcome | grey text, keywords highlighted in grey, line height 1.8% (about 23px) | — | whoosh |
| 16.50–21.50s | subtitle | SEATSLEFT63 | grey text, keywords highlighted in black, line height 1.6% (about 20px) | — | — |
| 16.50–17.60s | subtitle | Ee space chala fast ga | black text, keywords highlighted in black, line height 4.1% (about 52px) | fade out | — |
| 16.50–21.10s | subtitle | FIRSTCOME | blue text, keywords highlighted in black, bold, line height 2.8% (about 36px) | — | — |
| 16.50–21.10s | subtitle · follows an object | the AI reels market | grey text, line height 1.7% (about 22px) | shrink out (bounces / changes colour midway) | — |
| 17.00–21.10s | subtitle | NOW SERVING | grey text, keywords highlighted in grey, line height 1.6% (about 21px) | hard in / fade out | whoosh |
| 17.00–21.60s | text label | 001 | black text, blue outline, keywords highlighted in black, line height 3.7% (about 47px) | hard in / hard out | — |
| 17.00–21.60s | text label | TAKE A NUMBER | grey text, line height 1.7% (about 22px) | hard in / hard out | — |
| 17.00–17.20s | subtitle | 国 | white text, black outline, bold, line height 1.0% (about 13px) | hard in | — |
| 17.00–18.10s | subtitle | voice+sfx | white text, line height 1.9% (about 25px) | hard in / hard out | — |
| 17.50–18.60s | subtitle | No.0002 ⏎ hookpatterns ⏎ wordcaptions ⏎  | white text, keywords highlighted in grey, line height 1.9% (about 24px) | fade in / hard out | — |
| 18.00–18.10s | subtitle | fill avutundi. | grey text, line height 3.3% (about 42px) | — | — |
| 18.00–19.10s | subtitle | 口 | white text, black outline, keywords highlighted in grey, bold, line height 1.1% (about 14px) | pop | — |
| 18.00–18.10s | text label | 口 | white text, keywords highlighted in grey, line height 1.0% (about 13px) | hard in | — |
| 18.40–19.30s | subtitle | Mundu start chesinavalle | grey text, keywords highlighted in black, line height 3.2% (about 41px) | hard in / hard out | — |
| 18.50–21.10s | subtitle | TICKET | blue text, line height 1.8% (about 23px) | slide in / slide out (bounces / changes colour midway) | — |
| 18.50–21.10s | text label | No. | white text, blue outline, line height 2.3% (about 29px) | slide in / shrink out (bounces / changes colour midway) | — |
| 18.50–21.10s | text label | 0001 | white text, keywords highlighted in blue, line height 4.2% (about 54px) | slide in / slide out | — |
| 19.00–21.10s | text label | FU | blue text, keywords highlighted in grey, line height 3.8% (about 49px) | pop / hard out | pop |
| 19.00–21.40s | subtitle | YOU | blue text, line height 2.2% (about 28px) | pop / shrink out | — |
| 19.00–19.60s | subtitle | hookpatterns ⏎ word captions ⏎ safezone  | white text, keywords highlighted in grey, line height 2.0% (about 25px) | hard in / shrink out | — |
| 19.00–19.10s | subtitle | voice+sfx | white text, line height 1.9% (about 25px) | hard in / hard out | — |
| 19.30–20.30s | subtitle | audience teeskuntaru. | white text, keywords highlighted in blue, line height 3.5% (about 45px) | hard in / hard out | — |
| 20.00–21.60s | subtitle | zoom·whip·bounce | white text, keywords highlighted in grey, line height 2.2% (about 28px) | hard in / hard out | pop |
| 20.00–21.60s | subtitle · follows an object | hookpatterns ⏎ word captions ⏎ voice+sfx | white text, keywords highlighted in grey, line height 1.9% (about 24px) | hard in / hard out | — |
| 20.50–21.10s | subtitle | First come, first served. | white text, keywords highlighted in blue, line height 4.1% (about 53px) | hard in / hard out | ding |
| 20.50–21.60s | text label | FIRSTCOME,FIRSTSERVED | blue text, white outline, keywords highlighted in white, line height 5.3% (about 67px) | hard in / hard out | — |
| 21.00–21.10s | subtitle | voice+sfx | white text, line height 1.9% (about 24px) | hard in / hard out | — |
| 21.50–28.00s | subtitle | 1 ⏎ 06-slop vs mine | grey text, line height 1.8% (about 23px) | hard out | — |
| 21.50–28.00s | subtitle | LOOKS CHEAP | white text, keywords highlighted in white, line height 1.6% (about 20px) | hard out | — |
| 21.50–23.50s | subtitle | Kaani chala Al reels | grey text, keywords highlighted in black, line height 3.4% (about 44px) | hard out | — |
| 21.50–21.60s | subtitle | 口 | white text, black outline, keywords highlighted in black, line height 1.1% (about 14px) | hard in / hard out | — |
| 21.90–23.60s | text label | ai_reel_2.mp4 | grey text, line height 1.9% (about 25px) | hard in | pop |
| 22.00–23.80s | subtitle | ai_reel_3.mp4 | white text, line height 1.8% (about 23px) | slide in / hard out | — |
| 22.00–28.00s | text label | ai_reel_1.mp4 | white text, line height 1.7% (about 22px) | fade in / hard out (bounces / changes colour midway) | — |
| 22.00–25.10s | subtitle | ai_reel_4.mp4 | white text, line height 1.6% (about 21px) | hard in / shrink out | — |
| 22.00–24.60s | subtitle | ai_reel_6.mp4 | grey text, line height 1.8% (about 23px) | hard in / fade out (bounces / changes colour midway) | — |

</details>

<details><summary>placed by spoken line (24; with new wording place each on its line, not the old second)</summary>

| Time | Layer | Spoken line |
|---|---|---|
| 5.00s | text label "system" | 0.4s after "exact system meeku", on "system" |
| 5.50s | text label "CALENDAR" | 0.5s before "andaru idhe chesta", on "ndar" |
| 13.40s | text label "NOMPT" | 0.3s after "anni oka prompt nu", on "ompt" |
| 20.50s | text label "FIRSTCOME,FIRS" | 0.0s into "First come, first ", on "firstcomefirstserved" |
| 25.00s | counter "86" | 0.0s into "Naavi alaa undavu," |
| 26.00s | counter "98" | 0.5s into "endukante idi oka " |
| 27.50s | counter "8" | 0.5s before "Viral reels study " |
| 28.50s | text label "  myreels," | 0.5s into "Viral reels study ", on "reels" |
| 29.00s | counter "193K" | 0.0s into "teesina hook patte" |
| 29.90s | counter "2,01" | 0.0s into "pacing rules." |
| 33.50s | text label "0 Zoomkick" | 1.0s after "Prathi cut ki zoom", on "zoomkick" |
| 34.50s | text label "word" | 0.5s into "Prathi word ki tim", on "word" |
| 36.50s | text label "keyword" | 0.5s into "keyword cheppakamu", on "keyword" |
| 37.50s | text label "screen" | 0.5s into "screen meeda padut", on "screen" |
| 38.50s | text label "ElevenLabs" | 0.4s after "ElevenLabs", on "elevenlabs" |
| 40.50s | text label "Instagram" | 0.0s into "Instagram ki set c", on "instagram" |
| 42.00s | text label "buttonsx" | 0.5s into "Instagram buttons,", on "buttons" |
| 42.50s | text label "caption x" | 1.0s into "Instagram buttons,", on "caption" |
| 43.20s | counter "98" | 0.3s into "emi cover cheyyaku" |
| 43.50s | text label "wordcaptions" | 0.6s after "Instagram buttons,", on "caption" |
| 54.50s | text label "THE SYSTEM·CAR" | 2.0s into "lde system tho na ", on "esystem" |
| 55.00s | text label "same system" | 0.5s before "Ee system kavala?", on "esystem" |
| 55.00s | text label "·thisreel" | 0.1s after "lde system tho na ", on "reel" |
| 55.00s | styled text "193K→2L" | 0.0s into "2 lakh views ki ve" |

</details>

Remake: burn subtitles and styled text in with `packaging/overlays.ass` (ffmpeg -vf ass=overlays.ass), or rebuild them from timeline.json in CapCut / Remotion; stickers and GIFs need matching assets (meme / GIF libraries), crops are under packaging/.

## Remake plan

**9 2D animation shots + 1 AI video shot → 7 generation units, 7 Seedance 2.5 calls; code render / screen capture 3 shots → 1 code project (2 parts)**

- The default engine Seedance 2.0（含 Mini / Fast） cannot generate several shots in one call; with it you would generate shot by shot, 10 times. This plan is for Seedance 2.5 (≤30s per call, multi-shot in one call), 7 calls in total
- Grouping: AI shots in the same scene joined by hard cuts are generated in one call; ≤30s per call; consecutive hard cuts inside a unit preferably ≤8s, at most 10s; split at dissolves / fades and scene changes
- Audio: the model can generate action sound effects and ambience along with the picture; voice-over is better done as separate TTS and mixed in, so copy and timing stay editable
- Packaging: the subtitle, text label, counter, styled text on the generated shots is post-production packaging: keep it out of the prompts, erase it from reference frames, and lay it back on from the packaging timeline after generation (assemble --overlays)

### Generation units

| Unit | Shots | Time | Duration | Mode | Continuity |
|---|---|---|---|---|---|
| G1 | #1 | 0.0–2.8s | 2.8s | single shot | first frame: generate an image matching the composition of source shot 1's first frame (shots/shot_001_first.jpg) |
| G2 | #2 | 2.8–13.7s | 10.9s | single shot | first frame = last frame of G1, continue the action |
| G3 | #3 | 13.7–16.6s | 2.9s | single shot | first frame = last frame of G2, continue the action |
| G4 | #4 | 16.6–28.0s | 11.4s | single shot | first frame = last frame of G3, continue the action |
| G5 | #5–#6 | 28.0–34.1s | 6.1s | multi-shot | first frame = last frame of G4, continue the action |
| G6 | #7 | 34.1–41.5s | 7.4s | single shot | first frame = last frame of G5, continue the action |
| G7 | #8, #9, #12 | 41.5–48.5s, 52.5–55.5s | 9.9s | multi-shot | first frame = last frame of G6, continue the action |

**G1 · 2D animation · shots #1 · 2.8s**

- References: `@图片1` character reference images (one frontal face + one half-body per character) so the look stays consistent across shots; `@视频1` source clip 0.0–2.8s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- First-frame image prompt: Flat 2D vector illustration, 9:16 vertical: warm cream background, a cartoon bearded man with curly black hair and grey-brown hoodie pointing upward bottom-centre, two dark Instagram insights phone screenshots floating top-left, bold black text '2 LAKH VIEWS', purple accent, clean thick outlines, no shading
- Generate 4s and trim to 2.8s (very short shots are unstable when generated on their own)
- Alternative: a 2D animation project. Split the character into layers and rig it in Live2D / Spine, or animate in After Effects; simple flat-style animation can also be Lottie / Canvas code written by an LLM. More controllable than a video model when lip sync and motion must be frame-accurate (R19)

```text
Vertical 9:16; backlit / background brighter than subject, medium-soft, neutral (about 5000K), background slightly soft. Characters follow @图片1. Follow the action, camera movement and cutting rhythm of @视频1.
The views counter on the screenshot ticks up from 145K to 191K, the avatar raises both hands, then a large purple circle wipes in from the right edge
```

<details><summary>English prompt</summary>

```text
The views counter on the screenshot ticks up from 145K to 191K, the avatar raises both hands, then a large purple circle wipes in from the right edge
```

</details>

**G2 · 2D animation · shots #2 · 10.9s**

- References: `@图片1` character reference images (one frontal face + one half-body per character) so the look stays consistent across shots; `@视频1` source clip 2.8–13.7s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- First-frame image prompt: Flat 2D vector illustration, 9:16: warm cream background, cartoon bearded man in grey-brown hoodie with hands on cheeks in surprise, black rounded card reading 'the system', small checklist card bottom-right, bold black and blue typography, purple accents
- Alternative: a 2D animation project. Split the character into layers and rig it in Live2D / Spine, or animate in After Effects; simple flat-style animation can also be Lottie / Canvas code written by an LLM. More controllable than a video model when lip sync and motion must be frame-accurate (R19)

```text
Vertical 9:16; backlit / background brighter than subject, medium-soft, neutral (about 5000K), background slightly soft. Characters follow @图片1. Follow the action, camera movement and cutting rhythm of @视频1.
Calendar card and growth-chart card slide in from the right, the avatar lowers his hands and points, keyword text highlights turn blue one by one
```

<details><summary>English prompt</summary>

```text
Calendar card and growth-chart card slide in from the right, the avatar lowers his hands and points, keyword text highlights turn blue one by one
```

</details>

**G3 · 2D animation · shots #3 · 2.9s**

- References: `@图片1` character reference images (one frontal face + one half-body per character) so the look stays consistent across shots; `@视频1` source clip 13.7–16.6s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- First-frame image prompt: Flat 2D vector illustration, 9:16: warm cream background, grid of identical faceless grey person icons, a flat smartphone mockup top-right, bold text 'NOBODY KNOWS', small '0%' progress pill, cartoon bearded avatar bottom
- Generate 4s and trim to 2.9s (very short shots are unstable when generated on their own)
- Alternative: a 2D animation project. Split the character into layers and rig it in Live2D / Spine, or animate in After Effects; simple flat-style animation can also be Lottie / Canvas code written by an LLM. More controllable than a video model when lip sync and motion must be frame-accurate (R19)

```text
Vertical 9:16; backlit / background brighter than subject, medium-soft, neutral (about 5000K), background slightly soft. Characters follow @图片1. Follow the action, camera movement and cutting rhythm of @视频1.
The progress pill ticks from 0% to 1%, the avatar raises one finger
```

<details><summary>English prompt</summary>

```text
The progress pill ticks from 0% to 1%, the avatar raises one finger
```

</details>

**G4 · 2D animation · shots #4 · 11.4s**

- References: `@图片1` character reference images (one frontal face + one half-body per character) so the look stays consistent across shots; `@视频1` source clip 16.6–28.0s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- First-frame image prompt: Flat 2D vector illustration, 9:16: warm cream background, dark seat-map graphic of purple dots, purple ticket reading 'No. 0001 YOU', bold text 'FIRST COME, FIRST SERVED', cartoon bearded avatar pointing up
- Alternative: a 2D animation project. Split the character into layers and rig it in Live2D / Spine, or animate in After Effects; simple flat-style animation can also be Lottie / Canvas code written by an LLM. More controllable than a video model when lip sync and motion must be frame-accurate (R19)

```text
Vertical 9:16; backlit / background brighter than subject, medium-soft, neutral (about 5000K), background slightly soft. Characters follow @图片1. Follow the action, camera movement and cutting rhythm of @视频1.
The 'FIRST COME, FIRST SERVED' stamp slams in with a pop, then the scene wipes to a grid of grey video thumbnails stamped 'AI SLOP'
```

<details><summary>English prompt</summary>

```text
The 'FIRST COME, FIRST SERVED' stamp slams in with a pop, then the scene wipes to a grid of grey video thumbnails stamped 'AI SLOP'
```

</details>

**G5 · 2D animation · shots #5, #6 · 6.1s**

- References: `@图片1` character reference images (one frontal face + one half-body per character) so the look stays consistent across shots; `@视频1` source clip 28.0–34.1s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- First-frame image prompt: Flat 2D vector illustration, 9:16: warm cream background, white checklist card titled 'HOOK PATTERNS' with three numbered rules, four small phone thumbnails below it, bold text 'HOOK', cartoon bearded avatar bottom-right
- Alternative: a 2D animation project. Split the character into layers and rig it in Live2D / Spine, or animate in After Effects; simple flat-style animation can also be Lottie / Canvas code written by an LLM. More controllable than a video model when lip sync and motion must be frame-accurate (R19)

```text
Vertical 9:16; backlit / background brighter than subject, medium-soft, neutral (about 5000K), background slightly soft. Characters follow @图片1. Follow the action, camera movement and cutting rhythm of @视频1. Hard cuts between shots.
Shot 1 (0.0–2.8s): Checklist rows tick in one by one, the avatar points up
Shot 2 (2.8–6.1s): The three curve panels slide in from the right with a whip blur, the avatar points up
```

<details><summary>English prompt</summary>

```text
Shot 1 (0.0-2.8s): Checklist rows tick in one by one, the avatar points up
Shot 2 (2.8-6.1s): The three curve panels slide in from the right with a whip blur, the avatar points up
```

</details>

**G6 · AI-generated video · shots #7 · 7.4s**

- References: `@图片1` character reference images (one frontal face + one half-body per character) so the look stays consistent across shots; `@视频1` source clip 34.1–41.5s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- First-frame image prompt: Flat 2D vector illustration, 9:16: warm cream background, dark caption-editor window with purple waveform, bold text 'WORD CAPTIONS', cartoon bearded avatar bottom, small checklist card

```text
Vertical 9:16; backlit / background brighter than subject, medium-soft, neutral (about 5000K), background slightly soft. Characters follow @图片1. Follow the action, camera movement and cutting rhythm of @视频1.
The caption editor slides in, then whip-pans to a knob panel (CUT, SPEED, LOUD, PEAK) with a waveform on top
```

<details><summary>English prompt</summary>

```text
The caption editor slides in, then whip-pans to a knob panel (CUT, SPEED, LOUD, PEAK) with a waveform on top
```

</details>

**G7 · 2D animation · shots #8, #9, #12 · 9.9s**

- References: `@图片1` character reference images (one frontal face + one half-body per character) so the look stays consistent across shots; `@视频1` source clip 41.5–48.5s, 52.5–55.5s (inserted shots removed, pieces joined): reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- First-frame image prompt: Flat 2D vector illustration, 9:16: warm cream background, smartphone mockup inside a dashed green safe-zone rectangle, small callout tags 'top bar', 'buttons', 'caption', bold text 'SAFE ZONE', cartoon bearded avatar bottom
- In the final cut these shots are separated by inserts: generate them back to back and put the inserts back in the edit
- Alternative: a 2D animation project. Split the character into layers and rig it in Live2D / Spine, or animate in After Effects; simple flat-style animation can also be Lottie / Canvas code written by an LLM. More controllable than a video model when lip sync and motion must be frame-accurate (R19)

```text
Vertical 9:16; backlit / background brighter than subject, medium-soft, neutral (about 5000K), background slightly soft. Characters follow @图片1. Follow the action, camera movement and cutting rhythm of @视频1. Hard cuts between shots.
Shot 1 (0.0–3.2s): Callout tags pop in one by one around the phone, then a 'SAFE' stamp slams onto the frame
Shot 2 (3.2–7.0s): The score pill ticks up from 3.8 to 7.5, fix tags pop onto the filmstrip, the avatar puts hands on cheeks
Shot 3 (7.0–9.9s): The views counter ticks 148K to 189K to 193K, a '193K to 2L' stamp slams in
```

<details><summary>English prompt</summary>

```text
Shot 1 (0.0-3.2s): Callout tags pop in one by one around the phone, then a 'SAFE' stamp slams onto the frame
Shot 2 (3.2-7.0s): The score pill ticks up from 3.8 to 7.5, fix tags pop onto the filmstrip, the avatar puts hands on cheeks
Shot 3 (7.0-9.9s): The views counter ticks 148K to 189K to 193K, a '193K to 2L' stamp slams in
```

</details>

### Code composition

One Remotion / HTML project rebuilt from the text tracks and layout (text and UI are 100% controllable; changing copy is a data change). An LLM can write this project directly.

- Part 1: shots #10, #11 (48.5–52.5s); #11 use real screen recordings
- Part 2: shots #13 (55.5–61.7s)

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
| #10 | 48.5–48.6s | vector shapes | Black flash transition (48.5-48.63s): a 4-frame black cut separating the self-check step from the 'one line' Claude Code beat - a hard beat, not a scene. | static | ground #ede6e0 · #141417 #d1cbc4 #b7aea9 #958d8b | ONE |
| #11 | 48.6–52.5s | data chart | One line (48.63-52.53s): halftone dot wipe into '// 13 - one line' - a Claude Code terminal mock ('script, voice, animation, render, motham' - everything from one line) with the checklist ticking done above a drawn keyboard; avatar celebrates with both arms up. | static frame, elements move inside it | ground #ede8df · #121315 #c9c2be #74665d #282527 | //13-oneLine / LINES1 / Claude Code lo oka line, / script,voice,animation / //13-one.Line / script, voice, animation, |
| #13 | 55.5–61.7s | data chart | CTA end card (55.47-61.7s): purple stage - 'Ee system kavala? COMMENT SKILL' with S-K-I-L-L letter tiles popping in and a comments mock filling with 'SKILL' comments; then 'Inka ilaanti AI tips kosam Dan AI Telugu ni follow cheyyandi' - a follow card for dan.ai.telugu ('Explore AI with rare skills') with the Follow button flipping to Following. | static | ground #a488f5 · #f3f0ee #c6b4c5 #8976c1 #8e7a71 | //15-get thesystem / COMMENT SKILL / Ee system kavala? / //15-getthesystem / SKILL ani comment |

Per-shot motion timeline (measured: positions in % of frame width / height, colours sampled once the element settles; read together with the key-frame strip)

<details><summary>Motion #10 48.5–48.6s · 0 events</summary>

![#10 48.5–48.6s](shots/shot_010_strip.jpg)

- Ground #ede6e0; other main colours #141417 #d1cbc4 #b7aea9 #958d8b
- No element motion measured (still picture or only slight changes)

</details>

<details><summary>Motion #11 48.6–52.5s · 0 events</summary>

![#11 48.6–52.5s](shots/shot_011_strip.jpg)

- Ground #ede8df; other main colours #121315 #c9c2be #74665d #282527
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#11 48.6–52.5s](shots/shot_011_elements.jpg)

- [crop L1](shots/shot_011_ly_01.jpg) [crop L2](shots/shot_011_ly_02.jpg) · Continuous layer: 26% of the frame moves through the whole shot (x 2%–89%, y 18%–95%), e.g. drifting gradients, particle flow, breathing glow

</details>

<details><summary>Motion #13 55.5–61.7s · 0 events</summary>

![#13 55.5–61.7s](shots/shot_013_strip.jpg)

- Ground #a488f5; other main colours #f3f0ee #c6b4c5 #8976c1 #8e7a71
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#13 55.5–61.7s](shots/shot_013_elements.jpg)

- [crop L1](shots/shot_013_ly_01.jpg) [crop L2](shots/shot_013_ly_02.jpg) · Continuous layer: 23% of the frame moves through the whole shot (x 7%–87%, y 18%–94%), e.g. drifting gradients, particle flow, breathing glow

</details>

### Real material in the picture (the original files are needed)

5 shots, 18.73s (30%) contain real material (screen recordings, screenshots, photos, embedded video); a model cannot stand in for them:

- Shot #1 (00:00.000): UI screenshot, part of the frame
- Shot #5 (00:27.967): UI screenshot, part of the frame
- Shot #11 (00:48.633): screen recording, whole frame
- Shot #11 (00:48.633): UI screenshot, part of the frame x5% y64% w32% h16%
- Shot #12 (00:52.533): UI screenshot, part of the frame
- Shot #13 (00:55.467): screen recording, part of the frame x8% y32% w78% h26%

## Shot list

| # | Time | Length | Base picture | Material | Overlays | Camera | Picture | Remake |
|---|---|---|---|---|---|---|---|---|
| 1 | 00:00.000 | 2.83s | 2D animation 70% | to confirm: UI screenshot | subtitle, title | static | Hook / proof (0-2.8s): top caption 'Na r… | AI generation (2D animation) · G1 |
| 2 | 00:02.833 | 10.90s | 2D animation 70% | to confirm | subtitle, title | smooth move | The promise (2.8-13.7s): 'the system' bl… | AI generation (2D animation) · G2 |
| 3 | 00:13.733 | 2.87s | 2D animation 70% | to confirm | subtitle, title | static | Scarcity beat (13.7-16.6s): 'NOBODY KNOW… | AI generation (2D animation) · G3 |
| 4 | 00:16.600 | 11.37s | 2D animation 70% | to confirm | subtitle, title | smooth move | Urgency + contrast (16.6-28.0s): '// 05 … | AI generation (2D animation) · G4 |
| 5 | 00:27.967 | 2.83s | 2D animation 69% | to confirm: UI screenshot | subtitle, title | smooth move | Step 1/6 hooks (28.0-30.8s): 'Viral reel… | AI generation (2D animation) · G5 |
| 6 | 00:30.800 | 3.30s | 2D animation 70% | to confirm | subtitle, title | static (subject moves) | Step 2/6 motion (30.8-34.1s): 'Prathi cu… | AI generation (2D animation) · G5 |
| 7 | 00:34.100 | 7.40s | AI-generated video 33% | AI-generated | subtitle, title | static | Steps 3-4/6 captions + audio (34.1-41.5s… | AI generation (first / last frame) · G6 |
| 8 | 00:41.500 | 3.20s | 2D animation 70% | to confirm | subtitle, title | smooth move | Step 5/6 safe zone (41.5-44.7s): 'Instag… | AI generation (2D animation) · G7 |
| 9 | 00:44.700 | 3.80s | 2D animation 70% | to confirm | subtitle, styled text | handheld shake | Step 6/6 self check (44.7-48.5s): 'Inka … | AI generation (2D animation) · G7 |
| 10 | 00:48.500 | 0.13s | code / template render 72% | rendered by the creator | — | — | Black flash transition (48.5-48.63s): a … | code render · Part 1 |
| 11 | 00:48.633 | 3.90s | screen recording / screenshot 31% | the user's real material: screen recording, UI screenshot | — | smooth move | One line (48.63-52.53s): halftone dot wi… | screen recording · Part 1 |
| 12 | 00:52.533 | 2.93s | 2D animation 70% | to confirm: UI screenshot | subtitle, title, styled text | static | Proof, repeated (52.53-55.47s): 'Ide sys… | AI generation (2D animation) · G7 |
| 13 | 00:55.467 | 6.23s | code / template render 88% | mixed (includes real material): screen recording | — | static | CTA end card (55.47-61.7s): purple stage… | code render · Part 2 |

## Open questions

- Shot #1 (0.0–2.8s): 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion graphics and AI video, take another look
- Shot #2 (2.8–13.7s): 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion graphics and AI video, take another look
- Shot #3 (13.7–16.6s): 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion graphics and AI video, take another look
- Shot #4 (16.6–28.0s): 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion graphics and AI video, take another look
- Shot #5 (28.0–30.8s): 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion graphics and AI video, take another look
- Shot #6 (30.8–34.1s): 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion graphics and AI video, take another look
- Shot #7 (34.1–41.5s): AI or live action, to confirm: only a sharpness rhythm, no duplicate frames (re-encodes leave it too) and no AIGC label, needs an image reader
- Shot #8 (41.5–44.7s): 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion graphics and AI video, take another look
- Shot #9 (44.7–48.5s): 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion graphics and AI video, take another look
- Shot #11 (48.6–52.5s): screen recording / screenshot at only 31% confidence, runner-up ai_video
- Shot #12 (52.5–55.5s): 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion graphics and AI video, take another look

## Appendix

### Shot by shot

Evidence, probabilities, text tracks and prompts per shot. Folded by default.

<details><summary>#1 00:00.000–00:02.833 · 2D animation + code / editor overlays (subtitles, title); brings in real material (UI screenshot)</summary>

![shot_001](shots/shot_001.jpg)

- Probabilities: 2D animation 55%, code / template render 12%, screen recording / screenshot 11%（fused_agent）
- ⚠️ To confirm: 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion graphics and AI video, take another look
- Material: to confirm: UI screenshot
- Per-frame sharpness oscillates periodically (period 6 frames, correlation 0.37) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Real Instagram insights screenshots of @dan.ai.telugu reels embedded (views counter animates 145K -> 191K, likes 3,087) - genuine phone screenshots, not generated.
- [spideyyy-agent review] Avatar is a flat vector cartoon (thick black outline, flat fills, no shading gradients); pose changes are discrete swaps (pointing -> hands up), no morphing, no texture boiling, no finger/face deformation.
- [spideyyy-agent review] Background is flat warm cream with faint radial rays; purple circle wipe transition at ~2.7s into shot_002.
- [spideyyy-agent review] No camera noise, no 3D perspective, no photographic texture anywhere in the frame.
- Picture: Hook / proof (0-2.8s): top caption 'Na recent reel ki almost 2 lakh views vachayi' with giant '2 LAKH VIEWS'; two overlapping Instagram insights screenshots slide in; cartoon avatar host bottom-centre points up, then raises both hands as the counter climbs 145K to 191K.
- Text track (subtitle/middle): 2LAKH / 2LAKHVIEWS / vachayi.
- Text track (subtitle/middle): Reels / ippudu andaru / sights / live
- Text track (subtitle/middle): 2K / 114K / 169K
- Text track (subtitle/middle): 3,274 / 98 / 3,27 / 2,874
- Remake: 2D animation: make a character sheet to lock the style, then first/last-frame generation; for precise lip sync and motion, build an AE / Live2D / Spine project; real material the user must supply: UI screenshot (part of the frame)
  - First-frame image prompt: Flat 2D vector illustration, 9:16 vertical: warm cream background, a cartoon bearded man with curly black hair and grey-brown hoodie pointing upward bottom-centre, two dark Instagram insights phone screenshots floating top-left, bold black text '2 LAKH VIEWS', purple accent, clean thick outlines, no shading
  - Video prompt: The views counter on the screenshot ticks up from 145K to 191K, the avatar raises both hands, then a large purple circle wipes in from the right edge

</details>

<details><summary>#2 00:02.833–00:13.733 · 2D animation + code / editor overlays (subtitles, title)</summary>

![shot_002](shots/shot_002.jpg)

- Probabilities: 2D animation 60%, code / template render 18%, 3D render 7%（fused_agent）
- ⚠️ To confirm: 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion graphics and AI video, take another look
- Material: to confirm
- Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.01) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Same flat vector avatar and cream background as shot_001; character identical in every frame (same line art, same hoodie), pose swaps only.
- [spideyyy-agent review] Cards are crisp vector UI: black 'the system' card, calendar card showing '3 months', growth-chart card - all drawn graphics with perfect geometry, no photographic texture.
- [spideyyy-agent review] Text is vector type with highlight-colour keyword swaps (THE SYSTEM in blue), no OCR garbling.
- Picture: The promise (2.8-13.7s): 'the system' black card centre-left, avatar reacts with hands on cheeks; calendar card ('3 months') and growth chart slide in; step labels '// 02 - the system' and '// 03 - early' top; ends on 'EARLY DAYS' growth chart with 'anni oka prompt nunchi' and a '1 PROMPT' stamp; the persistent 'THE SYSTEM - CARD No. 0002' checklist card sits bottom-right throughout.
- Text track (subtitle/bottom): word captions / voice+sfx / safe zone / self check
- Text track (subtitle/middle): THE SYSTEM / reels / EARLYDAYS / //ai-animated reels·adoption
- Text track (subtitle/middle): SYS / l/the system / the / //the system
- Text track (subtitle/middle): system / 6parts / I/today / //today
- Remake: 2D animation: make a character sheet to lock the style, then first/last-frame generation; for precise lip sync and motion, build an AE / Live2D / Spine project
  - First-frame image prompt: Flat 2D vector illustration, 9:16: warm cream background, cartoon bearded man in grey-brown hoodie with hands on cheeks in surprise, black rounded card reading 'the system', small checklist card bottom-right, bold black and blue typography, purple accents
  - Video prompt: Calendar card and growth-chart card slide in from the right, the avatar lowers his hands and points, keyword text highlights turn blue one by one

</details>

<details><summary>#3 00:13.733–00:16.600 · 2D animation + code / editor overlays (subtitles, title)</summary>

![shot_003](shots/shot_003.jpg)

- Probabilities: 2D animation 57%, code / template render 21%, 3D render 8%（fused_agent）
- ⚠️ To confirm: 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion graphics and AI video, take another look
- Material: to confirm
- Photographic texture: noise σ=0.93, 42 colours, 2% flat blocks
- Per-frame sharpness oscillates periodically (period 4 frames, correlation 0.54) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Crowd is a grid of identical faceless vector person icons - a drawn pictogram, not people, not AI faces.
- [spideyyy-agent review] Counter '0%' -> '1%' ticks up beside a phone mockup; the phone is a flat vector drawing.
- [spideyyy-agent review] Avatar pose swap (hand on chin -> pointing); no deformation or flicker across the 2.9s.
- Picture: Scarcity beat (13.7-16.6s): 'NOBODY KNOWS' keyword; a grid of identical faceless crowd icons fills the middle with a phone mockup; a small progress pill counts 0% to 1% ('idi possible ani kuda teliyadu' - hardly anyone even knows this is possible).
- Text track (subtitle/bottom): wordcaptions / voice+sfx / safezone / selfcheck
- Text track (subtitle/middle): NOBODYKNOWS / teliyadu. / FIRSCOME / 5/56
- Text track (subtitle/middle): // know it's possible / 0% / l/know it's possible / //know it's possible
- Text track (subtitle/middle): THESYSTEM·CARD / No.0002 / hookpatterns / zoom·whip·bounce
- Remake: 2D animation: make a character sheet to lock the style, then first/last-frame generation; for precise lip sync and motion, build an AE / Live2D / Spine project
  - First-frame image prompt: Flat 2D vector illustration, 9:16: warm cream background, grid of identical faceless grey person icons, a flat smartphone mockup top-right, bold text 'NOBODY KNOWS', small '0%' progress pill, cartoon bearded avatar bottom
  - Video prompt: The progress pill ticks from 0% to 1%, the avatar raises one finger

</details>

<details><summary>#4 00:16.600–00:27.967 · 2D animation + code / editor overlays (subtitles, title)</summary>

![shot_004](shots/shot_004.jpg)

- Probabilities: 2D animation 57%, code / template render 19%, 3D render 6%（fused_agent）
- ⚠️ To confirm: 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion graphics and AI video, take another look
- Material: to confirm
- OCR reads 5 lines of small text: the frame holds a UI / document screenshot
- Photographic texture: noise σ=0.87, 47 colours, 3% flat blocks
- Per-frame sharpness oscillates periodically (period None frames, correlation 0.00) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Seat-map graphic (rows of purple dots) and 'No. 0001 YOU' ticket are flat vector drawings, not a real venue.
- [spideyyy-agent review] 'AI SLOP' rubber-stamp and the 2x3 grid of blank ai_reel thumbnails are drawn UI; thumbnails are empty grey placeholders, not real video frames.
- [spideyyy-agent review] Avatar identical line art throughout; 'FIRST COME, FIRST SERVED' is a vector stamp that slams in.
- Picture: Urgency + contrast (16.6-28.0s): '// 05 - first come' with a seat-map graphic and 'No. 0001 YOU' ticket, 'FIRST COME, FIRST SERVED' stamp; then '// 06 - slop vs mine': a 2x3 grid of grey ai_reel thumbnails stamped diagonally 'AI SLOP' ('chusthe cheap ga kanipistayi'), contrasted with the creator's own phone mockup labelled 'MINE' and a black 'system' card.
- Text track (subtitle/bottom): 国 / word captions / pice+sfx / safezone
- Text track (subtitle/middle): FIRST COME / FIRSTCOME / AI / AI SLOP
- Text track (subtitle/middle): 26/56 / NOW SERVING / the AI reels market·live / 001
- Text track (subtitle/middle): TAKE A NUMBER / TAKEA NUHBER / TICKET / No.
- Remake: 2D animation: make a character sheet to lock the style, then first/last-frame generation; for precise lip sync and motion, build an AE / Live2D / Spine project
  - First-frame image prompt: Flat 2D vector illustration, 9:16: warm cream background, dark seat-map graphic of purple dots, purple ticket reading 'No. 0001 YOU', bold text 'FIRST COME, FIRST SERVED', cartoon bearded avatar pointing up
  - Video prompt: The 'FIRST COME, FIRST SERVED' stamp slams in with a pop, then the scene wipes to a grid of grey video thumbnails stamped 'AI SLOP'

</details>

<details><summary>#5 00:27.967–00:30.800 · 2D animation + code / editor overlays (subtitles, title); brings in real material (UI screenshot)</summary>

![shot_005](shots/shot_005.jpg)

- Probabilities: 2D animation 45%, code / template render 19%, screen recording / screenshot 16%（fused_agent）
- ⚠️ To confirm: 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion graphics and AI video, take another look
- Material: to confirm: UI screenshot
- OCR reads 5 lines of small text: the frame holds a UI / document screenshot
- Photographic texture: noise σ=0.92, 47 colours, 6% flat blocks
- [spideyyy-agent review] 'HOOK PATTERNS' rules card is a drawn checklist UI ('1 hook lands in < 1.5s, 2 a visual on every stressed word, 3 nothing still > 1.2s') with radio circles - vector graphics.
- [spideyyy-agent review] Four small phone thumbnails under the card look like real reel thumbnails (embedded screenshots, low detail at this size).
- [spideyyy-agent review] Avatar pose swaps (pointing -> hand on chin -> thumbs up); background unchanged flat cream.
- Picture: Step 1/6 hooks (28.0-30.8s): 'Viral reels study chesi teesina hook patterns' - a 'HOOK PATTERNS' card lists the three rules (hook lands in <1.5s; a visual on every stressed word; nothing still >1.2s) with four reel thumbnails beneath; avatar cycles poses.
- Text track (subtitle/bottom): wordcaptions / voice+sfx / safezone / selfcheck
- Text track (subtitle/middle): HOOKPATTERNS / patterns.md
- Text track (subtitle/middle): patterns.md / rules0/3 / hooklandsin≤1.5s / stop the scroll in the first beat
- Text track (subtitle/middle): avisualoneverystressedword / something moves when / nothing still> / REPOS
- Remake: 2D animation: make a character sheet to lock the style, then first/last-frame generation; for precise lip sync and motion, build an AE / Live2D / Spine project; real material the user must supply: UI screenshot (part of the frame)
  - First-frame image prompt: Flat 2D vector illustration, 9:16: warm cream background, white checklist card titled 'HOOK PATTERNS' with three numbered rules, four small phone thumbnails below it, bold text 'HOOK', cartoon bearded avatar bottom-right
  - Video prompt: Checklist rows tick in one by one, the avatar points up

</details>

<details><summary>#6 00:30.800–00:34.100 · 2D animation + code / editor overlays (subtitles, title)</summary>

![shot_006](shots/shot_006.jpg)

- Probabilities: 2D animation 47%, code / template render 32%, 3D render 8%（fused_agent）
- ⚠️ To confirm: 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion graphics and AI video, take another look
- Material: to confirm
- Per-frame sharpness oscillates periodically (period None frames, correlation 0.00) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] The three panels are easing-curve graphs (Zoom kick / Whip pan / Bounce) with drawn bezier curves and dials - pure vector motion-graphics, no 3D geometry or material.
- [spideyyy-agent review] Avatar is the same flat vector character; the 'ZOOM KICKS' title and step tag 'STEP 2/6' are vector type.
- [spideyyy-agent review] Panel slides in with a horizontal blur whip (motion blur is a post effect, not camera motion).
- Picture: Step 2/6 motion (30.8-34.1s): 'Prathi cut ki zoom kicks, smooth bounce motion' - a dark card holds three easing-curve panels (Zoom kick, Whip pan, Bounce) with curve graphs and dials; avatar reacts hands-on-cheeks then points.
- Text track (subtitle/bottom): wordcaptions / voice+sfx / safe zone / selfcheck
- Text track (subtitle/middle): ZOOM KICKS / THE SYSTEM / motion / THE SYSTEM ·motion
- Text track (subtitle/middle): motion.py / THE SYSTEM·motion / Zoomkick / 02Whippan
- Text track (subtitle/middle): THE SYSTEN·CARD / No.0082 / hookpatterns / zoom·whip·bounce
- Remake: 2D animation: make a character sheet to lock the style, then first/last-frame generation; for precise lip sync and motion, build an AE / Live2D / Spine project
  - First-frame image prompt: Flat 2D vector illustration, 9:16: warm cream background, dark rounded card with three white panels showing easing curves labelled 'Zoom kick', 'Whip pan', 'Bounce', bold text 'ZOOM KICKS', cartoon bearded avatar below
  - Video prompt: The three curve panels slide in from the right with a whip blur, the avatar points up

</details>

<details><summary>#7 00:34.100–00:41.500 · AI-generated video + code / editor overlays (subtitles, title)</summary>

![shot_007](shots/shot_007.jpg)

- Probabilities: AI-generated video 33%, 3D render 22%, screen recording / screenshot 20%（fused_agent）
- ⚠️ To confirm: AI or live action, to confirm: only a sharpness rhythm, no duplicate frames (re-encodes leave it too) and no AIGC label, needs an image reader
- Text on objects in the scene (not subtitles): wordcaptions, voice+sfx, safezone, THESYSTEN·CARD, No.0882, hookpatterns
- Material: AI-generated
- OCR reads 5 lines of small text: the frame holds a UI / document screenshot
- Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.07) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Caption-editor UI and the waveform + CUT/SPEED/LOUD/PEAK knob panel are drawn interface mocks (flat vector, 'ElevenLabs' pill, Instagram loudness dial at -20) - not a real app screen recording: no OS chrome, no cursor, keyboard/dials are illustrations.
- [spideyyy-agent review] Two distinct steps share this shot: step 3 word captions (~34-38.5s) then step 4 voice+SFX (~38.5-41.5s), joined by a whip-pan - the tool merged them.
- [spideyyy-agent review] Avatar pose swaps only; no deformation.
- [spideyyy-agent review] Tie broken on second look: the drawn UI-mock cards dominate the frame; small chance the caption-timeline panel is a real editor screenshot (0.10).
- [spideyyy-agent review] This shot looks like several cuts merged; suggest splitting at 00:38.500 (2D animation→2D animation): One continuous avatar scene but two different graphic cards: step 3 word-captions editor (~34-38.5s) whip-pans into step 4 voice+SFX knob panel (~38.5-41.5s).
- Picture: Steps 3-4/6 captions + audio (34.1-41.5s): first 'WORD CAPTIONS' - a caption-editor mock with a purple audio waveform ('Prathi word ki time chesina keyword cheppakamunde'); whip-pan to 'VOICE + SFX' - a waveform card with CUT / SPEED / LOUD / PEAK knobs, an ElevenLabs pill and an Instagram loudness dial at -20 ('ElevenLabs voice, sound effects, Instagram ki set chesina loudness').
- Camera / lighting: medium close-up; fixed camera (tripod / mount / on the desk); backlit / background brighter than subject; key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.2:1 (0.3 stops); medium-soft
- Text track (subtitle/bottom): wordcaptions / voice+sfx / safezone / selfcheck
- Text track (subtitle/middle): captions, / WORD CAPTIONS / effects / VOICE
- Text track (subtitle/middle): //preview / 1.0x / word / I/ preview
- Text track (subtitle/middle): I/caption timeline / 00:00.66 / prathi / word
- Remake: Source is AI-generated: use the shot's first and last frames for first/last-frame generation to closely match composition and motion; to change the subject, edit the first frame with an image model first
  - First-frame image prompt: Flat 2D vector illustration, 9:16: warm cream background, dark caption-editor window with purple waveform, bold text 'WORD CAPTIONS', cartoon bearded avatar bottom, small checklist card
  - Video prompt: The caption editor slides in, then whip-pans to a knob panel (CUT, SPEED, LOUD, PEAK) with a waveform on top

</details>

<details><summary>#8 00:41.500–00:44.700 · 2D animation + code / editor overlays (subtitles, title)</summary>

![shot_008](shots/shot_008.jpg)

- Probabilities: 2D animation 53%, code / template render 23%, 3D render 7%（fused_agent）
- ⚠️ To confirm: 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion graphics and AI video, take another look
- Material: to confirm
- Photographic texture: noise σ=1.03, 56 colours, 2% flat blocks
- Per-frame sharpness oscillates periodically (period 6 frames, correlation 0.14) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Phone mockup with a dashed green safe-zone frame and callout tags ('top bar x', 'buttons x', 'caption x', 'nothing covered') is a drawn diagram, not a real phone screen.
- [spideyyy-agent review] 'SAFE' rubber stamp slams in at the end; avatar pose swaps; flat cream background throughout.
- Picture: Step 5/6 safe zone (41.5-44.7s): 'Instagram buttons, caption emi cover cheyyakunda safe-zone check' - a phone mockup inside a dashed safe-zone frame with callouts for top bar, buttons and caption, ending on a 'nothing covered' tag and a 'SAFE' stamp.
- Text track (subtitle/bottom): wordcap / voice+ / safe zone / selfcheck
- Text track (subtitle/middle): SAFEZONE /  Reels  / SAFE ZONE / Reels
- Text track (subtitle/middle): Clauc / THESYSTEM·CARD / @dan.ai.telugu / Claude tho reels elachey...
- Text track (subtitle/middle): hookpattern / zoom.whip / hook patterns / zoom·whip·bounce
- Remake: 2D animation: make a character sheet to lock the style, then first/last-frame generation; for precise lip sync and motion, build an AE / Live2D / Spine project
  - First-frame image prompt: Flat 2D vector illustration, 9:16: warm cream background, smartphone mockup inside a dashed green safe-zone rectangle, small callout tags 'top bar', 'buttons', 'caption', bold text 'SAFE ZONE', cartoon bearded avatar bottom
  - Video prompt: Callout tags pop in one by one around the phone, then a 'SAFE' stamp slams onto the frame

</details>

<details><summary>#9 00:44.700–00:48.500 · 2D animation + code / editor overlays (subtitles, styled text)</summary>

![shot_009](shots/shot_009.jpg)

- Probabilities: 2D animation 50%, code / template render 26%, 3D render 8%（fused_agent）
- ⚠️ To confirm: 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion graphics and AI video, take another look
- Material: to confirm
- Per-frame sharpness oscillates periodically (period 4 frames, correlation 0.10) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Filmstrip graphic with tiny frame thumbnails, an eye icon, a phone icon and a score pill counting 3.8 -> 7.5 are all flat vector drawings.
- [spideyyy-agent review] 'weak moments fix' and 'zoom kick' / 'whip pan' annotation tags are vector labels.
- [spideyyy-agent review] Avatar pose swaps (thinking -> hands on cheeks -> pointing); no flicker or deformation.
- Picture: Step 6/6 self check (44.7-48.5s): 'Inka reel nenu choose mundu, Claude frames check chesi weak moments fix chestundi' - a filmstrip of frame thumbnails with a score pill climbing 3.8/10 to 7.5/10, an eye icon, and 'whip pan' / 'zoom kick' fix tags; avatar reacts with hands on cheeks.
- Text track (subtitle/middle): mundu / SELF CHECK / 6 / SELFCHECK
- Text track (subtitle/middle): //motion score / 3.8 / /10 / LOW
- Text track (subtitle/middle): INREVIEW / 1/you / l/you / llyou
- Text track (title/top): //12-inside·self check / STEP.6/6 / Inka / a reelnenu choose
- Remake: 2D animation: make a character sheet to lock the style, then first/last-frame generation; for precise lip sync and motion, build an AE / Live2D / Spine project
  - First-frame image prompt: Flat 2D vector illustration, 9:16: warm cream background, black filmstrip with small frame thumbnails, score pill reading '3.8/10', eye icon, bold text 'SELF CHECK', cartoon bearded avatar bottom
  - Video prompt: The score pill ticks up from 3.8 to 7.5, fix tags pop onto the filmstrip, the avatar puts hands on cheeks

</details>

<details><summary>#10 00:48.500–00:48.633 · code / template render</summary>

![shot_010](shots/shot_010.jpg)

- Probabilities: code / template render 72%, static hold 23%, screen recording / screenshot 4%（fused_agent）
- Material: rendered by the creator
- Picture is almost entirely still: 100% of adjacent frames are pixel-identical, first-to-last frame difference 0.00
- Rendered texture: 100% flat colour blocks, 95% of pixels use only 1 colours, 0% axis-aligned edges
- [spideyyy-agent review] Four frames, 0.133s, 100% pixel-identical black frames - a hard black flash used as a transition beat, not a shot with content.
- [spideyyy-agent review] Tool measured 100% flat colour blocks, 1 colour in palette.
- Picture: Black flash transition (48.5-48.63s): a 4-frame black cut separating the self-check step from the 'one line' Claude Code beat - a hard beat, not a scene.
- Text track (text in the picture/bottom): Word captions / voice+Sfx / 口 / sefeeore
- Text track (text in the picture/middle): ONE
- Text track (text in the picture/middle): 米 / Whatchoud wo buid
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#11 00:48.633–00:52.533 · screen recording / screenshot; brings in real material (screen recording, UI screenshot)</summary>

![shot_011](shots/shot_011.jpg)

- Probabilities: screen recording / screenshot 31%, AI-generated video 29%, 3D render 16%（fused_agent）
- Material: the user's real material: screen recording, UI screenshot
  - UI screenshot: a light UI panel holding 8 text items (8 of them small type)
- OCR reads 6 lines of small text: the frame holds a UI / document screenshot
- Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.36) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] The Claude Code terminal is a designed mock: dark window with 'make a reel about my system' prompt and a script/voice/animation/render checklist ticking 'done', sitting above a drawn keyboard - a keyboard drawn in flat vector is not a screen recording.
- [spideyyy-agent review] Opens with a halftone dot-grid wipe (visible in the first frame) - a graphic transition, not a screen capture artefact.
- [spideyyy-agent review] Avatar pose swaps (arms raised in celebration); flat cream background.
- [spideyyy-agent review] Strengthened: the drawn keyboard and halftone wipe prove a designed graphic; a real screen recording would show OS chrome and a cursor.
- Picture: One line (48.63-52.53s): halftone dot wipe into '// 13 - one line' - a Claude Code terminal mock ('script, voice, animation, render, motham' - everything from one line) with the checklist ticking done above a drawn keyboard; avatar celebrates with both arms up.
- Text track (text in the picture/bottom): word captions / voice+sfx / safezone / selfcheck
- Text track (text in the picture/middle): ONE LINE / Claude Code / ~/reels / /reels
- Text track (text in the picture/middle): What should we build? / script·done / voice·done / animation·done
- Text track (text in the picture/middle): make a reel about / make a reel about my system / 1linet / make a reelabout my system
- Remake: Screen recording / screenshot: rebuild from a real screen recording or web screenshot; real material the user must supply: screen recording (whole frame), UI screenshot (part of the frame x5% y64% w32% h16%)

</details>

<details><summary>#12 00:52.533–00:55.467 · 2D animation + code / editor overlays (subtitles, title, styled text); brings in real material (UI screenshot)</summary>

![shot_012](shots/shot_012.jpg)

- Probabilities: 2D animation 52%, code / template render 14%, screen recording / screenshot 12%（fused_agent）
- ⚠️ To confirm: 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion graphics and AI video, take another look
- Material: to confirm: UI screenshot
- Photographic texture: noise σ=0.80, 45 colours, 6% flat blocks
- Per-frame sharpness oscillates periodically (period 6 frames, correlation 0.27) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Same real Instagram reel screenshots as shot_001 (the '@dan.ai.telugu - how I make reels' reel card), now with a second views card counting 148K -> 189K -> 193K and a '193K -> 2L' stamp.
- [spideyyy-agent review] Avatar and cream background are the same flat vector art; 'SAME SYSTEM' keyword is vector type.
- Picture: Proof, repeated (52.53-55.47s): 'Ide system tho na reel 2 lakh views ki veltondi' - the same reel screenshots return with the views counter climbing 148K to 189K to 193K, ending on a '193K -> 2L' stamp; avatar celebrates.
- Text track (subtitle/bottom): wordcaptions / voice+sfx / safezone / selfcheck
- Text track (subtitle/middle): SAME SYSTEM / SAMESYSTEM / Reels
- Text track (subtitle/middle): Reels / same system·this reel / chestaro evvaru / chupinchatledu.
- Text track (subtitle/middle): 118K / NOBODY SHOWSYOU / 162K / 184K
- Remake: 2D animation: make a character sheet to lock the style, then first/last-frame generation; for precise lip sync and motion, build an AE / Live2D / Spine project; real material the user must supply: UI screenshot (part of the frame)
  - First-frame image prompt: Flat 2D vector illustration, 9:16: warm cream background, two dark Instagram reel screenshots, a views card counting up, bold text 'SAME SYSTEM', cartoon bearded avatar celebrating below
  - Video prompt: The views counter ticks 148K to 189K to 193K, a '193K to 2L' stamp slams in

</details>

<details><summary>#13 00:55.467–01:01.700 · code / template render; brings in real material (screen recording)</summary>

![shot_013](shots/shot_013.jpg)

- Probabilities: code / template render 59%, 2D animation 24%, 3D render 5%（fused_agent）
- Material: mixed (includes real material): screen recording
  - screen recording: a light UI panel holding 7 text items (7 of them small type)
- The picture is large saturated colour fields with almost no material texture (10% fine-texture pixels; footage, AI and 3D renders keep fabric / skin / noise texture): vector / gradient graphics drawn by code
- Rendered texture: 11% flat colour blocks, 95% of pixels use only 66 colours, 30% axis-aligned edges
- Per-frame sharpness oscillates periodically (period 6 frames, correlation 0.20) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Full-frame flat purple background (#8B7CFF-ish) - a solid vector colour field, 30% axis-aligned edges, 66 colours in palette; no photographic texture.
- [spideyyy-agent review] S-K-I-L-L letter tiles, the comments mock (three 'SKILL' comments) and the dan.ai.telugu follow card (Follow -> Following toggle with cursor) are all drawn UI mocks.
- [spideyyy-agent review] Avatar is the same flat vector character, small, bottom-left.
- Picture: CTA end card (55.47-61.7s): purple stage - 'Ee system kavala? COMMENT SKILL' with S-K-I-L-L letter tiles popping in and a comments mock filling with 'SKILL' comments; then 'Inka ilaanti AI tips kosam Dan AI Telugu ni follow cheyyandi' - a follow card for dan.ai.telugu ('Explore AI with rare skills') with the Follow button flipping to Following.
- Text track (text in the picture/bottom): word captions / voice+sfx / safezone / selfcheck
- Text track (text in the picture/middle): COMMENT SKILL / cheyyandi / COMMENTSKILL / FOLLOW CHEYYANDI
- Text track (text in the picture/middle): K / Comments / S / DMl
- Text track (text in the picture/middle): Ad / comment / Add a comment... sKILL / user_k...
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed; real material the user must supply: screen recording (part of the frame x8% y32% w78% h26%)

</details>

### Notes

- Deterministic forensics is reliable on motion, whole-frame pan/zoom, rendered texture and 24→30 fps conversion; telling live action from AI from 3D relies on the VLM and human review.
- Platform transcoding usually strips metadata; missing metadata proves nothing.
- The full data is in `breakdown.json`; agents read the compact view with `rea-video summary`.

---

## Reviewer addendum (spideyyy-agent, visual review of 13/13 shots, 2026-11-08)

### Single biggest strength: PACING

One pick, with evidence: this video never lets a frame sit still. Its own rule card (shot #5, 28–31s, "HOOK PATTERNS") states the discipline out loud — **"hook lands in < 1.5 s; a visual on every stressed word; nothing still > 1.2 s"** — and the whole 61.7 s obeys it. Measured: **75 SFX hits** (34 ding, 26 pop, 11 whoosh, 3 hit, 1 click ≈ 1.2 hits/second), **255 subtitle lines + 181 text labels**, counters ticking (145K→191K→193K), stamps slamming ("AI SLOP" 24s, "FIRST COME, FIRST SERVED" 20.5s, "193K → 2L" 55s), whip-pan / circle-wipe / halftone-dot transitions between beats, and 16 numbered beats (`//01`–`//16`) in 61.7 s — one beat every ~3.9 s, with a keyword swap, card slide-in or counter tick inside every beat. The tool counts only 13 shots / 11.7 cuts per minute, but the *felt* pace is a visual change every ~1 second. The hook (proof in the first 3 s) is a close second; pacing is what keeps the viewer for the other 59 s. Copy rule: **a visual change at least every 1.2 s, an SFX hit on every text/card entrance, a new beat every ~4 s.**

### Structure / arc (seconds)

| Time | Beat | What happens |
|---|---|---|
| 0.0–2.8 | //01 the reel — HOOK / proof | "Na recent reel ki almost 2 lakh views vachayi" + real Instagram insights screenshots, counter 145K→191K |
| 2.8–13.7 | //02 the system + //03 early | "I'll give you the exact system" black card; calendar "3 months"; "early TikTok laantivi" growth chart, "1 PROMPT" stamp |
| 13.7–16.6 | //04 who knows — scarcity | "Kaani inka chala mandiki idi possible ani kuda teliyadu" — crowd icons, counter 0%→1% |
| 16.6–21.8 | //05 first come — urgency | Seat map, "No. 0001 YOU" ticket, "FIRST COME, FIRST SERVED" stamp |
| 21.8–28.0 | //06 slop vs mine — contrast | Grid of grey ai_reel thumbnails stamped "AI SLOP" vs creator's own phone ("MINE") + system card |
| 28.0–30.8 | //07 inside · hooks — STEP 1/6 | HOOK PATTERNS rule card (the video's own spec, see pacing) |
| 30.8–34.1 | //08 inside · motion — STEP 2/6 | ZOOM KICKS easing-curve panels (Zoom kick / Whip pan / Bounce) |
| 34.1–38.5 | //09 inside · captions — STEP 3/6 | WORD CAPTIONS editor mock |
| 38.5–41.5 | //10 inside · audio — STEP 4/6 | VOICE + SFX: waveform, CUT/SPEED/LOUD/PEAK knobs, ElevenLabs pill, Instagram loudness −20 |
| 41.5–44.7 | //11 inside · safe zone — STEP 5/6 | SAFE ZONE phone mock, dashed frame, "nothing covered" callouts, SAFE stamp |
| 44.7–48.5 | //12 inside · self check — STEP 6/6 | SELF CHECK filmstrip, score 3.8→7.5, "weak moments fix" tags |
| 48.5–48.6 | black flash (4 frames) | Hard beat / transition |
| 48.6–52.5 | //13 one line | Claude Code terminal mock, script/voice/animation/render checklist ticks "done", drawn keyboard |
| 52.5–55.5 | //14 the proof (repeat) | Same reel screenshots, counter 148K→189K→193K, "193K → 2L" stamp |
| 55.5–58.3 | //15 get the system — CTA | Purple stage, "Ee system kavala? COMMENT SKILL", S-K-I-L-L tiles, comments mock fills with SKILL |
| 58.3–61.7 | //16 follow — CTA 2 | Follow card: dan.ai.telugu, "Explore AI with rare skills", Follow → Following |

Arc shape: **proof → promise → scarcity → urgency → contrast → 6-step system → one-line payoff → proof repeated → CTA → follow**. Proof sandwiches the pitch (opens and closes on real view counts).

### Transcript (Whisper tiny on stems/original.wav, corrected against on-screen text)

Whisper's language detection said English (prob 1.0); the voice is Telugu-English code-mix. Garbled readings corrected openly: "11 labs" = **ElevenLabs**; "A line in the Claude code" = **"Oka line lo Claude Code"** (everything in one line of Claude Code); "I'll send you a skill" at 55.5 s = on-screen **"SKILL ani comment cheyyandi"** (comment the word SKILL). Timings are Whisper's, ±0.3 s.

- 0.0–2.4 "Na recent reel ki almost 2 lakh views vachayi." (My recent reel got almost 2 lakh views.)
- 2.5–4.3 "I'll give you the exact system that I've been following."
- 4.7–6.5 "Because, in 3 months, everyone will do the same."
- 7.1–13.5 "Now, these AI animated reels — early TikTok laantivi — real motion graphics, voiceover, captions, all from one prompt."
- 13.8–19.7 "But, not many people know that this is possible. This space will fill up very quickly. The people who start first will take the audience."
- 20.3–21.5 "First come, first served."
- 21.8–27.6 "But, if you see a lot of AI reels, chusthe cheap ga kanipistayi. It won't be like mine. Because, this is not a prompt, it's a full system."
- 27.6–34.0 "Viral reels study chesi teesina hook patterns, pacing rules, every cut ki zoom kicks, whip pans, smooth bounce motion."
- 34.1–37.3 "Prathi word ki time chesina captions — the key word will be on the screen."
- 37.9–41.2 "ElevenLabs voice, sound effects, Instagram ki set chesina loudness."
- 41.5–44.8 "Instagram buttons, caption emi cover cheyyakunda safe-zone check."
- 44.8–47.9 "Inka reel nenu choose mundu, Claude frames check chesi weak moments fix chestundi."
- 48.5–52.4 "Oka line lo Claude Code. Script, voice, animation, render — motham." (Everything in one line of Claude Code.)
- 52.6–54.5 "Ide system tho na reel 2 lakh views ki veltondi." (With this same system my reel will reach 2 lakh views.)
- 55.0–56.3 "Ee system kavala? SKILL ani comment cheyyandi." (Do you want this system? Comment SKILL.)
- 57.6–60.1 "Inka ilaanti AI tips kosam Dan AI Telugu ni follow cheyyandi." (For more AI tips like this, follow Dan AI Telugu.)

### Build rules (concrete numbers for the remake)

- **Format:** 9:16, 720×1280, 30 fps, 61.7 s. No camera anywhere: flat 2D vector motion graphics + real screenshots, built in an editor (After Effects / CapCut-style).
- **Layout (every beat, same grid):** top-left small caption line (`//NN - slug` + `STEP n/6` top-right); giant keyword centre-left; graphic card centre; avatar host bottom-centre; persistent "THE SYSTEM · CARD No. 0002" checklist bottom-right (hook patterns / zoom·whip·bounce / word captions / voice+sfx / safe zone / self check).
- **Typography (as % of 1280 px frame height):** top caption line ~1.8–2.3% (~23–29 px), grey with the spoken keyword in black italic; step titles (HOOK PATTERNS, ZOOM KICKS, WORD CAPTIONS, VOICE + SFX, SAFE ZONE, SELF CHECK, SAME SYSTEM) ~3.2% (~41 px), blue fill with black highlight; giant keyword (THE / NOBODY / FIRST / HOOK / ZOOM / WORD / SAFE / SELF / SAME) ~3.5–4% (visual estimate — OCR merges these into multi-line blocks); view counters 5.9–6.2% (~76–79 px) white on black; stamps: "AI SLOP" 8.4% (~108 px), "FIRST COME, FIRST SERVED" 5.3% (~67 px), "193K → 2L" 6.1% (~78 px); checklist card text ~1.9–2.2% (~24–28 px). Subtitle median 2.81% is inflated by multi-line OCR blocks — single lines are ~1.9%.
- **Caption system:** two layers. (1) Top line = the full spoken line, grey, with the currently-spoken word(s) highlighted black/italic, changing as the voice speaks (word-timed). (2) Giant keyword below it in black, the key word in blue/purple. Entrance: mostly hard cut (263 of 445 text entrances), fade 40, scale-pop 21, slide 18, type-on/reveal 15. Max ~2 lines per caption block; keywords change colour exactly on the spoken word.
- **Cut pacing:** tool count 13 shots / 11.7 cuts per min / 4.75 s average is misleading — the real pace is a visual change every ~1–1.5 s (the video's own rule: nothing still > 1.2 s) and a new numbered beat every ~3.9 s. Transitions: hard cuts mostly, plus a purple circle wipe (~2.7 s), whip-pans with motion blur (~34 s, ~38.5 s), a halftone-dot wipe (~48.6 s), and a 4-frame black flash (48.5 s).
- **Avatar:** one consistent flat-vector cartoon host (curly black hair, full beard + moustache, thick black outline, grey-brown hoodie). Poses swap discretely (pointing, hands on cheeks, thumbs up, arms raised) — no lip-sync, no walk cycle, no deformation. Whether the character art itself is AI-generated or hand-illustrated is **undecidable from the frames** (perfectly consistent line art, no flicker either way) — to confirm with the creator.
- **Colour grade:** warm cream base (~#E8E2D4), low saturation, neutral contrast; purple (~#7B61FF) + blue accents; black text; final 6 s switch to a solid flat purple stage (~#8B7CFF). No real lighting (flat illustration, even fill, soft drawn drop shadow under the avatar only).
- **Audio / voice:** male voice, Indian English + Telugu code-mix, f0 median 162.7 Hz, 60% of duration; the video itself says ElevenLabs TTS — treat as AI voice. Mix RMS −16.9 dBFS, peak 0.0 dBFS, silence 3.9%.
- **Music:** a quiet bed IS present (the tool's detector said "no music", but stem separation found a music stem at −25.4 dBFS, ~8.5 dB under the voice, continuous at ~−31 dBFS in voice gaps). BPM ~135–140 (weak: autocorrelation plateau 134–139, could be the SFX pop rate rather than a beat — to confirm); key leaning D minor / F major (chroma correlation r 0.57–0.67, weak-moderate). No section changes detected. Use a quiet, unobtrusive bed ~8–9 dB under the voice; do not copy a BPM/key as fact.
- **SFX: 75 hits** — 34 ding, 26 pop, 11 whoosh, 3 hit, 1 click. 69 land on text/sticker pops (35 on subtitle-in, 32 on label-in, 2 on counter-in, 1 on a cut). Rule: **every card/text entrance gets a pop or ding; every scene change gets a whoosh; stamps get a hit.**
- **Real material (must be sourced as files, never generated):** Instagram insights/reel screenshots of @dan.ai.telugu (shots 1, 12) — the only real footage in the video. Everything else is drawn: avatar, cards, phone/terminal/knob mocks, stamps, counters.
- **The video's own stated rules (from its STEP 1 card, 28–31 s) — adopt as our spec:** hook lands in < 1.5 s; a visual on every stressed word; nothing still > 1.2 s.

### Reviewer dissent vs the tool's fused verdict (my judgement, not the tool's)

- **Tool verdict:** 2D animation 71% + AI video 12% + code/template 10% + screen recording 6% (confidence 0.391 → 0.649 after review). I agree with the 2D-animation majority.
- **Shot #7 (34.1–41.5 s, word captions + voice/SFX):** the tool keeps it AI video (33%). I judge it **code_render / motion graphics** — the caption-editor UI and the waveform + CUT/SPEED/LOUD/PEAK knob panel are drawn interface mocks (flat vector, ElevenLabs pill, Instagram −20 loudness dial, no OS chrome, no cursor). My 50/50 tie in the first review round did not overturn the tool label, and a second apply-review pass did not re-fuse it. My judgement stands: not AI video.
- **Shot #11 (48.6–52.5 s, Claude Code terminal):** the tool keeps it screen_capture (31%). I judge it **code_render** — the terminal is a designed mock above a *drawn* keyboard (flat vector keys), opening with a halftone-dot wipe; a real screen recording would show OS chrome and a cursor.
- **Shot #10 (48.5–48.63 s):** a 4-frame black flash — a transition beat, not a shot; the tool's code_render label is fine.
- **"AI video" as a category:** no shot in this video shows AI-video artefacts (no morphing, no texture boiling, no hand/face deformation, no garbled text). The avatar's base art may be AI-*generated imagery* (to confirm), but the *motion* is editor keyframes on flat art, not AI video generation. If the avatar art is AI-generated, the honest label for the picture is "AI image + 2D motion", not "AI video".
- **Sticker_01 (15.4–16.2 s):** not a sticker — a close-up crop of the avatar's chin and raised hand during a zoom. No pasted stickers/GIFs anywhere in the video.

### Uncertainty and provenance

- **rea-video ran, with a workaround:** the first two full `decompose` runs died silently at stem separation (process ended after "separating stems", exit 0, no breakdown.json — almost certainly OOM: 5 sibling rea-video jobs were running concurrently on an 8 GB machine). The third run with `--no-stems` completed in 1671 s. Stems were then extracted separately with `rea-video stems` (succeeded once the machine was quiet) and the nested `stems/stems/` output was flattened into `stems/` (original.wav, vocals.wav, music.wav).
- **Tools-only mode throughout:** no VLM, no API keys, no money spent. Confidence 0.391 → 0.649 after visual review of 13/13 shots (9 relabelled ai_video/cg_3d → anim_2d).
- **Over-segmentation note:** the tool's 13 shots are real structural beats here (not flash-frame splits) except shot #7, which merges two steps (captions → audio) across a whip-pan at ~38.5 s — split suggested in review_answers.json.
- **Music BPM/key:** weak estimates from the separated stem (see above); the tool's own music detector returned "no music". Do not present 135–140 BPM or D minor as verified facts.
- **Avatar art origin:** AI-generated vs hand-illustrated is undecidable from pixels — stated as "to confirm", not a verdict.
- **Working files kept in this folder:** `fill_review.py` (review-answers builder), `bpm_key.py` (BPM/key estimator), `manual-transcript.txt` (Whisper tiny transcript with timings).
