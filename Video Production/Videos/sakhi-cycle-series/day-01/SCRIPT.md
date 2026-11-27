# Sakhi Cycle Series — Day 1 Script (Gate A re-check)

**Series:** 28 Days Inside Your Cycle — a daily 28-day series, one video per cycle day, told through one person's story.
**Character:** Anu (final name, per the owner's word — "Ananya to Anu"). Early 20s, Indian, second-year college student in Hyderabad. The viewer follows her 28 days; the narrator (Sakhi, the knowing older sister) explains what's happening in her body while she lives it.
**Day 1 topic:** The first day of menstruation — the uterus sheds its lining, prostaglandins make it squeeze, and that is why cramps hurt.
**Format:** 9:16, 1080×1920, 30 fps. **Runtime:** ~66 s (183 words narration, ~66.2 s at 165 wpm).
**Narrator:** female voice (she.explained style). Kokoro `af_heart` is the placeholder voice for the pilot; a real female voice is the plan for finals.
**Persona:** the knowing older sister — warm, sassy, second-person, "babe" register. Never a clinic, never a medical leaflet.
**One metaphor for the whole reel:** the uterus as a muscle doing a hard workout — squeezing, releasing, squeezing to push the old lining out. (Invented for this reel; not copied from femalebrief or she.explained.)
**Plain-words rule:** "prostaglandins" is introduced as "the messengers that tell your uterus to squeeze".
**Status:** GATE A RE-CHECK PENDING — the original script + hook were APPROVED by the owner at 18:47 IST; this revision reworks the script around the character Anu (his idea, after approval) and comes back for a quick re-check before any build. The hook is unchanged, the verified claims are unchanged, no video built or rendered. No storyboard until the re-check passes.

---

## Hook options (scored with hookscore.py)

| # | Formula | Spoken hook | On-screen | Score | Verdict |
|---|---|---|---|---|---|
| 1 | #16 Verbatim Question | "Why do your cramps hurt the most on day one?" | WHY DAY 1 HURTS MOST | 37.8 | WEAK |
| 2 | **#3 Nobody Tells You — RECOMMENDED, APPROVED** | **"Nobody tells you period pain isn't stomach pain."** | **NOT STOMACH PAIN** | **52.2** | **OK — approved by the owner at Gate A, unchanged in this revision** |
| 3 | #18 Cold Open Demo | "Watch your uterus squeeze — that's why day one hurts." | WATCH IT SQUEEZE | 37.8 | WEAK |

**Hook #2 is locked.** It was approved word-for-word; this revision does not touch it, so it was not re-scored. (Honest caveat carried over from Gate A: 52.2 is OK, not STRONG; specificity (15) was the weakest property on all three hooks. The owner approved it as-is.)

---

## Visual sourcing — per beat (visuals are the priority)

Every beat has a specific, strong visual. No beat is just text on screen. Two sources, split by what each does best:

- **CODE-BUILT (Remotion/GSAP motion graphics)** — the medical diagrams: uterus renders, messenger dots, blood-flow pinch, measuring cup, stat chips, teaser cards. Precise, repeatable, on-brand, timed exactly to the voice.
- **GENERATED VIDEO (Google Flow)** — Anu's lived moments: waking up, sitting up with chai, stretching as the cramp eases. Warm, human, cinematic — the part code can't do well. Faceless, shot from behind, same look every time (one consistent character prompt: long dark hair tied back, pink code, morning light, Hyderabad bedroom).
- **The owner connects Google Flow (free tier) at build time.** Nothing to do about Flow now — this doc just flags where it fits, so the build phase knows. Each beat below names its source.

| Beat | Visual | Source |
|---|---|---|
| 1 — Hook | Anu's morning in bed (Flow) → glossy 3D uterus squeezing (code) | GENERATED VIDEO + CODE |
| 2 — Myth-bust | Grey stomach outline fades, pink uterus stays (code); Anu's hand on her belly (Flow insert) | CODE (+ Flow insert) |
| 3 — Metaphor | Uterus as working muscle: clench → release → clench, lining peeling | CODE |
| 4 — Messengers | Gold messenger dots stream in, tap the uterus, squeezes fire; `♥ 48 HOURS — PEAK` chip | CODE |
| 5 — Blood supply | Blood-flow lines pinch shut on the squeeze, maroon flash at the cramp; `♥ 400 mmHg` chip | CODE |
| 6 — How much blood | Gold measuring cup + spoons; `♥ 30–40 mL` chip (optional Flow insert: Anu with chai) | CODE (+ optional Flow insert) |
| 7 — Self-check | Faceless abdomen outline, pulsing gold ring where to press | CODE |
| 8 — Validation | Anu sits up and stretches in morning light (Flow) + hero uterus resting, glow steady (code) | GENERATED VIDEO + CODE |
| 9 — Tease | Day 2 teaser card, gold `DAY 2` label + rising flow-wave graphic | CODE |

---

## Full script — beat by beat

Visual system throughout: plum stage `#1D0D17` with soft pink bokeh dust drifting in every shot; HER pink `#D05090` / rose `#B03070` with glow; gold `#E9B949` small-caps labels and gold-outline stat chips for every number; karaoke captions top-centre with the selection-box style (active word bold white in a thin light blue-grey rounded rectangle with 4 corner handles, rest medium grey, max 2 lines, ~32 chars/line); morphs/dissolves only, zero hard cuts; slow push-in/drift in every scene, scene changes on sentence boundaries. The visual IS the explanation. No brand name in the video, no on-screen source, no app mention in the script. Timings at 165 wpm (2.75 words/s).

### Beat 1 — Hook (0:00–0:03)

**Spoken line:**
> "Nobody tells you period pain isn't stomach pain."

**On-screen text (karaoke caption):**
> Nobody tells you period
> pain isn't stomach pain.

**Visual direction:** Open on Anu — faceless, seen from behind, curled around a hot water bottle in bed, morning light, her phone alarm still glowing 6:30, chai going cold on the bedside table. The camera drifts from her to the glossy 3D uterus render centre-frame, already squeezing gently as the hook lands. A small gold label reads `DAY 1`. [GENERATED VIDEO (Flow) for Anu's morning → CODE-BUILT for the uterus render.]

### Beat 2 — Myth-bust (0:03–0:09)

**Spoken line:**
> "Anu woke up to a cramp this morning — not her stomach. Her uterus, doing its job."

**On-screen text (karaoke caption):**
> Anu woke up to a cramp
> this morning — not her
> stomach. Her uterus,
> doing its job.

**Visual direction:** The uterus render morphs: a dull grey stomach outline fades out to the side while the pink uterus stays centre and brightens — the wrong suspect dismissed, the real one kept. Brief insert of Anu's hand pressed to her belly. Dissolve only, no cut. [CODE-BUILT diagram + short GENERATED VIDEO (Flow) insert.]

### Beat 3 — Central metaphor (0:09–0:15)

**Spoken line:**
> "Her uterus is a muscle in a hard workout — squeezing, releasing, squeezing to push the old lining out."

**On-screen text (karaoke caption):**
> Her uterus is a muscle
> in a hard workout —
> squeezing, releasing, squeezing
> to push the old lining out.

**Visual direction:** The metaphor, made literal: the uterus is drawn as a working muscle — it clenches tight (pink deepens, glow pulses), releases, clenches again. With each squeeze, a thin layer of lining peels away from the inner wall and drifts down like shedding skin. Gold label with a thin leader line: `UTERUS — A MUSCLE AT WORK`. This is the image the whole reel keeps returning to. (Long beat, 6.5 s — the visual changes inside it: clench → release → clench → lining peel, so the frame never sits still.) [CODE-BUILT — the hero metaphor must be exact and repeatable.]

### Beat 4 — Evidence 1: the messengers (0:15–0:23)

**Spoken line:**
> "Tiny messengers called prostaglandins tell her uterus to squeeze — they peak in the first 48 hours, so day one squeezes hardest."

**On-screen text (karaoke caption):**
> Tiny messengers called
> prostaglandins tell her
> uterus to squeeze —
> they peak in the first
> 48 hours, so day one
> squeezes hardest.

**Visual direction:** Tiny gold messenger dots stream toward the uterus and tap it; each tap triggers a squeeze. The squeezes are visibly strongest at the start, then ease slightly. Gold stat chip pops in exactly when the voice says the number: `♥ 48 HOURS — PEAK`. (Long beat, 7.6 s — the visual changes inside it: dots arrive → taps → squeezes → chip pop on "48 hours".) [CODE-BUILT.] [c1]

### Beat 5 — Evidence 2: the squeeze cuts the blood supply (0:23–0:35)

**Spoken line:**
> "Each squeeze is so strong it pinches off its blood supply. In bad cramps, that pressure can top 400 — about twenty times its resting level. No flow, no oxygen — that moment is the cramp."

**On-screen text (karaoke caption):**
> Each squeeze is so strong
> it pinches off its
> blood supply.
> In bad cramps, that pressure
> can top 400 — about twenty
> times its resting level.
> No flow, no oxygen —
> that moment is the cramp.

**Visual direction:** Close on the squeezing muscle: pink blood-flow lines feeding the uterus wall visibly pinch shut as it clenches, then reopen as it releases. The muscle flashes a deeper maroon at the pinch — the cramp, shown, not described. Gold stat chip pops in exactly when the voice says the number: `♥ 400 mmHg`. (Three spoken lines inside one beat, 4.4 s + 5.1 s + 2.9 s — the visual changes with each line: pinch → pressure flash → reopen.) [CODE-BUILT.] [c7]

### Beat 6 — Evidence 3: how much blood, really (0:35–0:42)

**Spoken line:**
> "All that shedding? Just about 30 to 40 millilitres of blood for the whole period — two to three tablespoons."

**On-screen text (karaoke caption):**
> All that shedding?
> Just 30 to 40 millilitres
> of blood for the whole period —
> two to three tablespoons.

**Visual direction:** The shed lining dissolves into a small gold measuring visual: a tiny cup filling to a low mark beside two to three small gold spoons. The point is scale — it looks like a lot, it measures as a little. Gold stat chip pops in with the number: `♥ 30–40 mL`. (Optional Flow insert: Anu sitting up with her chai, looking relieved — only if it doesn't crowd the scale visual.) [CODE-BUILT; optional GENERATED VIDEO (Flow) insert.] [c2] [c3]

### Beat 7 — Interactive self-check (~60%, 0:42–0:47)

**Spoken line:**
> "Quick check, babe — press your lower belly. That tight ache? That's the muscle, mid-workout."

**On-screen text (karaoke caption):**
> Quick check, babe —
> press your lower belly.
> That tight ache?
> That's the muscle, mid-workout.

**Visual direction:** Morph to a simple faceless lower-abdomen outline in soft pink on the plum stage; a pulsing gold ring marks where to press. The uterus muscle inside keeps its slow squeeze rhythm. The viewer tests it on her own body, right now. [CODE-BUILT.]

### Beat 8 — Validation payoff (~85%, 0:47–0:55)

**Spoken line:**
> "Anu's not being dramatic — and neither are you. Her body isn't broken. It's a muscle doing a hard workout, on schedule."

**On-screen text (karaoke caption):**
> Anu's not being dramatic —
> and neither are you.
> Her body isn't broken.
> It's a muscle doing a hard
> workout, on schedule.

**Visual direction:** Anu sits up in bed and stretches, morning light across the room, the cramp easing off her face (still faceless — back of her head, shoulders dropping as she breathes out). Cut — by morph, not a hard cut — to the hero uterus render from Beat 3, now resting between squeezes, glow soft and steady. Same muscle, same metaphor, restated. This is the emotional payoff: her body is working, not broken. [GENERATED VIDEO (Flow) for Anu + CODE-BUILT for the uterus restate.]

### Beat 9 — Sign-off + next-day tease (0:55–1:06, final spoken line is the tease)

**Spoken line:**
> "She explains your body one day at a time. Follow — tomorrow, Anu wakes up to Day 2: the lining keeps shedding, her flow at its heaviest, her first hormone shift under way."

**On-screen text (karaoke caption):**
> She explains your body
> one day at a time.
> Follow — tomorrow, Anu
> wakes up to Day 2:
> the lining keeps shedding,
> her flow at its heaviest,
> her first hormone shift
> under way.

**Visual direction:** The uterus visual morphs into a simple Day 2 teaser card on the plum stage: a gold `DAY 2` label with a rising flow-wave graphic underneath, still drifting, still no hard cut. The tease is the last thing heard and the last thing seen. (The tease is one long line, 11.6 s — the card morphs in mid-line, between "heaviest" and "first hormone shift".) [CODE-BUILT.] [c4] [c5]

---

## Full narration (read-through, 183 words)

> Nobody tells you period pain isn't stomach pain.
>
> Anu woke up to a cramp this morning — not her stomach. Her uterus, doing its job.
>
> Her uterus is a muscle in a hard workout — squeezing, releasing, squeezing to push the old lining out.
>
> Tiny messengers called prostaglandins tell her uterus to squeeze — they peak in the first 48 hours, so day one squeezes hardest.
>
> Each squeeze is so strong it pinches off its blood supply. In bad cramps, that pressure can top 400 — about twenty times its resting level. No flow, no oxygen — that moment is the cramp.
>
> All that shedding? Just about 30 to 40 millilitres of blood for the whole period — two to three tablespoons.
>
> Quick check, babe — press your lower belly. That tight ache? That's the muscle, mid-workout.
>
> Anu's not being dramatic — and neither are you. Her body isn't broken. It's a muscle doing a hard workout, on schedule.
>
> She explains your body one day at a time. Follow — tomorrow, Anu wakes up to Day 2: the lining keeps shedding, her flow at its heaviest, her first hormone shift under way.

---

## Caption (re-linted — caption.py, see receipt below)

> Nobody tells you period pain isn't stomach pain 🩸
>
> Meet Anu. She woke up to a cramp this morning — and it isn't her stomach acting up. It's her uterus doing its job: a muscle in a hard workout, squeezing to push the old lining out. Tiny messengers called prostaglandins tell it to squeeze, and they peak in the first 48 hours, so day one squeezes hardest. All that shedding? About 30–40 mL of blood for the whole period.
>
> Anu's not being dramatic — and neither are you. Her body isn't broken. That's a menstrual cycle, working exactly on schedule. 💗
>
> Quick one: do your period cramps peak on day 1 or day 2? Tell her in the comments 👇
>
> She explains your body, one day at a time. Follow for Day 2 — tomorrow, Anu wakes up to her heaviest day.
>
> ⚠️ Severe pain that stops your day is worth talking to a doctor about.
>
> #womenshealth #Sakhi #periodcramps #menstrualhealth

**Lint receipt (caption.py, run on the revised caption):** VERDICT **READY** — 866/2200 chars · first line 49 chars, lands whole · HOOK IS CONCRETE (2 numbers/names in the visible window — the hook + Anu) · 4 hashtags · tags below the fold · 1 ask (follow) · 5 emoji, 0.6/100 chars · search terms 2/2 ("period cramps", "menstrual cycle"). No WARNs — the original's "no number in the visible window" warning is gone, because the hook names Anu. One source per reel goes in the pinned comment after build (never on screen).

**Caption formula check:** hook line + emoji ✓ · myth-bust + mechanism + one number (48 hours / 30–40 mL) ✓ · validation punchline in second person ✓ · personal-data question CTA (day 1 vs day 2) ✓ · fixed third-person sign-off + follow ✓ · hashtags: #womenshealth + channel tag + 1–2 topic tags ✓ · safety line ✓.

**Note:** the channel tag is written as `#Sakhi` — confirm the channel's actual handle/tag before posting.

---

## Verification appendix (claim-verifier — full ledger in claims.json)

**No new claims in this revision.** The character framing adds no factual claims — Anu's morning (waking to a cramp at 6:30, chai going cold, hot water bottle) is narrative staging, not a claim. The tease wording changed only by pronoun ("your flow" → "her flow"); the verified facts are identical. The hook is unchanged. Nothing was re-verified because nothing new was asserted — the appendix below is carried over verbatim from Gate A.

| ID | Claim | Status | Final wording | Sources |
|---|---|---|---|---|
| c1 | Prostaglandin levels and cramp pain highest in the first 48 hours | verified | As written | Cleveland Clinic (T1); Family Doctor NZ (T2); McCance & Huether textbook (T3) |
| c2 | Average menstrual blood loss about 30–40 mL per period | verified | As written, keep "about" | FIGO 2018 via CloudNine (T2); Hallberg 1966 via MenstruMatters (T3); NHS 20–90 mL range (T1) — average sits inside the range, no contradiction |
| c3 | 30–40 mL ≈ 2–3 tablespoons (1 tbsp ≈ 15 mL) | verified | As written, qualifier "roughly" | Jubilance (T3); UnitCalcTools (T3) |
| c4 | Flow peaks on Day 2 (tease) | **partly — corrected** | "her flow at its heaviest" (NHS: heaviest in the first two days, not Day 2 specifically) | NHS Inform (T1); NHS Wales (T1) |
| c5 | First hormone shift begins around Day 2 (tease) | **partly — corrected** | "her first hormone shift under way" (FSH rise begins a median of 4 days before menses) | PubMed 15471927 (T1); Oncohema Key (T2) |
| c6 | 50–90% of people who menstruate get cramps (bible Day 1 row, not in script) | verified | As written | BMJ 2006 (T1); Wikipedia/Dysmenorrhea (T3) |
| c7 | Intrauterine pressure can exceed 400 mmHg in severe cramps vs ~20 mmHg resting | verified (optional, added) | "that pressure can top 400 — about twenty times its resting level" | Beckmann & Ling's Obstetrics and Gynecology (T1); Rev Bras Ginecol Obstet 2020 (T1) |

**Gate result (carried over):** nothing contradicted or unverified — nothing had to be cut. c1, c2, c3, c6 ship as written; c4 and c5 ship only with the corrected tease wording above (both in Beat 9). Full ledger: `day-01/claims.json`; corrections: `day-01/corrections.md`.

---

## Beat-sheet flags — considered deviations (beats.py run on the revised script: 66.2 s against 66.0 s target — on target)

beats.py is built for 15–45 s reels with a cut every 2–4 s. This niche is measured at 56–85 s with ~5 s scenes (12 scenes/reel in the references). Where the tool flags conflict with the niche skill's measured format, the niche skill governs — each deviation is recorded here, not silently ignored:

- **Long beats (6.5 s, 7.6 s, 12.4 s, 6.5 s, 11.6 s):** the visual changes inside the beat (messenger dots arriving → taps → squeezes → chip pop; clench → release → lining peel; card morph mid-tease), so no frame sits still. The storyboard must show the internal visual change for each long beat.
- **No number/name in Beats 1–3:** the niche's hooks are question/myth-bust hooks; the first concrete number lands at 0:15 (48 HOURS chip), then 0:27 (400 mmHg), then 0:35 (30–40 mL). The visual is concrete from frame 1 (Anu in bed + uterus squeezing + `DAY 1` gold label).
- **No loop (last beat shares no word with the hook):** by design — the retention mechanic in this series is the next-day tease, not a replay word echo. The tease names what happens to Anu tomorrow; the loop is Day 2, not a replay.
- **Beats 7–8 (self-check + validation) have nothing concrete:** these are emotional beats by design (the validation payoff is the reason women share and tag friends); the numbers already landed in Beats 4–6.

---

## Production notes

- **Gates:** Gate A re-check (this revised script + unchanged hook) needs his approval before any storyboard or build. After the re-check: storyboard-builder (12 scenes, ~5 s each) → Gate B → build → video-qa-gate.
- **Visual sourcing at build:** Anu's lived moments (Beats 1, 2 insert, 6 optional insert, 8) are generated video — Google Flow, which the owner connects at build time (free tier). One consistent character prompt for Anu across all generations (long dark hair tied back, pink code, faceless/from behind, morning light). Medical diagrams (Beats 2–7, 9) are code-built Remotion/GSAP motion graphics on the plum stage. The two sources composite on the same stage — Flow clips are the "outside" (Anu's life), code is the "inside" (her body).
- **Audio:** beatless ambient pad bed, well under the voice; no SFX spikes, no ding-on-every-entrance (this niche is quiet). Master −14 LUFS.
- **Captions:** word-timed from whisper timings only, never beat-timed, never before the voice. Selection box lands exactly on the spoken word. If the VO is re-recorded, regenerate `words.json`.
- **Rules honoured:** scripts never mention the app; no brand name in the video; no source text on screen; safety line in the caption, never a diagnosis; one metaphor for the whole reel; prostaglandins introduced in plain words; every beat has a specific strong visual, none is text-only.
- **Series bible:** `../SERIES-BIBLE.md` — the 28-day map (now Anu's story day by day), the character section, cadence (daily, batch-created Sundays), end-card tease format, fixed sign-off, hashtag set. Day 1 is the pilot; Days 2–28 are built only after the owner approves the Day 1 finished video.
