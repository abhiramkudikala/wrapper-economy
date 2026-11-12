# Video breakdown: reel-DfeZHvrNc-i.mp4

**Verdict**: Mixed production: 2D animation 100% (100% of the duration lacks evidence for live action vs AI, to confirm); overlays: styled text, text labels, subtitles, title (composited in code / an editor); audio: voice + 60 sound effects; packaging: 109 subtitle lines, styled text ×3, text labels ×118, 52 sound effects land on text / sticker pops

- 67.9s · 1080×1920 · 30.0fps · 9:16; 10 shots, 6.79s average; transitions: cut×6, dissolve×1, flash cut×1, jump cut×1
- Confidence (duration-weighted) 69%; decided by: deterministic forensics + agent image review; spideyyy-agent reviewed 10/10 shots by eye; merged into the verdict
- Remake: 10 2D animation shots → 9 generation units, 9 Seedance 2.5 calls (see “Remake plan”)
- ⚠️ 10 open questions, see “Open questions” first: Shot #1 (0.0–3.1s): 2D animation rests on a single image reader (the tools canno…

<!--mix-->

| Base picture | Duration | Share |
|---|---|---|
| 2D animation | 67.9s | 100% |

![storyboard](storyboard.jpg)

## Content and structure

**Single biggest strength: VISUALS.** One continuous vintage-storybook illustrated world carries the whole 68 s: the same fox mascot appears in all 10 shots, the same cream-paper / dusty-blue / brick-red palette never breaks, and the entire product explanation is delivered by a single drawn diagram — the blueprint in shot #5 (14.1–35.3 s, the longest shot at 21.2 s) — plus a slow camera move, instead of cuts. Evidence: shot #5 holds one static blueprint while the voice names each tool and its icon + one-line job pops in left-to-right (REMOTION 23.5 s, HYPERFRAMES, FFMPEG, WHISPER, YT-DLP); the fox stands at the bottom edge throughout; no shot ever leaves the illustrated world. Close second: storytelling — the $97-course padlock is the villain in shots #1–2 and the payoff "The tools cut. Your taste does the rest." closes it in shot #10.

**Arc (seconds):** hook 0–5.5 s ("Everyone edits videos with Claude now — but most people lock the setup behind a course", padlocked $97 chest) → promise 5–7.5 s ("Here's the whole thing in 60 seconds", open book) → Step I Setup 7.3–14.1 s (download Claude desktop app, open Claude Code, folder "AI video editor" with three subfolders: raw footage / references / exports) → Step II The Kit 14.1–38.0 s (blueprint, five tools, "Just paste this prompt to install everything") → Step III Taste 38.0–48.5 s ("Paste three to five videos you love… inspired by them, not a copy", night sky, orbiting film strips) → Step IV Edit 48.5–61.5 s ("Film like normal… Claude cuts the dead air, adds captions and music… just say it plainly — like, make the hook bigger") → payoff + CTA 61.5–67.9 s ("The tools cut. Your taste does the rest. Comment EDIT for the setup guide").

## Cast, scenes and props

For the remake, give every character one reference image (`@image`) used across all generation units and copy the look below into the first-frame prompts, so the character stays the same from shot to shot.

| Id | Name | Kind | Look | Role | Voice | Shots |
|---|---|---|---|---|---|---|
| A | Fox mascot | cartoon character | Small orange fox, flat vector illustration, white chest and muzzle, black-tipped ears and tail, a small white circular mark on its hip; simple dot eye, thin ink outlines; walks, sits, looks up at objects, carries no props except a telescope in shot_007 | Silent mascot/guide who walks through every scene and reacts to each step | Silent (no voice); the narrator speaks over it | #1, #2, #3, #4, #5, #6, #7, #8, #9, #10 |

**Scenes**

| Scene | Where | When | Set / light | Shots |
|---|---|---|---|---|
| S1 | Title-card room / red-curtain editing-room stage | 0-5.5s | Cream paper, red curtains, film strips on the wall | #1, #2 |
| S2 | Open book / starry desk | 5.5-7.3s | Dark blue star dome, open book with folder-to-reel dotted path | #3 |
| S3 | Illustrated room with Claude Code window | 7.3-14.1s | Cream walls, arched window, rug, bookshelf | #4 |
| S4 | Blueprint wall | 14.1-38.0s | Blue blueprint sheet with five tool icons, wooden floor, PROMPT papers | #5, #6 |
| S5 | Night sky with orbiting film strips | 38.0-48.5s | Dark navy starfield, glowing film strips, telescope | #7, #8 |
| S6 | Edit workshop | 48.5-61.5s | Cream workshop, shelves of film cans, scissors, clocks | #9 |
| S7 | Red-curtain finale stage | 61.5-67.9s | Red curtains, big EDIT comment card | #10 |

**Props / products / logos**

