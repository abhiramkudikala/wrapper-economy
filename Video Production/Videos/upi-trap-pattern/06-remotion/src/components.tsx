import {
	AbsoluteFill,
	Easing,
	interpolate,
	useCurrentFrame,
	useVideoConfig,
} from "remotion";
import {CAPTIONS} from "./captions";

// upi-trap-pattern tokens (04-design/style-spec.json).
// One solid colour per case: black #0B0D10 for UPI / Android / close,
// Jio blue #0A2885 for the Jio case (S08-S09, the pattern interrupt).
// Accent yellow #FFD400; Android green #3DDC84.
export const TOKENS = {
	bg: "#0B0D10",
	jio: "#0A2885",
	white: "#FFFFFF",
	black: "#000000",
	text: "#F5F5F2",
	ink: "#141414",
	muted: "#9AA3B2",
	accent: "#FFD400", // yellow - highlights, key numbers, the reveal
	android: "#3DDC84", // Android green
	selection: "#FFD400", // caption selection-box yellow = accent
	card: "#12161E",
	line: "#262E3A",
	paper: "#FFFFFF", // evidence-card fill (white card, dark ink)
	paperInk: "#141414",
	paperMuted: "#5A564E",
	dim: "#3A3F47", // unlit figure / inactive pill border
};

// Stage lookup by GLOBAL film time. LOCKED by lock_timings.py from the
// Kokoro VO: Jio blue only for S08-S09 (47.47-69.16s, the pattern
// interrupt at ~53%). Everything else black. If the VO changes, re-lock.
export const STAGE_RANGES: {start: number; end: number; stage: "dark" | "blue"}[] = [
	{start: 0, end: 47.47, stage: "dark"},
	{start: 47.47, end: 69.16, stage: "blue"},
	{start: 69.16, end: 89.88, stage: "dark"},
];

export function stageAt(t: number): "dark" | "blue" {
	const r = STAGE_RANGES.find((x) => t >= x.start && t < x.end);
	return r ? r.stage : "dark";
}

// Font stacks. Inter/Anton do NOT contain the rupee sign (U+20B9); DejaVu
// Sans (loaded as a webfont in UpiTrap.tsx) is the fallback so every ₹
// renders instead of tofu. Verified with fontTools 2026-11-16.
export const FONT_INTER = "Inter, 'DejaVu Sans', sans-serif";
export const FONT_ANTON = "Anton, 'DejaVu Sans', sans-serif";
export const FONT_MONO = "'JetBrains Mono', monospace";

