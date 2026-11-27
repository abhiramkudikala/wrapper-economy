import {useEffect, useRef} from "react";
import {
	AbsoluteFill,
	CanvasImage,
	Easing,
	interpolate,
	staticFile,
	useCurrentFrame,
	useVideoConfig,
} from "remotion";
import gsap from "gsap";
import {CAPTIONS} from "./captions";

// RSI tokens (04-design/style-spec.json — dark neural stage).
export const TOKENS = {
	bg: "#0B0D10",
	bgAlt: "#0B0D10",
	black: "#000000",
	text: "#F5F5F2",
	muted: "#9AA0A6",
	accent: "#FFD400", // house accent — keyword colour, key numbers
	selectionBlue: "#2E6BFF", // v20/v23 SelectionBox blue (upload-77 caption grammar)
	accentBlue: "#4D7CFE",
	good: "#3DDC97",
	bad: "#FF4D4D",
	highlighter: "#FFD400", // marker-sweep
	paper: "#E9E7E2",
	paperInk: "#141414",
	ink: "#12100C",
};

// Stage lookup by film time. Black only for the midterms shot S04
// (black-cut at 21.52s, out at 27.73s). Everything else is the dark stage.
export const STAGE_RANGES: {start: number; end: number; stage: "dark" | "black"}[] = [
	{start: 0, end: 21.52, stage: "dark"},
	{start: 21.52, end: 27.73, stage: "black"},
	{start: 27.73, end: 62.3, stage: "dark"},
];

