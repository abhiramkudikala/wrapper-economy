# Video breakdown: reel-DZUrsfHI5W7.mp4

**Verdict**: Mixed production: code / template render 97% + screen recording / screenshot 3%; real material used: photo (21.7s), screen recording (10.1s), UI screenshot (2.4s); audio: voice + music 120.2BPM (stock library music) + 44 sound effects; packaging: 58 subtitle lines, 39 sound effects land on text / sticker pops

- 70.66s · 1080×1920 · 23.974fps · 9:16; 18 shots, 3.93s average; transitions: cut×12, jump cut×5
- Confidence (duration-weighted) 90%; decided by: deterministic forensics + agent image review; spideyyy-agent reviewed 18/18 shots by eye; merged into the verdict
- Remake: code render / screen capture 18 shots → 1 code project (see “Remake plan”)
- ⚠️ 2 open questions, see “Open questions” first: Shot #3 (8.0–9.1s): screen recording / screenshot at only 51% confidence, runner…

## SINGLE biggest strength: STORYTELLING — one visual object per claim

Every abstract claim in the argument gets exactly one concrete visual object that *carries* it, and the objects recur and transform as the argument develops — the viewer follows the objects, not the words:

- **The thumb (0–5s):** a giant thumb presses Zuckerberg's B&W photo head down into a purple dome while the voice says "China just forced Zuckerberg to give back a $2 billion company" — power as a physical squash, in the first 3 seconds.
- **The zipper (5–8s):** a Meta-logo zipper pull zips shut a V of green dollar bills (left) against purple "manus" tags (right) — the $2B acquisition as a closing zipper; money on one side, the company on the other.
- **The Manus coin (10–12s, 19–31s):** the same black coin is handed over (key-tag deal, Dec), passed hand to hand (NDRC, Apr 27 2026), then *shattered* by wolves and by the Instagram/WhatsApp logos — one object, three states: owned → contested → broken.
- **The chair (33–45s):** one office chair; only its sticker changes ("Made in China" → "Made in Singapore") — HQ-washing shown as a label swap, then the sticker is exposed as meaningless ("Didn't matter").
- **The U (49–61s):** a giant U magnet/door that sucks in company coins and a green $ — the "Singapore loophole" as a machine; a barricade then blocks it.
- **The chessboard (66–71s):** the closing reframe — Capitol dome behind chess pieces topped with a satellite, an AI chip, a nuke and a tank: "AI isn't a product anymore. It's a weapon."

Why this wins over the other candidates: the hook, captions, motion and typography are all strong, but they all *serve* this object-chain. The narration is a tight cause-effect spine (deal → payout → NDRC order → rebuttal of the wrong explanations → thesis line "Because AI is now a national security asset" at 28–31s → consequences → aphorism "You can't change where your code was born" at 63–66s → final reframe). A remake that copies only the look without this one-object-per-claim discipline would read as decoration; a remake that copies the discipline can work in any style. Flag for the AI-explainer niche and for the midterms-ai-race project.

<!--mix-->

| Base picture | Duration | Share |
|---|---|---|
| code / template render | 68.28s | 97% |
| screen recording / screenshot | 2.38s | 3% |

![storyboard](storyboard.jpg)

## Content and structure

- No whole-video summary (needs the VLM or an agent watching the full video); subtitle text is under “Packaging layer”

## Cast, scenes and props

For the remake, give every character one reference image (`@image`) used across all generation units and copy the look below into the first-frame prompts, so the character stays the same from shot to shot.

| Id | Name | Kind | Look | Role | Voice | Shots |
|---|---|---|---|---|---|---|
| A | Narrator (female voice-over) | person | voice only, never seen | tells the Meta-vs-Manus national-security story | female, ~232 Hz median pitch, brisk ~170 wpm | #1, #2, #3, #4, #5, #6, #7, #8, #9, #10, #11, #12, #13, #14, #15, #16, #17, #18 |
| B | Mark Zuckerberg | person | B&W photo head cut out | the forced seller — a giant thumb presses him down | — | #1 |
| C | Manus founders | person | B&W photo heads peeking behind a rotary phone | summoned to Beijing, exit-banned | — | #15 |

**Scenes**

| Scene | Where | When | Set / light | Shots |
|---|---|---|---|---|
| S1 | Abstract cream/purple vector stage (no real location) | 2025-2026 | flat cream background, deep-purple shapes, lilac mid-tones, green money, red China accents | #1, #2, #5, #6, #7, #8, #9, #10, #11, #12, #13, #14, #15, #16, #17, #18 |
| S2 | X/Twitter screenshots | March 2025 posts | real phone screenshots collaged on purple | #3, #4 |

**Props / products / logos**

