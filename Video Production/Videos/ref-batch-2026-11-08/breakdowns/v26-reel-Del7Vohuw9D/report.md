# Video breakdown: reel-Del7Vohuw9D.mp4

**Verdict**: Mixed production: live action 92% + 3D render 7% + code / template render 1%; overlays: styled text, text labels, subtitles, title (composited in code / an editor); real material used: live footage (37.5s); audio: voice + 26 sound effects; packaging: 6 subtitle lines, styled text ×10, text labels ×124, 23 sound effects land on text / sticker pops

- 40.867s · 1080×1920 · 30.0fps · 9:16; 11 shots, 3.72s average; transitions: cut×8, dissolve×1, jump cut×1
- Confidence (duration-weighted) 47%; decided by: deterministic forensics + agent image review; spideyyy-agent reviewed 11/11 shots by eye; merged into the verdict
- Remake: 1 3D render shot → 1 generation unit, 1 Seedance 2.5 call; live action 9 shots → 7 scenes, 8 camera setups; code render / screen capture 1 shot → 1 code project (see “Remake plan”)
- ⚠️ 10 open questions, see “Open questions” first: Shot #1 (0.0–3.5s): live action at only 50% confidence, runner-up ai_video

<!--mix-->

| Base picture | Duration | Share |
|---|---|---|
| live action | 37.47s | 92% |
| 3D render | 3.0s | 7% |
| code / template render | 0.4s | 1% |

![storyboard](storyboard.jpg)

## Reviewer verdict — single biggest strength: STORYTELLING

**Strength: storytelling.** This is a complete 3-act story in 40.9 seconds — 12 beats, one narration sentence per beat, no wasted line — and every narrative turn is staged visually rather than explained:

- **The twist is shown, not told (18.0–20.2s):** the cause of the deaths is a doctor walking in profile from a door labelled "Autopsy Room" to a door labelled "Patient Room", with no handwashing in between. Two door signs + one walk = the entire mechanism. Zero exposition.
- **One prop tells both halves (15.4–24.8s):** the same black chart card first draws a red curve *rising* (deaths climb, 1846–1860) and then a green curve *plunging* (death rate drops after hand disinfection). Same chart, opposite direction, opposite colour — the before/after is the story.
- **The reversal lands 1.7s after the triumph (25.2–26.9s):** "but doctors rejected his idea" on a clipboard, REJECTED in red. The hero wins the data and loses the room.
- **The hand appears three times as a visual rhyme:** raised in the study when Semmelweis is named (7.2–9.4s), washing at the sink when the solution lands (20.5–22.8s), rising into a spotlight for the moral (32.4–35.4s). The thesis is a gesture, repeated.
- **Every beat ends on a micro-cliffhanger:** "unknowingly killing their own patients" (how?), "a simple habit" (what habit?), "rejected his idea" (why?), "proved why he was right" (how?). The narration never gives two answers in one sentence.
- **Vindication is outsourced to a document:** a newspaper front page ("The Daily Chronicle", 26.9–30.1s) so the narrator never has to argue — the world catches up on paper.

## Storytelling flagship

Beat-by-beat structure (narration timings from Whisper-small transcript, `whisper-transcript.txt`; 16 narration lines, 12 beats). Lift this as the storytelling model.

