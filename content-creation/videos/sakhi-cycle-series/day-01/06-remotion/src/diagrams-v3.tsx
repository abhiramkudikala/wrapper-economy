// Sakhi Day 1 VISUALS v3 - real anatomical illustration as the base.
// Abhiram rejected the v2 stills: the code-drawn flat uterus and flat fist
// read as cheap SVG components, not professional motion graphics.
// v3 fixes the BASE, not the polish: the organ is a REAL 3D medical
// illustration (Bruce Blaus / Blausen Medical, CC BY 3.0, via Wikimedia
// Commons), cleaned (leader lines inpainted, beige background recolored
// to the plum stage, edges feathered) and then ANIMATED in Remotion
// (squeeze pulse, glow, labels, peel, pressure ring). The motion graphics
// sit ON TOP of a real organ, so the viewer sees the thing, not a drawing.
// Credit for the Blausen illustration goes in the publish pack / sources,
// NOT on the frame. No em dashes in ANY visible string.
import React from "react";
import {Img, staticFile} from "remotion";
import {TOKENS} from "./components";
import {LeaderLabel} from "./diagrams-v2";

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));

// The hero image is 530x360 (uterus + tubes, plum background, feathered).
// Displayed at width W = 640*scale, height H = W * 360/530.
const IMG_W = 530;
const IMG_H = 360;

// ---------------------------------------------------------------- RealUterus
// Drop-in replacement for the v2 LabelledUterus (same props). The organ is
// the Blausen 3D render; the squeeze is a subtle width-narrow + colour
// deepen + glow pulse, so it reads as a muscle contracting, not a photo
// being squashed. `peel` slides a soft pink lining layer down out of the
// cavity and sheds fragments (S06), overlaid on the real image.
export const RealUterus: React.FC<{
	squeeze?: number; // 0..1 clench
	peel?: number; // 0..1 lining detaching (S06)
	showLabels?: boolean;
	cx?: number; // centre x of the organ on the frame
	cy?: number; // centre y of the organ on the frame
	scale?: number;
}> = ({squeeze = 0, peel = 0, showLabels = true, cx = 540, cy = 1050, scale = 1}) => {
	const W = 640 * scale;
	const H = (W * IMG_H) / IMG_W;
	const left = cx - W / 2;
	const top = cy - H / 2;
	// Squeeze: width narrows, height grows slightly, colour deepens.
	const sx = 1 - 0.06 * squeeze;
	const sy = 1 + 0.03 * squeeze;
	const bright = 1 - 0.08 * squeeze;
	const sat = 1 + 0.12 * squeeze;
	// No drop-shadow: the image background is uniform stage plum, so a
	// shadow would draw a visible rectangle. The organ's own shading
	// carries the depth.
	// Label anchors in frame coords (fractions of the displayed image).
	// Fundus (muscle wall): on the dome itself. Cavity (lining): right
	// side of the cut surface. Opening (cervix): bottom centre.
	const wallTx = cx - 0.07 * W;
	const wallTy = cy - 0.22 * H;
	const liningTx = cx + 0.13 * W;
	const liningTy = cy + 0.10 * H;
	const openTx = cx;
	const openTy = cy + 0.44 * H;
	// Peel overlay: a soft pink lining layer over the cavity, sliding down.
	const peelOp =
		peel <= 0.02 ? 0 : Math.min(1, peel * 4) * (1 - clamp01((peel - 0.7) / 0.3));
	const fragOp = peel <= 0.02 ? 0 : Math.min(1, peel * 4) * (1 - clamp01((peel - 0.75) / 0.25));
	return (
		<div style={{position: "absolute", left, top, width: W, height: H}}>
			<div
				style={{
					width: "100%",
					height: "100%",
					transform: `scale(${sx} ${sy})`,
					transformOrigin: "50% 50%",
					filter: `brightness(${bright}) saturate(${sat})`,
				}}
			>
				<Img
					src={staticFile("uterus-hero.png")}
					style={{width: "100%", height: "100%", display: "block"}}
				/>
			</div>
			{/* peel: a thin pink LAYER (a band, not a solid object) detaching
			    from the cavity and sliding down, plus shed fragments. */}
			{peel > 0.02 ? (
				<div
					style={{
						position: "absolute",
						left: "30%",
						top: "48%",
						width: "40%",
						height: "18%",
						transform: `translateY(${peel * 90}px)`,
						opacity: peelOp,
					}}
				>
					<svg width="100%" height="100%" viewBox="0 0 200 60">
						<ellipse cx="100" cy="30" rx="96" ry="26" fill="#F2B8D4" opacity="0.9" />
						<ellipse cx="100" cy="30" rx="78" ry="15" fill="#FCE7F1" opacity="0.8" />
					</svg>
				</div>
			) : null}
			{peel > 0.02
				? [
						{x: "42%", y0: "76%", dy: 120, r: 18},
						{x: "48%", y0: "80%", dy: 160, r: 14},
						{x: "44%", y0: "84%", dy: 190, r: 11},
					].map((f, i) => (
						<div
							key={i}
							style={{
								position: "absolute",
								left: f.x,
								top: `calc(${f.y0} + ${peel * f.dy}px)`,
								width: f.r * 2,
								height: f.r * 2.8,
								borderRadius: "50%",
								background: "#FCE7F1",
								border: `3px solid ${TOKENS.gold}`,
								opacity: fragOp,
							}}
						/>
					))
				: null}
			{/* labels, in frame coords via an overlay svg */}
			{showLabels ? (
				<svg
					width="1080"
					height="1920"
					viewBox="0 0 1080 1920"
					style={{position: "absolute", left: -left, top: -top, overflow: "visible"}}
				>
					<LeaderLabel
						x={cx - 150}
						y={cy - 0.32 * H}
						tx={wallTx}
						ty={wallTy}
						text="MUSCLE WALL"
						sub="the uterus itself"
						side="left"
						size={30}
					/>
					<LeaderLabel
						x={cx + 150}
						y={cy - 0.32 * H}
						tx={liningTx}
						ty={liningTy}
						text="LINING"
						sub="the layer that sheds"
						side="right"
						size={30}
					/>
					<LeaderLabel
						x={cx + 150}
						y={cy + 0.62 * H}
						tx={openTx}
						ty={openTy}
						text="OPENING"
						sub="where it leaves"
						side="right"
						size={30}
					/>
				</svg>
			) : null}
		</div>
	);
};