// ---------------------------------------------------------------------------
// Camera: a directed camera move - scale + translate on keyframe stops.
// Stops must NEVER have a flat plateau - scale must drift continuously, or
// freezedetect flags the shot. Every scaleStops below is strictly monotonic.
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
// slide = 0.35s slide-in from the right. whip = 0.2s slide. fade = 0.4s
// black cover lift. punch = zoom punch 1.12 -> 1.0 over 0.3s.
// wipe = 0.45s circle growing from centre (S07->S08 only).
// Never the same transition twice in a row.
// ---------------------------------------------------------------------------
export const ShotEnter: React.FC<{
	enter: "slide" | "whip" | "fade" | "none" | "punch" | "wipe";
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
	if (enter === "punch") {
		const sc = interpolate(t, [0, 0.3], [1.12, 1], {
			easing: Easing.out(Easing.cubic),
			extrapolateLeft: "clamp",
			extrapolateRight: "clamp",
		});
		return (
			<div style={{width: "100%", height: "100%", transform: `scale(${sc})`}}>
				{children}
			</div>
		);
	}
	if (enter === "wipe") {
		const r = interpolate(t, [0, 0.45], [0, 1350], {
			easing: Easing.out(Easing.cubic),
			extrapolateLeft: "clamp",
			extrapolateRight: "clamp",
		});
		return (
			<div
				style={{
					width: "100%",
					height: "100%",
					clipPath: `circle(${r}px at 50% 50%)`,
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
						backgroundColor: TOKENS.black,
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
// Watermark (PERMANENT RULE): every NEW video build carries
// "@thewrapper.economy", bottom-right, Inter 700 ~30px, 55-65% opacity,
// no box, no animation, never over faces or captions. Composition-level
// (outside the Camera) so it stays fixed. Both stages are dark, so the
// ink is always white 60%.
// ---------------------------------------------------------------------------
export const Watermark: React.FC = () => {
	return (
		<div
			style={{
				position: "absolute",
				right: 60,
				bottom: 48,
				fontFamily: FONT_INTER,
				fontWeight: 700,
				fontSize: 30,
				letterSpacing: 1,
				color: "rgba(255, 255, 255, 0.6)",
				pointerEvents: "none",
			}}
		>
			@thewrapper.economy
		</div>
	);
};

// ---------------------------------------------------------------------------
// Captions (composition-level) - word-synced from whisper timings, Inter 800,
// max 2 lines, y 1250-1450. ACTIVE-WORD GRAMMAR: the SelectionBox - bold
// keyword inside a thin YELLOW corner-dotted selection box (accent #FFD400
// outline + 4 corner handle dots, light yellow fill). NO yellow flood, NO
// yellow active word. Inactive words: white. Both stages dark, so the ink
// is always white.
// ---------------------------------------------------------------------------
export const Captions: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const chunk = CAPTIONS.find((c) => t >= c.start && t < c.end);
	if (!chunk) {
		return null;
	}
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
					fontFamily: FONT_INTER,
					fontWeight: 800,
					fontSize: 72,
					lineHeight: 1.25,
					textAlign: "center",
				}}
			>
				{chunk.words.map((w, i) =>
					i === activeIdx ? (
						<span
							key={i}
							style={{
								display: "inline-block",
								position: "relative",
								color: "#FFFFFF",
								backgroundColor: "rgba(255, 212, 0, 0.28)",
								border: `3px solid ${TOKENS.selection}`,
								borderRadius: 6,
								padding: "2px 12px",
								margin: "0 8px",
							}}
						>
							{w.text}
							{(
								[
									{top: -7, left: -7},
									{top: -7, right: -7},
									{bottom: -7, left: -7},
									{bottom: -7, right: -7},
								] as const
							).map((pos, d) => (
								<span
									key={d}
									style={{
										position: "absolute",
										width: 11,
										height: 11,
										borderRadius: "50%",
										backgroundColor: TOKENS.selection,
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
								color: TOKENS.text,
								padding: "2px 12px",
								margin: "0 8px",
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
// Pop: a display that enters on its spoken word (global time `at`) with a
// 0.2s scale 0.9 -> 1 + opacity 0 -> 1, then holds. Before `at` it is
// invisible. Use for every evidence element so nothing appears before
// the voice says it.
// ---------------------------------------------------------------------------
export const Pop: React.FC<{
	at: number;
	top: number;
	left?: number;
	right?: number;
	children: React.ReactNode;
}> = ({at, top, left, right, children}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const scale = interpolate(t, [at, at + 0.2], [0.9, 1], {
		easing: Easing.out(Easing.cubic),
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const opacity = interpolate(t, [at, at + 0.12], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return (
		<div
			style={{
				position: "absolute",
				top,
				// No `left` given: span the full width so the child is
				// centred. `left` given: anchor at that x and shrink-wrap.
				left: left !== undefined ? left : 0,
				right: left === undefined ? 0 : undefined,
				display: "flex",
				justifyContent: "center",
				transform: `scale(${scale})`,
				opacity,
				pointerEvents: "none",
			}}
		>
			{children}
		</div>
	);
};

// ---------------------------------------------------------------------------
// CountUp: a number that ticks from 0 to `to` between global times `at`
// and `at + dur`, then holds. `decimals` controls the display precision.
// ---------------------------------------------------------------------------
export const CountUp: React.FC<{
	at: number;
	dur: number;
	to: number;
	decimals?: number;
	prefix?: string;
	suffix?: string;
	fontSize?: number;
	color?: string;
	fontFamily?: string;
}> = ({
	at,
	dur,
	to,
	decimals = 0,
	prefix = "",
	suffix = "",
	fontSize = 140,
	color = TOKENS.accent,
	fontFamily = FONT_ANTON,
}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const v = interpolate(t, [at, at + dur], [0, to], {
		easing: Easing.out(Easing.cubic),
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const shown = t < at ? "" : `${prefix}${v.toFixed(decimals)}${suffix}`;
	return (
		<span
			style={{
				fontFamily,
				fontSize,
				lineHeight: 1,
				color,
			}}
		>
			{shown}
		</span>
	);
};

// ---------------------------------------------------------------------------
// White evidence card: white fill, dark ink, rounded corners. The standard
// container for a claim's proof (MDR fee, GST quote, Karnataka notices,
// EU fine). Content is passed in.
// ---------------------------------------------------------------------------
export const EvidenceCard: React.FC<{
	width?: number;
	padding?: number;
	children: React.ReactNode;
}> = ({width = 880, padding = 48, children}) => {
	return (
		<div
			style={{
				width,
				backgroundColor: TOKENS.paper,
				borderRadius: 28,
				padding,
				boxShadow: "0 18px 60px rgba(0, 0, 0, 0.45)",
			}}
		>
			{children}
		</div>
	);
};

// ---------------------------------------------------------------------------
// LogoChip: a white rounded chip holding one logo, so grey/blue logos read
// on the black stage. The UPI logo's grey text and the Jio blue circle
// both need white behind them.
// ---------------------------------------------------------------------------
export const LogoChip: React.FC<{
	width: number;
	height: number;
	children: React.ReactNode;
}> = ({width, height, children}) => {
	return (
		<div
			style={{
				width,
				height,
				backgroundColor: TOKENS.paper,
				borderRadius: 28,
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
				boxShadow: "0 12px 40px rgba(0, 0, 0, 0.4)",
				overflow: "hidden",
			}}
		>
			{children}
		</div>
	);
};

// ---------------------------------------------------------------------------
// PersonFigure: a simple person icon (head + shoulders) drawn with divs,
// for the S03 countable visual. `lit` = yellow, otherwise dim grey.
// ---------------------------------------------------------------------------
export const PersonFigure: React.FC<{lit: boolean; size?: number}> = ({
	lit,
	size = 200,
}) => {
	const color = lit ? TOKENS.accent : TOKENS.dim;
	return (
		<div
			style={{
				width: size,
				height: size * 1.25,
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
			}}
		>
			<div
				style={{
					width: size * 0.42,
					height: size * 0.42,
					borderRadius: "50%",
					backgroundColor: color,
				}}
			/>
			<div
				style={{
					width: size * 0.72,
					height: size * 0.62,
					borderRadius: `${size * 0.36}px ${size * 0.36}px 0 0`,
					backgroundColor: color,
					marginTop: size * 0.08,
				}}
			/>
		</div>
	);
};
