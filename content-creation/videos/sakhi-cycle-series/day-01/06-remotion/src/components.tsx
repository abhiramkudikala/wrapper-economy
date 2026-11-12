// Sakhi Day 1 REBUILD - asset library (REBUILD-SPEC §4, CODE baseline).
// A1 fibre uterus, A2 interior cross-section, A3 fibre-stack macro,
// A4 body silhouette, A5 burst, A6 glossy stomach.
// Static solid plum stage ONLY. No bokeh, no gradient, no animated backdrop.
// No em dashes in ANY visible string (hyphens/commas only).
import React from "react";
import {
	interpolate,
	spring,
	useCurrentFrame,
	useVideoConfig,
} from "remotion";
import {CAPTIONS} from "./captions";

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));

// Deterministic seeded random (mulberry32) - never Math.random() in a frame.
const mulberry32 = (seed: number) => () => {
	let t = (seed += 0x6d2b79f5);
	t = Math.imul(t ^ (t >>> 15), t | 1);
	t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
	return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

export const TOKENS = {
	plum: "#1D0D17",
	pink: "#D05090",
	rose: "#B03070",
	pinkLight: "#F2A0C4",
	pinkSoft: "#E86BA6",
	gold: "#E9B949",
	maroon: "#6E1428",
	captionRest: "#9A9AA5",
	selection: "#AEB9C6",
	// A1 colour states (REBUILD-SPEC §4): red normal, purple choked.
	red: {light: "#EE7FB4", mid: "#C94B6B", deep: "#9E2F52", tube: "#A83A5E"},
	purple: {light: "#B07AC2", mid: "#7A4A8A", deep: "#5A2F6B", tube: "#6B3A7A"},
	stomachLight: "#F0C49A",
	stomach: "#E0A878",
	stomachDeep: "#C98A5A",
};

// ---------------------------------------------------------------- stage
// Solid plum ONLY. No bokeh, no gradient, no animated backdrop.
export const PlumStage: React.FC<{children?: React.ReactNode}> = ({children}) => (
	<div
		style={{
			position: "absolute",
			inset: 0,
			background: TOKENS.plum,
			overflow: "hidden",
		}}
	>
		{children}
	</div>
);

// Slow push-in / drift camera wrapper: every shot moves, nothing sits still.
export const Camera: React.FC<{
	children: React.ReactNode;
	scaleFrom?: number;
	scaleTo?: number;
	driftX?: number;
}> = ({children, scaleFrom = 1.0, scaleTo = 1.06, driftX = 0}) => {
	const frame = useCurrentFrame();
	const {durationInFrames} = useVideoConfig();
	const p = frame / Math.max(1, durationInFrames - 1);
	const scale = interpolate(p, [0, 1], [scaleFrom, scaleTo]);
	const x = interpolate(p, [0, 1], [0, driftX]);
	return (
		<div
			style={{
				position: "absolute",
				inset: 0,
				scale: String(scale),
				translate: `${x}px 0px`,
			}}
		>
			{children}
		</div>
	);
};

// Fade in/out (morph/dissolve) wrapper for a shot Sequence's local frames.
// First shot never fades in from empty; last shot never fades out.
export const useShotOpacity = (fadeFrames = 12, first = false, last = false) => {
	const frame = useCurrentFrame();
	const {durationInFrames} = useVideoConfig();
	return interpolate(
		frame,
		[0, fadeFrames, durationInFrames - fadeFrames, durationInFrames - 1],
		[first ? 1 : 0, 1, 1, last ? 1 : 0],
		{extrapolateLeft: "clamp", extrapolateRight: "clamp"},
	);
};

// ---------------------------------------------------------------- A1 fibre uterus
// Pear body, horizontal muscle striations, specular gloss, marbled veins,
// tubes horizontal from top corners, ovaries on stalks below tube ends.
// Two colour states re-skinned by `state`. Squeeze = width -7% + deepening.
export type UterusState = "red" | "purple";
export const FibreUterus: React.FC<{
	squeeze?: number; // 0..1 clench
	glow?: number; // 0..1 glow strength
	state?: UterusState;
	peel?: number; // 0..1 lining peeled away (exterior view: fragments drift)
	size?: number;
	top?: number;
	left?: number;
	opacity?: number;
}> = ({
	squeeze = 0,
	glow = 0.6,
	state = "red",
	peel = 0,
	size = 640,
	top = 620,
	left = 220,
	opacity = 1,
}) => {
	const pal = state === "purple" ? TOKENS.purple : TOKENS.red;
	// Squeeze: width -7%, height +4%, colour deepens via overlay opacity.
	const sx = 1 - 0.07 * squeeze;
	const sy = 1 + 0.04 * squeeze;
	const deepOp = 0.25 * squeeze + (state === "purple" ? 0.15 : 0);
	const stripOp =
		peel <= 0.02
			? 0
			: Math.min(1, peel * 4) * (1 - clamp01((peel - 0.75) / 0.25));
	// Horizontal striation lines following the body's curve.
	const striations = [205, 240, 275, 310, 345, 380, 415, 450, 480];
	return (
		<div
			style={{
				position: "absolute",
				top,
				left,
				width: size,
				height: size,
				opacity,
				filter: `drop-shadow(0 0 ${28 + 46 * glow}px rgba(208,80,144,${0.35 + 0.4 * glow}))`,
			}}
		>
			<svg width={size} height={size} viewBox="0 0 640 640">
				<defs>
					<radialGradient id={`bodyGrad-${state}`} cx="42%" cy="38%" r="75%">
						<stop offset="0%" stopColor={pal.light} />
						<stop offset="55%" stopColor={pal.mid} />
						<stop offset="100%" stopColor={pal.deep} />
					</radialGradient>
					<linearGradient id={`liningGrad-${state}`} x1="0" y1="0" x2="0" y2="1">
						<stop offset="0%" stopColor="#F9CFE2" />
						<stop offset="100%" stopColor={state === "purple" ? "#C9A3D6" : "#E87FAE"} />
					</linearGradient>
				</defs>
				{/* fallopian tubes: horizontal, angled slightly outward-DOWN */}
				<g stroke={pal.tube} strokeWidth={22} strokeLinecap="round" fill="none">
					<path d="M214,205 C168,200 128,210 98,232" />
					<path d="M426,205 C472,200 512,210 542,232" />
				</g>
				{/* ovaries on thin stalks below the tube ends */}
				<g stroke={pal.tube} strokeWidth={6} fill="none">
					<path d="M98,232 L94,246" />
					<path d="M542,232 L546,246" />
				</g>
				<ellipse cx="94" cy="266" rx="19" ry="27" fill={pal.mid} opacity="0.95" />
				<ellipse cx="546" cy="266" rx="19" ry="27" fill={pal.mid} opacity="0.95" />
				{/* body, squeezed - wide pear fundus tapering to the cervix */}
				<g transform={`translate(320 340) scale(${sx} ${sy}) translate(-320 -340)`}>
					<path
						d="M320,150 C225,150 190,205 196,295 C201,375 235,465 280,525 L360,525 C405,465 439,375 444,295 C450,205 415,150 320,150 Z"
						fill={`url(#bodyGrad-${state})`}
					/>
					{/* marbled vein texture: low-opacity branching paths */}
					<g stroke={pal.deep} strokeWidth="4" fill="none" opacity="0.35" strokeLinecap="round">
						<path d="M250,220 C270,260 260,300 285,330" />
						<path d="M390,230 C370,270 385,310 360,345" />
						<path d="M285,330 C300,360 295,400 310,430" />
						<path d="M360,345 C350,380 360,410 345,445" />
						<path d="M250,260 C235,290 240,320 228,350" />
						<path d="M395,280 C410,310 405,340 418,365" />
					</g>
					{/* horizontal muscle striations wrapping the body */}
					<g stroke="#FFFFFF" strokeWidth="3" fill="none" opacity="0.28" strokeLinecap="round">
						{striations.map((y, i) => {
							const half = 105 - Math.abs(y - 340) * 0.32;
							return (
								<path
									key={i}
									d={`M${320 - half},${y} Q320,${y + 16} ${320 + half},${y}`}
								/>
							);
						})}
					</g>
					<g stroke={pal.deep} strokeWidth="2.5" fill="none" opacity="0.30" strokeLinecap="round">
						{striations.map((y, i) => {
							const half = 95 - Math.abs(y - 340) * 0.3;
							return (
								<path
									key={i}
									d={`M${320 - half},${y + 9} Q320,${y + 24} ${320 + half},${y + 9}`}
								/>
							);
						})}
					</g>
					{/* specular gloss highlight, top-left */}
					<ellipse cx="268" cy="225" rx="52" ry="78" fill="#FFFFFF" opacity="0.22" transform="rotate(-18 268 225)" />
					<ellipse cx="252" cy="205" rx="20" ry="30" fill="#FFFFFF" opacity="0.30" transform="rotate(-18 252 205)" />
					{/* thin lining layer along the inner wall (this is what sheds) */}
					<g
						opacity={0.55 * (1 - peel * 0.9)}
						transform={`translate(0 ${peel * 60}) scale(1 ${1 - 0.3 * peel})`}
						style={{transformOrigin: "320px 340px"}}
					>
						<path
							d="M320,185 C245,185 215,235 220,310 C224,380 255,455 295,505 L345,505 C385,455 416,380 420,310 C425,235 395,185 320,185 Z"
							fill={`url(#liningGrad-${state})`}
						/>
					</g>
					{/* narrow triangular endometrial cavity, low in the body */}
					<path d="M320,245 L292,325 Q320,345 348,325 Z" fill="#F9CFE2" opacity={0.9} />
					{/* shed lining fragments drifting down out of the cavity */}
					{[
						{x: 290, y0: 380, dy: 120, r: 15},
						{x: 332, y0: 402, dy: 175, r: 11},
						{x: 360, y0: 362, dy: 145, r: 9},
						{x: 306, y0: 432, dy: 205, r: 8},
					].map((f, i) => (
						<ellipse
							key={i}
							cx={f.x}
							cy={f.y0 + peel * f.dy}
							rx={f.r}
							ry={f.r * 1.5}
							fill="#FCE7F1"
							stroke={TOKENS.gold}
							strokeWidth="3"
							opacity={stripOp}
							transform={`rotate(${(i % 2 === 0 ? -1 : 1) * 18} ${f.x} ${f.y0 + peel * f.dy})`}
						/>
					))}
					{/* squeeze deepening overlay */}
					<path
						d="M320,150 C225,150 190,205 196,295 C201,375 235,465 280,525 L360,525 C405,465 439,375 444,295 C450,205 415,150 320,150 Z"
						fill={pal.deep}
						opacity={deepOp}
					/>
					{/* cervix */}
					<path d="M288,522 L352,522 L342,595 L298,595 Z" fill={pal.deep} />
				</g>
			</svg>
		</div>
	);
};

// Backwards-compatible alias (v1 name).
export const Uterus = FibreUterus;

// ---------------------------------------------------------------- A2 interior cross-section
// Muscle wall as a thick striated ring, dark cavity, textured torn-edged
// lining layer with red vein marbling. `peel` detaches the lining and
// drifts it down/out through the cervix.
export const InteriorSection: React.FC<{
	state?: UterusState;
	squeeze?: number;
	peel?: number; // 0..1
	glow?: number;
	top?: number;
	left?: number;
	size?: number;
	opacity?: number;
	scale?: number;
}> = ({
	state = "red",
	squeeze = 0,
	peel = 0,
	glow = 0.6,
	top = 560,
	left = 140,
	size = 800,
	opacity = 1,
	scale = 1,
}) => {
	const pal = state === "purple" ? TOKENS.purple : TOKENS.red;
	const wallW = 86 - 10 * squeeze;
	return (
		<div
			style={{
				position: "absolute",
				top,
				left,
				width: size,
				height: size,
				opacity,
				scale: String(scale),
				filter: `drop-shadow(0 0 ${24 + 40 * glow}px rgba(208,80,144,${0.3 + 0.35 * glow}))`,
			}}
		>
			<svg width={size} height={size} viewBox="0 0 800 800">
				<defs>
					<radialGradient id={`wallGrad-${state}`} cx="42%" cy="38%" r="75%">
						<stop offset="0%" stopColor={pal.light} />
						<stop offset="60%" stopColor={pal.mid} />
						<stop offset="100%" stopColor={pal.deep} />
					</radialGradient>
				</defs>
				{/* muscle wall: thick striated ring (pear outline) */}
				<path
					d="M400,90 C270,90 210,180 218,310 C225,430 275,560 330,640 L470,640 C525,560 575,430 582,310 C590,180 530,90 400,90 Z"
					fill="none"
					stroke={`url(#wallGrad-${state})`}
					strokeWidth={wallW}
				/>
				{/* striations on the wall ring */}
				<g stroke="#FFFFFF" strokeWidth="4" fill="none" opacity="0.25" strokeLinecap="round">
					{[150, 200, 250, 300, 350, 400, 450, 500, 550].map((y, i) => {
						const half = 165 - Math.abs(y - 360) * 0.32;
						return (
							<path key={i} d={`M${400 - half},${y} Q400,${y + 18} ${400 + half},${y}`} />
						);
					})}
				</g>
				{/* cavity (dark interior) */}
				<path
					d="M400,150 C300,150 265,230 272,330 C278,430 315,540 355,600 L445,600 C485,540 522,430 528,330 C535,230 500,150 400,150 Z"
					fill="#2A0A1A"
				/>
				{/* lining: textured band hugging the inner wall (torn inner edge),
				    with red vein marbling. It is a layer on the wall, not a
				    column in the middle of the cavity. The peel only loosens
				    it slightly; the shedding is carried by fragments below. */}
				<g
					opacity={0.95 * (1 - peel * 0.25)}
					transform={`translate(0 ${peel * 40})`}
				>
					<path
						d="M400,175 C310,175 278,245 285,330 C291,425 322,525 362,585 L438,585 C478,525 509,425 515,330 C522,245 490,175 400,175 Z"
						fill="none"
						stroke={state === "purple" ? "#C9A3D6" : "#F2B8D4"}
						strokeWidth="58"
					/>
					{/* torn inner edge: small jagged teeth pointing into the cavity */}
					<g fill={state === "purple" ? "#C9A3D6" : "#F2B8D4"}>
						{[
							[330, 250], [318, 330], [330, 410], [352, 490], [385, 545],
							[470, 250], [482, 330], [470, 410], [448, 490], [415, 545],
						].map(([x, y], i) => (
							<path key={i} d={`M${x - 16},${y} L${x + 16},${y} L${x},${y + 26} Z`} />
						))}
					</g>
					{/* red vein marbling on the lining band */}
					<g stroke="#B03070" strokeWidth="4" fill="none" opacity="0.55" strokeLinecap="round">
						<path d="M330,240 C350,280 335,320 355,360" />
						<path d="M470,250 C450,290 465,330 445,370" />
						<path d="M340,420 C360,460 345,500 365,540" />
						<path d="M460,430 C440,470 455,510 435,545" />
					</g>
				</g>
				{/* shed lining fragments: gold-edged pieces detaching from the
				    cavity and drifting down out of the cervix as peel goes 0-1.
				    These carry the "shedding" read; the band stays on the wall. */}
				{[
					{x: 365, y0: 470, dy: 220, r: 16},
					{x: 405, y0: 510, dy: 280, r: 12},
					{x: 440, y0: 480, dy: 250, r: 10},
					{x: 385, y0: 550, dy: 310, r: 9},
				].map((f, i) => {
					const fOp =
						peel <= 0.02
							? 0
							: Math.min(1, peel * 4) * (1 - clamp01((peel - 0.75) / 0.25));
					return (
						<ellipse
							key={i}
							cx={f.x}
							cy={f.y0 + peel * f.dy}
							rx={f.r}
							ry={f.r * 1.5}
							fill="#FCE7F1"
							stroke={TOKENS.gold}
							strokeWidth="3"
							opacity={fOp}
							transform={`rotate(${(i % 2 === 0 ? -1 : 1) * 18} ${f.x} ${f.y0 + peel * f.dy})`}
						/>
					);
				})}
				{/* cervix opening at the bottom */}
				<path d="M360,640 L440,640 L425,720 L375,720 Z" fill={pal.deep} />
				{/* gloss on the wall */}
				<ellipse cx="300" cy="220" rx="40" ry="70" fill="#FFFFFF" opacity="0.18" transform="rotate(-18 300 220)" />
			</svg>
		</div>
	);
};

// ---------------------------------------------------------------- A2 gold particle flood
// 70 deterministic gold particles stream in from the frame edges and fill
// the cavity; `build` 0..1 grows density, `ease` 0..1 fades density back.
export const ParticleFlood: React.FC<{
	build?: number; // 0..1 flood build-up
	ease?: number; // 0..1 density easing back down
	top?: number;
}> = ({build = 1, ease = 0, top = 0}) => {
	const rand = mulberry32(42);
	const parts = Array.from({length: 70}, (_, i) => {
		const start = rand() * 2.4;
		const dur = 0.9 + rand() * 0.7;
		const fromLeft = i % 2 === 0;
		const y0 = 480 + rand() * 950;
		const tx = 540 + (rand() - 0.5) * 380;
		const ty = 800 + (rand() - 0.5) * 520;
		const r = 6 + rand() * 12;
		const orbitR = 40 + rand() * 180;
		const orbitA = rand() * Math.PI * 2;
		const orbitS = 0.25 + rand() * 0.5;
		return {start, dur, fromLeft, y0, tx, ty, r, orbitR, orbitA, orbitS};
	});
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const visible = Math.floor(parts.length * clamp01(build));
	const densityOp = 1 - 0.55 * ease;
	return (
		<svg
			style={{position: "absolute", inset: 0, top}}
			width="1080"
			height="1920"
			viewBox="0 0 1080 1920"
		>
			{parts.slice(0, visible).map((p, i) => {
				// Shot-local time is approximated by build progress: particles
				// arrive staggered across the build, then orbit inside the cavity.
				const arrival = p.start + p.dur;
				const flown = clamp01((build * 3.2 - p.start) / p.dur);
				if (flown <= 0) return null;
				let x: number;
				let y: number;
				if (flown < 1) {
					const x0 = p.fromLeft ? 30 : 1050;
					x = interpolate(flown, [0, 1], [x0, p.tx]);
					y = interpolate(flown, [0, 1], [p.y0, p.ty]);
				} else {
					const ang = p.orbitA + (t - arrival) * p.orbitS;
					x = 540 + Math.cos(ang) * p.orbitR;
					y = 950 + Math.sin(ang) * p.orbitR * 1.25;
				}
				return (
					<circle
						key={i}
						cx={x}
						cy={y}
						r={p.r}
						fill="#E9B949"
						opacity={densityOp * (0.75 + 0.25 * Math.sin(t * 2 + i))}
						style={{filter: "drop-shadow(0 0 10px rgba(233,185,73,0.9))"}}
					/>
				);
			})}
		</svg>
	);
};

// ---------------------------------------------------------------- A3 fibre-stack macro
// Stacked cylindrical fibre bundles + a vertical blood vessel with red
// cells. `pinch` 0..1 narrows the vessel to a point; cells dam above it.
export const FibreStack: React.FC<{
	state?: UterusState;
	pinch?: number; // 0 open .. 1 pinched shut
	flowT?: number; // global seconds, drives cell flow
	top?: number;
	left?: number;
}> = ({state = "red", pinch = 0, flowT = 0}) => {
	const bundleFill = state === "purple" ? "#8A5A9E" : "#D05090";
	const bundleDeep = state === "purple" ? "#5A2F6B" : "#B03070";
	// Vessel width profile: open 84 px, pinched to ~6 px at y=830.
	// Whole macro sits below the caption band (top ~420).
	const vesselW = (y: number) => {
		const g = Math.exp(-(((y - 830) / 110) ** 2));
		return 84 * (1 - pinch * 0.93 * g);
	};
	const leftEdge = (y: number) => 540 - vesselW(y) / 2;
	const rightEdge = (y: number) => 540 + vesselW(y) / 2;
	const ys: number[] = [];
	for (let y = 420; y <= 1260; y += 30) ys.push(y);
	const vesselPath = `M${leftEdge(420)},420 ${ys.map((y) => `L${leftEdge(y)},${y}`).join(" ")} L${rightEdge(1260)},1260 ${[...ys].reverse().map((y) => `L${rightEdge(y)},${y}`).join(" ")} Z`;
	// Red cells: flow down the vessel; when pinched they dam above y=830.
	const rand = mulberry32(7);
	const cells = Array.from({length: 14}, (_, i) => {
		const lane = (rand() - 0.5) * 44;
		const speed = 90 + rand() * 60;
		const phase = rand() * 840;
		return {lane, speed, phase, r: 15 + rand() * 5};
	});
	const bundles = [480, 650, 820, 990];
	return (
		<div style={{position: "absolute", inset: 0}}>
			<svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{position: "absolute", inset: 0}}>
				{/* fibre bundles: two columns of stacked glossy cylinders */}
				{bundles.map((y, bi) => (
					<g key={bi}>
						{[150, 640].map((x) => (
							<g key={x}>
								<rect x={x} y={y} width="290" height="110" rx="55" fill={bundleFill} stroke={bundleDeep} strokeWidth="4" />
								<rect x={x + 14} y={y + 12} width="262" height="26" rx="13" fill="#FFFFFF" opacity="0.18" />
								{/* vertical striations on each bundle (inside the rect) */}
								<g stroke={bundleDeep} strokeWidth="3" opacity="0.5">
									{[40, 90, 140, 190, 240].map((dx) => (
										<line key={dx} x1={x + dx} y1={y + 18} x2={x + dx} y2={y + 92} />
									))}
								</g>
							</g>
						))}
					</g>
				))}
				{/* blood vessel */}
				<path d={vesselPath} fill="#8E1F3C" stroke="#C94B6B" strokeWidth="5" />
				<path d={vesselPath} fill="none" stroke="#F28BB8" strokeWidth="3" opacity="0.5" />
				{/* red blood cells inside the vessel */}
				{cells.map((c, i) => {
					const rawY = 420 + ((flowT * c.speed + c.phase) % 840);
					// Dam: when pinched, cells cannot pass y=830; they pile above it.
					const damY = 780 - (i % 5) * 26;
					const y = pinch > 0.5 && rawY > 800 ? damY + (rawY % 40) * 0.2 : rawY;
					const belowPinch = rawY > 860;
					const op = pinch > 0.5 && belowPinch ? 0.25 : 0.95;
					const x = 540 + c.lane * (vesselW(y) / 84);
					return (
						<g key={i} opacity={op}>
							<ellipse cx={x} cy={y} rx={c.r} ry={c.r * 0.72} fill="#E23A4E" stroke="#8E1F3C" strokeWidth="3" />
							<ellipse cx={x} cy={y} rx={c.r * 0.45} ry={c.r * 0.3} fill="#B01E32" opacity="0.8" />
						</g>
					);
				})}
				{/* pinch point marker: the vessel closes to a point */}
				{pinch > 0.6 ? (
					<g>
						<circle cx="540" cy="830" r={10 + 6 * Math.sin(flowT * 4)} fill="#E9B949" opacity="0.9" />
					</g>
				) : null}
			</svg>
		</div>
	);
};

