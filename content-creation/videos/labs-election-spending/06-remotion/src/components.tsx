import {useEffect, useRef} from "react";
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
import gsap from "gsap";
import {CAPTIONS} from "./captions";

// Labs election spending tokens (04-design/style-spec.json: v20 speedy_devv + v30 Tenbō Labs).
// Entity colours are FIXED for the whole video.
export const TOKENS = {
	bgBlack: "#131921",
	bgWhite: "#FFFFFF",
	textOnBlack: "#F5F5F2",
	ink: "#0A0908",
	accent: "#FFD400",
	muted: "#9AA0A6",
	amazon: "#FF9900",
	amazonDark: "#232F3E",
	paper: "#F2EAD9",
	azure: "#0078D4",
	google: "#4285F4",
	claude: "#D97757",
	twist: "#E8442A",
	china: "#DE2910",
	usa: "#2563EB",
	solar: "#F59E0B",
	queue: "#9AA0A6",
	// This video's entity code (aliases — same fixed meanings as style-spec.json).
	ltf: "#2563EB", // Leading the Future / OpenAI side — blue
	pf: "#E8590C", // Public First / Anthropic side — coral
	money: "#F59E0B", // money gold
	stamp: "#E8442A", // HE LOST stamp red
};

// Stage lookup by film time (from the locked storyboard). Captions change
// text colour with the stage; the active-word box is the same everywhere.
export const STAGE_RANGES: {start: number; end: number; stage: "black" | "white"}[] = [
	{start: 0, end: 3.8, stage: "black"}, // S01 Capitol full-bleed
	{start: 3.8, end: 6.14, stage: "black"}, // S02 ballot box full-bleed
	{start: 6.14, end: 8.5, stage: "black"}, // S03 two bars
	{start: 8.5, end: 12.22, stage: "white"}, // S04 OpenAI logo card
	{start: 12.22, end: 15.82, stage: "white"}, // S05 Anthropic logo card
	{start: 15.82, end: 18.74, stage: "black"}, // S06 VS collide
	{start: 18.74, end: 23.06, stage: "black"}, // S07 $27M + Manhattan
	{start: 23.06, end: 27.16, stage: "white"}, // S08 Bores headshot
	{start: 27.16, end: 31.94, stage: "black"}, // S09 $8M vs $15M, HE LOST
	{start: 31.94, end: 34.48, stage: "black"}, // S10 95 ads
	{start: 34.48, end: 39.44, stage: "black"}, // S11 only 7
	{start: 39.44, end: 42.74, stage: "black"}, // S12 bought an election
	{start: 42.74, end: 48.42, stage: "black"}, // S13 41 of 48
	{start: 48.42, end: 50.84, stage: "black"}, // S14 10 of 17
	{start: 50.84, end: 54.88, stage: "white"}, // S15 voters gauge
	{start: 54.88, end: 64.63, stage: "black"}, // S16 payoff + loop
];

export function stageAt(t: number): "black" | "white" {
	const r = STAGE_RANGES.find((x) => t >= x.start && t < x.end);
	return r ? r.stage : "black";
}

// ---------------------------------------------------------------------------
// GSAP hook: a paused timeline SEEKED from the shot-local frame.
// Deterministic: no wall-clock, no Math.random, no CSS transitions.
// ---------------------------------------------------------------------------
export function useGsapTimeline(
	build: (
		tl: gsap.core.Timeline,
		els: Record<string, HTMLElement | null>,
	) => void,
) {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const els = useRef<Record<string, HTMLElement | null>>({});
	const tlRef = useRef<gsap.core.Timeline | null>(null);
	const buildRef = useRef(build);
	buildRef.current = build;
	useEffect(() => {
		if (tlRef.current) {
			return;
		}
		const tl = gsap.timeline({paused: true});
		buildRef.current(tl, els.current);
		tlRef.current = tl;
	}, []);
	useEffect(() => {
		tlRef.current?.seek(frame / fps);
	}, [frame, fps]);
	return (key: string) =>
		(el: HTMLElement | null) => {
			els.current[key] = el;
		};
}

