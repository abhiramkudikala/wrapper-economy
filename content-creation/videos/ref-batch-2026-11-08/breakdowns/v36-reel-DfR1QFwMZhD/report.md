# Video breakdown: reel-DfR1QFwMZhD.mp4

**Verdict**: Mixed production: code / template render 58% + 3D render 42%; overlays: animated sticker / GIF, styled text, text labels, subtitles, title (composited in code / an editor); real material used: screen recording (32.8s); audio: voice + 86 sound effects; packaging: 824 subtitle lines, styled text ×1, title ×1, text labels ×59, stickers / GIFs ×3, 75 sound effects land on text / sticker pops

- 148.7s · 1080×1920 · 30.0fps · 9:16; 12 shots, 12.39s average; transitions: cut×9, dissolve×1, jump cut×1
- Confidence (duration-weighted) 82%; decided by: deterministic forensics + agent image review; spideyyy-agent reviewed 12/12 shots by eye; merged into the verdict
- Remake: 3 3D render shots → 3 generation units, 4 Seedance 2.5 calls; code render / screen capture 9 shots → 1 code project (2 parts) (see “Remake plan”)

## SINGLE biggest strength: ONE $20 PURCHASE, FOLLOWED TO THE END — the nav counts charges as the money moves

v36 is the same machine as v35 ("Let's design X" + one example carried through a named pipeline), but tighter and more confident — and it is his recent best by likes (9,565), which is the point: **the format scales; the topic changes, the machine doesn't.** The video follows ONE $20 Fernhollow Coffee purchase from the card box to the ledger, and the persistent nav does two jobs at once: the 6 nodes (CARD → CLOCK → FRAUD → MONEY → WEBHOOKS → PAYOUT) fill purple as the money advances, AND a live counter on the right ticks "0 charges" → "1 charges" → "152,000" as the $20 moves. The viewer watches the system work and watches the count prove it, in the same glance.

