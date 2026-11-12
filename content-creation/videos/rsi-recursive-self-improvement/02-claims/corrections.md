# RSI — Corrections to the raw thought (what his voice note / X reports got wrong)

Abhiram's provenance note (upload-46, 2026-11-09 ~11:03 IST): "Those are the reports that we actually got from X, so that might be to our knowledge." — i.e. the Gemini 4 material is X-SOURCED, not official. Every item below was re-checked against a primary/official source. Items that checked out stay as established facts; items that didn't are dropped.

## 1. "Gemini 4 Krypton" — RESOLVED: a checkpoint, not a launch (see §10)
- His image a01 is a "Gemini 4 Krypton" title card. No official source for a RELEASED model by that name exists (searched 2026-11-09).
- **Correction: Krypton is not a released model. The a01 card is NOT used in the video.** Per his lineup image (§10): Krypton is a **new checkpoint, nature unknown** ("let's see what it is") — presented exactly that way in the lineup beat, never as a confirmed model.
- Replacement visual for the hook: Google's OFFICIAL Gemini 4 Carbon key art (a04, downloaded from Google's blog CDN) — a faceted iridescent crystal with floating 4s. Same dark neural aesthetic, real provenance.

## 2. "20-day span" — CORRECTED to verified dates
- His phrasing: releases "in the span of 20 days". The verified dates: Kolibri Oct 3 → FLUX 3 Image Klein Oct 15 → Carbon Oct 28 = **25 days**. Argon GA Oct 13 → Carbon Oct 28 = **15 days** (Google: "launched two weeks ago").
- **Correction: the script says "in twenty-five days" and "fourteen days later", never "20 days".**

## 3. "Two models from Germany" — VERIFIED, names resolved
- His phrasing was vague ("another two models from Germany is getting up"). Resolved against official sources:
  - **Aleph Alpha Kolibri** — Oct 3, 2026, official Aleph Alpha blog + press release. 78.1B total MoE, ~3.46B active/token, Apache 2.0.
  - **Black Forest Labs FLUX 3 Image Klein** — Oct 15, 2026, official BFL press release. 5.6B open-weights image model, INT8 runs on 8GB VRAM.
- **Correction: both named in the script with their real dates. Not "two models from Germany" as a rumour — two named, officially announced releases.**

## 4. "Carbon performing over 5.5" — TRUE, with the honest catch
- Verified: Carbon #1 on Artificial Analysis Intelligence Index v5.0 at 59 vs Opus 5.5 at 58 (Google's official blog, Oct 28, 2026); leads 15 of 17 rows in Google's table.
- **Correction (must stay in the script): the win is real, the access is not.** Carbon is Fairwind-only — no public API, no date. And the scores are Google's own, run without guardrails, with unexplained gaps vs the source papers (SWE-sweep 9.6% vs paper's 4.7% best; SEC-bench Pro 88.2% vs paper's <40%). Rivals still win rows (Astra FrontierSWE 2, Opus OSWorld-2.1).

## 5. The benchmark table — VERIFIED, and upgraded to the official image
- The table he sent (a02) is a screenshot of **Google's own evaluation table** from the official Carbon blog post. Confirmed by opening the post: Image 1 in the post IS this table.
- **Correction: the video uses the OFFICIAL table image (a03, downloaded from Google's blog CDN, 1200×1009), not the X screenshot.** a02 is kept as the as-received copy. The table is shown as Google's own evidence card, with the honest-catch beat attached.

## 6. "Google stuck on 3.1 Pro / 3.5 Flash" — TRUE as narrative
- Verified: Gemini 3.5 Pro never shipped (FT: missed three deadlines). Rivals shipped through Sept–Oct 2026 while Google waited; Kavukcuoglu said in late Sept the launch would come "much earlier" than end of 2026.
- **Correction: script frames it as the mockery narrative ("Google was mocked for being stuck"), not as a technical claim about what Google had.**

## 7. His hook line — KEPT, framed as "what if"
- "What if a model that can outperform 5.5 can run locally on your newer device with 1 billion parameters or 4GB VRAM — that is the future we are going to head into in the next two years if we achieve RSI."
- **Correction: this is a HYPOTHETICAL, not a present fact.** No 1B-parameter model beating Opus 5.5 exists. The script opens with a compressed version ("What if the best AI in the world ran on your phone?") and the payoff beat carries the full 1B / 4GB vision, always under "what if" / "if we achieve RSI".
- Directional anchor (real): Kolibri runs 78B total with only ~3.5B awake per token; FLUX 3 Klein runs on 8GB consumer VRAM. Small-and-capable is the real trend — the 1B/4GB vision is the extrapolation, not the present.

## 8. "China achieving AGI" — NOT claimed
- From the earlier decode: his recurring thesis is China achieving AGI. **Nobody has AGI.** The script never says China (or anyone) has achieved AGI. What it says, verified: China open-sourced everything to bring AGI sooner (DeepSeek, Wuzhen Nov 3, 2026), and DeepSeek V4-Pro is open-weights under MIT licence.
- The AGI framing stays as "the race", never as "the trophy" — same correction as the China video.

## 10. The Google lineup beat (2026-11-09 ~11:14 IST) — Krypton RESOLVED
- His image (a03-google-lineup.jpg): "Google has best line-up ready — Gemini 4 Carbon (Argon successor) — Gemini 4 Hydrogen (new Flash tier) — Gemini 4 new Krypton checkpoint (let's see what it is)".
- **Krypton is a checkpoint, not a launch.** That resolves the earlier open question (D1). The script says exactly: "Krypton — a new checkpoint. Let's see what it is." — his hedge, verbatim in spirit. Never a confirmed or released model.
- **Hydrogen honesty note:** "new Flash tier" is leak-reported (X, Oct 27 + Nov 4), NOT officially announced — Google's API list has only Argon. It appears in Google's own benchmark table (AA Index 49), which is a Google-published reference, not an announcement. The beat shows the lineup image as its evidence card — the image is the report, on screen at the same moment as the claim. (C21.)
- The a01 Krypton title card stays UNUSED — it presents Krypton as a model, which contradicts the checkpoint framing.

## 9. Papers beat (upload-47, 2026-11-09 ~11:08 IST) — three REAL papers, one correction
- His order: include the research papers published by Tencent and Google related to RSI, in the content where we talk about that, with text-highlight on the paper titles.
- **Verified and in the script:**
  - **ReST** — "Reinforced Self-Training (ReST) for Language Modeling", Gulcehre et al., Google DeepMind, arXiv:2308.08998, Aug 22, 2023. A model training itself on its own best answers.
  - **AlphaEvolve** — "AlphaEvolve: A coding agent for scientific and algorithmic discovery", Novikov et al., Google DeepMind, arXiv:2506.13131, June 16, 2025 (announced May 14, 2025). 23% faster training kernel.
  - **Memory Beyond Recall** — "Memory Beyond Recall: A Dual-Process Cognitive Memory System for Self-Evolving LLM Agents", Fei et al., Tencent Hunyuan, arXiv:2606.09483, accepted at EMNLP 2026. Memory for agents that evolve themselves.
- **Correction: STaR is NOT Google's.** "STaR: Bootstrapping Reasoning With Reasoning" (Zelikman et al., 2022) is Stanford. It was a candidate in the brief; it is NOT in the video. (C17–C19.)
- Tencent's Hyra 2.0 loop and Hy4's "early-stage RSI loop" are vendor claims only (C20) — background, not in the voice.
