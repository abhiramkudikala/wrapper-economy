# RSI — Recursive Self-Improvement — Script (Gate A draft)

- **Topic:** What RSI is, why people are afraid of it, how far we've got, who gets there first.
- **Thesis (Abhiram's):** Google was mocked for being stuck on Gemini 3.1 Pro / 3.5 Flash while everybody launched models. Now Google's release speed is unmatched — Argon, then Carbon 14 days later, beating Claude Opus 5.5 but locked behind Fairwind. Two German labs shipped in the same month. Maybe this is the sign of achieving RSI.
- **Hook:** his line, compressed (H1). The full 1B / 4GB vision lands in the payoff beat.
- **Length target:** ~60–70s, 150–180 words. Actual: see word count below (VO duration decides).
- **Style:** explainer-video first (concept, ELI5, diagram-first) + anatomy RSI-loop machine + shader/pixelfx killer visuals. Dark neural stage (see 04-design/style-spec.json).
- **Rules:** no invented facts — every number maps to a claim id in 02-claims/claims.json. Never "The Wrapper Economy". No source text on frames. His hook vision is framed as "what if" throughout, never as present fact. Nobody has AGI — the race, never the trophy.

## Full script (spoken lines only)

**BEAT 1 — HOOK (0–3s)**
> What if the best AI in the world ran on your phone?
— C16 (his vision, compressed). On screen: WHAT IF THE BEST AI RAN ON YOUR PHONE?

**BEAT 2 — DEFINITION**
> An AI that improves itself — then improves faster, because it's smarter.
— C1. On screen: RECURSIVE SELF-IMPROVEMENT.

**BEAT 3 — ORIGIN / FEAR**
> In 1965, I.J. Good warned of an intelligence explosion — machines designing better machines, leaving humanity behind.
— C1. On screen: 1965 · INTELLIGENCE EXPLOSION.

**BEAT 4 — THE PAPERS (proof it started)**
> The labs published the receipts. DeepMind's ReST — a model training itself on its own best answers. AlphaEvolve — a kernel 23 percent faster. Tencent's Memory Beyond Recall — memory for agents that evolve themselves.
— C17, C18, C19. On screen: three paper cards, one per mention, marker-sweep highlight on each title at the exact moment the voice names it:
  - `Reinforced Self-Training (ReST)` — Google DeepMind, 2023
  - `AlphaEvolve` — Google DeepMind, 2025
  - `Memory Beyond Recall` — Tencent Hunyuan, EMNLP 2026

**BEAT 5 — SCALE**
> At Anthropic, Claude writes over 80 percent of their code. Solo work doubles every four months — four minutes, ninety minutes, twelve hours.
— C3, C4. On screen: 80% · 4 MIN → 1.5 HRS → 12 HRS.

**BEAT 6 — THE RACE (re-hook)**
> Google was laughed at. Then Argon — fourteen days later, Carbon. Number one, beating Claude. But you can't use it.
— C6, C7, C8, C15. On screen: 14 DAYS · #1 · INVITE-ONLY.

**BEAT 6b — THE LINEUP**
> The lineup is bigger than one model. Carbon follows Argon. Hydrogen, the new Flash tier. Krypton — a new checkpoint. Let's see what it is.
— C21. On screen: the lineup image itself (a03-google-lineup.jpg) as the evidence card, marker-sweep highlight on each line as the voice names it: `Carbon follows Argon` → `Hydrogen, the new Flash tier` → `Krypton — a new checkpoint`.

**BEAT 7 — GERMANY + CHINA**
> Not just America. In twenty-five days, two German labs shipped open models — China open-sourced its best models.
— C11, C12, C13, C14. On screen: 25 DAYS · 2 GERMAN LABS · OPEN SOURCE.

**BEAT 8 — HONEST CATCH**
> But those scores are Google's own, run without guardrails. Nobody has closed the loop yet.
— C9, C10, C3 (Anthropic's own line). On screen: GOOGLE'S OWN NUMBERS · NO GUARDRAILS. (Rivals still win rows — visible on the table card, C10.)

**BEAT 9 — PAYOFF (his vision, full)**
> What if the loop closes? A model better than the best — on your phone. One billion parameters. Four gigabytes. In two years — if we achieve RSI.
— C16. On screen: 1 BILLION PARAMETERS · 4GB.

**BEAT 10 — LOOP**
> What if the best AI alive ran on your phone?
— C16. Echo of the hook (one word from the hook: "phone").

## Word count
- **Actual: 215 words (python split), VO 76.60s** (Kokoro af_heart, re-rendered 2026-11-09 after fixes (a) 'a kernel 23 percent faster' and (b) 'China open-sourced its best models'; whisper timings 206 words, last end 76.32s, transcript ratio 0.958 — all diffs are whisper artifacts).
- Target was 150–180 words / 60–70s. The video ran long because two beats are Abhiram's explicit orders (papers beat, upload-47; lineup beat, ~11:14 IST) — the length is the content. 76.60s matches the longest delivered video (China, 76.10s). Trim candidate if he wants it shorter: Beat 3's Good quote or Beat 7's China clause (see storyboard gaps §8).

## Claims map (every number → claim id)
| Line | Claim |
|---|---|
| "best AI in the world ran on your phone" | C16 (hypothetical) |
| "recursive self-improvement" | C1 |
| "1965, I.J. Good… intelligence explosion" | C1 |
| "23 percent faster" (AlphaEvolve kernel) | C2, C18 |
| "DeepMind's ReST — a model training itself on its own best answers" | C17 |
| "Tencent's Memory Beyond Recall — memory for agents that evolve themselves" | C19 |
| "over 80 percent of their code" | C3 |
| "doubles every four months — four minutes, ninety minutes, twelve hours" | C4 |
| "laughed at" | C15 (narrative) |
| "Argon — fourteen days later, Carbon" | C6, C14 |
| "Number one, beating Claude" | C7 |
| "you can't use it" | C8 |
| "Carbon follows Argon" | C21 (T1 — official blog) |
| "Hydrogen, the new Flash tier" | C21 (X-report — leaks, not announced) |
| "Krypton — a new checkpoint. Let's see what it is." | C21 (X-report — his hedge, verbatim in spirit) |
| "In twenty-five days, two German labs shipped open models" | C11, C12, C14 |
| "China open-sourced its best models" | C13 |
| "Google's own, run without guardrails" | C9, C10 |
| "Rivals still win rows" (table card visual only, not spoken) | C10 |
| "Nobody has closed the loop yet" | C3 |
| "One billion parameters. Four gigabytes. The next two years — if we achieve RSI" | C16 (hypothetical) |

## What the script deliberately does NOT say
- Never "Gemini 4 Krypton" as a released model (D1 — resolved: it is a checkpoint, nature unknown, C21).
- Never "Hydrogen" as an announced/released model — it is leak-reported, shown via the lineup image, never confirmed (C21).
- Never "20 days" (D2 — corrected to 25 days / 14 days).
- Never "China achieved AGI" or "Google achieved RSI" — the loop is NOT closed (C3, C5).
- Never presents the benchmark table as independent verification — it is Google's own table (C7, C10).
- Never claims Carbon is publicly available (C8).
