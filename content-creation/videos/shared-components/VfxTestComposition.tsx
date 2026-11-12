// VfxTestComposition — smoke-test composition proving the VFX shared
// components render in Remotion's headless chrome-headless-shell.
// NOT a video deliverable: a GLSL aurora shader background
// (ShaderBackground) + a pixelfx firework burst (PixelfxEffect) at frame 45
// (t = 1.5 s, mid-burst), plus a plain label. Render one still with:
//   npx remotion still VfxTest <out.png> --frames=45
// then inspect the PNG: aurora bands behind, magenta/gold firework stars
// in the middle, label at the bottom. If the shader is black, WebGL2 is
// down (check the shader-skills skill); if the firework is missing, the
// pixelfx import path is wrong.

import React from "react";
import { AbsoluteFill, Composition } from "remotion";
// @ts-ignore — pixelfx ships plain ESM JS, no types.
import * as fireworkBurst from "../../../tools/pixelfx/src/fx/explosions/firework-burst.js";
import { PixelfxEffect } from "./PixelfxEffect";
import { ShaderBackground } from "./ShaderBackground";

const VfxTest: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#05070f" }}>
      <ShaderBackground />
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* firework-burst native size is 240x248; CSS width 900 keeps the
            pixel-art chunk visible without filling the frame. */}
        <PixelfxEffect effect={fireworkBurst} width={900} startFrame={0} />
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          justifyContent: "flex-end",
          alignItems: "center",
          paddingBottom: 220,
        }}
      >
        <div
          style={{
            fontFamily: "sans-serif",
            fontWeight: 800,
            fontSize: 64,
            color: "#F5F5F2",
            backgroundColor: "rgba(0,0,0,0.55)",
            padding: "18px 36px",
            borderRadius: 16,
          }}
        >
          VFX SMOKE TEST — FRAME 45
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const VfxTestComposition: React.FC = () => {
  return (
    <Composition
      id="VfxTest"
      component={VfxTest}
      durationInFrames={90}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