// ---------------------------------------------------------------- A4 body silhouette
// Faceless neon-pink female outline with the small fibre uterus glowing
// inside the pelvis. `ring` 0..1 = pulsing gold ring phase on the belly.
export const BodySilhouette: React.FC<{
	ring?: number; // 0..1 pulse phase, -1 = no ring
	uterusSqueeze?: number;
	uterusGlow?: number;
	state?: UterusState;
	opacity?: number;
	scale?: number;
	inner?: React.ReactNode; // replaces the glossy inner uterus (flat v2 diagram)
}> = ({ring = -1, uterusSqueeze = 0.15, uterusGlow = 0.55, state = "red", opacity = 1, scale = 1, inner}) => {
	return (
		<div style={{position: "absolute", inset: 0, opacity, scale: String(scale)}}>
			<svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{position: "absolute", inset: 0}}>
				{/* neon outline: head, shoulders, torso, waist, hips, legs */}
				<g fill="rgba(208,80,144,0.07)" stroke={TOKENS.pinkLight} strokeWidth="8" strokeLinecap="round">
					<circle cx="540" cy="560" r="105" />
					<path d="M540,680 L540,730" />
					<path d="M540,730 C430,750 380,790 365,860 C355,915 375,960 390,1000 C405,1045 400,1090 385,1140 C370,1195 340,1250 330,1320 L330,1780 M540,730 C650,750 700,790 715,860 C725,915 705,960 690,1000 C675,1045 680,1090 695,1140 C710,1195 740,1250 750,1320 L750,1780" fill="none" />
					<path d="M365,860 C340,900 330,950 335,1000 M715,860 C740,900 750,950 745,1000" fill="none" />
				</g>
				{/* waist + hip contour hints */}
				<g stroke={TOKENS.pinkLight} strokeWidth="5" fill="none" opacity="0.6" strokeLinecap="round">
					<path d="M400,1080 Q540,1120 680,1080" />
					<path d="M385,1180 Q540,1225 695,1180" />
				</g>
				{/* pulsing gold ring on the belly surface */}
				{ring >= 0 ? (
					<g>
						<circle cx="540" cy="1010" r={58 + ring * 26} fill="none" stroke={TOKENS.gold} strokeWidth="7" opacity={1 - ring * 0.45} />
						<circle cx="540" cy="1010" r="38" fill="none" stroke={TOKENS.gold} strokeWidth="4" opacity="0.9" />
					</g>
				) : null}
			</svg>
			{/* small uterus glowing inside the pelvis: flat v2 diagram when
			    `inner` is given, glossy fibre version otherwise */}
			{inner ?? (
				<FibreUterus squeeze={uterusSqueeze} glow={uterusGlow} state={state} size={300} top={1060} left={390} />
			)}
		</div>
	);
};

