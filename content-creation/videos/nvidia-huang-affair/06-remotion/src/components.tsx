import {
	AbsoluteFill,
	CanvasImage,
	Easing,
	Img,
	interpolate,
	staticFile,
	useCurrentFrame,
	useVideoConfig,
} from "remotion";
import {CAPTIONS} from "./captions";

// NVIDIA / Jensen Huang tokens (04-design/style-spec.json — v21 exposé grammar).
export const TOKENS = {
	paper: "#E9E7E2",
	paperDark: "#D8D4CC",
	ink: "#141414",
	bgBlack: "#0B0D10",
	textOnBlack: "#F5F5F2",
	heroRed: "#E8442A",
	accent: "#FFD400", // highlighter yellow — marker sweeps, active caption word
	serifGrey: "#6B6257",
	nvidiaGreen: "#76B900", // logo only
	muted: "#9AA0A6",
};

// Stage lookup by film time (locked storyboard). Captions change text colour
// with the stage; the active-word box is the same everywhere.
export const STAGE_RANGES: {start: number; end: number; stage: "black" | "paper"}[] = [
	{start: 0, end: 4.42, stage: "black"},
	{start: 4.42, end: 31.3, stage: "paper"},
	{start: 31.3, end: 41.04, stage: "black"},
	{start: 41.04, end: 50.06, stage: "paper"},
	{start: 50.06, end: 53.38, stage: "black"},
	{start: 53.38, end: 60.18, stage: "paper"},
	{start: 60.18, end: 67.38, stage: "black"},
	{start: 67.38, end: 70.8, stage: "paper"},
];

export function stageAt(t: number): "black" | "paper" {
	const r = STAGE_RANGES.find((x) => t >= x.start && t < x.end);
	return r ? r.stage : "black";
}

// ---------------------------------------------------------------------------
// Camera: a directed camera move — scale + translate on keyframe stops.
// Stops must NEVER have a flat plateau — scale must drift continuously,
// or freezedetect flags the shot. Every scaleStops below is strictly
// monotonic.
// ---------------------------------------------------------------------------
type Stops = [number, number][];

function stopsAt(stops: Stops, p: number): number {
	if (p <= stops[0][0]) {
		return stops[0][1];
	}
	for (let i = 0; i < stops.length - 1; i++) {
		const [p0, v0] = stops[i];
		const [p1, v1] = stops[i + 1];
		if (p >= p0 && p <= p1) {
			const f = p1 === p0 ? 1 : (p - p0) / (p1 - p0);
			return v0 + (v1 - v0) * f;
		}
	}
	return stops[stops.length - 1][1];
}

export const Camera: React.FC<{
	frames: number;
	origin?: string;
	scaleStops?: Stops;
	xStops?: Stops;
	yStops?: Stops;
	children: React.ReactNode;
}> = ({frames, origin = "50% 50%", scaleStops, xStops, yStops, children}) => {
	const frame = useCurrentFrame();
	const p = frames <= 1 ? 1 : frame / (frames - 1);
	const s = scaleStops ? stopsAt(scaleStops, p) : 1;
	const x = xStops ? stopsAt(xStops, p) : 0;
	const y = yStops ? stopsAt(yStops, p) : 0;
	return (
		<div
			style={{
				width: "100%",
				height: "100%",
				transformOrigin: origin,
				transform: `scale(${s}) translate(${x}px, ${y}px)`,
			}}
		>
			{children}
		</div>
	);
};

// ---------------------------------------------------------------------------
// ShotEnter: the transition INTO this shot. Hard cut = no wrapper.
// whip = quick 0.2s slide (S07, S14 only). fade = 0.4s cover lift.
// ---------------------------------------------------------------------------
export const ShotEnter: React.FC<{
	enter: "slide" | "whip" | "fade" | "none";
	children: React.ReactNode;
}> = ({enter, children}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	if (enter === "slide" || enter === "whip") {
		const dur = enter === "whip" ? 0.2 : 0.35;
		const x = interpolate(t, [0, dur], [1080, 0], {
			easing: Easing.out(Easing.cubic),
			extrapolateLeft: "clamp",
			extrapolateRight: "clamp",
		});
		return (
			<div
				style={{
					width: "100%",
					height: "100%",
					transform: `translateX(${x}px)`,
				}}
			>
				{children}
			</div>
		);
	}
	if (enter === "fade") {
		const o = interpolate(t, [0, 0.4], [1, 0], {
			extrapolateLeft: "clamp",
			extrapolateRight: "clamp",
		});
		return (
			<>
				{children}
				<AbsoluteFill
					style={{
						backgroundColor: TOKENS.bgBlack,
						opacity: o,
						pointerEvents: "none",
					}}
				/>
			</>
		);
	}
	return <>{children}</>;
};

