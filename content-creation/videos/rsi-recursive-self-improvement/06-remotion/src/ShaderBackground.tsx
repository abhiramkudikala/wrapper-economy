// ShaderBackground — a GLSL fragment shader as a deterministic Remotion background.
//
// Source: gokayfem/shader-skills (MIT), cloned at ~/workspace/tools/shader-skills.
// See ~/workspace/custom-skills/shader-skills/SKILL.md for the library,
// bundler, checker, and the full template catalogue (ocean, terrain,
// volumetric clouds, SDF raymarching, procedural city…).
//
// HOW IT WORKS
// A fullscreen triangle + a WebGL2 fragment shader (GLSL ES 3.00,
// Shadertoy-style mainImage). Time comes ONLY from useCurrentFrame():
// u_time = frame / fps — never Date.now, never wall-clock — so the shader
// is frame-exact and re-renders identically. Verified 2026-11-09: WebGL2
// compiles, links and draws in Remotion's chrome-headless-shell via its
// SwiftShader software GL (Remotion passes --use-gl=angle
// --use-angle=swiftshader + --enable-unsafe-swiftshader; see the
// shader-skills skill for the proof frame).
//
// PERFORMANCE (read this before using a heavy shader): SwiftShader is
// SOFTWARE rendering — there is no GPU on this box. A cheap shader (this
// aurora: a few octaves of value noise) renders fast at half res
// (540x960 canvas, CSS-scaled to 1080x1920). A heavy raymarcher
// (ocean / volumetric-clouds templates, 100+ march steps) at full res
// will be far too slow per frame. For heavy shaders: render at quarter
// res, or pre-render the shader to a PNG sequence ONCE with a still
// render and reuse the frames as images. Never put a full-res
// raymarcher in a 1500-frame composition and hope.
//
// FALLBACK: if WebGL2 is unavailable the component renders a static CSS
// gradient in the same palette, so the video never goes black. The
// fallback is silent by design — check the proof frame when you first
// use a new shader.

import React, { useEffect, useRef } from "react";
import { continueRender, delayRender, useCurrentFrame, useVideoConfig } from "remotion";

const VERT = `#version 300 es
in vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }
`;

/** Cheap aurora / plasma background. u_time in seconds, u_resolution in px.
 *  Hand-written for this component (value-noise fBm, no textures); the
 *  shader-skills library is the source for fancier shaders — bundle one
 *  with glsl_tools.py and paste the bundled fragment shader in as FRAG. */
export const FRAG_AURORA = `#version 300 es
precision highp float;
out vec4 o;
uniform vec2 u_resolution;
uniform float u_time;
float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; }
  return v;
}
void mainImage(out vec4 c, in vec2 f) {
  vec2 uv = f / u_resolution.y;
  float t = u_time * 0.12;
  float band = fbm(vec2(uv.x * 3.0 + t, uv.y * 1.5 - t * 0.6));
  float band2 = fbm(vec2(uv.x * 5.0 - t * 0.7, uv.y * 2.0 + t));
  vec3 deep = vec3(0.02, 0.03, 0.08);
  vec3 teal = vec3(0.05, 0.55, 0.45);
  vec3 magenta = vec3(0.85, 0.15, 0.55);
  vec3 col = deep;
  col = mix(col, teal, smoothstep(0.35, 0.75, band) * (1.0 - uv.y * 0.6));
  col = mix(col, magenta, smoothstep(0.55, 0.85, band2) * uv.y * 0.7);
  col += vec3(0.9, 0.95, 1.0) * pow(max(0.0, 1.0 - abs(uv.y - band * 0.9) * 3.0), 2.0) * 0.25;
  c = vec4(col, 1.0);
}
void main() { mainImage(o, gl_FragCoord.xy); }
`;

function compile(gl: WebGL2RenderingContext, type: number, src: string): WebGLShader {
  const sh = gl.createShader(type);
  if (!sh) throw new Error("could not create shader");
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    throw new Error("shader compile failed: " + gl.getShaderInfoLog(sh));
  }
  return sh;
}

export const ShaderBackground: React.FC<{
  /** Fragment shader source (GLSL ES 3.00, must define main()). Default: FRAG_AURORA. */
  frag?: string;
  /** Canvas pixel size. Default 540x960 (half res, CSS-upscaled). Raise only for cheap shaders. */
  width?: number;
  height?: number;
  /** Seconds added to the frame-derived time (e.g. to start mid-animation). */
  timeOffset?: number;
}> = ({ frag = FRAG_AURORA, width = 540, height = 960, timeOffset = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progRef = useRef<{ gl: WebGL2RenderingContext; pr: WebGLProgram; frag: string } | null>(null);
  const [glFailed, setGlFailed] = React.useState(false);
  const [handle] = React.useState(() => delayRender("shader-background"));
  const time = frame / fps + timeOffset;

  // GL setup + draw happen in the effect: the canvas element only exists
  // after mount, so a render-time useMemo would always see a null ref.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      continueRender(handle);
      return;
    }
    let prog = progRef.current;
    if (!prog || prog.frag !== frag) {
      const gl = canvas.getContext("webgl2", { preserveDrawingBuffer: true });
      if (!gl) {
        setGlFailed(true);
        continueRender(handle);
        return;
      }
      const pr = gl.createProgram();
      if (!pr) {
        setGlFailed(true);
        continueRender(handle);
        return;
      }
      gl.attachShader(pr, compile(gl, gl.VERTEX_SHADER, VERT));
      gl.attachShader(pr, compile(gl, gl.FRAGMENT_SHADER, frag));
      gl.linkProgram(pr);
      if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) {
        throw new Error("shader link failed: " + gl.getProgramInfoLog(pr));
      }
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      prog = { gl, pr, frag };
      progRef.current = prog;
    }
    const { gl, pr } = prog;
    gl.viewport(0, 0, width, height);
    gl.useProgram(pr);
    const loc = gl.getAttribLocation(pr, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    gl.uniform2f(gl.getUniformLocation(pr, "u_resolution"), width, height);
    gl.uniform1f(gl.getUniformLocation(pr, "u_time"), time);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    continueRender(handle);
  }, [frag, time, width, height, handle]);

  if (glFailed) {
    // WebGL2 unavailable — static gradient fallback in the same palette.
    return (
      <div
        style={{
          width: 1080,
          height: 1920,
          background: "linear-gradient(180deg, #05070f 0%, #0a2e2a 45%, #3d0a33 100%)",
        }}
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      style={{ width: 1080, height: 1920, display: "block" }}
    />
  );
};
