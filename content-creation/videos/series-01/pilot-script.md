# Pilot script — "ONE WRONG TAP" Day 1: "THE CALL"

Series 01 · Gate A material — script approval needed before any build.
Persona: `persona.md` · Arc: `series-arc.md` · Visual system: `visual-system.md`.

## Hooks (ig-reel, 3 formulas, scored with hookscore.py)

| Rank | Score | Verdict | Formula | Spoken line | On screen |
|---|---|---|---|---|---|
| 1 | **87.0** | STRONG | #2 Negative Command | "Don't share that OTP. Your bank never asks." | DON'T SHARE THE OTP |
| 2 | 51.2 | OK | #19 The Deadline | "Your account dies in two hours. Decide now." | 2 HOURS. ACCOUNT GONE |
| 3 | 30.0 | WEAK | #21 Mid-Sentence Start | "And then he asked for the OTP." | HE WANTS YOUR OTP |

**Shooting #1.** Top score 87.0 is well above the 50 threshold, so no extra
candidates were needed. It does the Saveo job — direct second-person command,
one concrete stake — and matches the swipe evidence: the top outlier in the
library ("You just stole $10 million", 84.4) is the same shape. It also
delivers the episode's lesson in the first two seconds, so even a viewer who
bounces has already heard the thing that saves them. #19 is the backup; #21
names no consequence, which is why it scored 30.

## The script (final, humanized — 120 words, ~43.6s)

```
Don't share that OTP. Your bank never asks.
It's 9:41 in the morning, and you've already lost ₹1,800.
A man calls. He says he's from your bank.
He knows your name, your bank, and your last transaction.
Your account dies in 2 hours, he says.
Unless you share the OTP.
Here's the rule. Your bank never asks for your OTP.
Not on a call. Not on SMS. Never.
An OTP is the key to your account, all ₹48,200 of it.
Share it, and you hand him the key to ₹48,200.
He's waiting, and the OTP is sitting right there on your screen.
The money is still yours.
Comment SHARE or CUT. The majority writes tomorrow.
Don't share that OTP.
```

## Timed beat sheet (beats.py, target 45s)

```
BEAT SHEET · 120 words · ~43.6s at 165 wpm · target 45.0s
  0:00.0   2.9s  HOOK    Don't share that OTP. Your bank never asks.
  0:02.9   4.0s          It's 9:41 in the morning, and you've already lost ₹1,800.
  0:06.9   3.3s          A man calls. He says he's from your bank.
  0:10.2   3.6s          He knows your name, your bank, and your last transaction.
  0:13.8   2.9s          Your account dies in 2 hours, he says.
  0:16.7   1.8s          Unless you share the OTP.
  0:18.6   3.6s  MID     Here's the rule. Your bank never asks for your OTP.
  0:22.2   2.9s          Not on a call. Not on SMS. Never.
  0:25.1   4.4s          An OTP is the key to your account, all ₹48,200 of it.
  0:29.4   3.6s          Share it, and you hand him the key to ₹48,200.
  0:33.1   4.4s          He's waiting, and the OTP is sitting right there on your screen.
  0:37.5   1.8s          The money is still yours.
  0:39.3   2.9s          Comment SHARE or CUT. The majority writes tomorrow.
  0:42.2   1.4s  CTA     Don't share that OTP.
```

- **Length is on target** (43.6s against 45.0s). Hook lands at 2.9s (under 3s).
- **Loop confirmed:** the last beat repeats "don't, otp, share" from the hook.
- **Beats 9 and 11 run 4.4s** (over the 4s flag). NOT split on purpose: both
  carry an internal visual change per the visual spec — beat 9 has the OTP
  digits morphing into a brass key and flying into the vault; beat 11 has
  the trembling finger, the keypad rising digit-by-digit and the Caller ID
  card. That is the skill's own prescribed fix for a >4s beat ("change what
  is on screen inside it"). A static frame is where people leave; these
  frames are not static.
- No "run of beats with nothing concrete" flag remains (fixed by the
  ₹48,200 in beats 9–10 and the "2 hours" digit in beat 5).

## On-screen text (separate list, with timings)

Timed to the beat sheet. Word-exact timings come from whisper after the VO
is recorded — every display lands exactly when the voice says the word, never
before (mandatory sync check at QA).