// ---------------------------------------------------------------- A5 burst
// Full-screen radial energy burst: pink/red fibre streaks + white light
// rays converging to a bright point. `p` 0..1 = burst progress.
export const Burst: React.FC<{p?: number}> = ({p = 1}) => {
	const rand = mulberry32(99);
	const streaks = Array.from({length: 64}, (_, i) => {
		const ang = (i / 64) * Math.PI * 2 + rand() * 0.12;
		const len = 320 + rand() * 620;
		const white = i % 5 === 0;
		return {ang, len, white, w: white ? 5 : 3 + rand() * 5};
	});
	const cx = 540;
	const cy = 820;
	// Streaks are already ~30% extended at p=0 so frame 0 is energy, not a blob.
	const grow = 0.3 + 0.7 * clamp01(p * 1.6);
	const fade = 1 - clamp01((p - 0.55) / 0.45);
	return (
		<div style={{position: "absolute", inset: 0, opacity: fade}}>
			<svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{position: "absolute", inset: 0}}>
				{streaks.map((s, i) => {
					const x1 = cx + Math.cos(s.ang) * 60 * grow;
					const y1 = cy + Math.sin(s.ang) * 60 * grow;
					const x2 = cx + Math.cos(s.ang) * s.len * grow;
					const y2 = cy + Math.sin(s.ang) * s.len * grow;
					return (
						<line
							key={i}
							x1={x1}
							y1={y1}
							x2={x2}
							y2={y2}
							stroke={s.white ? "#FFFFFF" : i % 2 === 0 ? "#E86BA6" : "#C94B6B"}
							strokeWidth={s.w}
							strokeLinecap="round"
							opacity={0.55 + 0.4 * Math.sin(i * 1.7)}
						/>
					);
				})}
				<circle cx={cx} cy={cy} r={46 + 60 * grow} fill="#FFFFFF" opacity={0.85 * fade} />
				<circle cx={cx} cy={cy} r={24 + 30 * grow} fill="#FFF5F8" opacity={0.95} />
			</svg>
		</div>
	);
};