- Manus coin (black disc, white Manus logo) (shots #5, #7, #8, #9): the contested asset: passed hand to hand, then shattered
- Zipper with Meta-logo pull (green $ bills vs purple manus ta (shots #2): the $2B acquisition, zipped shut
- China key tag (red, yellow stars) on a door lock (shots #9): Beijing's claim; AI as a locked national-security asset
- Office chair with 'Made in China' / 'Made in Singapore' stic (shots #11, #12, #13, #14): HQ-washing
- Giant U magnet/door with company coins and green $ (shots #15): the Singapore loophole
- Chessboard + Capitol dome; pieces topped with satellite / AI (shots #18): AI as a weapon

## Sound

![audio](audio.png)

- loudness -15.8 dBFS, peak -2.4 dBFS; sound runs across cuts, laid in post as one bed (background changes 5.4dB at cuts vs 4.4dB within shots)
- Sources: Video type: voice-over / talking head + music → voice: TTS voice-over; music: stock library music; SFX: added in post from an SFX library / editor (leaning, to confirm)

**Voice**

- 78% of the duration; pitch about 232.1Hz (female-leaning)
- Source: TTS voice-over (tts 64%, human_recording 27%, ai_video_native 9%)
  - Voice and background sound run across cuts: the voice-over was laid on separately in post (TTS or a human voice-over)
- Remake: capsule-cinema DoubaoTTSTool / UniversalTTSTool (or a MiniMax cloned voice); use duration-controlled TTS when it must fit the original time window

**Music**

- Tempo: 120.2 BPM (or 60.1/240.4); key F major (confidence 0.82); 30% of the duration (1.5–70.0s); section changes at 7.5s, 38.5s, 49.0s, 53.0s, 62.0s; ending: cut off hard
- Cuts vs beat: 12% of cuts land on a beat (chance: about 8%)
- Source: stock library music (existing_library 63%, popular_song 23%, ai_generated 13%)
  - The music is a bed under the picture: in a regular video the bed usually comes from a stock library (prior)
  - The voice is speech / narration, not singing (sustained-pitch ratio 0.18): a regular "voice-over + music bed" video
  - The music is hard-cut at the end (still at full level when the video stops): typical of a trimmed existing track
  - How to confirm: Check the music tag on the original Douyin / Xiaohongshu / TikTok post: a song title → existing track; "original sound - @creator" → uploaded by the creator (for music videos, usually an AI song)
  - How to confirm: Run it through Shazam / ACRCloud or another song-ID service: a hit means an existing song
- Remake: The original track leans stock library music: search a library by BPM / mood / key for a similar track, or generate a royalty-free track in a similar style with AI

**Sound effects** (44)

<details><summary>all 44 sound effects</summary>

| Time | Type | Description | On screen | Basis |
|---|---|---|---|---|
| 1.14s | whoosh | text label "Zuckerberg" appears | text label "Zuckerberg" appears | deterministic_anchored |
| 5.43s | ding | text label "8" appears | text label "8" appears | deterministic_anchored |
| 5.98s | ding | text label "snueu" appears | subtitle "$2 billion" appears | deterministic_anchored |
| 7.16s | pop | text label "hus" appears | text label "hus" appears | deterministic_anchored |
| 8.42s | pop | text label "Everyone'stalkin" appears | text label "Everyone'stalkin" appears | deterministic_anchored |
| 9.11s | whoosh | text label "RowanCheung@rowa" appears | text label "RowanCheung@rowa" appears | deterministic_anchored |
| 9.54s | whoosh | text label "Manus Al with 6K" appears | text label "Manus Al with 6K" appears | deterministic_anchored |
| 11.10s | ding | text label "closed in" appears | text label "closed in" appears | deterministic_anchored |
| 11.23s | whoosh | text label "December" appears | text label "December" appears | deterministic_anchored |
| 12.07s | whoosh | text label "WELCOME TO META " appears | subtitle "The team was" appears | deterministic_anchored |
| 13.07s | pop | text label "WELCOME" appears | subtitle "into" appears | deterministic_anchored |
| 13.91s | pop | text label "offices" appears | text label "AP" appears | deterministic_anchored |
| 15.34s | ding | text label "保" appears | text label "保" appears | deterministic_anchored |
| 18.58s | ding | — | — | signal candidate (low confidence) |
| 20.17s | ding | — | cut | signal candidate (low confidence) |
| 21.04s | whoosh | — | — | signal candidate (low confidence) |
| 22.12s | whoosh | text label "尚" appears | subtitle "China's NDRC sai" appears | deterministic_anchored |
| 23.81s | ding | text label "give it back" appears | text label "give it back" appears | deterministic_anchored |
| 28.12s | ding | text label "ecause" appears | text label "ecause" appears | deterministic_anchored |
| 28.53s | ding | text label "尚" appears | text label "尚" appears | deterministic_anchored |
| 31.02s | whoosh | text label "And Beijing does" appears | text label "And Beijing does" appears | deterministic_anchored |
| 32.14s | whoosh | text label "And Beijing does" appears | text label "And Beijing does" appears | deterministic_anchored |
| 33.02s | whoosh | text label "HQ" appears | text label "HQ" appears | deterministic_anchored |
| 38.09s | whoosh | text label "to avoid" appears | text label "to avoid" appears | deterministic_anchored |
| 39.40s | ding | text label "Didn't matter" appears | subtitle "Singapore" appears | deterministic_anchored |
| 41.41s | ding | text label "Bejing" appears | text label "Bejing" appears | deterministic_anchored |
| 42.04s | pop | text label "Beijing and Wuha" appears | text label "Beijing and Wuha" appears | deterministic_anchored |
| 43.41s | whoosh | text label "Chinese" appears | text label "Chinese" appears | deterministic_anchored |
| 46.58s | whoosh | text label "56" appears | text label "56" appears | deterministic_anchored |
| 47.31s | ding | — | text label "4" appears | signal candidate (low confidence) |
| 47.43s | whoosh | — | text label "4" appears | signal candidate (low confidence) |
| 54.60s | ding | text label "quietly take" appears | text label "quietly take" appears | deterministic_anchored |
| 57.50s | ding | text label "三" appears | text label "三" appears | deterministic_anchored |
| 58.89s | pop | — | subtitle "warnings" appears | signal candidate (low confidence) |
| 61.10s | ding | text label "real message?" appears | text label "real message?" appears | deterministic_anchored |
| 61.64s | ding | text label "You c?" appears | text label "You c?" appears | deterministic_anchored |
| 61.97s | whoosh | text label "hange" appears | text label "hange" appears | deterministic_anchored |
| 62.53s | ding | text label "You Car-cnange" appears | text label "You Car-cnange" appears | deterministic_anchored |
| 63.32s | ding | text label "You Can't change" appears | text label "You Can't change" appears | deterministic_anchored |
| 64.97s | whoosh | text label "code was born" appears | text label "code was born" appears | deterministic_anchored |
| 67.07s | whoosh | static sticker / image appears | — | deterministic_anchored |
| 67.93s | whoosh | text label "It's a" appears | text label "It's a" appears | deterministic_anchored |
| 68.27s | pop | static sticker / image appears | text label "AAAP" appears | deterministic_anchored |
| 70.31s | pop | — | — | signal candidate (low confidence) |

</details>

- Source: added in post from an SFX library / editor (library_editor 57%, ai_native 29%, live_sync 14%)
- Remake: Place by timestamp: capsule-cinema SoundEffectsTool / an SFX library, or synthesise procedurally like the plush recipe (pitched to the music key)

## Camera, lighting and editing

- Visual style: Flat-vector motion-graphics explainer, cream + deep-purple palette, karaoke captions throughout; one continuous female narrator, no on-camera host.
- Editing: 14.4 cuts per minute, 3.93s average shot; no live-action shots

- Note: lighting ratio, soft / hard, colour temperature and shot size are measured on the subject's pixels (the face when there is one, otherwise the in-focus region, which is an estimate); platform transcodes crush the shadows, so hardness and fill read conservative; camera angle, light source, catchlight and rim light follow the image readers. Where measurement and readers disagree, both are listed.

## Packaging layer (subtitles / styled text / stickers / sound-effect hits)

- 58 subtitle lines (bottom/middle/top, up to 2 rows): black text, line height 3.6%; entrance: hard in×19, type-on×16, scale pop×7, fade in×3, slide in×3; keywords change colour as they are spoken
- styled text ×8 (green fill, multi-colour / gradient, purple fill, thick outline, tilted, large size): "O", "manus", "manus", "snuew", "code,and autom", "红杉中国" …
- text label ×208 (8 of them follow an object): "just forced", "Zuckerberg", "manus", "manus", "manus", "snuew" …
- SFX hits on: text label in ×33, subtitle in ×6
- Exports: `packaging/subtitles.srt`, `packaging/overlays.ass`, `packaging/timeline.json` (SRT is the subtitle timeline; ASS carries colour, outline, position and entrance animation, swap in the original font; timeline.json is the full timeline)

<details><summary>text timeline (58 rows)</summary>

| Time | Kind | Text | Style | In / out | SFX |
|---|---|---|---|---|---|
| 0.00–1.70s | subtitle | China | white text, purple outline, line height 3.5% (about 68px) | hard out | — |
| 1.50–4.10s | subtitle · follows an object | to give back a | black text, white outline, line height 3.7% (about 70px) | type-on / hard out (bounces / changes colour midway) | — |
| 2.50–3.60s | subtitle | $2 billion ⏎ company | purple text, line height 4.8% (about 93px) | type-on / hard out | — |
| 4.00–5.00s | subtitle | Mid | black text, line height 5.1% (about 98px) | — | — |
| 4.50–4.60s | subtitle | integration | grey text, line height 5.3% (about 102px) | hard in / hard out | — |
| 5.00–7.70s | subtitle · follows an object | Meta spent | white text, line height 3.4% (about 66px) | type-on / hard out | — |
| 6.00–7.10s | subtitle | $2 billion | white text, black outline, line height 4.9% (about 94px) | type-on / hard out | ding |
| 8.00–10.40s | subtitle · follows an object | the most | white text, black outline, line height 3.3% (about 63px) | pop / hard out (bounces / changes colour midway) | — |
| 9.40–10.40s | subtitle | of 2025 | white text, black outline, line height 3.4% (about 65px) | fade in / hard out | — |
| 12.00–13.00s | subtitle | The team was | black text, white outline, line height 3.4% (about 65px) | pop / shrink out | whoosh |
| 12.50–12.60s | subtitle | already moving | purple text, line height 5.5% (about 105px) | hard in | — |
| 13.00–14.50s | subtitle | into | black text, white outline, line height 3.4% (about 65px) | hard out | pop |
| 13.50–13.80s | subtitle | Meta's | purple text, white outline, line height 4.2% (about 81px) | hard in / hard out | — |
| 13.50–14.60s | subtitle | Meta's Singapore | purple text, line height 5.6% (about 108px) | type-on / hard out | — |
| 14.80–15.70s | subtitle | Previous investors | black text, white outline, line height 3.6% (about 69px) | hard in / slide out | — |
| 16.00–17.60s | subtitle · follows an object | including | black text, white outline, line height 3.7% (about 70px) | shrink out | — |
| 16.20–16.60s | subtitle | and | white text, line height 2.7% (about 52px) | hard in / hard out | — |
| 18.00–19.40s | subtitle · follows an object | had already been | black text, white outline, line height 3.6% (about 69px) | type-on / hard out | — |
| 22.00–24.60s | subtitle · follows an object | China's NDRC said | black text, line height 3.0% (about 59px) | type-on / hard out (bounces / changes colour midway) | whoosh |
| 25.00–27.10s | subtitle · follows an object | Not because of antitrust | purple text, line height 3.3% (about 63px) | type-on / shrink out (bounces / changes colour midway) | — |
| 27.30–28.00s | subtitle | market dominance | grey text, keywords highlighted in purple, line height 4.0% (about 76px) | slide in / hard out | — |
| 27.50–29.10s | subtitle · follows an object | Notbecauseof | grey text, white outline, line height 3.3% (about 63px) | pop (bounces / changes colour midway) | — |
| 29.20–31.20s | subtitle | Because Al is now a | black text, white outline, line height 3.4% (about 65px) | hard in / hard out | — |
| 29.50–31.20s | subtitle · follows an object | national security asset | black text, line height 3.4% (about 66px) | type-on / hard out | — |
| 32.80–34.30s | subtitle | where your | black text, line height 3.8% (about 72px) | pop / hard out | — |
| 33.00–35.30s | subtitle | China | purple text, line height 3.0% (about 59px) | hard in / hard out (bounces / changes colour midway) | — |
| 34.50–35.60s | subtitle | Manushad | black text, line height 3.3% (about 63px) | pop / hard out | — |
| 36.00–37.10s | subtitle | relocated its | black text, white outline, line height 3.1% (about 59px) | hard out | — |
| 36.50–36.80s | subtitle | relocated its ⏎ legal | black text, line height 3.5% (about 67px) | hard in / hard out | — |
| 39.50–39.60s | subtitle | Singapore | black text, line height 2.5% (about 48px) | hard in / hard out | ding |
| 39.50–39.70s | subtitle | manus | grey text, line height 2.7% (about 51px) | hard in / hard out | — |
| 40.00–42.10s | subtitle · follows an object | The technology | black text, line height 4.1% (about 78px) | type-on / hard out (bounces / changes colour midway) | — |
| 43.00–44.00s | subtitle | The talent was | black text, line height 3.6% (about 68px) | type-on / hard out | — |
| 44.50–45.30s | subtitle | claimed it | purple text, keywords highlighted in white, line height 4.4% (about 84px) | type-on / hard out | — |
| 45.50–47.30s | subtitle | Bothfounders | black text, line height 3.2% (about 61px) | pop / hard out | — |
| 45.90–47.30s | subtitle | were summoned | purple text, line height 4.2% (about 81px) | type-on / hard out | — |
| 46.40–47.30s | subtitle | to Beijing | purple text, line height 4.3% (about 82px) | slide in / hard out | — |
| 48.00–49.60s | subtitle | PASSPORT | brown text, orange outline, line height 3.0% (about 57px) | hard in (bounces / changes colour midway) | — |
| 48.50–48.60s | subtitle | They | grey text, line height 4.4% (about 84px) | hard in / hard out | — |
| 48.90–49.80s | subtitle | They can't leave | purple text, white outline, line height 5.3% (about 102px) | type-on / hard out | — |
| 50.00–52.00s | subtitle · follows an object | This just killed the | purple text, line height 3.6% (about 70px) | hard out | — |
| 51.00–51.20s | subtitle | loophole | white text, line height 4.5% (about 85px) | hard in / hard out | — |
| 52.00–53.50s | subtitle · follows an object | that hundreds of | black text, line height 2.9% (about 55px) | hard out | — |
| 53.00–53.10s | subtitle | Chinese startups | purple text, keywords highlighted in grey, line height 4.8% (about 93px) | hard in / hard out | — |
| 53.50–55.90s | subtitle · follows an object | were using to | black text, line height 3.4% (about 66px) | hard out (bounces / changes colour midway) | — |
| 54.90–55.90s | subtitle | US money | purple text, line height 3.9% (about 75px) | fade in / hard out | — |
| 55.90–57.60s | subtitle | Now | black text, line height 3.6% (about 69px) | — | — |
| 56.50–57.60s | subtitle | Now Moonshot Al ⏎ and ByteDance | purple text, keywords highlighted in grey, line height 4.4% (about 84px) | type-on / shrink out | — |
| 57.00–57.30s | subtitle | and | grey text, white outline, line height 3.3% (about 63px) | hard in / hard out | — |
| 58.00–59.40s | subtitle · follows an object | are getting | black text, line height 3.4% (about 65px) | type-on / hard out | — |
| 58.50–59.10s | subtitle | government | grey text, white outline, line height 4.7% (about 91px) | pop | — |
| 59.00–59.40s | subtitle | warnings | purple text, white outline, line height 4.8% (about 92px) | hard in / hard out | pop |
| 63.00–63.10s | subtitle | You | white text, line height 4.0% (about 76px) | hard in / hard out | — |
| 64.20–65.80s | subtitle | code | purple text, line height 4.5% (about 87px) | fade in / hard out | — |
| 69.00–70.10s | subtitle | And governments | black text, line height 3.5% (about 68px) | slide in / hard out (bounces / changes colour midway) | — |
| 69.50–69.60s | subtitle | like | white text, line height 4.5% (about 85px) | hard in | — |
| 69.70–70.70s | subtitle | like one | purple text, line height 4.5% (about 87px) | — | — |
| 70.00–70.10s | subtitle | are treating it | purple text, line height 4.8% (about 92px) | hard in | — |

</details>

Remake: burn subtitles and styled text in with `packaging/overlays.ass` (ffmpeg -vf ass=overlays.ass), or rebuild them from timeline.json in CapCut / Remotion; stickers and GIFs need matching assets (meme / GIF libraries), crops are under packaging/.

## AI-race storytelling grammar

How this reel tells a national-security / AI-race story, beat by beat — written so the midterms-ai-race project can reuse the grammar. (Narration text from Whisper-tiny transcription with word timings, `manual/whisper_tiny.txt`; timings below are the spoken words.)

| Beat | Time | What the voice does | What the picture does | Device |
|---|---|---|---|---|
| 1. Hook — power, not news | 0.0–4.0s | "China just forced Zuckerberg to give back a $2 billion company." A forced action by a named actor on a named person, with a number. | Giant thumb squashes Zuckerberg's B&W photo head into a purple dome; red money bag with China flag rises. | **Squash**: power rendered as physical pressure on a real face. |
| 2. Complication — "mid-integration" | 4.3–5.1s | "Mid-integration." One fragment: the wound was inflicted mid-deal. | Manus coin pops out of the money bag. | **Pop-out**: the contested object is born on screen. |
| 3. The deal, priced | 5.3–10.1s | "Meta spent $2 billion acquiring Manus, the most viral AI agent of 2025." Price + superlative = why it matters. | Zipper (Meta pull) zips green $ vs purple manus tags shut; then a fast collage of real X posts proves "most viral". | **Zipper** (acquisition = closing) + **receipts**: real screenshots as evidence, not decoration. |
| 4. The deal done — false calm | 10.5–19.4s | "The deal closed in December. The team was already moving into Meta's Singapore offices. Previous investors, including Tencent and HongShan, had already been paid out." Past tense, everything settled. | Key-tag handover; "WELCOME TO META SINGAPORE" lightbox; Manus logo as a flower watered by Tencent/HongShan cans. | **Handover + gardening**: growth imagery (flower, watering) for a done deal — calm before the reversal. |
| 5. Reversal — dated | 19.5–24.8s | "Then, on April 27, 2026, China's NDRC said, give it back." A date + a regulator + a two-word order. | Calendar page peels; April 27 highlighted; hands pass the coin. | **Calendar peel**: the date IS the visual; the turn gets a number, not a vibe. |
| 6. Rebuttal — "not because of X" | 25.0–27.9s | "Not because of antitrust, not because of market dominance." Kills the two obvious explanations before stating the real one. | Wolves lunge; coin shatters; Instagram/WhatsApp logos crash into the coin and crack it. | **Shatter**: wrong explanations are shown breaking the object, so the viewer discards them with the picture. |
| 7. Thesis line | 27.9–31.1s | "Because AI is now a national security asset." The whole video's argument in one sentence, at the midpoint. | Hand offers the coin to a door lock; a key with a red China-flag tag hangs from it. | **Lock + key tag**: the thesis made into an object — AI is something you lock, and Beijing holds the key. |
| 8. "Your paperwork is irrelevant" | 31.4–39.0s | "And Beijing doesn't care where your HQ is registered. Manus had Singapore washed, relocated its legal address, to avoid Chinese jurisdiction." | The chair: "Made in China" sticker peels off, "Made in Singapore" slaps on; gavel slams. | **Sticker swap**: jurisdiction-washing shown as changing a label on the same chair. |
| 9. Punchline — "Didn't matter." | 39.5–40.0s | "Didn't matter." Two words, flat. | Chair holds, caption lands. | **Flat punchline**: no visual escalation — the anticlimax is the point. |
| 10. Why it didn't matter — origin | 40.3–45.4s | "The technology was built in Beijing and Wuhan. The talent was Chinese. So China claimed it." Origin = ownership. | Close pan along the chair base: chip icon, then people icon; chair back to "Made in China". | **Origin icons**: chip + people = tech + talent, the two things a sticker can't move. |
| 11. Human cost | 45.4–49.7s | "Both founders were summoned to Beijing. Exit bans issued. They can't leave." | Rotary phone; two founders' real B&W heads peek over the block; passports appear. | **Real faces return**: the only real people after Zuckerberg — the cost is human, so the faces are real, not drawn. |
| 12. Scale-up — the loophole dies | 49.9–60.6s | "This just killed the Singapore loophole that hundreds of Chinese startups were using to quietly take US money. Now Moonshot AI and ByteDance are getting government warnings against US capital." One case → a whole pattern → named next targets. | Giant U magnet/door sucks in company coins and a green $; barricade blocks it. | **The machine**: the loophole as a machine (U-magnet) that the state switches off; naming Moonshot/ ByteDance widens the frame. |
| 13. Aphorism | 60.8–65.6s | "The real message? You can change your address. You can't change where your code was born." | Map pin drops; laptop with code floats between Singapore skyline (top) and Chinese skyline (bottom). | **Two skylines, one laptop**: address is geography, code has a birthplace — the contrast is spatial. |
| 14. Reframe — the close | 65.9–70.6s | "AI isn't a product anymore. It's a weapon. And governments are treating it like one." | Chessboard + Capitol dome; pieces topped with satellite / AI chip / nuke / tank. | **Chess**: the whole story re-cast as a board game between states — the final image is the argument's conclusion, not an illustration of the last sentence. |

**Reusable rules for the midterms-ai-race video:**
1. **One object per claim, and let the object change state** (coin: owned → passed → shattered; chair sticker: China → Singapore → irrelevant). Never introduce an object that does nothing.
2. **Date the reversal** (Apr 27, 2026 on a peeling calendar) — a dated turn feels like news; an undated one feels like opinion.
3. **"Not because of X, not because of Y — because Z"** as a structural device: kill the two obvious explanations on screen (shatter), then land the thesis as a single object (lock + key tag).
4. **Real faces only for real people at real cost** (Zuckerberg squashed, founders exit-banned); everything else is drawn. The contrast makes the real photos hit harder.
5. **Receipts as screenshots, not claims**: the "most viral" claim is proved with real X posts (Rowan Cheung, 2.9M views) in shots #3–#4.
6. **End on a reframe, not a summary**: the last image (chessboard) upgrades the whole story from "a deal got blocked" to "AI is a weapon states play chess with". The closing line and closing image must say the same new thing.
7. **Colour code the sides and never break it**: Meta/US = green $ + blue logo; Manus/China = purple tags + red flag; the state = deep purple. The viewer can follow the argument by colour alone with the sound off.

**What NOT to copy:** the specific claims (Manus/NDRC facts are the creator's, unverified here — see claim-verifier before reusing any number), the "Singapore washed" phrasing, and the exact object list. Copy the grammar, not the script.

## Remake plan

**code render / screen capture 18 shots → 1 code project**

### Code composition

One Remotion / HTML project rebuilt from the text tracks and layout (text and UI are 100% controllable; changing copy is a data change). An LLM can write this project directly.

- Part 1: shots #1, #2, #3, #4, #5, #6, #7, #8, #9, #10, #11, #12, #13, #14, #15, #16, #17, #18 (0.0–70.7s); #3, #4 use real screen recordings

Remake assets (all in the report folder; hand them over together with the data below to whoever writes the code, or to an LLM):
- `shots/shot_XXX_first.jpg` / `_last.jpg`: first / last frame of each shot at full size, for layout, type size and margins
- `shots/shot_XXX_strip.jpg`: key frames about every 0.5 s, to follow the animation
- `shots/shot_XXX_elements.jpg` and `_el_NN.jpg` / `_st_NN.jpg` / `_ly_NN.jpg`: full-size crop of every element once settled, numbered as in the motion timeline; redraw shapes from them, cut out icons, logos and illustrations that cannot be redrawn
- `packaging/overlays.ass`, `packaging/timeline.json`: timing, position and colour of the text

How to build the pictures (by the measured picture type):
- UI / document: HTML / CSS cards and layout matched to the frame (radius, shadow, type sizes), elements enter with spring(); a real UI can be screen-recorded
- data chart: SVG / D3 scales for axes and marks, numbers counted up with interpolate(), bars / lines grown with spring()
- kinetic type: Word-by-word spring() entrances (offset + scale + opacity), highlight boxes on key words; match font, size and leading from the frame
- vector shapes: SVG shapes + interpolate() / spring() keyframes, positions and timing measured from the frame
- gradients / colour fields: CSS linear / radial gradients, or a few large circles with filter: blur() drifting slowly; glass cards with backdrop-filter

| Shot | Time | Build | Picture | Camera | Colours | On-screen text |
|---|---|---|---|---|---|---|
| #1 | 0.0–5.0s | UI / document | Giant skin-toned thumb presses Mark Zuckerberg's B&W photo head down into a purple dome; a red money bag with a China flag rises beside him and a black Manus coin pops out. Karaoke captions: 'China just forced Zuckerberg to give back a $2 billion company. Mid-integration.' | static | ground #f7f6f0 · #280644 #e12a12 #412c4e #745571 | nus / manus / to / to give / to give back a / $2 billion |
| #2 | 5.0–8.0s | data chart | A giant white zipper pull bearing the blue Meta infinity logo zips upward, joining a V of green dollar bills on the left and purple 'manus' tags on the right. Caption: 'Meta spent $2 billion acquiring Manus'. | static | ground #270643 · #f5f6f4 #d9d8e4 #a27dc5 #b1a8c0 | manus / Meta spent / $2 billion / themost / 911 / 7.4K |
| #3 | 8.0–9.1s | data chart | Fast collage of real X posts about Manus (ShanghaiPanda, Rowan Cheung, Mr. Chen) and a video still, flying in over dark purple. Caption 'the most viral AI agent of 2025' begins. | pull out 266%/s, picture drifts down | ground #260542 · #f7f8fa #1c1823 #e0e2e6 #422f2b | Everyone'stalkin / code,and automatetasks.) / But there's a catch: / →Alltheabove / the most / iralAl |
| #4 | 9.1–10.4s | data chart | The Rowan Cheung X post card ('I think China's second DeepSeek moment is here... Manus') zooms out on a purple field. Caption: 'the most viral AI agent of 2025'. | pull out 23%/s, picture drifts down | ground #270643 · #f7f8fa #bcb5b1 #d8d7dc #463a33 | the most / viral Al agent / of 2025 |
| #5 | 10.4–11.9s | UI / document | Two flat purple hands pass a purple key tag bearing the Manus logo. Caption: 'The deal closed in December.' | static | ground #f7f6f0 · #482b65 #684885 #391d52 #a283b4 | December |
| #6 | 11.9–19.4s | kinetic type | 'WELCOME TO META SINGAPORE' lightbox with a Singapore flag; office boxes slide in; the Manus logo becomes a flower watered by cans labelled Tencent and HongShan. Captions: 'The team was already moving into Meta's Singapore offices. Previous investors, including Tencent and HongShan, had already been paid out.' | static | ground #f7f6f0 · #a982c0 #6b4b86 #8c71a1 #ae9bbb | The team was / already moving / into / Meta's / Meta's Singapore / Previous investors |
| #7 | 19.4–26.4s | data chart | A calendar page peels to highlight April 27, 2026; two hands pass the black Manus coin; dark wolf silhouettes lunge and the coin shatters. Captions: 'Then, on April 27, 2026, China's NDRC said, give it back. Not because of antitrust, not because of market dominance.' | static frame, elements move inside it | ground #f7f6f0 · #f1e9f5 #260643 #2e2c2e #edb48f | 19 / 20 / 21 / 9 / China's / China's NDRC |
| #8 | 26.4–28.1s | vector shapes | Hands pass the black Manus coin; the Instagram and WhatsApp logos slam in and the coin cracks and shatters. Caption: 'Not because of market dominance. Because AI is now a national security asset' begins. | picture drifts down | ground #f7f6f0 · #f0e9f7 #270643 #b7a8b8 #3d3a42 | Not because |
| #9 | 28.1–31.2s | vector shapes | A hand offers the black Manus coin to a door lock; a key with a red China-flag tag hangs from the lock. Caption: 'Because AI is now a national security asset'. | static | ground #f7f6f0 · #f2eaf9 #bfa6c2 #270744 #37313a | — |
| #10 | 31.2–32.8s | vector shapes | Slide transition; caption 'and Beijing doesn't care where your HQ is registered' begins over a mostly empty cream frame with a thin skyline strip. | static | ground #f7f6f0 · #bf99c4 | — |
| #11 | 32.8–38.8s | gradients / colour fields | An office chair with a Manus nameplate against a purple city skyline; the 'Made in China' sticker peels off and a 'Made in Singapore' sticker slaps on; a gavel slams. Captions: 'Manus had Singapore washed, relocated its legal address to avoid Chinese jurisdiction. Didn't matter.' | static frame, elements move inside it | ground #f5f5ef · #59366d #875e99 #7329b2 #401665 | Made in / China / Singapore / Made ir |
| #12 | 38.8–40.0s | vector shapes | Slow horizontal slide across the same chair scene; 'Made in Singapore' sticker and Manus nameplate hold. Caption: 'Didn't matter.' | static | ground #f7f6f0 · #553673 #381755 #72558e #472866 | The / Made in / Singapore |
| #13 | 40.0–44.1s | vector shapes | Close pan along the chair's base: a purple pipe ends in a chip icon, then a people icon. Captions: 'The technology was built in Beijing and Wuhan. The talent was Chinese.' | picture drifts left | ground #f7f6f0 · #3c1c59 #5b3c79 #2a0948 #4b2b67 | manus |
| #14 | 44.1–45.3s | vector shapes | Static chair with the 'Made in China' sticker and Manus nameplate. Caption: 'So China claimed it.' | static | ground #f7f6f0 · #563472 #3d1d5a #eae6eb #72548b | manus / So China / claimed / claimed it |
| #15 | 45.3–60.7s | gradients / colour fields | A rotary phone with two founders' real B&W heads peeking behind it; passports appear ('Exit bans issued. They can't leave.'); a giant purple-and-white U fills the frame as company coins roll in and a green $ appears, then a barricade blocks the U. Captions: 'Both founders were summoned to Beijing. Exit bans issued. They can't leave. This just killed the Singapore loophole that hundreds of Chinese startups were using to quietly take US money. Now Moonshot AI and ByteDance are getting government warnings against US capital.' | static | ground #280644 · #f7f6f0 #b182bf #613173 #3e3937 | PASSPORT / Bothfounders / were summoned / Exit bans / Exit bans issued / They can't leave |
| #16 | 60.7–61.6s | vector shapes | Transition: a map pin / droplet drops over city skylines. Caption: 'The real message?' | static | ground #f7f6f0 ·  | You |
| #17 | 61.6–65.8s | vector shapes | A laptop with code on its screen floats between a Singapore skyline above and a Chinese skyline below. Captions: 'You can change your address. You can't change where your code was born.' | static | ground #f5f4f0 · #d9d4db #3c1f56 #533a6c #6b547e | — |
| #18 | 65.8–70.7s | vector shapes | A chessboard in perspective with the US Capitol dome behind; chess pieces topped with a satellite, an AI chip, a nuclear symbol and a tank. Captions: 'AI isn't a product anymore. It's a weapon. And governments are treating it like one.' | static | ground #f7f8f3 · #3f2259 #e6dceb #cdb8dc #b69cc8 | And / And governments / are / are treating it / like / like one |

Per-shot motion timeline (measured: positions in % of frame width / height, colours sampled once the element settles; read together with the key-frame strip)

<details><summary>Motion #1 0.0–5.0s · 3 events</summary>

![#1 0.0–5.0s](shots/shot_001_strip.jpg)

- Ground #f7f6f0; other main colours #280644 #e12a12 #412c4e #745571
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#1 0.0–5.0s](shots/shot_001_elements.jpg)

- S1. never moves: shape / text block · x 0%–24%, y 0%–49% · #f9f7f0 · text “to / to give” · [crop](shots/shot_001_st_01.jpg)
- S2. never moves: shape / text block · x 53%–62%, y 64%–68% · #270542 · text “manus / snuew” · [crop](shots/shot_001_st_02.jpg)
- S3. never moves: shape / text block · x 64%–100%, y 68%–100% · #270542 · [crop](shots/shot_001_st_03.jpg)
- [crop L1](shots/shot_001_ly_01.jpg) [crop L2](shots/shot_001_ly_02.jpg) · Continuous layer: 18% of the frame moves through the whole shot (x 0%–89%, y 0%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 0.07–2.40s · top (x 22%–82%, y 0%–29%) · appears, unfolds downward (draw-on / grow / wipe), ease-in-out · #a0635a · text “to give / to give back a / $2 billion” · [crop](shots/shot_001_el_01.jpg)
2. 1.73–2.20s · middle left (x 0%–13%, y 48%–64%) · appears, slides rightward, ease-in-out · #f8f162 · [crop](shots/shot_001_el_02.jpg)
3. 3.73–4.27s · middle left (x 0%–64%, y 26%–100%) · changes, moves upward, ease-in-out · #e02c1c · text “China / just forced / Zuckerberg” · [crop](shots/shot_001_el_03.jpg)

</details>

<details><summary>Motion #2 5.0–8.0s · 13 events</summary>

![#2 5.0–8.0s](shots/shot_002_strip.jpg)

- Ground #270643; other main colours #f5f6f4 #d9d8e4 #a27dc5 #b1a8c0
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#2 5.0–8.0s](shots/shot_002_elements.jpg)

- [crop L1](shots/shot_002_ly_01.jpg) [crop L2](shots/shot_002_ly_02.jpg) · Continuous layer: 22% of the frame moves through the whole shot (x 24%–73%, y 15%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 5.87–6.01s · middle left (x 27%–33%, y 39%–48%) · disappears, moves upward, instant · #8cc761 · [crop](shots/shot_002_el_01.jpg)
2. 6.07–6.61s · top left (x 20%–29%, y 29%–33%) · disappears, moves rightward, linear · #93cc5b · [crop](shots/shot_002_el_02.jpg)
3. 6.07–6.54s · middle right (x 71%–82%, y 31%–35%) · disappears, linear · #b782c6 · text “manus” · [crop](shots/shot_002_el_03.jpg)
4. 6.14–6.27s · top left (x 4%–16%, y 15%–18%) · disappears, instant · #89bf5a · text “911” · [crop](shots/shot_002_el_04.jpg)
5. 6.14–6.27s · top left (x 11%–22%, y 19%–23%) · disappears, instant · #89c154 · text “911” · [crop](shots/shot_002_el_05.jpg)
6. 6.14–6.27s · top right (x 78%–89%, y 21%–25%) · disappears, instant · #b782c7 · text “manus / snueu” · [crop](shots/shot_002_el_06.jpg)
7. 6.14–6.27s · top left (x 16%–27%, y 24%–28%) · disappears, instant · #89c05c · [crop](shots/shot_002_el_07.jpg)
8. 6.14–6.47s · top right (x 76%–84%, y 26%–30%) · disappears, linear · #b682c6 · text “manus / snueu” · [crop](shots/shot_002_el_08.jpg)
9. 6.41–7.94s · middle right (x 64%–71%, y 52%–78%) · changes, moves downward, ease-in-out · #b681c5 · text “manus / hus / us” · [crop](shots/shot_002_el_09.jpg)
10. 6.41–7.94s · middle (x 33%–40%, y 60%–69%) · appears, slides upward, ease-in-out · #99bf7c · text “0:01” · [crop](shots/shot_002_el_10.jpg)
11. 7.74–7.94s · top (x 40%–62%, y 18%–21%) · disappears, moves rightward, ease-in-out · #ad9dbb · text “$2 billion / acquiring / acquiring Manus” · [crop](shots/shot_002_el_11.jpg)
12. 7.74–7.94s · top (x 36%–67%, y 24%–34%) · changes, ease-in-out · #e5e0ee · text “manus / acquiring / acquiring Manus” · [crop](shots/shot_002_el_12.jpg)
13. 7.74–7.94s · bottom (x 36%–40%, y 75%–80%) · appears, scales up, ease-in · #a3db7b · [crop](shots/shot_002_el_13.jpg)

</details>

<details><summary>Motion #3 8.0–9.1s · 0 events</summary>

![#3 8.0–9.1s](shots/shot_003_strip.jpg)

- Ground #260542; other main colours #f7f8fa #1c1823 #e0e2e6 #422f2b
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#3 8.0–9.1s](shots/shot_003_elements.jpg)

- [crop L1](shots/shot_003_ly_01.jpg) [crop L2](shots/shot_003_ly_02.jpg) · Continuous layer: 39% of the frame moves through the whole shot (x 0%–100%, y 0%–100%), e.g. drifting gradients, particle flow, breathing glow

</details>

<details><summary>Motion #4 9.1–10.4s · 5 events</summary>

![#4 9.1–10.4s](shots/shot_004_strip.jpg)

- Ground #270643; other main colours #f7f8fa #bcb5b1 #d8d7dc #463a33
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#4 9.1–10.4s](shots/shot_004_elements.jpg)

- [crop L1](shots/shot_004_ly_01.jpg) [crop L2](shots/shot_004_ly_02.jpg) · Continuous layer: 56% of the frame moves through the whole shot (x 0%–100%, y 19%–80%), e.g. drifting gradients, particle flow, breathing glow
1. 9.16–9.23s · top (x 0%–100%, y 10%–20%) · changes, instant · #270542 · text “the most / viral Al agent / of 2025” · [crop](shots/shot_004_el_01.jpg)
2. 9.16–10.09s · top right (x 58%–84%, y 28%–36%) · appears, slides upward, ease-out · #beb5c1 · text “mative to” · [crop](shots/shot_004_el_02.jpg)
3. 9.16–9.83s · middle (x 2%–84%, y 40%–43%) · disappears, moves leftward, ease-out · #8b8675 · text “Agent is blowing / nework that canrt / Probably only a matter of time until it hits the US.” · [crop](shots/shot_004_el_03.jpg)
4. 9.16–9.23s · middle left (x 0%–4%, y 49%–59%) · disappears, instant · #463f37 · text “gent远程工位就” · [crop](shots/shot_004_el_04.jpg)
5. 9.16–9.23s · bottom (x 0%–100%, y 80%–89%) · disappears, instant · #f9f9f9 · [crop](shots/shot_004_el_05.jpg)

</details>

<details><summary>Motion #5 10.4–11.9s · 4 events</summary>

![#5 10.4–11.9s](shots/shot_005_strip.jpg)

- Ground #f7f6f0; other main colours #482b65 #684885 #391d52 #a283b4
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#5 10.4–11.9s](shots/shot_005_elements.jpg)

- S1. never moves: shape / text block · x 91%–96%, y 22%–24% · #6c4a87 · [crop](shots/shot_005_st_01.jpg)
- S2. never moves: shape / text block · x 62%–73%, y 24%–29% · #63417e · [crop](shots/shot_005_st_02.jpg)
- S3. never moves: shape / text block · x 93%–98%, y 38%–40% · #31174a · [crop](shots/shot_005_st_03.jpg)
- [crop L1](shots/shot_005_ly_01.jpg) [crop L2](shots/shot_005_ly_02.jpg) · Continuous layer: 23% of the frame moves through the whole shot (x 0%–100%, y 20%–84%), e.g. drifting gradients, particle flow, breathing glow
1. 10.52–10.79s · middle (x 24%–71%, y 20%–50%) · changes, moves leftward, ease-out · #b283c0 · text “The deal / closed in / December” · [crop](shots/shot_005_el_01.jpg)
2. 10.52–10.59s · middle (x 58%–64%, y 54%–63%) · disappears, instant · #b983c7 · [crop](shots/shot_005_el_02.jpg)
3. 10.52–10.65s · bottom left (x 16%–31%, y 80%–84%) · appears, slides rightward, instant · #7c5a98 · [crop](shots/shot_005_el_03.jpg)
4. 11.32–11.52s · middle (x 33%–42%, y 54%–64%) · disappears, moves rightward, ease-out · #b889c7 · [crop](shots/shot_005_el_04.jpg)

</details>

<details><summary>Motion #6 11.9–19.4s · 4 events</summary>

![#6 11.9–19.4s](shots/shot_006_strip.jpg)

- Ground #f7f6f0; other main colours #a982c0 #6b4b86 #8c71a1 #ae9bbb
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#6 11.9–19.4s](shots/shot_006_elements.jpg)

- Continuous layer: 1% of the frame moves through the whole shot (x 24%–84%, y 15%–68%), e.g. drifting gradients, particle flow, breathing glow
1. 11.95–12.15s · middle (x 13%–87%, y 22%–79%) · changes, moves upward, ease-out · #eae7e5 · text “WELCOME / TO META / SINGAPORE” · [crop](shots/shot_006_el_01.jpg)
2. 14.49–15.49s · middle (x 18%–84%, y 14%–74%) · changes, moves upward, linear · #f8f7f0 · text “The team was / WELCOME / TO META” · [crop](shots/shot_006_el_02.jpg)
3. 14.49–14.75s · top right (x 71%–89%, y 16%–24%) · disappears, moves rightward, ease-in-out · #564162 · [crop](shots/shot_006_el_03.jpg)
4. 14.62–14.75s · top left (x 9%–18%, y 15%–20%) · disappears, instant · #391e49 · [crop](shots/shot_006_el_04.jpg)

</details>

<details><summary>Motion #7 19.4–26.4s · 4 events</summary>

![#7 19.4–26.4s](shots/shot_007_strip.jpg)

- Ground #f7f6f0; other main colours #f1e9f5 #260643 #2e2c2e #edb48f
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#7 19.4–26.4s](shots/shot_007_elements.jpg)

- [crop L1](shots/shot_007_ly_01.jpg) [crop L2](shots/shot_007_ly_02.jpg) · Continuous layer: 18% of the frame moves through the whole shot (x 0%–91%, y 0%–70%), e.g. drifting gradients, particle flow, breathing glow
1. 20.09–24.82s · top (x 0%–100%, y 0%–25%) · changes, moves leftward, ease-out · #cbc8ca · text “19 / 20 / 21” · [crop](shots/shot_007_el_01.jpg)
2. 21.42–26.22s · top (x 0%–87%, y 0%–26%) · disappears, moves rightward, ease-in-out · #fbf2fe · text “19 / 20 / 21” · [crop](shots/shot_007_el_02.jpg)
3. 24.42–26.29s · middle (x 33%–56%, y 55%–59%) · appears, slides rightward, ease-in-out · #f8f7f0 · text “28 / 29” · [crop](shots/shot_007_el_03.jpg)
4. 25.75–26.29s · top (x 11%–89%, y 18%–25%) · disappears, moves leftward, linear · #908597 · text “19 / 20 / 21” · [crop](shots/shot_007_el_04.jpg)

</details>

<details><summary>Motion #8 26.4–28.1s · 9 events</summary>

![#8 26.4–28.1s](shots/shot_008_strip.jpg)

- Ground #f7f6f0; other main colours #f0e9f7 #270643 #b7a8b8 #3d3a42
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#8 26.4–28.1s](shots/shot_008_elements.jpg)

- S1. never moves: shape / text block · x 22%–89%, y 85%–100% · #270542 · [crop](shots/shot_008_st_01.jpg)
- [crop L1](shots/shot_008_ly_01.jpg) [crop L2](shots/shot_008_ly_02.jpg) · Continuous layer: 36% of the frame moves through the whole shot (x 0%–100%, y 24%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 26.47–26.54s · top (x 27%–91%, y 21%–34%) · disappears, instant · #6e6578 · text “Not because of / Notbecauseof / market dominance” · [crop](shots/shot_008_el_01.jpg)
2. 26.47–26.60s · middle left (x 7%–47%, y 36%–49%) · changes, moves rightward, instant · #f6ecfb · [crop](shots/shot_008_el_02.jpg)
3. 26.47–26.94s · middle left (x 0%–38%, y 55%–64%) · disappears, moves rightward, ease-out · #270542 · [crop](shots/shot_008_el_03.jpg)
4. 26.54–27.67s · top (x 9%–67%, y 15%–31%) · appears, unfolds downward (draw-on / grow / wipe), ease-in-out · #6e5c7b · text “Not because / Not because of / Notbecauseof” · [crop](shots/shot_008_el_04.jpg)
5. 26.60–26.80s · bottom (x 22%–78%, y 71%–79%) · disappears, moves downward, ease-in-out · #270542 · [crop](shots/shot_008_el_05.jpg)
6. 27.47–28.00s · middle (x 11%–84%, y 38%–54%) · changes, moves rightward, ease-in · #f2ddf0 · [crop](shots/shot_008_el_06.jpg)
7. 27.54–27.67s · bottom left (x 7%–9%, y 66%–76%) · disappears, instant · #e2dcdd · [crop](shots/shot_008_el_07.jpg)
8. 27.67–28.00s · middle right (x 78%–100%, y 38%–76%) · appears, slides downward, ease-in · #ede7c1 · [crop](shots/shot_008_el_08.jpg)
9. 27.80–28.00s · bottom left (x 11%–22%, y 85%–100%) · changes, moves rightward, ease-in · #f6ecfb · [crop](shots/shot_008_el_09.jpg)

</details>

<details><summary>Motion #9 28.1–31.2s · 7 events</summary>

![#9 28.1–31.2s](shots/shot_009_strip.jpg)

- Ground #f7f6f0; other main colours #f2eaf9 #bfa6c2 #270744 #37313a
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#9 28.1–31.2s](shots/shot_009_elements.jpg)

- S1. never moves: vertical line · x 93%–100%, y 27%–73% · #270542 · [crop](shots/shot_009_st_01.jpg)
- [crop L1](shots/shot_009_ly_01.jpg) [crop L2](shots/shot_009_ly_02.jpg) · Continuous layer: 6% of the frame moves through the whole shot (x 9%–100%, y 8%–77%), e.g. drifting gradients, particle flow, breathing glow
1. 28.14–29.07s · top right (x 49%–100%, y 0%–22%) · disappears, moves rightward, ease-out · #ebb288 · text “Because Al is now / Because Al is now a” · [crop](shots/shot_009_el_01.jpg)
2. 28.14–28.67s · top left (x 0%–18%, y 21%–25%) · appears, slides rightward, ease-out · #f8f7f0 · [crop](shots/shot_009_el_02.jpg)
3. 28.14–29.34s · middle (x 0%–93%, y 26%–74%) · changes, moves rightward, ease-in-out · #f6ecfb · text “And” · [crop](shots/shot_009_el_03.jpg)
4. 28.14–28.47s · bottom (x 27%–44%, y 66%–72%) · changes, moves rightward, linear · #f6ecfb · [crop](shots/shot_009_el_04.jpg)
5. 28.34–29.41s · top (x 22%–44%, y 21%–22%) · appears, slides rightward, ease-in-out · #8b7e89 · text “Because Al” · [crop](shots/shot_009_el_05.jpg)
6. 28.34–29.41s · top (x 22%–73%, y 24%–25%) · appears, slides rightward, ease-in · #beb2bf · text “Because Al / Because Al is now / Because Al is now a” · [crop](shots/shot_009_el_06.jpg)
7. 29.67–30.61s · bottom (x 20%–80%, y 75%–79%) · appears, unfolds rightward (draw-on / grow / wipe), ease-in · #a79ba8 · text “national / national security / national security asset” · [crop](shots/shot_009_el_07.jpg)

</details>

<details><summary>Motion #10 31.2–32.8s · 1 events</summary>

![#10 31.2–32.8s](shots/shot_010_strip.jpg)

- Ground #f7f6f0; other main colours #bf99c4
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#10 31.2–32.8s](shots/shot_010_elements.jpg)

- S1. never moves: shape / text block · x 87%–100%, y 15%–19% · #fbf8f3 · [crop](shots/shot_010_st_01.jpg)
- S2. never moves: shape / text block · x 0%–100%, y 56%–100% · #f8f7f0 · text “And Beijing / And Beijing doesn't care” · [crop](shots/shot_010_st_02.jpg)
- [crop L1](shots/shot_010_ly_01.jpg) [crop L2](shots/shot_010_ly_02.jpg) · Continuous layer: 3% of the frame moves through the whole shot (x 18%–82%, y 50%–61%), e.g. drifting gradients, particle flow, breathing glow
1. 31.76–32.76s · middle (x 0%–100%, y 0%–74%) · appears, slides upward, ease-in · #7a4f89 · text “And Beijing / And Beijing doesn't care” · [crop](shots/shot_010_el_01.jpg)

</details>

<details><summary>Motion #11 32.8–38.8s · 3 events</summary>

![#11 32.8–38.8s](shots/shot_011_strip.jpg)

- Ground #f5f5ef; other main colours #59366d #875e99 #7329b2 #401665
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#11 32.8–38.8s](shots/shot_011_elements.jpg)

- S1. never moves: shape / text block · x 7%–40%, y 0%–15% · #90619d · [crop](shots/shot_011_st_01.jpg)
- S2. never moves: shape / text block · x 71%–78%, y 45%–49% · #54326f · [crop](shots/shot_011_st_02.jpg)
- [crop L1](shots/shot_011_ly_01.jpg) [crop L2](shots/shot_011_ly_02.jpg) · Continuous layer: 5% of the frame moves through the whole shot (x 16%–100%, y 10%–84%), e.g. drifting gradients, particle flow, breathing glow
1. 33.19–36.05s · bottom (x 16%–87%, y 81%–85%) · changes, unfolds rightward (draw-on / grow / wipe), ease-in-out · #faf7f0 · text “HQ / HQ is registered / Singapore” · [crop](shots/shot_011_el_01.jpg)
2. 35.85–36.19s · top right (x 58%–100%, y 0%–56%) · changes, unfolds leftward (draw-on / grow / wipe), ease-in · #65229b · text “Made in / manus / Singapore” · [crop](shots/shot_011_el_02.jpg)
3. 37.59–38.59s · top left (x 0%–36%, y 0%–34%) · changes, moves downward, ease-in-out · #784d85 · [crop](shots/shot_011_el_03.jpg)

</details>

<details><summary>Motion #12 38.8–40.0s · 8 events</summary>

![#12 38.8–40.0s](shots/shot_012_strip.jpg)

- Ground #f7f6f0; other main colours #553673 #381755 #72558e #472866
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#12 38.8–40.0s](shots/shot_012_elements.jpg)

- [crop L1](shots/shot_012_ly_01.jpg) [crop L2](shots/shot_012_ly_02.jpg) · Continuous layer: 44% of the frame moves through the whole shot (x 0%–100%, y 0%–80%), e.g. drifting gradients, particle flow, breathing glow
1. 38.86–38.93s · middle left (x 0%–22%, y 0%–71%) · changes, instant · #faf7f0 · text “to avoid” · [crop](shots/shot_012_el_01.jpg)
2. 38.86–38.93s · top right (x 69%–91%, y 0%–10%) · changes, instant · #faf7f0 · [crop](shots/shot_012_el_02.jpg)
3. 38.86–39.33s · top right (x 84%–100%, y 14%–25%) · disappears, moves leftward, ease-in-out · #9683a4 · [crop](shots/shot_012_el_03.jpg)
4. 38.86–39.53s · middle (x 56%–76%, y 50%–66%) · appears, unfolds leftward (draw-on / grow / wipe), ease-in · #5d3b78 · [crop](shots/shot_012_el_04.jpg)
5. 38.86–39.19s · middle right (x 73%–91%, y 50%–59%) · disappears, moves rightward, ease-out · #5a3875 · [crop](shots/shot_012_el_05.jpg)
6. 39.19–39.66s · top (x 42%–60%, y 14%–25%) · appears, slides leftward, ease-in-out · #9c89a5 · text “Made in / Singapore” · [crop](shots/shot_012_el_06.jpg)
7. 39.19–39.59s · bottom (x 31%–49%, y 66%–71%) · appears, slides leftward, ease-out · #5d4979 · text “The” · [crop](shots/shot_012_el_07.jpg)
8. 39.33–39.59s · bottom right (x 78%–87%, y 68%–74%) · appears, slides leftward, ease-out · #43255d · [crop](shots/shot_012_el_08.jpg)

</details>

<details><summary>Motion #13 40.0–44.1s · 7 events</summary>

![#13 40.0–44.1s](shots/shot_013_strip.jpg)

- Ground #f7f6f0; other main colours #3c1c59 #5b3c79 #2a0948 #4b2b67
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#13 40.0–44.1s](shots/shot_013_elements.jpg)

- [crop L1](shots/shot_013_ly_01.jpg) [crop L2](shots/shot_013_ly_02.jpg) · Continuous layer: 14% of the frame moves through the whole shot (x 0%–100%, y 22%–75%), e.g. drifting gradients, particle flow, breathing glow
1. 40.11–43.24s · middle right (x 62%–100%, y 38%–66%) · appears, unfolds leftward (draw-on / grow / wipe), ease-out · #2b0946 · text “Made in / China / manus” · [crop](shots/shot_013_el_01.jpg)
2. 41.98–42.64s · bottom left (x 0%–18%, y 71%–76%) · disappears, moves leftward, ease-in · #978c9d · text “was” · [crop](shots/shot_013_el_02.jpg)
3. 42.71–42.98s · middle left (x 0%–16%, y 38%–62%) · disappears, moves leftward, ease-in-out · #2b0946 · text “e technology / echnology” · [crop](shots/shot_013_el_03.jpg)
4. 42.84–43.98s · top right (x 58%–100%, y 0%–20%) · changes, unfolds leftward (draw-on / grow / wipe), ease-out · #f8f7f0 · [crop](shots/shot_013_el_04.jpg)
5. 42.98–43.98s · bottom (x 38%–51%, y 66%–70%) · appears, slides leftward, linear · #9a909e · text “The talent / The talent was” · [crop](shots/shot_013_el_05.jpg)
6. 43.58–43.98s · bottom (x 20%–58%, y 70%–75%) · appears, slides leftward, linear · #513e61 · text “was / was built in / Bejing” · [crop](shots/shot_013_el_06.jpg)
7. 43.84–43.98s · middle left (x 11%–29%, y 66%–67%) · appears, slides leftward, instant · #7a6e86 · text “The technology / was / e technology” · [crop](shots/shot_013_el_07.jpg)

</details>

<details><summary>Motion #14 44.1–45.3s · 4 events</summary>

![#14 44.1–45.3s](shots/shot_014_strip.jpg)

- Ground #f7f6f0; other main colours #563472 #3d1d5a #eae6eb #72548b
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#14 44.1–45.3s](shots/shot_014_elements.jpg)

- S1. never moves: shape / text block · x 49%–69%, y 26%–31% · #583673 · [crop](shots/shot_014_st_01.jpg)
- S2. never moves: shape / text block · x 51%–67%, y 45%–51% · #583673 · [crop](shots/shot_014_st_02.jpg)
- S3. never moves: shape / text block · x 42%–73%, y 61%–67% · #33114e · [crop](shots/shot_014_st_03.jpg)
- [crop L1](shots/shot_014_ly_01.jpg) [crop L2](shots/shot_014_ly_02.jpg) · Continuous layer: 31% of the frame moves through the whole shot (x 20%–91%, y 14%–91%), e.g. drifting gradients, particle flow, breathing glow
1. 44.20–44.26s · middle right (x 64%–98%, y 25%–91%) · changes, unfolds downward (draw-on / grow / wipe), instant · #f8f7f0 · [crop](shots/shot_014_el_01.jpg)
2. 44.20–44.26s · middle (x 38%–47%, y 62%–68%) · disappears, instant · #f8f7f0 · [crop](shots/shot_014_el_02.jpg)
3. 44.20–44.86s · bottom right (x 76%–84%, y 85%–91%) · appears, slides leftward, ease-out · #644e67 · [crop](shots/shot_014_el_03.jpg)
4. 44.20–44.86s · bottom (x 29%–47%, y 89%–91%) · disappears, moves leftward, ease-out · #4e2d6b · [crop](shots/shot_014_el_04.jpg)

</details>

<details><summary>Motion #15 45.3–60.7s · 6 events</summary>

![#15 45.3–60.7s](shots/shot_015_strip.jpg)

- Ground #280644; other main colours #f7f6f0 #b182bf #613173 #3e3937
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#15 45.3–60.7s](shots/shot_015_elements.jpg)

- S1. never moves: shape / text block · x 0%–100%, y 0%–40% · #f8f7f0 · text “Bothfounders / were summoned / to Beijing” · [crop](shots/shot_015_st_01.jpg)
- S2. never moves: shape / text block · x 0%–24%, y 54%–100% · #270542 · text “PASSPORT / PASSPO:RT / FAS” · [crop](shots/shot_015_st_02.jpg)
- S3. never moves: shape / text block · x 64%–100%, y 61%–100% · #270542 · text “PASSPORT / PASSSPORT” · [crop](shots/shot_015_st_03.jpg)
- S4. never moves: shape / text block · x 33%–62%, y 70%–92% · #270542 · [crop](shots/shot_015_st_04.jpg)
- [crop L1](shots/shot_015_ly_01.jpg) [crop L2](shots/shot_015_ly_02.jpg) · Continuous layer: 3% of the frame moves through the whole shot (x 9%–78%, y 12%–52%), e.g. drifting gradients, particle flow, breathing glow
1. 47.41–49.87s · bottom (x 7%–91%, y 59%–100%) · changes, unfolds upward (draw-on / grow / wipe), ease-out · #270542 · text “PASSPORT / PASSSPORT / PASSPO:RT” · [crop](shots/shot_015_el_01.jpg)
2. 49.87–60.47s · middle (x 4%–93%, y 56%–72%) · appears, slides rightward, ease-in · #f8f7f0 · text “PASSPORT / PASSSPORT / PASSPO:RT” · [crop](shots/shot_015_el_02.jpg)
3. 55.01–56.14s · middle (x 44%–73%, y 60%–65%) · disappears, moves rightward, ease-in-out · #222120 · [crop](shots/shot_015_el_03.jpg)
4. 57.01–60.34s · middle right (x 89%–100%, y 54%–65%) · appears, unfolds downward (draw-on / grow / wipe), ease-in-out · #f8f7f0 · [crop](shots/shot_015_el_04.jpg)
5. 59.01–60.67s · middle (x 0%–100%, y 28%–71%) · changes, moves rightward, ease-in · #b982b8 · text “89 / to Beijing / 56” · [crop](shots/shot_015_el_05.jpg)
6. 59.41–60.67s · top left (x 0%–62%, y 14%–20%) · changes, moves leftward, linear · #d8ceda · text “Bothfounders / were summoned / Exit bans” · [crop](shots/shot_015_el_06.jpg)

</details>

<details><summary>Motion #16 60.7–61.6s · 1 events</summary>

![#16 60.7–61.6s](shots/shot_016_strip.jpg)

- Ground #f7f6f0; other main colours —
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#16 60.7–61.6s](shots/shot_016_elements.jpg)

1. 60.80–61.33s · middle (x 18%–82%, y 41%–50%) · appears, unfolds rightward (draw-on / grow / wipe), ease-in · #53405d · text “The / real message? / You” · [crop](shots/shot_016_el_01.jpg)

</details>

<details><summary>Motion #17 61.6–65.8s · 7 events</summary>

![#17 61.6–65.8s](shots/shot_017_strip.jpg)

- Ground #f5f4f0; other main colours #d9d4db #3c1f56 #533a6c #6b547e
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#17 61.6–65.8s](shots/shot_017_elements.jpg)

- S1. never moves: shape / text block · x 0%–100%, y 0%–39% · #f8f7f0 · text “You / You Can't change / whereyour” · [crop](shots/shot_017_st_01.jpg)
- S2. never moves: shape / text block · x 53%–60%, y 26%–27% · #f9f7f0 · [crop](shots/shot_017_st_02.jpg)
- S3. never moves: shape / text block · x 69%–91%, y 42%–54% · #f9f8f3 · [crop](shots/shot_017_st_03.jpg)
- S4. never moves: shape / text block · x 0%–100%, y 46%–100% · #a395ae · text “You c? / hange / You Car-cnange” · [crop](shots/shot_017_st_04.jpg)
- S5. never moves: shape / text block · x 20%–33%, y 47%–54% · #f5f2f0 · [crop](shots/shot_017_st_05.jpg)
- S6. never moves: shape / text block · x 93%–100%, y 60%–68% · #f7f6f1 · [crop](shots/shot_017_st_06.jpg)
- [crop L1](shots/shot_017_ly_01.jpg) [crop L2](shots/shot_017_ly_02.jpg) · Continuous layer: 5% of the frame moves through the whole shot (x 24%–69%, y 29%–76%), e.g. drifting gradients, particle flow, breathing glow
1. 61.68–64.48s · middle (x 20%–78%, y 41%–59%) · appears, slides rightward, ease-in-out · #5b3f6d · text “You c? / hange / You Car-cnange” · [crop](shots/shot_017_el_01.jpg)
2. 63.08–63.68s · bottom (x 29%–71%, y 80%–86%) · changes, scales up, ease-in-out · #f8f7f0 · [crop](shots/shot_017_el_02.jpg)
3. 63.54–64.14s · top (x 56%–76%, y 30%–34%) · appears, slides rightward, ease-in-out · #d5ccd3 · [crop](shots/shot_017_el_03.jpg)
4. 63.81–64.34s · middle (x 11%–91%, y 41%–60%) · appears, slides rightward, ease-in-out · #614873 · text “You c? / hange / You Car-cnange” · [crop](shots/shot_017_el_04.jpg)
5. 63.88–64.48s · middle (x 0%–100%, y 22%–50%) · changes, moves leftward, ease-in-out · #dad2d9 · text “You c? / hange / You Car-cnange” · [crop](shots/shot_017_el_05.jpg)
6. 64.28–65.68s · bottom (x 31%–71%, y 61%–77%) · appears, slides downward, ease-in-out · #59406d · [crop](shots/shot_017_el_06.jpg)
7. 64.81–65.34s · top (x 40%–82%, y 26%–31%) · appears, unfolds rightward (draw-on / grow / wipe), linear · #593d6b · text “You Can't change / code was born” · [crop](shots/shot_017_el_07.jpg)

</details>

<details><summary>Motion #18 65.8–70.7s · 6 events</summary>

![#18 65.8–70.7s](shots/shot_018_strip.jpg)

- Ground #f7f8f3; other main colours #3f2259 #e6dceb #cdb8dc #b69cc8
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#18 65.8–70.7s](shots/shot_018_elements.jpg)

- [crop L1](shots/shot_018_ly_01.jpg) [crop L2](shots/shot_018_ly_02.jpg) · Continuous layer: 4% of the frame moves through the whole shot (x 29%–84%, y 26%–69%), e.g. drifting gradients, particle flow, breathing glow
1. 65.85–66.45s · bottom (x 0%–100%, y 69%–98%) · changes, moves rightward, ease-in-out · #7d6d8b · [crop](shots/shot_018_el_01.jpg)
2. 66.31–66.65s · bottom (x 0%–100%, y 66%–100%) · changes, moves rightward, linear · #9689a2 · [crop](shots/shot_018_el_02.jpg)
3. 67.85–68.18s · middle right (x 89%–100%, y 45%–64%) · appears, slides downward, ease-out · #725380 · [crop](shots/shot_018_el_03.jpg)
4. 68.71–70.18s · middle (x 24%–67%, y 34%–68%) · changes, unfolds leftward (draw-on / grow / wipe), ease-out · #d8b8e7 · text “AI / product / product anymore” · [crop](shots/shot_018_el_04.jpg)
5. 68.91–69.65s · top (x 40%–60%, y 18%–32%) · appears, slides downward, ease-in-out · #ead8f3 · text “Al isn't / Al isn't a / product anymore” · [crop](shots/shot_018_el_05.jpg)
6. 68.98–70.05s · top (x 29%–89%, y 9%–21%) · appears, slides rightward, ease-out · #82718a · text “And governments / are / are treating it” · [crop](shots/shot_018_el_06.jpg)

</details>

### Real material in the picture (the original files are needed)

6 shots, 32.83s (46%) contain real material (screen recordings, screenshots, photos, embedded video); a model cannot stand in for them:

- Shot #1 (00:00.000): photo, part of the frame, B&W photo of Mark Zuckerberg's head, cut out, pressed under the thumb
- Shot #2 (00:05.005): screen recording, part of the frame x41% y36% w21% h36%
- Shot #3 (00:08.009): UI screenshot, whole frame
- Shot #3 (00:08.009): UI screenshot, part of the frame, X posts about Manus going viral (ShanghaiPanda, Rowan Cheung, Mr. Chen) plus a video frame
- Shot #4 (00:09.093): UI screenshot, whole frame
- Shot #4 (00:09.093): UI screenshot, part of the frame, Rowan Cheung X post about Manus with founder photo, 2.9M views
- Shot #4 (00:09.093): photo, part of the frame, Photo of the Manus founder inside the X post
- Shot #7 (00:19.354): screen recording, part of the frame x8% y26% w83% h46%
- Shot #15 (00:45.341): photo, part of the frame, B&W photos of the two Manus founders' heads peeking over a purple block behind the rotary phone

## Shot list

| # | Time | Length | Base picture | Material | Overlays | Camera | Picture | Remake |
|---|---|---|---|---|---|---|---|---|
| 1 | 00:00.000 | 5.00s | code / template render 88% | mixed (includes real material): photo | — | static | Giant skin-toned thumb presses Mark Zuck… | code render · Part 1 |
| 2 | 00:05.005 | 3.00s | code / template render 91% | mixed (includes real material): screen recording | — | static | A giant white zipper pull bearing the bl… | code render · Part 1 |
| 3 | 00:08.009 | 1.08s | screen recording / screenshot 51% | the user's real material: UI screenshot | — | smooth move | Fast collage of real X posts about Manus… | screen recording · Part 1 |
| 4 | 00:09.093 | 1.29s | screen recording / screenshot 47% | the user's real material: UI screenshot, photo | — | handheld shake | The Rowan Cheung X post card ('I think C… | screen recording · Part 1 |
| 5 | 00:10.386 | 1.50s | code / template render 89% | rendered by the creator | — | static | Two flat purple hands pass a purple key … | code render · Part 1 |
| 6 | 00:11.888 | 7.47s | code / template render 91% | rendered by the creator | — | static | 'WELCOME TO META SINGAPORE' lightbox wit… | code render · Part 1 |
| 7 | 00:19.354 | 7.05s | code / template render 91% | mixed (includes real material): screen recording | — | smooth move | A calendar page peels to highlight April… | code render · Part 1 |
| 8 | 00:26.404 | 1.67s | code / template render 92% | rendered by the creator | — | smooth move | Hands pass the black Manus coin; the Ins… | code render · Part 1 |
| 9 | 00:28.072 | 3.09s | code / template render 93% | rendered by the creator | — | static | A hand offers the black Manus coin to a … | code render · Part 1 |
| 10 | 00:31.159 | 1.63s | code / template render 92% | rendered by the creator | — | static | Slide transition; caption 'and Beijing d… | code render · Part 1 |
| 11 | 00:32.786 | 6.01s | code / template render 94% | rendered by the creator | — | static (subject moves) | An office chair with a Manus nameplate a… | code render · Part 1 |
| 12 | 00:38.792 | 1.25s | code / template render 93% | rendered by the creator | — | static | Slow horizontal slide across the same ch… | code render · Part 1 |
| 13 | 00:40.043 | 4.09s | code / template render 90% | rendered by the creator | — | smooth move | Close pan along the chair's base: a purp… | code render · Part 1 |
| 14 | 00:44.131 | 1.21s | code / template render 92% | rendered by the creator | — | static | Static chair with the 'Made in China' st… | code render · Part 1 |
| 15 | 00:45.341 | 15.39s | code / template render 93% | mixed (includes real material): photo | — | static | A rotary phone with two founders' real B… | code render · Part 1 |
| 16 | 01:00.732 | 0.88s | code / template render 91% | rendered by the creator | — | static | Transition: a map pin / droplet drops ov… | code render · Part 1 |
| 17 | 01:01.608 | 4.17s | code / template render 93% | rendered by the creator | — | static | A laptop with code on its screen floats … | code render · Part 1 |
| 18 | 01:05.780 | 4.88s | code / template render 94% | rendered by the creator | — | static | A chessboard in perspective with the US … | code render · Part 1 |

## Open questions

- Shot #3 (8.0–9.1s): screen recording / screenshot at only 51% confidence, runner-up code_render
- Shot #4 (9.1–10.4s): screen recording / screenshot at only 47% confidence, runner-up code_render

## Appendix

### Shot by shot

Evidence, probabilities, text tracks and prompts per shot. Folded by default.

<details><summary>#1 00:00.000–00:05.005 · code / template render; brings in real material (photo)</summary>

![shot_001](shots/shot_001.jpg)

- Probabilities: code / template render 66%, 3D render 19%, screen recording / screenshot 4%（fused_agent）
- Material: mixed (includes real material): photo
- Motion beats within the shot: 1.13s
- The picture is large saturated colour fields with almost no material texture (7% fine-texture pixels; footage, AI and 3D renders keep fabric / skin / noise texture): vector / gradient graphics drawn by code
- OCR reads 5 lines of small text: the frame holds a UI / document screenshot
- Rendered texture: 69% flat colour blocks, 95% of pixels use only 44 colours, 15% axis-aligned edges
- Per-frame sharpness oscillates periodically (period None frames, correlation 0.00) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Flat vector fields: 95% of pixels use only 44 colours, 69% flat blocks (tool)
- [spideyyy-agent review] Giant thumb is a soft-shaded 3D-style illustration, not a photo
- [spideyyy-agent review] Zuckerberg head is a real B&W photo cut out and composited into the vector scene
- Picture: Giant skin-toned thumb presses Mark Zuckerberg's B&W photo head down into a purple dome; a red money bag with a China flag rises beside him and a black Manus coin pops out. Karaoke captions: 'China just forced Zuckerberg to give back a $2 billion company. Mid-integration.'
- Text track (text in the picture/bottom): Zuckerberg / manus
- Text track (text in the picture/bottom): nus
- Text track (text in the picture/middle): China / just forced / manus / snuew
- Text track (text in the picture/middle): company / Mid / manus
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed; real material the user must supply: photo (part of the frame)

</details>

<details><summary>#2 00:05.005–00:08.009 · code / template render; brings in real material (screen recording)</summary>

![shot_002](shots/shot_002.jpg)

- Probabilities: code / template render 76%, 3D render 13%, screen recording / screenshot 4%（fused_agent）
- Material: mixed (includes real material): screen recording
  - screen recording: a light UI panel holding 7 text items (7 of them small type)
- The picture is large saturated colour fields with almost no material texture (6% fine-texture pixels; footage, AI and 3D renders keep fabric / skin / noise texture): vector / gradient graphics drawn by code
- OCR reads 9 lines of small text: the frame holds a UI / document screenshot
- Rendered texture: 82% flat colour blocks, 95% of pixels use only 19 colours, 46% axis-aligned edges
- Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.54) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Flat vector scene on dark purple; V of green dollar bills (left) vs purple 'manus' tags (right)
- [spideyyy-agent review] Zipper pull is a soft-shaded white 3D-style object with the blue Meta logo, but it moves on a flat vector path
- [spideyyy-agent review] No texture, no noise, no deformation anywhere
- Picture: A giant white zipper pull bearing the blue Meta infinity logo zips upward, joining a V of green dollar bills on the left and purple 'manus' tags on the right. Caption: 'Meta spent $2 billion acquiring Manus'.
- Text track (text in the picture/bottom): 8 / manus / us / 0:01
- Text track (text in the picture/bottom): manus / snuew / O / us
- Text track (text in the picture/bottom): manus / snuew
- Text track (text in the picture/bottom): manus
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed; real material the user must supply: screen recording (part of the frame x41% y36% w21% h36%)

</details>

<details><summary>#3 00:08.009–00:09.093 · screen recording / screenshot; brings in real material (UI screenshot)</summary>

![shot_003](shots/shot_003.jpg)

- Probabilities: screen recording / screenshot 51%, code / template render 30%, 3D render 6%（fused_agent）
- Material: the user's real material: UI screenshot
- OCR reads 6 lines of small text: the frame holds a UI / document screenshot
- Rendered texture: 50% flat colour blocks, 95% of pixels use only 58 colours, 34% axis-aligned edges
- [spideyyy-agent review] Legible real X/Twitter UI: post text, avatars, like/repost counts (327K, 1.6K), X chrome
- [spideyyy-agent review] Real photos of people inside the posts (founder video still)
- [spideyyy-agent review] The collage itself is assembled and flown in by code, but the picture IS screenshots
- Picture: Fast collage of real X posts about Manus (ShanghaiPanda, Rowan Cheung, Mr. Chen) and a video still, flying in over dark purple. Caption 'the most viral AI agent of 2025' begins.
- Text track (text in the picture/bottom): alysis / ○ 120 / t7518 /  2.7K
- Text track (text in the picture/bottom): l153K / 口 / 204
- Text track (text in the picture/middle): CINEMAS / cnton / Lamar  @Lan / manus is the cr
- Text track (text in the picture/middle): it was asked to: / •Plan 2-month / •Australia → N / watch it self-as
- Remake: Screen recording / screenshot: rebuild from a real screen recording or web screenshot; real material the user must supply: UI screenshot (whole frame), UI screenshot (part of the frame)

</details>

<details><summary>#4 00:09.093–00:10.386 · screen recording / screenshot; brings in real material (UI screenshot, photo)</summary>

![shot_004](shots/shot_004.jpg)

- Probabilities: screen recording / screenshot 47%, code / template render 35%, AI-generated video 3%（fused_agent）
- Material: the user's real material: UI screenshot, photo
- OCR reads 6 lines of small text: the frame holds a UI / document screenshot
- Dense fine high-frequency detail on a flat background (small text / UI), looks like a screenshot or document
- [spideyyy-agent review] One real X post card fills the frame: Rowan Cheung's post, legible tweet text, 579 replies / 3.3K reposts / 17K likes / 2.9M views
- [spideyyy-agent review] Real photo of the Manus founder (young man with glasses on a sofa) inside the post
- [spideyyy-agent review] Motion is only a code zoom-out on purple; the picture is the screenshot
- Picture: The Rowan Cheung X post card ('I think China's second DeepSeek moment is here... Manus') zooms out on a purple field. Caption: 'the most viral AI agent of 2025'.
- Text track (text in the picture/bottom): Kt
- Text track (text in the picture/middle): Manus Al with 6K+ stars and climbing. / RowanCheung@rowancheung·Mar8,2025 / IthinkChina'ssecondDeepSeekmomentishere. / Guha ghaoMa10.2025
- Text track (text in the picture/middle): m_ ·Mar 11,2025 / This Al agent called'Manus' is going cra / Agent is blowing / nework that canrt
- Text track (text in the picture/middle): eek, GPT-4o and  / REALLY good. / It'slike Deep Research+Operator + Claude
- Remake: Screen recording / screenshot: rebuild from a real screen recording or web screenshot; real material the user must supply: UI screenshot (whole frame), UI screenshot (part of the frame), photo (part of the frame)

</details>

<details><summary>#5 00:10.386–00:11.888 · code / template render</summary>

![shot_005](shots/shot_005.jpg)

- Probabilities: code / template render 81%, 3D render 5%, screen recording / screenshot 3%（fused_agent）
- Material: rendered by the creator
- Rendered texture: 78% flat colour blocks, 95% of pixels use only 15 colours, 26% axis-aligned edges
- Dense fine high-frequency detail on a flat background (small text / UI), looks like a screenshot or document
- 96% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- [spideyyy-agent review] Two flat purple hands and a flat purple key tag with the white Manus logo; zero texture
- [spideyyy-agent review] Simple vector handover motion, no shading or depth
- Picture: Two flat purple hands pass a purple key tag bearing the Manus logo. Caption: 'The deal closed in December.'
- Text track (text in the picture/middle): The deal / closed in
- Text track (text in the picture/middle): December
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#6 00:11.888–00:19.354 · code / template render</summary>

![shot_006](shots/shot_006.jpg)

- Probabilities: code / template render 76%, 3D render 12%, 2D animation 3%（fused_agent）
- Material: rendered by the creator
- Motion beats within the shot: 14.47s
- 53% of adjacent frames are exact duplicates, only local elements move (typical of template / motion-graphics animation, or a hold with local motion)
- Rendered texture: 82% flat colour blocks, 95% of pixels use only 10 colours, 19% axis-aligned edges
- 98% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- Duplicate frames follow a 24→60 pattern (53%, period 1): a 24/25fps source transcoded up, typical of AI-generated video, 3D / animation renders or cinema footage
- [spideyyy-agent review] 'WELCOME TO META SINGAPORE' lightbox, flag, moving boxes and watering cans are all flat vector
- [spideyyy-agent review] Manus logo as a flower head watered by cans labelled Tencent and HongShan (one can in Chinese: HongShan China)
- Picture: 'WELCOME TO META SINGAPORE' lightbox with a Singapore flag; office boxes slide in; the Manus logo becomes a flower watered by cans labelled Tencent and HongShan. Captions: 'The team was already moving into Meta's Singapore offices. Previous investors, including Tencent and HongShan, had already been paid out.'
- Text track (text in the picture/bottom): HONGSHAN / 红杉中 / 国 / 红杉中国
- Text track (text in the picture/middle): WELCOME / TO META / TOMEL / TO MELA
- Text track (text in the picture/middle): TO META / SINGAPORE / SINGAP / AP
- Text track (text in the picture/middle): SINGAPORE / Tencent腾讯
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#7 00:19.354–00:26.404 · code / template render; brings in real material (screen recording)</summary>

![shot_007](shots/shot_007.jpg)

- Probabilities: code / template render 71%, 3D render 17%, screen recording / screenshot 3%（fused_agent）
- Material: mixed (includes real material): screen recording
  - screen recording: a light UI panel holding 28 text items (28 of them small type)
- Motion beats within the shot: 20.11s
- Rendered texture: 85% flat colour blocks, 95% of pixels use only 5 colours, 36% axis-aligned edges
- Per-frame sharpness oscillates periodically (period None frames, correlation 0.00) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Calendar page, hands, coin and wolf silhouettes are flat lilac/purple vector with no shading
- [spideyyy-agent review] The 'shatter' is a flat white crack overlay, not 3D debris
- Picture: A calendar page peels to highlight April 27, 2026; two hands pass the black Manus coin; dark wolf silhouettes lunge and the coin shatters. Captions: 'Then, on April 27, 2026, China's NDRC said, give it back. Not because of antitrust, not because of market dominance.'
- Text track (text in the picture/bottom): give it / give it back
- Text track (text in the picture/middle): SUN / MON / TUE / WED
- Text track (text in the picture/middle): 10 / 11 / 26 / April 27, 2026
- Text track (text in the picture/middle): 12 / 13 / 14 / 15
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed; real material the user must supply: screen recording (part of the frame x8% y26% w83% h46%)

</details>

<details><summary>#8 00:26.404–00:28.072 · code / template render</summary>

![shot_008](shots/shot_008.jpg)

- Probabilities: code / template render 62%, 3D render 26%, 2D animation 3%（fused_agent）
- Material: rendered by the creator
- Rendered texture: 82% flat colour blocks, 95% of pixels use only 9 colours, 30% axis-aligned edges
- Per-frame sharpness oscillates periodically (period 6 frames, correlation 0.36) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Tool said cg_3d 55% but the picture is flat 2D vector: hands, coin, Instagram/WhatsApp logos are flat shapes with no 3D geometry or consistent lighting
- [spideyyy-agent review] The crack/shatter is a 2D white crack overlay on the flat coin
- [spideyyy-agent review] No texture, no flicker, no deformation
- Picture: Hands pass the black Manus coin; the Instagram and WhatsApp logos slam in and the coin cracks and shatters. Caption: 'Not because of market dominance. Because AI is now a national security asset' begins.
- Text track (text in the picture/middle): Not because of / Notbecauseof / market dominance / ecause
- Text track (text in the picture/top): Not because
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#9 00:28.072–00:31.159 · code / template render</summary>

![shot_009](shots/shot_009.jpg)

- Probabilities: code / template render 79%, 3D render 12%, 2D animation 2%（fused_agent）
- Material: rendered by the creator
- 67% of adjacent frames are exact duplicates, only local elements move (typical of template / motion-graphics animation, or a hold with local motion)
- Rendered texture: 82% flat colour blocks, 95% of pixels use only 12 colours, 40% axis-aligned edges
- 99% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- [spideyyy-agent review] Flat vector door, lock, key and hand; the red China-flag key tag is a flat shape
- [spideyyy-agent review] No shading, no texture, no perspective beyond a flat side view
- Picture: A hand offers the black Manus coin to a door lock; a key with a red China-flag tag hangs from the lock. Caption: 'Because AI is now a national security asset'.
- Text track (text in the picture/bottom): national / national security / national security asset
- Text track (text in the picture/middle): Because Al / Because Al is now / Because Al is now a
- Text track (text in the picture/middle): 尚 / 當 / And
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#10 00:31.159–00:32.786 · code / template render</summary>

![shot_010](shots/shot_010.jpg)

- Probabilities: code / template render 85%, 3D render 4%, 2D animation 3%（fused_agent）
- Material: rendered by the creator
- 56% of adjacent frames are exact duplicates, only local elements move (typical of template / motion-graphics animation, or a hold with local motion)
- Rendered texture: 96% flat colour blocks, 95% of pixels use only 1 colours, 34% axis-aligned edges
- 99% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- Duplicate frames follow a 24→60 pattern (56%, period 1): a 24/25fps source transcoded up, typical of AI-generated video, 3D / animation renders or cinema footage
- [spideyyy-agent review] Near-empty cream frame with a thin skyline strip; only a slide transition and a caption move
- [spideyyy-agent review] Flat vector, no texture
- Picture: Slide transition; caption 'and Beijing doesn't care where your HQ is registered' begins over a mostly empty cream frame with a thin skyline strip.
- Text track (text in the picture/middle): And Beijing / And Beijing doesn't care
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#11 00:32.786–00:38.792 · code / template render</summary>

![shot_011](shots/shot_011.jpg)

- Probabilities: code / template render 83%, 3D render 9%, 2D animation 2%（fused_agent）
- Material: rendered by the creator
- The picture is large saturated colour fields with almost no material texture (11% fine-texture pixels; footage, AI and 3D renders keep fabric / skin / noise texture): vector / gradient graphics drawn by code
- Rendered texture: 68% flat colour blocks, 95% of pixels use only 27 colours, 43% axis-aligned edges
- 96% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.01) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Office chair, skyline, stickers and gavel are flat purple vector with clean edges
- [spideyyy-agent review] 'Made in China' sticker peels off, 'Made in Singapore' sticker slaps on — a 2D sticker swap, not a 3D object
- Picture: An office chair with a Manus nameplate against a purple city skyline; the 'Made in China' sticker peels off and a 'Made in Singapore' sticker slaps on; a gavel slams. Captions: 'Manus had Singapore washed, relocated its legal address to avoid Chinese jurisdiction. Didn't matter.'
- Text track (text in the picture/bottom): where your / HQ / HQ is registered / Manushad
- Text track (text in the picture/middle): manus / man
- Text track (text in the picture/top): Made in / Sjn- / China / Singapore
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#12 00:38.792–00:40.043 · code / template render</summary>

![shot_012](shots/shot_012.jpg)

- Probabilities: code / template render 84%, 3D render 6%, 2D animation 3%（fused_agent）
- Material: rendered by the creator
- Rendered texture: 83% flat colour blocks, 95% of pixels use only 9 colours, 45% axis-aligned edges
- Per-frame sharpness oscillates periodically (period None frames, correlation 0.00) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Same flat vector chair scene; the only motion is a slow horizontal slide across the static illustration
- [spideyyy-agent review] No object moves independently of the camera slide
- Picture: Slow horizontal slide across the same chair scene; 'Made in Singapore' sticker and Manus nameplate hold. Caption: 'Didn't matter.'
- Text track (text in the picture/bottom): to avoid / nese jurisdiction / Didn't matter
- Text track (text in the picture/middle): manus / 学
- Text track (text in the picture/middle): The
- Text track (text in the picture/top): Made in / Singapore
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#13 00:40.043–00:44.131 · code / template render</summary>

![shot_013](shots/shot_013.jpg)

- Probabilities: code / template render 81%, 3D render 5%, 2D animation 3%（fused_agent）
- Material: rendered by the creator
- Rendered texture: 92% flat colour blocks, 95% of pixels use only 3 colours, 29% axis-aligned edges
- Per-frame sharpness oscillates periodically (period 6 frames, correlation 0.00) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Extreme close-up pan along the chair's base: a purple pipe ending in a chip icon, then a people icon
- [spideyyy-agent review] One big static vector illustration with a camera pan across it; icons are flat
- Picture: Close pan along the chair's base: a purple pipe ends in a chip icon, then a people icon. Captions: 'The technology was built in Beijing and Wuhan. The talent was Chinese.'
- Text track (text in the picture/bottom): Bejing / Beijing and Wuhan / Chinese
- Text track (text in the picture/middle): The technology / was / e technology / was built in
- Text track (text in the picture/middle): Made in / China
- Text track (text in the picture/middle): manus
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#14 00:44.131–00:45.341 · code / template render</summary>

![shot_014](shots/shot_014.jpg)

- Probabilities: code / template render 83%, 3D render 6%, 2D animation 3%（fused_agent）
- Material: rendered by the creator
- Rendered texture: 81% flat colour blocks, 95% of pixels use only 10 colours, 44% axis-aligned edges
- [spideyyy-agent review] Static chair with 'Made in China' sticker; only the caption types on
- [spideyyy-agent review] Flat vector, no motion in the picture itself
- Picture: Static chair with the 'Made in China' sticker and Manus nameplate. Caption: 'So China claimed it.'
- Text track (text in the picture/middle): Made in / China
- Text track (text in the picture/middle): manus
- Text track (text in the picture/top): So China / claimed / claimed it
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#15 00:45.341–01:00.732 · code / template render; brings in real material (photo)</summary>

![shot_015](shots/shot_015.jpg)

- Probabilities: code / template render 69%, 3D render 21%, 2D animation 2%（fused_agent）
- Material: mixed (includes real material): photo
- Motion beats within the shot: 49.39s, 51.97s
- The picture is large saturated colour fields with almost no material texture (4% fine-texture pixels; footage, AI and 3D renders keep fabric / skin / noise texture): vector / gradient graphics drawn by code
- Rendered texture: 83% flat colour blocks, 95% of pixels use only 15 colours, 36% axis-aligned edges
- Per-frame sharpness oscillates periodically (period None frames, correlation 0.00) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Rotary phone has soft 3D-style shading and a floor reflection, but the scene is flat vector
- [spideyyy-agent review] Two real B&W founder heads peek over the purple block (embedded photos)
- [spideyyy-agent review] Giant U is a flat purple/white shape; company coins and green $ are flat icons; barricade is flat vector
- Picture: A rotary phone with two founders' real B&W heads peeking behind it; passports appear ('Exit bans issued. They can't leave.'); a giant purple-and-white U fills the frame as company coins roll in and a green $ appears, then a barricade blocks the U. Captions: 'Both founders were summoned to Beijing. Exit bans issued. They can't leave. This just killed the Singapore loophole that hundreds of Chinese startups were using to quietly take US money. Now Moonshot AI and ByteDance are getting government warnings against US capital.'
- Text track (text in the picture/bottom): PASSPORT
- Text track (text in the picture/middle): 89 / 0 / 56 / 4
- Text track (text in the picture/middle): were summoned / to Beijing / They
- Text track (text in the picture/middle): PASSPORT / PASSSPORT / PASSPO:RT / FAS
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed; real material the user must supply: photo (part of the frame)

</details>

<details><summary>#16 01:00.732–01:01.608 · code / template render</summary>

![shot_016](shots/shot_016.jpg)

- Probabilities: code / template render 86%, 3D render 3%, 2D animation 3%（fused_agent）
- Material: rendered by the creator
- 56% of adjacent frames are exact duplicates, only local elements move (typical of template / motion-graphics animation, or a hold with local motion)
- Rendered texture: 98% flat colour blocks, 95% of pixels use only 1 colours, 30% axis-aligned edges
- 100% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- Duplicate frames follow a 24→60 pattern (56%, period 1): a 24/25fps source transcoded up, typical of AI-generated video, 3D / animation renders or cinema footage
- [spideyyy-agent review] Short transition: a map pin / droplet drops over flat skylines; flat vector, no texture
- Picture: Transition: a map pin / droplet drops over city skylines. Caption: 'The real message?'
- Text track (text in the picture/middle): The / real message?
- Text track (text in the picture/middle): You
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#17 01:01.608–01:05.780 · code / template render</summary>

![shot_017](shots/shot_017.jpg)

- Probabilities: code / template render 79%, 3D render 12%, 2D animation 2%（fused_agent）
- Material: rendered by the creator
- Rendered texture: 69% flat colour blocks, 95% of pixels use only 25 colours, 41% axis-aligned edges
- 96% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- Per-frame sharpness oscillates periodically (period None frames, correlation 0.00) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Laptop with code on screen floats between a Singapore skyline (top) and a Chinese skyline (bottom); all flat vector silhouettes
- [spideyyy-agent review] No shading, no texture, no deformation
- Picture: A laptop with code on its screen floats between a Singapore skyline above and a Chinese skyline below. Captions: 'You can change your address. You can't change where your code was born.'
- Text track (text in the picture/middle): You c? / hange / You Car-cnange / your address
- Text track (text in the picture/middle): O
- Text track (text in the picture/middle): You / You Can't change / code / code was born
- Text track (text in the picture/middle): whereyour / where your
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#18 01:05.780–01:10.660 · code / template render</summary>

![shot_018](shots/shot_018.jpg)

- Probabilities: code / template render 80%, 3D render 11%, 2D animation 2%（fused_agent）
- Material: rendered by the creator
- Motion beats within the shot: 67.78s
- Rendered texture: 78% flat colour blocks, 95% of pixels use only 15 colours, 62% axis-aligned edges
- 98% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
- [spideyyy-agent review] Chessboard in flat perspective, Capitol dome, chess pieces topped with satellite / AI chip / nuclear symbol / tank — all flat purple vector
- [spideyyy-agent review] Slight perspective on the board only; no 3D materials or lighting
- Picture: A chessboard in perspective with the US Capitol dome behind; chess pieces topped with a satellite, an AI chip, a nuclear symbol and a tank. Captions: 'AI isn't a product anymore. It's a weapon. And governments are treating it like one.'
- Text track (text in the picture/middle): Al isn't / Al isn't a / product / product anymore
- Text track (text in the picture/middle): AI / A!
- Text track (text in the picture/middle): And
- Text track (text in the picture/middle): AAAP
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

### Metadata clues

- Encoder: `Lavf62.12.102`

### Notes

- Deterministic forensics is reliable on motion, whole-frame pan/zoom, rendered texture and 24→30 fps conversion; telling live action from AI from 3D relies on the VLM and human review.
- Platform transcoding usually strips metadata; missing metadata proves nothing.
- The full data is in `breakdown.json`; agents read the compact view with `rea-video summary`.

### Agent appendix (spideyyy-agent, visual review + manual audio)

**Narration transcript** (Whisper tiny, `manual/whisper_tiny.txt`, word timings in that file; language en, prob 1.0; ~200 words, ~170 wpm). Two tiny-model errors corrected against the frames: "Exitbams" = "Exit bans"; "bite-dance" = "ByteDance".

> China just forced Zuckerberg to give back a $2 billion company. Mid-integration. Meta spent $2 billion acquiring Manus, the most viral AI agent of 2025. The deal closed in December. The team was already moving into Meta's Singapore offices. Previous investors, including Tencent and HongShan, had already been paid out. Then, on April 27, 2026, China's NDRC said, give it back. Not because of antitrust, not because of market dominance. Because AI is now a national security asset, and Beijing doesn't care where your HQ is registered. Manus had Singapore washed, relocated its legal address, to avoid Chinese jurisdiction. Didn't matter. The technology was built in Beijing and Wuhan. The talent was Chinese. So China claimed it. Both founders were summoned to Beijing. Exit bans issued. They can't leave. This just killed the Singapore loophole that hundreds of Chinese startups were using to quietly take US money. Now, Moonshot AI and ByteDance are getting government warnings against US capital. The real message? You can change your address. You can't change where your code was born. AI isn't a product anymore. It's a weapon. And governments are treating it like one.

**Audio — numbers to trust, and two caveats.** Measured: RMS −15.8 dBFS, peak −2.4 dBFS (independently confirmed by ffmpeg volumedetect: mean −15.9 dB, max −2.6 dB); voice 78% of duration, female-leaning, f0 median 232 Hz; silence ratio 0.001 (no gaps ≥0.15 s — voice + music run continuously). Music segments 1.5–6.5s, 26–28.5s, 38–41s, 47.5–52s, 63.5–70s; section changes at 7.5 / 38.5 / 49.0 / 53.0 / 62.0s; only 12% of cuts land on a beat (chance ~8%) — cuts are NOT beat-synced, they follow the narration.
- *Caveat 1 — tempo/key:* the tool reports 120.2 BPM, F major (key confidence 0.82) — but beat strength is only 0.027 (very weak) and the identical 120.2 BPM / F major figure appeared in the unrelated TeraFab ad breakdown the same day. Treat 120.2 BPM / F major as **to confirm** (independent tempo check recommended) rather than a verified fact.
- *Caveat 2 — SFX count:* the headline "44 SFX" is the packaging-layer count (39 anchored to text/sticker pops: 33 text-label-ins + 6 subtitle-ins; types ding/whoosh/pop, one per caption pop). Raw transient detection found only 7 salient events (3 ding, 2 whoosh, 2 pop, low confidence) — most pops are soft ticks the transient detector misses. For a remake, place one soft pop/ding per caption entrance (list in the Sound section above), not 44 loud effects.
- *Voice:* the tool leans "TTS voice-over" (64% vs human recording 27%) — that is a guess from audio statistics, **to confirm**; the delivery sounds like a professional narrator and no TTS artefact is audible. Do not assert TTS in a remake brief without a listen.

**Agent corrections to the tool's automatic labels (from the visual review, merged via apply-review):**
- Shot #4 (9.1–10.4s): tool said code_render 36% → relabelled **screen_capture** (the picture IS a real X post screenshot; only the zoom is code).
- Shot #8 (26.4–28.1s): tool said cg_3d 55% → relabelled **code_render** (flat 2D vector; the crack is a 2D overlay, no 3D geometry or lighting).
- The "Real material" auto-section lists shots #2 and #7 as containing a "screen recording, part of the frame" — no screen recording is visible in either by eye (zipper pull shading / calendar texture likely tripped the detector). Verified real material by eye: shot #1 (Zuckerberg B&W photo), shots #3–#4 (X screenshots + founder photo), shot #15 (founders' B&W heads). The "photo (21.7s)" headline counts whole shot durations that *contain* a photo, not photo screen area.
- The three "stickers" are false positives: sticker_01/02 are chessboard squares and sticker_03 is the tank chess piece — all picture content in shot #18, not overlays. There are effectively **no overlay stickers** in this video.
- "Screen recording (11.1s)" in the pre-review verdict is an over-read; post-review real material is photo + screenshots only, ~3% of the runtime as base picture, with photos/screenshots embedded inside code-rendered scenes.

**Typography — measured.** Caption line height 2.5–5.6% of frame height (tool OCR: most lines 3.0–3.6%, ≈ 58–70 px at 1080×1920; bold emphasis lines up to 5.6%, ≈ 108 px). Independent pixel measurement on frames: italic body lines ≈ 1.7–1.8% cap height, bold emphasis words ≈ 2.5–2.8% cap height. Style: italic serif-ish for spoken words, bold sans for emphasis words ("just forced", "$2 billion", "Singapore washed", "quietly take", "are treating it"); colours rotate black / white / purple by line, with white or purple outline; keywords change colour as spoken. Placement is NOT a fixed lower-third — captions sit in each scene's empty space (top, middle or bottom, up to 2 rows). Entrances: hard-in ×19, type-on ×16, scale-pop ×7, fade-in ×3, slide-in ×3.

**Colour palette (sampled).** Ground cream #f7f6f0 / #f5f5ef; deep purple #270643 / #280644 / #260542; lilac #a982c0 / #b182bf; green money #8cc761 / #89c154; China red #e12a12 / #e02c1c; Meta blue (logo) on white zipper pull. Palette is constant across all 18 shots — one palette for the whole argument.

**Run history.** Decompose run 1 (12:45–13:59 IST): completed all 18 shots and the storyboard, then was OOM-killed (exit 137) in the finalize phase under load from 6+ parallel sibling rea-video runs; no breakdown.json survived. Run 2 (14:02–14:44 IST, same flags `--no-stems --workers 1`): completed cleanly (exit 0). Whisper-small transcription was OOM-killed (exit 137); Whisper-tiny succeeded and supplied the transcript + word timings above. No stems were separated (`--no-stems`); `manual/audio.wav` (16 kHz mono) is the audio source kept for reference. No VLM was used (tools-only mode); all labels are deterministic forensics + this agent's visual review of 18/18 shots.
