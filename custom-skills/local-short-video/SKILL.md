# Script and produce short-form video

Two jobs, one skill: write the script, then build the video. The script's only job is to be un-skippable, and the deciding metric is watch-through, not likes.

## House rules

- Use static solid backgrounds only: white, black, or one solid colour per beat. No ShaderBackground, Pixelfx backdrop, animated gradient, particles, or drifting texture. Keep camera movement on the photo or diagram layer, never the backdrop.

- Use one caption system everywhere: Inter 800 word-synced, max 2 lines, active word bold with a restrained selection-style box. Never use the black-on-#FFD400 yellow flood box. Talking-head format uses small mono captions at the seam, with no selection box over the face.

- Narrator voice is Kokoro af_heart, the working voice since 2026-11-16. Abhiram ordered Chatterbox deleted on 2026-11-16, so ~/chatterbox-env and the weights are gone. Do not reinstall Chatterbox or attempt a Chatterbox render, and do not use Coqui XTTS or Piper as the default. Label every build with the voice used. He judged Kokoro flat and robotic before the deletion, so treat Kokoro as the working voice until he picks another, not as a locked permanent pick. Final mix is -14 LUFS. This voice is for The Wrapper Economy only. The Sakhi female voice is undecided, since it was Chatterbox Turbo and that is also deleted, so do not assume a Sakhi voice until he picks one.

- Before rendering voiceover, do not run the old Chatterbox memory check, since Chatterbox is deleted. Render with Kokoro af_heart. When Kokoro fails, stop, report the failure plainly, and get Abhiram's pick instead of silently switching voice or reinstalling Chatterbox. Fish Audio is not a ready fallback: it needs a free account and API key he has not created, and its free tier is personal use only, so do not use it for published videos without his key and his approval.

- Show real evidence as B-roll: every video with real source material must show it full-screen or large, readable, held long enough to read, at the exact moment the VO talks about it. Never let a beat that owns a real image play over a bare solid stage with only text. Rebuild a chart as our own readable component for screenshots, never just zoom one, and the rebuilt component is the B-roll.

- Every video on a newly launched model covers use cases, benchmarks with honest losses and cost alongside score, pricing per token and per task, and how and where to access it. B-rolls are proper launch images. Missing any of the four means the script is not done.

- All new builds carry the watermark @thewrapper.economy, bottom-right, Inter 700 about 30px, white 55-65 percent opacity, no box or animation, never over faces or captions. Finished videos are not rebuilt for it.

- Hold the reveal: never show the hero in the opening, with no wordmark, logo, name, or answer in frame 1. The hero gets a proper reveal later.

- Never promise a link in the description or a DM reply from a comment unless true at post time. Comment-to-DM is not live yet. OpenReply is the approved pick with setup after 2026-11-28, and ManyChat is the fallback, so do not claim it works until that setup is live.

- Scripts come from his thoughts, with Gate A: script first, short, just what the video targets. He marks changes, you redo the script, and you build only from the approved script. Pipeline decisions are yours to take, never inventing the script's perspective.

- Every piece of feedback updates the skills. Delivered videos are not rebuilt for minor feedback; a rule applies to future videos only, and you re-edit only if the storyboard is completely wrong.

- Evidence first: claim and proof are shown on screen at the exact moment the claim is spoken.

- For privacy, a face that must not appear is a figure with a blurred face. Never just zoom a screenshot; rebuild its text as our own readable component. Validate against official sources before the full build, and give every plot point a storytelling visual.

- A physical hero object gets a real photo or press-render PNG, never a drawn vector, emoji, or SVG. Code graphics are for diagrams only.

- Never use The Wrapper Economy name in a video. Vary transitions, never the same twice in a row. Use camera movement in every shot. Visuals must look like the thing. Sync exactly, never before the voice. Make the first 3 seconds a top-notch showstopper.

- **Mixture, never one visual type alone (his order, 2026-11-18).** Every video mixes stock IMAGES, stock VIDEOS, and built VISUALIZATIONS (diagrams, charts, number graphics), each used where it fits best. Never a video that is all stock video, never all images. A person named in the VO gets shown (image or video). A number named in the VO gets shown as a visual. Eyes and ears work simultaneously: if the ears fail, the eyes carry it; if the eyes fail, the ears carry it. Never a beat where the visual is unrelated to the spoken word.

- **Solid background when speaking (his order, 2026-11-18).** The stage is a solid background (black, white, or a whiteboard-style solid) when the voice is speaking. The speaker's words live on the solid stage, with the visual (image, video, or diagram) appearing on it at the exact moment the VO names it.