// ---------------------------------------------------------------- A6 glossy stomach
// Real J-shape, peach/tan, gloss highlight, marble veining, fibre lines,
// oesophagus tube up, pylorus tail. The wrong suspect, as an object.
export const GlossyStomach: React.FC<{
	size?: number;
	top?: number;
	left?: number;
	opacity?: number;
	scale?: number;
	dim?: number; // 0 bright .. 1 dimmed/dismissed
}> = ({size = 620, top = 680, left = 230, opacity = 1, scale = 1, dim = 0}) => {
	return (
		<div
			style={{
				position: "absolute",
				top,
				left,
				width: size,
				height: size,
				opacity: opacity * (1 - 0.65 * dim),
				scale: String(scale * (1 - 0.18 * dim)),
				filter: `drop-shadow(0 0 ${30 + 20 * (1 - dim)}px rgba(224,168,120,${0.35 + 0.25 * (1 - dim)}))`,
			}}
		>
			<svg width={size} height={size} viewBox="0 0 620 620">
				<defs>
					{/* userSpaceOnUse so every overlapping piece samples the
					    same gradient field: the union reads as one organ. */}
					<linearGradient id="stomachGrad" gradientUnits="userSpaceOnUse" x1="120" y1="60" x2="560" y2="520">
						<stop offset="0%" stopColor={TOKENS.stomachLight} />
						<stop offset="55%" stopColor={TOKENS.stomach} />
						<stop offset="100%" stopColor={TOKENS.stomachDeep} />
					</linearGradient>
					<clipPath id="stomachClip">
						<rect x="222" y="26" width="54" height="175" rx="27" transform="rotate(-8 249 200)" />
						<ellipse cx="255" cy="295" rx="130" ry="175" transform="rotate(-18 255 295)" />
						<ellipse cx="400" cy="445" rx="120" ry="88" transform="rotate(-5 400 445)" />
						<path d="M455,420 C510,410 555,385 575,345" stroke="#E0A878" strokeWidth="52" strokeLinecap="round" fill="none" />
					</clipPath>
				</defs>
				{/* the organ: oesophagus tube + fundus/body + antrum + pylorus tail,
				    all the same fill, so the union reads as one J-shaped stomach */}
				<rect x="222" y="26" width="54" height="175" rx="27" transform="rotate(-8 249 200)" fill="url(#stomachGrad)" />
				<ellipse cx="255" cy="295" rx="130" ry="175" transform="rotate(-18 255 295)" fill="url(#stomachGrad)" />
				<ellipse cx="400" cy="445" rx="120" ry="88" transform="rotate(-5 400 445)" fill="url(#stomachGrad)" />
				<path d="M455,420 C510,410 555,385 575,345" stroke="#D89A68" strokeWidth="52" strokeLinecap="round" fill="none" />
				{/* texture clipped to the organ silhouette */}
				<g clipPath="url(#stomachClip)">
					{/* marble veining */}
					<g stroke="#A86B3F" strokeWidth="4" fill="none" opacity="0.4" strokeLinecap="round">
						<path d="M200,200 C230,240 220,280 250,310" />
						<path d="M320,160 C340,200 330,250 355,285" />
						<path d="M250,380 C280,410 310,420 340,410" />
						<path d="M180,280 C200,310 195,350 215,380" />
					</g>
					{/* fibre lines following the curve */}
					<g stroke="#FFFFFF" strokeWidth="3" fill="none" opacity="0.25" strokeLinecap="round">
						<path d="M180,230 Q280,260 380,240" />
						<path d="M175,300 Q280,330 390,310" />
						<path d="M200,380 Q300,410 400,380" />
					</g>
					{/* gloss highlight */}
					<ellipse cx="240" cy="200" rx="42" ry="66" fill="#FFFFFF" opacity="0.3" transform="rotate(-20 240 200)" />
					<ellipse cx="225" cy="180" rx="16" ry="26" fill="#FFFFFF" opacity="0.35" transform="rotate(-20 225 180)" />
				</g>
			</svg>
		</div>
	);
};