// ---------------------------------------------------------------------------
// Camera: a directed camera move — scale + translate on keyframe stops.
// Stops must NEVER have a flat plateau — the scale must drift continuously,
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
// whip = quick 0.2s slide (S02, S11 only). fade = 0.4s cover lift.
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
// Fixed top band y 240-420, Inter ExtraBold 60px, centred.
// Inactive words: ink on white stages, #F5F5F2 on black stages.
// Active word (ONE treatment for the whole video): solid #FFD400 box,
// black text, corner dots — legible on both stages.
// ---------------------------------------------------------------------------
const CornerDot: React.FC<{top: number; left: number}> = ({top, left}) => (
	<div
		style={{
			position: "absolute",
			top,
			left,
			width: 8,
			height: 8,
			borderRadius: "50%",
			backgroundColor: TOKENS.ink,
		}}
	/>
);

export const Captions: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const chunk = CAPTIONS.find((c) => t >= c.start && t < c.end);
	if (!chunk) {
		return null;
	}
	const stage = stageAt(t);
	const inactive = stage === "white" ? TOKENS.ink : TOKENS.textOnBlack;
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
				top: 240,
				height: 180,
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
					fontSize: 60,
					lineHeight: 1.2,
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
							<CornerDot top={-5} left={-5} />
							<div
								style={{
									position: "absolute",
									top: -5,
									right: -5,
									width: 8,
									height: 8,
									borderRadius: "50%",
									backgroundColor: TOKENS.ink,
								}}
							/>
							<div
								style={{
									position: "absolute",
									bottom: -5,
									left: -5,
									width: 8,
									height: 8,
									borderRadius: "50%",
									backgroundColor: TOKENS.ink,
								}}
							/>
							<div
								style={{
									position: "absolute",
									bottom: -5,
									right: -5,
									width: 8,
									height: 8,
									borderRadius: "50%",
									backgroundColor: TOKENS.ink,
								}}
							/>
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
// KineticText: hero display, words pop in with GSAP at `delay` (shot-local
// seconds). Anton, uppercase. accentIdx words render in accent yellow.
// ---------------------------------------------------------------------------
export const KineticText: React.FC<{
	text: string;
	fontSize: number;
	top: number;
	delay?: number;
	accentIdx?: number[];
	color?: string;
}> = ({
	text,
	fontSize,
	top,
	delay = 0,
	accentIdx = [],
	color = TOKENS.textOnBlack,
}) => {
	const units = text.split(" ");
	const setRef = useGsapTimeline((tl, els) => {
		units.forEach((_, i) => {
			const el = els[`u${i}`];
			if (!el) {
				return;
			}
			tl.fromTo(
				el,
				{opacity: 0, scale: 1.4, y: 40},
				{
					opacity: 1,
					scale: 1,
					y: 0,
					duration: 0.35,
					ease: "back.out(2)",
				},
				delay + i * 0.07,
			);
		});
	});
	return (
		<div
			style={{
				position: "absolute",
				left: 0,
				right: 0,
				top,
				textAlign: "center",
				fontFamily: "Anton, sans-serif",
				fontSize,
				lineHeight: 0.98,
				letterSpacing: 2,
				textTransform: "uppercase",
				color,
			}}
		>
			{units.map((u, i) => (
				<span
					key={i}
					ref={setRef(`u${i}`)}
					style={{
						display: "inline-block",
						color: accentIdx.includes(i) ? TOKENS.accent : color,
						marginRight: i < units.length - 1 ? "0.25em" : 0,
					}}
				>
					{u}
				</span>
			))}
		</div>
	);
};

