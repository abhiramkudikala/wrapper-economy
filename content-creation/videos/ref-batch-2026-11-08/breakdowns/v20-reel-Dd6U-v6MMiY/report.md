# v20 — @speedy_devv: "How do Chinese AI companies copy Anthropic models?" (reel-Dd6U-v6MMiY)

- **Source:** `~/workspace/content-creation/references/reel-Dd6U-v6MMiY.mp4`
- **Duration:** 110.7 s · 1080×1920 · 30 fps · VP9 + AAC · 14.8 MB
- **Creator:** @speedy_devv · 13,795 likes, 241 comments
- **Breakdown method:** MANUAL FALLBACK (see "How this report was made" at the end).
  `rea-video decompose` was OOM-killed twice on this 7.7 GB machine (exit 137):
  full-resolution run died after shot detection; a 540×960 downscale run
  reached the packaging stage and died there after ~66 min. No
  `breakdown.json` / `report.md` was ever produced by the tool. Everything
  below is grounded in: 111 frames at 1 fps (viewed as storyboards + 4
  frames at full resolution), per-frame luminance + frame-diff stage
  analysis, numpy/scipy audio forensics of the full mix, pixel measurements
  of on-screen type, and the on-screen captions (which carry the narration,
  word for word). No label here is invented; anything not measurable is
  marked **to confirm**.
- **Status in the batch:** PRIORITY — Abhiram picked this video as the exact
  style for his AI-related content. It is the flagship of the AI-explainer
  niche (see `references/STYLE-SKILLS.md`).

## Single biggest strength: VISUALS

The diagram system does the explaining — the video's thesis is *proven on
screen*, not asserted in voiceover. Evidence:

- **39–42 s — the attention diagram in one picture:** 7 word chips
  ("The best way to learn is to") with 6 coloured arcs swooping down and
  converging on the current token, captioned "looks back / thicker line =
  matters more". Attention is explained with zero equations and zero
  jargon — the legend is inside the diagram.
- **56–60 s — you watch learning happen:** the same probability bars
  re-render across "real training run · Qwen3 0.6B · step 1 of 11 → step
  11 of 11" and the "teach" bar climbs 5.3% → 19.2% → 61.4% → 82.5%
  (turning green). "Repeat that millions of times" is shown, not told.
- **65–79 s — the thesis as one object:** the hidden-states cube sits
  inside a chunky coral 3D device labelled "Claude / API", and the device
  screen flips to "151,036 possible next tokens" with a padlock — "the
  student never sees these". Then the per-layer bars (layer 24 of 28:
  practice 78%; layer 28 of 28: practice 31%) show the reasoning
  collapsing as you go deeper. The whole argument — *the student only ever
  sees the final text* — is visible in a locked box.
- **0–3 s — scale made visible:** the coral Claude asterisk bursts into
  hundreds of metallic particles while the counter rolls 1,074,238 →
  151,000,000 EXCHANGES. The number is the hook, and the particles make
  151 million feel like a quantity instead of a word.

The typography is the delivery system; the diagrams are the argument. If
you copy one thing, copy the diagram grammar (word chips + arcs +
probability bars + one hero device), not just the caption style.

## Verdict: what it is made of

**Code/template motion graphics + 3D render. No live action, no AI video
(my judgement, high confidence).** Estimated mix:

| Layer | Share | Evidence |
|---|---|---|
| Code/template (kinetic type, cards, screenshots, diagrams, app UIs) | ~70% | Word-by-word kinetic captions, selection-box keyword highlights, Anthropic report card, Hugging Face model card, Distillation app UI mockup, Eval tab UI, word-chip/arc diagram, probability bars, weights matrix, "layer 1 of 28" slab, Instagram profile card. All crisp vector/text layers. |
| 3D render | ~25% | Coral Claude/API device (holds perfect perspective across ~25 s, stable bevels/shadows), hidden-states cube (stacked translucent layers, stable number cells), asterisk particle burst (metallic spheres with reflections), Qwen logo glow treatment. Geometry is stable across frames, no deformation, no flicker — clean 3D, not AI video. |
| Still / screenshot (held, slow push) | ~5% | The Anthropic report page and Hugging Face model card are real captured UI, held as cards with a slow push-in; the "Finish the saying" thinking card is a static illustration. |

