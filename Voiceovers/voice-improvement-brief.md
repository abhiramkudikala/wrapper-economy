# Voice improvement brief — assignable prompt for The Wrapper Economy

**Copy the prompt below and paste it to your agent. It is self-contained.**

---

## Task: Find and set up a human, non-robotic voice for The Wrapper Economy videos

### Background

- **Brand:** The Wrapper Economy, Instagram @thewrapper.economy. Daily 9:16 vertical videos (50–77 seconds) about AI — the models, the chips, the money, the infrastructure, and the economics underneath the AI boom.
- **Current voice:** Kokoro TTS, voice "af_heart." It is a free, local, lightweight text-to-speech model. It was only ever a placeholder for drafts. It sounds flat and robotic. The owner (Abhiram) wants to replace it with a voice that sounds very human, natural, and expressive — not robotic.
- **History:** The standing plan was "Abhiram voices finals himself," but that was never implemented. The open question is still: his own recorded voice, a clone of his voice, or a premium AI voice. This task settles it.
- **Active work:** A batch of 5 videos is currently being built (AI-steals-car-chips, Meta comeback, SpaceX/xAI, Oracle case study, China competitive model). The voice choice will apply to those videos and all future ones. Do not rebuild already-finished videos for a voice change unless Abhiram explicitly orders it.

### Goal

Research and recommend (and, where possible, set up) the best voice solution that sounds genuinely human, not robotic, for daily published videos. The voice must be good enough for public Instagram / X / LinkedIn publishing.

### What to research and compare

Compare these options on naturalness, cost, setup effort, commercial license, whether it sounds like Abhiram or a stranger, and daily effort from Abhiram:

1. **His own voice, recorded by him for each script.** Most human, most authentic, free. Costs his time daily (recording + retakes).
2. **Cloning his voice with ElevenLabs.** He records a few minutes of his voice once; every future video is generated in his cloned voice. Best balance of "sounds like him" and "no daily recording." Note: ElevenLabs voice cloning / TTS is deliberately NOT in the current skill stack — it needs Abhiram's explicit approval to add.
3. **A premium AI voice (ElevenLabs pre-made or library voice, not his).** The most human-sounding AI TTS available, expressive, no recording from him. Downside: it is a stranger's voice on his channel, not his.
4. **Other human-sounding TTS options.** Cartesia, OpenAI TTS, Google Cloud TTS, or any other strong neural TTS. Compare naturalness, expressiveness, cost, and commercial license.
5. **Hiring a voice actor.** Fully human and professional. Downside: cost per video and turnaround time, which hurts a daily posting rhythm.

### Constraints and rules (do not break these)

- **Commercial license is mandatory for published videos.** ElevenLabs free plan (10,000 credits/month) has NO commercial license — free-plan audio is only for internal tests and drafts, NOT for videos published on public accounts. A paid plan is required for anything that ships. The same rule applies to any other provider: verify the license before recommending it for published videos.
- **No ElevenLabs account or API key exists yet.** Do NOT create an account or a key on Abhiram's behalf — that is his call. Research the plans and costs, and present exactly what he needs to do.
- **Never paste an API key, password, or credential into a file, chat log, or repo.** If a key is needed, ask Abhiram to provide it through his secure flow.
- **The SBI Youth Ideathon rule ("only your own voice, no AI voices") applies ONLY to the SBI pitch video, NOT to The Wrapper Economy.** Do not confuse the two. For Wrapper Economy, an AI voice or a cloned voice is allowed if Abhiram approves it.
- **Do NOT change the video pipeline or the permanent video rules** (hold the reveal, static minimal backgrounds, one locked caption system, sync exact to the voice, @thewrapper.economy watermark, no brand name in a video, claim → proof on screen). This task is voice only.
- **Do NOT post, schedule, or publish anything.** Research and setup only.
- **Do NOT rebuild finished videos for a voice change** unless Abhiram explicitly orders it.

### Deliverables

1. **A comparison table** of the options: naturalness, cost per month (for ~1 video/day), setup effort, commercial license (yes/no), sounds like Abhiram or a stranger, daily effort from Abhiram.
2. **A clear recommendation** (which option, and why), with the exact costs and the exact setup steps Abhiram needs to take (account creation, plan, key, sample recording if cloning).
3. **A test, if possible without an account:** if a free or local option can be tested (e.g., a different Kokoro voice, or a provider demo), test it and report honestly how it sounds versus the current af_heart. Do not claim a voice sounds human unless you actually listened to it.
4. **A short sample:** render the same short script in the recommended voice, if setup allows — or state plainly what is blocked and what Abhiram needs to provide. (Use the car-chips video hook as the sample text: "What if the AI race starts making your next car more expensive — or harder to manufacture?")
5. **Build-team instructions:** the exact instructions for the video build team on how to use the new voice (provider, model, voice ID or name, settings such as stability/similarity/style, file format, and the loudness target of −14 LUFS).

### What to ask Abhiram (do not guess these)

- Whether he is willing to record his voice (for recording each script, or once for cloning).
- Whether he approves adding voice cloning / TTS to the ElevenLabs skill (it is currently excluded).
- Whether he will create the ElevenLabs account and paid plan himself, or wants a different provider.
- Which option he picks, if the recommendation is not clear-cut.

### Success criteria

Abhiram can read the comparison, pick an option, and the build team can implement it without further research. The recommended voice sounds clearly more human than the current Kokoro af_heart, and it is legal to publish on his public accounts.