// ---------------------------------------------------------------- labels
export const GoldLabel: React.FC<{
	text: string;
	top: number;
	left: number;
	size?: number;
}> = ({text, top, left, size = 44}) => (
	<div
		style={{
			position: "absolute",
			top,
			left,
			color: TOKENS.gold,
			fontFamily: "Inter, sans-serif",
			fontWeight: 800,
			fontSize: size,
			letterSpacing: 6,
			textTransform: "uppercase",
		}}
	>
		{text}
	</div>
);

// Gold chip with a strikethrough (myth-bust visual gag, S03).
export const StruckChip: React.FC<{
	text: string;
	top?: number;
	strike?: number; // 0..1 strikethrough drawn
}> = ({text, top = 520, strike = 0}) => (
	<div
		style={{
			position: "absolute",
			left: 0,
			right: 0,
			top,
			display: "flex",
			justifyContent: "center",
		}}
	>
		<div
			style={{
				position: "relative",
				border: `3px solid ${TOKENS.gold}`,
				borderRadius: 999,
				padding: "16px 36px",
				background: "rgba(29,13,23,0.82)",
				color: TOKENS.gold,
				fontFamily: "Inter, sans-serif",
				fontWeight: 800,
				fontSize: 48,
				letterSpacing: 4,
			}}
		>
			{text}
			<div
				style={{
					position: "absolute",
					left: 18,
					right: 18,
					top: "50%",
					height: 6,
					background: TOKENS.gold,
					borderRadius: 3,
					transform: `scaleX(${clamp01(strike)})`,
					transformOrigin: "left center",
				}}
			/>
		</div>
	</div>
);