// ---------------------------------------------------------------------------
// Captions (composition-level): word-by-word from whisper timings.
// Fixed band y 1250-1450 (style-spec), Inter ExtraBold 72px, centred.
// Inactive words: ink on paper stages, #F5F5F2 on black stages.
// Active word (ONE treatment for the whole video): solid #FFD400 box,
// black text — legible on both stages.
// ---------------------------------------------------------------------------
export const Captions: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const chunk = CAPTIONS.find((c) => t >= c.start && t < c.end);
	if (!chunk) {
		return null;
	}
	const stage = stageAt(t);
	const inactive = stage === "paper" ? TOKENS.ink : TOKENS.textOnBlack;
	const activeIdx = chunk.words.reduce(
		(acc, w, i) => (t >= w.start ? i : acc),
		-1,
	);
	return (
		<div
			style={{
				position: "absolute",
				left: 0,
				right: 0,
				top: 1250,
				height: 200,
				display: "flex",
				justifyContent: "center",
				alignItems: "flex-start",
				pointerEvents: "none",
			}}
		>
			<div
				style={{
					display: "flex",
					flexWrap: "wrap",
					justifyContent: "center",
					maxWidth: 960,
					fontFamily: "Inter, sans-serif",
					fontWeight: 800,
					fontSize: 72,
					lineHeight: 1.15,
					textAlign: "center",
				}}
			>
				{chunk.words.map((w, i) =>
					i === activeIdx ? (
						<span
							key={i}
							style={{
								position: "relative",
								display: "inline-block",
								color: TOKENS.ink,
								backgroundColor: TOKENS.accent,
								borderRadius: 10,
								padding: "2px 14px",
								margin: "0 4px",
							}}
						>
							{w.text}
						</span>
					) : (
						<span
							key={i}
							style={{
								display: "inline-block",
								color: inactive,
								padding: "2px 4px",
								margin: "0 4px",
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

// ---------------------------------------------------------------------------
// HeroWord: one giant Anton hero word. Pops in hard (scale 0.7 -> 1,
// spring, 0.3s) exactly at `delay` (shot-local seconds). Never animates
// smoothly — it lands.
// ---------------------------------------------------------------------------
export const HeroWord: React.FC<{
	text: string;
	fontSize: number;
	top: number;
	delay?: number;
	color?: string;
	left?: number;
	width?: number;
	textAlign?: "left" | "center";
}> = ({
	text,
	fontSize,
	top,
	delay = 0,
	color = TOKENS.heroRed,
	left = 60,
	width = 960,
	textAlign = "left",
}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const s = interpolate(t, [delay, delay + 0.3], [0.7, 1], {
		easing: Easing.spring({damping: 200}),
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
		output: "perceptual-scale",
	});
	// No opacity fade: the word is fully visible the instant it lands.
	// (An opacity ramp left frame 0 empty — QA requires image + text on
	// frame 0.) The pop is the scale, not a fade.
	if (t < delay) {
		return null;
	}
	return (
		<div
			style={{
				position: "absolute",
				top,
				left,
				width,
				textAlign,
				fontFamily: "Anton, 'Archivo Black', sans-serif",
				textTransform: "uppercase",
				color,
				fontSize,
				lineHeight: 0.95,
				scale: s,
				pointerEvents: "none",
			}}
		>
			{text}
		</div>
	);
};

// ---------------------------------------------------------------------------
// Connective: tiny italic-serif whisper under/over a hero word.
// Playfair Display italic. Fades in at `delay`.
// ---------------------------------------------------------------------------
export const Connective: React.FC<{
	text: string;
	top: number;
	delay?: number;
	left?: number;
}> = ({text, top, delay = 0, left = 60}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const o = interpolate(t, [delay, delay + 0.4], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	if (t < delay) {
		return null;
	}
	return (
		<div
			style={{
				position: "absolute",
				top,
				left,
				fontFamily: "'Playfair Display', Georgia, serif",
				fontStyle: "italic",
				color: TOKENS.serifGrey,
				fontSize: 48,
				lineHeight: 1.1,
				opacity: o,
				pointerEvents: "none",
			}}
		>
			{text}
		</div>
	);
};

// ---------------------------------------------------------------------------
// MarkerBar: the paper-highlighter sweep. A translucent yellow bar drawn
// over real document text (highlighter over print — text stays readable).
// scaleX 0 -> 1 over 0.35s starting exactly at `delay` (shot-local seconds).
// `solid` = opaque yellow behind rendered text (quote cards), not over an
// image.
// ---------------------------------------------------------------------------
export const MarkerBar: React.FC<{
	top: number;
	leftPct: number;
	widthPct: number;
	height: number;
	delay?: number;
	solid?: boolean;
}> = ({top, leftPct, widthPct, height, delay = 0, solid = false}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const sx = interpolate(t, [delay, delay + 0.35], [0, 1], {
		easing: Easing.bezier(0.16, 1, 0.3, 1),
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	if (t < delay) {
		return null;
	}
	return (
		<div
			style={{
				position: "absolute",
				top,
				left: `${leftPct}%`,
				width: `${widthPct}%`,
				height,
				backgroundColor: solid ? TOKENS.accent : "rgba(255, 212, 0, 0.55)",
				transformOrigin: "left center",
				transform: `scaleX(${sx})`,
				pointerEvents: "none",
			}}
		/>
	);
};

// ---------------------------------------------------------------------------
// BigNumber: hero count-up. 0 -> value over `dur` (0.8-1.2s, power2.out)
// starting at `delay`, then a scale punch 1.0 -> 1.06 -> 1.0.
// value is shown with one decimal; prefix/suffix wrap it.
// ---------------------------------------------------------------------------
export const BigNumber: React.FC<{
	value: number;
	decimals?: number;
	prefix?: string;
	suffix?: string;
	top: number;
	delay?: number;
	dur?: number;
	fontSize?: number;
	color?: string;
	left?: number;
}> = ({
	value,
	decimals = 1,
	prefix = "",
	suffix = "",
	top,
	delay = 0,
	dur = 1.0,
	fontSize = 170,
	color = TOKENS.ink,
	left = 60,
}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	if (t < delay) {
		return null;
	}
	const p = interpolate(t, [delay, delay + dur], [0, 1], {
		easing: Easing.bezier(0.25, 0.1, 0.25, 1),
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const punch = interpolate(
		t,
		[delay + dur, delay + dur + 0.12, delay + dur + 0.24],
		[1, 1.06, 1],
		{
			extrapolateLeft: "clamp",
			extrapolateRight: "clamp",
			output: "perceptual-scale",
		},
	);
	const shown = (value * p).toFixed(decimals);
	return (
		<div
			style={{
				position: "absolute",
				top,
				left,
				fontFamily: "Anton, 'Archivo Black', sans-serif",
				color,
				fontSize,
				lineHeight: 0.95,
				scale: punch,
				pointerEvents: "none",
			}}
		>
			{prefix}
			{shown}
			{suffix}
		</div>
	);
};

// ---------------------------------------------------------------------------
// MonoTag: JetBrains Mono data tag (dates, labels). Fades in at `delay`.
// ---------------------------------------------------------------------------
export const MonoTag: React.FC<{
	text: string;
	top: number;
	delay?: number;
	left?: number;
	color?: string;
	fontSize?: number;
}> = ({text, top, delay = 0, left = 60, color, fontSize = 36}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const o = interpolate(t, [delay, delay + 0.3], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	if (t < delay) {
		return null;
	}
	return (
		<div
			style={{
				position: "absolute",
				top,
				left,
				fontFamily: "'JetBrains Mono', monospace",
				fontWeight: 700,
				fontSize,
				letterSpacing: 2,
				color: color ?? TOKENS.ink,
				opacity: o,
				pointerEvents: "none",
			}}
		>
			{text}
		</div>
	);
};

// ---------------------------------------------------------------------------
// PaperCard: a paper evidence card — soft shadow, slight rotation.
// ---------------------------------------------------------------------------
export const PaperCard: React.FC<{
	top: number;
	left: number;
	width: number;
	height: number;
	rotate?: number;
	background?: string;
	children: React.ReactNode;
}> = ({top, left, width, height, rotate = 0, background, children}) => (
	<div
		style={{
			position: "absolute",
			top,
			left,
			width,
			height,
			background: background ?? TOKENS.paper,
			boxShadow: "0 8px 30px rgba(0,0,0,0.25)",
			transform: `rotate(${rotate}deg)`,
		}}
	>
		{children}
	</div>
);

// ---------------------------------------------------------------------------
// PhotoCard: a real photo in a paper frame with soft shadow + push-in.
// ---------------------------------------------------------------------------
export const PhotoCard: React.FC<{
	src: string;
	top: number;
	left: number;
	width: number;
	height: number;
	rotate?: number;
	delay?: number;
}> = ({src, top, left, width, height, rotate = 0, delay = 0}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const o = interpolate(t, [delay, delay + 0.35], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const s = interpolate(t, [delay, delay + 0.35], [0.92, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
		output: "perceptual-scale",
	});
	if (t < delay) {
		return null;
	}
	return (
		<div
			style={{
				position: "absolute",
				top,
				left,
				width,
				height,
				background: "#FFFFFF",
				padding: 12,
				boxShadow: "0 8px 30px rgba(0,0,0,0.30)",
				transform: `rotate(${rotate}deg)`,
				opacity: o,
				scale: s,
			}}
		>
			<CanvasImage
				src={staticFile(src)}
				style={{width: "100%", height: "100%", objectFit: "cover", display: "block"}}
			/>
		</div>
	);
};

// ---------------------------------------------------------------------------
// LetterZoom: the apology letter (a01) zoomed so one paragraph fills the
// card. The letter is 570x913; it is placed with DIRECT pixel positioning
// (no transform — a transform-origin version mis-placed the focus line by
// ~200px in round 1). The image is rendered at 1080*zoom wide,
// 1730*zoom tall, positioned so that image point (focusX, focusY) sits
// exactly at the card's centre. Measured line fractions in the original:
// the "I was unfaithful to my wife." line is at frac 0.163; the board
// paragraph ("Regarding the national security concerns…") spans 0.74-0.88,
// centre ~0.78.
// ---------------------------------------------------------------------------
export const LetterZoom: React.FC<{
	top: number;
	left: number;
	width: number;
	height: number;
	focusY: number;
	focusX?: number;
	zoom?: number;
	delay?: number;
}> = ({top, left, width, height, focusY, focusX = 0.5, zoom = 1.5, delay = 0}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const o = interpolate(t, [delay, delay + 0.35], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	if (t < delay) {
		return null;
	}
	// Plain <img> (not CanvasImage): lays out at exactly the styled size.
	const imgW = 1080 * zoom;
	const imgH = 1730 * zoom;
	const imgLeft = width / 2 - focusX * imgW;
	const imgTop = height / 2 - focusY * imgH;
	return (
		<div
			style={{
				position: "absolute",
				top,
				left,
				width,
				height,
				overflow: "hidden",
				background: "#000000",
				boxShadow: "0 8px 30px rgba(0,0,0,0.30)",
				opacity: o,
			}}
		>
			<img
				src={staticFile("a01-apology-letter-screenshot.jpg")}
				style={{
					position: "absolute",
					left: imgLeft,
					top: imgTop,
					width: imgW,
					height: imgH,
					display: "block",
				}}
				alt=""
			/>
		</div>
	);
};

// ---------------------------------------------------------------------------
// ScaleBar: honest magnitude bar for S07 — a $0-5B scale, filling to
// `value` as the count-up runs. No invented comparison, just the scale.
// ---------------------------------------------------------------------------
export const ScaleBar: React.FC<{
	value: number; // billions, 0-5
	top: number;
	left?: number;
	width?: number;
	delay?: number;
	dur?: number;
}> = ({value, top, left = 60, width = 960, delay = 0, dur = 1.0}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const p = interpolate(t, [delay, delay + dur], [0, 1], {
		easing: Easing.bezier(0.25, 0.1, 0.25, 1),
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const fillW = (value / 5) * p * 100;
	const ticks = [0, 1, 2, 3, 4, 5];
	return (
		<div style={{position: "absolute", top, left, width, pointerEvents: "none"}}>
			<div
				style={{
					position: "relative",
					width: "100%",
					height: 34,
					background: TOKENS.paperDark,
					borderRadius: 4,
					overflow: "hidden",
				}}
			>
				<div
					style={{
						width: `${fillW}%`,
						height: "100%",
						background: TOKENS.heroRed,
						borderRadius: 4,
					}}
				/>
			</div>
			<div style={{position: "relative", height: 44, marginTop: 8}}>
				{ticks.map((v) => (
					<span
						key={v}
						style={{
							position: "absolute",
							left: `${(v / 5) * 100}%`,
							transform: "translateX(-50%)",
							fontFamily: "'JetBrains Mono', monospace",
							fontWeight: 700,
							fontSize: 28,
							color: TOKENS.serifGrey,
						}}
					>
						${v}B
					</span>
				))}
			</div>
		</div>
	);
};

// ---------------------------------------------------------------------------
// FallingLine: S14 — a red line chart falling, drawn progressively as the
// VO runs. SVG polyline, stroke drawn by interpolating the visible
// fraction of the path length (deterministic, frame = pure function of t).
// ---------------------------------------------------------------------------
export const FallingLine: React.FC<{
	top: number;
	left?: number;
	width?: number;
	height?: number;
	startDelay?: number;
	drawDur?: number;
}> = ({top, left = 60, width = 960, height = 420, startDelay = 0, drawDur = 2.0}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	// Path: starts high-left, small dip, plateau, then the fall.
	const pts: [number, number][] = [
		[0, 60],
		[180, 90],
		[360, 80],
		[540, 130],
		[720, 260],
		[960, 380],
	];
	const pathD = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p[0]},${p[1]}`).join(" ");
	const totalLen = 1180; // approx path length, px
	const frac = interpolate(t, [startDelay, startDelay + drawDur], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const dash = totalLen * frac;
	return (
		<div style={{position: "absolute", top, left, width, height, pointerEvents: "none"}}>
			<svg width={width} height={height} viewBox={`0 0 960 420`}>
				{[0, 1, 2, 3, 4].map((i) => (
					<line
						key={i}
						x1={0}
						y1={i * 105}
						x2={960}
						y2={i * 105}
						stroke={TOKENS.paperDark}
						strokeWidth={2}
					/>
				))}
				<path
					d={pathD}
					fill="none"
					stroke={TOKENS.heroRed}
					strokeWidth={10}
					strokeLinecap="round"
					strokeLinejoin="round"
					strokeDasharray={`${dash} ${totalLen}`}
				/>
			</svg>
		</div>
	);
};

// ---------------------------------------------------------------------------
// LogoImg: the NVIDIA wordmark (a04 SVG) on a clean white card.
// ---------------------------------------------------------------------------
export const LogoCard: React.FC<{
	top: number;
	left: number;
	width: number;
	height: number;
	delay?: number;
}> = ({top, left, width, height, delay = 0}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const o = interpolate(t, [delay, delay + 0.35], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	if (t < delay) {
		return null;
	}
	return (
		<div
			style={{
				position: "absolute",
				top,
				left,
				width,
				height,
				background: "#FFFFFF",
				boxShadow: "0 8px 30px rgba(0,0,0,0.25)",
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
				opacity: o,
			}}
		>
			<Img
				src={staticFile("a04-nvidia-logo.svg")}
				style={{width: "78%", display: "block"}}
			/>
		</div>
	);
};