// ---------------------------------------------------------------- SqueezeVisual
// S05: the squeeze as a MUSCLE CONTRACTING, not a fist drawing. The real
// uterus, large, with a strong squeeze pulse, a gold pressure ring that
// closes in as it squeezes, and inward arrows. The title + plain line keep
// the fist analogy in words ("LIKE A FIST"), the visual shows the muscle.
export const SqueezeVisual: React.FC<{squeeze?: number}> = ({squeeze = 0}) => {
	// Ring closes in as the squeeze grows.
	const ringRx = 430 - 70 * squeeze;
	const ringRy = 300 - 50 * squeeze;
	const ringOp = 0.35 + 0.65 * squeeze;
	return (
		<div style={{position: "absolute", inset: 0}}>
			{/* pressure ring around the uterus */}
			<svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{position: "absolute", inset: 0}}>
				<ellipse
					cx="540"
					cy="1080"
					rx={ringRx}
					ry={ringRy}
					fill="none"
					stroke={TOKENS.gold}
					strokeWidth={6}
					opacity={ringOp}
					strokeDasharray="18 14"
				/>
				<ellipse
					cx="540"
					cy="1080"
					rx={ringRx + 34}
					ry={ringRy + 34}
					fill="none"
					stroke={TOKENS.gold}
					strokeWidth={3}
					opacity={ringOp * 0.45}
				/>
				{/* inward arrows, appear as it squeezes: all four converge
				    ON the uterus (a squeeze), never away from it */}
				<g opacity={0.3 + 0.7 * squeeze}>
					<path d="M178,1080 L110,1040 L110,1120 Z" fill={TOKENS.gold} />
					<path d="M902,1080 L970,1040 L970,1120 Z" fill={TOKENS.gold} />
					<path d="M540,708 L500,640 L580,640 Z" fill={TOKENS.gold} />
					<path d="M540,1452 L500,1520 L580,1520 Z" fill={TOKENS.gold} />
				</g>
			</svg>
			{/* the real uterus, large, squeezing hard */}
			<RealUterus squeeze={squeeze} showLabels={false} cx={540} cy={1080} scale={1.15} />
		</div>
	);
};