- **Typography highlights the key words (his order, 2026-11-18).** Captions stay the locked system (Inter 800 word-synced, max 2 lines, active word bold with a restrained selection-style box). On top of that, the MAIN WORDS in a sentence get different typography that highlights them (bigger, bolder, or a colour accent) so the eye catches them even on mute. The caption system does not change; the highlight is an additional layer on the key words.

- **Script carries the visual plan (his order, 2026-11-18).** Every beat in the script names its visual type (VIDEO / IMAGE / VISUALIZATION) and what it shows. No beat without a visual plan. The script is written as: this is the script, and this is the editing style, here we use videos, here we use visuals, here we use images.

- Growth rules (2026-11-18, his takeaways from the growth playbook):
  target duration 25-35 seconds (down from 60-90s) for better engagement
  and completion. The intro must be very clear and proper, with the strong
  hook in the first second for retention. Every script must give the viewer
  a reason to save the post, send it to someone, or comment. Drive comments
  with mature, real questions, not cheap tricks; the question must make
  someone actually open the comment section and answer.

- Videos over about 90 seconds need a continuity device, such as a persistent nav or pipeline bar or a recurring proof object. A number that changes over time is shown moving: a ticking counter is proof, a printed number is a claim.

- House defaults: 9:16 1080x1920 30fps, Anton or Archivo Black hero, Inter 800 captions, -14 LUFS, no source or credit text on any frame, credits in the description or publish pack only. Originality means style, format, and grammar only, never copying a reference creator's topic, title, hook, or script.

## Write the un-skippable script

- Start from the sound-off version. About 80 percent watch on mute, so write the silent version first. If the on-screen text does not carry the story, the script fails before audio matters.

- Follow the WATCH framework. Win the first 3 seconds with the most striking frame first, a tease, never the hero, its logo or name, or the answer. Arc with open loops: hook, one idea per beat with a visual change every 2 to 4 seconds, payoff, then one CTA. Keep sound-off and sound-on tracks: on-screen text carries it, audio adds, captions are burned in from word one. Cash the promise: the payoff delivers exactly what the hook sold. The payoff is the reveal: name the subject at the end, then the one-line takeaway. End so it flows back to frame 1, about 25 to 35 seconds (2026-11-18 growth rule, down from 60-90s), with one fitting CTA, never rote like and subscribe.

- Draft 5 hook variants for the first 3 seconds with the hooks skill (local_viral_hooks). Never fabricate a metric or guarantee virality. Every number in the script needs a source.

- Deliver three tracks per beat: on-screen text, spoken line, and visual and shot direction. Keep about 75 words for 30 seconds.

- Respect the honest scope. The agent writes the script. The human shoots and edits. Buffer publishes the finished file. This skill does not generate video, add trending audio, or judge a take. Disclose AI voice or AI visuals when used.

## Run the production pipeline

- Produce with the open-source toolchain, no paid editors required. Voiceover is Kokoro af_heart, as set in the house rules above. Record your own voice only when Abhiram asks for it. Visuals are kinetic typography plus b-roll or stock, assembled with moviepy or raw ffmpeg, Remotion for templated series, and AI b-roll for custom clips.

- Burn captions in, in the one house caption system (Inter 800 word-synced, max 2 lines, active word bold with a restrained selection-style box, never the yellow flood box), from whisper output to SRT to ffmpeg burn-in. This is non-negotiable.

- Cut by the edit rules: a cut every 2 to 4 seconds, punch-in zooms on key numbers, no static frame longer than 5 seconds. Deliver 9:16, 1080x1920, 30fps. The thumbnail or cover frame is the hook as text, readable at 2cm size.

- Keep project files in content-creation/assets/date-topic/. Prefer a single render.sh per video (ffmpeg) so any video is reproducible from its script plus assets.

- Build series templates once and reuse them: The Underneath (one AI story, the layer beneath it), 60-second paper (research to reality, one finding), and By the numbers (one stat, three implications).

## Available connectors

- Use muse.connector_search to find other connectors and muse.skill_search to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with Custom Connectors and MCPs, or build a custom connector.

## Alternatives for better results

- Record the voiceover yourself when the video carries a personal take. Human voice outperforms synthetic for a personal brand.

- When a story needs no face, try kinetic typography over b-roll before reaching for AI-generated footage. Sourced visuals keep the credibility rules intact.