| # | Beat | Time | Narration (verbatim) | What it shows | What it does | Staging device |
|---|---|---|---|---|---|---|
| 1 | Hook | 0.0–3.0s (3.0s) | "Doctors were unknowingly killing their own patients" | Night hospital exterior, red-lit windows, red cross, ambulance; slow push-in | Accusation + mystery: the doctors are the killers and you don't know how yet | Red = danger code; wide establishing shot; no text on screen, the voice carries it |
| 2 | Promise | 3.0–6.8s (3.8s) | "until one man discovered a simple habit that could save lives." | Push into an OR window → surgeon → circular iris wipe → blue sky/field + Semmelweis portrait card; kinetic line slides across: "DISCOVERED" in red, "A SIMPLE HABIT THAT COULD SAVE LIVES" in dark blue | Names the shape of the answer (one man, one simple habit) without revealing it — open loop #1 | Colour flips red → bright blue/green (danger → hope); only the word DISCOVERED is red |
| 3 | Hero named | 7.2–9.4s (2.2s) | "His name was Ignaz Semmelweis." | Full-body figure in a study, hand raised; torn-paper black label "Ignaz Semmelweis" in red serif | Gives the open loop a name and a face; the raised hand rhymes with the habit before you know it | Portrait → full body (scale out, identity in) |
| 4 | Stakes | 9.8–15.2s (5.4s) | "In the 1840s, he noticed women were dying from childbirth fever at alarming rates." | "1840s" on graph paper; taped vintage photo of mothers; chart card slides over (axes "Women Deaths" / "Years") | Puts victims on screen, then converts sympathy into data | Paper-desk stage: history as physical evidence; photo first (feeling), chart second (proof) |
| 5 | Evidence 1 | 15.4–18.0s (2.6s) | "He discovered that doctors were going from autopsies" | Red curve draws itself upward and steepens across 1850–1860; camera tracks the line | The rising line makes the death toll something you watch grow | Animated line chart — the data moves and the camera follows it like a character |
| 6 | Evidence 2 — the twist | 18.0–20.2s (2.2s) | "to patients without washing their hands." | Doctor walks in profile past "Autopsy Room", crosses a void, enters "Patient Room" | The twist: the cause is shown, not told | Side-scroller walk; the empty space between the doors IS the missing handwash |
| 7 | Solution | 20.5–22.8s (2.3s) | "So he introduced hand disinfection." | POV hands washing at a modern sink, "HAND DISINFECTANT" bottle | The answer in one shot, first-person — you do it with him | Cut from 1840s staging to a modern sink: time collapses, the habit is timeless |
| 8 | Result | 23.0–24.8s (1.8s) | "The death rate dropped dramatically," | Green curve plunges down the same black chart; "THE DEATH RATE / DROPPED DRAMATIC[ALLY]" in white typewriter + green bold | Mirror image of beat 5: same chart, opposite direction, opposite colour | Colour flip is the payoff; green fill floods the frame |
| 9 | Reversal | 25.2–26.9s (1.7s) | "but doctors rejected his idea." | Clipboard on wood: "DOCTORS / REJECTED / HIS IDEA." — REJECTED in red | The tragedy: the hero wins the data and loses the room | Fastest beat; a clipboard, not a chart — bureaucracy vs evidence |
| 10 | Vindication | 26.9–30.1s (3.2s) | "Years later, germ theory proved why he was right." | "The Daily Chronicle" front page on red fabric, stethoscope + thermometer (37.0°C); headline "Scientific evidence confirms microbes cause disease" highlighted yellow | Time jump + outside authority (press + microscope photo) vindicates him after death | Newspaper = the world catching up; longest hold of the second half so the headline can be read |
| 11 | Moral | 30.6–35.4s (4.8s) | "He didn't know about bacteria, but he discovered that clean hands could save lives." | Red 3D microbes in a microscope iris → one open hand rises into a spotlight cone on grid paper, small italic words appearing one by one ("that / could / ...") | Reframes the hero: right without knowing why; the hand is the final image, the habit made sacred | The hand returns (beat 3's raised hand, now lit like an icon); slow, quiet, no kinetic shouting |
| 12 | CTA | 35.7–40.4s (4.7s) | "The editors making work like this started with a project file from earnedits.com." | "THE EDITORS MAKING WORK LIKE THIS" in red/black kinetic type → laptop on a desk showing EarnEdits.com (7 categories, Before/After, timeline, search bar typing the URL) | The story becomes the demo: the reel sells the tool that made the reel | Same paper texture as the story, so the ad feels like the next page, not a break |

**Reusable story rules lifted from this reel:**
1. **One short sentence per beat, 2–5s each.** 16 narration lines, 12 beats; no line carries two answers.
2. **Show the mechanism, don't say it.** The doors walk (beat 6) replaces a paragraph of explanation.
3. **One prop, two directions.** The chart rises red, then plunges green — the before/after is a single visual device, not two scenes.
4. **Colour is the emotion track:** red (danger) → blue/green (hope) → black/red (evidence) → green (result) → red (vindication) → white (moral + CTA).
5. **A repeated gesture is the thesis.** The hand appears 3× (named, washing, spotlight). Pick one gesture per story and repeat it 3×.
6. **End every beat on a micro-cliffhanger.** Never resolve and introduce in the same sentence.
7. **Outsource vindication to a document.** A newspaper/paper/chart lets the narrator stay neutral while the world confirms the hero.
8. **The CTA reuses the story's stage.** Same paper texture for the product pitch, so the ad doesn't break the spell.
9. **Accuracy flag (do not copy the fabrication):** the newspaper date "Apr 12, 1885" is dramatised — germ theory had no single 1885 newspaper confirmation, and Semmelweis died in 1865; vindication came gradually (Lister 1867, Koch 1876–82, Pasteur). Copy the structure, verify every date/proof before use.

## Build rules to copy (reviewer's numbers)

- **Typography:** main kinetic line dark blue #264457 bold, ~123px ≈ 6.4% of frame height; keyword "DISCOVERED" red #f52024, ~92px ≈ 4.8%; words slide horizontally across the frame, one phrase at a time, ~2s per line. Serif italic for dates ("1840s", ~10%+ of frame height). Typewriter/mono for the result line ("THE DEATH RATE", white + green bold). Torn-paper black label with red serif for the hero's name. Newspaper headline is part of the picture (designed front page), yellow marker highlight on "Scientific evidence".
- **Captions:** no karaoke word-by-word captions — the narration is carried by full-sentence kinetic lines that slide in; the 6 "subtitle" lines the tool found are mostly OCR of on-screen text, not a caption track.
- **Cut pacing:** tool says 11 shots / 14.7 cuts/min / 4.16s average. **Real pace ≈ 15 scenes / ~22 cuts/min / ~2.7s average** — tool shot_008 hides 4 scenes (handwash, green plunge, clipboard, newspaper) and circular iris wipes hide other cuts. Beats run 1.7–5.4s, one narration sentence each.
- **Transitions:** circular iris wipes between acts (OR → sky, chart → clipboard → newspaper → microbes); hard cuts within acts. No jump cuts, no punch-ins.
- **Music:** no steady beat detected (onset-flux autocorrelation max r = 0.025; tool also reports music present = false). Beatless ambient/cinematic underscore under the narration — use a pad, not a BPM track. Key is not measurable from the mixed track (voice dominates; weak G# minor, corr 0.47 — do not use).
- **SFX:** 26 packaging sync events, 23 landing on text/sticker pops; 8 acoustic transients in the mix (3 pops, 4 dings, 1 hit per tool forensics, low confidence). Rule: one soft pop/ding per text entrance.
- **Voice:** single female narrator, F0 median 234.6 Hz, calm documentary tone; 16 lines; RMS −15.6 dBFS, peak −0.9 dBFS. Full transcript in `whisper-transcript.txt`.
- **Colour/grade:** halftone dot texture overlay on everything (print/comic grain); red #f52024 danger, green plunge, blue-sky hope, white moral/CTA; overall cool grade.
- **Verdict dispute (reviewer vs tool):** the tool verdict says "live action 92%". My image review disagrees: the reel is heavily mixed — AI-generated figures (Semmelweis full-body, corridor walk), 3D microbes, still-motion cards, code-rendered charts/type. 6/11 shots are flagged "disputed" in the summary above; the fusion follows the tools on the AI/live-action axis, so the tool's label stands in the verdict. Treat "live action 92%" as "photographic-looking pixels", not "filmed with a camera". For a remake: the OR and handwash shots are real stock and sourceable; the figures, chart, newspaper, microbes and laptop are all buildable in code/AI/3D — do not try to film them.

## Content and structure

- No whole-video summary (needs the VLM or an agent watching the full video); subtitle text is under “Packaging layer”

## Cast, scenes and props

For the remake, give every character one reference image (`@image`) used across all generation units and copy the look below into the first-frame prompts, so the character stays the same from shot to shot.

| Id | Name | Kind | Look | Role | Voice | Shots |
|---|---|---|---|---|---|---|
| A | Ignaz Semmelweis | person | Bald, bearded, long black 19th-century coat; painted portrait on a red card, then a full-body figure in a study | Hero — the doctor who discovered hand disinfection | Female narrator speaks for him; he never speaks on camera | — |
| B | Surgeon | person | Green scrubs, cap, mask, gloved hands over a patient | Opening image — modern surgery, the world Semmelweis changed | — | — |
| C | Walking doctor | person | White coat, dark trousers, profile walk, motion-blurred legs | The cause, staged: walks from the Autopsy Room to the Patient Room without washi | — | — |
| D | Narrator | person | Voice only, never seen | Female narrator, entire story in 16 short sentences, one per beat | Female, F0 median 234.6 Hz (tool audio forensics); calm, documentary tone | — |

**Scenes**

| Scene | Where | When | Set / light | Shots |
|---|---|---|---|---|
| S1 | Hospital exterior, night | Present day (opening) | Red-lit windows, red cross sign, ambulance | — |
| S2 | Operating room | Present day | Green scrubs, monitors, surgical lamps | — |
| S3 | Sky over a green field (graphic stage) | Timeless | Bright blue sky, green grass, portrait card | — |
| S4 | Graph-paper desk | 1840s (the story's past) | White grid paper, tape, vintage photo card, black chart card | — |
| S5 | Empty corridor void with two doors | 1840s | Pale blue-grey void, wooden doors labelled Autopsy Room / Patient Room | — |
| S6 | Modern sink; wood desk; red fabric | 1840s result / present-day proof | White sink, clipboard, newspaper with stethoscope and thermometer | — |
| S7 | Microscope view, then spotlight on paper | Timeless (moral) | Red 3D microbes, then a white light cone and one open hand | — |
| S8 | Laptop on a desk | Present day (CTA) | Brown desk, laptop showing EarnEdits.com | — |

**Props / products / logos**

- Red-cross hospital sign: Opening image; red = danger code for the whole reel
- Semmelweis painted portrait on red card: Hero introduction; portrait is a historical painting, not a photo
- Vintage photo card of mothers: The victims, shown as a group — never a single face in close-up
- Deaths chart (Women Deaths vs Years 1846-1860): The evidence: red curve rises, then green curve plunges — the same chart tells both halves
- Autopsy Room / Patient Room doors: Two flat door signs; the walk between them IS the explanation of the cause
- Hand disinfectant bottle + sink: The solution in one shot: POV hands washing
- Clipboard 'DOCTORS REJECTED HIS IDEA.': The reversal, on a wood desk — three words, red REJECTED
- The Daily Chronicle newspaper, Apr 12 1885: Fictionalised front page (dramatised date — germ theory had no single 1885 newspaper confirmation); yellow-highlighted headline, microbe SEM photo, stethoscope,
- Laptop showing EarnEdits.com: The CTA: the story itself is the portfolio demo for the editing product

## Sound

![audio](audio.png)

- loudness -15.6 dBFS, peak -0.9 dBFS; sound runs across cuts, laid in post as one bed (background changes 4.7dB at cuts vs 4.0dB within shots)
- Sources: Video type: live footage (location sound + music added in post) → voice: human recording; SFX: location sound

**Voice**

- 71% of the duration; pitch about 234.6Hz (female-leaning)
- Source: human recording (human_recording 73%, tts 20%, ai_video_native 7%)
  - 92% of the picture is live footage: the voice is most likely location sound or a human voice-over
- Remake: capsule-cinema DoubaoTTSTool / UniversalTTSTool (or a MiniMax cloned voice); use duration-controlled TTS when it must fit the original time window

**Music**

- No sustained music bed detected

**Sound effects** (26)

<details><summary>all 26 sound effects</summary>

| Time | Type | Description | On screen | Basis |
|---|---|---|---|---|
| 4.45s | pop | — | — | signal candidate (low confidence) |
| 5.49s | ding | text label "ASPLE" appears | text label "ASPLE" appears | deterministic_anchored |
| 7.45s | ding | text label "LIVES" appears | text label "LIVES" appears | deterministic_anchored |
| 10.02s | ding | text label "1840s" appears | text label "1840s" appears | deterministic_anchored |
| 12.45s | whoosh | text label "Women Deaths" appears | text label "Women Deaths" appears | deterministic_anchored |
| 13.07s | whoosh | text label "WomenDeaths" appears | text label "WomenDeaths" appears | deterministic_anchored |
| 13.50s | ding | — | text label "1846" appears | signal candidate (low confidence) |
| 14.12s | ding | — | text label "1854 Years" appears | signal candidate (low confidence) |
| 15.52s | whoosh | text label "Autopsy Room" appears | text label "Autopsy Room" appears | deterministic_anchored |
| 20.98s | whoosh | text label "HAND" appears | text label "HAND" appears | deterministic_anchored |
| 23.96s | ding | text label "THE DEATH RATE" appears | styled text "THE DEATH RATE" appears | deterministic_anchored |
| 26.01s | pop | text label "DOCTORS" appears | styled text "DOCTORS" appears | deterministic_anchored |
| 26.60s | ding | text label "HIS IDEA." appears | styled text "HIS IDEA." appears | deterministic_anchored |
| 27.46s | whoosh | styled text "The Daily Chrvci" appears | styled text "The Daily Chrvci" appears | deterministic_anchored |
| 28.10s | whoosh | text label "The Daily Chroni" appears | text label "evidence" appears | deterministic_anchored |
| 30.11s | whoosh | text label "SCIENCE WORLD" appears | text label "SCIENCE WORLD" appears | deterministic_anchored |
| 30.55s | ding | text label "The Daily Chroni" appears | text label "The Daily Chroni" appears | deterministic_anchored |
| 34.54s | whoosh | text label "山" appears | text label "山" appears | deterministic_anchored |
| 36.44s | ding | — | subtitle "MAKINGWORK" appears | signal candidate (low confidence) |
| 37.09s | pop | text label "LKETHIS" appears | text label "LKETHIS" appears | deterministic_anchored |
| 37.92s | ding | text label "H" appears | text label "H" appears | deterministic_anchored |
| 38.64s | hit | text label "After" appears | text label "After" appears | deterministic_anchored |
| 39.27s | ding | — | — | signal candidate (low confidence) |
| 39.54s | pop | — | text label "Clea" appears | signal candidate (low confidence) |
| 39.93s | hit | — | — | signal candidate (low confidence) |
| 40.16s | pop | — | text label "EarnEdits works " appears | signal candidate (low confidence) |

</details>

- Source: location sound (live_sync 65%, library_editor 24%, ai_native 12%)
  - The picture is mostly live footage: the ambience is most likely location sound
  - Cartoon SFX in 3D / animated videos are also often procedurally synthesised or added from a library (e.g. the capsule-cinema plush recipe synthesises them)
- Remake: Place by timestamp: capsule-cinema SoundEffectsTool / an SFX library, or synthesise procedurally like the plush recipe (pitched to the music key)

## Camera, lighting and editing

- Visual style: Faceless historical explainer, narrator-led. The hero is a historical figure shown as a painted portrait plus a full-body AI/costumed figure; every other human is hands, a walking silhouette or a vint
- Framing: shot size close-up 20%, medium close-up 17%, close-up of chart 13%; camera angle eye level; subject is the in-focus region (no face; shot size is an estimate)
- Camera: moving camera (gimbal / handheld pan) 87%, fixed camera (tripod / mount / on the desk) 13%; typical move pull-out
- Lighting: soft frontal light (flat light). Key light frontal (from the camera side; both sides of the subject about equally bright), at subject height; lighting ratio about 1.1:1 (0.2 stops); hard light (sharp shadow edge); colour temperature cool (daylight / cool-white LED); background clearly blurred (shallow depth of field / portrait mode)
- Grade: natural (close to the original colours); normal saturation, normal contrast, normal blacks, overall cool
- Editing: 14.7 cuts per minute, 4.16s average live-action shot; 6 camera set-up(s) / location(s); 0 jump cut(s) and 0 punch-in(s) within the same set-up; inserts (screenshots / screen recordings / cards / stock) take 8%; 29% of cuts land in pauses of the speech
- Format: tabletop / object shoot (face as subject 6%, objects / hands as subject 94%, handheld 87%); image readers: 9:16 vertical, 1080x1920, 30fps, 40.9s. Faceless. Single female narrator throughout (Whisper transcript, 16 lines). No on-screen presenter. Ends with a product CTA for EarnEdits.com — the story IS the portfolio demo.

**Shooting plan for the remake**

1. Format: tabletop / object shoot
2. Framing: mostly close-up, eye level
3. Camera: moving camera (gimbal / handheld pan) 87%, fixed camera (tripod / mount / on the desk) 13%; typical move pull-out
4. Lighting: soft frontal light (flat light) — a large source from the camera side, almost no shadow on the subject: facing a window, a ring light, or a big softbox behind the camera
5. Editing: 14.7 cuts per minute, 4.16s average live-action shot; 6 camera set-up(s) / location(s); 0 jump cut(s) and 0 punch-in(s) within the same set-up; inserts (screenshots / screen recordings / cards / stock) take 8%; 29% of cuts land in pauses of the speech

Gear:
- one large soft light straight above the desk / behind the camera (or two, symmetrical at 45°)
- white desk or white cards to bounce; shadows go lighter
- Note: background clearly blurred (shallow depth of field / portrait mode)

<details><summary>Per-item measurements and image readings (21)</summary>

| Aspect | Item | Verdict | Sources |
|---|---|---|---|
| Framing | shot size | close-up | measured; agent review |
| Framing | camera angle | eye level | agent review |
| Framing | composition | each beat fills the frame in turn | agent review |
| Camera | camera support | moving camera | measured: moving camera (gimbal / handheld pan); agent review |
| Camera | lens | normal | agent review |
| Camera | speed | iris wipes between beats | agent review |
| Camera | set-ups / locations | 6 set-ups: (1) hospital exterior night, (2) OR, (3) sky-field portrait stage, (4) graph-paper desk (photo + chart cards), (5) corridor void with doors, (6) sink / newspaper / microscope / spotlight hand, (7) laptop desk. Everything is composited on two recurring stages: the graph-paper desk and a flat void. | agent review |
| Camera | likely gear | To confirm — mixed stock footage, AI-generated figures, 3D microbes and template graphics; no camera metadata survives. 24fps source upconverted to 30fps (period-2 sharpness oscillation, no duplicate frames). | agent review |
| Lighting | location | paper desk stage | agent review |
| Lighting | key light | soft frontal | agent review |
| Lighting | soft / hard | hard light (sharp shadow edge) | measured; agent review: soft |
| Lighting | fill | even | agent review |
| Lighting | rim / backlight | red rim on roofline | agent review |
| Lighting | practicals | tap, stethoscope | agent review |
| Lighting | colour temperature | cool (daylight / cool-white LED) | measured; agent review: neutral |
| Lighting | lighting set-up | soft frontal light (flat light) | agent review |
| Lighting | overall lighting | Cool daylight key throughout. Red practical glow in the hospital opening; hard spotlight cone in the closing moral; flat soft light on the paper-desk scenes. | agent review |
| Grade | colour grade | natural (close to the original colours) | measured; agent review: white sink, green plunge, red fabric, black newspaper type; halftone overlay |
| Grade | overall grade | Halftone dot texture overlay on everything (print/comic grain). Colour story: red (danger) -> bright blue/green sky-field (hope) -> black/red chart (evidence) -> green plunge (result) -> red newspaper/microbes (vindication) -> white (moral + CTA). | agent review |
| Editing | editing style | 11 tool shots but ~15 real scenes: shot_008 holds 4 scenes (handwash, green plunge, clipboard, newspaper) and wipes/irises hide cuts elsewhere. Real pace ~22 cuts/min, ~2.7s average scene. Transitions are circular iris wipes between acts, not hard cuts. Every beat lands on one narration sentence; kinetic type slides in word by word and SFX pops land on text entrances. | agent review |
| Format | video format | 9:16 vertical, 1080x1920, 30fps, 40.9s. Faceless. Single female narrator throughout (Whisper transcript, 16 lines). No on-screen presenter. Ends with a product CTA for EarnEdits.com — the story IS the portfolio demo. | measured: tabletop / object shoot; agent review |

</details>

- Note: lighting ratio, soft / hard, colour temperature and shot size are measured on the subject's pixels (the face when there is one, otherwise the in-focus region, which is an estimate); platform transcodes crush the shadows, so hardness and fill read conservative; camera angle, light source, catchlight and rim light follow the image readers. Where measurement and readers disagree, both are listed.

## Packaging layer (subtitles / styled text / stickers / sound-effect hits)

- 6 subtitle lines (middle/top, up to 1 rows): grey text, grey outline, line height 3.8%; entrance: hard in×4, fade in×2; keywords change colour as they are spoken
- styled text ×10 (large size, red fill, blue fill, tilted, multi-colour / gradient): "DISCOVERED", "AT COULDSAVE L", "THE DEATH RATE", "DOCTORS", "HIS IDEA.", "The Daily Chrv" …
- text label ×124 (3 of them follow an object): "HOSPITAL", "HOSPITAL", "ASPLE", "LIVES", "TCOUL", "1840s" …
- SFX hits on: text label in ×18, styled text in ×4, subtitle in ×1
- Placed by spoken line ×1 (with new wording they follow the line, not the old second): styled text "AT COULDSAVE L" → 0.2s before "HABITTHAT"
- Exports: `packaging/subtitles.srt`, `packaging/overlays.ass`, `packaging/timeline.json` (SRT is the subtitle timeline; ASS carries colour, outline, position and entrance animation, swap in the original font; timeline.json is the full timeline)

<details><summary>text timeline (120 rows)</summary>

| Time | Kind | Text | Style | In / out | SFX |
|---|---|---|---|---|---|
| 0.50–0.60s | text label | HOSPITAL | blue text, white outline, line height 4.9% (about 94px) | hard in / hard out | — |
| 1.00–1.10s | text label | HOSPITAL | white text, blue outline, line height 3.0% (about 59px) | hard in / hard out | — |
| 5.00–5.10s | styled text | DISCOVERED | red text, bold, line height 4.8% (about 92px) | hard in / hard out | — |
| 5.50–5.60s | text label | ASPLE | blue text, line height 5.0% (about 96px) | hard in / hard out | ding |
| 5.80–7.60s | styled text | AT COULDSAVE LIVES | blue text, blue outline, line height 6.4% (about 123px) | hard out | — |
| 6.00–6.10s | subtitle | HABITTHAT | blue text, line height 4.9% (about 94px) | hard in / hard out | — |
| 7.50–7.60s | text label | LIVES | blue text, blue outline, line height 6.4% (about 123px) | hard in / hard out | ding |
| 7.50–7.60s | text label | TCOUL | blue text, blue outline, line height 7.9% (about 151px) | hard in / hard out | — |
| 8.50–9.60s | subtitle · follows an object | Ignaz Semmelweis | red text, keywords highlighted in black, line height 3.5% (about 68px) | fade in / fade out | — |
| 10.00–10.20s | text label | 1840s | grey text, grey outline, line height 19.4% (about 372px) | hard in / hard out | ding |
| 12.50–12.60s | text label | Women Deaths | grey text, line height 13.6% (about 261px) | hard in / hard out | whoosh |
| 13.00–13.10s | text label | WomenDeaths | grey text, orange box, line height 14.0% (about 268px) | hard in / hard out | whoosh |
| 13.00–13.10s | text label | 1848 | grey text, line height 2.6% (about 50px) | hard in / hard out | — |
| 13.50–13.60s | text label | 1846 | grey text, line height 2.4% (about 46px) | hard in / hard out | ding |
| 13.50–13.60s | text label | 1850 | grey text, line height 2.3% (about 44px) | hard in / hard out | — |
| 13.50–13.60s | text label | 1856 | grey text, line height 2.3% (about 44px) | hard in / hard out | — |
| 14.00–14.10s | text label | 1854 ⏎ Years | grey text, grey outline, line height 2.5% (about 49px) | hard in / hard out | ding |
| 14.00–14.10s | text label | 1850 | grey text, line height 2.5% (about 48px) | hard in / hard out | — |
| 14.00–14.10s | text label | 1852 | grey text, line height 2.3% (about 45px) | hard in / hard out | — |
| 14.50–14.60s | text label | 1860 | grey text, line height 2.3% (about 45px) | hard in / hard out | — |
| 14.50–14.60s | text label | 1858 | grey text, line height 2.3% (about 44px) | hard in / hard out | — |
| 14.50–14.60s | text label | 1856 | grey text, line height 2.7% (about 52px) | hard in / hard out | — |
| 14.50–14.60s | text label | 1854 ⏎ Years | grey text, grey outline, line height 2.4% (about 47px) | hard in / hard out | — |
| 14.50–14.60s | text label | 1852 | grey text, line height 2.3% (about 44px) | hard in / hard out | — |
| 15.00–15.10s | text label | 1860 | black text, keywords highlighted in grey, line height 2.8% (about 54px) | hard in / hard out | — |
| 15.00–15.10s | text label | 1858 | black text, line height 2.8% (about 54px) | hard in / hard out | — |
| 15.00–15.10s | text label | 1856 | grey text, line height 2.7% (about 52px) | hard in / hard out | — |
| 15.00–15.10s | text label | 1854 | black text, keywords highlighted in grey, line height 3.0% (about 57px) | hard in / hard out | — |
| 15.50–15.60s | text label | Autopsy Room | grey text, white outline, keywords highlighted in black, line height 4.3% (about 83px) | hard in / hard out | whoosh |
| 16.00–16.80s | subtitle · follows an object | Autopsy Room | grey text, grey outline, line height 3.6% (about 69px) | hard in / fade out | — |
| 16.90–17.20s | subtitle | Autopsy Room | grey text, grey outline, line height 4.0% (about 76px) | hard in / hard out | — |
| 18.50–18.60s | subtitle | ntRoom | grey text, grey outline, line height 3.4% (about 66px) | hard in / hard out | — |
| 21.00–21.10s | text label | HAND | grey text, line height 2.5% (about 48px) | hard in / hard out | whoosh |
| 21.00–21.10s | text label | DISINFECTA | grey text, line height 2.4% (about 46px) | hard in / hard out | — |
| 24.00–25.20s | styled text | THE DEATH RATE | grey text, line height 3.5% (about 67px) | hard in / hard out | ding |
| 26.00–26.60s | styled text · follows an object | DOCTORS | grey text, grey outline, line height 6.3% (about 121px) | fade in / fade out | pop |
| 26.50–26.60s | styled text | HIS IDEA. | grey text, line height 6.6% (about 127px) | hard in / hard out | ding |
| 27.50–27.60s | styled text | The Daily Chrvcide | grey text, grey outline, line height 8.1% (about 156px) | hard in / hard out | whoosh |
| 27.50–27.60s | text label | Scientific evidenc ⏎ cause disease | black text, grey outline, white box, line height 9.1% (about 174px) | hard in / hard out | — |
| 27.50–27.60s | text label | confirms microbe | black text, grey outline, line height 9.8% (about 188px) | hard in / hard out | — |
| 27.50–27.60s | text label | ATurning | grey text, line height 3.0% (about 59px) | hard in / hard out | — |
| 27.50–27.60s | text label | Point in | grey text, line height 2.7% (about 51px) | hard in / hard out | — |
| 28.00–28.10s | text label | evidence | black text, line height 5.0% (about 96px) | hard in / hard out | whoosh |
| 28.00–28.60s | text label · follows an object | confirms | black text, yellow outline, line height 5.7% (about 110px) | hard in | — |
| 28.00–28.10s | text label | Germtheory,oncedoubted,snowprovenbynewre | white text, line height 4.1% (about 78px) | hard in / hard out | — |
| 28.00–28.10s | text label | showing thatmicroscopicorganisms areresp | white text, keywords highlighted in black, line height 3.9% (about 75px) | hard in / hard out | — |
| 28.00–28.10s | text label | A Turning ⏎ Medicine | black text, line height 2.1% (about 40px) | hard in / hard out | — |
| 28.00–28.10s | text label | Pointin | grey text, keywords highlighted in black, line height 1.9% (about 36px) | hard in / hard out | — |
| 28.00–28.10s | text label | confirmed that tiny | grey text, line height 1.9% (about 37px) | hard in / hard out | — |
| 28.00–28.10s | text label | microorganisms- | grey text, line height 1.8% (about 35px) | hard in / hard out | — |
| 28.00–28.10s | text label | are thereal causeof | white text, line height 1.9% (about 36px) | hard in / hard out | — |
| 28.00–28.60s | text label | Healthier Lives ⏎ theory opensthedoorto  | white text, keywords highlighted in black, line height 2.5% (about 47px) | type-on | — |
| 28.00–28.10s | text label | The confirmation of germ ⏎ bettrntaonvcc | white text, line height 2.1% (about 41px) | hard in / hard out | — |
| 28.00–28.10s | text label | theory opensthe door to ⏎ andmedical tre | white text, line height 2.3% (about 44px) | hard in / hard out | — |
| 28.00–28.10s | text label | reuctionin the ead | white text, line height 1.9% (about 36px) | hard in / hard out | — |
| 28.00–28.10s | text label | ofdisease | grey text, line height 1.1% (about 21px) | hard in / hard out | — |
| 28.00–29.10s | text label | supporisthegerm ⏎ waythe world ⏎ and tre | white text, line height 2.1% (about 40px) | hard in / fade out (bounces / changes colour midway) | — |
| 28.00–29.10s | text label | cleanercommunities | orange text, line height 2.5% (about 48px) | hard in | — |
| 28.40–28.70s | text label | Pointin ⏎ Years ofresearch have ⏎ microo | white text, keywords highlighted in black, line height 2.3% (about 44px) | hard in / hard out | — |
| 28.40–28.60s | styled text | and treats illness. | white text, keywords highlighted in grey, line height 2.2% (about 42px) | hard in / hard out | — |
| 28.50–30.60s | text label | MONDAY, | white text, line height 1.5% (about 28px) | hard in / slide out (bounces / changes colour midway) | — |
| 28.50–30.60s | text label | APR12.1885 | white text, line height 1.8% (about 35px) | hard in / slide out (bounces / changes colour midway) | — |
| 28.50–28.60s | text label | SCIENCE ⏎ WORLD | white text, keywords highlighted in grey, line height 1.6% (about 30px) | hard in / hard out | — |
| 28.50–30.60s | styled text | REALLYGREATSITE.COM | grey text, keywords highlighted in grey, line height 2.4% (about 46px) | hard in / fade out (bounces / changes colour midway) | — |
| 28.50–30.60s | text label | ADAILY NEWSPAPER FOBABRIGHTER TOMOROW | white text, line height 3.7% (about 70px) | hard in (bounces / changes colour midway) | — |
| 28.50–30.10s | styled text | VOL.21.NO.184 | grey text, keywords highlighted in grey, line height 2.1% (about 41px) | hard in (bounces / changes colour midway) | — |
| 28.50–28.70s | text label | s microbes ⏎ showing that microscopic or | black text, white outline, white box, line height 6.0% (about 115px) | hard in / hard out | — |
| 28.50–28.60s | text label | Germthryncedoubtedisnowprovenbywresearch | black text, white box, line height 6.3% (about 122px) | hard in / hard out | — |
| 28.50–28.60s | text label | andmedical reatents | white text, line height 2.8% (about 54px) | hard in / hard out | — |
| 29.00–29.20s | text label | cause disease | black text, yellow outline, line height 7.1% (about 137px) | hard in / hard out | — |
| 29.00–29.60s | text label | confirmed that tiny | grey text, line height 2.7% (about 52px) | hard in | — |
| 29.00–29.10s | text label | ingthe | grey text, line height 1.6% (about 30px) | hard in / hard out | — |
| 29.00–29.10s | text label | Healthier Lives ⏎ bettertotn ⏎ ahealther | white text, line height 2.7% (about 52px) | hard in / hard out | — |
| 29.00–29.10s | text label | The confrmation of germ | grey text, white box, keywords highlighted in black, line height 2.8% (about 54px) | hard in / hard out | — |
| 29.00–29.60s | text label | theoryopensthedoorto | white text, line height 3.1% (about 59px) | hard in | — |
| 29.00–30.10s | text label | reductionin the spread | orange text, line height 2.8% (about 53px) | fade out | — |
| 29.00–30.10s | text label | of disease | orange text, line height 1.6% (about 30px) | hard out (bounces / changes colour midway) | — |
| 29.00–31.40s | text label · follows an object | 37.0 | white text, grey outline, line height 5.7% (about 109px) | fade in / hard out | — |
| 29.00–30.10s | text label | The Daily Chronicle ⏎ Scientific evidenc | black text, yellow outline, line height 7.7% (about 148px) | fade in | — |
| 29.50–29.60s | text label | HEALTH | brown text, line height 2.0% (about 39px) | hard in / hard out | — |
| 29.50–30.10s | text label | Germthryoncedoubted,isnowprovenbywresear | black text, yellow outline, line height 7.1% (about 137px) | hard in / hard out | — |
| 29.50–29.70s | text label | nowknownas germs ⏎ evidence strongly ⏎ w | white text, keywords highlighted in grey, line height 2.6% (about 50px) | hard in / hard out | — |
| 29.50–29.70s | text label | are thereal causeof ⏎ theory,changing th | white text, keywords highlighted in grey, line height 2.7% (about 51px) | hard in / hard out | — |
| 29.50–29.60s | text label | NewDiscoveries, | black text, line height 2.8% (about 54px) | hard in / hard out | — |
| 29.50–30.60s | text label | NewDiscoveries, ⏎ The confirmation of ge | white text, keywords highlighted in grey, line height 2.9% (about 55px) | fade in / fade out | — |
| 29.50–29.70s | text label | redaction in the spread | white text, line height 2.8% (about 54px) | hard in / hard out | — |
| 29.50–30.60s | text label | HealthierLives ⏎ bettrantoncn | white text, line height 2.9% (about 55px) | fade in / fade out | — |
| 29.90–30.20s | text label | A Turning | grey text, line height 3.0% (about 57px) | hard in / hard out | — |
| 30.00–30.20s | text label | SCIENCE ⏎ WORLD | white text, keywords highlighted in grey, line height 1.6% (about 31px) | hard in | whoosh |
| 30.00–30.20s | text label | SOCIETY | grey text, line height 1.5% (about 28px) | hard in | — |
| 30.00–30.10s | text label | confirms microbes | black text, yellow outline, line height 9.4% (about 181px) | hard in / hard out | — |
| 30.00–30.10s | text label | Medicine ⏎ confirmed that tiny ⏎ are the | white text, keywords highlighted in grey, line height 2.6% (about 50px) | hard in / hard out | — |
| 30.00–30.60s | text label | nowknownas germs ⏎ diseases.This scienti | white text, line height 2.8% (about 54px) | fade in | — |
| 30.00–30.70s | text label | Global Impact | grey text, keywords highlighted in black, line height 2.6% (about 50px) | hard in / fade out | — |
| 30.00–30.60s | text label | Thenewscentif cnns ⏎ wordwide.leading to | white text, line height 2.8% (about 53px) | fade in | — |
| 30.00–30.20s | text label | cleaner comunite | orange text, line height 2.7% (about 51px) | hard in | — |
| 30.00–30.60s | text label | safer | orange text, line height 0.9% (about 17px) | — | — |
| 30.00–30.20s | text label | hostalsandimt | white text, line height 3.2% (about 61px) | hard in | — |
| 30.30–31.10s | text label | Germthryoncedoubted,isnowprovenbynwrsear | black text, yellow outline, line height 7.2% (about 138px) | fade in / hard out | — |
| 30.30–30.80s | text label | causec | black text, yellow outline, line height 5.0% (about 96px) | fade in / fade out | — |
| 30.40–30.80s | text label | disease | black text, yellow outline, line height 5.2% (about 99px) | hard in / fade out | — |
| 30.40–30.70s | text label | and treatsillness. | white text, keywords highlighted in grey, line height 2.3% (about 45px) | hard in / fade out | — |
| 30.50–30.60s | text label | The Daily Chronicle ⏎ confirmsmicrobes ⏎ | black text, line height 7.6% (about 146px) | hard in / hard out | ding |
| 30.50–30.80s | text label | SCIENCE ⏎ WORLD ⏎ VOL.2,NO.184 | white text, keywords highlighted in grey, line height 1.8% (about 35px) | hard in / fade out | — |
| 30.50–30.60s | text label | Scientific evidence | black text, yellow outline, line height 9.6% (about 185px) | hard in / hard out | — |
| 30.50–30.60s | text label | Pointin ⏎ confirmed that tiny ⏎ are ther | white text, line height 2.5% (about 48px) | hard in / hard out | — |
| 30.50–30.60s | text label | cleaner commnitue | white text, line height 2.9% (about 55px) | hard in / hard out | — |
| 30.50–30.60s | text label | hospitals andasiniticant | white text, line height 3.2% (about 61px) | hard in / hard out | — |
| 30.50–30.60s | text label | theoryopensthedoorto | white text, line height 3.2% (about 61px) | hard in / hard out | — |
| 30.50–30.60s | text label | nactionin thespread | orange text, line height 2.9% (about 55px) | hard in / hard out | — |
| 30.50–30.60s | text label | markingamjorsepfowad | white text, line height 3.3% (about 63px) | hard in / hard out | — |
| 30.50–30.60s | text label | of disease | orange text, line height 1.7% (about 33px) | hard in / hard out | — |
| 32.50–32.60s | styled text | discovered | black text, grey outline, line height 14.1% (about 271px) | hard in / hard out | — |
| 33.00–34.10s | text label | hands | black text, line height 6.6% (about 127px) | hard in | — |
| 34.50–35.10s | text label · follows an object | 山 | orange text, orange outline, keywords highlighted in grey, line height 22.2% (about 426px) | fade in / shrink out | whoosh |
| 34.50–35.40s | text label | lives. | black text, white outline, line height 4.9% (about 94px) | fade out | — |
| 36.00–37.10s | text label | THE EDITORS | red text, line height 5.2% (about 100px) | slide in / slide out | — |
| 36.30–36.60s | text label | LIKE | grey text, line height 6.4% (about 123px) | hard in / hard out | — |
| 36.40–37.50s | subtitle | MAKINGWORK | grey text, line height 4.0% (about 77px) | fade in / hard out | ding |
| 37.00–37.10s | text label | LKETHIS | black text, grey outline, line height 5.9% (about 113px) | hard in / hard out | pop |

</details>

| Time | Layer | Spoken line |
|---|---|---|
| 5.80s | styled text "AT COULDSAVE L" | 0.2s before "HABITTHAT" |

Remake: burn subtitles and styled text in with `packaging/overlays.ass` (ffmpeg -vf ass=overlays.ass), or rebuild them from timeline.json in CapCut / Remotion; stickers and GIFs need matching assets (meme / GIF libraries), crops are under packaging/.

## Remake plan

**1 3D render shot → 1 generation unit, 1 Seedance 2.5 call; live action 9 shots → 7 scenes, 8 camera setups; code render / screen capture 1 shot → 1 code project**

- The default engine Seedance 2.0（含 Mini / Fast） cannot generate several shots in one call; with it you would generate shot by shot, 1 times. This plan is for Seedance 2.5 (≤30s per call, multi-shot in one call), 1 call in total
- Grouping: AI shots in the same scene joined by hard cuts are generated in one call; ≤30s per call; consecutive hard cuts inside a unit preferably ≤8s, at most 10s; split at dissolves / fades and scene changes
- Audio: the model can generate action sound effects and ambience along with the picture; voice-over is better done as separate TTS and mixed in, so copy and timing stay editable
- Packaging: the styled text, text label on the generated shots is post-production packaging: keep it out of the prompts, erase it from reference frames, and lay it back on from the packaging timeline after generation (assemble --overlays)

### Generation units

| Unit | Shots | Time | Duration | Mode | Continuity |
|---|---|---|---|---|---|
| G1 | #9 | 32.5–35.5s | 3.0s | single shot | first frame: generate an image matching the composition of source shot 9's first frame (shots/shot_009_first.jpg) |

**G1 · 3D render · shots #9 · 3.0s**

- References: `@视频1` source clip 32.5–35.5s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- First-frame image prompt: Red 3D microbes floating in a circular microscope view; then a single open hand rising from below into a cone of white spotlight on graph paper
- Generate 4s and trim to 3.0s (very short shots are unstable when generated on their own)
- Alternative: a 3D project. Have an LLM write a Blender script or a Three.js scene; model the characters / props once and render each shot from its own camera. Best for multiple angles and character consistency, and changing copy or shots is just a code change

```text
Vertical 9:16; high key (bright overall, almost no shadows), soft light (almost no lit / shadow edge), cool (daylight / cool-white LED), background slightly soft. Follow the action, camera movement and cutting rhythm of @视频1.
Microbes drift in a red microscope circle, then a hand rises into a spotlight as small italic words appear one by one
```

<details><summary>English prompt</summary>

```text
Microbes drift in a red microscope circle, then a hand rises into a spotlight as small italic words appear one by one
```

</details>

### Shooting scenes

Shoot every shot of one scene before moving to the next; within a scene, shoot the wider sizes first and the close-ups last so the lighting is set only once. Leave about 1s of handle at both ends of every take.

**S1**: shots #1 (3.47s on screen); Night push-in on a red-lit hospital exterior: glowing red-cross sign, red windows, an ambulance passes at the bottom. Narration hook: 'Doctors were unknowingly killing their own patients.'
- Lighting: outdoor soft light (overcast / open shade), frontal (from the camera side; both sides of the subject about equally bright), about 1.2:1 (0.2 stops), cool (daylight / cool-white LED)
- Setup wide · moving camera (gimbal / handheld pan) · push-in: shots #1, 3.47s on screen, shoot about 5.5s

**S2**: shots #2 (4.37s on screen); Camera pushes into one lit hospital window to a surgeon operating, then a blue circular iris wipe opens onto a bright sky over a green field, with Semmelweis's painted portrait on a red card. Kinetic line begins: '...discovered a simple habit that could save lives.'
- Lighting: high key (bright overall, almost no shadows), frontal (from the camera side; both sides of the subject about equally bright), about 1.3:1 (0.4 stops), cool (daylight / cool-white LED)
- Setup medium close-up · moving camera (gimbal / handheld pan) · pull-out: shots #2, 4.37s on screen, shoot about 6.4s

**S3**: shots #3 (2.17s on screen); Full-body Semmelweis in a 19th-century study raises his open hand; a torn-paper black label reads 'Ignaz Semmelweis' in red serif. Narration names him.
- Lighting: three-quarter key + fill (standard set-up), frame left, three-quarter front, about 1.4:1 (0.5 stops), warm (about 3000–4000K)
- Setup medium close-up · moving camera (gimbal / handheld pan) · pull-out: shots #3, 2.17s on screen, shoot about 4.2s

**S4**: shots #4, #5, #7 (10.1s on screen); '1840s' in big serif italic on graph paper; a taped vintage photo card of mothers in a maternity ward slides in. Narration sets the time and the victims: women dying of childbirth fever.
- Lighting: backlit / background brighter than subject, frontal (from the camera side; both sides of the subject about equally bright), about 1.1:1 (0.1 stops), cool (daylight / cool-white LED)
- Setup full shot · moving camera (gimbal / handheld pan) · pull-out: shots #7, 4.63s on screen, shoot about 6.6s
- Setup close-up · moving camera (gimbal / handheld pan) · pan / track/pull-out: shots #4, #5, 5.47s on screen, shoot about 9.5s

**S5**: shots #6 (5.03s on screen); The red deaths curve climbs and accelerates across 1850-1860 as the camera tracks along it, while the narration explains doctors went from autopsies to patients without washing their hands.
- Lighting: soft frontal light (flat light), frontal (from the camera side; both sides of the subject about equally bright), about 1.1:1 (0.1 stops), cool (daylight / cool-white LED)
- Setup close-up · moving camera (gimbal / handheld pan) · pan / track: shots #6, 5.03s on screen, shoot about 7.0s

**S6**: shots #8 (7.37s on screen); Four beats in one tool shot: (1) POV hands washing at a modern sink; (2) green curve plunges with 'THE DEATH RATE DROPPED DRAMATICALLY'; (3) clipboard on wood: 'DOCTORS REJECTED HIS IDEA.'; (4) newspaper on red fabric with stethoscope and thermometer: 'Scientific evidence confirms microbes cause disease'.
- Lighting: soft frontal light (flat light), frontal (from the camera side; both sides of the subject about equally bright), about 1.1:1 (0.2 stops), warm (about 3000–4000K)
- Setup close-up · moving camera (gimbal / handheld pan) · pull-out: shots #8, 7.37s on screen, shoot about 9.4s

**S7**: shots #11 (4.97s on screen); Outro title in red/black kinetic type, then a laptop product pitch for EarnEdits.com: category grid, Before/After edit, timeline UI, search bar typing 'EarnEdits.com'. Narration: 'The editors making work like this started with a project file from earnedits.com.'
- Lighting: soft frontal light (flat light), frontal (from the camera side; both sides of the subject about equally bright), about 1.1:1 (0.2 stops), cool (daylight / cool-white LED)
- Setup medium · fixed camera (tripod / mount / on the desk) · static: shots #11, 4.97s on screen, shoot about 7.0s

### Code composition

One Remotion / HTML project rebuilt from the text tracks and layout (text and UI are 100% controllable; changing copy is a data change). An LLM can write this project directly.

- Part 1: shots #10 (35.5–35.9s)

Remake assets (all in the report folder; hand them over together with the data below to whoever writes the code, or to an LLM):
- `shots/shot_XXX_first.jpg` / `_last.jpg`: first / last frame of each shot at full size, for layout, type size and margins
- `shots/shot_XXX_strip.jpg`: key frames about every 0.5 s, to follow the animation
- `shots/shot_XXX_elements.jpg` and `_el_NN.jpg` / `_st_NN.jpg` / `_ly_NN.jpg`: full-size crop of every element once settled, numbered as in the motion timeline; redraw shapes from them, cut out icons, logos and illustrations that cannot be redrawn
- `packaging/overlays.ass`, `packaging/timeline.json`: timing, position and colour of the text

How to build the pictures (by the measured picture type):
- UI / document: HTML / CSS cards and layout matched to the frame (radius, shadow, type sizes), elements enter with spring(); a real UI can be screen-recorded

| Shot | Time | Build | Picture | Camera | Colours | On-screen text |
|---|---|---|---|---|---|---|
| #10 | 35.5–35.9s | UI / document | Flash/transition frame into the outro: white paper, one small red word 'THE' appearing. | static frame, elements move inside it | ground #e0dee0 · #e6e6ea #edecf1 #d7d5d7 #cdcbce | — |

Per-shot motion timeline (measured: positions in % of frame width / height, colours sampled once the element settles; read together with the key-frame strip)

<details><summary>Motion #10 35.5–35.9s · 1 events</summary>

![#10 35.5–35.9s](shots/shot_010_strip.jpg)

- Ground #e0dee0; other main colours #e6e6ea #edecf1 #d7d5d7 #cdcbce
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#10 35.5–35.9s](shots/shot_010_elements.jpg)

- S1. never moves: shape / text block · x 14%–90%, y 0%–55% · #efecee · [crop](shots/shot_010_st_01.jpg)
- S2. never moves: shape / text block · x 17%–20%, y 13%–16% · #eae8ea · [crop](shots/shot_010_st_02.jpg)
- S3. never moves: shape / text block · x 89%–91%, y 27%–33% · #ebe8ea · [crop](shots/shot_010_st_03.jpg)
- S4. never moves: shape / text block · x 77%–80%, y 43%–45% · #ebe8ea · [crop](shots/shot_010_st_04.jpg)
- S5. never moves: shape / text block · x 20%–23%, y 45%–48% · #ece9eb · [crop](shots/shot_010_st_05.jpg)
- S6. never moves: shape / text block · x 26%–28%, y 48%–52% · #eae6ea · [crop](shots/shot_010_st_06.jpg)
- S7. never moves: shape / text block · x 58%–100%, y 64%–100% · #b2aeb0 · [crop](shots/shot_010_st_07.jpg)
- S8. never moves: shape / text block · x 0%–16%, y 93%–100% · #b5b1b3 · [crop](shots/shot_010_st_08.jpg)
1. 35.83–35.90s · middle left (x 13%–36%, y 40%–45%) · appears, instant · #e1d2d5 · [crop](shots/shot_010_el_01.jpg)

</details>

### Real material in the picture (the original files are needed)

9 shots, 37.47s (92%) contain real material (screen recordings, screenshots, photos, embedded video); a model cannot stand in for them:

- Shot #1 (00:00.000): live footage, whole frame
- Shot #2 (00:03.467): live footage, whole frame
- Shot #3 (00:07.833): live footage, whole frame
- Shot #4 (00:10.000): live footage, whole frame
- Shot #5 (00:12.500): live footage, whole frame
- Shot #6 (00:15.467): live footage, whole frame
- Shot #7 (00:20.500): live footage, whole frame
- Shot #8 (00:25.133): live footage, whole frame
- Shot #11 (00:35.900): live footage, whole frame

## Shot list

| # | Time | Length | Base picture | Material | Overlays | Camera | Picture | Remake |
|---|---|---|---|---|---|---|---|---|
| 1 | 00:00.000 | 3.47s | live action 50% | the user's real material: live footage | text | smooth move | Night push-in on a red-lit hospital exte… | reshoot · S1 |
| 2 | 00:03.467 | 4.37s | live action 68% | the user's real material: live footage | subtitle, styled text | smooth move | Camera pushes into one lit hospital wind… | reshoot · S2 |
| 3 | 00:07.833 | 2.17s | live action 44% | the user's real material: live footage | subtitle | smooth move | Full-body Semmelweis in a 19th-century s… | reshoot · S3 |
| 4 | 00:10.000 | 2.50s | live action 36% | the user's real material: live footage | — | smooth move | '1840s' in big serif italic on graph pap… | reshoot · S4 |
| 5 | 00:12.500 | 2.97s | live action 41% | the user's real material: live footage | subtitle, text | smooth move | An old chart card slides over the photo … | reshoot · S4 |
| 6 | 00:15.467 | 5.03s | live action 53% | the user's real material: live footage | subtitle, title | smooth move | The red deaths curve climbs and accelera… | reshoot · S5 |
| 7 | 00:20.500 | 4.63s | live action 40% | the user's real material: live footage | title, styled text | smooth move | A doctor in a white coat walks left-to-r… | reshoot · S4 |
| 8 | 00:25.133 | 7.37s | live action 51% | the user's real material: live footage | subtitle, styled text | smooth move | Four beats in one tool shot: (1) POV han… | reshoot · S6 |
| 9 | 00:32.500 | 3.00s | 3D render 45% | rendered by the creator | subtitle, text, styled text | smooth move | Microscope view of red 3D microbes, then… | AI generation / 3D render · G1 |
| 10 | 00:35.500 | 0.40s | code / template render 58% | rendered by the creator | — | static (subject moves) | Flash/transition frame into the outro: w… | code render · Part 1 |
| 11 | 00:35.900 | 4.97s | live action 28% | the user's real material: live footage | subtitle, text, title | static (subject moves) | Outro title in red/black kinetic type, t… | reshoot · S7 |

## Open questions

- Shot #1 (0.0–3.5s): live action at only 50% confidence, runner-up ai_video
- Shot #3 (7.8–10.0s): Tools say live action, the image review says AI-generated video; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- Shot #4 (10.0–12.5s): Tools say live action, the image review says still image + pan/zoom; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- Shot #5 (12.5–15.5s): Tools say live action, the image review says code / template render; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- Shot #6 (15.5–20.5s): Tools say live action, the image review says code / template render; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- Shot #7 (20.5–25.1s): Tools say live action, the image review says AI-generated video; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- Shot #8 (25.1–32.5s): Tools say live action, the image review says code / template render; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- Shot #9 (32.5–35.5s): 3D render at only 45% confidence, runner-up live_action
- Shot #10 (35.5–35.9s): code / template render at only 58% confidence, runner-up live_action
- Shot #11 (35.9–40.9s): Tools say live action, the image review says code / template render; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible

## Appendix

### Shot by shot

Evidence, probabilities, text tracks and prompts per shot. Folded by default.

<details><summary>#1 00:00.000–00:03.467 · live action + code / editor overlays (text labels); brings in real material (live footage)</summary>

![shot_001](shots/shot_001.jpg)

- Probabilities: live action 43%, AI-generated video 24%, 3D render 19%（fused_agent）
- Material: the user's real material: live footage
- Photographic texture: noise σ=1.75, 148 colours, 7% flat blocks
- Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.12) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- Temporal noise 1.32, 24% of pixels unchanged frame to frame: sensor noise is present, consistent with live action
- [spideyyy-agent review] Facade windows repeat identically: same room interior in every lit window, perfectly symmetrical building, no people visible
- [spideyyy-agent review] Tool pixel evidence argues live action (noise sigma 1.75, temporal noise 1.32, sensor noise present) so the call is split — to confirm whether this is a 3D render, AI video or a real building shot
- [spideyyy-agent review] Halftone dot texture overlays the whole frame (post effect, present across the entire reel)
- Picture: Night push-in on a red-lit hospital exterior: glowing red-cross sign, red windows, an ambulance passes at the bottom. Narration hook: 'Doctors were unknowingly killing their own patients.'
- Camera / lighting: wide; low angle; moving camera; outdoor soft light (overcast / open shade); key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.2:1 (0.2 stops); soft light (wide lit-to-shadow ramp)
- Text track (text/bottom): HOSPITAL
- Text track (text/middle): HOSPITAL
- Remake: Source is live action: reshoot per the shooting plan (shot size / camera setup / lighting); only fall back to AI image-to-video (first frame as reference) when a shoot is not possible; real material the user must supply: live footage (whole frame)
  - First-frame image prompt: Night exterior of a hospital, all windows glowing red, large red cross sign on the roof, ambulance in the foreground, dark stormy sky, halftone print texture, cinematic push-in
  - Video prompt: Slow push-in on a red-lit hospital building at night, windows glowing red, ambulance driving past in the foreground

</details>

<details><summary>#2 00:03.467–00:07.833 · live action + code / editor overlays (subtitles, styled text); brings in real material (live footage)</summary>

![shot_002](shots/shot_002.jpg)

- Probabilities: live action 68%, AI-generated video 20%, 3D render 3%（fused_agent）
- Material: the user's real material: live footage
- Photographic texture: noise σ=1.63, 160 colours, 2% flat blocks
- Temporal noise 1.56, 20% of pixels unchanged frame to frame: sensor noise is present, consistent with live action
- [spideyyy-agent review] OR shot looks like real stock: plausible monitor UI, natural gloved hands, surgical lamp glare
- [spideyyy-agent review] Semmelweis portrait is a painted historical portrait (flat painterly skin, red backdrop card) — a still, not footage
- [spideyyy-agent review] Sky and green field are a still photo revealed by a circular iris wipe; only the wipe moves
- Picture: Camera pushes into one lit hospital window to a surgeon operating, then a blue circular iris wipe opens onto a bright sky over a green field, with Semmelweis's painted portrait on a red card. Kinetic line begins: '...discovered a simple habit that could save lives.'
- Camera / lighting: medium close-up; eye level; moving camera; high key (bright overall, almost no shadows); key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.3:1 (0.4 stops); soft light (wide lit-to-shadow ramp)
- Text track (subtitle/middle): DISCOVERED / ASPLE / HABITTHAT / THAT COULD SAVE LIVE
- Remake: Source is live action: reshoot per the shooting plan (shot size / camera setup / lighting); only fall back to AI image-to-video (first frame as reference) when a shoot is not possible; real material the user must supply: live footage (whole frame)
  - First-frame image prompt: Surgeon in green scrubs operating under bright surgical lamps, monitors behind; then a painted portrait of a bearded 19th-century man on a red card floating over a bright blue sky and green field
  - Video prompt: Push into a hospital window to reveal a surgeon operating, then a circular iris wipe opens to a bright sky with a portrait card

</details>

<details><summary>#3 00:07.833–00:10.000 · live action + code / editor overlays (subtitles); brings in real material (live footage)</summary>

![shot_003](shots/shot_003.jpg)

- Probabilities: AI-generated video 37%, live action 36%, 3D render 9%（fused_agent）
- ⚠️ Disputed: Tools say live action, the image review says AI-generated video; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- Material: the user's real material: live footage
- Low-light shot: 28% of the frame is near-black but grainy (not a solid fill), flat blocks cover only 0% of the lit part, and there is a face: the flat blocks / small palette come from crushed shadows, not counted as rendered texture
- Photographic texture: noise σ=1.39, 128 colours, 2% flat blocks
- Temporal noise 1.63, 19% of pixels unchanged frame to frame: sensor noise is present, consistent with live action
- [spideyyy-agent review] Waxy over-smooth skin, stiff raised-hand pose, background anatomical posters slightly garbled
- [spideyyy-agent review] Figure barely moves — only a slow push-in — reads as a still portrait animated with Ken Burns
- [spideyyy-agent review] Cannot confirm real costumed actor vs AI-generated figure from pixels alone — to confirm
- Picture: Full-body Semmelweis in a 19th-century study raises his open hand; a torn-paper black label reads 'Ignaz Semmelweis' in red serif. Narration names him.
- Camera / lighting: medium close-up; eye level; moving camera; three-quarter key + fill (standard set-up); key light frame left, three-quarter front; lighting ratio about 1.4:1 (0.5 stops); hard light (sharp shadow edge)
- Text track (subtitle/middle): Semmelweis / Ignaz Semmelweis
- Remake: Source is live action: reshoot per the shooting plan (shot size / camera setup / lighting); only fall back to AI image-to-video (first frame as reference) when a shoot is not possible; real material the user must supply: live footage (whole frame)
  - First-frame image prompt: Bearded 19th-century man in a long black coat standing in a wood-panelled study with anatomical posters, right hand raised open-palm, torn black paper label with red serif text
  - Video prompt: Slow push-in on a standing 19th-century doctor raising his open hand in a study

</details>

<details><summary>#4 00:10.000–00:12.500 · live action; brings in real material (live footage)</summary>

![shot_004](shots/shot_004.jpg)

- Probabilities: live action 36%, 3D render 32%, AI-generated video 18%（fused_agent）
- ⚠️ Disputed: Tools say live action, the image review says still image + pan/zoom; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- Material: the user's real material: live footage
- Photographic texture: noise σ=1.54, 44 colours, 2% flat blocks
- Per-frame sharpness oscillates periodically (period 4 frames, correlation 0.51) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- Temporal noise 1.84, 17% of pixels unchanged frame to frame: sensor noise is present, consistent with live action
- [spideyyy-agent review] Grid paper, tape and photo card are flat graphic layers sliding as rigid cards
- [spideyyy-agent review] '1840s' is large black serif italic type laid on the paper
- [spideyyy-agent review] The B&W group photo of women is soft/blurred — real historical photo vs AI vintage-style image undecidable at this resolution (to confirm)
- Picture: '1840s' in big serif italic on graph paper; a taped vintage photo card of mothers in a maternity ward slides in. Narration sets the time and the victims: women dying of childbirth fever.
- Camera / lighting: close-up of paper desk; top-down; moving camera; backlit / background brighter than subject; key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.1:1 (0.1 stops); soft light (almost no lit / shadow edge)
- Text track (text/middle): 1840s
- Remake: Source is live action: reshoot per the shooting plan (shot size / camera setup / lighting); only fall back to AI image-to-video (first frame as reference) when a shoot is not possible; real material the user must supply: live footage (whole frame)
  - First-frame image prompt: Graph paper background with a large black serif '1840s' and a taped vintage black-and-white photo card of a group of women in 1840s dresses
  - Video prompt: A vintage photo card slides onto a graph-paper desk under a large '1840s' title

</details>

<details><summary>#5 00:12.500–00:15.467 · live action + code / editor overlays (subtitles, text labels); brings in real material (live footage)</summary>

![shot_005](shots/shot_005.jpg)

- Probabilities: live action 41%, 3D render 30%, AI-generated video 14%（fused_agent）
- ⚠️ Disputed: Tools say live action, the image review says code / template render; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- Text on objects in the scene (not subtitles): 1846, 1848, 1850
- Material: the user's real material: live footage
- Photographic texture: noise σ=1.74, 48 colours, 3% flat blocks
- Temporal noise 1.18, 36% of pixels unchanged frame to frame: sensor noise is present, consistent with live action
- [spideyyy-agent review] The chart is a designed blackboard-style graphic (axes 'Women Deaths' / 'Years' 1846-1854) taped over the photo card
- [spideyyy-agent review] Camera pans across it as a rigid layer; the red curve starts drawing itself
- Picture: An old chart card slides over the photo card; axes read 'Women Deaths' vs 'Years' 1846-1854. The red curve begins to draw itself from 1846.
- Camera / lighting: close-up of chart card; top-down; moving camera; soft frontal light (flat light); key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.1:1 (0.1 stops); hard light (sharp shadow edge)
- Text track (subtitle/bottom): 1858 / 1860 / 1856 / 1854
- Text track (subtitle/middle): Women Deaths / WomenDeaths
- Text track (subtitle/middle): 1846 / 1848 / 1850 / 1852
- Text track (subtitle/middle): Years / 1858 / 1860 / 1854
- Remake: Source is live action: reshoot per the shooting plan (shot size / camera setup / lighting); only fall back to AI image-to-video (first frame as reference) when a shoot is not possible; real material the user must supply: live footage (whole frame)
  - First-frame image prompt: Old black chart card taped onto graph paper, white axes labelled Women Deaths and Years 1846 to 1860, a thin red line starting to rise from the left
  - Video prompt: Camera pans across a vintage chart card as a red line begins drawing itself upward

</details>

<details><summary>#6 00:15.467–00:20.500 · live action + code / editor overlays (subtitles, title); brings in real material (live footage)</summary>

![shot_006](shots/shot_006.jpg)

- Probabilities: live action 53%, 3D render 19%, AI-generated video 17%（fused_agent）
- ⚠️ Disputed: Tools say live action, the image review says code / template render; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- Text on objects in the scene (not subtitles): Autopsy Room, Patient Room
- Material: the user's real material: live footage
- Photographic texture: noise σ=1.75, 74 colours, 8% flat blocks
- Temporal noise 1.35, 31% of pixels unchanged frame to frame: sensor noise is present, consistent with live action
- [spideyyy-agent review] The red line draws itself upward and steepens while the camera tracks along it — a classic animated line-chart
- [spideyyy-agent review] Axes continue to 1860; the curve accelerates, which is the visual argument (deaths rising)
- Picture: The red deaths curve climbs and accelerates across 1850-1860 as the camera tracks along it, while the narration explains doctors went from autopsies to patients without washing their hands.
- Camera / lighting: close-up of chart; top-down; moving camera; soft frontal light (flat light); key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.1:1 (0.1 stops); hard light (sharp shadow edge)
- Text track (subtitle/middle): ntRoom / Patient Room
- Text track (title/top): Autopsy Room
- Text track (title/top): Autopsy Room / Patient Room
- Remake: Source is live action: reshoot per the shooting plan (shot size / camera setup / lighting); only fall back to AI image-to-video (first frame as reference) when a shoot is not possible; real material the user must supply: live footage (whole frame)
  - First-frame image prompt: Close tracking view of a black chart where a red line curves steeply upward across the years 1850 to 1860
  - Video prompt: Camera tracks along a red line chart as the line draws itself upward and steepens

</details>

<details><summary>#7 00:20.500–00:25.133 · live action + code / editor overlays (title, styled text); brings in real material (live footage)</summary>

![shot_007](shots/shot_007.jpg)

- Probabilities: AI-generated video 36%, live action 33%, 3D render 17%（fused_agent）
- ⚠️ Disputed: Tools say live action, the image review says AI-generated video; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- Material: the user's real material: live footage
- Photographic texture: noise σ=1.52, 96 colours, 5% flat blocks
- Temporal noise 1.20, 35% of pixels unchanged frame to frame: sensor noise is present, consistent with live action
- [spideyyy-agent review] Empty gradient grey-blue void — no real location, no skirting, no ceiling
- [spideyyy-agent review] Doors are flat graphic signs ('Autopsy Room', 'Patient Room') sliding past like a side-scroller
- [spideyyy-agent review] Walk cycle is floaty with motion-blurred legs and a stiff torso; no contact shadow matching a real floor
- Picture: A doctor in a white coat walks left-to-right in profile past the 'Autopsy Room' door, crosses empty space, and enters the 'Patient Room' door. The cause is shown, not told: autopsy to patient, no handwashing in between.
- Camera / lighting: full shot; profile / side view; moving camera; soft frontal light (flat light); key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.1:1 (0.1 stops); soft light (almost no lit / shadow edge)
- Text track (title/top): HAND / DISINFECTA / THE DEATH RATE
- Text track (title/top): DROPPED DRAM / DROPPED DRAMATICALY
- Remake: Source is live action: reshoot per the shooting plan (shot size / camera setup / lighting); only fall back to AI image-to-video (first frame as reference) when a shoot is not possible; real material the user must supply: live footage (whole frame)
  - First-frame image prompt: A doctor in a white coat walking in profile across an empty pale blue-grey void, passing a wooden door labelled Autopsy Room, then another labelled Patient Room, flat side-scroller staging
  - Video prompt: A doctor walks left to right in profile past an Autopsy Room door, then enters a Patient Room door, in an empty studio void

</details>

<details><summary>#8 00:25.133–00:32.500 · live action + code / editor overlays (subtitles, styled text); brings in real material (live footage)</summary>

![shot_008](shots/shot_008.jpg)

- Probabilities: live action 43%, 3D render 27%, code / template render 8%（fused_agent）
- ⚠️ Disputed: Tools say live action, the image review says code / template render; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- Text on objects in the scene (not subtitles): New Disowenes, Henlies Liwes, The confirmation of germ, DOCTORS, REJECTED, Scientific evidenc
- Material: the user's real material: live footage
- Photographic texture: noise σ=1.26, 97 colours, 3% flat blocks
- Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.49) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- Temporal noise 1.49, 23% of pixels unchanged frame to frame: sensor noise is present, consistent with live action
- [spideyyy-agent review] UNDER-SEGMENTED: this tool shot holds 4 real scenes — handwash POV, green plunge chart, clipboard rejection, newspaper vindication. Recommend splitting at ~25.5 / ~26.5 / ~27.5s
- [spideyyy-agent review] Hands at a modern sink have real skin texture and water, with a 'HAND DISINFECTANT' bottle — real stock footage
- [spideyyy-agent review] Green plunge chart and 'THE DEATH RATE DROPPED DRAMATICALLY' are typewriter-style graphic type; clipboard 'DOCTORS REJECTED HIS IDEA.' is a designed card
- [spideyyy-agent review] Newspaper is a fictional designed front page ('The Daily Chronicle', Apr 12 1885, yellow-highlighted headline, stock microbe SEM photo) with a real stethoscope and a thermometer reading 37.0C as props
- [spideyyy-agent review] Red microbes at 32.4s are glossy 3D models inside a circular iris
- Picture: Four beats in one tool shot: (1) POV hands washing at a modern sink; (2) green curve plunges with 'THE DEATH RATE DROPPED DRAMATICALLY'; (3) clipboard on wood: 'DOCTORS REJECTED HIS IDEA.'; (4) newspaper on red fabric with stethoscope and thermometer: 'Scientific evidence confirms microbes cause disease'.
- Camera / lighting: close-up; top-down on sink and newspaper, eye level on clipboard; moving camera; soft frontal light (flat light); key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.1:1 (0.2 stops); hard light (sharp shadow edge)
- Text track (subtitle/bottom): New Disowenes / Henlies Liwes / The confirmation of germ / theory opensthe door to
- Text track (subtitle/bottom): 370℃ / 37.0
- Text track (subtitle/middle): DOCTORS / REJECTED / Scientific evidenc / confirms microbe
- Text track (subtitle/middle): HIS IDEA. / ATurning / Point in / Germtheory,oncedoubted,snowprovenbynewre
- Remake: Source is live action: reshoot per the shooting plan (shot size / camera setup / lighting); only fall back to AI image-to-video (first frame as reference) when a shoot is not possible; real material the user must supply: live footage (whole frame)
  - First-frame image prompt: POV hands washing under a tap with a hand disinfectant bottle; then a green line plunging down a black chart; then a clipboard reading DOCTORS REJECTED HIS IDEA; then a vintage newspaper front page with a yellow-highlighted headline, stethoscope and thermometer on red fabric
  - Video prompt: Hands wash at a sink, a green chart line plunges, a clipboard card reads DOCTORS REJECTED HIS IDEA, then a newspaper front page slides in with a stethoscope and thermometer

</details>

<details><summary>#9 00:32.500–00:35.500 · 3D render + code / editor overlays (subtitles, text labels, styled text)</summary>

![shot_009](shots/shot_009.jpg)

- Probabilities: 3D render 41%, live action 27%, AI-generated video 18%（fused_agent）
- Material: rendered by the creator
- Photographic texture: noise σ=1.53, 26 colours, 3% flat blocks
- Temporal noise 1.53, 28% of pixels unchanged frame to frame: sensor noise is present, consistent with live action
- [spideyyy-agent review] Red microbes are glossy 3D virus/bacterium models with depth-of-field blur inside a circular microscope iris
- [spideyyy-agent review] Then a hard cut to a white spotlight cone on grid paper with a real open hand rising from the bottom and small italic serif words appearing one by one ('that / could / ...')
- Picture: Microscope view of red 3D microbes, then a single open hand rises into a spotlight cone on grid paper as the moral lands: 'He didn't know about bacteria, but he discovered that clean hands could save lives.'
- Camera / lighting: close-up; top-down on paper; fixed camera; high key (bright overall, almost no shadows); key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.0:1 (0.0 stops); soft light (almost no lit / shadow edge)
- Text track (subtitle/middle): discovered / that / hands
- Text track (subtitle/middle): hands / lives.
- Text track (text/middle): 山
- Text track (text/middle): 山
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender
  - First-frame image prompt: Red 3D microbes floating in a circular microscope view; then a single open hand rising from below into a cone of white spotlight on graph paper
  - Video prompt: Microbes drift in a red microscope circle, then a hand rises into a spotlight as small italic words appear one by one

</details>

<details><summary>#10 00:35.500–00:35.900 · code / template render</summary>

![shot_010](shots/shot_010.jpg)

- Probabilities: code / template render 50%, live action 23%, film / TV footage 5%（fused_agent）
- Material: rendered by the creator
- [spideyyy-agent review] 0.4s flash frame — near-white paper with a single small red word 'THE' mid-animation; a transition frame into the outro title, not a scene
- Picture: Flash/transition frame into the outro: white paper, one small red word 'THE' appearing.
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#11 00:35.900–00:40.867 · live action + code / editor overlays (subtitles, text labels, title); brings in real material (live footage)</summary>

![shot_011](shots/shot_011.jpg)

- Probabilities: live action 28%, AI-generated video 27%, 3D render 23%（fused_agent）
- ⚠️ Disputed: Tools say live action, the image review says code / template render; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- Material: the user's real material: live footage
- Photographic texture: noise σ=1.21, 42 colours, 6% flat blocks
- [spideyyy-agent review] 'THE EDITORS MAKING WORK LIKE THIS' is kinetic red/black type on white paper texture, words appearing one by one
- [spideyyy-agent review] The laptop on a desk is a clean product render: flat brown texture, weak contact shadow, screen shows designed EarnEdits.com UI ('7 Categories - 7 different Styles', Before/After, timeline, search bar typing 'EarnEdits.com') — a graphic, not a real screen recording
- Picture: Outro title in red/black kinetic type, then a laptop product pitch for EarnEdits.com: category grid, Before/After edit, timeline UI, search bar typing 'EarnEdits.com'. Narration: 'The editors making work like this started with a project file from earnedits.com.'
- Camera / lighting: medium; eye level; fixed camera; soft frontal light (flat light); key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.1:1 (0.2 stops); soft light (wide lit-to-shadow ramp)
- Text track (subtitle/middle): THE EDITORS / MAKING WORK / MAKINGWORK / After
- Text track (subtitle/middle): LIKE / LKETHIS / H / Real Feedback From Real Creators
- Text track (text/middle): Bsfore
- Text track (subtitle/middle): Real Feedback From Real Creators / Clea / ontent / EarnEdits works in4simple steps
- Remake: Source is live action: reshoot per the shooting plan (shot size / camera setup / lighting); only fall back to AI image-to-video (first frame as reference) when a shoot is not possible; real material the user must supply: live footage (whole frame)
  - First-frame image prompt: A laptop on a brown desk showing a dark website with a category grid and a Before/After photo edit, with a blue search bar above it reading EarnEdits.com
  - Video prompt: Kinetic title text, then a laptop on a desk showing the EarnEdits.com website while a search bar types the URL

</details>

### Metadata clues

- Encoder: `Lavf62.12.102`

### Notes

- Deterministic forensics is reliable on motion, whole-frame pan/zoom, rendered texture and 24→30 fps conversion; telling live action from AI from 3D relies on the VLM and human review.
- Platform transcoding usually strips metadata; missing metadata proves nothing.
- The full data is in `breakdown.json`; agents read the compact view with `rea-video summary`.