export const StatChip: React.FC<{
	text: string;
	popFrame: number; // global frame at which the number is spoken
	top?: number;
}> = ({text, popFrame, top = 1470}) => {
	const frame = useCurrentFrame();
	const local = frame - popFrame;
	if (local < 0) {
		return null;
	}
	const scale = spring({
		frame: local,
		fps: 30,
		config: {damping: 16, stiffness: 320},
	});
	const opacity = interpolate(local, [0, 4], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return (
		<div
			style={{
				position: "absolute",
				left: 0,
				right: 0,
				top,
				display: "flex",
				justifyContent: "center",
				opacity,
				scale: String(scale),
			}}
		>
			<div
				style={{
					display: "flex",
					alignItems: "center",
					gap: 14,
					border: `3px solid ${TOKENS.gold}`,
					borderRadius: 999,
					padding: "18px 34px",
					background: "rgba(29,13,23,0.82)",
					color: "#FFFFFF",
					fontFamily: "Inter, sans-serif",
					fontWeight: 800,
					fontSize: 46,
					letterSpacing: 2,
					boxShadow: "0 0 34px rgba(233,185,73,0.35)",
				}}
			>
				<span style={{color: TOKENS.pink, fontSize: 44}}>♥</span>
				<span>{text}</span>
			</div>
		</div>
	);
};

// ---------------------------------------------------------------- captions
// Karaoke, top-centre, selection-box style. Driven ONLY by words.json via
// src/captions.ts. Standalone em-dash tokens are dropped (no em dash in
// any visible text, ever).
export const Captions: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const chunk = CAPTIONS.find((c) => t >= c.start && t < c.end);
	if (!chunk) {
		return null;
	}
	const words = chunk.words.filter((w) => w.text.trim() !== "—" && w.text.trim() !== "–");
	if (words.length === 0) return null;
	const activeIdx = words.reduce(
		(acc, w, i) => (t >= w.start ? i : acc),
		-1,
	);
	return (
		<div
			style={{
				position: "absolute",
				left: 0,
				right: 0,
				top: 235,
				display: "flex",
				justifyContent: "center",
				pointerEvents: "none",
			}}
		>
			<div
				style={{
					display: "flex",
					flexWrap: "wrap",
					justifyContent: "center",
					maxWidth: 980,
					fontFamily: "Inter, sans-serif",
					fontWeight: 600,
					fontSize: 54,
					lineHeight: 1.3,
					textAlign: "center",
				}}
			>
				{words.map((w, i) =>
					i === activeIdx ? (
						<span
							key={i}
							style={{
								position: "relative",
								display: "inline-block",
								color: "#FFFFFF",
								fontWeight: 800,
								border: `2px solid ${TOKENS.selection}`,
								borderRadius: 10,
								padding: "2px 12px",
								margin: "2px 4px",
							}}
						>
							{w.text}
							{[
								{top: -7, left: -7},
								{top: -7, right: -7},
								{bottom: -7, left: -7},
								{bottom: -7, right: -7},
							].map((pos, h) => (
								<span
									key={h}
									style={{
										position: "absolute",
										width: 11,
										height: 11,
										background: TOKENS.selection,
										borderRadius: 2,
										...pos,
									}}
								/>
							))}
						</span>
					) : (
						<span
							key={i}
							style={{
								display: "inline-block",
								color: TOKENS.captionRest,
								padding: "4px 4px",
								margin: "2px 4px",
							}}
						>
							{w.text}
						</span>
					),
				)}
			</div>
		</div>
	);
};