- **AI vs real:** nothing in the video looks AI-video-generated. Across 111
  frames there is zero flicker, zero morphing, zero geometry drift (the
  coral device's bevels and the cube's number cells are identical from
  every angle the camera takes), and the 3D objects hold perfect
  perspective. The "real" layer is screenshots of real pages (Anthropic
  report, Hugging Face model card), not generated images — the page text
  is legible and real. No live-action footage, no presenter, no camera.
- **Honesty labels (copy this):** the persistent footer "measured on an
  open model · Qwen3 0.6B" under the whole black act (65–92 s); "real
  training run · Qwen3 0.6B · step N of 11" under the animated bars;
  "illustration" in the top-right corner of the "Finish the saying"
  thinking card. The video never presents a mockup as a measurement —
  every number that comes from the open-model eval says so on screen.

## Structure / arc (seconds)

Narration below is reconstructed from the on-screen kinetic captions,
which carry every spoken word — **to confirm** against the Whisper
transcript when it lands (transcription was still running when this report
was written). Uncertain connective words are in [brackets].

| Time | Stage | What happens |
|---|---|---|
| 0–3 | Black | **Hook.** "How do Chinese AI companies copy Anthropic models?" Coral Claude asterisk bursts into hundreds of metallic particles; counter rolls 1,074,238 → 65,074,377 → 151,000,000 EXCHANGES. |
| 4–23 | **White** | **Proof.** "Anthropic just released a full report explaining [it]. It says Alibaba collected over 151 million exchanges with Claude in three months to train their Qwen models." Report card: "Detecting and countering misuse of AI: September 2026", "GTG 16005: Chain-of-thought distillation and AI R&D campaign by Alibaba (Qwen / Tongyi Lab)", "Scale of distillation attacks attributable to Alibaba between May and July 2026: over 151 million exchanges observed." "151,000,000 exchanges with Claude", May / June / July pills. "And I wanted [to understand] how that [works]. The technique [is called] distillation." Distillation app UI (macOS window: 1 Collect, 2 Filter, 3 Train; Teacher: Claude Opus 4.7): "You take [a model] called [the] teacher… collect… check… and [train] your own [model] called the student." Collecting counter → 150,552,982 exchanges; Filter quality checkmarks; Train loss curve 2.63 → 0.19, "real training run · Qwen3 0.6B". |
| 24–49 | Black | **How a model learns.** "Training [is about] the model's weights: the billions of [numbers the model] calculates." Weights matrix, "206,235,571,206 — Qwen3 235B · 235 billion weights", "235,000,000,000". "First, the model cuts [text] into tokens, small pieces, and turns [them] into a [list of numbers]. Then, layer after layer… it multiplies [them] by its [weights]." "one layer, up close: numbers × weights = new numbers", "layer 1 of 28" purple slab. "Along the [way] it looks back at the earlier words, so it understands each word in context." Arc diagram: "looks back / thicker line = matters more". "[Then it assigns] a probability to every possible next token. It picks one, adds it to the sentence, and repeats." "next token, by probability" bars: practice 31.3%, do 15.8%, learn 13.9%, teach 2.3%, try 1.7% — the practice bar fills purple when picked. |
| 50–64 | **White** | **The distillation loop.** "During training, the teacher's answer [is] 'The best way to learn is to teach.'" Teacher ✳ → student ❖ dotted line; serif quote card. "…which token should come next. If the student [picks] a low probability, [teach — 2.3%], the training calculates how to adjust its [weights] to fix that [mistake]. Repeat that millions of times, and the student starts answering like the teacher, without ever contacting it." "weights, nudged" chip (0.0058938, −0.00418091, 0.0196332); bars re-render per step: "real training run · Qwen3 0.6B · step 1 of 11" (teach 5.3%) → step 3 (19.2%) → step 7 (61.4%) → step 11 (82.5%, green). Scene ends with a ~1.5 s cross-dissolve into black (63–65 s) — the only dissolve in the video. |
| 65–92 | Black | **The catch (longest act, 28 s).** "But here's the catch. All the numbers in between, called hidden [states], stay inside." Hidden-states cube, "hidden states — 1,024 numbers" card. "And Claude only shows the token it picked, not its full probabilities." Coral Claude/API device: screen shows the cube → "133,513 possible next tokens" → "151,036 possible next tokens" + padlock, "the student never sees these"; output strip below: "…is to [· practice]". "Those [probabilities]… its best guess, layer by layer: layer 24 of 28 — practice 78%, learn 17%. [At] layer 26 of 28 — learn 37%, practice 33% — two words, neck and neck. Layer 27 of 28 — learn 43%, practice 8%. Layer 28 of 28 — practice 31%, learn 14% — learn stays inside. So the student only learns from the final text, not from how the teacher got there." "how it got there" branch diagram (layers 1–9: avoid/have, find/either, hard/themselves, practice/learn). "That's why Alibaba [needed] Claude's 🧠 thinking, the step-by-step [reasoning] it writes before answering. It's the closest thing to seeing how it thinks. And Anthropic now only shows a summary of it." "Finish the saying" card ("Thinking — It's a known saying. Teaching makes you understand. So the next word: 'teach.'" → "The best way to learn is to teach."), "illustration" label; small card: "Recognized a known saying → now: a summary only". Footer throughout: "measured on an open model · Qwen3 0.6B". |
| 93–110 | **White** | **Overfitting + the test + CTA.** "A smaller student also can't hold the examples… then [it'll] struggle with problems it has never seen. That's called overfitting. [But a student that generalises] can transfer useful skills." Hugging Face model card (huggingface.co/Qwen/Qwen3-0.6B — Model card / Eval; Parameters: Qwen3-235B-A22B 235,000,000,000; Qwen3-0.6B 596,049,920; Skills capacity bars: agentic tasks, software engineering, kernel development; "long-horizon tasks" tag). Eval tab: "Training 3/3, New 0/1" — training examples all ✓, "New problem — never seen: The best way to rest is to teach" ✗ (amber). "Answers collected from Claude" cards. "The test [is whether] your model can [solve] problems it hasn't seen." Held-out test: "Actions speak louder than [wo]?" → "Run test" → "Running 🧠 thinking…" → typing "wo|". "And if you want more like this, follow me." Instagram profile card: speedy_devv, 246 posts, 68K followers, 209 following, "Building with AI daily", Follow button → clicked → "Following ✓". |