// ---------------------------------------------------------------------------
// BigNumber: count-up. `startAt`/`dur` are shot-local seconds; the counter
// LANDS at startAt + dur (dur is the duration, not the land time).
// Formats with thousands separators; decimals/prefix/suffix supported.
// After landing, a scale punch 1.0 -> 1.06 -> 1.0.
// ---------------------------------------------------------------------------
export const BigNumber: React.FC<{
	value: number;
	decimals?: number;
	prefix?: string;
	suffix?: string;
	top: number;
	startAt?: number;
	dur?: number;
	fontSize?: number;
	label?: string;
	color?: string;
	labelColor?: string;
}> = ({
	value,
	decimals = 0,
	prefix = "",
	suffix = "",
	top,
	startAt = 0,
	dur = 0.9,
	fontSize = 220,
	label,
	color = TOKENS.accent,
	labelColor,
}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const raw = interpolate(t, [startAt, startAt + dur], [0, value], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const n = decimals > 0 ? raw.toFixed(decimals) : Math.round(raw).toLocaleString("en-US");
	const scale = interpolate(
		t,
		[startAt + dur, startAt + dur + 0.12, startAt + dur + 0.3],
		[1, 1.06, 1],
		{extrapolateLeft: "clamp", extrapolateRight: "clamp"},
	);
	const opacity = interpolate(t, [startAt, startAt + 0.15], [0, 1], {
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
				textAlign: "center",
				opacity,
				transform: `scale(${scale})`,
			}}
		>
			<div
				style={{
					fontFamily: "Anton, sans-serif",
					fontSize,
					lineHeight: 1,
					color,
				}}
			>
				{prefix}
				{n}
				{suffix}
			</div>
			{label && (
				<div
					style={{
						fontFamily: "'JetBrains Mono', monospace",
						fontWeight: 700,
						fontSize: 40,
						letterSpacing: 5,
						color: labelColor ?? TOKENS.textOnBlack,
						marginTop: 14,
					}}
				>
					{label}
				</div>
			)}
		</div>
	);
};

// ---------------------------------------------------------------------------
// FullBleed: a real photo covering the whole 1080x1920 frame, with a
// bottom scrim so hero text stays legible. Camera push-in is the Camera's
// job; this is just the image + scrim.
// ---------------------------------------------------------------------------
export const FullBleed: React.FC<{
	src: string;
	objectPosition?: string;
	scrim?: boolean;
	dim?: number;
}> = ({src, objectPosition = "50% 50%", scrim = true, dim = 0}) => {
	return (
		<>
			<CanvasImage
				src={staticFile(src)}
				style={{
					position: "absolute",
					left: 0,
					top: 0,
					width: 1080,
					height: 1920,
					objectFit: "cover",
					objectPosition,
				}}
			/>
			{dim > 0 && (
				<div
					style={{
						position: "absolute",
						left: 0,
						top: 0,
						width: 1080,
						height: 1920,
						backgroundColor: `rgba(10,9,8,${dim})`,
					}}
				/>
			)}
			{/* top scrim: captions (y 240-420) must read over bright sky */}
			<div
				style={{
					position: "absolute",
					left: 0,
					right: 0,
					top: 0,
					height: 520,
					background:
						"linear-gradient(180deg, rgba(10,9,8,0.62) 0%, rgba(10,9,8,0.30) 60%, rgba(10,9,8,0) 100%)",
				}}
			/>
			{scrim && (
				<div
					style={{
						position: "absolute",
						left: 0,
						right: 0,
						bottom: 0,
						height: 900,
						background:
							"linear-gradient(180deg, rgba(10,9,8,0) 0%, rgba(10,9,8,0.55) 55%, rgba(10,9,8,0.85) 100%)",
					}}
				/>
			)}
		</>
	);
};

// ---------------------------------------------------------------------------
// PhotoCard: an evidence photo in a card. White stage = white card with
// ink border; black stage = the image on a dark card.
// ---------------------------------------------------------------------------
export const PhotoCard: React.FC<{
	src: string;
	width: number;
	height: number;
	top: number;
	left?: number;
	stage: "black" | "white";
	objectPosition?: string;
}> = ({src, width, height, top, left, stage, objectPosition = "50% 50%"}) => {
	const x = left !== undefined ? left : (1080 - width) / 2;
	return (
		<div
			style={{
				position: "absolute",
				top,
				left: x,
				width,
				height,
				borderRadius: 18,
				overflow: "hidden",
				border:
					stage === "white"
						? `3px solid ${TOKENS.ink}`
						: `3px solid #3A3733`,
				boxShadow:
					stage === "white"
						? "0 18px 50px rgba(10,9,8,0.25)"
						: "0 18px 50px rgba(0,0,0,0.6)",
				backgroundColor: stage === "white" ? "#FFFFFF" : "#141210",
			}}
		>
			<CanvasImage
				src={staticFile(src)}
				style={{width: "100%", height: "100%", objectFit: "cover", objectPosition}}
			/>
		</div>
	);
};