// ---------------------------------------------------------------- S12 measuring cup (kept from v1, best shot)
export const MeasuringCup: React.FC<{fill: number}> = ({fill}) => {
	const level = interpolate(fill, [0, 1], [0, 0.32]);
	return (
		<div style={{position: "absolute", left: 0, right: 0, top: 700, display: "flex", justifyContent: "center"}}>
			<svg width="760" height="620" viewBox="0 0 760 620">
				<path d="M180,80 L580,80 L540,560 L220,560 Z" fill="none" stroke={TOKENS.gold} strokeWidth="8" />
				<path d="M580,200 C665,200 675,300 580,330" fill="none" stroke={TOKENS.gold} strokeWidth="9" strokeLinecap="round" />
				<path
					d={`M228,${560 - level * 400} L532,${560 - level * 400} L524,560 L236,560 Z`}
					fill={TOKENS.pink}
					opacity={0.9}
				/>
				<line x1="180" y1="300" x2="580" y2="300" stroke={TOKENS.gold} strokeWidth="3" strokeDasharray="12 10" opacity="0.7" />
				{/* real spoons: hollow outline bowl + darker inner scoop, handle along the long axis */}
				<g transform="rotate(65 648 452)">
					<ellipse cx="648" cy="452" rx="34" ry="19" fill={TOKENS.gold} fillOpacity="0.18" stroke={TOKENS.gold} strokeWidth="8" />
					<ellipse cx="648" cy="452" rx="24" ry="11" fill={TOKENS.gold} fillOpacity="0.4" />
					<line x1="680" y1="452" x2="756" y2="452" stroke={TOKENS.gold} strokeWidth="7" strokeLinecap="round" />
				</g>
				<g transform="rotate(-65 112 452)">
					<ellipse cx="112" cy="452" rx="34" ry="19" fill={TOKENS.gold} fillOpacity="0.18" stroke={TOKENS.gold} strokeWidth="8" />
					<ellipse cx="112" cy="452" rx="24" ry="11" fill={TOKENS.gold} fillOpacity="0.4" />
					<line x1="80" y1="452" x2="4" y2="452" stroke={TOKENS.gold} strokeWidth="7" strokeLinecap="round" />
				</g>
			</svg>
		</div>
	);
};