Stage rhythm (measured from per-frame luminance): black stages at 0–3 s,
24–49 s, 65–92 s; white stages at 4–23 s, 50–64 s, 93–110 s. The video
alternates stage colour per act — the flip itself is a scene marker.
5 hard stage flips (luminance jumps 181–228 at 3→4, 23→24, 49→50, 64→65,
92→93 s). Mean luminance overall 129.4 (black stages 23–33, white stages
241–245).

## Typography

Measured precisely from the 540×960 proxy frames (×2 = 1080×1920 values),
12 frames sampled (`manual/measure-type.txt` in this folder).

- **Kinetic caption (the narration):** bold geometric sans (Inter/Poppins
  weight ~700), one phrase at a time, top of frame, centred, baseline
  ~15–20% from the top (varies with the layout — ~10% on sparse black
  frames, ~19–21% on white frames where the visual starts lower). Cap
  height **2.8–2.9% of frame height** (27–28 px at 540 px; three
  independent frames agree: f002, f041, f072).
  Non-key words mid-grey (#8A8A8A-ish on black, #9A9A9A-ish on white);
  the **key word is bold white (black stage) / bold black (white stage)
  inside a blue-outlined selection box** with corner handle dots
  (dark-blue fill on black stages, light-blue fill on white stages).
  The box is the signature device — it looks like a text-selection UI
  from a design tool (Figma-style), and it appears on ~1 key word per
  phrase: "Chinese", "copy", "report", "151", "Claude", "tokens",
  "multiplies", "context", "probability", "picks", "repeats",
  "teacher's", "millions", "catch", "hidden", "picked", "probabilities",
  "final", "step-by-step", "closest", "summary", "smaller", "struggle",
  "test", "hasn't", "follow". Some key words are bold without the box
  ("earlier" at 40 s, "its" at 72 s) — whether the box travels
  word-to-word or marks the phrase's key word is **to confirm** (1 fps
  sampling cannot settle sub-second behaviour).
- **Hero counter:** white bold tabular figures with a soft glow,
  **~5–6% of frame height** (59 px at 540 px including glow; digit cap
  height ~5.2%H by visual estimate from the full-resolution frame),
  with "EXCHANGES" in small coral letterspaced caps (~1.5%H) below.
- **Hero number "235,000,000,000":** white bold in a dark pill,
  ~4.5%H by visual estimate — **to confirm** (the pixel run merged with
  the weights matrix above it).
