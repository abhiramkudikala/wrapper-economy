# V2 study materials

These are the assets used to reproduce the reference. Retain the attribution and adaptation terms in [credits.txt](credits.txt), also embedded in the full-resolution MP4. The named subjects, sources and sample numbers belong to this example only.

| Asset under assets/ | Time | Purpose and provenance |
|---|---|---|
| nv13.jpg, nv18.jpg, nv11.jpg | 0–4 s | H100 details for the opening question. Resized stills from Geekerwan 013, 018 and 011. CC BY 3.0. |
| nv1.jpg, nv8.jpg | 6.40–9.06 s and 18.78–23.80 s | Product identity and CUDA context. Geekerwan 001 and 008. CC BY 3.0. |
| headquarters.jpg | 58–60 s | Real NVIDIA campus for the answer. Wikimedia Commons, Coolcaesar. Photo adaptation under CC BY-SA 4.0. |
| nvidia.png, amd.png | Named company cues | Rasterized from the existing [NVIDIA](../../../Video%20Production/Videos/nvidia-future-after-huang/03-assets/logos/nvidia-eye-green.svg) and [AMD](../../../Video%20Production/Videos/nvidia-future-after-huang/03-assets/logos/amd.svg) marks. Editorial identification only. |
| mono.ttf | Code comparison | DM Mono Regular. See [font license](assets/DM-Mono-OFL.txt). Inter weights are produced from the [repository font](../../../Video%20Production/Videos/batch-01-2026-12-11/assets/Inter-roman.ttf) under [its license](../../../Video%20Production/Videos/batch-01-2026-12-11/assets/Inter-OFL.txt). |
| mix.m4a | Entire study | The pilot's 48 kHz stereo AAC mix. Synthetic Kokoro af_heart reading with original score and sound design. Use as a timing reference. |

The CUDA and HIP example is based on the [CUDA overview](https://developer.nvidia.com/cuda) and [AMD HIP porting guide](https://rocm.docs.amd.com/projects/HIP/en/latest/how-to/hip_porting_guide.html). The highlighted lines are typeset for reading. The test uses a schematic model and illustrative time arithmetic. It contains no generic stock footage. Do not present the hypothetical migration time as an AMD or NVIDIA claim.

The voice text is in script.json. The SRT uses readable numerals and carries all 28 cues, including both black-screen questions. The separate review proxy has compressed audio. The 1080p render preserves the original mix without re-encoding.

## Rebuild notes

Run the commands in README.md with the project in its original folder. The render reads the Inter font from the adjacent production tree. For an isolated copy, copy the same font and license and update the font path in prepare.py. Keep the supplied motion parameters and audio together when comparing versions. Project-specific photos and audio should be replaced when building a different story.