// ---------------------------------------------------------------------------
// LogoCard: a real logo (SVG or PNG) on a clean card. SVGs render through
// a plain <img> — Chromium handles them; CanvasImage is for raster only.
// ---------------------------------------------------------------------------
export const LogoCard: React.FC<{
	src: string;
	width: number;
	height: number;
	top: number;
	left?: number;
	stage: "black" | "white";
	logoSize?: number;
	at?: number;
}> = ({src, width, height, top, left, stage, logoSize = 260, at = 0}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const opacity = interpolate(t, [at, at + 0.2], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const x = left !== undefined ? left : (1080 - width) / 2;
	return (
		<div
			style={{
				position: "absolute",
				top,
				left: x,
				width,
				height,
				borderRadius: 18,
				overflow: "hidden",
				border:
					stage === "white"
						? `3px solid ${TOKENS.ink}`
						: `3px solid #3A3733`,
				boxShadow:
					stage === "white"
						? "0 18px 50px rgba(10,9,8,0.25)"
						: "0 18px 50px rgba(0,0,0,0.6)",
				backgroundColor: stage === "white" ? "#FFFFFF" : "#141210",
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
				opacity,
			}}
		>
			<Img
				src={staticFile(src)}
				style={{width: logoSize, height: "auto", maxHeight: height - 60}}
			/>
		</div>
	);
};

// ---------------------------------------------------------------------------
// MonoTag: a small JetBrains Mono label (date stamps, tags).
// ---------------------------------------------------------------------------
export const MonoTag: React.FC<{
	text: string;
	top: number;
	left?: number;
	at?: number;
	color?: string;
	fontSize?: number;
}> = ({text, top, left, at = 0, color = TOKENS.ink, fontSize = 44}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const opacity = interpolate(t, [at, at + 0.12], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const x = left !== undefined ? left : 0;
	return (
		<div
			style={{
				position: "absolute",
				top,
				left: x,
				right: left === undefined ? 0 : undefined,
				textAlign: "center",
				fontFamily: "'JetBrains Mono', monospace",
				fontWeight: 700,
				fontSize,
				letterSpacing: 4,
				color,
				opacity,
			}}
		>
			{text}
		</div>
	);
};

// ---------------------------------------------------------------------------
// WordChip: a mono word-chip (v20 grammar). Pops in at `at` (shot-local).
// ---------------------------------------------------------------------------
export const WordChip: React.FC<{
	text: string;
	top: number;
	at: number;
	stage: "black" | "white";
	accent?: boolean;
}> = ({text, top, at, stage, accent = false}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const scale = interpolate(t, [at, at + 0.22], [1.35, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const opacity = interpolate(t, [at, at + 0.1], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const bg =
		accent ? TOKENS.accent : stage === "white" ? "#FFFFFF" : "#1C1A18";
	const fg = accent ? TOKENS.ink : stage === "white" ? TOKENS.ink : TOKENS.textOnBlack;
	const border = accent
		? TOKENS.accent
		: stage === "white"
			? TOKENS.ink
			: "#4A4642";
	return (
		<div
			style={{
				position: "absolute",
				top,
				left: 0,
				right: 0,
				display: "flex",
				justifyContent: "center",
				opacity,
				transform: `scale(${scale})`,
				pointerEvents: "none",
			}}
		>
			<div
				style={{
					fontFamily: "'JetBrains Mono', monospace",
					fontWeight: 700,
					fontSize: 46,
					letterSpacing: 3,
					color: fg,
					backgroundColor: bg,
					border: `3px solid ${border}`,
					borderRadius: 999,
					padding: "12px 30px",
				}}
			>
				{text}
			</div>
		</div>
	);
};