export function stageAt(t: number): "dark" | "black" {
	const r = STAGE_RANGES.find((x) => t >= x.start && t < x.end);
	return r ? r.stage : "dark";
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
// RULE (from the DeepSeek fix loop 1): stops must NEVER have a flat
// plateau — the scale must drift continuously, or freezedetect flags the
// shot. Every scaleStops below is strictly monotonic.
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
// ---------------------------------------------------------------------------
export const ShotEnter: React.FC<{
	enter: "slide" | "whip" | "fade" | "none" | "punch";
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
// Watermark (PERMANENT RULE, Abhiram's order 2026-11-10 03:40 IST): every
// NEW video build carries a small "@thewrapper.economy" watermark,
// bottom-right, Inter 700 ~30px, white 55-65% opacity, no box, no
// animation, never over faces or captions. Composition-level (outside the
// Camera) so it stays fixed. Finished videos are NOT rebuilt for it.
// ---------------------------------------------------------------------------
export const Watermark: React.FC = () => {
	return (
		<div
			style={{
				position: "absolute",
				right: 60,
				bottom: 48,
				fontFamily: "Inter, sans-serif",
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
// Captions (composition-level) — word-synced from whisper timings, Inter 800,
// max 2 lines, y 1250–1450. ACTIVE-WORD GRAMMAR (upload-77, 2026-11-10 —
// Abhiram: the heavy solid-yellow box "looks dumb"): the v20/v23
// SelectionBox — bold WHITE keyword inside a thin BLUE corner-dotted
// selection box (blue #2E6BFF outline + 4 corner handle dots, dark-blue
// fill on our dark stage), the Figma-style text-selection device from
// speedy_devv v20 (own-style.md §5d/§5e, ref-batch breakdown v20).
// NO yellow flood, NO yellow active word. Inactive words: #F5F5F2.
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
					fontFamily: "Inter, sans-serif",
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
								backgroundColor: "rgba(46, 107, 255, 0.25)",
								border: `3px solid ${TOKENS.selectionBlue}`,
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
										backgroundColor: TOKENS.selectionBlue,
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
// seconds). Anton, uppercase. accentIdx words render in accent orange.
// ---------------------------------------------------------------------------
export const KineticText: React.FC<{
	text: string;
	fontSize: number;
	top: number;
	delay?: number;
	accentIdx?: number[];
	color?: string;
	maxWidth?: number;
	/** Shot-local start time per word — word pops land EXACTLY on the VO word.
	 *  Falls back to delay + i*0.07 when omitted (labels, not spoken words). */
	times?: number[];
}> = ({text, fontSize, top, delay = 0, accentIdx = [], color = TOKENS.text, maxWidth = 960, times}) => {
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
				times ? times[i] : delay + i * 0.07,
			);
		});
	});
	return (
		<div
			style={{
				position: "absolute",
				left: (1080 - maxWidth) / 2,
				width: maxWidth,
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
// LANDS at startAt + dur. After landing, a scale punch 1.0 -> 1.06 -> 1.0.
// ---------------------------------------------------------------------------
export const BigNumber: React.FC<{
	value: number;
	decimals?: number;
	prefix?: string;
	suffix?: string;
	top: number;
	startAt?: number;
	dur?: number;
	/** Count-up start value (default 0). Use from={value} for a static pop. */
	from?: number;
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
	from = 0,
	fontSize = 220,
	label,
	color = TOKENS.accent,
	labelColor,
}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const raw = interpolate(t, [startAt, startAt + dur], [from, value], {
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
						color: labelColor ?? TOKENS.text,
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
// RectStamp: a tilted rectangular stamp. Slams in at `at` (shot-local
// seconds): fast scale 1.6 -> 1 with a hard stop.
// ---------------------------------------------------------------------------
export const RectStamp: React.FC<{
	text: string;
	top: number;
	left: number;
	at: number;
	color?: string;
	fontSize?: number;
}> = ({text, top, left, at, color = "#E8442A", fontSize = 84}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const scale = interpolate(t, [at, at + 0.18], [1.6, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const opacity = interpolate(t, [at, at + 0.08], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return (
		<div
			style={{
				position: "absolute",
				top,
				left,
				transform: `rotate(-9deg) scale(${scale})`,
				opacity,
				border: `7px solid ${color}`,
				borderRadius: 12,
				padding: "10px 26px",
				backgroundColor: "rgba(10,9,8,0.55)",
			}}
		>
			<span
				style={{
					fontFamily: "Anton, sans-serif",
					fontSize,
					letterSpacing: 4,
					color,
					lineHeight: 1,
				}}
			>
				{text}
			</span>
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
}> = ({text, top, left, at = 0, color = TOKENS.text, fontSize = 44}) => {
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
	accent?: boolean;
}> = ({text, top, at, accent = false}) => {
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
	const bg = accent ? TOKENS.accent : "#1C1A18";
	const fg = accent ? "#111111" : TOKENS.text; // dark text on yellow — white on yellow is unreadable
	const border = accent ? TOKENS.accent : "#4A4642";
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

// ---------------------------------------------------------------------------
// Pop: generic pop-in wrapper (shot-local seconds). at === 0 means visible
// from frame 0 — frame 0 must be a finished composition.
// ---------------------------------------------------------------------------
const usePop = (at: number) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const scale = at === 0 ? 1 : interpolate(t, [at, at + 0.22], [1.35, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const opacity = at === 0 ? 1 : interpolate(t, [at, at + 0.1], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return {scale, opacity};
};

export const Pop: React.FC<{
	at: number;
	top: number;
	left?: number;
	children: React.ReactNode;
}> = ({at, top, left, children}) => {
	const {scale, opacity} = usePop(at);
	return (
		<div
			style={{
				position: "absolute",
				top,
				left: left !== undefined ? left : 0,
				right: left === undefined ? 0 : undefined,
				display: "flex",
				justifyContent: "center",
				opacity,
				transform: `scale(${scale})`,
				pointerEvents: "none",
			}}
		>
			{children}
		</div>
	);
};

// ---------------------------------------------------------------------------
// MarkerSweep: the #FFD400 marker highlight. A translucent yellow band
// wipes left-to-right over `children` starting at `at` (shot-local s),
// then HOLDS at 0.45 opacity so the highlight stays visible.
// ---------------------------------------------------------------------------
export const MarkerSweep: React.FC<{
	at: number;
	top: number;
	left: number;
	width: number;
	height: number;
	dur?: number;
}> = ({at, top, left, width, height, dur = 0.4}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const wipe = interpolate(t, [at, at + dur], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const opacity = interpolate(t, [at, at + 0.05], [0, 0.45], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return (
		<div
			style={{
				position: "absolute",
				top,
				left,
				width,
				height,
				backgroundColor: TOKENS.highlighter,
				opacity,
				mixBlendMode: "multiply",
				transform: `scaleX(${wipe})`,
				transformOrigin: "left center",
				pointerEvents: "none",
			}}
		/>
	);
};

// ---------------------------------------------------------------------------
// PaperCard: a paper evidence card (#E9E7E2) on the dark stage. Serif title
// (Georgia stack — Fraunces/Playfair not bundled locally), mono meta line.
// ---------------------------------------------------------------------------
export const PaperCard: React.FC<{
	title: string;
	meta: string;
	top: number;
	left?: number;
	width?: number;
	titleSize?: number;
	at?: number;
}> = ({title, meta, top, left, width = 900, titleSize = 64, at = 0}) => {
	const {scale, opacity} = usePop(at);
	const x = left !== undefined ? left : (1080 - width) / 2;
	return (
		<div
			style={{
				position: "absolute",
				top,
				left: x,
				width,
				backgroundColor: TOKENS.paper,
				borderRadius: 18,
				padding: "44px 48px 36px",
				boxShadow: "0 18px 50px rgba(0,0,0,0.6)",
				opacity,
				transform: `scale(${scale})`,
			}}
		>
			<div
				style={{
					fontFamily: "Georgia, 'Times New Roman', serif",
					fontWeight: 700,
					fontSize: titleSize,
					lineHeight: 1.12,
					color: TOKENS.paperInk,
				}}
			>
				{title}
			</div>
			<div
				style={{
					fontFamily: "Inter, sans-serif",
					fontWeight: 600,
					fontSize: 38,
					letterSpacing: 3,
					color: "#5A564E",
					marginTop: 22,
					textTransform: "uppercase",
				}}
			>
				{meta}
			</div>
		</div>
	);
};

// ---------------------------------------------------------------------------
// PhotoCard: an evidence photo in a card on the dark stage.
// ---------------------------------------------------------------------------
export const PhotoCard: React.FC<{
	src: string;
	width: number;
	height: number;
	top: number;
	left?: number;
	objectPosition?: string;
	brightness?: number;
}> = ({src, width, height, top, left, objectPosition = "50% 50%", brightness = 1}) => {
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
				border: `3px solid #3A3733`,
				boxShadow: "0 18px 50px rgba(0,0,0,0.6)",
				backgroundColor: "#141210",
			}}
		>
			<CanvasImage
				src={staticFile(src)}
				style={{
					width: "100%",
					height: "100%",
					objectFit: "cover",
					objectPosition,
					filter: `brightness(${brightness})`,
				}}
			/>
		</div>
	);
};

// ---------------------------------------------------------------------------
// LoopMachine: the RSI loop as a working diagram (the specced Remotion
// fallback for the anatomy Figure — same mechanism, not text alone).
// MODEL v1 -> EVALUATOR -> MODEL v2, loop arrow back, counter 1.0x -> 1.5x.
// mode: "build" (nodes pop in sequence, counter ticks on `tickAt`),
// "stopped" (grey, no pulse — the loop NOT closed), "fast" (accelerating
// pulse — the loop closing). `tickAt` is shot-local seconds.
// ---------------------------------------------------------------------------
const LOOP_NODES = [
	{label: "MODEL v1", sub: "trains itself", x: 90, y: 300},
	{label: "EVALUATOR", sub: "keeps the best", x: 640, y: 60},
	{label: "MODEL v2", sub: "smarter", x: 640, y: 420},
];

export const LoopMachine: React.FC<{
	top: number;
	mode: "build" | "stopped" | "fast";
	tickAt?: number;
	scale?: number;
}> = ({top, mode, tickAt = 2.5, scale = 1}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	// Counter: 1.0x -> 1.2x -> 1.5x, ticking exactly on tickAt (build mode).
	const counter = mode === "build"
		? interpolate(t, [tickAt, tickAt + 0.5, tickAt + 1.0], [1.0, 1.2, 1.5], {
			extrapolateLeft: "clamp",
			extrapolateRight: "clamp",
		})
		: mode === "fast"
			? 1.5 + 0.1 * Math.sin(t * 6)
			: 1.0;
	// Pulse dot travels the triangle v1 -> evaluator -> v2 -> v1.
	// Phase wraps exactly (whole cycles) so the loop never jumps.
	const speed = mode === "fast" ? 0.9 : mode === "stopped" ? 0 : 0.35;
	const phase = (t * speed) % 1;
	const pts: [number, number][] = [
		[300, 360],
		[700, 150],
		[700, 480],
	];
	const seg = Math.floor(phase * 3) % 3;
	const segF = phase * 3 - Math.floor(phase * 3);
	const [x0, y0] = pts[seg];
	const [x1, y1] = pts[(seg + 1) % 3];
	const px = x0 + (x1 - x0) * segF;
	const py = y0 + (y1 - y0) * segF;
	const dim = mode === "stopped";
	const nodeOp = (i: number) => {
		if (mode !== "build") return 1;
		const at = [0, 0.8, 2.0][i];
		return interpolate(t, [at, at + 0.2], [0, 1], {
			extrapolateLeft: "clamp",
			extrapolateRight: "clamp",
		});
	};
	return (
		<div
			style={{
				position: "absolute",
				top,
				left: (1080 - 960 * scale) / 2,
				width: 960 * scale,
				height: 560 * scale,
				transform: `scale(${scale})`,
				transformOrigin: "top left",
				opacity: dim ? 0.55 : 1,
			}}
		>
			<svg width={960} height={560} style={{position: "absolute", top: 0, left: 0}}>
				<path
					d="M 300 360 L 700 150 L 700 480 Z"
					fill="none"
					stroke={dim ? "#4A4642" : TOKENS.accentBlue}
					strokeWidth={6}
					strokeDasharray="14 10"
				/>
				{mode !== "stopped" && (
					<circle cx={px} cy={py} r={14} fill={TOKENS.accent} />
				)}
			</svg>
			{LOOP_NODES.map((n, i) => (
				<div
					key={n.label}
					style={{
						position: "absolute",
						left: n.x,
						top: n.y,
						width: 260,
						backgroundColor: dim ? "#1C1A18" : "#141C33",
						border: `3px solid ${dim ? "#4A4642" : TOKENS.accentBlue}`,
						borderRadius: 16,
						padding: "20px 22px",
						opacity: nodeOp(i),
					}}
				>
					<div
						style={{
							fontFamily: "'JetBrains Mono', monospace",
							fontWeight: 700,
							fontSize: 40,
							letterSpacing: 2,
							color: dim ? TOKENS.muted : TOKENS.text,
						}}
					>
						{n.label}
					</div>
					<div
						style={{
						fontFamily: "Inter, sans-serif",
							fontWeight: 600,
							fontSize: 30,
							color: TOKENS.muted,
							marginTop: 6,
						}}
					>
						{n.sub}
					</div>
				</div>
			))}
			<div
				style={{
					position: "absolute",
					left: 400,
					top: 180,
					textAlign: "center",
				}}
			>
				<div
					style={{
						fontFamily: "Anton, sans-serif",
						fontSize: 120,
						lineHeight: 1,
						color: mode === "stopped" ? TOKENS.bad : TOKENS.good,
					}}
				>
					{counter.toFixed(1)}×
				</div>
				<div
					style={{
						fontFamily: "'JetBrains Mono', monospace",
						fontWeight: 700,
						fontSize: 32,
						letterSpacing: 4,
						color: TOKENS.muted,
						marginTop: 8,
					}}
				>
					{mode === "stopped" ? "LOOP NOT CLOSED" : "SMARTER EACH LOOP"}
				</div>
			</div>
		</div>
	);
};

// ---------------------------------------------------------------------------
// HorizonChart: the METR task-horizon curve. Draws left-to-right; points
// light up at their word times (shot-local seconds).
// ---------------------------------------------------------------------------
export const HorizonChart: React.FC<{
	top: number;
	points: {at: number; label: string; x: number; y: number}[];
	/** Shot-local second the curve starts drawing (after the 80% count-up lands). */
	drawAt?: number;
}> = ({top, points, drawAt = 0}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	// Curve draws over 1.2s starting at drawAt.
	const draw = interpolate(t, [drawAt, drawAt + 1.2], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return (
		<div style={{position: "absolute", top, left: 60, width: 960, height: 560}}>
			<svg width={960} height={560}>
				<line x1={60} y1={500} x2={920} y2={500} stroke="#4A4642" strokeWidth={4} />
				<path
					d="M 80 470 C 300 440, 420 300, 560 210 S 800 90, 880 60"
					fill="none"
					stroke={TOKENS.accentBlue}
					strokeWidth={8}
					strokeLinecap="round"
					pathLength={100}
					strokeDasharray={100}
					strokeDashoffset={100 * (1 - draw)}
				/>
				<path
					d="M 880 60 L 940 40"
					fill="none"
					stroke={TOKENS.muted}
					strokeWidth={6}
					strokeDasharray="4 10"
					strokeLinecap="round"
					opacity={interpolate(t, [drawAt + 1.2, drawAt + 1.6], [0, 1], {
						extrapolateLeft: "clamp",
						extrapolateRight: "clamp",
					})}
				/>
				{points.map((p) => {
					const on = t >= p.at;
					return (
						<g key={p.label} opacity={on ? 1 : 0.25}>
							<circle cx={p.x} cy={p.y} r={on ? 16 : 10} fill={on ? TOKENS.accent : "#4A4642"} />
							<text
								x={p.x}
								y={p.y - 30}
								textAnchor="middle"
								fill={TOKENS.text}
								fontFamily="'JetBrains Mono', monospace"
								fontWeight={700}
								fontSize={34}
							>
								{p.label}
							</text>
						</g>
					);
				})}
				<text
					x={920}
					y={30}
					textAnchor="end"
					fill={TOKENS.muted}
					fontFamily="'JetBrains Mono', monospace"
					fontWeight={700}
					fontSize={30}
				>
					WEEK (2027) →
				</text>
			</svg>
		</div>
	);
};