// ---------------------------------------------------------------- S16 Day 2 teaser card (kept from v1)
export const Day2Card: React.FC<{rise: number}> = ({rise}) => {
	const waveY = interpolate(rise, [0, 1], [330, 60]);
	return (
		<div
			style={{
				position: "absolute",
				left: 0,
				right: 0,
				top: 640,
				display: "flex",
				justifyContent: "center",
			}}
		>
			<div
				style={{
					width: 780,
					height: 720,
					borderRadius: 48,
					background: "#241019",
					border: `2px solid ${TOKENS.gold}`,
					overflow: "hidden",
					position: "relative",
					boxShadow: "0 0 60px rgba(208,80,144,0.35)",
				}}
			>
				<div
					style={{
						marginTop: 90,
						textAlign: "center",
						color: TOKENS.gold,
						fontFamily: "Inter, sans-serif",
						fontWeight: 800,
						fontSize: 120,
						letterSpacing: 10,
					}}
				>
					DAY 2
				</div>
				<div
					style={{
						marginTop: 18,
						textAlign: "center",
						color: TOKENS.pinkLight,
						fontFamily: "Inter, sans-serif",
						fontWeight: 600,
						fontSize: 40,
						letterSpacing: 4,
					}}
				>
					TOMORROW
				</div>
				<svg
					width="780"
					height="400"
					viewBox="0 0 780 400"
					style={{position: "absolute", bottom: 0, left: 0}}
				>
					<defs>
						<linearGradient id="waveGrad" x1="0" y1="0" x2="0" y2="1">
							<stop offset="0%" stopColor={TOKENS.pink} />
							<stop offset="100%" stopColor={TOKENS.rose} />
						</linearGradient>
					</defs>
					<path
						d={`M0,${waveY + 120} C120,${waveY + 40} 240,${waveY + 180} 390,${waveY + 100} C540,${waveY + 20} 660,${waveY + 160} 780,${waveY + 90} L780,400 L0,400 Z`}
						fill="url(#waveGrad)"
					/>
				</svg>
			</div>
		</div>
	);
};
