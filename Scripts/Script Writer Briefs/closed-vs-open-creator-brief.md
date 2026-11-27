# CLOSED vs OPEN — The Personal-Agent Wars
### Creator brief (share this with friends for feedback)

## What we're making
A "battle card" image plus two social posts (X + LinkedIn, going out Oct 1, 9:00 AM IST).
The image is a head-to-head: **closed personal AI agents on the left, open-source alternatives on the right**, with a VS badge in the middle. The argument in one line: *"Same tricks. Different owners."*

Every tile uses the project's **own official artwork or logo** — nothing AI-generated.

---

## The closed corner (left side, red)

1. **Meta Muse** — Meta's personal AI agent. Hit **No.1 on the App Store**. Meta itself admitted it was "heavily inspired" by OpenClaw — down to the config files. Fully managed: one-button setup, runs in Meta's Secure VM, keeps working after the app closes.
2. **xAI Grok Bot** — xAI's always-on bots.
3. **OpenAI Dots** — OpenAI's personal agents. Cute plush "dots" characters, approval-first interactions ("AI that asks first" is the whole pitch).

Common thread: you download an app, sign in, and it just works. The company runs everything.

## The open corner (right side, green)

1. **OpenClaw** (`openclaw/openclaw`) — the open-source project Meta's Muse was "heavily inspired" by. Runs on **your own hardware** — state, memory and credentials stay with you. MIT-licensed (license file verified).
2. **Hermes** (`NousResearch/hermes-agent`) — MIT. Supports multiple model providers, runs local or cloud.
3. **OpenMuse → nanoMuse** (`nano-muse/nanoMuse`) — approval-first agent. (Note: the old `OpenMuse` repo is archived; active development moved to `nanoMuse`.)
4. **Open Dots** (`Anil-matcha/open-dots`) — MIT, 4,700+ stars. An open clone of the Dots concept: self-hosted, pick your own model provider, local state. The README itself calls it an **early prototype** — honest, not hype.
5. **DeepSeek Harness** (`deepseek-ai/deepseek-harness`) — MIT. "Everything is a plugin." Also flagged by its own README as a **developer preview** — not production-ready.

Common thread: inspectable code, your hardware, your model choice, no subscription. But *you* are the ops team.

---

## Design thinking behind the image
- **Battle framing** (left vs right + VS badge): makes the viewer pick a side instantly — that's what drives replies and shares.
- **Color coding**: red = the giants, green = the open bench. Readable at thumbnail size.
- **Repo paths under every name**: so a curious viewer can go star/fork in 10 seconds. The image is a gateway to the open-source repos, not just a poster.
- **No generated filler**: every visual is the project's own logo or announcement art, credited at the bottom.

---

## The big question (the actual debate)
**Why do people use the closed models when strong open-source alternatives exist?**

The honest case for closed:
- Zero setup. Download, sign in, done — no servers, API keys, or terminal.
- Someone else handles security patches, uptime, and updates.
- Polished UX and prebuilt connectors.
- Big-company safety systems and approval flows out of the box.

The honest case for open:
- Your data stays on your hardware; the code is inspectable.
- No subscription; bring your own model/provider.
- Fork it, modify it, self-host it — nobody can take it away or change the terms.

The honest caveats (this is what keeps the post credible):
- Open source does **not** automatically mean secure, private, feature-equivalent, or production-ready.
- Several of these projects openly call themselves prototypes/previews.
- Self-hosting means **you** are the security team now.

---

## What I want from you
1. Does the closed-vs-open framing feel **true**, or oversimplified?
2. Which side are you actually on — and what's your **real** reason (not the ideological one)?
3. Is any project **missing** from either side?
4. Does the image read clearly at a glance? What would you change?
5. The core debate: why do people *pay* for closed when open exists — what do you think the real answer is?

---

## Sources
- Meta Muse announcement: https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/
- xAI Grok Bot: https://x.ai/bot
- OpenAI Dots: https://openai.com/index/introducing-dots/
- OpenClaw: https://github.com/openclaw/openclaw
- Hermes: https://github.com/NousResearch/hermes-agent
- nanoMuse: https://github.com/nano-muse/nanoMuse
- Open Dots: https://github.com/Anil-matcha/open-dots
- DeepSeek Harness: https://github.com/deepseek-ai/deepseek-harness
