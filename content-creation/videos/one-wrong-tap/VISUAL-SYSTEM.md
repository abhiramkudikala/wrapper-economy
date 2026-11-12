# ONE WRONG TAP — Visual System Spec (v1)

**Format:** faceless flat comic-book vector art, 9:16, 1080×1920, 30fps, code-rendered (Remotion + GSAP). No real footage, no photos of people, no real bank logos, no creator/brand name on screen. Series title only.
**Premise:** second-person daily serial — the audience IS a young Indian whose phone is under attack by scammers. One real, checkable scam rule per episode. Ends on a binary vote.

## 1. THE PROTAGONIST — the Phone-Face

**Design:** the character has no head. Where the head would be is a **smartphone held upright at face height, screen facing camera** — a rounded-rectangle screen with a thick ink bezel and a small notch. The body is a flat **ink-black silhouette** (hoodie, shoulders, two hands holding the phone from below). No skin, no hair, no facial features, ever. Two shot modes:

- **70% — over-the-shoulder / POV:** we see the back of the ink silhouette + the phone in its hands, screen facing away from us toward the world. The audience looks *through* the character.
- **30% — front-facing Phone-Face:** the phone is the face, filling the upper third of frame, for reaction beats (the call, the OTP demand, the vote).

**What the screen-face shows — the face IS the UI (swap one `<PhoneFace screen={…}/>` component; no new drawing per expression):**

| Story state | Screen-face shows |
|---|---|
| Calm / idle | Lock screen: big clock, date, one notification dot |
| Curious / alert | Notification banner slides down |
| The call | Incoming-call UI: unknown number, green/red buttons |
| Panic (DANGER rising) | Screen tints red, battery icon drains, signal bars drop |
| Protected (FROZEN rising) | Blue padlock fills the screen, "LOCKED" |
| Critical (DANGER > 80%) | **Cracked glass** — white fracture lines spider across the screen; glow flickers |

**Why this beats a blank white head (Saveo):** the face is a *diegetic display* — every story beat (call, OTP, balance, lock) can be read on the face itself with zero extra exposition, expressions change by swapping one screen component in code, and the emotion is legible at thumbnail size (red = danger, blue lock = safe, crack = nearly lost).

## 2. PALETTE — daylight, not night-heist (4 hex, strict)

Saveo is dark teal night + pink neon + money green. Ours inverts it: **bright Indian daytime, danger in broad daylight.**

| Colour | Hex | Job |
|---|---|---|
| Paper Cream | `#FFF3D6` | Background for almost every shot — home, street, bus. Warm, flat, daytime. The anti-Saveo choice. |
| Ink | `#141414` | Outlines, body silhouette, all text, shadows. Every shape gets a 6–8px ink outline (comic-book rule). |
| Alert Red | `#E63B2E` | The scammer, DANGER %, anything draining or fake. Only red on screen = threat. |
| Cobalt | `#2563EB` | Protection + trust: FROZEN ₹, the lock, the real bank's safe state, the SHARE vote button. Blue = safe. |

No green anywhere (no money-green = no heist glamour). Money is Ink on Paper; only its *state* is coloured (red draining, blue frozen).

**Type:** Anton (numbers, titles, vote buttons — huge, condensed, all-caps) + Inter 800 (labels, captions). Captions: one short phrase at a time, word-synced.

## 3. THE METER (HUD) — BALANCE / FROZEN / DANGER

**Placement:** persistent top strip, inside the safe area (y ≈ 90–230px), three equal chips in one ink-outlined bar on Paper. Never bottom (captions live there). Present from the first frame after the hook — the audience must always know the stakes.

```
┌──────────────────────────────────────────────┐
│ BALANCE ₹48,200 │ FROZEN ₹0 🔒 │ DANGER 12% ▂▄▆ │
└──────────────────────────────────────────────┘
```

- **BALANCE ₹ (Ink, Anton 64px):** money left. Label Inter 800 22px above it.
- **FROZEN ₹ (Cobalt, Anton 64px):** money protected/locked. Small padlock icon left of the number.
- **DANGER % (Alert Red, Anton 64px):** how close the scammer is to emptying the account. Thin red bar under the number fills left→right with the %.

**How it animates (GSAP, word-timed — a value never moves before the voice says it):**
- **BALANCE drops:** number count-tweens down over 400ms, each ₹1,000 tick flashes red, chip shakes 4px twice, a red "−₹X" ghost floats up and fades.
- **FROZEN rises:** padlock icon snaps shut (scale 1→1.3→1, 200ms) with a metallic *click*, number count-tweens up in Cobalt, chip outline flashes Cobalt.
- **DANGER rises:** red bar fills with an ease-out tween + the whole strip pulses once; at ≥50% the % starts throbbing (scale 1.05 loop); at ≥80% the Phone-Face cracks (see §1) and the strip gains a red border.
- **Pilot start values:** BALANCE ₹48,200 · FROZEN ₹0 · DANGER 12%.

## 4. THE VILLAIN — a voice, never a person

The scammer has **no face, no body, no hands on screen**. He exists in three layers, all built from the phone:

1. **Caller ID card:** a full-screen incoming-call card — `+91 98••• ••210`, label `Unknown — Likely Fraud` in Alert Red, a generic shield icon that **glitches** (flickers, misspells "BANK" → "BNAK" for 2 frames) to show the spoof. Never a real bank name/logo.
2. **The waveform:** a jagged Alert Red audio waveform across the middle of the screen that pulses exactly with the voiceover syllables. When he lies or pressures ("share the OTP *now*"), the waveform grows **teeth/hooks** — sharp triangular spikes — for that phrase only, then relaxes. This is his "face": the audience learns to read the teeth.
3. **The shadow:** a long Ink shadow / thin black hand-shape reaching in from the phone's edge toward the BALANCE chip whenever DANGER rises — it never touches anything, it only *reaches*. At DANGER ≥80% the shadow's fingertips cross the chip border.

## 5. PILOT SHOT PLAN (~60s)

| Beat | On screen | Camera | Transition → next | SFX (one note) |
|---|---|---|---|---|
| **(a) Hook 0–2s** — showstopper | Extreme close-up of the Phone-Face: OTP digits **type themselves** on screen, one per 300ms, while the title slams in: `ONE TAP. ₹48,200 GONE.` HUD not yet visible. | **Crash push-in** — 1.6× zoom in 1.2s, slight overshoot + settle. | Hard cut + 2-frame red glitch flash. | Phone buzz + a single sharp *ding* as the 6th digit lands. |
| **(b) Stake 2–7s** | Pull-back reveals over-shoulder POV: silhouette + phone in a Paper-cream room, morning light. HUD slides in from top; BALANCE count-tweens ₹48,200 → ₹41,900 as a red "−₹6,300" ghost floats up; DANGER 12% → 34%. | **Slow dolly-out** (reveal the room) + 2° tilt up. | Match cut on the phone screen: the balance screen *becomes* the incoming-call screen. | Descending cash-register ticks, one per ₹1,000 lost. |
| **(c) The call + OTP demand 7–35s** | Front-facing Phone-Face fills frame: Caller ID card, red toothed waveform pulsing with the voice, OTP keypad rising from the bottom digit-by-digit as he demands it ("…just read me the 6 digits"). A finger-silhouette hovers over the keypad, trembling. | **Slow push-in + handheld micro-shake** (amplitude grows with each demand). | Screen-swipe: the whole frame slides left like a phone being swiped away, revealing the rule graphic underneath. | Ringtone that **distorts** (pitch drops a semitone) on the second ring — something is wrong with this call. |
| **(d) The rule 35–50s** — OTP = the key | Motion graphic that SHOWS it: the 6 OTP digits lift off the keypad, **morph into a brass key** (digits stretch, fuse, teeth form), the key flies into a padlock shaped like a bank vault door; it turns, the vault **slams shut**, text lands word-timed: `YOUR OTP IS THE KEY TO YOUR ACCOUNT.` | **Tracking shot following the key** left→right, then a fast orbit 90° around the vault as it locks. | Key-turn = hard cut to black for 3 frames + lock *click*, then fade up on the vote card. | Metallic key-turn + deep vault *clang*, then silence for one beat. |
| **(e) Vote card 50–60s** | Freeze frame: Phone-Face centre (blue padlock screen), HUD locked at final values, two huge buttons — **SHARE (Cobalt)** left, **CUT (Red)** right — with `COMMENT SHARE OR CUT — THE MAJORITY DECIDES TOMORROW` beneath. No new information after this. | **Static hold** with a very slow 1.05× push-in on the card only. | End card holds to black; no transition out. | Two-note sting (Cobalt note, then Red note) + heartbeat stops. |

**Transition rule:** never the same transition twice in a row — glitch cut, match cut, screen-swipe, key-turn black cut, static hold. Camera moves in *every* shot (push, dolly, shake, track, orbit, slow push).

## 6. WHAT WE DELIBERATELY DO NOT COPY from Saveo House

1. **Not the night-heist look.** No dark teal, no pink motel neon, no duffel bags of cash. Daylight Paper Cream, an ordinary Indian home/street, an ordinary phone. The threat is banal and daytime — that is the point.
2. **Not the criminal protagonist.** Saveo's hero *is* the thief and the fun is the loot. Our hero is the *target* and the fun is defence: the meter is money *kept*, not money stolen (FROZEN ₹ replaces BANKED loot; there is no CASH pile to admire).
3. **Not the American banking rules.** No $10,000 structuring / Form 8300 / bait-money serials. Every rule is Indian and checkable: banks never ask for OTP, UPI PIN, or CVV on a call; OTP = account key; unknown +91 numbers spoofing banks.
4. **Not the AI-cartoon render look.** Saveo is AI-generated animation with drifting character consistency. Ours is code-rendered flat vector (Remotion + GSAP): the Phone-Face, HUD, waveform and vote card are reusable SVG components, identical every episode, animatable frame-exactly to the voice.
5. **Not the glamourised stakes.** No "you stole $10M" fantasy, no leaderboard/Founder's Pass monetisation inside the story, no parallel cousin account. The stakes are a real person's real salary (₹48,200), and the reward for voting is the next episode proving the choice mattered — not a rank.

## Build notes (Remotion + GSAP)

- Components: `<PhoneFace screen={…}/>` · `<Hud balance frozen danger/>` · `<ScamWaveform teeth={bool}/>` · `<VoteCard share cut/>` · `<KeyMorph/>` (OTP digits → key, GSAP timeline).
- Every display is word-timed from whisper timings — nothing appears before the voice says it.
- Safe areas: HUD y 90–230, captions bottom 240px, vote buttons ≥ 300px tall (thumb-tappable in the thumbnail, readable at 360px wide).