- **Word chips (diagram):** monospace bold (~2.6%H text) inside rounded
  rectangles, **~4–4.3%H tall** (41 px at 540 px), each with a coloured
  outline + glow matching its arc (blue / green / amber / pink / purple /
  cyan) and a small dot before the word. The chip row is the diagram's
  data — the chips ARE the tokens.
- **Probability bars:** label ("next token, by probability" /
  "Qwen's next word after '…is to'") **2.3%H**; row labels and values
  the same size; bar height ~2.3%H. Picked bar fills solid (purple for
  the picked token, green once learned, amber for the low-probability
  "teach" row).
- **Output strip "…is to [· practice]":** dark pill **4.3%H** (41 px at
  540 px), grey "…is to" + cyan-outlined mono chip for the picked token.
- **Source footer:** "measured on an open model · Qwen3 0.6B",
  **1.4%H** (13 px at 540 px), grey sans, centred ~71% down.
- **In-scene UI text (not overlays — this text IS the picture):**
  system sans for the app UIs (Distillation app, Hugging Face card,
  Eval tab); monospace for numbers/code (weights matrix, "API",
  "0.0058938", "layer 24 of 28"); **serif** for the teacher's quote card
  ("The best way to learn is to teach." — Georgia-like serif, the only
  serif in the video, which is why the quote reads as "someone else's
  words"); tiny grey caps "illustration" label on the thinking card.
- **Emoji as punctuation:** 🧠 ("Claude's 🧠 thinking", "Running 🧠
  thinking…"), 🎓-style cap before "student" in the distillation UI.
  One emoji per beat at most.
- **Entrance:** words pop in hard (no type-on); the boxed keyword gets a
  scale-pop + the box draws around it. New phrase every ~0.5–0.8 s,
  locked to the voice (see Audio).

## Captions

- **System:** word-by-word kinetic captions, NOT one line at a time and
  NOT burned-in subtitles. 1–4 words visible at once; the current phrase
  replaces the previous one (no accumulation, no karaoke underline).
- **Max ~4 words / ~30 characters per phrase.** The caption IS the
  narration — every spoken word appears on screen, the key word boxed.
- **Placement:** top ~15–20% of frame, centred; never overlaps the stage
  visual (centre ~30–70%) or the footer (~71%).
- **No separate subtitle track** — there is no bottom subtitle line; the
  kinetic caption is the only text track. (A viewer on mute can still
  follow the whole argument from the captions + diagrams alone.)

## B-roll / sourced material

- **Real, sourced (the evidence layer — carries the credibility):**
  Anthropic report page screenshot ("Detecting and countering misuse of
  AI: September 2026", GTG 16005 text legible, "Download report" /
  "Download IOCs" buttons); Hugging Face model card
  (huggingface.co/Qwen/Qwen3-0.6B — Model card / Eval tabs, parameter
  counts 235,000,000,000 and 596,049,920, Skills capacity bars);
  the Claude (coral asterisk) and Qwen (purple cube) brand marks, used
  as the teacher/student icons throughout.
- **Code/template (rebuild in HTML):** Distillation app UI mockup
  (macOS chrome with traffic lights, 3 steps Collect / Filter / Train,
  teacher dropdown "Claude Opus 4.7", collecting counter, quality
  checkmarks, loss curve); "Finish the saying" thinking card; Eval tab
  UI (training examples with ✓/✗); Instagram profile card with Follow
  button; word-chip/arc diagram; probability bars; weights matrix;
  "layer 1 of 28" slab; "hidden states — 1,024 numbers" card.
- **3D-rendered (rebuild in Blender / code):** coral Claude/API device
  (the hero object: chunky bevelled frame, "✳ Claude" pill top-left,
  "API" slot bottom-centre, screen showing the cube → token counts →
  padlock); hidden-states cube (stacked translucent layers, pink/blue
  number cells); asterisk particle burst; Qwen logo glow.
- **Rule for the remake:** real report/model-card screenshots = source
  the real files (never generate fake articles or fake HF pages); 3D hero
  objects = render; diagrams = code (SVG/HTML), never screenshots of
  diagrams.

## Cut pacing

- **rea-video detected 10 shots** in 110.7 s (from both runs' decompose
  logs, before each was OOM-killed). That is the tool's count, not the
  scene count.
- **Real edit pace: ~2.7 scene cuts/min, average scene ~18.5 s.** 6 scenes
  (0–3, 4–23, 24–49, 50–64, 65–92, 93–110 s); 5 flips — 4 hard cuts +
  1 cross-dissolve (~63–65 s, white → black). Within a scene, the visual
  changes (new card, new diagram state, new bar values) every ~2–5 s,
  but there is no cut: frame-diff analysis shows every within-scene
  change ≤23 vs 181–228 at the flips.
- **Caption changes are NOT cuts:** the kinetic words change every
  ~0.5–0.8 s on the same static stage — the pace you *feel* is the word
  rate, not the cut rate. This is the core trick, same as v23: a slow,
  calm visual cut rate (one scene per idea) with a fast word rate (one
  phrase per breath). Do not mistake the word pops for cuts.
- **No whip-pans, no flash cuts, no jump cuts.** Motion inside a shot:
  slow push-in on the device/cube, rolling counter digits, particle
  burst, bars animating between states, the dissolve into the black act.

## Audio / voice

- **Voice: present throughout.** Single male narrator, continuous (only
  4.7% of 100 ms windows below −45 dBFS — near-constant speech). Silent
  windows cluster exactly at the 5 stage flips (3.5–3.6, 23.9–24.1,
  49.6–49.7, 64.4–64.6, 92.5–92.7 s) plus sentence breaks (15.1, 28.3,
  43.1, 82.5, 101.3, 107.6 s) — the narrator breathes at act
  boundaries. Pace ~1.5 strong onsets/sec (speech syllables + text
  pops; 168 strong onsets over 110.7 s).
- **Mix:** peak 0.926, RMS 0.141, loudness flat across all 10 s blocks
  (0.128–0.144) — no loud/quiet sections, no drop-outs. Voice-forward:
  ~49% of spectral energy in the 200–4000 Hz voice band, ~50% below
  200 Hz (deep male voice fundamentals + low bed), ~1% above 4 kHz;
  mean spectral centroid 1344 Hz (darker than v23's 1633 Hz — same
  creator, same template, slightly deeper voice/bed here).
- **Music: low underscore bed, no driving beat — to confirm BPM/key.**
  Onset-autocorrelation found no strong periodic beat (top candidate
  170.5 BPM with autocorrelation 0.014 — noise; the 63–71 BPM cluster
  is ≤0.026, unreliable; the flux is dominated by speech). The chroma
  profile is flat across all pitch classes (0.62–1.00) — voice-dominated,
  no clear key (best fit B major at 0.439 correlation, weak). The music
  sits under the narration and never competes with it; no section change
  is audible in the RMS profile.
- **SFX: count not determinable from the mix alone — to confirm.**
  Audible design: a soft pop on boxed-keyword appearances, a low whoosh/
  thud on the 5 stage flips, a ticking texture under the rolling counter
  (0–3 s), sweeps under the bar animations (step 1→11, layer 24→28).
  Estimated ~45–55 pops (1 per boxed keyword) + 5 flip whooshes, but
  this is an estimate from the visual rhythm, not a separated-stem count
  — stems were skipped (`--no-stems`) and the separation step is what
  kept killing the decompose.

## Colour grade

- **Two stages, no grade drift:** near-black stages (mean luminance
  23–33) vs pure white stages (241–245), alternating per act. A faint
  graph-paper grid is visible on the black stages. No warm/cool shift
  between sections — the stage flip *is* the colour change.
- **Palette (6 colours do all the work):** black, white, Claude coral
  (~#E86A4E; sampled medians #B05943–#CF715B — to confirm exact hex)
  for the teacher/brand, Qwen purple (~#6253C9 sampled) for the student,
  selection-box blue (~#2E6BFF-ish; sampled #5579AF mixed with glow)
  for the keyword, green for correct/learned (the "teach" bar at step
  11, the ✓ marks), amber/orange for "never seen" (the ✗ row, the
  "overfitting" underline). Grey (#8A8A8A-ish) for non-key caption words.
  The diagram arcs reuse the chip colours (blue / green / amber / pink /
  purple / cyan) — one colour per token, consistent across the whole
  video.
- **Saturation:** high on the hero objects (coral device, purple slab,
  coloured arcs), near-zero elsewhere. The frame is mostly monochrome +
  one accent colour per act.

## Uncertainty (what this report could not settle)

1. **Music BPM/key/section changes** — no periodic beat found by onset
   analysis; chroma flat; needs rea-video's audio forensics or a stems
   separation.
2. **Exact SFX count and what each hit lands on** — needs separated stems.
3. **Whisper word timings / exact narration wording** — transcription
   was still running (PID 47691, CPU-starved); the narration above is
   reconstructed from the on-screen captions (reliable for words, not
   for exact timings or connective words in [brackets]).
4. **Exact fonts** — bold geometric sans (Inter/Poppins-weight) for
   captions, monospace bold for chips/numbers; not identified from
   pixels alone.
5. **Exact hex values** — sampled medians from compressed frames, not
   eyedropper-pure values; the coral in particular mixes with glow.
6. **"235,000,000,000" size** — pixel run merged with the weights
   matrix; ~4.5%H is a visual estimate.
7. **Selection-box behaviour at sub-second resolution** — whether the box
   travels word-to-word or marks the phrase's key word; 1 fps sampling
   cannot settle it.
8. **Factual claims in the video** (151M exchanges, GTG 16005, "over
   151 million exchanges… May–July 2026", Qwen3 0.6B eval numbers,
   layer-24 vs layer-28 probabilities) — these are the video's claims,
   presented with its own sourcing (Anthropic report, "measured on an
   open model · Qwen3 0.6B"), not verified here. A claim-verifier pass
   is still needed before reusing any figure.
9. **Shot boundaries** — 10 shots is rea-video's count from its logs;
   the 6-scene analysis (5 flips) is mine. The two agree in shape
   (~1 scene per idea) but the exact boundaries are unconfirmed.

## Build rules (to remake this in our pipeline)

1. **Arc first:** hook with a number (0–3 s) → proof from a real source
   (4–23 s) → mechanism lesson (24–49 s) → the loop, shown as an
   animation (50–64 s) → the catch / twist (65–92 s) → the test + CTA
   (93–110 s). Never explain the mechanism after the twist.
2. **Two stages only:** near-black / pure white, flip per act (5 flips in
   110.7 s). One accent colour per act (coral for Claude, purple for
   Qwen, green for learned, amber for failure).
3. **Caption:** bold geometric sans, **2.8–2.9% of frame height**, top
   ~15–20%, 1–4 words per phrase, non-key words grey, key word in a
   blue-outlined selection box with corner dots. One phrase per breath
   (~0.5–0.8 s).
4. **Hero numbers:** white bold tabular, **~5–6% of frame height**
   (counter); number-graphics (weights matrix, hidden-states cube) run
   ~30% of frame height — the numbers-as-picture dominate, the caption
   stays small.
5. **Diagram grammar (the core — see "AI-account target style" below):**
   word chips + curved arcs ("thicker line = matters more") +
   probability bars that re-render per step/layer + one 3D hero device
   with a labelled screen.
6. **Cut pace:** ~2.7 scene cuts/min, ~18.5 s per scene; word pops are
   not cuts. One dissolve per video at most (here: into the black act);
   everything else is a hard cut on a stage flip; slow push-in on 3D
   heroes only.
7. **Evidence layer:** real report/model-card screenshots, legible, with
   the source visible (Anthropic, Hugging Face). Label every measurement
   with a persistent footer ("measured on an open model · Qwen3 0.6B")
   and every mockup ("real training run", "illustration").
8. **Audio:** continuous male narration, voice-forward mix, low
   underscore bed with no competing beat; soft pop per boxed keyword,
   whoosh per stage flip. Target −14 LUFS (house standard).
9. **CTA:** one action, one word — "follow me" with the word boxed and
   a mockup of the Follow button being clicked (Follow → Following ✓).

## AI-account target style

*This video is the model for our AI explainers. Everything in this
section is a buildable rule, not a vibe.*

### Typography system

- **Two fonts only.** (1) A bold geometric sans (Inter/Poppins ~700)
  for the kinetic caption and all headings. (2) A monospace bold for
  everything that is *data*: word chips, counters, weights, bar values,
  "API", layer labels. The font contrast is the information hierarchy:
  sans = what the narrator is saying, mono = what the machine is doing.
  One exception: the teacher's quote is set in **serif** — quoted words
  get a different voice, literally a different typeface.
- **Caption size is fixed: 2.8–2.9% of frame height**, top ~15–20%,
  centred, 1–4 words per phrase, max ~30 characters. Non-key words
  grey; the key word is bold white/black **inside a blue selection box**
  (blue outline, corner handle dots, dark-blue fill on black stages,
  light-blue fill on white stages). The box is the single most
  recognisable device in the style — it must appear in every AI
  explainer, on ~1 key word per phrase, and nowhere else.
- **Number sizes, by role:** hero counter ~5–6%H (white bold tabular
  + glow, with a small letterspaced caps label below in the accent
  colour); bar labels/values 2.3%H; source footer 1.4%H grey, centred
  ~71% down. Big number-graphics (weights matrix, hidden-states cube)
  run ~30%H — the numbers-as-picture dominate the frame while the
  caption stays small.
- **Emoji: one per beat at most** (🧠 for thinking, 🎓 for the student),
  never as decoration, always attached to the word it illustrates.

### Diagram grammar

- **Word chips are the atoms.** Every token is a rounded-rectangle chip:
  mono bold text, coloured outline + glow, small dot before the word.
  One colour per token, consistent across the whole video (blue / green /
  amber / pink / purple / cyan). Chips are ~4–4.3%H tall. The chip row
  IS the sentence — build the diagram by laying out the sentence first,
  then drawing the relationships.
- **Curved arcs show attention.** Arcs swoop from each chip down to the
  current token; **line thickness encodes importance — and the diagram
  says so on screen** ("looks back / thicker line = matters more"). The
  legend is inside the diagram, never in the caption. Arcs converge on
  the token being predicted; small white dots mark points along each arc.
- **Probability bars show belief, and they must move.** A bar chart is
  never a static image: the same chart re-renders across training steps
  (teach 5.3% → 82.5%) or across layers (layer 24 → layer 28) so the
  viewer watches the belief change. Label format: "Qwen's next word
  after '…is to'" / "next token, by probability". The picked bar fills
  solid in the accent colour (purple when picked, green once learned,
  amber for a low-probability row). Bar labels/values 2.3%H, bar height
  ~2.3%H. Always show 5 rows: the top 3–4 candidates plus the one that
  matters.
- **One 3D hero device per video.** A chunky bevelled frame in the
  brand's colour (here: coral), with a labelled pill top-left ("✳
  Claude"), a slot/label bottom-centre ("API"), and a screen that
  changes state as the argument progresses (cube → token counts →
  padlock → per-layer bars). The device is ~30%H tall and ~85% of frame
  width, centred ~28–58% down. It is the physical metaphor for "the
  model is a box you cannot open" — if the video's thesis needs a
  container, build this device; if it doesn't, don't.
- **The output strip.** Below the device, a dark pill shows the
  machine's actual output: grey context ("…is to") + the picked token
  as a cyan-outlined mono chip ("practice"). 4.3%H. Every time the model
  emits a token, show it in this strip — the viewer must always be able
  to see what the model actually said.
- **Stage discipline.** The diagram lives on the black stage; the
  evidence (report, model card) lives on the white stage. Never put a
  diagram and a screenshot in the same scene.

### Evidence handling

- **Real screenshots, legible, source visible.** The Anthropic report
  page and the Hugging Face model card are shown as real captured UI
  (URL bar / page title visible: "Detecting and countering misuse of
  AI: September 2026", huggingface.co/Qwen/Qwen3-0.6B). Never generate
  a fake article, fake paper, or fake model page — source the real file.
- **One persistent source footer.** Every number that comes from a
  measurement carries the same footer line for the whole act:
  "measured on an open model · Qwen3 0.6B" (1.4%H, grey, centred
  ~71% down). It is the video's honesty contract: the viewer always
  knows which numbers were measured and on what.
- **Mockups are labelled as mockups.** Anything invented gets a label
  in-scene: "real training run · Qwen3 0.6B · step N of 11" under the
  animated bars, "illustration" on the thinking card. A mockup without
  a label is a fabrication.
- **Numbers are the hook and the proof.** Open with the biggest number
  (151,000,000 EXCHANGES, ~5–6%H, rolling up live), and close the
  argument with numbers that change (layer 24 vs layer 28). Every claim
  the video makes is either on a screenshot or on a labelled measurement
  — there is no unsupported number in the video.

## v23 cross-check (same creator, @speedy_devv)

v23 = "How did North Korea steal $6.3B?", 137.0 s. What is **identical**
in v20:

- **Clean white/black stages** alternating per act — the same two-stage
  system, flips as scene markers (v23: 8 flips; v20: 5 flips).
- **Kinetic type with the key word boxed** — the blue selection box with
  corner dots is the same device in both.
- **Real screenshots as the evidence layer** — v20: Anthropic report +
  Hugging Face model card; v23: FBI statement, Elliptic articles,
  Etherscan contract source. Same rule: the source is visible on screen.
- **Word-chip diagrams with curved arcs / number lines** — v20's
  "thicker line = matters more" arcs; v23's number line with ETH/USDT
  coins and the rolling counter.
- **3D device frame as the hero object** — v20: coral Claude/API device;
  v23: black hardware signing machine (Binance diamond, IN/OUT slots,
  "signed 482,193" LCD).
- **Source/honesty footer habit** — v20: "measured on an open model ·
  Qwen3 0.6B"; v23: "Illustrative" / "Sample key, never a real one" /
  "Real withdrawals, sped up."

What is **different** in v20:

- **No presenter character** — v23 has a recurring 2D cartoon host
  (red shirt, green sunglasses) in nearly every shot; v20 has no host at
  all. The diagrams carry the video alone.
- **Research-paper explainer arc** (claim → method → measurement →
  implication) vs v23's crime/heist arc (question → breach → twist →
  reversal → reframe). v20's twist is a measurement (layer 24 vs layer
  28), not a plot twist.
- **The centrepiece is a static layer diagram, not a ticking number** —
  v20's longest idea is the per-layer bars; v23's is a 35-second rolling
  counter.
- **Faster and denser:** 110.7 s vs 137.0 s, with 6 scenes vs v23's 9
  acts — v20 packs a mechanism lesson, a training loop, and a
  layer-by-layer measurement into less time.
- **Footer instead of in-scene disclaimers:** v20 carries one persistent
  source footer through the whole black act; v23 labels each invented
  visual in-scene.

## How this report was made (manual fallback)

- `rea-video decompose` (full resolution, `--no-stems --workers 1`)
  logged "detected 10 shots" (11:36) and was then OOM-killed (exit 137)
  during shot forensics — 6 sibling decomposes + 4 Whisper jobs were
  running on the same 7.7 GB machine at the time.
- A second attempt on a 540×960 downscale (`source-540x960.mp4`, same
  duration/timing) logged "detected 10 shots" (13:00) and "packaging
  layer: subtitle timeline, 花字, stickers" (13:03), then was OOM-killed
  (exit 137) in the packaging/forensics stage; its only surviving
  artifact is `packaging/sticker_01.jpg` (a grey bar-chart fragment the
  tool's sticker detector grabbed — not a real sticker, not used in this
  report). No `breakdown.json` / `report.md` / `report.html` was ever
  written by the tool; `shots/` stayed empty.
- Added by this worker: `manual/frames/` (111 frames at 1 fps,
  540×960), `manual/audio16k.wav` (16 kHz mono), `manual/stage-analysis.py`
  + `stage-analysis.txt` (per-frame luminance + frame-diff jumps),
  `manual/audio-analysis.py` + `audio-analysis.txt` (RMS/onset/spectral
  analysis, reused from v23), `manual/audio-extra.py` +
  `audio-extra.txt` (centroid, onsets, silent windows, key estimate),
  `manual/measure-type.py` + `measure-type.txt` (pixel measurements of
  type heights), `manual/whisper_words.py` (faster-whisper small,
  word timestamps — still running at time of writing, PID 47691,
  CPU-starved; fold `manual/transcript.json` in when it lands),
  `storyboard.jpg` (12×10 contact sheet of all 111 frames), `shots/`
  (14 key frames), `stems/original.wav` (copy of the extracted audio),
  `packaging/timeline.json` (hand-built stage/act timeline),
  `breakdown.json` (manual, clearly labelled),
  `manual/full-2.jpg` / `full-40.jpg` / `full-72.jpg` / `full-95.jpg`
  (full-resolution detail frames).
- Frame note: `manual/frames/fNNN.jpg` is second NNN−1 (f001 = t=0).
  All times in this report are video seconds, corrected for that offset.
- No VLM, no paid services, no API keys used. The downscaled copy
  (`source-540x960.mp4`) was used only for the second decompose attempt;
  all manual measurements were made on frames from the original
  1080×1920 file.
