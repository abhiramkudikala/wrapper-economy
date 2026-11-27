// PixelfxEffect — a pixelfx pixel-art effect as a deterministic Remotion component.
//
// Source: patch-gg/pixelfx (MIT), cloned at ~/workspace/tools/pixelfx.
// See ~/workspace/custom-skills/pixelfx/SKILL.md for the catalogue and usage.
//
// HOW IT WORKS
// pixelfx effects are pure JS: createFx(mod, opts) + fx.update(dt) + fx.draw(frame)
// + composite(frame, rgba, bg). They use a SEEDED RNG (Rng in src/core/math.js)
// and deterministic hash noise — zero Math.random / Date.now anywhere in src/ —
// so re-simulating from t=0 is bit-identical every render. Remotion renders
// frames out of order and in parallel, so we NEVER keep a running fx instance
// across frames: on every frame we create a fresh instance and step it
// frame-by-frame (dt = 1/30) from 0 to the current frame. That is the whole
// determinism contract. Cost is O(frame) steps per rendered frame, so for
// production videos longer than a few seconds, pre-render the effect once with
// `node tools/render.mjs <category>/<name> --sheet` and play the PNG sheet
// as image frames instead (see the pixelfx skill). This live component is for
// short bursts (≤ ~4 s), stills, and tests.
//
// PIXEL LOOK: the effect draws 1:1 in its native meta.size pixels (the
// painter has no scale — effects are authored in native px). The buffer is
// exactly native size and CSS scales it up with image-rendering: pixelated.
// That chunky pixel look is the point — do not smooth it.

import React, { useEffect, useMemo, useRef } from "react";
import { continueRender, delayRender, useCurrentFrame, useVideoConfig } from "remotion";

// @ts-expect-error — pixelfx ships plain ESM JS, no types.
import { clearFrame, composite, createFrame, createFx } from "../../../../../tools/pixelfx/src/core/index.js";

export type PixelfxModule = {
  meta?: { size?: [number, number]; duration?: number; loop?: boolean; name?: string };
  [key: string]: unknown;
};

export const PixelfxEffect: React.FC<{
  /** The imported effect module, e.g. `import * as firework from "…/pixelfx/src/fx/explosions/firework-burst.js"` */
  effect: PixelfxModule;
  /** Effect options passed to createFx: { x, y, seed, palette, light, flip, angle, … } — x/y are in effect-local px. */
  options?: Record<string, unknown>;
  /** CSS width of the rendered canvas. Height follows the effect aspect. */
  width?: number;
  /** Frame (absolute, in the composition) at which the effect starts. Default 0. */
  startFrame?: number;
  /** Background composited under the effect: null = transparent. */
  background?: number | null;
}> = ({ effect, options = {}, width = 1080, startFrame = 0, background = null }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [handle] = React.useState(() => delayRender("pixelfx-effect"));

  const native: [number, number] = effect.meta?.size ?? [320, 180];
  const bufW = native[0];
  const bufH = native[1];
  const cssH = Math.round((width * native[1]) / native[0]);

  // Deterministic re-simulation: fresh instance, stepped from t=0 to this frame.
  // The effect origin (e.g. the caster's feet) is placed at buffer centre.
  const imageData = useMemo(() => {
    const localFrame = Math.max(0, frame - startFrame);
    const fx = createFx(effect as never, {
      x: bufW / 2,
      y: bufH / 2,
      ...(options as Record<string, unknown>),
    } as never);
    const fxFrame = createFrame(bufW, bufH);
    const dt = 1 / fps;
    for (let i = 0; i < localFrame; i++) {
      fx.update(dt);
    }
    clearFrame(fxFrame);
    fx.draw(fxFrame);
    const rgba = new Uint8ClampedArray(bufW * bufH * 4);
    composite(fxFrame, rgba, background);
    return new ImageData(rgba, bufW, bufH);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [frame, fps, effect, startFrame, bufW, bufH, background, JSON.stringify(options)]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.putImageData(imageData, 0, 0);
    continueRender(handle);
  }, [imageData, handle]);

  return (
    <canvas
      ref={canvasRef}
      width={bufW}
      height={bufH}
      style={{ width, height: cssH, imageRendering: "pixelated", display: "block" }}
    />
  );
};