- **The hook is a 3D thesis object:** "Let's design Stripe." over a glass-layer stack (Card vault, Idempotency keys, Radar, Ledger, Redis, DocDB/MongoDB). Then the scale beat: Earth globe, a Visa card, a server rack, a phone — "so it can never ... or go ... through the systems it built for each." 3D hero objects composited onto the code stage (the tool's 42% 3D share is real here — v35 was 2%).
- **The $20 is the thread:** card box → iframe (the number never leaves) → vault → idempotency key (the giant "KG5LxwFBepaKHyUD" IS the scene — one string, held readable) → Radar 92% → Ledger double-entry (−$7.29 + $7.29 = $0.00) → webhook + DocDB → the agent beat. Every node gets exactly one diagram and one number.
- **The 48-second shot:** shot 9 (70.1–118.1s) runs 48 seconds in a single take — webhook POST, Stripe-Signature, DocDB shards, Redis counters — the diagram moves inside the shot instead of cutting. That is the discipline: never cut when a diagram can move. It is the longest single shot in the whole speedy_devv set so far.
- **The forward-looking close:** before the CTA, a terminal beat — "one command in the terminal ... once you say yes ... and Stripe is building the rails." The video ends on what comes next (agent/CLI payments), not on a recap. Then the CTA is the real Instagram profile screenshot in a phone frame ("Follow and share — building their own checkout").
- **Host props as meaning:** credit-card prop (shots 3–4, the card beat), gold balance-scale prop (shot 8, the Ledger beat). The prop appears exactly once, on the beat it belongs to, then leaves. Same device as v35's padlock/hourglass.
- **Caption grammar (confirmed on frames):** selection-box keyword — light-blue box on white, dark-blue box on black — 1–4 words per phrase, word-synced. The "money" / "iframe" / "secret" / "checkout" keywords are boxed the same way in every shot.
- **Pacing:** 12 shots, 12.39s average, 4.4 cuts/min — even longer holds than v35 (10.49s). 86 SFX (fewer than v35's 158 — the longer holds need fewer pops), 75 landing on text/sticker pops; no sustained music bed.
- **Why it outperformed v35 (9,565 likes vs 456):** same machine, but the subject is money everyone touches (a $20 coffee, not a git push), the 3D hero objects are richer, and the nav's live counter makes the system feel alive. The lesson is not "do Stripe" — it is "pick the example the viewer has already lived."

**What to steal (style only, never the topic/script):** a live counter inside the persistent nav (the number proves the system while the nav shows where you are); one purchase/example carried end to end; the giant string as a scene (idempotency key); the 48s single-shot discipline; a forward-looking beat before the CTA instead of a recap.

**Honest gaps / disagreements:**
- The 3D/code split is genuinely mixed: shots 1, 2, 5, 9 are 3D objects composited on a code stage, and the fusion pushed some of them to 0.89–0.91 cg_3d while my eye split them ~0.5/0.5. The honest statement is "3D hero objects on a code stage", not a clean percentage.
- "Real material: screen recording 32.8s" is the tool's count; by eye only the shot-12 Instagram screenshot is genuinely real material.
- The two "animated sticker/GIF" persistent layers (44.9–70.0s, 58.8–118.0s) were not identified by eye — flagged, not confirmed.
- Voice: TTS per forensics (no human-vs-TTS split given this time — treat as unconfirmed). No VLM; confidence 82% after 12/12 eye review (was 44% before review).

<!--mix-->

| Base picture | Duration | Share |
|---|---|---|
| code / template render | 86.43s | 58% |
| 3D render | 62.27s | 42% |

![storyboard](storyboard.jpg)

## Content and structure

- No whole-video summary (needs the VLM or an agent watching the full video); subtitle text is under “Packaging layer”

## Cast, scenes and props

For the remake, give every character one reference image (`@image`) used across all generation units and copy the look below into the first-frame prompts, so the character stays the same from shot to shot.

| Id | Name | Kind | Look | Role | Voice | Shots |
|---|---|---|---|---|---|---|
| A | Host | other | Young man, brown hair, green mirrored visor sunglasses, red t-shirt; ~14 poses: thumbs-up, pointing up, arms crossed, hand-up stop, waving, hand on chest, hand on chin (thinking), both thumbs up, scratching head, wiping sweat, typing hands, holding credit-card prop, holding gold balance-scale prop,  | Presenter/reactor — stands bottom-frame in nearly every shot, reacts to each num | Male voice-over, calm teacher pace (TTS per audio forensics) | — |

**Scenes**

| Scene | Where | When | Set / light | Shots |
|---|---|---|---|---|
| S1 | White solid stage | shots 2, 6, 8, 10, 12 | — | — |
| S2 | Black solid stage | shots 1, 3, 4, 5, 7, 9, 11 | — | — |

## Sound

![audio](audio.png)

- loudness -17.2 dBFS, peak -0.6 dBFS; sound runs across cuts, laid in post as one bed (background changes 14.1dB at cuts vs 11.4dB within shots)
- Sources: Video type: voice-over / talking head + music → voice: TTS voice-over; SFX: added in post from an SFX library / editor (leaning, to confirm)

**Voice**

- 72% of the duration; pitch about 95.9Hz (male-leaning); sung
- Source: TTS voice-over (tts 64%, human_recording 27%, ai_video_native 9%)
  - Voice and background sound run across cuts: the voice-over was laid on separately in post (TTS or a human voice-over)
- Remake: capsule-cinema DoubaoTTSTool / UniversalTTSTool (or a MiniMax cloned voice); use duration-controlled TTS when it must fit the original time window

**Music**

- No sustained music bed detected

**Sound effects** (86)

<details><summary>all 60 sound effects</summary>

| Time | Type | Description | On screen | Basis |
|---|---|---|---|---|
| 0.42s | whoosh | text label "stripe" appears | text label "stripe" appears | deterministic_anchored |
| 1.21s | pop | — | subtitle "-$20.00" appears | signal candidate (low confidence) |
| 5.04s | pop | text label "1.9" appears | text label "1.9" appears | deterministic_anchored |
| 6.85s | pop | text label "leak a card," appears | text label "leak a card," appears | deterministic_anchored |
| 8.36s | ding | text label "WXY" appears | subtitle "APPROVED" appears | deterministic_anchored |
| 9.38s | ding | text label "D" appears | subtitle "lose a" appears | deterministic_anchored |
| 10.49s | pop | — | text label "down." appears | signal candidate (low confidence) |
| 12.32s | ding | text label "O" appears | text label "O" appears | deterministic_anchored |
| 14.88s | pop | styled text "4242424242424242" appears | subtitle "card." appears | deterministic_anchored |
| 17.29s | whoosh | text label "0" appears | subtitle "is an servedk" appears | deterministic_anchored |
| 17.59s | pop | styled text "<iframe src="htt" appears | styled text "<iframe src="htt" appears | deterministic_anchored |
| 18.80s | ding | text label "never" appears | text label "never" appears | deterministic_anchored |
| 21.51s | click | animated sticker / GIF appears | subtitle "awsCard DataVaul" appears | deterministic_anchored |
| 24.03s | pop | — | subtitle "Everynumber" appears | signal candidate (low confidence) |
| 24.30s | ding | — | subtitle "Everynumber" appears | signal candidate (low confidence) |
| 24.72s | pop | text label "IS" appears | text label "IS" appears | deterministic_anchored |
| 25.46s | pop | text label "AES-256" appears | subtitle "with" appears | deterministic_anchored |
| 26.33s | whoosh | — | — | signal candidate (low confidence) |
| 26.67s | pop | — | subtitle "decryptionkey" appears | signal candidate (low confidence) |
| 27.09s | whoosh | — | subtitle "3b8e0f6a91c47d25" appears | signal candidate (low confidence) |
| 29.84s | whoosh | — | subtitle "FRIDAY" appears | signal candidate (low confidence) |
| 30.04s | pop | — | — | signal candidate (low confidence) |
| 31.28s | ding | animated sticker / GIF disappears | animated sticker / GIF disappears | deterministic_anchored |
| 32.22s | ding | text label "can" appears | subtitle "read card" appears | deterministic_anchored |
| 33.35s | pop | text label "HERNR" appears | text label "HERNR" appears | deterministic_anchored |
| 33.52s | click | text label "12   28" appears | text label "12   28" appears | deterministic_anchored |
| 34.83s | ding | text label "POST  v1 payment" appears | text label "POST  v1 payment" appears | deterministic_anchored |
| 35.26s | whoosh | — | subtitle " fernhollow.coff" appears | signal candidate (low confidence) |
| 35.75s | whoosh | — | subtitle "the payment twic" appears | signal candidate (low confidence) |
| 38.39s | pop | — | subtitle "O" appears | signal candidate (low confidence) |
| 38.81s | whoosh | — | — | signal candidate (low confidence) |
| 39.67s | pop | text label "KG5LxwFBepaKHyUD" appears | subtitle "ID." appears | deterministic_anchored |
| 44.91s | ding | animated sticker / GIF appears | animated sticker / GIF appears | deterministic_anchored |
| 47.75s | pop | text label "issuing bank" appears | subtitle "Radar," appears | deterministic_anchored |
| 48.46s | ding | — | text label "812" appears | signal candidate (low confidence) |
| 48.67s | ding | text label "812" appears | text label "812" appears | deterministic_anchored |
| 52.48s | pop | — | — | signal candidate (low confidence) |
| 53.85s | whoosh | text label "of" appears | text label "of" appears | deterministic_anchored |
| 56.46s | ding | text label "it knows how" appears | text label "it knows how" appears | deterministic_anchored |
| 57.64s | pop | text label "$8.40" appears | subtitle "O" appears | deterministic_anchored |
| 58.79s | ding | text label "$20.00" appears | animated sticker / GIF appears | deterministic_anchored |
| 60.74s | whoosh | text label "$20.00" appears | text label "$20.00" appears | deterministic_anchored |
| 63.03s | ding | — | subtitle "charge_undisburs" appears | signal candidate (low confidence) |
| 63.85s | pop | — | subtitle "20" appears | signal candidate (low confidence) |
| 65.10s | ding | text label "20" appears | text label "20" appears | deterministic_anchored |
| 65.47s | pop | text label "[20" appears | text label "dollars" appears | deterministic_anchored |
| 66.18s | ding | — | subtitle "+$20.00" appears | signal candidate (low confidence) |
| 71.18s | whoosh | text label "VISA" appears | subtitle "stripe" appears | deterministic_anchored |
| 71.87s | ding | animated sticker / GIF appears | subtitle "it got paid?" appears | deterministic_anchored |
| 77.02s | pop | text label "each message" appears | text label "each message" appears | deterministic_anchored |
| 88.99s | whoosh | text label "for up to three " appears | text label "for up to three " appears | deterministic_anchored |
| 91.03s | pop | — | text label "BlackFriday." appears | signal candidate (low confidence) |
| 91.51s | pop | counter "1358" appears | subtitle ".4540pi_3PAU7MEb" appears | deterministic_anchored |
| 92.42s | ding | text label "2,098" appears | text label "2,098" appears | deterministic_anchored |
| 93.00s | pop | text label "6,989" appears | text label "6,989" appears | deterministic_anchored |
| 95.48s | pop | text label "billion dollars," appears | text label "billion dollars," appears | deterministic_anchored |
| 96.19s | ding | — | subtitle "peaking at152,00" appears | signal candidate (low confidence) |
| 96.33s | ding | — | — | signal candidate (low confidence) |
| 97.89s | whoosh | text label "a minute." appears | subtitle "transactions" appears | deterministic_anchored |
| 99.74s | pop | text label "DocDB" appears | subtitle "shard_c" appears | deterministic_anchored |

</details>

- Source: added in post from an SFX library / editor (library_editor 57%, ai_native 29%, live_sync 14%)
  - Cartoon SFX in 3D / animated videos are also often procedurally synthesised or added from a library (e.g. the capsule-cinema plush recipe synthesises them)
- Remake: Place by timestamp: capsule-cinema SoundEffectsTool / an SFX library, or synthesise procedurally like the plush recipe (pitched to the music key)

- Separated stems: `stems/original.wav` (original), `stems/vocals.wav` (dry voice; transient sound effects land here too), `stems/music.wav` (music + ambience)
<!--stems-->

## Camera, lighting and editing

- Visual style: Code-rendered flat-vector explainer on clean solid stages (white/black flip per beat); one persistent 2D cartoon host bottom-frame; persistent 6-node pipeline nav (CARD → CLOCK → FRAUD → MONEY → WEBHO
- Framing: shot size medium shot 77%, medium close-up 23%; subject is the in-focus region (no face; shot size is an estimate)
- Camera: fixed camera (tripod / mount / on the desk) 77%, moving camera (gimbal / handheld pan) 23%
- Lighting: night / low-light ambient, no dedicated fill. Key light frontal (from the camera side; both sides of the subject about equally bright), from below (screen / desk bounce / low source); lighting ratio about 1.0:1 (0.0 stops); soft light (wide lit-to-shadow ramp); colour temperature cool (daylight / cool-white LED); lower half of the subject is brighter: likely light from below (screen, desk bounce); subject and background differ in colour temperature: mixed sources (e.g. warm lamp + cool window light / screen); background clearly blurred (shallow depth of field / portrait mode)
- (not live footage: the above describes the light in the picture, for generation prompts, not a shooting plan)
- Grade: natural (close to the original colours); normal saturation, normal contrast, normal blacks, overall cool
- Editing: 4.4 cuts per minute, 12.39s average shot; no live-action shots

<details><summary>Per-item measurements and image readings (9)</summary>

| Aspect | Item | Verdict | Sources |
|---|---|---|---|
| Framing | shot size | medium shot | measured |
| Camera | camera support | fixed camera (tripod / mount / on the desk) | measured |
| Camera | set-ups / locations | No camera — fully code-rendered stage with 3D-rendered hero objects composited in; fixed 9:16 composition with nav top, diagram middle, host bottom. | agent review |
| Camera | likely gear | None — built in code (getkeyframes.com per creator bio/captions). | agent review |
| Lighting | soft / hard | soft light (wide lit-to-shadow ramp) | measured |
| Lighting | colour temperature | cool (daylight / cool-white LED) | measured |
| Lighting | overall lighting | No lighting — flat vector; the 3D objects (layer stack, globe, card, server rooms) have baked-in studio lighting. | agent review |
| Grade | colour grade | natural (close to the original colours) | measured |
| Grade | overall grade | Natural/flat: white stage, black stage, purple Stripe accent #635BFF-ish, blue selection boxes, red host shirt; 3D hero objects carry their own soft studio shading; no film grade. | agent review |

</details>

- Note: lighting ratio, soft / hard, colour temperature and shot size are measured on the subject's pixels (the face when there is one, otherwise the in-focus region, which is an estimate); platform transcodes crush the shadows, so hardness and fill read conservative; camera angle, light source, catchlight and rim light follow the image readers. Where measurement and readers disagree, both are listed.

## Packaging layer (subtitles / styled text / stickers / sound-effect hits)

- 824 subtitle lines (bottom/middle/top, up to 4 rows): white text, line height 1.8%; entrance: hard in×466, scale pop×103, type-on×42, slide in×38, fade in×31; keywords change colour as they are spoken
- styled text ×3 (tilted, multi-colour / gradient, blue fill, thick outline, pop-in entrance): "42424242424242", "<iframe src="h", "VISA"
- title ×1: "CARD"
- text label ×116 (2 of them follow an object): "Stripe.", "stripe", "1.9", "leak a card,", "WXY", "D" …
- counter ×6: "1358", "6408", "807", "2,000+", "42", "43"
- Stickers / GIFs: animated sticker / GIF ×3
- SFX hits on: subtitle in ×40, text label in ×30, sticker in ×2, styled text in ×1, sticker out ×1, counter_in ×1
- Placed by spoken line ×8 (with new wording they follow the line, not the old second): text label "152,000" → 0.7s into "peaking at152,000", on "152000", text label "DocDB" → 0.6s into "All of it lives Do", on "docdb", text label "DocDB" → 0.7s into "All of it lives Do", on "docdb" …
- 2 persistent layers (unchanged across cuts: lay each on once for its span, not per shot): Animated sticker/GIF, pe 44.9–70.0s, animated sticker / GIF 58.8–118.0s
- Exports: `packaging/subtitles.srt`, `packaging/overlays.ass`, `packaging/timeline.json` (SRT is the subtitle timeline; ASS carries colour, outline, position and entrance animation, swap in the original font; timeline.json is the full timeline)

<details><summary>text timeline (120 rows)</summary>

| Time | Kind | Text | Style | In / out | SFX |
|---|---|---|---|---|---|
| 0.00–1.50s | subtitle | Let's design | white text, line height 3.9% (about 75px) | slide out | — |
| 0.40–2.80s | text label · follows an object | stripe | white text, black outline, keywords highlighted in white, line height 7.0% (about 134px) | hard in / fade out | whoosh |
| 0.60–0.70s | text label | Stripe. | white text, line height 4.8% (about 92px) | hard in | — |
| 0.60–2.10s | subtitle | aws | white text, line height 2.1% (about 41px) | pop / fade out (bounces / changes colour midway) | — |
| 0.60–2.30s | subtitle | Card vault | white text, line height 2.5% (about 48px) | pop / fade out (bounces / changes colour midway) | — |
| 0.60–2.00s | subtitle | AES-256 | white text, line height 1.9% (about 37px) | pop / fade out (bounces / changes colour midway) | — |
| 0.60–2.60s | subtitle | Idempotency ⏎ keys | white text, line height 2.8% (about 53px) | slide in / hard out | — |
| 0.60–1.30s | subtitle | KG5LX | blue text, keywords highlighted in white, line height 0.8% (about 15px) | hard in / hard out | — |
| 0.60–1.70s | subtitle | aKHyUD | blue text, keywords highlighted in white, line height 1.1% (about 20px) | slide in / fade out (bounces / changes colour midway) | — |
| 0.60–2.60s | subtitle | Radar | white text, line height 2.3% (about 45px) | pop / hard out | — |
| 0.60–2.00s | subtitle | Ledger | white text, line height 2.6% (about 50px) | pop (bounces / changes colour midway) | — |
| 0.60–2.60s | subtitle | Redis | white text, line height 2.7% (about 51px) | hard in / hard out | — |
| 0.60–2.60s | subtitle | DocDB ⏎ MongoDB | white text, line height 2.4% (about 46px) | hard in / hard out | — |
| 1.20–2.00s | subtitle | -$20.00 | black text, line height 1.1% (about 21px) | fade in / fade out | pop |
| 1.20–2.00s | subtitle | +$20.00 | black text, line height 1.2% (about 24px) | fade in | — |
| 1.90–2.20s | subtitle | Stripe moves money | grey text, line height 4.8% (about 92px) | hard in / hard out | — |
| 2.50–3.20s | subtitle | for millions ⏎ Of businesses, | black text, line height 4.1% (about 79px) | type-on | — |
| 3.00–3.50s | subtitle | stripe | blue text, line height 6.4% (about 123px) | hard in / slide out | — |
| 3.10–6.20s | subtitle | XIM | black text, line height 1.8% (about 35px) | pop / hard out | — |
| 3.50–4.00s | subtitle | 299kn | white text, black outline, line height 2.9% (about 55px) | fade in / fade out | — |
| 3.60–5.70s | subtitle | $1.9 trillion | black text, line height 4.7% (about 90px) | — | — |
| 3.70–4.40s | subtitle · follows an object | 1.9 | grey text, white outline, line height 4.1% (about 79px) | hard out | — |
| 4.30–6.00s | subtitle | trillion dollars | black text, line height 3.6% (about 69px) | hard out (bounces / changes colour midway) | — |
| 4.30–4.40s | subtitle | $48.00 | white text, keywords highlighted in black, line height 2.0% (about 39px) | hard in / hard out | — |
| 4.30–5.10s | subtitle | $79.00 | white text, line height 2.1% (about 40px) | fade in / hard out (bounces / changes colour midway) | — |
| 4.30–4.40s | subtitle | R249 | white text, line height 2.2% (about 42px) | hard in / hard out | — |
| 4.60–6.20s | subtitle | 会 | white text, line height 3.2% (about 61px) | hard out | — |
| 5.00–6.00s | text label | 1.9 | black text, white outline, line height 3.6% (about 68px) | hard in / hard out | pop |
| 5.00–5.10s | subtitle | N89 | white text, line height 1.9% (about 37px) | hard in / hard out | — |
| 5.00–5.70s | subtitle | $120.00 | white text, line height 2.1% (about 40px) | hard in / fade out | — |
| 5.00–5.10s | subtitle | GHC250 | grey text, line height 2.3% (about 45px) | hard in / hard out | — |
| 5.00–5.10s | subtitle | 00683 | black text, line height 2.2% (about 42px) | hard in / hard out | — |
| 5.00–6.00s | subtitle | last year, | black text, line height 4.5% (about 85px) | hard in / hard out | — |
| 5.40–6.20s | subtitle | total volume on Stripe in 2025 | white text, line height 1.9% (about 37px) | slide in / hard out | — |
| 5.60–5.70s | subtitle | E899 | white text, line height 2.3% (about 44px) | hard in / hard out | — |
| 6.20–7.40s | subtitle | so it can never | grey text, keywords highlighted in black, line height 3.6% (about 70px) | type-on / hard out | — |
| 6.20–7.30s | subtitle · follows an object | 4242424242424242 | grey text, grey outline, line height 5.0% (about 95px) | slide in / hard out (bounces / changes colour midway) | — |
| 6.20–7.00s | subtitle · follows an object | VISA | white text, grey outline, line height 4.8% (about 92px) | type-on / slide out (bounces / changes colour midway) | — |
| 6.20–6.30s | subtitle | card= | grey text, keywords highlighted in grey, line height 3.5% (about 68px) | hard in / hard out | — |
| 6.70–6.90s | subtitle | NORA | white text, line height 2.5% (about 48px) | slide in / hard out | — |
| 6.70–7.00s | subtitle | card=424242424242424 | red text, keywords highlighted in white, line height 3.2% (about 61px) | hard in / hard out | — |
| 6.80–6.90s | text label | leak a card, | black text, white outline, line height 4.3% (about 83px) | hard in / hard out | pop |
| 6.80–7.20s | subtitle | server.log | black text, keywords highlighted in grey, line height 2.0% (about 39px) | hard in / hard out | — |
| 7.40–7.50s | subtitle | charge | black text, white outline, line height 4.2% (about 81px) | hard in / hard out | — |
| 7.40–148.20s | title | CARD | blue text, keywords highlighted in blue, line height 1.3% (about 26px) | pop / shrink out | — |
| 7.40–7.50s | subtitle | Fernhollow Coffee ⏎ Visa4242 | black text, keywords highlighted in grey, line height 1.9% (about 37px) | hard in / hard out | — |
| 7.40–7.50s | subtitle | -$20.00 | red text, line height 2.1% (about 41px) | hard in / hard out | — |
| 7.40–7.50s | subtitle | Fernhollow Coffee | white text, line height 2.8% (about 54px) | hard in / hard out | — |
| 7.40–7.50s | subtitle | -$20.00 | white text, line height 3.5% (about 68px) | hard in / hard out | — |
| 7.40–7.50s | subtitle | Visa·...4242 | grey text, line height 1.9% (about 37px) | hard in / hard out | — |
| 7.80–8.20s | subtitle | Fernhellow Coffee | white text, line height 2.7% (about 52px) | hard in / hard out | — |
| 7.90–8.20s | subtitle | 9:41 | white text, line height 3.8% (about 74px) | hard in / hard out | — |
| 8.00–8.20s | subtitle | $20.00 | black text, line height 3.4% (about 65px) | hard in / hard out | — |
| 8.10–8.20s | subtitle | Vina..42 | grey text, line height 1.9% (about 37px) | hard in / hard out | — |
| 8.10–8.30s | subtitle | Fernhollov | grey text, line height 2.6% (about 50px) | hard in / hard out | — |
| 8.10–8.20s | subtitle | ·.··8341 | green text, green box, line height 2.1% (about 41px) | hard in / hard out | — |
| 8.10–8.20s | subtitle | VISA | green text, line height 1.7% (about 33px) | hard in / hard out | — |
| 8.40–9.00s | subtitle | APPROVED | black text, green box, line height 2.8% (about 54px) | hard in / hard out | ding |
| 8.40–9.10s | subtitle | 3 | white text, line height 1.3% (about 26px) | hard in / hard out | — |
| 8.40–8.90s | subtitle | 2 | white text, line height 1.3% (about 26px) | hard in / hard out | — |
| 8.40–8.90s | subtitle | ABC | black text, keywords highlighted in grey, line height 1.3% (about 26px) | hard in / hard out | — |
| 8.40–9.10s | subtitle | DEF | grey text, line height 1.2% (about 22px) | hard in / hard out | — |
| 8.40–8.90s | subtitle | 5 | white text, line height 1.6% (about 30px) | hard in / hard out | — |
| 8.40–8.90s | subtitle | 6 | white text, line height 1.4% (about 27px) | hard in / hard out | — |
| 8.40–9.10s | subtitle | MNO | grey text, line height 1.1% (about 21px) | hard in / hard out | — |
| 8.40–9.10s | subtitle | 4 | grey text, line height 0.9% (about 18px) | hard in / hard out | — |
| 8.40–9.10s | subtitle | JKL | grey text, keywords highlighted in grey, line height 1.2% (about 22px) | hard in / hard out | — |
| 8.40–9.10s | subtitle | GHI | grey text, keywords highlighted in grey, line height 1.1% (about 21px) | hard in / hard out | — |
| 8.40–8.90s | subtitle | 9 | grey text, line height 1.4% (about 27px) | hard in / hard out | — |
| 8.40–8.90s | text label | WXY | grey text, grey outline, line height 0.8% (about 15px) | hard in / hard out | — |
| 8.50–8.90s | subtitle | 0341 | blue text, white outline, keywords highlighted in blue, line height 4.6% (about 89px) | hard in / hard out | — |
| 8.60–8.90s | subtitle | let a | grey text, line height 3.8% (about 74px) | hard in / hard out | — |
| 8.60–8.90s | subtitle | through, | black text, line height 4.4% (about 84px) | hard out | — |
| 8.60–8.90s | subtitle | thief | black text, white outline, line height 3.7% (about 70px) | hard out | — |
| 8.60–9.10s | subtitle | CAM04 | white text, line height 1.8% (about 35px) | hard in / hard out | — |
| 8.60–9.10s | subtitle | 09:41:07 | white text, line height 2.1% (about 41px) | hard in / hard out | — |
| 8.70–9.40s | subtitle · follows an object | O ⏎ CLICK | white text, bold, line height 1.1% (about 22px) | hard in / hard out | — |
| 8.70–11.30s | subtitle · follows an object | O ⏎ CLICK | white text, bold, line height 1.1% (about 21px) | hard in | — |
| 8.70–8.80s | subtitle | VISA | white text, line height 5.2% (about 100px) | hard in / hard out | — |
| 9.30–9.40s | subtitle | lose a | grey text, keywords highlighted in black, line height 4.1% (about 78px) | hard in / hard out | ding |
| 9.30–10.60s | subtitle | O | white text, bold, line height 0.9% (about 18px) | pop / hard out (bounces / changes colour midway) | — |
| 9.30–9.40s | subtitle | GOD | orange text, keywords highlighted in brown, line height 2.7% (about 51px) | hard in / hard out | — |
| 9.30–9.40s | subtitle | WE | brown text, keywords highlighted in orange, line height 1.1% (about 21px) | hard in / hard out | — |
| 9.30–9.40s | subtitle | N | orange text, keywords highlighted in white, line height 1.5% (about 28px) | hard in / hard out | — |
| 9.30–9.40s | subtitle | LIBERTY | orange text, line height 1.9% (about 37px) | hard in / hard out | — |
| 9.30–9.40s | subtitle | 2025 | orange text, keywords highlighted in brown, line height 1.6% (about 31px) | hard in / hard out | — |
| 9.30–9.40s | text label | D | orange text, keywords highlighted in brown, line height 1.0% (about 20px) | hard in / hard out | — |
| 9.30–9.40s | subtitle | $20.00 | black text, line height 3.2% (about 61px) | hard in / hard out | — |
| 9.30–9.40s | subtitle | charged | white text, grey outline, line height 2.7% (about 51px) | hard in / hard out | — |
| 9.30–9.40s | subtitle | $20.00 | white text, line height 3.1% (about 60px) | hard in / hard out | — |
| 9.30–9.40s | subtitle | recorded | white text, grey outline, line height 2.5% (about 48px) | hard in / hard out | — |
| 9.70–10.10s | subtitle | or | black text, line height 3.0% (about 57px) | hard in / hard out | — |
| 9.80–10.00s | subtitle | GET  ⏎ v1 ⏎ charges 200 | grey text, line height 2.7% (about 51px) | hard in / hard out | — |
| 9.80–10.00s | subtitle | RUS | orange text, bold, line height 1.0% (about 20px) | hard in / hard out | — |
| 9.90–10.60s | subtitle | CLICK | white text, bold, line height 1.2% (about 22px) | pop / shrink out | — |
| 10.50–10.90s | text label | down. | black text, white outline, line height 3.8% (about 72px) | hard in / hard out | pop |
| 10.50–10.60s | subtitle | 503 Service Unavailable | red text, brown outline, line height 3.4% (about 66px) | hard in / hard out | — |
| 11.20–11.30s | subtitle | O ⏎ FRAUD | white text, bold, line height 1.2% (about 22px) | hard in / hard out | — |
| 11.20–11.30s | subtitle | BLACK | grey text, line height 1.3% (about 26px) | hard out | — |
| 11.20–67.60s | subtitle | charges | black text, line height 1.2% (about 24px) | hard in / shrink out | — |
| 11.60–12.00s | text label | 20dollar | black text, line height 4.1% (about 79px) | hard in / hard out | — |
| 11.80–14.20s | subtitle | 0 | white text, black outline, line height 1.3% (about 26px) | hard out | — |
| 11.80–21.80s | subtitle | CLICK | grey text, black outline, line height 1.2% (about 24px) | hard in | — |
| 11.80–15.00s | subtitle | 9:41 | grey text, keywords highlighted in black, line height 1.3% (about 26px) | hard in / hard out | — |
| 11.80–15.00s | subtitle | FERNHOLLOW | white text, line height 1.7% (about 33px) | hard in / hard out | — |
| 11.80–14.90s | subtitle | FERNHOLLOW | grey text, line height 1.0% (about 20px) | hard in | — |
| 11.80–14.90s | subtitle | Guji Natural | white text, keywords highlighted in black, line height 1.6% (about 31px) | hard in / shrink out | — |
| 11.80–14.90s | subtitle | $20.00 | black text, line height 1.4% (about 27px) | hard in / shrink out | — |
| 11.80–14.40s | subtitle | Ethlopla 340 g · whole bean ⏎ Card numbe | grey text, line height 1.2% (about 24px) | hard in / shrink out | — |
| 11.80–12.50s | subtitle | Card number ⏎ 1234 1234 1234 1234 | white text, keywords highlighted in grey, line height 1.2% (about 23px) | hard in / hard out | — |
| 11.80–14.40s | subtitle | Expiration date ⏎ MM ⏎  YY | grey text, line height 1.0% (about 20px) | hard in / shrink out | — |
| 11.80–14.40s | subtitle | CVC | white text, keywords highlighted in grey, line height 1.0% (about 20px) | hard in / hard out | — |
| 11.80–15.00s | subtitle | Pay$20.00 | blue text, keywords highlighted in white, line height 1.5% (about 28px) | hard in / hard out | — |
| 11.80–14.90s | subtitle | fernhollow.coffee | grey text, line height 1.2% (about 24px) | hard in | — |
| 12.40–14.20s | text label | O | white text, grey outline, bold, line height 1.1% (about 21px) | hard out | ding |
| 12.40–14.10s | text label | O | white text, grey outline, bold, line height 1.1% (about 21px) | — | — |
| 12.90–14.20s | text label | it built for each. | grey text, grey outline, keywords highlighted in black, line height 3.6% (about 69px) | type-on / hard out | — |
| 13.00–13.10s | subtitle | systems | black text, white outline, line height 3.4% (about 65px) | hard in / hard out | — |
| 13.00–13.70s | subtitle | O | white text, bold, line height 1.1% (about 21px) | hard out | — |
| 13.00–14.20s | subtitle | Card number | grey text, line height 1.0% (about 20px) | hard out | — |

</details>

**Stickers / GIFs / picture-in-picture**

| Time | Kind | Position | Motion | Confidence | Crop |
|---|---|---|---|---|---|
| 21.40–31.30s | animated sticker / GIF | x40% y74% w45% h26% | animated | confirmed（appears and disappears mid-shot） | ![sticker_01](packaging/sticker_01.jpg) |
| 44.90–70.00s | animated sticker / GIF | x55% y77% w10% h9% | animated | confirmed（unchanged across a cut） | ![sticker_02](packaging/sticker_02.jpg) |
| 58.80–118.00s | animated sticker / GIF | x45% y77% w10% h14% | animated | medium（unchanged across a cut） | ![sticker_03](packaging/sticker_03.jpg) |
- 1 more things that pop up in the picture were not counted as stickers (elements appear on their own in 3D / animation / layout shots)

| Time | Layer | Spoken line |
|---|---|---|
| 91.10s | styled text "VISA" | 0.6s into "Now imagine" |
| 91.60s | counter "1358" | 0.0s into "Over four days" |
| 92.30s | counter "6408" | 0.6s into "Over four days" |
| 96.70s | text label "152,000" | 0.7s into "peaking at152,000", on "152000" |
| 99.70s | text label "DocDB" | 0.6s into "All of it lives Do", on "docdb" |
| 99.80s | text label "DocDB" | 0.7s into "All of it lives Do", on "docdb" |
| 103.40s | counter "807" | 0.0s into "split into more th" |
| 104.10s | counter "2,000+" | 0.6s into "split into more th" |

Remake: burn subtitles and styled text in with `packaging/overlays.ass` (ffmpeg -vf ass=overlays.ass), or rebuild them from timeline.json in CapCut / Remotion; stickers and GIFs need matching assets (meme / GIF libraries), crops are under packaging/.

## Remake plan

**3 3D render shots → 3 generation units, 4 Seedance 2.5 calls; code render / screen capture 9 shots → 1 code project (2 parts)**

- The default engine Seedance 2.0（含 Mini / Fast） cannot generate several shots in one call; with it you would generate shot by shot, 3 times. This plan is for Seedance 2.5 (≤30s per call, multi-shot in one call), 4 calls in total
- Grouping: AI shots in the same scene joined by hard cuts are generated in one call; ≤30s per call; consecutive hard cuts inside a unit preferably ≤8s, at most 10s; split at dissolves / fades and scene changes
- Audio: the model can generate action sound effects and ambience along with the picture; voice-over is better done as separate TTS and mixed in, so copy and timing stay editable
- Packaging: the subtitle, text label, title, styled text, counter, sticker on the generated shots is post-production packaging: keep it out of the prompts, erase it from reference frames, and lay it back on from the packaging timeline after generation (assemble --overlays)

### Generation units

| Unit | Shots | Time | Duration | Mode | Continuity |
|---|---|---|---|---|---|
| G1 | #1 | 0.0–2.6s | 2.6s | single shot | first frame: generate an image matching the composition of source shot 1's first frame (shots/shot_001_first.jpg) |
| G2 | #2 | 2.6–14.3s | 11.7s | single shot | first frame: generate an image matching the composition of source shot 2's first frame (shots/shot_002_first.jpg) |
| G3 | #9 | 70.1–118.1s | 48.0s | long shot, split (2 calls) | first frame: generate an image matching the composition of source shot 9's first frame (shots/shot_009_first.jpg) |

**G1 · 3D render · shots #1 · 2.6s**

- References: `@视频1` source clip 0.0–2.6s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- Generate 4s and trim to 2.6s (very short shots are unstable when generated on their own)
- Alternative: a 3D project. Have an LLM write a Blender script or a Three.js scene; model the characters / props once and render each shot from its own camera. Best for multiple angles and character consistency, and changing copy or shots is just a code change

```text
Vertical 9:16; night / low-light ambient, no dedicated fill, soft light (wide lit-to-shadow ramp), cool (daylight / cool-white LED), background clearly blurred (shallow depth of field / portrait mode). Follow the action, camera movement and cutting rhythm of @视频1.
Hook: 'Let's design Stripe.' over a 3D glass-layer stack of Stripe's internals, then 'Stripe moves money'. The stack is the video's thesis object.
```

**G2 · 3D render · shots #2 · 11.7s**

- References: `@视频1` source clip 2.6–14.3s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- Alternative: a 3D project. Have an LLM write a Blender script or a Three.js scene; model the characters / props once and render each shot from its own camera. Best for multiple angles and character consistency, and changing copy or shots is just a code change

```text
Vertical 9:16; night / low-light ambient, no dedicated fill, soft light (wide lit-to-shadow ramp), cool (daylight / cool-white LED), background clearly blurred (shallow depth of field / portrait mode). Follow the action, camera movement and cutting rhythm of @视频1.
Scale beat: the globe, a Visa card, a server rack and a phone — 'so it can never ... or go ... through the systems it built for each.' Host: hand-up stop, hand on chin, open palm.
```

**G3 · 3D render · shots #9 · 48.0s**

- References: `@视频1` source clip 70.1–118.1s: reference for action, camera movement and cutting rhythm (reference only, do not copy the picture)
- Single shot of 48.0s exceeds the Seedance 2.5 per-call limit of 30s: split into 2 parts at pauses in the action, each part starting from the previous part's last frame (S02)
- Alternative: a 3D project. Have an LLM write a Blender script or a Three.js scene; model the characters / props once and render each shot from its own camera. Best for multiple angles and character consistency, and changing copy or shots is just a code change

```text
Vertical 9:16; night / low-light ambient, no dedicated fill, soft light (wide lit-to-shadow ramp), cool (daylight / cool-white LED), background clearly blurred (shallow depth of field / portrait mode). Follow the action, camera movement and cutting rhythm of @视频1.
Node 6 (WEBHOOKS/DocDB): 'Then, ... with your secret, ... built on ... before anyone's checkout does.' A signed webhook event, DocDB sharded storage, Redis counters. The video's longest hold — 48s in one shot.
```

### Code composition

One Remotion / HTML project rebuilt from the text tracks and layout (text and UI are 100% controllable; changing copy is a data change). An LLM can write this project directly.

- Part 1: shots #3, #4, #5, #6, #7, #8 (14.3–70.1s)
- Part 2: shots #10, #11, #12 (118.1–148.7s)

Remake assets (all in the report folder; hand them over together with the data below to whoever writes the code, or to an LLM):
- `shots/shot_XXX_first.jpg` / `_last.jpg`: first / last frame of each shot at full size, for layout, type size and margins
- `shots/shot_XXX_strip.jpg`: key frames about every 0.5 s, to follow the animation
- `shots/shot_XXX_elements.jpg` and `_el_NN.jpg` / `_st_NN.jpg` / `_ly_NN.jpg`: full-size crop of every element once settled, numbered as in the motion timeline; redraw shapes from them, cut out icons, logos and illustrations that cannot be redrawn
- `packaging/overlays.ass`, `packaging/timeline.json`: timing, position and colour of the text

How to build the pictures (by the measured picture type):
- data chart: SVG / D3 scales for axes and marks, numbers counted up with interpolate(), bars / lines grown with spring()

| Shot | Time | Build | Picture | Camera | Colours | On-screen text |
|---|---|---|---|---|---|---|
| #3 | 14.3–16.3s | data chart | Node 1 (CARD): 'First, the card.' — the $20 Fernhollow Coffee checkout and the card form (1234 1234 1234 1234, then the real-looking 4242 4242 4242 4242). Host holds a credit-card prop. | static | ground #0c0e12 · #f7f9fd #d8172c #393339 #efc4ae | First, / First, the card. / The card box |
| #4 | 16.3–20.3s | data chart | Node 1 continued: the card box 'is an iframe served by Stripe, so the number never' leaves — then 'It goes' POST /orders. Host holds the card prop. | static | ground #0c0e12 · #312f32 #f5f4f9 #d81e2c #655b5a | The card box / is ani / iframe / so the number never |
| #5 | 20.3–33.1s | data chart | Node 2 (CLOCK/vault): 'It goes straight ... Every number ... and everything ... can read your card number.' — the card number flows into the Card Data Vault (PCI), shown as a 3D server room. The security beat of the video. | static | ground #0c0e12 · #222226 #38363c #5c5353 #7a756f | Pay $20.00 / It goes straight / Every number / and everything / can read / Lyour |
| #6 | 33.1–44.8s | data chart | Node 3: 'Next, both ... Stripe saves the [idempotency key] ... instead of a second charge.' The giant key KG5LxwFBepaKHyUD is the whole scene. Host wipes sweat at the flip to black. | static | ground #f7f7fb · #0c0c12 #635bf0 #d7c8d2 #36293e | Next, / both / Stripe / saves / instead of a |
| #7 | 44.8–58.7s | data chart | Node 4 (FRAUD): 'Radar, a deep neural network, ... And since 92% ... at other stores.' Fraud detection as a dot-pyramid diagram + a 92% score + three example stores. | static | ground #0c0e12 · #242131 #3e3c3f #de1634 #68655e | Radar, / a deep / And since / 92% / at other / stores. |
| #8 | 58.7–70.1s | data chart | Node 5 (MONEY/Ledger): 'Then, the money itself. Every ...' — the $20 splits into two Ledger entries that cancel to $0.00; five billion events a day. Host holds a gold balance-scale prop. | static | ground #f7f7fb · #101016 #d0cdd2 #adaabf #db1c2d | $34.99 / Stripe's / Sown / and / 20 / dollars |
| #10 | 118.1–127.9s | data chart | Recap beat: 'So ... a signed event that splits itself under load.' The whole system reassembles as one panel. Host: hand on chin, peace sign, waving, arms crossed. | static | ground #f8f8fc · #e7e7ed #d0c3ca #db1c2d #696463 | signed event / that splits / itself |
| #11 | 127.9–144.5s | data chart | The agent beat: 'And ... one command in the terminal ... once you say yes. ... and Stripe is building the rails.' A CLI 'stripe pay' flow — the video's forward-looking close before the CTA. | static | ground #0b0e13 · #1f1b39 #424148 #f5f5f5 #dcbdab | Transaction ID:obp_61QnC1hZp6Kjw4uGs8 / And / one / command / once you sayyes / and Stripe is |
| #12 | 144.5–148.7s | data chart | CTA: 'Follow and share — building their own checkout.' Real Instagram profile screenshot in a phone frame, share sheet, then a DM where someone sends a card form ('Amara', 'Pay now', 'Sent'). Host pointing, waving. | static frame, elements move inside it | ground #f8f8fc · #ebeaef #d3ccd0 #db1c2d #aaa2a4 | Follow / and s /  share / building their |

Per-shot motion timeline (measured: positions in % of frame width / height, colours sampled once the element settles; read together with the key-frame strip)

<details><summary>Motion #3 14.3–16.3s · 5 events</summary>

![#3 14.3–16.3s](shots/shot_003_strip.jpg)

- Ground #0c0e12; other main colours #f7f9fd #d8172c #393339 #efc4ae
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#3 14.3–16.3s](shots/shot_003_elements.jpg)

- S1. never moves: shape / text block · x 4%–7%, y 28%–30% · #533bec · [crop](shots/shot_003_st_01.jpg)
- S2. never moves: shape / text block · x 86%–93%, y 29%–31% · #444244 · text “charges” · [crop](shots/shot_003_st_02.jpg)
- S3. never moves: shape / text block · x 26%–32%, y 30%–31% · #363438 · text “CLICK” · [crop](shots/shot_003_st_03.jpg)
- S4. never moves: shape / text block · x 53%–58%, y 90%–100% · #e11328 · [crop](shots/shot_003_st_04.jpg)
- [crop L1](shots/shot_003_ly_01.jpg) [crop L2](shots/shot_003_ly_02.jpg) · Continuous layer: 26% of the frame moves through the whole shot (x 9%–91%, y 18%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 14.33–15.27s · bottom (x 31%–80%, y 74%–100%) · changes, moves rightward, ease-out · #86242d · text “424242424242 4242 / NORA / VISA” · [crop](shots/shot_003_el_01.jpg)
2. 14.73–16.07s · top (x 27%–76%, y 15%–22%) · disappears, moves rightward, ease-out · #100e10 · text “First, / First, the card. / The card box” · [crop](shots/shot_003_el_02.jpg)
3. 14.93–15.20s · middle (x 38%–64%, y 38%–40%) · disappears, linear · #e0d7d7 · text “9:41 / FERNHOLLOW” · [crop](shots/shot_003_el_03.jpg)
4. 16.07–16.20s · top (x 38%–62%, y 21%–25%) · appears, slides rightward, instant · #8e8c8e · text “on your” · [crop](shots/shot_003_el_04.jpg)
5. 16.20–16.27s · middle (x 7%–93%, y 32%–69%) · changes, instant · #262428 · text “FRIDAY / 9:41 / FERNHOLLOW” · [crop](shots/shot_003_el_05.jpg)

</details>

<details><summary>Motion #4 16.3–20.3s (dissolve in) · 10 events</summary>

![#4 16.3–20.3s (dissolve in)](shots/shot_004_strip.jpg)

- Ground #0c0e12; other main colours #312f32 #f5f4f9 #d81e2c #655b5a
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#4 16.3–20.3s (dissolve in)](shots/shot_004_elements.jpg)

- S1. never moves: shape / text block · x 4%–10%, y 28%–30% · #533cf8 · [crop](shots/shot_004_st_01.jpg)
- S2. never moves: shape / text block · x 16%–21%, y 28%–31% · #4f47a2 · text “CARO” · [crop](shots/shot_004_st_02.jpg)
- S3. never moves: shape / text block · x 26%–32%, y 28%–31% · #353336 · text “CLICK” · [crop](shots/shot_004_st_03.jpg)
- S4. never moves: shape / text block · x 37%–42%, y 28%–31% · #39373a · text “FRAUD” · [crop](shots/shot_004_st_04.jpg)
- S5. never moves: shape / text block · x 56%–64%, y 28%–31% · #403e41 · text “MEBHOOKS” · [crop](shots/shot_004_st_05.jpg)
- S6. never moves: shape / text block · x 67%–73%, y 28%–32% · #403e42 · text “BLACK / FRIDAY” · [crop](shots/shot_004_st_06.jpg)
- S7. never moves: shape / text block · x 64%–71%, y 89%–94% · #e50f2e · [crop](shots/shot_004_st_07.jpg)
- S8. never moves: shape / text block · x 56%–67%, y 95%–100% · #e00f30 · [crop](shots/shot_004_st_08.jpg)
- [crop L1](shots/shot_004_ly_01.jpg) [crop L2](shots/shot_004_ly_02.jpg) · Continuous layer: 31% of the frame moves through the whole shot (x 7%–93%, y 16%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 16.33–19.07s · middle right (x 78%–96%, y 51%–67%) · disappears, ease-out · #6f6e70 · [crop](shots/shot_004_el_01.jpg)
2. 17.00–17.53s · middle right (x 78%–93%, y 32%–49%) · disappears, moves leftward, ease-in-out · #939193 · text “VISA” · [crop](shots/shot_004_el_02.jpg)
3. 17.00–18.93s · bottom (x 7%–93%, y 69%–88%) · changes, unfolds upward (draw-on / grow / wipe), ease-in-out · #4c4b3e · text “4242424242424242 / NORA / <iframe src="https://js.stripe.com/v3/.">” · [crop](shots/shot_004_el_03.jpg)
4. 17.33–17.47s · middle left (x 7%–18%, y 32%–56%) · disappears, moves rightward, instant · #939193 · [crop](shots/shot_004_el_04.jpg)
5. 18.73–20.00s · top right (x 60%–82%, y 15%–19%) · disappears, moves leftward, ease-in-out · #8d8c8f · [crop](shots/shot_004_el_05.jpg)
6. 18.73–19.07s · middle (x 27%–76%, y 32%–49%) · changes, moves leftward, ease-in-out · #100e10 · text “FRIDAY / fernhollow.coffee/checkout / 4242424242424242” · [crop](shots/shot_004_el_06.jpg)
7. 18.73–18.93s · bottom (x 7%–93%, y 76%–86%) · changes, moves leftward, ease-in · #474e3f · text “4242424242424242 / NORA / VISA” · [crop](shots/shot_004_el_07.jpg)
8. 18.80–19.07s · middle left (x 4%–22%, y 32%–60%) · appears, slides leftward, linear · #919093 · text “Cardnumber / Expirationdate / Elements” · [crop](shots/shot_004_el_08.jpg)
9. 19.93–20.00s · top (x 22%–78%, y 21%–25%) · disappears, instant · #555355 · text “on your checkout / servedk / by” · [crop](shots/shot_004_el_09.jpg)
10. 20.07–20.20s · bottom (x 33%–62%, y 79%–98%) · changes, moves upward, instant · #1d0e10 · text “4242424242424242 / NORA / VISA” · [crop](shots/shot_004_el_10.jpg)

</details>

<details><summary>Motion #5 20.3–33.1s · 1 events</summary>

![#5 20.3–33.1s](shots/shot_005_strip.jpg)

- Ground #0c0e12; other main colours #222226 #38363c #5c5353 #7a756f
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#5 20.3–33.1s](shots/shot_005_elements.jpg)

- [crop L1](shots/shot_005_ly_01.jpg) [crop L2](shots/shot_005_ly_02.jpg) · Continuous layer: 7% of the frame moves through the whole shot (x 11%–87%, y 18%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 28.57–28.77s · middle (x 44%–60%, y 48%–66%) · changes, moves upward, ease-in · #736e68 · text “4242 4242 4242 4242 / server” · [crop](shots/shot_005_el_01.jpg)

</details>

<details><summary>Motion #6 33.1–44.8s · 1 events</summary>

![#6 33.1–44.8s](shots/shot_006_strip.jpg)

- Ground #f7f7fb; other main colours #0c0c12 #635bf0 #d7c8d2 #36293e
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#6 33.1–44.8s](shots/shot_006_elements.jpg)

- [crop L1](shots/shot_006_ly_01.jpg) [crop L2](shots/shot_006_ly_02.jpg) · Continuous layer: 12% of the frame moves through the whole shot (x 7%–93%, y 18%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 33.20–34.33s · bottom (x 31%–42%, y 92%–100%) · appears, unfolds leftward (draw-on / grow / wipe), ease-out · #e3152b · [crop](shots/shot_006_el_01.jpg)

</details>

<details><summary>Motion #7 44.8–58.7s · 0 events</summary>

![#7 44.8–58.7s](shots/shot_007_strip.jpg)

- Ground #0c0e12; other main colours #242131 #3e3c3f #de1634 #68655e
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#7 44.8–58.7s](shots/shot_007_elements.jpg)

- [crop L1](shots/shot_007_ly_01.jpg) [crop L2](shots/shot_007_ly_02.jpg) · Continuous layer: 7% of the frame moves through the whole shot (x 16%–82%, y 18%–100%), e.g. drifting gradients, particle flow, breathing glow

</details>

<details><summary>Motion #8 58.7–70.1s · 7 events</summary>

![#8 58.7–70.1s](shots/shot_008_strip.jpg)

- Ground #f7f7fb; other main colours #101016 #d0cdd2 #adaabf #db1c2d
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#8 58.7–70.1s](shots/shot_008_elements.jpg)

- [crop L1](shots/shot_008_ly_01.jpg) [crop L2](shots/shot_008_ly_02.jpg) · Continuous layer: 7% of the frame moves through the whole shot (x 29%–87%, y 18%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 58.77–70.03s · bottom right (x 73%–100%, y 68%–100%) · disappears, ease-out · #dda9a6 · [crop](shots/shot_008_el_01.jpg)
2. 62.10–62.90s · middle (x 9%–91%, y 51%–62%) · changes, unfolds leftward (draw-on / grow / wipe), ease-in · #babcc1 · text “Fernhollow Coffee / charge.creation / Ledger” · [crop](shots/shot_008_el_02.jpg)
3. 65.77–66.03s · middle right (x 53%–91%, y 44%–58%) · changes, moves leftward, ease-out · #5e56e4 · text “$20.00 / charge.creation / charge_undisbursed” · [crop](shots/shot_008_el_03.jpg)
4. 68.50–70.03s · middle (x 4%–96%, y 34%–70%) · changes, moves rightward, ease-in-out · #9f9fa9 · text “$20.00 / Fernhollow Coffee / charge.creation” · [crop](shots/shot_008_el_04.jpg)
5. 69.97–70.03s · top (x 2%–93%, y 28%–31%) · changes, instant · #aca9ad · text “CARD / BLACK / CLICK” · [crop](shots/shot_008_el_05.jpg)
6. 70.03–70.10s · top (x 29%–78%, y 15%–26%) · disappears, instant · #f8f6f8 · text “Stripe's / Sown / and” · [crop](shots/shot_008_el_06.jpg)
7. 70.03–70.10s · bottom (x 31%–82%, y 81%–100%) · changes, instant · #aba9ab · [crop](shots/shot_008_el_07.jpg)

</details>

<details><summary>Motion #10 118.1–127.9s · 3 events</summary>

![#10 118.1–127.9s](shots/shot_010_strip.jpg)

- Ground #f8f8fc; other main colours #e7e7ed #d0c3ca #db1c2d #696463
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#10 118.1–127.9s](shots/shot_010_elements.jpg)

- S1. never moves: shape / text block · x 49%–58%, y 89%–96% · #e01227 · [crop](shots/shot_010_st_01.jpg)
- [crop L1](shots/shot_010_ly_01.jpg) [crop L2](shots/shot_010_ly_02.jpg) · Continuous layer: 7% of the frame moves through the whole shot (x 13%–84%, y 16%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 119.70–119.90s · middle (x 11%–89%, y 34%–44%) · changes, moves rightward, ease-in-out · #fefcfe · text “CARD / aws / Cardvault” · [crop](shots/shot_010_el_01.jpg)
2. 122.57–122.70s · middle (x 11%–89%, y 42%–45%) · appears, slides rightward, instant · #373b62 · text “ FRAUD / PRadar / FRAUD” · [crop](shots/shot_010_el_02.jpg)
3. 126.43–127.30s · bottom (x 16%–80%, y 62%–99%) · changes, unfolds upward (draw-on / grow / wipe), ease-out · #de927d · text “WEBHOOKS / BLACK FRIDAY / payment_intent.succeeded” · [crop](shots/shot_010_el_03.jpg)

</details>

<details><summary>Motion #11 127.9–144.5s · 2 events</summary>

![#11 127.9–144.5s](shots/shot_011_strip.jpg)

- Ground #0b0e13; other main colours #1f1b39 #424148 #f5f5f5 #dcbdab
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#11 127.9–144.5s](shots/shot_011_elements.jpg)

- [crop L1](shots/shot_011_ly_01.jpg) [crop L2](shots/shot_011_ly_02.jpg) · Continuous layer: 6% of the frame moves through the whole shot (x 29%–82%, y 18%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 139.80–140.20s · middle (x 11%–91%, y 38%–60%) · appears, slides upward, ease-in-out · #121020 · text “Customer / Nora / > stripe pay” · [crop](shots/shot_011_el_01.jpg)
2. 142.13–142.53s · middle (x 42%–91%, y 34%–100%) · changes, moves downward, linear · #1e1325 · text “fernhollow—zsh / fernhollow-zsh /  > stripe pay @papercrane 20.00 usd” · [crop](shots/shot_011_el_02.jpg)

</details>

<details><summary>Motion #12 144.5–148.7s · 4 events</summary>

![#12 144.5–148.7s](shots/shot_012_strip.jpg)

- Ground #f8f8fc; other main colours #ebeaef #d3ccd0 #db1c2d #aaa2a4
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#12 144.5–148.7s](shots/shot_012_elements.jpg)

- S1. never moves: shape / text block · x 4%–7%, y 28%–30% · #503ced · [crop](shots/shot_012_st_01.jpg)
- S2. never moves: vertical line · x 12%–13%, y 42%–52% · #dddee2 · [crop](shots/shot_012_st_02.jpg)
- S3. never moves: shape / text block · x 56%–58%, y 91%–99% · #e01227 · [crop](shots/shot_012_st_03.jpg)
- [crop L1](shots/shot_012_ly_01.jpg) [crop L2](shots/shot_012_ly_02.jpg) · Continuous layer: 20% of the frame moves through the whole shot (x 16%–84%, y 16%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 144.53–147.20s · top (x 22%–62%, y 15%–19%) · appears, unfolds leftward (draw-on / grow / wipe), ease-in-out · #bebcbe · text “Follow / and s /  share” · [crop](shots/shot_012_el_01.jpg)
2. 144.53–144.60s · bottom right (x 69%–89%, y 79%–100%) · changes, instant · #f9f7f9 · [crop](shots/shot_012_el_02.jpg)
3. 144.60–145.80s · bottom (x 24%–44%, y 75%–94%) · appears, slides leftward, ease-in-out · #ea1132 · [crop](shots/shot_012_el_03.jpg)
4. 147.27–147.60s · top (x 27%–76%, y 20%–26%) · appears, slides rightward, ease-in · #becee7 · text “Follow / and s /  share” · [crop](shots/shot_012_el_04.jpg)

</details>

### Real material in the picture (the original files are needed)

5 shots, 32.8s (22%) contain real material (screen recordings, screenshots, photos, embedded video); a model cannot stand in for them:

- Shot #3 (00:14.267): screen recording, part of the frame x10% y36% w80% h20%
- Shot #4 (00:16.267): screen recording, part of the frame x23% y33% w55% h22%
- Shot #5 (00:20.300): screen recording, part of the frame x6% y34% w88% h34%
- Shot #10 (01:58.100): screen recording, part of the frame x10% y42% w81% h24%
- Shot #12 (02:24.467): screen recording, part of the frame x15% y32% w71% h37%

## Shot list

| # | Time | Length | Base picture | Material | Overlays | Camera | Picture | Remake |
|---|---|---|---|---|---|---|---|---|
| 1 | 00:00.000 | 2.57s | 3D render 91% | rendered by the creator | text, subtitle, title | smooth move | Hook: 'Let's design Stripe.' over a 3D g… | AI generation / 3D render · G1 |
| 2 | 00:02.567 | 11.70s | 3D render 89% | rendered by the creator | text, subtitle, title | smooth move | Scale beat: the globe, a Visa card, a se… | AI generation / 3D render · G2 |
| 3 | 00:14.267 | 2.00s | code / template render 80% | mixed (includes real material): screen recording | — | static | Node 1 (CARD): 'First, the card.' — the … | code render · Part 1 |
| 4 | 00:16.267 | 4.03s | code / template render 73% | mixed (includes real material): screen recording | — | static | Node 1 continued: the card box 'is an if… | code render · Part 1 |
| 5 | 00:20.300 | 12.77s | code / template render 90% | mixed (includes real material): screen recording | animated sticker / GIF | static | Node 2 (CLOCK/vault): 'It goes straight … | code render · Part 1 |
| 6 | 00:33.067 | 11.73s | code / template render 75% | rendered by the creator | — | static | Node 3: 'Next, both ... Stripe saves the… | code render · Part 1 |
| 7 | 00:44.800 | 13.90s | code / template render 69% | rendered by the creator | animated sticker / GIF | static | Node 4 (FRAUD): 'Radar, a deep neural ne… | code render · Part 1 |
| 8 | 00:58.700 | 11.40s | code / template render 87% | rendered by the creator | animated sticker / GIF | static | Node 5 (MONEY/Ledger): 'Then, the money … | code render · Part 1 |
| 9 | 01:10.100 | 48.00s | 3D render 91% | rendered by the creator | subtitle, text, styled text, animated sticker / GIF | static | Node 6 (WEBHOOKS/DocDB): 'Then, ... with… | AI generation / 3D render · G3 |
| 10 | 01:58.100 | 9.77s | code / template render 75% | mixed (includes real material): screen recording | — | static | Recap beat: 'So ... a signed event that … | code render · Part 2 |
| 11 | 02:07.867 | 16.60s | code / template render 70% | rendered by the creator | — | static | The agent beat: 'And ... one command in … | code render · Part 2 |
| 12 | 02:24.467 | 4.23s | code / template render 74% | mixed (includes real material): screen recording | — | static (subject moves) | CTA: 'Follow and share — building their … | code render · Part 2 |

## Open questions

- Nothing needs a second look

## Appendix

### Shot by shot

Evidence, probabilities, text tracks and prompts per shot. Folded by default.

<details><summary>#1 00:00.000–00:02.567 · 3D render + code / editor overlays (text labels, subtitles, title)</summary>

![shot_001](shots/shot_001.jpg)

- Probabilities: 3D render 52%, code / template render 36%, 2D animation 3%（fused_agent）
- Text on objects in the scene (not subtitles): Radar, Ledger, $20.00
- Material: rendered by the creator
- On a dark ground the lit part is almost all fine dots / thin lines (only 27% of lit pixels shade gently, 10 bright peaks per 100 lit pixels): particle / point-cloud / wireframe graphics, not a shaded photo, 3D surface or AI picture
- Rendered texture: 53% flat colour blocks, 95% of pixels use only 17 colours, 29% axis-aligned edges
- [spideyyy-agent review] Isometric glass-layer stack (Card vault, Idempotency keys, Radar, Ledger, Redis, DocDB/MongoDB) has 3D perspective, depth and shading — a rendered device, not flat vector
- [spideyyy-agent review] Kinetic title 'Let's design Stripe.' + Stripe logo on a black stage; no real footage
- Picture: Hook: 'Let's design Stripe.' over a 3D glass-layer stack of Stripe's internals, then 'Stripe moves money'. The stack is the video's thesis object.
- Camera / lighting: medium close-up; moving camera (gimbal / handheld pan); night / low-light ambient, no dedicated fill; key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.1:1 (0.2 stops); hard light (sharp shadow edge)
- Text track (text/bottom): stripe
- Text track (text/middle): Stripe.
- Text track (subtitle/middle): aws / Card vault / AES-256 /  aws card vault
- Text track (subtitle/middle): Idempotency / keys
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender
  - Video prompt: Hook: 'Let's design Stripe.' over a 3D glass-layer stack of Stripe's internals, then 'Stripe moves money'. The stack is the video's thesis object.

</details>

<details><summary>#2 00:02.567–00:14.267 · 3D render + code / editor overlays (text labels, subtitles, title)</summary>

![shot_002](shots/shot_002.jpg)

- Probabilities: 3D render 58%, code / template render 29%, screen recording / screenshot 4%（fused_agent）
- Text on objects in the scene (not subtitles): 42424242 4242 4242, VISA, NORA, O, CARD, CLICK
- Material: rendered by the creator
- OCR reads 5 lines of small text: the frame holds a UI / document screenshot
- Rendered texture: 36% flat colour blocks, 95% of pixels use only 50 colours, 40% axis-aligned edges
- Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.16) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Earth globe (photo-textured 3D sphere), Visa card (3D render with chip/hologram), server rack (3D render) and phone are rendered objects composited on a white code stage with the pipeline nav and kinetic captions
- [spideyyy-agent review] No real camera footage; the globe is a photo texture on a 3D sphere (to confirm)
- Picture: Scale beat: the globe, a Visa card, a server rack and a phone — 'so it can never ... or go ... through the systems it built for each.' Host: hand-up stop, hand on chin, open palm.
- Camera / lighting: medium close-up; moving camera (gimbal / handheld pan); backlit / background brighter than subject; key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.2:1 (0.3 stops); soft light (almost no lit / shadow edge)
- Text track (text/bottom): Ostripe
- Text track (subtitle/middle): 42424242 4242 4242 / VISA / NORA / ?
- Text track (subtitle/middle): card= / Pay $20.00 / fernholiow.coffee
- Text track (subtitle/middle): O / CARD / CLICK / FRAUD
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender
  - Video prompt: Scale beat: the globe, a Visa card, a server rack and a phone — 'so it can never ... or go ... through the systems it built for each.' Host: hand-up stop, hand on chin, open palm.

</details>

<details><summary>#3 00:14.267–00:16.267 · code / template render; brings in real material (screen recording)</summary>

![shot_003](shots/shot_003.jpg)

- Probabilities: code / template render 71%, screen recording / screenshot 14%, 3D render 6%（fused_agent）
- Material: mixed (includes real material): screen recording
  - screen recording: a light UI panel holding 7 text items (7 of them small type)
- Rendered texture: 41% flat colour blocks, 95% of pixels use only 17 colours, 39% axis-aligned edges
- Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.13) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Black code stage; phone checkout (Fernhollow Coffee, $20.00) and card-number form are flat recreations with uniform type; host holds a drawn credit-card prop
- [spideyyy-agent review] Kinetic captions 'First, the card.' / 'The card box on your checkout.' with selection-boxed keywords
- Picture: Node 1 (CARD): 'First, the card.' — the $20 Fernhollow Coffee checkout and the card form (1234 1234 1234 1234, then the real-looking 4242 4242 4242 4242). Host holds a credit-card prop.
- Text track (text in the picture/bottom): 424242424242 4242 / NORA / VISA / 4242424242424242
- Text track (text in the picture/middle): O / CARD / CLICK / FRAUD
- Text track (text in the picture/middle): 9:41 / FERNHOLLOW / Cardnumber
- Text track (text in the picture/middle): SEAXIEOLLOE / Guji Natural / $20.00 / ueeq a(ogn 5 oe eydoruaa
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed; real material the user must supply: screen recording (part of the frame x10% y36% w80% h20%)

</details>

<details><summary>#4 00:16.267–00:20.300 · code / template render; brings in real material (screen recording)</summary>

![shot_004](shots/shot_004.jpg)

- Probabilities: code / template render 66%, screen recording / screenshot 20%, 3D render 4%（fused_agent）
- Material: mixed (includes real material): screen recording
  - screen recording: a light UI panel holding 9 text items (9 of them small type)
- Motion beats within the shot: 18.20s
- OCR reads 5 lines of small text: the frame holds a UI / document screenshot
- Rendered texture: 36% flat colour blocks, 95% of pixels use only 27 colours, 37% axis-aligned edges
- [spideyyy-agent review] Black code stage; checkout iframe card and DevTools Elements panel (<form id='payment-form'>, <iframe src='https://js.stripe.com/v3/...'>) are flat recreations with mono type — no real browser chrome
- [spideyyy-agent review] POST /orders JSON card; host holds the credit-card prop throughout
- Picture: Node 1 continued: the card box 'is an iframe served by Stripe, so the number never' leaves — then 'It goes' POST /orders. Host holds the card prop.
- Text track (text in the picture/bottom): 4242424242424242 / NORA / VISA / .....2424242
- Text track (text in the picture/middle): on your checkout / O- / O / servedk
- Text track (text in the picture/middle): CARO / CLICK / FRAUD / MONEY
- Text track (text in the picture/middle): Cardnumber / 4242424242424242 / VISA / Card number
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed; real material the user must supply: screen recording (part of the frame x23% y33% w55% h22%)

</details>

<details><summary>#5 00:20.300–00:33.067 · code / template render + code / editor overlays (animated sticker / GIF); brings in real material (screen recording)</summary>

![shot_005](shots/shot_005.jpg)

- Probabilities: code / template render 45%, 3D render 42%, screen recording / screenshot 4%（fused_agent）
- Material: mixed (includes real material): screen recording
  - screen recording: a light UI panel holding 15 text items (15 of them small type)
- Motion beats within the shot: 24.23s
- OCR reads 5 lines of small text: the frame holds a UI / document screenshot
- Rendered texture: 35% flat colour blocks, 95% of pixels use only 36 colours, 43% axis-aligned edges
- [spideyyy-agent review] Server-room interior (racks in a vault-like room with perspective and lighting) is a 3D render; the card-number flow, vault diagram (website / API / server) and PaymentMethod JSON are code overlays on the same black stage
- [spideyyy-agent review] Host poses: pointing up, hand on chin, pointing, arms crossed
- Picture: Node 2 (CLOCK/vault): 'It goes straight ... Every number ... and everything ... can read your card number.' — the card number flows into the Card Data Vault (PCI), shown as a 3D server room. The security beat of the video.
- Text track (text in the picture/middle): O / O- / CARO / CLICK
- Text track (text in the picture/middle): 4242 4242 4242 4242 / aws Card Data Vault(CDV) / website / API
- Text track (text in the picture/middle): 11119 / server / 1 / 111
- Text track (text in the picture/middle): 11 / 1
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed; real material the user must supply: screen recording (part of the frame x6% y34% w88% h34%)

</details>

<details><summary>#6 00:33.067–00:44.800 · code / template render</summary>

![shot_006](shots/shot_006.jpg)

- Probabilities: code / template render 66%, screen recording / screenshot 19%, 3D render 5%（fused_agent）
- Material: rendered by the creator
- OCR reads 5 lines of small text: the frame holds a UI / document screenshot
- Rendered texture: 42% flat colour blocks, 95% of pixels use only 29 colours, 42% axis-aligned edges
- Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.21) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] White code stage; phone checkout, api.stripe.com idempotency-key card and the giant key 'KG5LxwFBepaKHyUD' are flat vector; the stage flips to black in the last frame (pattern interrupt inside the shot)
- [spideyyy-agent review] Host: arms crossed, peace sign, hands up, wiping sweat
- Picture: Node 3: 'Next, both ... Stripe saves the [idempotency key] ... instead of a second charge.' The giant key KG5LxwFBepaKHyUD is the whole scene. Host wipes sweat at the flip to black.
- Text track (text in the picture/middle): O / 0 / CARD / CLICK
- Text track (text in the picture/middle): 9:41 / FERNHOLLOW / KG5LxwFBepaKHyUD
- Text track (text in the picture/middle): Guji Natural / $20.00 / Card nunber / api.stripe.com
- Text track (text in the picture/middle): 12 /28 / Expirnrion dee / Security code / 12 / 28
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#7 00:44.800–00:58.700 · code / template render + code / editor overlays (animated sticker / GIF)</summary>

![shot_007](shots/shot_007.jpg)

- Probabilities: code / template render 62%, screen recording / screenshot 23%, 3D render 4%（fused_agent）
- Material: rendered by the creator
- OCR reads 6 lines of small text: the frame holds a UI / document screenshot
- Rendered texture: 41% flat colour blocks, 95% of pixels use only 29 colours, 30% axis-aligned edges
- Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.01) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Black code stage; Radar neural-network pyramid diagram, '92%' stat and store list (Tallgrass Books $14.00, Northpoint Pharmacy $8.40, Ridgeway Cinema $24.00) are flat vector; '1 charges' counter top-right of the nav
- [spideyyy-agent review] Host: scratching head, hand on chin, pointing, thumbs-up
- Picture: Node 4 (FRAUD): 'Radar, a deep neural network, ... And since 92% ... at other stores.' Fraud detection as a dot-pyramid diagram + a 92% score + three example stores.
- Text track (text in the picture/middle): O / CARO / CLICK / FRAUD
- Text track (text in the picture/middle): VISA / issuingbank / WSA / ·0341$20.00
- Text track (text in the picture/middle): Radar / HLSIO. / 4242 / NORA
- Text track (text in the picture/middle): ResNeXt / Tallgrass Books / $14.00 / Oct3··4242
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#8 00:58.700–01:10.100 · code / template render + code / editor overlays (animated sticker / GIF)</summary>

![shot_008](shots/shot_008.jpg)

- Probabilities: code / template render 76%, screen recording / screenshot 7%, 3D render 7%（fused_agent）
- Material: rendered by the creator
- Motion beats within the shot: 60.17s
- Rendered texture: 34% flat colour blocks, 95% of pixels use only 35 colours, 44% axis-aligned edges
- [spideyyy-agent review] White code stage; $20.00 pill, Ledger double-entry cards (charge_creation, -$7.29 + $7.29 = $0.00) and '5,000,000,000 events a day' are flat vector; host holds a gold balance-scale prop
- [spideyyy-agent review] Kinetic captions 'Stripe's own ... and 20 dollars into another ... across five billion events a day.'
- Picture: Node 5 (MONEY/Ledger): 'Then, the money itself. Every ...' — the $20 splits into two Ledger entries that cancel to $0.00; five billion events a day. Host holds a gold balance-scale prop.
- Text track (text in the picture/middle): CARD / BLACK / O / CLICK
- Text track (text in the picture/middle): $20.00 / $23.00 / stripe / Succeeded
- Text track (text in the picture/middle): Fernhollow Coffee / charge.creation / charge_unsubmitted / charge_undisbursed
- Text track (text in the picture/middle): Ledger / immutable log·double-en / inmutable log -double-entry / inmutable log-double-entry
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#9 01:10.100–01:58.100 · 3D render + code / editor overlays (subtitles, text labels, styled text, animated sticker / GIF)</summary>

![shot_009](shots/shot_009.jpg)

- Probabilities: 3D render 55%, code / template render 33%, screen recording / screenshot 3%（fused_agent）
- Text on objects in the scene (not subtitles): stripe, $20.00, Succeeded
- Material: rendered by the creator
- Motion beats within the shot: 74.40s, 82.10s, 89.47s, 98.47s, 103.10s, 105.13s
- Rendered texture: 36% flat colour blocks, 95% of pixels use only 21 colours, 38% axis-aligned edges
- [spideyyy-agent review] Black code stage; webhook POST card with Stripe-Signature and the DocDB server racks (shard_0..shard_3, red glow, 3D perspective) mix rendered racks with flat code overlays; Redis counters ('creating charges 43', 'listing charges 103')
- [spideyyy-agent review] This is ONE 48-second shot — the longest in the set — the diagram moves inside it instead of cutting
- Picture: Node 6 (WEBHOOKS/DocDB): 'Then, ... with your secret, ... built on ... before anyone's checkout does.' A signed webhook event, DocDB sharded storage, Redis counters. The video's longest hold — 48s in one shot.
- Camera / lighting: medium shot; fixed camera (tripod / mount / on the desk); night / low-light ambient, no dedicated fill; key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.0:1 (0.0 stops); soft light (wide lit-to-shadow ramp)
- Text track (subtitle/middle): O / 5,000,000,000 / CARO / CLICK
- Text track (subtitle/middle): stripe / $20.00 / Succeeded / ...4242
- Text track (text/middle): PosTfernhollow.coffee/webhook
- Text track (subtitle/middle): "type":"payment_intent.succeeded",} / shard_a / shard_b / shard_c
- Remake: 3D render: AI first/last-frame generation gives an approximation; for precise multiple angles, model in 3D and render in Blender
  - Video prompt: Node 6 (WEBHOOKS/DocDB): 'Then, ... with your secret, ... built on ... before anyone's checkout does.' A signed webhook event, DocDB sharded storage, Redis counters. The video's longest hold — 48s in one shot.

</details>

<details><summary>#10 01:58.100–02:07.867 · code / template render; brings in real material (screen recording)</summary>

![shot_010](shots/shot_010.jpg)

- Probabilities: code / template render 68%, screen recording / screenshot 19%, 3D render 4%（fused_agent）
- Material: mixed (includes real material): screen recording
  - screen recording: a light UI panel holding 12 text items (12 of them small type)
- OCR reads 5 lines of small text: the frame holds a UI / document screenshot
- Rendered texture: 43% flat colour blocks, 95% of pixels use only 27 colours, 39% axis-aligned edges
- [spideyyy-agent review] White code stage; recap panel (Card vault / Idempotency key / Radar / Ledger / Stripe-Signature / DocDB) is the same flat vector system as shots 4-8; '152,000' counter top-right of the nav
- [spideyyy-agent review] Kinetic captions 'So ... a ... a signed event ... that splits itself under load.'
- Picture: Recap beat: 'So ... a signed event that splits itself under load.' The whole system reassembles as one panel. Host: hand on chin, peace sign, waving, arms crossed.
- Text track (text in the picture/middle): 152,000 / CARD / CLICK / FRAUD
- Text track (text in the picture/middle): aws / Cardvault / .4242 / CLICK
- Text track (text in the picture/middle):  FRAUD / PRadar / 4242 / $20.00
- Text track (text in the picture/middle): 6341 / $20.00 / MONEY / WEBHOOKS
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed; real material the user must supply: screen recording (part of the frame x10% y42% w81% h24%)

</details>

<details><summary>#11 02:07.867–02:24.467 · code / template render</summary>

![shot_011](shots/shot_011.jpg)

- Probabilities: code / template render 63%, screen recording / screenshot 22%, 3D render 3%（fused_agent）
- Material: rendered by the creator
- Motion beats within the shot: 132.70s, 136.67s
- OCR reads 6 lines of small text: the frame holds a UI / document screenshot
- Rendered texture: 43% flat colour blocks, 95% of pixels use only 18 colours, 31% axis-aligned edges
- Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.02) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] Black code stage; terminal window (stripe pay, @superprane 20.00 usd, 'status: confirmation_required', '> yes') and the phone + CLI commands are flat recreations with mono type
- [spideyyy-agent review] Host: typing hands, thumbs-up, both thumbs up — the agent/CLI beat
- Picture: The agent beat: 'And ... one command in the terminal ... once you say yes. ... and Stripe is building the rails.' A CLI 'stripe pay' flow — the video's forward-looking close before the CTA.
- Text track (text in the picture/middle): CARO / CLICK / FRAUD / MONEY
- Text track (text in the picture/middle): Customer / Nora / fernhollow-zsh /  > stripe pay @papercrane 20.00 usd
- Text track (text in the picture/middle): in the terminal / building the / rails.
- Text track (text in the picture/middle): > stripe pay / 9:41 /  ferrhaliow.coffee / Transfer sent $28.Be uso-@ironleaf
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed

</details>

<details><summary>#12 02:24.467–02:28.700 · code / template render; brings in real material (screen recording)</summary>

![shot_012](shots/shot_012.jpg)

- Probabilities: code / template render 62%, screen recording / screenshot 20%, 3D render 8%（fused_agent）
- Material: mixed (includes real material): screen recording
  - screen recording: a light UI panel holding 15 text items (15 of them small type)
- Rendered texture: 39% flat colour blocks, 95% of pixels use only 29 colours, 43% axis-aligned edges
- Per-frame sharpness oscillates periodically (period 6 frames, correlation 0.06) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI
- [spideyyy-agent review] White code stage + host as before, but the first frame embeds a real Instagram phone screenshot (@speedy_devv, 287 posts, 184K followers, bio 'I edit all my videos using my own tool') — real app UI pixels; share sheet and DM-with-card-form are flat recreations
- [spideyyy-agent review] Follower count here (184K, Nov 3 reel) vs 199K on the live profile (Nov 10) — the reel predates the profile read
- Picture: CTA: 'Follow and share — building their own checkout.' Real Instagram profile screenshot in a phone frame, share sheet, then a DM where someone sends a card form ('Amara', 'Pay now', 'Sent'). Host pointing, waving.
- Text track (text in the picture/middle): CARD / CLICK / FRAUD / MONEY
- Text track (text in the picture/middle): 9:41 / 三 / speedy_devv / QSearch
- Text track (text in the picture/middle): speedy_devv / 287 / 184K / 359
- Text track (text in the picture/middle): hugues@topr.io / Ieditallmyvideosusingmyowntool / Follow / Kenjl
- Remake: Code render: rebuild in Remotion / HTML from the text tracks and layout, 100% controllable, no generative model needed; real material the user must supply: screen recording (part of the frame x15% y32% w71% h37%)

</details>

### Metadata clues

- Encoder: `Lavf62.12.102`

### Notes

- Deterministic forensics is reliable on motion, whole-frame pan/zoom, rendered texture and 24→30 fps conversion; telling live action from AI from 3D relies on the VLM and human review.
- Platform transcoding usually strips metadata; missing metadata proves nothing.
- The full data is in `breakdown.json`; agents read the compact view with `rea-video summary`.
