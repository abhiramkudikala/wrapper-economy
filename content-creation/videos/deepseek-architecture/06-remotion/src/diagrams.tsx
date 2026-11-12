import {interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import {
	KineticText,
	Stamp,
	TOKENS,
	useGsapTimeline,
} from "./components";

// ===========================================================================
// Brain geometry — shared by the split (S04) and the mini brain (S08).
// v1's dot-grid positions, reused as the cards' START positions in the
// split (they sit inside the brain silhouette's bounding box).
// ===========================================================================

const BRAIN_CIRCLES = [
	{cx: 5.5, cy: 5.0, r: 4.3},
	{cx: 10.5, cy: 5.0, r: 4.3},
	{cx: 8.0, cy: 2.8, r: 3.5},
	{cx: 4.0, cy: 9.0, r: 3.3},
	{cx: 12.0, cy: 9.0, r: 3.3},
	{cx: 8.0, cy: 11.0, r: 2.4},
];
export const BRAIN_DOTS: {x: number; y: number}[] = (() => {
	const pts: {x: number; y: number}[] = [];
	for (let row = 0; row < 13; row++) {
		for (let col = 0; col < 16; col++) {
			const inside = BRAIN_CIRCLES.some(
				(c) => (col - c.cx) ** 2 + (row - c.cy) ** 2 <= c.r * c.r,
			);
			if (inside) {
				pts.push({x: col, y: row});
			}
		}
	}
	return pts;
})();
// The 8 experts (grid indices, spread across the 16x16 grid).
export const EXPERT_IDX = [18, 43, 70, 95, 130, 166, 200, 235];

const BRAIN_SPACING_X = 50;
const BRAIN_SPACING_Y = 51;

// ===========================================================================
// BrainShape — a proper vector brain (SVG silhouette + gyri), NOT dots.
// Side profile facing left: a big cerebrum dome, a cerebellum at the
// bottom-right, a short brainstem. `idp` makes the SVG gradient/filter
// ids unique per instance (several shots may be premounted at once).
//
// Variants:
//  - "dark": dark-grey fill, gyri in a darker shade; one region (the
//    frontal lobe, lower-left) glows orange. `glow` is the glow intensity
//    0..1; `pulseAt` (shot-local seconds) adds a bright pulse on a word.
//  - "lit": the whole brain glows orange (S02, fully awake).
// ===========================================================================

const CEREBRUM_D =
	"M 150 430 " +
	"C 100 410, 68 350, 80 270 " +
	"C 86 220, 100 185, 140 158 " +
	"C 170 138, 195 118, 228 108 " +
	"C 255 100, 272 112, 298 100 " +
	"C 325 88, 350 108, 378 96 " +
	"C 405 84, 430 104, 458 94 " +
	"C 488 84, 515 100, 545 112 " +
	"C 580 126, 615 155, 638 200 " +
	"C 655 235, 660 300, 650 355 " +
	"C 640 405, 610 440, 565 448 " +
	"C 520 455, 480 450, 440 448 " +
	"C 395 452, 350 452, 310 450 " +
	"C 265 448, 200 448, 150 430 Z";

const CEREBELLUM_D =
	"M 545 400 " +
	"C 525 430, 528 490, 558 520 " +
	"C 588 548, 640 542, 660 505 " +
	"C 672 475, 660 430, 625 415 " +
	"C 595 403, 565 395, 545 400 Z";

const BRAINSTEM_D =
	"M 428 425 L 424 505 " +
	"C 424 528, 440 538, 456 534 " +
	"C 472 530, 480 515, 478 495 L 476 425 Z";

// Gyri: short, varied fold squiggles (like a maze), not long horizontal
// lines — the long lines read as stripes, not folds.
const GYRI = [
	"M 200 240 C 240 215, 280 225, 320 205",
	"M 340 200 C 380 180, 420 190, 460 175",
	"M 480 200 C 520 190, 555 205, 580 230",
	"M 210 320 C 250 295, 290 310, 330 290",
	"M 350 300 C 390 280, 430 295, 470 275",
	"M 490 300 C 525 290, 555 305, 580 325",
	"M 250 170 C 290 150, 330 160, 365 145",
	"M 160 300 C 175 330, 185 360, 210 378",
	"M 420 380 C 450 395, 490 400, 520 388",
	"M 300 380 C 330 365, 360 375, 385 360",
	// Central sulcus: a deeper vertical-ish fold near the top-centre.
	"M 400 130 C 380 180, 390 230, 370 270",
];

// Cerebellum striations (short horizontal arcs on the cerebellum).
const CEREBELLUM_LINES = [
	"M 545 470 C 575 460, 605 465, 630 478",
	"M 548 500 C 578 492, 608 497, 632 508",
];

export const BrainShape: React.FC<{
	variant?: "dark" | "lit";
	/** Shot-local seconds of the bright glow pulse (e.g. on "tiny"); omit for a steady glow. */
	pulseAt?: number;
	/** Base glow intensity 0..1 (dark variant only). */
	glowBase?: number;
	/** Fade the whole brain in/out (0..1); used by the S04 split. */
	opacity?: number;
	/** Fade the lit layer in (0..1); used by S02's light-up on "all". */
	litOpacity?: number;
	width?: number;
	height?: number;
	left?: number;
	top?: number;
	idp?: string;
}> = ({
	variant = "dark",
	pulseAt,
	glowBase = 0.55,
	opacity = 1,
	litOpacity,
	width = 800,
	height = 640,
	left = 0,
	top = 0,
	idp = "b",
}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	// Gentle continuous pulse + a bright pulse on the word.
	const gentle = glowBase + 0.12 * Math.sin(t * 4.0);
	const bright =
		pulseAt !== undefined
			? interpolate(t, [pulseAt, pulseAt + 0.2, pulseAt + 0.6], [0, 0.45, 0], {
					extrapolateLeft: "clamp",
					extrapolateRight: "clamp",
				})
			: 0;
	const glow = Math.max(0, Math.min(1, gentle + bright));
	const lit = litOpacity !== undefined ? litOpacity : variant === "lit" ? 1 : 0;
	const darkFill = "#3A3630";
	const gyriDark = "#57534A";
	return (
		<div
			style={{
				position: "absolute",
				left,
				top,
				width,
				height,
				opacity,
			}}
		>
			<svg width={width} height={height} viewBox="0 0 800 640">
				<defs>
					<radialGradient id={`${idp}-glow`} cx="50%" cy="50%" r="50%">
						<stop offset="0%" stopColor={TOKENS.accent} stopOpacity="0.95" />
						<stop offset="60%" stopColor={TOKENS.accent} stopOpacity="0.55" />
						<stop offset="100%" stopColor={TOKENS.accent} stopOpacity="0" />
					</radialGradient>
					<linearGradient id={`${idp}-lit`} x1="0" y1="0" x2="0" y2="1">
						<stop offset="0%" stopColor="#FF8A3D" />
						<stop offset="100%" stopColor={TOKENS.accent} />
					</linearGradient>
					<filter id={`${idp}-blur`} x="-40%" y="-40%" width="180%" height="180%">
						<feGaussianBlur stdDeviation="22" />
					</filter>
					<clipPath id={`${idp}-clip`}>
						<path d={CEREBRUM_D} />
					</clipPath>
				</defs>
				{/* Halo behind the brain (lit variant only). */}
				<path
					d={CEREBRUM_D}
					fill={TOKENS.accent}
					opacity={lit * 0.3}
					filter={`url(#${idp}-blur)`}
				/>
				{/* Dark brain. */}
				<path d={CEREBRUM_D} fill={darkFill} />
				<path d={CEREBELLUM_D} fill={darkFill} />
				<path d={BRAINSTEM_D} fill={darkFill} />
				{/* Lit brain (fades in over the dark one in S02). */}
				<g opacity={lit}>
					<path d={CEREBRUM_D} fill={`url(#${idp}-lit)`} />
					<path d={CEREBELLUM_D} fill="#E85A10" />
					<path d={BRAINSTEM_D} fill="#E85A10" />
				</g>
				{/* Gyri (fold lines) — darker on the dark brain, darker orange on the lit one. */}
				<g
					fill="none"
					stroke={lit > 0.5 ? "#C24A0A" : gyriDark}
					strokeWidth="10"
					strokeLinecap="round"
					opacity={0.85}
				>
					{GYRI.map((d, i) => (
						<path key={i} d={d} />
					))}
				</g>
				{/* Cerebellum striations. */}
				<g
					fill="none"
					stroke={lit > 0.5 ? "#C24A0A" : gyriDark}
					strokeWidth="7"
					strokeLinecap="round"
					opacity={0.7}
				>
					{CEREBELLUM_LINES.map((d, i) => (
						<path key={i} d={d} />
					))}
				</g>
				{/* The glowing region (frontal lobe, lower-left) — clipped to the brain. */}
				<g clipPath={`url(#${idp}-clip)`} opacity={variant === "lit" ? 0 : glow}>
					<ellipse
						cx="255"
						cy="365"
						rx="125"
						ry="95"
						fill={`url(#${idp}-glow)`}
						filter={`url(#${idp}-blur)`}
					/>
					<ellipse cx="255" cy="365" rx="105" ry="78" fill={`url(#${idp}-glow)`} />
				</g>
			</svg>
		</div>
	);
};

// ---------------------------------------------------------------------------
// ExpertCard: one expert in the grid — a small rounded card with a tiny
// icon glyph (Aa = words, 7 = numbers, </> = code, ≡ = book). v2 replaces
// v1's bare dots: the experts are cards, not dots.
// ---------------------------------------------------------------------------
const GLYPHS = ["Aa", "7", "</>", "≡"];

export const ExpertCard: React.FC<{
	index: number;
	x: number;
	y: number;
	size?: number;
	lit?: boolean;
	helper?: boolean;
}> = ({index, x, y, size = 40, lit = false, helper = false}) => {
	return (
		<div
			style={{
				position: "absolute",
				left: x,
				top: y,
				width: size,
				height: size,
				borderRadius: 9,
				backgroundColor: helper
					? TOKENS.green
					: lit
						? TOKENS.blue
						: TOKENS.tan,
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
				fontFamily: "Inter, sans-serif",
				fontWeight: 800,
				fontSize: size * 0.42,
				color: helper || lit ? "#FFFFFF" : TOKENS.text,
				boxShadow: "0 2px 6px rgba(18,16,12,0.12)",
			}}
		>
			{helper ? "✓" : GLYPHS[index % GLYPHS.length]}
		</div>
	);
};

// ---------------------------------------------------------------------------
// BrainSplit (S04): the brain dissolves into a 16x16 grid of 256 expert
// cards. The spread starts at 0.66s local (on "not one brain", 25.56s
// film) and runs 1.2s. The helper card lights at helperAt — 7.58s local
// (32.48s film, on "helper"). v1 had 5.1s local = 30.00s film: 2.5s EARLY.
// "256 EXPERTS" pops at labelAt — 4.02s local (28.92s film, on "256").
// ---------------------------------------------------------------------------
const GRID_N = 16;
const GRID_SPACING = 46;
const GRID_ORIGIN = {x: 172, y: 520};
function gridPos(i: number) {
	return {
		x: GRID_ORIGIN.x + (i % GRID_N) * GRID_SPACING,
		y: GRID_ORIGIN.y + Math.floor(i / GRID_N) * GRID_SPACING,
	};
}
function brainPx(i: number) {
	const p = BRAIN_DOTS[i % BRAIN_DOTS.length];
	return {x: 160 + p.x * BRAIN_SPACING_X, y: 560 + p.y * BRAIN_SPACING_Y};
}

export const BrainSplit: React.FC<{
	helperAt?: number;
	labelAt?: number;
}> = ({helperAt = 7.58, labelAt = 4.02}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const spread = interpolate(t, [0.66, 1.86], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const brainOpacity = interpolate(t, [0.66, 1.26], [1, 0], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const helperScale = interpolate(t, [helperAt, helperAt + 0.3], [0.5, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const helperOpacity = interpolate(t, [helperAt, helperAt + 0.15], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const cards = Array.from({length: 256}, (_, i) => i);
	return (
		<>
			{/* The brain, dissolving as the cards spread. */}
			<BrainShape
				variant="dark"
				glowBase={0.35}
				opacity={brainOpacity}
				width={800}
				height={640}
				left={140}
				top={500}
				idp="s04"
			/>
			{cards.map((i) => {
				const b = brainPx(i);
				const g = gridPos(i);
				const x = b.x + (g.x - b.x) * spread;
				const y = b.y + (g.y - b.y) * spread;
				return (
					<div
						key={i}
						style={{position: "absolute", left: x, top: y, opacity: spread}}
					>
						<ExpertCard index={i} x={0} y={0} size={40} />
					</div>
				);
			})}
			{/* Helper card: always lit, green, top-right of the grid. */}
			<div
				style={{
					position: "absolute",
					left: 948,
					top: 520,
					transform: `scale(${helperScale})`,
					opacity: helperOpacity,
				}}
			>
				<ExpertCard index={0} x={0} y={0} size={48} helper />
			</div>
			<div
				style={{
					position: "absolute",
					left: 880,
					top: 580,
					fontFamily: "'JetBrains Mono', monospace",
					fontWeight: 700,
					fontSize: 26,
					letterSpacing: 2,
					color: TOKENS.green,
					opacity: helperOpacity,
					textAlign: "center",
					width: 180,
				}}
			>
				HELPER
				<br />
				ALWAYS ON
			</div>
			<KineticText
				text="256 EXPERTS"
				fontSize={140}
				top={1300}
				delay={labelAt}
				accentIdx={[0]}
			/>
		</>
	);
};

// ---------------------------------------------------------------------------
// ExpertGrid (S05a): the 16x16 grid of expert cards (smaller), the router
// pointer sweeping across it, 8 cards lighting blue one by one (on
// "eight", 37.20s film = 2.68s local), and the compare bar (grey 671B
// track at 7.04s local = 41.56s film; blue 37B fill at 9.50s local =
// 44.02s film).
// ---------------------------------------------------------------------------
const S05_SPACING = 40;
const S05_ORIGIN = {x: 220, y: 560};
function s05Pos(i: number) {
	return {
		x: S05_ORIGIN.x + (i % GRID_N) * S05_SPACING,
		y: S05_ORIGIN.y + Math.floor(i / GRID_N) * S05_SPACING,
	};
}

export const ExpertGrid: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	// Router pointer sweeps left -> right above the grid (0 -> 2.68s), then fades.
	const px = interpolate(t, [0, 2.68], [220, 820], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const pOpacity = interpolate(t, [2.68, 2.9], [1, 0], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	// Compare bar: grey 671B track appears at 7.04s; blue 37B fills at 9.50s.
	const barOpacity = interpolate(t, [7.04, 7.3], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const blueW = interpolate(t, [9.5, 10.0], [0, 50], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const setRef = useGsapTimeline((tl, els) => {
		if (els.card) {
			tl.fromTo(
				els.card,
				{opacity: 0, y: -30, scale: 0.9},
				{opacity: 1, y: 0, scale: 1, duration: 0.35, ease: "back.out(1.8)"},
				0,
			);
		}
		EXPERT_IDX.forEach((idx, k) => {
			const el = els[`e${idx}`];
			if (!el) {
				return;
			}
			tl.to(
				el,
				{backgroundColor: TOKENS.blue, duration: 0.12},
				2.68 + k * 0.08,
			);
			tl.fromTo(
				el,
				{scale: 1},
				{scale: 1.5, duration: 0.15, ease: "back.out(2)"},
				2.68 + k * 0.08,
			);
			tl.to(el, {scale: 1.2, duration: 0.15}, 2.68 + k * 0.08 + 0.2);
		});
	});
	const cards = Array.from({length: 256}, (_, i) => i);
	return (
		<>
			{/* Question card */}
			<div
				ref={setRef("card")}
				style={{
					position: "absolute",
					left: 300,
					top: 440,
					width: 480,
					backgroundColor: TOKENS.card,
					borderRadius: 20,
					padding: "22px 30px",
					boxShadow: "0 10px 30px rgba(18,16,12,0.18)",
					textAlign: "center",
					fontFamily: "Inter, sans-serif",
					fontWeight: 800,
					fontSize: 48,
					color: TOKENS.text,
				}}
			>
				What is 2 + 2?
			</div>
			{/* Router pointer */}
			<div
				style={{
					position: "absolute",
					left: px,
					top: 516,
					opacity: pOpacity,
					display: "flex",
					flexDirection: "column",
					alignItems: "center",
				}}
			>
				<div
					style={{
						width: 30,
						height: 30,
						borderRadius: "50%",
						backgroundColor: TOKENS.accent,
						border: "4px solid #FEF1CB",
					}}
				/>
				<div
					style={{
						width: 0,
						height: 0,
						borderLeft: "12px solid transparent",
						borderRight: "12px solid transparent",
						borderTop: `16px solid ${TOKENS.accent}`,
					}}
				/>
			</div>
			{/* The 256 expert cards */}
			{cards.map((i) => {
				const p = s05Pos(i);
				return (
					<div
						key={i}
						ref={setRef(`e${i}`)}
						style={{position: "absolute", left: p.x, top: p.y}}
					>
						<ExpertCard index={i} x={0} y={0} size={34} />
					</div>
				);
			})}
			{/* Helper card (always on, from S04) */}
			<div style={{position: "absolute", left: 872, top: 560}}>
				<ExpertCard index={0} x={0} y={0} size={40} helper />
			</div>
			<div
				style={{
					position: "absolute",
					left: 830,
					top: 612,
					fontFamily: "'JetBrains Mono', monospace",
					fontWeight: 700,
					fontSize: 22,
					letterSpacing: 1,
					color: TOKENS.green,
					textAlign: "center",
					width: 120,
				}}
			>
				HELPER
			</div>
			{/* Compare bar: 37B vs 671B */}
			<div
				style={{
					position: "absolute",
					left: 90,
					width: 900,
					top: 1280,
					opacity: barOpacity,
				}}
			>
				<div
					style={{
						display: "flex",
						justifyContent: "space-between",
						fontFamily: "'JetBrains Mono', monospace",
						fontWeight: 700,
						fontSize: 36,
						marginBottom: 12,
					}}
				>
					<span style={{color: TOKENS.blue}}>37B</span>
					<span style={{color: TOKENS.text, opacity: 0.6}}>671B</span>
				</div>
				<div
					style={{
						height: 56,
						backgroundColor: TOKENS.grey,
						borderRadius: 8,
						overflow: "hidden",
					}}
				>
					<div
						style={{
							height: "100%",
							width: blueW,
							backgroundColor: TOKENS.blue,
						}}
					/>
				</div>
				<div
					style={{
						fontFamily: "'JetBrains Mono', monospace",
						fontWeight: 700,
						fontSize: 28,
						letterSpacing: 2,
						color: TOKENS.text,
						opacity: 0.6,
						textAlign: "center",
						marginTop: 14,
					}}
				>
					THE REST STAY ASLEEP
				</div>
			</div>
		</>
	);
};

// ---------------------------------------------------------------------------
// HospitalRoom (S05b): a proper flat hospital room. Three beds along the
// bottom, each with a sleeping figure (dim grey, "Zzz" above at 1.14s
// local = 47.06s film, on "you"). One doctor standing at the left, lit
// orange at 0.28s local (46.20s film, on "hospital"). A red-cross sign on
// the wall. v1 had four standing doctors — this is a room, not a lineup.
// ---------------------------------------------------------------------------
const SleepingFigure: React.FC<{x: number}> = ({x}) => {
	return (
		<div style={{position: "absolute", left: x, top: 0, width: 200, height: 130}}>
			{/* Bed frame + mattress */}
			<div
				style={{
					position: "absolute",
					left: 0,
					top: 44,
					width: 200,
					height: 86,
					backgroundColor: "#FFFFFF",
					border: `5px solid ${TOKENS.text}`,
					borderRadius: 12,
				}}
			/>
			{/* Pillow */}
			<div
				style={{
					position: "absolute",
					left: 12,
					top: 54,
					width: 46,
					height: 34,
					backgroundColor: TOKENS.bg,
					border: `3px solid ${TOKENS.text}`,
					borderRadius: 8,
				}}
			/>
			{/* Head + body under a blue-grey blanket (dim = asleep). */}
			<div
				style={{
					position: "absolute",
					left: 64,
					top: 56,
					width: 38,
					height: 38,
					borderRadius: "50%",
					backgroundColor: TOKENS.tan,
					border: `3px solid ${TOKENS.text}`,
				}}
			/>
			<div
				style={{
					position: "absolute",
					left: 104,
					top: 62,
					width: 84,
					height: 46,
					borderRadius: 23,
					backgroundColor: "#A8B8D0",
					border: `3px solid ${TOKENS.text}`,
				}}
			/>
		</div>
	);
};

export const HospitalRoom: React.FC = () => {
	const setRef = useGsapTimeline((tl, els) => {
		// The doctor lights up at 0.28s (on "hospital").
		if (els.head) {
			tl.fromTo(
				els.head,
				{backgroundColor: TOKENS.grey},
				{backgroundColor: TOKENS.accent, duration: 0.25},
				0.28,
			);
		}
		if (els.body) {
			tl.fromTo(
				els.body,
				{backgroundColor: TOKENS.grey},
				{backgroundColor: TOKENS.accent, duration: 0.25},
				0.28,
			);
		}
		if (els.awake) {
			tl.fromTo(
				els.awake,
				{opacity: 0},
				{opacity: 1, duration: 0.25},
				0.28,
			);
		}
		if (els.zzz) {
			tl.fromTo(
				els.zzz,
				{opacity: 0},
				{opacity: 1, duration: 0.25},
				1.14,
			);
		}
	});
	return (
		<div
			style={{
				position: "absolute",
				left: 90,
				top: 600,
				width: 900,
				height: 460,
				backgroundColor: TOKENS.card,
				borderRadius: 24,
				boxShadow: "0 18px 50px rgba(18,16,12,0.18)",
				overflow: "hidden",
			}}
		>
			{/* Red-cross sign on the wall. */}
			<div
				style={{
					position: "absolute",
					left: 30,
					top: 28,
					width: 76,
					height: 76,
					borderRadius: "50%",
					backgroundColor: "#FFFFFF",
					border: `4px solid ${TOKENS.text}`,
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
				}}
			>
				<div style={{position: "relative", width: 36, height: 36}}>
					<div
						style={{
							position: "absolute",
							left: 13,
							top: 0,
							width: 10,
							height: 36,
							backgroundColor: TOKENS.red,
						}}
					/>
					<div
						style={{
							position: "absolute",
							left: 0,
							top: 13,
							width: 36,
							height: 10,
							backgroundColor: TOKENS.red,
						}}
					/>
				</div>
			</div>
			{/* Floor band. */}
			<div
				style={{
					position: "absolute",
					left: 0,
					right: 0,
					bottom: 0,
					height: 70,
					backgroundColor: "#E3D3A4",
				}}
			/>
			{/* The one doctor, standing at the left. */}
			<div
				style={{
					position: "absolute",
					left: 130,
					top: 110,
					width: 150,
					display: "flex",
					flexDirection: "column",
					alignItems: "center",
				}}
			>
				<div
					ref={setRef("head")}
					style={{
						width: 66,
						height: 66,
						borderRadius: "50%",
						backgroundColor: TOKENS.grey,
					}}
				/>
				<div
					ref={setRef("body")}
					style={{
						width: 96,
						height: 170,
						borderRadius: "20px 20px 12px 12px",
						backgroundColor: TOKENS.grey,
						marginTop: 10,
						position: "relative",
						display: "flex",
						alignItems: "center",
						justifyContent: "center",
					}}
				>
					{/* Stethoscope: a dark U + disc. */}
					<svg width="70" height="110" viewBox="0 0 70 110">
						<path
							d="M 18 8 C 18 55, 52 55, 52 8"
							fill="none"
							stroke="#12100C"
							strokeWidth="6"
							strokeLinecap="round"
						/>
						<circle cx="35" cy="88" r="12" fill="#12100C" />
					</svg>
				</div>
				<div
					ref={setRef("awake")}
					style={{
						fontFamily: "'JetBrains Mono', monospace",
						fontWeight: 700,
						fontSize: 26,
						letterSpacing: 2,
						color: TOKENS.green,
						marginTop: 14,
					}}
				>
					AWAKE
				</div>
			</div>
			{/* Three beds with sleeping figures. */}
			<div
				style={{
					position: "absolute",
					left: 300,
					top: 250,
					width: 570,
					height: 140,
				}}
			>
				<SleepingFigure x={0} />
				<SleepingFigure x={190} />
				<SleepingFigure x={380} />
			</div>
			{/* "Zzz" above the three sleeping figures. */}
			<div
				ref={setRef("zzz")}
				style={{
					position: "absolute",
					left: 300,
					top: 180,
					width: 570,
					display: "flex",
					justifyContent: "space-around",
					pointerEvents: "none",
				}}
			>
				{[0, 1, 2].map((i) => (
					<div
						key={i}
						style={{
							fontFamily: "Inter, sans-serif",
							fontWeight: 800,
							fontStyle: "italic",
							fontSize: 40,
							color: TOKENS.text,
							opacity: 0.45,
						}}
					>
						Zzz
					</div>
				))}
			</div>
		</div>
	);
};

// ---------------------------------------------------------------------------
// NotebookShrink (S06): a proper notebook — spine, spiral rings, a red
// margin line, ruled lines that fill one by one (from 3.92s local =
// 53.50s film, on "write down every word"), then the whole book shrinks
// at 7.36s local (56.94s film, on "squeezes") into a small one ("A SHORT
// SUMMARY"). "MLA" pops at 13.24s local (62.82s film, on "MLA").
// v1's shrink started at 5.42s local = 55.00s film ("huge notebook"):
// 1.94s EARLY. Fixed here.
// ---------------------------------------------------------------------------
export const NotebookShrink: React.FC<{mlaAt?: number}> = ({mlaAt = 13.24}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const scale = interpolate(t, [7.36, 8.36], [1, 0.45], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const label = t < 8.36 ? "EVERY WORD" : "A SHORT SUMMARY";
	const setRef = useGsapTimeline((tl, els) => {
		if (els.book) {
			tl.fromTo(
				els.book,
				{opacity: 0, scale: 0.9, y: 30},
				{opacity: 1, scale: 1, y: 0, duration: 0.35, ease: "back.out(1.8)"},
				0,
			);
		}
		for (let i = 0; i < 12; i++) {
			const el = els[`l${i}`];
			if (!el) {
				continue;
			}
			tl.fromTo(
				el,
				{opacity: 0},
				{opacity: 1, duration: 0.12},
				3.92 + i * 0.12,
			);
		}
		if (els.mla) {
			tl.fromTo(
				els.mla,
				{opacity: 0, scale: 1.4},
				{opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2)"},
				mlaAt,
			);
		}
	});
	const lines = Array.from({length: 12}, (_, i) => i);
	return (
		<>
			<div
				style={{
					position: "absolute",
					left: 0,
					right: 0,
					top: 480,
					textAlign: "center",
					fontFamily: "'JetBrains Mono', monospace",
					fontWeight: 700,
					fontSize: 40,
					letterSpacing: 4,
					color: TOKENS.text,
				}}
			>
				{label}
			</div>
			{/* Outer wrapper carries the React shrink scale; the inner "book"
			    div is the one GSAP pops in — the two transforms must live on
			    DIFFERENT elements or GSAP's inline transform wins. */}
			<div
				style={{
					position: "absolute",
					left: 220,
					top: 560,
					width: 640,
					height: 720,
					transform: `scale(${scale})`,
					transformOrigin: "center center",
				}}
			>
				<div
					ref={setRef("book")}
					style={{position: "absolute", inset: 0}}
				>
					<div
						style={{
							width: "100%",
							height: "100%",
							backgroundColor: TOKENS.card,
							borderRadius: 16,
							boxShadow: "0 18px 50px rgba(18,16,12,0.18)",
							padding: "70px 60px 40px 110px",
							position: "relative",
						}}
					>
						{/* Spine strip on the left edge. */}
						<div
							style={{
								position: "absolute",
								left: 0,
								top: 0,
								bottom: 0,
								width: 14,
								backgroundColor: "#E8D9A8",
								borderRadius: "16px 0 0 16px",
							}}
						/>
						{/* Red margin line. */}
						<div
							style={{
								position: "absolute",
								left: 84,
								top: 40,
								bottom: 40,
								width: 4,
								backgroundColor: TOKENS.red,
								opacity: 0.55,
							}}
						/>
						{lines.map((i) => (
							<div
								key={i}
								ref={setRef(`l${i}`)}
								style={{
									height: 6,
									backgroundColor: "#A8B8D0",
									borderRadius: 3,
									marginBottom: 42,
								}}
							/>
						))}
					</div>
					{/* Spiral binding */}
					{Array.from({length: 8}, (_, i) => (
						<div
							key={i}
							style={{
								position: "absolute",
								left: 18,
								top: 60 + i * 80,
								width: 28,
								height: 28,
								borderRadius: "50%",
								border: `6px solid ${TOKENS.text}`,
								backgroundColor: TOKENS.card,
							}}
						/>
					))}
				</div>
			</div>
			<div
				ref={setRef("mla")}
				style={{
					position: "absolute",
					left: 0,
					right: 0,
					top: 1400,
					display: "flex",
					justifyContent: "center",
				}}
			>
				<div
					style={{
						fontFamily: "'JetBrains Mono', monospace",
						fontWeight: 700,
						fontSize: 56,
						letterSpacing: 6,
						color: "#FFFFFF",
						backgroundColor: TOKENS.accent,
						borderRadius: 999,
						padding: "16px 40px",
					}}
				>
					MLA
				</div>
			</div>
		</>
	);
};

// ---------------------------------------------------------------------------
// PracticeLoop (S07): a proper worksheet. "17 x 3 = ?" types on from
// 2.96s local (66.82s film, on "sums"). Step 1 at 4.08s local (67.94s,
// on "Try"). Step 2 at 4.58s local (68.44s, on "check"). The red X lands
// at 5.34s local (69.20s, on "wrong") — v1 had 4.14s local = 68.00s film:
// 1.2s EARLY. The corrected step + tries 1 -> 2 at 6.00s local (69.86s,
// on "again"). The green check at 7.24s local (71.10s, on "right").
// The "R1" pill pops at 8.72s local (72.58s film, on "R1") — new in v2.
// Maths: 17x3 = 51. Wrong path: 17+17=34, 34+15=49.
// ---------------------------------------------------------------------------
const SUM_CHARS = ["1", "7", " ", "×", " ", "3", " ", "=", " ", "?"];

export const PracticeLoop: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const show51 = t >= 7.24;
	const step2Opacity = interpolate(t, [6.0, 6.26], [1, 0], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const step2bOpacity = interpolate(t, [6.0, 6.26], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const xOpacity = interpolate(t, [6.0, 6.26], [1, 0], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const tries = Math.round(
		interpolate(t, [6.0, 6.26], [1, 2], {
			extrapolateLeft: "clamp",
			extrapolateRight: "clamp",
		}),
	);
	const r1Opacity = interpolate(t, [8.72, 8.9], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const r1Scale = interpolate(t, [8.72, 9.0], [1.4, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const setRef = useGsapTimeline((tl, els) => {
		SUM_CHARS.forEach((_, i) => {
			const el = els[`c${i}`];
			if (!el) {
				return;
			}
			tl.fromTo(
				el,
				{opacity: 0},
				{opacity: 1, duration: 0.08},
				2.96 + i * 0.12,
			);
		});
		if (els.s1) {
			tl.fromTo(
				els.s1,
				{opacity: 0, y: 20, scale: 0.95},
				{opacity: 1, y: 0, scale: 1, duration: 0.3, ease: "back.out(1.8)"},
				4.08,
			);
		}
		if (els.s2) {
			tl.fromTo(
				els.s2,
				{opacity: 0, y: 20, scale: 0.95},
				{opacity: 1, y: 0, scale: 1, duration: 0.3, ease: "back.out(1.8)"},
				4.58,
			);
		}
	});
	const stepCard = {
		backgroundColor: TOKENS.card,
		borderRadius: 18,
		boxShadow: "0 10px 30px rgba(18,16,12,0.15)",
		padding: "26px 40px",
		fontFamily: "'JetBrains Mono', monospace",
		fontWeight: 700,
		fontSize: 56,
		color: TOKENS.text,
		textAlign: "center" as const,
	};
	return (
		<>
			{/* The worksheet paper. */}
			<div
				style={{
					position: "absolute",
					left: 90,
					top: 460,
					width: 900,
					height: 720,
					backgroundColor: "#FFFDF4",
					borderRadius: 16,
					boxShadow: "0 18px 50px rgba(18,16,12,0.18)",
				}}
			>
				<div
					style={{
						position: "absolute",
						left: 40,
						top: 30,
						fontFamily: "'JetBrains Mono', monospace",
						fontWeight: 700,
						fontSize: 28,
						letterSpacing: 5,
						color: TOKENS.text,
						opacity: 0.55,
					}}
				>
					WORKSHEET
				</div>
				<div
					style={{
						position: "absolute",
						left: 70,
						top: 80,
						bottom: 30,
						width: 4,
						backgroundColor: TOKENS.red,
						opacity: 0.55,
					}}
				/>
			</div>
			{/* The sum, typed on */}
			<div
				style={{
					position: "absolute",
					left: 0,
					right: 0,
					top: 540,
					textAlign: "center",
					fontFamily: "'JetBrains Mono', monospace",
					fontWeight: 700,
					fontSize: 96,
					color: TOKENS.text,
				}}
			>
				{SUM_CHARS.map((ch, i) => {
					const isAnswer = i === SUM_CHARS.length - 1;
					return (
						<span
							key={i}
							ref={setRef(`c${i}`)}
							style={{
								color: isAnswer && show51 ? TOKENS.green : TOKENS.text,
							}}
						>
							{isAnswer && show51 ? "51" : ch}
						</span>
					);
				})}
			</div>
			{/* Step 1: 17 + 17 = 34 */}
			<div
				ref={setRef("s1")}
				style={{position: "absolute", left: 190, width: 700, top: 700, ...stepCard}}
			>
				17 + 17 = 34
			</div>
			{/* Step 2 (wrong): 34 + 15 = 49 — crossed out when corrected. */}
			<div
				ref={setRef("s2")}
				style={{
					position: "absolute",
					left: 190,
					width: 700,
					top: 840,
					opacity: step2Opacity,
					...stepCard,
				}}
			>
				34 + 15 ={" "}
				<span style={{color: t >= 5.34 ? TOKENS.red : TOKENS.text}}>49</span>
				{t >= 5.34 && (
					<div
						style={{
							position: "absolute",
							left: 40,
							right: 40,
							top: "50%",
							height: 6,
							backgroundColor: TOKENS.red,
							borderRadius: 3,
							transform: "rotate(-2deg)",
						}}
					/>
				)}
			</div>
			{/* Step 2 (corrected): 34 + 17 = 51 */}
			<div
				style={{
					position: "absolute",
					left: 190,
					width: 700,
					top: 840,
					opacity: step2bOpacity,
					...stepCard,
				}}
			>
				34 + 17 = <span style={{color: TOKENS.green}}>51</span>
			</div>
			{/* Red X on the wrong answer, then the green check */}
			<div style={{opacity: xOpacity}}>
				<Stamp kind="x" top={820} left={830} at={5.34} size={110} />
			</div>
			<Stamp kind="check" top={820} left={830} at={7.24} size={110} />
			{/* Tries counter */}
			<div
				style={{
					position: "absolute",
					left: 0,
					right: 0,
					top: 1060,
					textAlign: "center",
					fontFamily: "'JetBrains Mono', monospace",
					fontWeight: 700,
					fontSize: 44,
					letterSpacing: 3,
					color: TOKENS.text,
				}}
			>
				TRIES: {tries}
			</div>
			{/* R1 pill — pops when the voice names R1 (72.58s film). */}
			<div
				style={{
					position: "absolute",
					right: 130,
					top: 500,
					opacity: r1Opacity,
					transform: `scale(${r1Scale})`,
				}}
			>
				<div
					style={{
						fontFamily: "'JetBrains Mono', monospace",
						fontWeight: 700,
						fontSize: 44,
						letterSpacing: 4,
						color: "#FFFFFF",
						backgroundColor: TOKENS.accent,
						borderRadius: 999,
						padding: "12px 30px",
					}}
				>
					R1
				</div>
			</div>
		</>
	);
};

// ---------------------------------------------------------------------------
// ThreeCards (S08): 8 EXPERTS / TINY NOTEBOOK / PRACTICE pop in, slide
// together into the DEEPSEEK wordmark; a small brain shows only its
// glowing region (v2: a real BrainShape, not v1's dot brain).
// Cards converge at 3.52s local (77.64s film, on "The right experts").
// Wordmark at 3.88s local (78.00s). Mini brain at 4.88s local (79.00s).
// ---------------------------------------------------------------------------
export const ThreeCards: React.FC<{brainAt?: number}> = ({brainAt = 4.88}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const converge = interpolate(t, [3.52, 4.14], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const fade = interpolate(t, [3.9, 4.3], [1, 0], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const brainOpacity = interpolate(t, [brainAt, brainAt + 0.2], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const setRef = useGsapTimeline((tl, els) => {
		["c0", "c1", "c2"].forEach((k, i) => {
			const el = els[k];
			if (!el) {
				return;
			}
			tl.fromTo(
				el,
				{opacity: 0, scale: 0.8, y: 40},
				{opacity: 1, scale: 1, y: 0, duration: 0.35, ease: "back.out(1.8)"},
				i * 0.4,
			);
		});
	});
	const cardStyle: React.CSSProperties = {
		width: 280,
		height: 380,
		backgroundColor: TOKENS.card,
		borderRadius: 24,
		boxShadow: "0 14px 40px rgba(18,16,12,0.16)",
		display: "flex",
		flexDirection: "column",
		alignItems: "center",
		justifyContent: "center",
		gap: 18,
	};
	const labelStyle: React.CSSProperties = {
		fontFamily: "'JetBrains Mono', monospace",
		fontWeight: 700,
		fontSize: 30,
		letterSpacing: 2,
		color: TOKENS.text,
		textAlign: "center",
	};
	return (
		<>
			<div
				style={{
					position: "absolute",
					left: 90,
					top: 640,
					display: "flex",
					gap: 30,
					opacity: fade,
				}}
			>
				<div
					ref={setRef("c0")}
					style={{...cardStyle, transform: `translateX(${300 * converge}px)`}}
				>
					<div style={{fontFamily: "Anton, sans-serif", fontSize: 140, lineHeight: 1, color: TOKENS.blue}}>
						8
					</div>
					<div style={labelStyle}>EXPERTS</div>
				</div>
				<div
					ref={setRef("c1")}
					style={{...cardStyle, transform: `translateX(0px)`}}
				>
					<div
						style={{
							width: 90,
							height: 110,
							backgroundColor: TOKENS.bg,
							borderRadius: 8,
							border: `4px solid ${TOKENS.text}`,
							padding: "16px 12px",
							display: "flex",
							flexDirection: "column",
							gap: 12,
						}}
					>
						<div style={{height: 6, backgroundColor: TOKENS.grey, borderRadius: 3}} />
						<div style={{height: 6, backgroundColor: TOKENS.grey, borderRadius: 3}} />
						<div style={{height: 6, backgroundColor: TOKENS.grey, borderRadius: 3}} />
					</div>
					<div style={labelStyle}>
						TINY
						<br />
						NOTEBOOK
					</div>
				</div>
				<div
					ref={setRef("c2")}
					style={{...cardStyle, transform: `translateX(${-300 * converge}px)`}}
				>
					<div
						style={{
							width: 110,
							height: 110,
							borderRadius: "50%",
							border: `8px solid ${TOKENS.green}`,
							display: "flex",
							alignItems: "center",
							justifyContent: "center",
							fontFamily: "Inter, sans-serif",
							fontWeight: 800,
							fontSize: 64,
							color: TOKENS.green,
						}}
					>
						✓
					</div>
					<div style={labelStyle}>PRACTICE</div>
				</div>
			</div>
			<KineticText
				text="DEEPSEEK"
				fontSize={190}
				top={700}
				delay={3.88}
				byLetter
			/>
			<BrainShape
				variant="dark"
				glowBase={0.8}
				opacity={brainOpacity}
				width={440}
				height={352}
				left={320}
				top={1050}
				idp="s08"
			/>
		</>
	);
};

// ---------------------------------------------------------------------------
// CTARow (S09): LIKE / SAVE / SHARE icons. v2: NO brand mark — the
// "THE WRAPPER ECONOMY" text is removed from every frame.
// ---------------------------------------------------------------------------
const Icon: React.FC<{kind: "heart" | "bookmark" | "plane"}> = ({kind}) => {
	const paths = {
		heart:
			"M50 88 C20 60 5 40 5 25 C5 10 18 2 30 2 C40 2 47 8 50 14 C53 8 60 2 70 2 C82 2 95 10 95 25 C95 40 80 60 50 88 Z",
		bookmark: "M25 5 L75 5 L75 95 L50 75 L25 95 Z",
		plane: "M5 50 L95 5 L68 95 L50 68 Z",
	};
	return (
		<svg width="100" height="100" viewBox="0 0 100 100">
			<path d={paths[kind]} fill={TOKENS.text} />
		</svg>
	);
};

export const CTARow: React.FC = () => {
	const setRef = useGsapTimeline((tl, els) => {
		["i0", "i1", "i2"].forEach((k, i) => {
			const el = els[k];
			if (!el) {
				return;
			}
			tl.fromTo(
				el,
				{opacity: 0, scale: 0.6, y: 30},
				{opacity: 1, scale: 1, y: 0, duration: 0.35, ease: "back.out(1.8)"},
				i * 0.3,
			);
		});
	});
	const group: React.CSSProperties = {
		display: "flex",
		flexDirection: "column",
		alignItems: "center",
		gap: 20,
		width: 280,
	};
	const label: React.CSSProperties = {
		fontFamily: "Anton, sans-serif",
		fontSize: 64,
		letterSpacing: 2,
		color: TOKENS.text,
	};
	return (
		<div
			style={{
				position: "absolute",
				left: 90,
				top: 640,
				display: "flex",
				gap: 30,
			}}
		>
			<div ref={setRef("i0")} style={group}>
				<Icon kind="heart" />
				<div style={label}>LIKE</div>
			</div>
			<div ref={setRef("i1")} style={group}>
				<Icon kind="bookmark" />
				<div style={label}>SAVE</div>
			</div>
			<div ref={setRef("i2")} style={group}>
				<Icon kind="plane" />
				<div style={label}>SHARE</div>
			</div>
		</div>
	);
};

// ---------------------------------------------------------------------------
// QuestionCard: a small cream card with a question (S02, S05a style).
// ---------------------------------------------------------------------------
export const QuestionCard: React.FC<{
	text: string;
	top: number;
	delay?: number;
	left?: number;
	width?: number;
}> = ({text, top, delay = 0, left = 300, width = 480}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const scale = interpolate(t, [delay, delay + 0.3], [0.9, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const opacity = interpolate(t, [delay, delay + 0.2], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return (
		<div
			style={{
				position: "absolute",
				left,
				top,
				width,
				backgroundColor: TOKENS.card,
				borderRadius: 20,
				padding: "22px 30px",
				boxShadow: "0 10px 30px rgba(18,16,12,0.18)",
				textAlign: "center",
				fontFamily: "Inter, sans-serif",
				fontWeight: 800,
				fontSize: 48,
				color: TOKENS.text,
				transform: `scale(${scale})`,
				opacity,
			}}
		>
			{text}
		</div>
	);
};

// ---------------------------------------------------------------------------
// FillBar: a horizontal bar that fills left-to-right between `from` and `to`
// (shot-local seconds), with a small punch when it lands.
// ---------------------------------------------------------------------------
export const FillBar: React.FC<{
	top: number;
	from: number;
	to: number;
	label: string;
	color?: string;
}> = ({top, from, to, label, color = TOKENS.accent}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const fill = interpolate(t, [from, to], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const punch = interpolate(t, [to, to + 0.15], [1, 1.04], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return (
		<div style={{position: "absolute", left: 90, width: 900, top}}>
			<div
				style={{
					fontFamily: "'JetBrains Mono', monospace",
					fontWeight: 700,
					fontSize: 32,
					letterSpacing: 3,
					color: TOKENS.text,
					marginBottom: 12,
				}}
			>
				{label}
			</div>
			<div
				style={{
					height: 56,
					backgroundColor: TOKENS.grey,
					borderRadius: 8,
					overflow: "hidden",
					transform: `scale(${punch})`,
				}}
			>
				<div
					style={{height: "100%", width: `${fill * 100}%`, backgroundColor: color}}
				/>
			</div>
		</div>
	);
};