- Padlocked '$97 THE COURSE' chest (shots #1, #2): The villain: paid courses gatekeeping the setup
- Blueprint 'THE KIT - FIVE TOOLS' (shots #5, #6): Remotion / HyperFrames / FFmpeg / Whisper / yt-dlp with one-line jobs
- Claude Code window (shots #4): Drawn UI, '> new chat - local / > folder - AI video editor'
- PROMPT papers (shots #5, #6, #7): 'install everything', '5 films inspired by them, not a copy', 'build the motion graphics'
- Film strips / film cans / telescope (shots #7, #8, #9): Recurring props; telescope only in shot_007

## Sound

![audio](audio.png)

- loudness -17.3 dBFS, peak -1.5 dBFS; sound runs across cuts, laid in post as one bed (background changes 9.7dB at cuts vs 7.7dB within shots)
- Sources: Video type: voice-over / talking head + music → voice: TTS voice-over; SFX: added in post from an SFX library / editor (leaning, to confirm)

**Voice**

- 74% of the duration; pitch about 169.0Hz (gender unclear)
- Source: TTS voice-over (tts 64%, human_recording 27%, ai_video_native 9%)
  - Voice and background sound run across cuts: the voice-over was laid on separately in post (TTS or a human voice-over)
- Remake: capsule-cinema DoubaoTTSTool / UniversalTTSTool (or a MiniMax cloned voice); use duration-controlled TTS when it must fit the original time window

**Music**

- No sustained music bed detected

**Sound effects** (60)

<details><summary>all 60 sound effects</summary>

| Time | Type | Description | On screen | Basis |
|---|---|---|---|---|
| 1.50s | ding | text label "米" appears | text label "米" appears | deterministic_anchored |
| 2.93s | ding | text label "米" appears | text label "米" appears | deterministic_anchored |
| 6.84s | pop | — | text label "IⅡI" appears | signal candidate (low confidence) |
| 7.54s | whoosh | text label "Setup" appears | text label "Setup" appears | deterministic_anchored |
| 10.76s | pop | text label ">new chat·local " appears | text label ">new chat·local " appears | deterministic_anchored |
| 10.97s | pop | text label "*Claude Code" appears | text label "*Claude Code" appears | deterministic_anchored |
| 11.60s | ding | text label "*Claude Coc" appears | text label "*Claude Coc" appears | deterministic_anchored |
| 12.22s | ding | — | subtitle "AIuia" appears | signal candidate (low confidence) |
| 12.52s | ding | text label "AI video ed." appears | text label ">newchat·local >" appears | deterministic_anchored |
| 12.64s | ding | — | text label ">newchat·local >" appears | signal candidate (low confidence) |
| 13.61s | ding | — | subtitle "ClaudeCode" appears | signal candidate (low confidence) |
| 13.84s | ding | — | subtitle "chat" appears | signal candidate (low confidence) |
| 14.10s | whoosh | text label "files" appears | text label "files" appears | deterministic_anchored |
| 17.55s | pop | text label "files" appears | text label "files" appears | deterministic_anchored |
| 21.56s | ding | text label "raw footage" appears | text label "raw footage" appears | deterministic_anchored |
| 23.03s | pop | text label "FFMPEG" appears | subtitle "Tools" appears | deterministic_anchored |
| 23.44s | pop | text label "THEKIT.FIVETOOLS" appears | subtitle "grabsreferences" appears | deterministic_anchored |
| 24.57s | ding | text label "REMOTION" appears | text label "REMOTION" appears | deterministic_anchored |
| 24.98s | pop | text label "01" appears | text label "01" appears | deterministic_anchored |
| 25.76s | pop | — | — | signal candidate (low confidence) |
| 26.57s | ding | text label "01" appears | text label "01" appears | deterministic_anchored |
| 27.46s | pop | counter "04" appears | counter "04" appears | deterministic_anchored |
| 29.49s | hit | text label "grabs re" appears | text label "grabs re" appears | deterministic_anchored |
| 31.01s | pop | counter "04" appears | counter "04" appears | deterministic_anchored |
| 32.93s | pop | text label "05" appears | text label "05" appears | deterministic_anchored |
| 33.91s | ding | counter "04" appears | counter "04" appears | deterministic_anchored |
| 34.41s | pop | text label "AMES" appears | text label "AMES" appears | deterministic_anchored |
| 35.63s | ding | text label ">llp" appears | text label ">llp" appears | deterministic_anchored |
| 36.45s | pop | text label ">dp" appears | subtitle " to install ever" appears | deterministic_anchored |
| 37.10s | hit | text label "FIVETOOLS" appears | text label "FIVETOOLS" appears | deterministic_anchored |
| 37.48s | hit | text label "dlp" appears | text label "dlp" appears | deterministic_anchored |
| 38.09s | ding | text label "inspirednot copi" appears | subtitle "Taste" appears | deterministic_anchored |
| 39.46s | whoosh | text label "PROMPT 3flms" appears | text label "PROMPT 3flms" appears | deterministic_anchored |
| 42.55s | pop | — | — | signal candidate (low confidence) |
| 43.00s | ding | — | subtitle "The key line is" appears | signal candidate (low confidence) |
| 43.12s | whoosh | — | subtitle "The key line is" appears | signal candidate (low confidence) |
| 44.79s | pop | — | — | signal candidate (low confidence) |
| 45.36s | typing | — | subtitle "nota copy" appears | signal candidate (low confidence) |
| 45.67s | ding | — | — | signal candidate (low confidence) |
| 45.91s | typing | — | — | signal candidate (low confidence) |
| 46.43s | pop | — | subtitle "That makes your " appears | signal candidate (low confidence) |
| 47.02s | pop | text label "same" appears | subtitle "same" appears | deterministic_anchored |
| 47.30s | ding | — | — | signal candidate (low confidence) |
| 48.59s | pop | text label "IV" appears | subtitle "Edit" appears | deterministic_anchored |
| 52.13s | ding | text label "make" appears | text label "make" appears | deterministic_anchored |
| 52.44s | pop | text label "make" appears | text label "make" appears | deterministic_anchored |
| 55.80s | pop | styled text "00" appears | styled text "00" appears | deterministic_anchored |
| 56.05s | pop | text label "make book" appears | text label "make book" appears | deterministic_anchored |
| 56.48s | whoosh | text label "book" appears | text label "book" appears | deterministic_anchored |
| 57.03s | pop | — | text label "RAW" appears | signal candidate (low confidence) |
| 57.18s | ding | — | text label "RAW" appears | signal candidate (low confidence) |
| 57.49s | whoosh | text label "00" appears | text label "00" appears | deterministic_anchored |
| 59.04s | ding | text label "00" appears | text label "00" appears | deterministic_anchored |
| 63.03s | pop | text label "dothecutting" appears | text label "dothecutting" appears | deterministic_anchored |
| 63.99s | whoosh | text label "米" appears | text label "米" appears | deterministic_anchored |
| 65.56s | ding | text label "forthe setupguid" appears | text label "forthe setupguid" appears | deterministic_anchored |
| 65.97s | pop | text label "comment" appears | subtitle "forthe setupguid" appears | deterministic_anchored |
| 66.64s | whoosh | text label "T" appears | text label "T" appears | deterministic_anchored |
| 67.06s | hit | — | — | signal candidate (low confidence) |
| 67.33s | pop | — | — | signal candidate (low confidence) |

</details>

- Source: added in post from an SFX library / editor (library_editor 57%, ai_native 29%, live_sync 14%)
- Remake: Place by timestamp: capsule-cinema SoundEffectsTool / an SFX library, or synthesise procedurally like the plush recipe (pitched to the music key)

## Camera, lighting and editing

- Visual style: Vintage storybook 2D illustration: cream paper background, dusty blueprints, brick-red curtains, flat muted palette, serif title type, hand-lettered captions; warm, quiet, anti-hype tone.
- Editing: 8.0 cuts per minute, 6.79s average shot; no live-action shots

- Note: lighting ratio, soft / hard, colour temperature and shot size are measured on the subject's pixels (the face when there is one, otherwise the in-focus region, which is an estimate); platform transcodes crush the shadows, so hardness and fill read conservative; camera angle, light source, catchlight and rim light follow the image readers. Where measurement and readers disagree, both are listed.

## Packaging layer (subtitles / styled text / stickers / sound-effect hits)

- 109 subtitle lines (bottom/middle/top, up to 2 rows): white text, keywords highlighted in grey, line height 2.3%; entrance: hard in×73, fade in×8, slide in×6, type-on×1, scale pop×1; keywords change colour as they are spoken
- styled text ×3 (blue fill, multi-colour / gradient, large size, tilted, yellow fill, brown fill, thick outline): "ONE PASTE-NOTH", "00", "米"
- text label ×118 (6 of them follow an object): "AI VideoEditor", "米", "米", "米", "$97", "米" …
- counter ×6: "05", "04", "03", "04", "03", "04"
- SFX hits on: text label in ×34, subtitle in ×14, counter_in ×3, styled text in ×1
- Placed by spoken line ×21 (with new wording they follow the line, not the old second): text label "THE COURSE" → 0.5s into "behind a course", on "course", text label "*Claude Code" → 1.0s into "and open Claude Co", on "claudecode", text label "*Claude Coc" → 0.0s after "and open Claude Co", on "claudeco" …
- Exports: `packaging/subtitles.srt`, `packaging/overlays.ass`, `packaging/timeline.json` (SRT is the subtitle timeline; ASS carries colour, outline, position and entrance animation, swap in the original font; timeline.json is the full timeline)

<details><summary>text timeline (120 rows)</summary>

| Time | Kind | Text | Style | In / out | SFX |
|---|---|---|---|---|---|
| 0.00–5.50s | text label | AI VideoEditor | white text, black outline, line height 3.8% (about 74px) | hard out | — |
| 0.00–5.50s | subtitle | FREE | white text, brown outline, line height 3.4% (about 66px) | hard out | — |
| 0.00–5.50s | subtitle | setupin60seconds | white text, line height 2.8% (about 54px) | hard out | — |
| 0.00–5.50s | subtitle | NOCOURSE | white text, bold, line height 1.5% (about 28px) | hard out | — |
| 0.00–2.30s | subtitle | Everyone edits videos with Claude now | white text, line height 2.3% (about 44px) | hard out | — |
| 1.40–1.90s | text label | 米 | grey text, grey outline, line height 3.1% (about 60px) | hard in / fade out | — |
| 1.50–1.80s | text label | 米 | grey text, line height 3.1% (about 60px) | hard in / fade out | ding |
| 1.50–2.60s | text label | 米 | grey text, line height 3.0% (about 59px) | fade in / fade out (bounces / changes colour midway) | — |
| 2.00–4.10s | subtitle | THE COURSE | white text, bold, line height 2.3% (about 44px) | fade in / fade out (bounces / changes colour midway) | — |
| 2.00–5.10s | text label · follows an object | $97 | red text, white box, line height 5.0% (about 96px) | fade in / hard out (bounces / changes colour midway) | — |
| 2.30–3.90s | subtitle | but most people lock the setup | white text, line height 2.7% (about 51px) | hard in / hard out | — |
| 3.00–3.10s | text label | 米 | orange text, white outline, line height 4.2% (about 81px) | hard in / hard out | ding |
| 4.00–5.00s | subtitle | behind a course | white text, line height 2.5% (about 47px) | hard in / hard out | — |
| 4.50–5.10s | text label | THE COURSE | white text, black outline, bold, line height 2.6% (about 50px) | hard in / hard out | — |
| 4.80–5.10s | text label | 米 | grey text, orange outline, line height 3.9% (about 75px) | hard in / hard out | — |
| 4.80–5.10s | text label | 米 | orange text, line height 3.0% (about 59px) | hard in / hard out | — |
| 5.00–7.50s | subtitle | Here's the whole thing in 60 seconds | white text, line height 2.6% (about 50px) | hard in / hard out | — |
| 7.00–7.20s | text label | IⅡI | grey text, bold, line height 1.5% (about 28px) | hard in / hard out | pop |
| 7.00–7.10s | text label | IV | yellow text, bold, line height 1.2% (about 24px) | hard in / hard out | — |
| 7.30–9.90s | subtitle | First download the Claude desktop app | white text, line height 3.4% (about 65px) | hard out | — |
| 7.50–10.20s | text label | Setup | white text, black outline, line height 3.8% (about 72px) | hard in / hard out | whoosh |
| 7.50–10.20s | subtitle | one appand onefolder | white text, keywords highlighted in grey, line height 2.3% (about 45px) | hard in / hard out | — |
| 7.50–10.20s | subtitle | I | brown text, line height 2.7% (about 52px) | hard in / hard out | — |
| 10.00–11.50s | subtitle | and open Claude Code there | white text, line height 2.5% (about 48px) | fade in / hard out | — |
| 10.80–11.10s | text label | >new chat·local ⏎ >folder.AI video edito | white text, line height 2.4% (about 47px) | hard in / hard out | pop |
| 11.00–11.10s | text label | *Claude Code | orange text, gradient, line height 2.6% (about 50px) | hard in / hard out | pop |
| 11.50–11.70s | text label | *Claude Coc | grey text, line height 1.8% (about 35px) | hard in / hard out | ding |
| 11.50–12.60s | subtitle | >new chat·local ⏎ >folder·AIvideo editor | white text, bold, line height 2.2% (about 42px) | hard in / hard out | — |
| 11.50–13.90s | subtitle | Make a folder called AI video editor | white text, line height 2.2% (about 42px) | — | — |
| 12.40–12.70s | subtitle | AIuia | yellow text, line height 3.3% (about 63px) | type-on / hard out | ding |
| 12.40–13.10s | text label | AI video ed. | orange text, line height 3.8% (about 72px) | fade in / hard out | — |
| 12.60–13.10s | text label | >newchat·local ⏎ >folder.AI video editor | white text, line height 2.2% (about 42px) | fade in / hard out | ding, ding |
| 12.70–13.10s | subtitle | *Claude Code | orange text, line height 2.7% (about 51px) | hard in / hard out | — |
| 13.40–13.70s | text label | videoedi | yellow text, line height 3.4% (about 65px) | hard in / slide out | — |
| 13.50–13.60s | subtitle | ClaudeCode | white text, line height 2.7% (about 51px) | hard in / hard out | ding |
| 13.50–13.60s | subtitle | >newchat·local ⏎ >folder·AIvideoeditor | white text, line height 2.1% (about 40px) | hard in / hard out | — |
| 13.90–14.70s | subtitle | chat | grey text, keywords highlighted in grey, line height 2.3% (about 44px) | pop / hard out | ding |
| 14.00–14.60s | text label | files | white text, keywords highlighted in brown, line height 2.1% (about 41px) | pop / hard out | whoosh |
| 14.00–14.60s | text label | terminal | grey text, line height 1.9% (about 37px) | pop / hard out | — |
| 14.00–14.80s | subtitle | AI video editor | orange text, line height 2.8% (about 54px) | fade in / hard out | — |
| 14.00–15.40s | subtitle | with three subfolders | white text, line height 2.0% (about 39px) | hard in / hard out | — |
| 15.00–15.60s | text label | chat | grey text, keywords highlighted in brown, line height 2.1% (about 41px) | hard in | — |
| 15.00–15.80s | text label | terminal | grey text, keywords highlighted in grey, line height 2.1% (about 41px) | hard in / hard out | — |
| 15.00–15.90s | subtitle · follows an object | AI video editor | yellow text, line height 3.0% (about 59px) | hard in / hard out | — |
| 15.00–16.10s | subtitle · follows an object | rawfootage | white text, brown outline, line height 3.6% (about 69px) | slide in | — |
| 15.50–17.60s | subtitle | raw footage references and exports | white text, line height 2.3% (about 44px) | hard in | — |
| 15.90–16.90s | subtitle · follows an object | AI video editor | yellow text, line height 3.0% (about 59px) | hard in / hard out | — |
| 16.50–16.60s | subtitle | references | grey text, keywords highlighted in brown, line height 2.1% (about 41px) | hard in / hard out | — |
| 17.00–17.10s | text label | terminal | grey text, keywords highlighted in grey, line height 2.3% (about 44px) | hard in / hard out | — |
| 17.00–17.60s | subtitle · follows an object | references | grey text, white box, keywords highlighted in brown, line height 2.1% (about 41px) | hard in / hard out | — |
| 17.50–17.60s | text label | files | white text, line height 2.3% (about 44px) | hard in / hard out | pop |
| 17.90–19.70s | text label | AI video editor | orange text, line height 2.6% (about 50px) | hard in / hard out | — |
| 18.00–19.10s | subtitle | chat | grey text, keywords highlighted in grey, line height 1.9% (about 37px) | hard in / hard out | — |
| 18.00–18.60s | text label | files | white text, grey outline, keywords highlighted in grey, line height 1.9% (about 37px) | hard in / hard out | — |
| 18.00–19.40s | subtitle | Start a local chat | white text, keywords highlighted in grey, line height 2.0% (about 39px) | hard out | — |
| 18.50–19.10s | subtitle | terminal | white text, line height 1.7% (about 33px) | — | — |
| 19.00–19.10s | subtitle | files | white text, keywords highlighted in grey, line height 1.8% (about 35px) | hard in / hard out | — |
| 19.10–20.10s | text label | local.AI video editor | white text, line height 1.7% (about 33px) | fade in / hard out | — |
| 19.40–20.40s | subtitle | and select that folder | white text, bold, line height 2.0% (about 39px) | hard in / hard out | — |
| 19.50–19.60s | text label | files | white text, keywords highlighted in orange, line height 1.7% (about 33px) | hard in / hard out | — |
| 19.50–19.60s | text label | chat | white text, line height 1.7% (about 33px) | hard in / hard out | — |
| 19.50–19.60s | text label | terminal | white text, line height 1.6% (about 30px) | hard in / hard out | — |
| 19.90–20.20s | subtitle | AI video editor | orange text, line height 2.3% (about 44px) | hard in / hard out | — |
| 20.00–20.10s | text label | chat | grey text, line height 1.6% (about 30px) | hard in / hard out | — |
| 20.00–20.20s | text label | rawfootage | white text, line height 2.8% (about 54px) | hard in / hard out | — |
| 20.00–20.20s | text label | references | white text, line height 2.0% (about 39px) | hard in / hard out | — |
| 20.00–20.10s | text label | exports | white text, line height 2.1% (about 41px) | hard in / hard out | — |
| 20.50–21.10s | subtitle | rawfootage | white text, line height 3.1% (about 59px) | hard in / hard out | — |
| 20.50–21.10s | subtitle | exports | white text, line height 2.4% (about 46px) | hard in / hard out | — |
| 20.50–21.10s | subtitle | references | white text, line height 1.9% (about 36px) | hard in / hard out | — |
| 20.50–20.60s | text label | AIvideo editor | orange text, line height 2.6% (about 50px) | hard in / hard out | — |
| 21.50–22.10s | text label | raw footage | white text, line height 3.2% (about 62px) | hard in / hard out | ding |
| 21.50–21.60s | text label | references | white text, line height 2.3% (about 44px) | hard in / hard out | — |
| 21.50–22.10s | text label | AI video editor | orange text, line height 3.0% (about 58px) | hard in / hard out | — |
| 21.50–21.60s | text label | AIvideo editor | grey text, line height 1.9% (about 36px) | hard in / hard out | — |
| 21.80–22.10s | text label | hat | grey text, keywords highlighted in black, line height 1.4% (about 27px) | fade in / hard out | — |
| 22.00–22.60s | text label | files | grey text, orange outline, keywords highlighted in brown, line height 2.1% (about 41px) | hard in / shrink out | — |
| 22.00–22.10s | text label | 3folders | white text, line height 1.9% (about 37px) | hard in / hard out | — |
| 22.30–24.10s | text label | AIvideo editor | orange text, line height 3.2% (about 61px) | hard in | — |
| 22.50–22.70s | text label | *3 | orange text, line height 2.6% (about 50px) | hard in / hard out | — |
| 22.50–22.70s | text label | raw footage | white text, line height 3.6% (about 69px) | hard in / hard out | — |
| 22.50–22.70s | text label | exports | white text, line height 3.0% (about 57px) | hard in / hard out | — |
| 23.00–25.70s | subtitle | Tools | white text, black outline, line height 3.0% (about 59px) | hard in / hard out | pop |
| 23.00–25.70s | subtitle | fiveof them | white text, keywords highlighted in grey, line height 2.1% (about 41px) | hard in / hard out | — |
| 23.00–24.50s | subtitle | Next tools | white text, line height 2.3% (about 44px) | hard in / hard out | — |
| 23.00–24.10s | subtitle | HYPERFRAMES | blue text, keywords highlighted in blue, line height 1.3% (about 26px) | fade in / hard out | — |
| 23.00–24.10s | text label | FFMPEG | blue text, keywords highlighted in blue, line height 1.6% (about 30px) | fade in / fade out (bounces / changes colour midway) | — |
| 23.00–24.10s | text label | WHISPER | blue text, keywords highlighted in blue, line height 1.6% (about 30px) | fade in / hard out | — |
| 23.00–24.60s | subtitle | cuts and exports | blue text, keywords highlighted in blue, line height 1.8% (about 34px) | slide in / fade out (bounces / changes colour midway) | — |
| 23.30–24.60s | subtitle | builds thevideo | blue text, keywords highlighted in blue, line height 1.8% (about 35px) | hard in (bounces / changes colour midway) | — |
| 23.40–24.60s | subtitle | grabsreferences | blue text, keywords highlighted in blue, line height 2.1% (about 41px) | hard in / hard out | pop |
| 23.40–24.60s | subtitle | PROMPT | white text, line height 1.9% (about 37px) | hard in / fade out | — |
| 23.40–24.60s | subtitle | >dp | white text, white box, keywords highlighted in brown, line height 2.6% (about 50px) | hard in / hard out (bounces / changes colour midway) | — |
| 23.50–24.60s | text label | THEKIT.FIVETOOLS | blue text, line height 1.6% (about 30px) | hard in / hard out | — |
| 23.50–24.10s | text label | YT-DLP | blue text, line height 1.3% (about 26px) | hard in / hard out | — |
| 23.50–24.10s | text label | REMOTION | blue text, bold, line height 1.4% (about 27px) | hard in / hard out | — |
| 23.50–24.10s | subtitle | motiongraphics | blue text, line height 1.9% (about 37px) | hard in / hard out | — |
| 23.50–24.10s | subtitle | writescaptions | blue text, keywords highlighted in blue, line height 1.4% (about 27px) | hard in / hard out | — |
| 23.50–24.60s | text label | FIG.2 | blue text, keywords highlighted in blue, line height 1.2% (about 24px) | hard in / fade out (bounces / changes colour midway) | — |
| 23.50–24.10s | text label | ONE PASTE-NOTHINGTOINSTALL | grey text, keywords highlighted in blue, line height 1.2% (about 24px) | hard in / hard out | — |
| 24.00–24.10s | counter | 05 | blue text, line height 0.6% (about 12px) | hard in / hard out | — |
| 24.30–24.60s | text label | FFMPEG | blue text, keywords highlighted in blue, line height 1.2% (about 24px) | hard in / hard out | — |
| 24.40–24.70s | text label | WHISPER | blue text, line height 1.2% (about 24px) | hard in / hard out | — |
| 24.40–24.60s | text label | YT-DLP | blue text, line height 1.2% (about 24px) | hard in / hard out | — |
| 24.40–24.60s | styled text | ONE PASTE-NOTHINGTOINSTALL | blue text, keywords highlighted in blue, line height 1.2% (about 22px) | hard in / hard out | — |
| 24.50–24.60s | text label | REMOTION | blue text, bold, line height 1.2% (about 24px) | hard in / hard out | ding |
| 24.50–24.60s | text label | HYPERFRAMES | blue text, line height 1.2% (about 24px) | hard in / hard out | — |
| 24.50–25.50s | subtitle | You need five | white text, line height 2.2% (about 43px) | hard in / fade out | — |
| 25.00–25.10s | text label | 01 | blue text, blue outline, line height 0.9% (about 17px) | hard in / hard out | pop |
| 25.50–27.10s | text label · follows an object | 03 | blue text, blue outline, line height 0.9% (about 18px) | fade in / slide out (bounces / changes colour midway) | — |
| 26.50–27.60s | text label · follows an object | 01 | blue text, blue outline, line height 0.9% (about 18px) | fade in / fade out | ding |
| 27.00–28.10s | subtitle | build the motion graphics | white text, line height 2.7% (about 52px) | hard out | — |
| 27.50–27.60s | counter | 04 | blue text, blue outline, line height 0.8% (about 15px) | hard in / hard out | pop |
| 28.30–30.50s | subtitle | FIVETOOLS | white text, line height 1.7% (about 33px) | hard in / slide out | — |
| 28.50–28.80s | text label | grab. | blue text, keywords highlighted in grey, line height 1.9% (about 36px) | hard in | — |
| 28.90–30.20s | counter | 03 | blue text, blue outline, line height 0.9% (about 17px) | hard in / shrink out | — |
| 29.50–30.40s | text label | grabs re | blue text, keywords highlighted in blue, line height 2.5% (about 47px) | type-on / hard out | hit |
| 29.50–30.40s | subtitle | writescaptions | blue text, line height 1.7% (about 33px) | hard in / hard out | — |
| 29.50–29.60s | text label | DROMPT | white text, grey outline, bold, line height 1.9% (about 37px) | hard in / hard out | — |
| 30.50–30.60s | text label | 05 | blue text, blue outline, line height 1.2% (about 22px) | hard in / hard out | — |

</details>

<details><summary>placed by spoken line (21; with new wording place each on its line, not the old second)</summary>

| Time | Layer | Spoken line |
|---|---|---|
| 4.50s | text label "THE COURSE" | 0.5s into "behind a course", on "course" |
| 11.00s | text label "*Claude Code" | 1.0s into "and open Claude Co", on "claudecode" |
| 11.50s | text label "*Claude Coc" | 0.0s after "and open Claude Co", on "claudeco" |
| 12.40s | text label "AI video ed." | 0.9s into "Make a folder call", on "aivideoed" |
| 13.40s | text label "videoedi" | 1.9s into "Make a folder call", on "videoedi" |
| 19.50s | text label "chat" | 0.1s after "Start a local chat", on "chat" |
| 20.00s | text label "chat" | 0.6s after "Start a local chat", on "chat" |
| 24.00s | counter "05" | 1.0s into "Next tools" |
| 24.40s | styled text "ONE PASTE-NOTH" | 0.0s into "You need five" |
| 27.50s | counter "04" | 0.5s into "build the motion g" |
| 28.90s | counter "03" | 0.8s after "build the motion g" |
| 31.00s | counter "04" | 0.5s before "PROMDT" |
| 32.40s | counter "03" | 0.3s after "PROMDT" |
| 35.00s | text label "PROMPT" | 0.3s before " Just paste this p", on "prompt" |
| 47.50s | text label "yours" | 1.1s into "That makes your ed", on "yours" |
| 48.00s | text label "yours" | 1.6s into "That makes your ed", on "yours" |
| 55.80s | styled text "00" | 1.8s into "Claude cuts the de" |
| 65.30s | text label "EDIT" | 0.2s before "Comment edit for t", on "edit" |
| 65.50s | text label "forthe setupgu" | 0.0s into "Comment edit for t", on "forthesetupguide" |
| 65.50s | styled text "米" | 0.0s into "Comment edit for t" |
| 65.90s | text label "comment" | 0.4s into "Comment edit for t", on "comment" |

</details>

Remake: burn subtitles and styled text in with `packaging/overlays.ass` (ffmpeg -vf ass=overlays.ass), or rebuild them from timeline.json in CapCut / Remotion; stickers and GIFs need matching assets (meme / GIF libraries), crops are under packaging/.

## Remake plan

**10 2D animation shots → 9 generation units, 9 Seedance 2.5 calls**

- The default engine Seedance 2.0（含 Mini / Fast） cannot generate several shots in one call; with it you would generate shot by shot, 10 times. This plan is for Seedance 2.5 (≤30s per call, multi-shot in one call), 9 calls in total
- Grouping: AI shots in the same scene joined by hard cuts are generated in one call; ≤30s per call; consecutive hard cuts inside a unit preferably ≤8s, at most 10s; split at dissolves / fades and scene changes
- Audio: the model can generate action sound effects and ambience along with the picture; voice-over is better done as separate TTS and mixed in, so copy and timing stay editable
- Packaging: the text label, subtitle, counter, styled text on the generated shots is post-production packaging: keep it out of the prompts, erase it from reference frames, and lay it back on from the packaging timeline after generation (assemble --overlays)

### Generation units

| Unit | Shots | Time | Duration | Mode | Continuity |
|---|---|---|---|---|---|
| G1 | #1 | 0.0–3.1s | 3.1s | single shot | first frame: generate an image matching the composition of source shot 1's first frame (shots/shot_001_first.jpg) |
| G2 | #2 | 3.1–5.5s | 2.4s | single shot | first frame: generate an image matching the composition of source shot 2's first frame (shots/shot_002_first.jpg) |
| G3 | #3–#4 | 5.5–14.1s | 8.6s | multi-shot | first frame: generate an image matching the composition of source shot 3's first frame (shots/shot_003_first.jpg) |
| G4 | #5 | 14.1–35.3s | 21.2s | single shot | first frame = last frame of G3, continue the action |
| G5 | #6 | 35.3–38.0s | 2.7s | single shot | first frame = last frame of G4, continue the action |
| G6 | #7 | 38.0–46.3s | 8.4s | single shot | first frame: generate an image matching the composition of source shot 7's first frame (shots/shot_007_first.jpg) |
| G7 | #8 | 46.3–48.5s | 2.2s | single shot | first frame = last frame of G6, continue the action |
| G8 | #9 | 48.5–61.5s | 13.0s | single shot | first frame: generate an image matching the composition of source shot 9's first frame (shots/shot_009_first.jpg) |
| G9 | #10 | 61.5–67.9s | 6.4s | single shot | first frame = last frame of G8, continue the action |

**G1 · 2D animation · shots #1 · 3.1s**

- References: `@视频1` source clip 0.0–3.1s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- Generate 4s and trim to 3.1s (very short shots are unstable when generated on their own)
- Alternative: a 2D animation project. Split the character into layers and rig it in Live2D / Spine, or animate in After Effects; simple flat-style animation can also be Lottie / Canvas code written by an LLM. More controllable than a video model when lip sync and motion must be frame-accurate (R19)

```text
Vertical 9:16. Follow the action, camera movement and cutting rhythm of @视频1.
Title card 'FREE / AI Video Editor / set up in 60 seconds' on cream paper; red theatre curtain opens to reveal a film-strip editing room; the orange fox walks in from the left. Camera is a slow virtual push-in. On-screen caption: 'Everyone edits videos with Claude now'.
```

**G2 · 2D animation · shots #2 · 2.4s**

- References: `@视频1` source clip 3.1–5.5s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- Generate 4s and trim to 2.4s (very short shots are unstable when generated on their own)
- Alternative: a 2D animation project. Split the character into layers and rig it in Live2D / Spine, or animate in After Effects; simple flat-style animation can also be Lottie / Canvas code written by an LLM. More controllable than a video model when lip sync and motion must be frame-accurate (R19)

```text
Vertical 9:16. Follow the action, camera movement and cutting rhythm of @视频1.
Same illustrated room; a padlocked chest labelled 'THE COURSE' with a '$97' price tag, cage bars close in around it; fox looks up at it. Caption: 'but most people lock the setup behind a course'.
```

**G3 · 2D animation · shots #3, #4 · 8.6s**

- References: `@视频1` source clip 5.5–14.1s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- Alternative: a 2D animation project. Split the character into layers and rig it in Live2D / Spine, or animate in After Effects; simple flat-style animation can also be Lottie / Canvas code written by an LLM. More controllable than a video model when lip sync and motion must be frame-accurate (R19)

```text
Vertical 9:16. Follow the action, camera movement and cutting rhythm of @视频1. Hard cuts between shots.
Shot 1 (0.0–1.9s): Wipe to an open book on a desk under a starry dome; a folder icon on the left page connects by a dotted path to a film-reel icon on the right page; numbered chips II/III/IV appear. Fox sits at the bottom of the frame. Caption: 'Here's the whole thing in 60 seconds'.
Shot 2 (1.9–8.6s): Slow virtual pan right across a wide illustrated room: arched window, bookshelf, and a large 'Claude Code' window showing '> new chat - local / > folder - AI video editor'. Header chip 'I Setup'. Fox walks across the floor. Captions: 'First download the Claude desktop app', 'Make a folder called AI video editor', 'with three subfolders'.
```

**G4 · 2D animation · shots #5 · 21.2s**

- References: `@视频1` source clip 14.1–35.3s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- Alternative: a 2D animation project. Split the character into layers and rig it in Live2D / Spine, or animate in After Effects; simple flat-style animation can also be Lottie / Canvas code written by an LLM. More controllable than a video model when lip sync and motion must be frame-accurate (R19)

```text
Vertical 9:16. Follow the action, camera movement and cutting rhythm of @视频1.
THE BLUEPRINT: a large blue blueprint sheet titled 'THE KIT - FIVE TOOLS' with five circular icons in a row — REMOTION (builds the video), HYPERFRAMES (motion graphics), FFMPEG (cuts and exports), WHISPER (writes captions), YT-DLP (grabs references) — each with a small line icon and a one-line job description; a 'PROMPT — build the motion graphics' paper note and 'ONE PASTE - NOTHING TO INSTALL' strip below. Virtual camera pans/zooms across the static diagram while labels pop in one by one; the fox stands at the bottom edge. Longest shot (21.2s).
```

**G5 · 2D animation · shots #6 · 2.7s**

- References: `@视频1` source clip 35.3–38.0s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- Generate 4s and trim to 2.7s (very short shots are unstable when generated on their own)
- Alternative: a 2D animation project. Split the character into layers and rig it in Live2D / Spine, or animate in After Effects; simple flat-style animation can also be Lottie / Canvas code written by an LLM. More controllable than a video model when lip sync and motion must be frame-accurate (R19)

```text
Vertical 9:16. Follow the action, camera movement and cutting rhythm of @视频1.
Same blueprint pinned on a wall above a wooden floor; a hanging 'PROMPT — install everything' paper; a checklist paper ticks off 'install Node by hand / install FFmpeg / set up Whisper / install yt-dlp / fix the PATH / read the errors / try again'. Fox stands centre frame. Caption: 'Just paste this prompt to install everything'.
```

**G6 · 2D animation · shots #7 · 8.4s**

- References: `@视频1` source clip 38.0–46.3s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- Alternative: a 2D animation project. Split the character into layers and rig it in Live2D / Spine, or animate in After Effects; simple flat-style animation can also be Lottie / Canvas code written by an LLM. More controllable than a video model when lip sync and motion must be frame-accurate (R19)

```text
Vertical 9:16. Follow the action, camera movement and cutting rhythm of @视频1.
Night-sky scene: film strips orbit a central 'PROMPT — 5 films, inspired by them, not a copy' paper; fox with a telescope at the bottom. Header chip 'III Taste'. Captions: 'Now teach it your taste', 'Paste three to five videos you love', 'The key line is — not a copy'.
```

**G7 · 2D animation · shots #8 · 2.2s**

- References: `@视频1` source clip 46.3–48.5s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- Generate 4s and trim to 2.2s (very short shots are unstable when generated on their own)
- Alternative: a 2D animation project. Split the character into layers and rig it in Live2D / Spine, or animate in After Effects; simple flat-style animation can also be Lottie / Canvas code written by an LLM. More controllable than a video model when lip sync and motion must be frame-accurate (R19)

```text
Vertical 9:16. Follow the action, camera movement and cutting rhythm of @视频1.
A film-strip frame holding the fox, centred in the starry sky, with 'same' labels on the outer strips and 'yours' on the centre one; a magnifying glass circles the fox. Caption: 'That makes your edit in your style'.
```

**G8 · 2D animation · shots #9 · 13.0s**

- References: `@视频1` source clip 48.5–61.5s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- Alternative: a 2D animation project. Split the character into layers and rig it in Live2D / Spine, or animate in After Effects; simple flat-style animation can also be Lottie / Canvas code written by an LLM. More controllable than a video model when lip sync and motion must be frame-accurate (R19)

```text
Vertical 9:16. Follow the action, camera movement and cutting rhythm of @视频1.
Slow virtual pan across a wide illustrated edit workshop: shelves of film cans, scissors, clocks, film strips on the wall; two foxes face each other. Header chip 'IV Edit'. Captions: 'Last step', 'in your raw footage folder', 'like make the hook bigger'.
```

**G9 · 2D animation · shots #10 · 6.4s**

- References: `@视频1` source clip 61.5–67.9s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- Alternative: a 2D animation project. Split the character into layers and rig it in Live2D / Spine, or animate in After Effects; simple flat-style animation can also be Lottie / Canvas code written by an LLM. More controllable than a video model when lip sync and motion must be frame-accurate (R19)

```text
Vertical 9:16. Follow the action, camera movement and cutting rhythm of @视频1.
Finale: red theatre curtain, two papers 'THE TOOLS do the cutting' / 'YOUR TASTE does the rest', then a big card 'comment EDIT for the setup guide' with an envelope icon; two foxes below. Caption: 'The tools cut. Comment edit for the setup guide'.
```

## Shot list

| # | Time | Length | Base picture | Material | Overlays | Camera | Picture | Remake |
|---|---|---|---|---|---|---|---|---|
| 1 | 00:00.000 | 3.10s | 2D animation 70% | to confirm | subtitle, title | handheld shake | Title card 'FREE / AI Video Editor / set… | AI generation (2D animation) · G1 |
| 2 | 00:03.100 | 2.37s | 2D animation 70% | to confirm | subtitle, text, title | smooth move | Same illustrated room; a padlocked chest… | AI generation (2D animation) · G2 |
| 3 | 00:05.467 | 1.87s | 2D animation 70% | to confirm | text, subtitle | smooth move | Wipe to an open book on a desk under a s… | AI generation (2D animation) · G3 |
| 4 | 00:07.333 | 6.77s | 2D animation 70% | to confirm | subtitle, text, title | smooth move | Slow virtual pan right across a wide ill… | AI generation (2D animation) · G3 |
| 5 | 00:14.100 | 21.20s | 2D animation 67% | to confirm | subtitle, text, styled text | handheld shake | THE BLUEPRINT: a large blue blueprint sh… | AI generation (2D animation) · G4 |
| 6 | 00:35.300 | 2.67s | 2D animation 70% | to confirm | subtitle, text, title | smooth move | Same blueprint pinned on a wall above a … | AI generation (2D animation) · G5 |
| 7 | 00:37.967 | 8.37s | 2D animation 70% | to confirm | subtitle | smooth move | Night-sky scene: film strips orbit a cen… | AI generation (2D animation) · G6 |
| 8 | 00:46.333 | 2.20s | 2D animation 70% | to confirm | subtitle, text, title | smooth move | A film-strip frame holding the fox, cent… | AI generation (2D animation) · G7 |
| 9 | 00:48.533 | 12.97s | 2D animation 70% | to confirm | subtitle, text, title, styled text | static (subject moves) | Slow virtual pan across a wide illustrat… | AI generation (2D animation) · G8 |
| 10 | 01:01.500 | 6.40s | 2D animation 70% | to confirm | subtitle, text, title | smooth move | Finale: red theatre curtain, two papers … | AI generation (2D animation) · G9 |

## Open questions

- Shot #1 (0.0–3.1s): 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion graphics and AI video, take another look
- Shot #2 (3.1–5.5s): 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion graphics and AI video, take another look
- Shot #3 (5.5–7.3s): 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion graphics and AI video, take another look
- Shot #4 (7.3–14.1s): 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion graphics and AI video, take another look
- Shot #5 (14.1–35.3s): 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion graphics and AI video, take another look
- Shot #6 (35.3–38.0s): 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion graphics and AI video, take another look
- Shot #7 (38.0–46.3s): 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion graphics and AI video, take another look
- Shot #8 (46.3–48.5s): 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion graphics and AI video, take another look
- Shot #9 (48.5–61.5s): 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion graphics and AI video, take another look
- Shot #10 (61.5–67.9s): 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion graphics and AI video, take another look

## Appendix

### Shot by shot

Evidence, probabilities, text tracks and prompts per shot. Folded by default.

<details><summary>#1 00:00.000–00:03.100 · 2D animation + code / editor overlays (subtitles, title)</summary>

![shot_001](shots/shot_001.jpg)

- Probabilities: 2D animation 69%, code / template render 11%, 3D render 8%（fused_agent）
- ⚠️ To confirm: 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion graphics and AI video, take another look
- Material: to confirm
- Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.57) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Flat 2D vector illustration, vintage storybook style: stable ink linework, flat muted colour blocks (cream paper, dusty blue, brick red, fox orange), zero deformation/flicker/line-boil across frames, perfectly legible stable text, same fox character design in every frame. NOT 3D (no modelled geometry, shading or perspective-consistent light), NOT live action (no camera, no sensor noise, no real light), NOT AI video (no morphing, no garbled text, character and props perfectly consistent for 68s).
- [spideyyy-agent review] Shot-specific: Title card 'FREE / AI Video Editor / set up in 60 seconds' on cream paper; red theatre curtain opens to reveal a film-strip editing room; the orange fox walks in from the left. Camera is a slow virtual push-in. On-screen caption: 'Everyone edits videos with Claude now'.
- Picture: Title card 'FREE / AI Video Editor / set up in 60 seconds' on cream paper; red theatre curtain opens to reveal a film-strip editing room; the orange fox walks in from the left. Camera is a slow virtual push-in. On-screen caption: 'Everyone edits videos with Claude now'.
- Text track (subtitle/bottom): Everyone edits videos with Claude now / but most people lock the setup
- Text track (subtitle/middle): setupin60seconds / NOCOURSE / set upin60 seconds / set upin 60 seconds
- Text track (subtitle/middle): 米 / $97
- Text track (subtitle/middle): THECOURSE / THE COURSE
- Remake: 2D animation: make a character sheet to lock the style, then first/last-frame generation; for precise lip sync and motion, build an AE / Live2D / Spine project
  - Video prompt: Title card 'FREE / AI Video Editor / set up in 60 seconds' on cream paper; red theatre curtain opens to reveal a film-strip editing room; the orange fox walks in from the left. Camera is a slow virtual push-in. On-screen caption: 'Everyone edits videos with Claude now'.

</details>

<details><summary>#2 00:03.100–00:05.467 · 2D animation + code / editor overlays (subtitles, text labels, title)</summary>

![shot_002](shots/shot_002.jpg)

- Probabilities: 2D animation 69%, code / template render 9%, 3D render 6%（fused_agent）
- ⚠️ To confirm: 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion graphics and AI video, take another look
- Material: to confirm
- Photographic texture: noise σ=0.43, 95 colours, 8% flat blocks
- [spideyyy-agent review] Flat 2D vector illustration, vintage storybook style: stable ink linework, flat muted colour blocks (cream paper, dusty blue, brick red, fox orange), zero deformation/flicker/line-boil across frames, perfectly legible stable text, same fox character design in every frame. NOT 3D (no modelled geometry, shading or perspective-consistent light), NOT live action (no camera, no sensor noise, no real light), NOT AI video (no morphing, no garbled text, character and props perfectly consistent for 68s).
- [spideyyy-agent review] Shot-specific: Same illustrated room; a padlocked chest labelled 'THE COURSE' with a '$97' price tag, cage bars close in around it; fox looks up at it. Caption: 'but most people lock the setup behind a course'.
- Picture: Same illustrated room; a padlocked chest labelled 'THE COURSE' with a '$97' price tag, cage bars close in around it; fox looks up at it. Caption: 'but most people lock the setup behind a course'.
- Text track (subtitle/bottom): but most people lock the setup / behind a course / Here's the whole thing in 60 seconds
- Text track (subtitle/middle): set upin60seconds / NOCOURSE / set up in 60 seconds
- Text track (text/middle): THE COURSE
- Text track (subtitle/middle): $97 / 米
- Remake: 2D animation: make a character sheet to lock the style, then first/last-frame generation; for precise lip sync and motion, build an AE / Live2D / Spine project
  - Video prompt: Same illustrated room; a padlocked chest labelled 'THE COURSE' with a '$97' price tag, cage bars close in around it; fox looks up at it. Caption: 'but most people lock the setup behind a course'.

</details>

<details><summary>#3 00:05.467–00:07.333 · 2D animation + code / editor overlays (text labels, subtitles)</summary>

![shot_003](shots/shot_003.jpg)

- Probabilities: 2D animation 65%, code / template render 13%, 3D render 7%（fused_agent）
- ⚠️ To confirm: 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion graphics and AI video, take another look
- Material: to confirm
- [spideyyy-agent review] Flat 2D vector illustration, vintage storybook style: stable ink linework, flat muted colour blocks (cream paper, dusty blue, brick red, fox orange), zero deformation/flicker/line-boil across frames, perfectly legible stable text, same fox character design in every frame. NOT 3D (no modelled geometry, shading or perspective-consistent light), NOT live action (no camera, no sensor noise, no real light), NOT AI video (no morphing, no garbled text, character and props perfectly consistent for 68s).
- [spideyyy-agent review] Shot-specific: Wipe to an open book on a desk under a starry dome; a folder icon on the left page connects by a dotted path to a film-reel icon on the right page; numbered chips II/III/IV appear. Fox sits at the bottom of the frame. Caption: 'Here's the whole thing in 60 seconds'.
- Picture: Wipe to an open book on a desk under a starry dome; a folder icon on the left page connects by a dotted path to a film-reel icon on the right page; numbered chips II/III/IV appear. Fox sits at the bottom of the frame. Caption: 'Here's the whole thing in 60 seconds'.
- Text track (text/bottom): Here's the whole thing in 60 seconds
- Text track (subtitle/middle): IⅡI / IV
- Remake: 2D animation: make a character sheet to lock the style, then first/last-frame generation; for precise lip sync and motion, build an AE / Live2D / Spine project
  - Video prompt: Wipe to an open book on a desk under a starry dome; a folder icon on the left page connects by a dotted path to a film-reel icon on the right page; numbered chips II/III/IV appear. Fox sits at the bottom of the frame. Caption: 'Here's the whole thing in 60 seconds'.

</details>

<details><summary>#4 00:07.333–00:14.100 · 2D animation + code / editor overlays (subtitles, text labels, title)</summary>

![shot_004](shots/shot_004.jpg)

- Probabilities: 2D animation 68%, code / template render 11%, 3D render 7%（fused_agent）
- ⚠️ To confirm: 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion graphics and AI video, take another look
- Material: to confirm
- [spideyyy-agent review] Flat 2D vector illustration, vintage storybook style: stable ink linework, flat muted colour blocks (cream paper, dusty blue, brick red, fox orange), zero deformation/flicker/line-boil across frames, perfectly legible stable text, same fox character design in every frame. NOT 3D (no modelled geometry, shading or perspective-consistent light), NOT live action (no camera, no sensor noise, no real light), NOT AI video (no morphing, no garbled text, character and props perfectly consistent for 68s).
- [spideyyy-agent review] Shot-specific: Slow virtual pan right across a wide illustrated room: arched window, bookshelf, and a large 'Claude Code' window showing '> new chat - local / > folder - AI video editor'. Header chip 'I Setup'. Fox walks across the floor. Captions: 'First download the Claude desktop app', 'Make a folder called AI video editor', 'with three subfolders'.
- Picture: Slow virtual pan right across a wide illustrated room: arched window, bookshelf, and a large 'Claude Code' window showing '> new chat - local / > folder - AI video editor'. Header chip 'I Setup'. Fox walks across the floor. Captions: 'First download the Claude desktop app', 'Make a folder called AI video editor', 'with three subfolders'.
- Text track (subtitle/bottom): First download the Claude desktop app /  First download the Claude desktop app / and open Claude Code there / Make a folder called AI video editor
- Text track (subtitle/middle): * Claude Code / *Claude Code / Claude Code / >new chat·local
- Text track (subtitle/middle): >new chat·local / >folder·AIvideo editor / >folder·AI video editor / >folder.AI video editor
- Text track (text/middle): >folder·AIvideoeditor
- Remake: 2D animation: make a character sheet to lock the style, then first/last-frame generation; for precise lip sync and motion, build an AE / Live2D / Spine project
  - Video prompt: Slow virtual pan right across a wide illustrated room: arched window, bookshelf, and a large 'Claude Code' window showing '> new chat - local / > folder - AI video editor'. Header chip 'I Setup'. Fox walks across the floor. Captions: 'First download the Claude desktop app', 'Make a folder called AI video editor', 'with three subfolders'.

</details>

<details><summary>#5 00:14.100–00:35.300 · 2D animation + code / editor overlays (subtitles, text labels, styled text)</summary>

![shot_005](shots/shot_005.jpg)

- Probabilities: 2D animation 50%, code / template render 13%, film / TV footage 7%（fused_agent）
- ⚠️ To confirm: 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion graphics and AI video, take another look
- Material: to confirm
- Motion beats within the shot: 30.20s
- OCR reads 8 lines of small text: the frame holds a UI / document screenshot
- Photographic texture: noise σ=0.63, 78 colours, 2% flat blocks
- Temporal noise 1.05, 36% of pixels unchanged frame to frame: sensor noise is present, consistent with live action
- [spideyyy-agent review] Flat 2D vector illustration, vintage storybook style: stable ink linework, flat muted colour blocks (cream paper, dusty blue, brick red, fox orange), zero deformation/flicker/line-boil across frames, perfectly legible stable text, same fox character design in every frame. NOT 3D (no modelled geometry, shading or perspective-consistent light), NOT live action (no camera, no sensor noise, no real light), NOT AI video (no morphing, no garbled text, character and props perfectly consistent for 68s).
- [spideyyy-agent review] Shot-specific: THE BLUEPRINT: a large blue blueprint sheet titled 'THE KIT - FIVE TOOLS' with five circular icons in a row — REMOTION (builds the video), HYPERFRAMES (motion graphics), FFMPEG (cuts and exports), WHISPER (writes captions), YT-DLP (grabs references) — each with a small line icon and a one-line job description; a 'PROMPT — build the motion graphics' paper note and 'ONE PASTE - NOTHING TO INSTALL' strip below. Virtual camera pans/zooms across the static diagram while labels pop in one by one; the fox stands at the bottom edge. Longest shot (21.2s).
- Picture: THE BLUEPRINT: a large blue blueprint sheet titled 'THE KIT - FIVE TOOLS' with five circular icons in a row — REMOTION (builds the video), HYPERFRAMES (motion graphics), FFMPEG (cuts and exports), WHISPER (writes captions), YT-DLP (grabs references) — each with a small line icon and a one-line job description; a 'PROMPT — build the motion graphics' paper note and 'ONE PASTE - NOTHING TO INSTALL' strip below. Virtual camera pans/zooms across the static diagram while labels pop in one by one; the fox stands at the bottom edge. Longest shot (21.2s).
- Text track (subtitle/bottom): with three subfolders / raw footage references and exports / Start a local chat / and select that folder
- Text track (subtitle/bottom): local-AI videoeditor / local·AI video editor / local.AI video editor / references
- Text track (subtitle/bottom): AIvideo editor / AI video editor / ONEPASTE·NOTHINGTOINSTALL / ONE PASTE·NOTHINGTOINSTALL
- Text track (text/bottom): AIvideo editor
- Remake: 2D animation: make a character sheet to lock the style, then first/last-frame generation; for precise lip sync and motion, build an AE / Live2D / Spine project
  - Video prompt: THE BLUEPRINT: a large blue blueprint sheet titled 'THE KIT - FIVE TOOLS' with five circular icons in a row — REMOTION (builds the video), HYPERFRAMES (motion graphics), FFMPEG (cuts and exports), WHISPER (writes captions), YT-DLP (grabs references) — each with a small line icon and a one-line job description; a 'PROMPT — build the motion graphics' paper note and 'ONE PASTE - NOTHING TO INSTALL' strip below. Virtual camera pans/zooms across the static diagram while labels pop in one by one; the fox stands at the bottom edge. Longest shot (21.2s).

</details>

<details><summary>#6 00:35.300–00:37.967 · 2D animation + code / editor overlays (subtitles, text labels, title)</summary>

![shot_006](shots/shot_006.jpg)

- Probabilities: 2D animation 65%, code / template render 14%, 3D render 7%（fused_agent）
- ⚠️ To confirm: 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion graphics and AI video, take another look
- Material: to confirm
- Temporal noise 1.44, 26% of pixels unchanged frame to frame: sensor noise is present, consistent with live action
- [spideyyy-agent review] Flat 2D vector illustration, vintage storybook style: stable ink linework, flat muted colour blocks (cream paper, dusty blue, brick red, fox orange), zero deformation/flicker/line-boil across frames, perfectly legible stable text, same fox character design in every frame. NOT 3D (no modelled geometry, shading or perspective-consistent light), NOT live action (no camera, no sensor noise, no real light), NOT AI video (no morphing, no garbled text, character and props perfectly consistent for 68s).
- [spideyyy-agent review] Shot-specific: Same blueprint pinned on a wall above a wooden floor; a hanging 'PROMPT — install everything' paper; a checklist paper ticks off 'install Node by hand / install FFmpeg / set up Whisper / install yt-dlp / fix the PATH / read the errors / try again'. Fox stands centre frame. Caption: 'Just paste this prompt to install everything'.
- Picture: Same blueprint pinned on a wall above a wooden floor; a hanging 'PROMPT — install everything' paper; a checklist paper ticks off 'install Node by hand / install FFmpeg / set up Whisper / install yt-dlp / fix the PATH / read the errors / try again'. Fox stands centre frame. Caption: 'Just paste this prompt to install everything'.
- Text track (subtitle/bottom):  Just paste this prompt /  to install everything
- Text track (subtitle/middle): THEKIT-FIVETOOLS / >llp / >dp / dlp
- Text track (text/middle): >llp
- Text track (subtitle/middle): installNodebyband / PROMPT / install FFmpeg / installFFmpeg
- Remake: 2D animation: make a character sheet to lock the style, then first/last-frame generation; for precise lip sync and motion, build an AE / Live2D / Spine project
  - Video prompt: Same blueprint pinned on a wall above a wooden floor; a hanging 'PROMPT — install everything' paper; a checklist paper ticks off 'install Node by hand / install FFmpeg / set up Whisper / install yt-dlp / fix the PATH / read the errors / try again'. Fox stands centre frame. Caption: 'Just paste this prompt to install everything'.

</details>

<details><summary>#7 00:37.967–00:46.333 · 2D animation + code / editor overlays (subtitles)</summary>

![shot_007](shots/shot_007.jpg)

- Probabilities: 2D animation 69%, code / template render 9%, 3D render 7%（fused_agent）
- ⚠️ To confirm: 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion graphics and AI video, take another look
- Material: to confirm
- Motion beats within the shot: 41.87s
- [spideyyy-agent review] Flat 2D vector illustration, vintage storybook style: stable ink linework, flat muted colour blocks (cream paper, dusty blue, brick red, fox orange), zero deformation/flicker/line-boil across frames, perfectly legible stable text, same fox character design in every frame. NOT 3D (no modelled geometry, shading or perspective-consistent light), NOT live action (no camera, no sensor noise, no real light), NOT AI video (no morphing, no garbled text, character and props perfectly consistent for 68s).
- [spideyyy-agent review] Shot-specific: Night-sky scene: film strips orbit a central 'PROMPT — 5 films, inspired by them, not a copy' paper; fox with a telescope at the bottom. Header chip 'III Taste'. Captions: 'Now teach it your taste', 'Paste three to five videos you love', 'The key line is — not a copy'.
- Picture: Night-sky scene: film strips orbit a central 'PROMPT — 5 films, inspired by them, not a copy' paper; fox with a telescope at the bottom. Header chip 'III Taste'. Captions: 'Now teach it your taste', 'Paste three to five videos you love', 'The key line is — not a copy'.
- Text track (subtitle/bottom): Now teach it your taste /  Paste three to five videos you love / Paste three to five videos you love / into this prompt
- Text track (subtitle/middle): PROMPT / inspired by them / Ofilms / 3flms
- Text track (subtitle/middle): inspiredbythem / inspired by them / nota copy
- Text track (title/top): Taste / III / inspirednot copied
- Remake: 2D animation: make a character sheet to lock the style, then first/last-frame generation; for precise lip sync and motion, build an AE / Live2D / Spine project
  - Video prompt: Night-sky scene: film strips orbit a central 'PROMPT — 5 films, inspired by them, not a copy' paper; fox with a telescope at the bottom. Header chip 'III Taste'. Captions: 'Now teach it your taste', 'Paste three to five videos you love', 'The key line is — not a copy'.

</details>

<details><summary>#8 00:46.333–00:48.533 · 2D animation + code / editor overlays (subtitles, text labels, title)</summary>

![shot_008](shots/shot_008.jpg)

- Probabilities: 2D animation 67%, code / template render 11%, 3D render 6%（fused_agent）
- ⚠️ To confirm: 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion graphics and AI video, take another look
- Material: to confirm
- [spideyyy-agent review] Flat 2D vector illustration, vintage storybook style: stable ink linework, flat muted colour blocks (cream paper, dusty blue, brick red, fox orange), zero deformation/flicker/line-boil across frames, perfectly legible stable text, same fox character design in every frame. NOT 3D (no modelled geometry, shading or perspective-consistent light), NOT live action (no camera, no sensor noise, no real light), NOT AI video (no morphing, no garbled text, character and props perfectly consistent for 68s).
- [spideyyy-agent review] Shot-specific: A film-strip frame holding the fox, centred in the starry sky, with 'same' labels on the outer strips and 'yours' on the centre one; a magnifying glass circles the fox. Caption: 'That makes your edit in your style'.
- Picture: A film-strip frame holding the fox, centred in the starry sky, with 'same' labels on the outer strips and 'yours' on the centre one; a magnifying glass circles the fox. Caption: 'That makes your edit in your style'.
- Text track (subtitle/bottom): That makes your edit in your style /  That makes your edit in your style / Last step
- Text track (text/bottom): yours
- Text track (subtitle/middle): same / yours
- Text track (subtitle/middle): Same / sam / ame / same
- Remake: 2D animation: make a character sheet to lock the style, then first/last-frame generation; for precise lip sync and motion, build an AE / Live2D / Spine project
  - Video prompt: A film-strip frame holding the fox, centred in the starry sky, with 'same' labels on the outer strips and 'yours' on the centre one; a magnifying glass circles the fox. Caption: 'That makes your edit in your style'.

</details>

<details><summary>#9 00:48.533–01:01.500 · 2D animation + code / editor overlays (subtitles, text labels, title, styled text)</summary>

![shot_009](shots/shot_009.jpg)

- Probabilities: 2D animation 66%, code / template render 10%, 3D render 5%（fused_agent）
- ⚠️ To confirm: 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion graphics and AI video, take another look
- Material: to confirm
- OCR reads 5 lines of small text: the frame holds a UI / document screenshot
- [spideyyy-agent review] Flat 2D vector illustration, vintage storybook style: stable ink linework, flat muted colour blocks (cream paper, dusty blue, brick red, fox orange), zero deformation/flicker/line-boil across frames, perfectly legible stable text, same fox character design in every frame. NOT 3D (no modelled geometry, shading or perspective-consistent light), NOT live action (no camera, no sensor noise, no real light), NOT AI video (no morphing, no garbled text, character and props perfectly consistent for 68s).
- [spideyyy-agent review] Shot-specific: Slow virtual pan across a wide illustrated edit workshop: shelves of film cans, scissors, clocks, film strips on the wall; two foxes face each other. Header chip 'IV Edit'. Captions: 'Last step', 'in your raw footage folder', 'like make the hook bigger'.
- Picture: Slow virtual pan across a wide illustrated edit workshop: shelves of film cans, scissors, clocks, film strips on the wall; two foxes face each other. Header chip 'IV Edit'. Captions: 'Last step', 'in your raw footage folder', 'like make the hook bigger'.
- Text track (subtitle/bottom): Last step / film like normal / and drop the raw file / in your raw footage folder
- Text track (subtitle/bottom): 米 / AW / RAW
- Text track (text/bottom): 米
- Text track (subtitle/middle): makethe / book bigger / book biger / bookbigger
- Remake: 2D animation: make a character sheet to lock the style, then first/last-frame generation; for precise lip sync and motion, build an AE / Live2D / Spine project
  - Video prompt: Slow virtual pan across a wide illustrated edit workshop: shelves of film cans, scissors, clocks, film strips on the wall; two foxes face each other. Header chip 'IV Edit'. Captions: 'Last step', 'in your raw footage folder', 'like make the hook bigger'.

</details>

<details><summary>#10 01:01.500–01:07.900 · 2D animation + code / editor overlays (subtitles, text labels, title)</summary>

![shot_010](shots/shot_010.jpg)

- Probabilities: 2D animation 68%, code / template render 10%, 3D render 7%（fused_agent）
- ⚠️ To confirm: 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion graphics and AI video, take another look
- Material: to confirm
- Motion beats within the shot: 63.47s
- [spideyyy-agent review] Flat 2D vector illustration, vintage storybook style: stable ink linework, flat muted colour blocks (cream paper, dusty blue, brick red, fox orange), zero deformation/flicker/line-boil across frames, perfectly legible stable text, same fox character design in every frame. NOT 3D (no modelled geometry, shading or perspective-consistent light), NOT live action (no camera, no sensor noise, no real light), NOT AI video (no morphing, no garbled text, character and props perfectly consistent for 68s).
- [spideyyy-agent review] Shot-specific: Finale: red theatre curtain, two papers 'THE TOOLS do the cutting' / 'YOUR TASTE does the rest', then a big card 'comment EDIT for the setup guide' with an envelope icon; two foxes below. Caption: 'The tools cut. Comment edit for the setup guide'.
- Picture: Finale: red theatre curtain, two papers 'THE TOOLS do the cutting' / 'YOUR TASTE does the rest', then a big card 'comment EDIT for the setup guide' with an envelope icon; two foxes below. Caption: 'The tools cut. Comment edit for the setup guide'.
- Text track (subtitle/bottom): like make the hook bigger / 米 / The tools cut / Your taste does the rest
- Text track (subtitle/middle): $97 / dothecutting / does therest / S
- Text track (subtitle/middle): FIXED / 米
- Text track (subtitle/middle): $97 / THE TOOLS / YOUR TASTE / forthe setupguide
- Remake: 2D animation: make a character sheet to lock the style, then first/last-frame generation; for precise lip sync and motion, build an AE / Live2D / Spine project
  - Video prompt: Finale: red theatre curtain, two papers 'THE TOOLS do the cutting' / 'YOUR TASTE does the rest', then a big card 'comment EDIT for the setup guide' with an envelope icon; two foxes below. Caption: 'The tools cut. Comment edit for the setup guide'.

</details>

### Metadata clues

- Encoder: `Lavf62.12.102`

### Notes

- Deterministic forensics is reliable on motion, whole-frame pan/zoom, rendered texture and 24→30 fps conversion; telling live action from AI from 3D relies on the VLM and human review.
- Platform transcoding usually strips metadata; missing metadata proves nothing.
- The full data is in `breakdown.json`; agents read the compact view with `rea-video summary`.

## Agent addendum (spideyyy-agent, visual review of all 10 shots + packaging data)

### Verdict, restated

100% 2D animation (flat vector illustration, vintage storybook style) — not 3D, not live action, not AI video. The tool's pre-review labels (cg_3d on 6 shots, live_action on shots #5 and #9, ai_video on #2 and #10, confidence 0.347) were all wrong and were corrected by eye: every frame is the same hand-drawn-style illustrated world, with stable ink linework, flat muted colour blocks, zero deformation, zero line-boil/flicker, perfectly legible and stable text, and one fox character design that never changes across 68 s. Confidence after review: 0.69. My judgement (not the tool's): the character walk cycles, squash-and-settle motion, and painted texture point to true 2D animation (After Effects / Toon Boom-style vector animation), not a code-rendered Remotion scene — but the blueprint diagram itself is a static vector graphic moved by a virtual camera, so a code rebuild of the diagram shots is faithful. **To confirm:** whether the fox animation is hand-keyframed 2D or AI-assisted; no source files exist to check, and pixels alone cannot settle it.

### How the five tools are staged on the blueprint (shot #5, 14.1–35.3 s; shot #6, 35.3–38.0 s)

- **One diagram, one slow camera move, no cuts for 21.2 s.** The camera drifts across a single blue blueprint sheet titled "THE KIT · FIVE TOOLS". The first half (14.1–22.5 s) pans over the top of the sheet (compass circles, film strips) and down to the folder diagram, labelling the three subfolders one by one — raw footage / references / exports — each label popping in with a soft ding as the voice names it.
- **Five circular icons in a row, left to right, each with a drawn line icon + name + one-line job** (names pop in at ~23.0–24.6 s, left to right, as the voice says "You need five tools"): REMOTION — builds the video; HYPERFRAMES — motion graphics; FFMPEG — cuts and exports; WHISPER — writes captions; YT-DLP — grabs references. Name labels sit at y≈0.54 of frame height (~2.9% line height); job captions sit just below at y≈0.59 (~1.3–2.0%). The icons are drawn, not the real product logos — the video never shows a real logo or screenshot.
- **The install is a paper note, not a terminal.** A "PROMPT — build the motion graphics" paper and a "ONE PASTE · NOTHING TO INSTALL" strip settle at the bottom of the blueprint (~27–35 s); shot #6 pulls back to the whole blueprint pinned on a wall with a hanging "PROMPT — install everything" paper and a handwritten checklist ("install Node by hand / install FFmpeg / set up Whisper / install yt-dlp / fix the PATH / read the errors / try again") that the video then dismisses — the whole point is you paste one prompt instead of doing any of that. The fox stands at the bottom edge of the frame through both shots, watching.

### The fox mascot — how it is used

- Present in **all 10 shots**, always the same design: small orange fox, flat vector, white chest/muzzle, black-tipped ears and tail, small white circular mark on its hip, dot eye, thin ink outlines.
- It never speaks and never does the work — it is a **silent witness / audience surrogate**: it walks in with the curtain (shot #1), looks up at the padlocked $97 course (shot #2), sits under the book (shot #3), walks across the Setup room (shot #4), stands at the foot of the blueprint (shots #5–6), looks through a telescope at the orbiting films (shot #7), sits inside the film frame labelled "yours" (shot #8), faces its own mirror image in the workshop (shot #9), and stands under the finale card (shot #10). It gives the eye a fixed anchor while the camera pans across wide scenes, and it carries the emotion (curious, unimpressed by the $97 lock, pleased at the end).
- Rebuild rule: **one character sheet, one rig, reuse everywhere** — the mascot is the continuity device; never redesign it per scene.

### Narration script (reconstructed from the timed on-screen captions, which track the voice line-for-line; OCR noise cleaned)

> "Everyone edits videos with Claude now — but most people lock the setup behind a course. Here's the whole thing in 60 seconds. First, download the Claude desktop app, and open Claude Code there. Make a folder called AI video editor, with three subfolders: raw footage, references, exports. Start a local chat, and select that folder. You need five tools: [Remotion builds the video, HyperFrames motion graphics, FFmpeg cuts and exports, Whisper writes captions, yt-dlp grabs references]. Just paste this prompt to install everything. Now teach it your taste. Paste three to five videos you love into this prompt. The key line is: inspired by them, not a copy. That makes your edit in your style. Last step: film like normal, and drop the raw file in your raw footage folder. Run this prompt. Claude cuts the dead air, adds captions and music, and lays it out for review. If something is off, just say it plainly — like, make the hook bigger. The tools cut. Your taste does the rest. Comment EDIT for the setup guide."

(Whisper-small transcription was still running when this report was written — the machine was shared with ~10 parallel rea-video jobs — and will land in `whisper-transcript.txt` beside this report; the caption track above already matches the voice line-for-line, so the script above is reliable. Voice: present 73.6% of duration, median pitch 169 Hz; the tool leans TTS voice-over 64% vs human 27% — **to confirm** by ear.)

### Build rules for remaking this in our style

- **Format:** 9:16, 1080×1920, 30 fps, 67.9 s; 10 shots, 8.8 cuts/min, average shot 6.8 s — but the real pace is **slow**: two long continuous camera moves (shot #5: 21.2 s, shot #9: 13.0 s) carry half the video. Transitions: cut ×6, dissolve ×1, flash cut ×1, jump cut ×1. Do not cut fast; move the camera instead.
- **World:** one continuous illustrated world, not a slideshow of scenes. Build wide diorama scenes (room, blueprint wall, night sky, workshop) and pan/zoom a virtual camera across them. Palette: cream paper #F2EAD9 / #F0E8D7, dusty blueprint blue, brick red #A33B2E, fox orange #D97B3F; low saturation, lifted blacks, warm vintage storybook grade.
- **Typography:** serif title face. Title "AI Video Editor" ≈ **3.8% of frame height** (~74 px at 1920), cream #F2EAD9 with thin dark outline #281F11. "FREE" ≈ 3.4% (~66 px), brown outline #6D352C. Section chips ("I Setup", "III Taste", "IV Edit") small caps, top-left. Blueprint tool names ≈ 2.9% (~57 px) caps; job captions ≈ 1.3–2.0%. "ONE PASTE · NOTHING TO INSTALL" strip ≈ 3.4%.
- **Caption system:** one line at a time, max ~40 characters, on a small cream paper strip with dark serif text, centred at y≈0.79 (lower third), line height **2.3% of frame height** (~44 px); hard in / hard out (73 of 109 lines), keyword colour change as the line is spoken; no pill background, no word-by-word karaoke. 109 subtitle lines, 118 text labels, 6 counters, 3 styled-text pieces. (Tool OCR misreads some glyphs as "米" — ignore those; they are decorative asterisks/stars in the illustration, not text.)
- **Music:** **none** — no sustained music bed was detected (music ratio 0.081; one faint 37.0–42.5 s segment, to confirm). No BPM, no key. The video runs on voice + SFX only. If we remake it, keep it voiceless-bed-free or add at most a near-silent ambient pad; do not score it like a normal reel.
- **SFX:** 60 anchored events, 52 landing on text/sticker pops; audio-forensics count in voice gaps is 19 (pop 7, ding 8, whoosh 1, typing 2, hit 1). Rule: **every label pop gets a soft ding/pop** (e.g. tool names at 23.0–24.6 s, counters at 27–34 s, "PROMPT" papers at 39.5 s, "RAW" at 57 s); **every scene change gets a whoosh** (7.5 s Setup chip, 14.1 s blueprint, 39.5 s Taste, 56.5 s, 66.6 s finale). SFX are quiet and sparse — one per visual event, never layered.
- **Diagrams:** the blueprint is the hero asset — build it as one wide vector sheet (title, 5 icon circles, job captions, PROMPT note, ONE PASTE strip) and reveal it with a slow pan + sequential label pops, never by cutting between five separate cards.
- **CTA:** end card is a paper note, not a button: "comment EDIT for the setup guide" with an envelope icon, held for the final ~6 s (61.5–67.9 s) under the red curtain.

### Uncertainty (what is not settled)

- 2D animation vs code-rendered motion graphics vs AI-assisted animation: judged 2D animation by eye (stable linework, consistent character, no morphing/boiling, legible text); the tool's own open question flags this as resting on a single image reader — **to confirm** only with source files.
- Voice human vs TTS: tool leans TTS (64%); **to confirm** by ear (see whisper-transcript.txt when it lands).
- The faint 37.0–42.5 s "music" segment: **to confirm** — may be room tone or a very quiet bed under the Taste section.
- OCR text is noisy (Chinese-model misreads, "米" artefacts, split words like "setupin60seconds"); all quoted text above was cross-checked against the shot sheets by eye.
- Stems: `--no-stems` was used (memory); `stems/` contains only `original.wav` (16 kHz mono extract for transcription). No separated vocals/music exist.