| Time | On screen | Notes |
|---|---|---|
| 0:00 | Series title `ONE WRONG TAP` + hook card `DON'T SHARE THE OTP` | Hook card up at frame 1. Series title small above it, Saveo-style. |
| 0:02.9 | HUD slides in: `BALANCE ₹48,200 · FROZEN ₹0 · DANGER 12%` + card `₹1,800 GONE` | The test debit. HUD stays on screen for the whole episode. |
| 0:06.9 | Caller ID card: `+91 98••• ••210` / `Unknown — Likely Fraud` | Never a real bank name or logo. |
| 0:10.2 | Red toothed waveform (the caller's "face") pulsing with the voice | Waveform grows teeth on the pressure phrases. |
| 0:13.8 | Deadline card: `2 HOURS` | |
| 0:16.7 | OTP keypad rising digit-by-digit | |
| 0:18.6 | Rule card: `YOUR BANK NEVER ASKS` | |
| 0:22.2 | `NOT ON A CALL. NOT ON SMS. NEVER.` | Three short cards or one card, word-timed. |
| 0:25.1 | 6 OTP digits lift off, morph into a brass key, fly into a vault padlock; `YOUR OTP IS THE KEY` | The rule visual. Key-turn = 3-frame black cut + lock click. |
| 0:29.4 | Vault slams shut; `₹48,200` on the vault door | |
| 0:33.1 | Phone-Face, OTP on screen, trembling finger-silhouette hovering | |
| 0:37.5 | Meter hold: `BALANCE ₹48,200 · FROZEN ₹0 · DANGER 12%` | |
| 0:39.3 | Vote card: `SHARE` (Cobalt) / `CUT` (Red) — `COMMENT SHARE OR CUT — THE MAJORITY DECIDES TOMORROW` | Holds to black. No transition out. |

Safe zones: HUD y 90–230, captions bottom 240px, vote buttons ≥300px tall,
right 230px clear. No "The Wrapper Economy" name. No source/credit text on
screen (credits in the description only).

## Humanizer (ig-human: humanize.py + detect.py)

- **0 machine artefacts removed, 0 structural tells flagged.** One em dash
  I introduced in an early draft was caught and fixed (— → ,).
- **Human score 75.8 PASS** — BURSTINESS 56.6 · SPECIFICITY 86.6 (6 concrete
  markers, 5.3 per 100 words) · SLOP DENSITY 100.0 · FINGERPRINT 100.0 ·
  VOICE 100.0. (Score history across fix rounds: 53.9 → 60.5 → 67.8 →
  73.1 → 75.8. Burstiness is the only check under 70 — a structural
  ceiling of the ≤4s VO beat format, not slop: every sentence is short
  because it has to be sayable in one beat.)
- Clean file == draft file (no changes needed on the final pass).

## Verified facts ledger (researcher, live sources, 2026-11-08)

Every real-world claim in this script, with its source. Story-internal
numbers (₹50,000, ₹1,800, 9:41 AM, 2 hours) are the fiction's own, like
Saveo's $10M — they are not claims about the real world.

| Claim in the script | Verified | Source |
|---|---|---|
| "Your bank never asks for your OTP" | YES — RBI: "banks and other payment systems operators never ask for details such as password, PIN, OTP, CVV number" | https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=49986 and https://rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=53185 |
| "Not on a call. Not on SMS. Never." | YES — same RBI wording (call, SMS, email, WhatsApp) | Same RBI releases |
| "An OTP is the key to your account" | YES — plain-language restatement of the RBI rule (OTP authorises the account) | Same RBI releases |
| 1930 helpline + cybercrime.gov.in (caption, not script) | YES — 1930 is the National Cyber Crime Helpline (I4C, MHA); cybercrime.gov.in is the National Cyber Crime Reporting Portal | Govt. of India Parliament reply (Ministry of Finance, 15 Dec 2025): https://sansad.in/getFile/lsapps/loksabhaquestions/annex/186/AU2481_5bIzKk.pdf |

**Do NOT claim (researcher's list):**
- Calling 1930 guarantees the money is frozen or recovered (it triggers a
  freeze attempt; only ~6% of fraud chargebacks were recovered, Apr–Sep 2025).
- "Banks never call you" — false. Banks do make service calls; what they
  never do is ask for OTP/PIN/password/CVV.
- "UPI PIN is only ever needed to send money" unqualified — a PIN can also
  be required for a balance enquiry; UPI Lite under ₹1,000 needs no PIN.
  Safe wording used in the series: "Entering your UPI PIN authorises money
  to leave your account — never to receive it."
- Any single settled "total lost to digital arrest" figure — use year-wise
  I4C figures only (e.g. 1,23,672 complaints, ~₹1,935 crore lost in 2024;
  Indian Express, 30 Oct 2026). Reserved for Day 6, not this pilot.

## Caption note (ig-caption next, after Gate A)

The script has ONE ask (the vote). The 1930 helpline and cybercrime.gov.in
go in the caption/description, not the script. Run `/ig-caption` on the
caption before posting — it must show the 125-character feed window and
pass the linter (hashtag cap 5).

## REEL READY

```
hook:       #2 Negative Command, scored 87.0 STRONG
length:     43.6s across 14 beats at 165 wpm
on-screen:  13 cards + persistent HUD
humanizer:  0 artefacts stripped, human score 75.8 PASS
caption:    run /ig-caption next (1930 + cybercrime.gov.in in caption)
```

Reply "yes" to log it, or tell me what to change.

## What is still missing for the build

1. **Gate A — Abhiram's approval of this script + hook.** Nothing builds
   before it.
2. **VO.** His voice for finals; Kokoro TTS (af_heart) as a listenable
   placeholder for the draft cut. Word timings from whisper after the VO
   lands; the storyboard locks to those timings.
3. **Assets.** Code-rendered components per `visual-system.md`:
   `<PhoneFace/>`, `<Hud/>`, `<ScamWaveform/>`, `<VoteCard/>`,
   `<KeyMorph/>`. No stock photos needed for the pilot — flat vector art.
4. **Storyboard (Gate B).** Shot plan exists in `visual-system.md`
   (section 5); it becomes a locked storyboard after VO timings.
5. **own-style.md still pending** from the breakdown coordinator (14/25
   breakdowns done when last checked; synthesis not yet written). NOT
   blocking: this pilot is built from the Saveo House breakdown + the v26
   storytelling flagship + the niche map, per the task brief.
6. **Account handle.** `@onewrongtap` is proposed in `persona.md`;
   needs his pick before anything is posted (nothing is posted in this job).
