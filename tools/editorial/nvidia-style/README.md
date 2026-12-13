# The NVIDIA pilot, an editing reference for Muse

[Copy the standing prompt](PROMPT.md) · [Watch the 60-second study](preview.mp4) · [Read the voice track](script.json) · [Inspect the timings](NVIDIA.srt) · [View credits](credits.txt)

Use this direction across new Wrapper Economy documentaries, Shorts and Reels. Abhiram liked the first pilot and asked for fewer stock shots and room for a single sentence to carry a scene. V2 is a review example. It keeps the same script and mix. No production, scheduling or publication approval is implied.

**Before you add a layer, say what it helps a first-time viewer understand.** If you can remove it and the viewer still has the same information and feeling, remove it. Sometimes the strongest edit is to let the last shot breathe.

## Watch these decisions

| Time in V2 | What the viewer is thinking | What the editor does |
|---|---|---|
| 0:00–0:04 | How can something twice as fast lose by 19 hours? | Cut from the real chip to a timer. Hold the question. Skip the channel intro. |
| 0:04–0:06.40 | What job are we comparing? | One pulse moves through a schematic model. It replaces a generic server clip. |
| 0:06.40–0:12.47 | Why would I pick ten hours over five? | Keep both dials in the same frame. Give the viewer time to choose. |
| 0:12.47–0:14.10 | “Easy choice, right?” | Cut to one white line on black. Let the viewer supply an answer. Cut straight to the code. |
| 0:14.10–0:23.80 | What does this instruction do? | Isolate the call. Raise the cells it reserves. Introduce the name CUDA after the action makes sense. |
| 0:23.80–0:30 | What changes when we switch? | Put two names for the same operation together. Underline the shared part and then highlight what changed. Keep the comparison visible for both phrases. |
| 0:30–0:37.26 | Can't software translate it? | Show the relevant AMD guidance. Distinguish conversion from testing. The readable typeset excerpt has an explicit label. |
| 0:37.26–0:52.86 | Where did the 19 hours go? | Leave the orange setup cost in place and add runs. The example reaches 29 vs 10 hours, then 49 vs 50 by run five. |
| 0:52.86–0:56.20 | When is switching worth it? | Continue the same chart to 100 runs. The example gives 524 hours including setup vs 1,000 hours. One ruler serves both bars throughout. |
| 0:56.20–0:58.00 | “But if the deadline is tonight?” | Take the chart away. Hold the second question alone. |
| 0:58–1:00 | What would I choose? | Return to the named company on the answer. Leave a little room at the end. |

The timing example is hypothetical. Both sides do the same work. One side needs 10 hours per run. The other needs 24 hours once, then 5 per run. The H100 imagery identifies the subject. None of the times are measured GPU benchmarks. Never transfer these figures to another story as facts.

## How to choose the shot

1. **Words alone.** Use a short question, decision or turn the viewer should think about. Choose a complete, already approved phrase. If the line is crowded, keep the prior shot or isolate a shorter exact clause. No quota. A paragraph on black slows comprehension.
2. **Identity.** If someone needs to know who or what the narration means, show the real mark, product, place or a rights-cleared still of the named person. A generic office tells the viewer very little about a particular company.
3. **Evidence.** Show the relevant passage, code, filing or measurement. Crop for a phone. Give the eyes time to find the line, then highlight only the words that matter. Label a retypeset excerpt or illustration. Keep source links, attribution and usage notes with the project and the public credits.
4. **Mechanism.** Keep the viewer oriented. Change one variable, move a real part, show a dependency or let a cost accumulate. A two-dimensional chart is often enough. Choose Three.js when depth, separation, scale or occlusion explains something. Make the movement reveal the relationship. Use GSAP for reversible, frame-driven motion and HyperFrames or Remotion for assembly.
5. **Context.** License and inspect any faceless footage across the complete used interval. Ask what concrete information disappears if the shot goes. If nothing does, hold the evidence or give the words space. No random keyboards, racks, spinning objects, dramatic footage or camera shake to keep the screen busy.

For example, on a story about the cost of an AI answer, keep a price and actual cost aligned on the same scale. When the voice asks who covers the gap, hold a single question on black. Cut to the contract clause or funding evidence that answers it. If the source is missing, flag the gap. A plausible-looking graphic cannot fill it.

## One-line treatment

| Setting | 16:9 documentary | 9:16 Short or Reel |
|---|---|---|
| Frame | 1920 × 1080 at 30 fps | 1080 × 1920 at 30 fps |
| Safe center | 960, 540 | 501, 870 to clear the right rail and bottom controls |
| Maximum text width | 1,728 px | 858 px |
| Starting size | Inter 800, 98–119 px | Inter 800, 68–80 px for a short phrase |
| Other captions | Inter 800 at 40–48 px | Inter 800 at 64–76 px |

Cut cleanly to #000000. Center the #FFFFFF phrase. At 30 fps raise it 20 px into position over 7 frames with a fast start and gentle stop. Hold it motionless while the idea lands. Fade the text over the last 4 frames and cut to the consequence. Use at least 0.8 seconds of still time and extend for longer lines. Pick a shorter approved phrase if it will not fit comfortably. Do not speed up the speaker to fit an effect.

On that interval only, turn off all other imagery, watermarks, source footers, secondary captions, animating backgrounds and logo layers. Keep the complete optional subtitle track. Record the intended time range for black-frame review. Check the first and last frames for empty flashes. Leave the voice exposed. New sound effects should explain an action, such as a switch settling, or get out of the way. A sustained music bed can dip before a question. Never cover a consonant.

The pilot uses two such moments because it asks the viewer to make two decisions. On “Same request. Different command.” the viewer still needs to compare the code. That is where a text-only cut would weaken the story.

## Use the files

The small [review copy](preview.mp4) lets Muse study the edit without installing anything. Use the entire repo for a rebuild. Install Node 20 or newer, Python 3.12 and FFmpeg with ffprobe and libx264. In a fresh Python environment run the following from the repository root.

```sh
cd tools/editorial/nvidia-style
npm ci --ignore-scripts --no-audit --no-fund
python -m pip install -r requirements.txt
npm test
python render.py --stills
python render.py --size 960
python render.py --size 1920
```

The commands write contact sheets and 540p or 1080p MP4s under build/. Move an existing movie to a versioned location before rendering that size again. The renderer uses the bundled mix, captions, pictures and the [existing Inter font](../../../Video%20Production/Videos/batch-01-2026-12-11/assets/Inter-roman.ttf). Once dependencies are installed, the render needs no service, API key or account. The audio is the original mixed track. Re-record and align a new voice track on each new assignment.

- [focus.mjs](focus.mjs) provides a reusable GSAP motion sampler and an optional browser layer. [motion.mjs](motion.mjs) specifies the two intervals, their caption cue numbers and a Three.js camera that projects the training schematic. Its tests check seeking, visible endpoints, stable text holds and the projection.
- [film.py](film.py) draws the reference using Skia and OpenCV. [prepare.py](prepare.py) generates the type weights, surfaces and frame data. [render.py](render.py) assembles the picture, original AAC mix and accessible subtitles with FFmpeg. For a different topic reuse the components and editorial choices. Do not simply swap the proper nouns in this timeline.
- [The asset notes](ASSETS.md) describe provenance and purpose. Check the underlying claim, asset and permission again for each new use. The edit is a demonstration, separate from the active LF01 master.

### Use a focus line in another project

Import the module into a project with GSAP already installed. Load local Inter 800 first. Mount an empty element in an unscaled 1920 × 1080 or 1080 × 1920 composition, then let the existing render clock call the paint function on every seek. The end frame is exclusive. Turn off the normal burned captions and watermark only while the sampler returns a state.

```js
import { makeFocus, focusLayer } from './focus.mjs'

await document.fonts.load('800 106px "Inter"')
const start = 374
const end = 423
const sample = makeFocus(gsap, end - start)
const paint = focusLayer(document.querySelector('#focus'), 'Easy choice, right?')

function paintFrame(frame) {
  const state = sample(frame - start)
  paint(state)
  return state !== null
}
```

For vertical use pass `{portrait: true, fontSize: 72}` to focusLayer and choose a short enough phrase. In React, apply the sampler's opacity and translateY declaratively with the current frame. In HyperFrames use the composition's seek time. Avoid wall-clock timers and independently playing animations.

## Review before release

Record the exact VO, cue time, viewer question, shot choice, visible change, intended reading time, source, asset, caption lane and sound for each beat. Match the episode ID and existing approvals. Show a three-second motion proof with aligned sound first. For a documentary include the first minute and check that a new viewer can follow the first causal explanation. Preserve the [V4 checks](../../../Video%20Production/Videos/2026-slate/reference/TWE_VISUAL_QUALITY_FEEDBACK_SYSTEM_V4.md). The new stock and one-line directions take precedence over conflicting older recommendations.

Watch once muted, once audio-only and once at phone size. Can a new viewer name the decision, explain why it changed and recall the answer? Inspect all transitions for collisions, unintended empty frames, cut-off words, duplicated captions and unreadable evidence. Test numbers against the stated assumptions. Revise the affected shot before touching an approved script. Save the editable project, source register, timing, subtitles, review copy and release credits. Obtain Abhiram’s approval of the exact cut before scheduling.
