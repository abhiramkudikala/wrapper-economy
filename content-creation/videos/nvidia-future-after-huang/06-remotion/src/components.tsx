import {useEffect, useRef} from "react";
import {
	AbsoluteFill,
	Easing,
	interpolate,
	useCurrentFrame,
	useVideoConfig,
} from "remotion";
import gsap from "gsap";
import {CAPTIONS} from "./captions";

// nvidia-huang-board tokens (04-design/style-spec.json).
// Accent is Nvidia green #76B900. Static solid
// stages only - black #0B0D10, white stage for the market beat (S07).
export const TOKENS = {
	bg: "#0B0D10",
	bgAlt: "#0B0D10",
	white: "#FFFFFF",
	black: "#000000",
	text: "#F5F5F2",
	ink: "#141414",
	muted: "#9AA3B2",
	accent: "#76B900", // Nvidia green - highlights, key numbers, the reveal
	accentLight: "#A3E635", // Nvidia green, light - key numbers on dark
	selection: "#76B900", // caption selection-box green = accent
	good: "#3DDC97", // win / higher number
	bad: "#FF4D4D", // loss
	highlighter: "#76B900", // marker sweep = accent green
	paper: "#E9E7E2",
	paperBorder: "#D8D5CE",
	paperInk: "#141414",
	paperMuted: "#5A564E",
	card: "#12161E", // evidence-card fill (pricing/access boxes)
	line: "#262E3A",
};

// Stage lookup by GLOBAL film time. White only for S08 (the market
// beat, 41.40-48.14s - the pattern interrupt at ~62%). Everything else dark.
// LOCKED 2026-11-12: ranges follow the Kokoro VO timings (S08 41.40-48.14),
// NOT the v2 draft timings. If the VO changes, update these with lock_timings.py.
// nvidia-future-after-huang: white only for S03 (the verdict / market beat,
// the pattern interrupt at ~22%). DRAFT ranges at 3.0 wps; re-locked by
// lock_timings.py after the Kokoro VO lands.
export const STAGE_RANGES: {start: number; end: number; stage: "dark" | "white"}[] = [
	{start: 0, end: 10.20, stage: "dark"},
	{start: 10.20, end: 14.06, stage: "white"},
	{start: 14.06, end: 53.78, stage: "dark"},
];

export function stageAt(t: number): "dark" | "white" {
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
// NEW video build carries "@thewrapper.economy", bottom-right, Inter 700
// ~30px, 55-65% opacity, no box, no animation, never over faces or
// captions. Composition-level (outside the Camera) so it stays fixed.
// Stage-aware: white ink on the dark stage, dark ink on the white stage
// (S07) so it is visible on every frame.
// ---------------------------------------------------------------------------
export const Watermark: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	// Dark ink when the background under the watermark (bottom of frame)
	// is light: the white stage (S08, 41.40-48.14s) and any bright photo
	// bottom. Captions sit on a dark scrim on photo shots so they stay
	// white - this is watermark-only, not the caption stage.
	const lightBg = stageAt(t) === "white";
	const color = lightBg
		? "rgba(20, 20, 20, 0.6)"
		: "rgba(255, 255, 255, 0.6)";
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
				color,
				pointerEvents: "none",
			}}
		>
			@thewrapper.economy
		</div>
	);
};

// ---------------------------------------------------------------------------
// Captions (composition-level) - word-synced from whisper timings, Inter 800,
// max 2 lines, y 1250–1450. ACTIVE-WORD GRAMMAR (upload-77): the v20/v23
// SelectionBox - bold keyword inside a thin GREEN corner-dotted selection
// box (Nvidia green #76B900 outline + 4 corner handle dots, light green fill).
// NO yellow flood, NO yellow active word. Inactive words: stage ink.
// Stage-aware: dark ink on the white stage (S07), white ink on dark.
// ---------------------------------------------------------------------------
export const Captions: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const stage = stageAt(t);
	const ink = stage === "white" ? TOKENS.ink : TOKENS.text;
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
								color: stage === "white" ? TOKENS.ink : "#FFFFFF",
								backgroundColor: "rgba(118, 185, 0, 0.28)",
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
								color: ink,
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
// KineticText: hero display, words pop in with GSAP at `times` (shot-local
// seconds). Anton, uppercase. accentIdx words render in accent red.
// ---------------------------------------------------------------------------
export const KineticText: React.FC<{
	text: string;
	fontSize: number;
	top: number;
	delay?: number;
	accentIdx?: number[];
	color?: string;
	maxWidth?: number;
	/** Shot-local start time per word - word pops land EXACTLY on the VO word. */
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
// SourcePill: the source tag (Abhiram's order: sources shown on screen
// at the moment each claim is made). A small mono pill, top-left, that
// lands at the moment its claim is spoken: outlet name + date. For a
// reported story, the source IS the credibility - the deliberate exception
// to the no-source-text-on-frames rule. Pops in at `at` (shot-local) and holds.
// ---------------------------------------------------------------------------
export const SourcePill: React.FC<{
	text: string;
	at: number;
	top?: number;
}> = ({text, at, top = 250}) => {
	// Gentle 1.12 overshoot (not usePop's 1.35): the pill is left-aligned
	// at x=60, so a 1.35 scale pushes its left edge off-frame mid-pop.
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const scale = interpolate(t, [at, at + 0.22], [1.12, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const opacity = interpolate(t, [at, at + 0.1], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return (
		<div
			style={{
				position: "absolute",
				top,
				left: 60,
				opacity,
				transform: `scale(${scale})`,
				pointerEvents: "none",
			}}
		>
			<div
				style={{
					fontFamily: "'JetBrains Mono', monospace",
					fontWeight: 700,
					fontSize: 32,
					letterSpacing: 2,
					color: TOKENS.accentLight,
					border: `3px solid ${TOKENS.accent}`,
					borderRadius: 999,
					padding: "12px 26px",
					backgroundColor: "rgba(11, 13, 16, 0.85)",
				}}
			>
				{text}
			</div>
		</div>
	);
};

// ---------------------------------------------------------------------------
// WordChip: a mono word-chip. Pops in at `at` (shot-local).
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
	const fg = accent ? "#FFFFFF" : TOKENS.text;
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
// from frame 0 - frame 0 must be a finished composition.
// Exported so flow-layout components (e.g. flex chip rows) can use the
// same pop without the absolute positioning of <Pop />.
// ---------------------------------------------------------------------------
export const usePop = (at: number) => {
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
// Highlight: inline marker sweep (the design-skill .hl pattern). The bar
// (accent red, multiply, 0.45 opacity) scales X 0 -> 1 over 0.35s starting
// at `at` (shot-local seconds), then HOLDS. Text stays on top and readable
// (multiply over dark ink stays dark). Used inside evidence-card quotes.
// MULTI-LINE FIX: an absolutely-positioned background inside a multi-line
// inline span only covers a vertical strip (the first word's width,
// spanning all lines) - the S04 "not seen by human reviewers" highlight
// rendered as a pink bar over just "not" + the "r" of "reviewers". So the
// phrase is split into per-word spans, each a single-line inline with its
// own background; the wipe staggers 0.06s per word so it still reads as
// one continuous left-to-right marker sweep.
// ---------------------------------------------------------------------------
export const Highlight: React.FC<{
	at: number;
	children: React.ReactNode;
}> = ({at, children}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const text = typeof children === "string" ? children : "";
	const words = text.split(" ");
	return (
		<>
			{words.map((w, i) => {
				const wipe = interpolate(
					t,
					[at + i * 0.06, at + i * 0.06 + 0.12],
					[0, 1],
					{
						extrapolateLeft: "clamp",
						extrapolateRight: "clamp",
					},
				);
				return (
					<span key={i} style={{position: "relative", display: "inline"}}>
						<span
							style={{
								position: "absolute",
								inset: "-0.05em -0.12em",
								backgroundColor: TOKENS.highlighter,
								opacity: 0.45,
								mixBlendMode: "multiply",
								transform: `scaleX(${wipe})`,
								transformOrigin: "left center",
								pointerEvents: "none",
							}}
						/>
						<span style={{position: "relative"}}>
							{w}
							{i < words.length - 1 ? " " : ""}
						</span>
					</span>
				);
			})}
		</>
	);
};

// ---------------------------------------------------------------------------
// RedPunch: an inline word that isolates in accent red with a scale punch
// (1.0 -> 1.25 -> 1.0) at `at` (shot-local seconds). Used for the S09
// "REVIEWER" beat - the word isolates in red, on the word.
// ---------------------------------------------------------------------------
export const RedPunch: React.FC<{
	at: number;
	children: React.ReactNode;
}> = ({at, children}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const scale = interpolate(t, [at, at + 0.12, at + 0.3], [1, 1.25, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return (
		<span
			style={{
				display: "inline-block",
				color: TOKENS.accent,
				transform: `scale(${scale})`,
			}}
		>
			{children}
		</span>
	);
};

// ---------------------------------------------------------------------------
// EvidenceCard: a rebuilt evidence card (our own readable component -
// never a zoomed screenshot). Paper card with the quote in dark ink, a
// mono publisher/date line, and an optional Highlight segment that sweeps
// at `hlAt` (shot-local seconds). A `red` segment renders in accent red
// with a scale punch at `redAt`. A border so it reads on the white stage.
// No source/credit text on the frame - credits live in the publish pack.
// ---------------------------------------------------------------------------
export type QuoteSeg = {text: string; hl?: boolean; red?: boolean};

export const EvidenceCard: React.FC<{
	quote: QuoteSeg[];
	publisher: string;
	top: number;
	left?: number;
	width?: number;
	hlAt?: number;
	redAt?: number;
	at?: number;
	quoteSize?: number;
}> = ({quote, publisher, top, left, width = 900, hlAt, redAt, at = 0, quoteSize = 46}) => {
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
				border: `3px solid ${TOKENS.paperBorder}`,
				borderRadius: 18,
				padding: "44px 48px 36px",
				boxShadow: "0 18px 50px rgba(0,0,0,0.6)",
				opacity,
				transform: `scale(${scale})`,
			}}
		>
			<div
				style={{
					fontFamily: "Inter, sans-serif",
					fontWeight: 800,
					fontSize: quoteSize,
					lineHeight: 1.28,
					color: TOKENS.paperInk,
				}}
			>
				{quote.map((seg, i) => {
					if (seg.hl && hlAt !== undefined) {
						return (
							<Highlight key={i} at={hlAt}>
								{seg.text}
							</Highlight>
						);
					}
					if (seg.red && redAt !== undefined) {
						return (
							<RedPunch key={i} at={redAt}>
								{seg.text}
							</RedPunch>
						);
					}
					return <span key={i}>{seg.text}</span>;
				})}
			</div>
			<div
				style={{
					fontFamily: "'JetBrains Mono', monospace",
					fontWeight: 700,
					fontSize: 30,
					letterSpacing: 3,
					color: TOKENS.paperMuted,
					marginTop: 26,
					textTransform: "uppercase",
				}}
			>
				{publisher}
			</div>
		</div>
	);
};

// ---------------------------------------------------------------------------
// Underline: a centred rule that DRAWS left-to-right over [at, at+dur].
// A continuously-moving large element so quiet VO pauses never flag as
// frozen (freezedetect measures mean frame difference).
// ---------------------------------------------------------------------------
export const Underline: React.FC<{
	top: number;
	width?: number;
	at: number;
	dur: number;
	color?: string;
}> = ({top, width = 520, at, dur, color = TOKENS.accent}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const d = interpolate(t, [at, at + dur], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const x = (1080 - width) / 2;
	return (
		<div style={{position: "absolute", top, left: x, width, height: 10}}>
			<svg width={width} height={10}>
				<line
					x1={0}
					y1={5}
					x2={width}
					y2={5}
					stroke={color}
					strokeWidth={7}
					strokeLinecap="round"
					pathLength={100}
					strokeDasharray={100}
					strokeDashoffset={100 * (1 - d)}
				/>
			</svg>
		</div>
	);
};

// ---------------------------------------------------------------------------
// Zoomable: a zoom punch around a FIXED point. The wrapper scales from 1
// to `scale` over [at, at+dur] (ease-out) and HOLDS. transform-origin is
// the point (ox, oy) in the element's own pixels, so that point stays
// pinned on screen while everything else expands around it. Used for the
// S05 chart Ember-dot punch, the S06 benchmark-row punch, and the S10
// per-task punch. Children positioned inside are in the element's
// unscaled coordinate space (they zoom with the wrapper).
// ---------------------------------------------------------------------------
export const Zoomable: React.FC<{
	at: number;
	dur?: number;
	scale?: number;
	ox: number;
	oy: number;
	children: React.ReactNode;
}> = ({at, dur = 0.35, scale = 1.5, ox, oy, children}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const s = interpolate(t, [at, at + dur], [1, scale], {
		easing: Easing.out(Easing.cubic),
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return (
		<div
			style={{
				width: "100%",
				height: "100%",
				transformOrigin: `${ox}px ${oy}px`,
				transform: `scale(${s})`,
			}}
		>
			{children}
		</div>
	);
};

// ---------------------------------------------------------------------------
// MarkerRing: a ring that pops on a chart dot at `at` (shot-local) and
// holds. Accent-green outline, transparent fill, so the dot stays visible.
// Placed INSIDE a Zoomable so it scales with the chart.
// ---------------------------------------------------------------------------
export const MarkerRing: React.FC<{
	at: number;
	left: number;
	top: number;
	size?: number;
}> = ({at, left, top, size = 90}) => {
	const {scale, opacity} = usePop(at);
	return (
		<div
			style={{
				position: "absolute",
				left: left - size / 2,
				top: top - size / 2,
				width: size,
				height: size,
				borderRadius: "50%",
				border: `6px solid ${TOKENS.accent}`,
				boxShadow: `0 0 0 4px rgba(118, 185, 0, 0.25)`,
				opacity,
				transform: `scale(${scale})`,
				pointerEvents: "none",
			}}
		/>
	);
};

// ---------------------------------------------------------------------------
// HighlightBar: a horizontal marker-sweep bar behind a number on a card.
// Draws left-to-right (scaleX 0 -> 1) over 0.3s starting at `at`
// (shot-local), then HOLDS. Accent blue, 0.35 opacity, so the number stays
// readable on top. Placed INSIDE a Zoomable so it scales with the card.
// ---------------------------------------------------------------------------
export const HighlightBar: React.FC<{
	at: number;
	left: number;
	top: number;
	width: number;
	height: number;
}> = ({at, left, top, width, height}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const sx = interpolate(t, [at, at + 0.3], [0, 1], {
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
				height,
				backgroundColor: TOKENS.highlighter,
				opacity: 0.5,
				transform: `scaleX(${sx})`,
				transformOrigin: "left center",
				borderRadius: 8,
				pointerEvents: "none",
			}}
		/>
	);
};

// ---------------------------------------------------------------------------
// ChecklistRow: one row of the S03 use-case checklist. Pops in at `at`
// (shot-local). A green check in a circle + the label in Inter 800.
// ---------------------------------------------------------------------------
export const ChecklistRow: React.FC<{
	label: string;
	top: number;
	at: number;
	children?: React.ReactNode;
}> = ({label, top, at, children}) => {
	const {scale, opacity} = usePop(at);
	return (
		<div
			style={{
				position: "absolute",
				top,
				left: 90,
				right: 90,
				display: "flex",
				alignItems: "center",
				gap: 28,
				opacity,
				transform: `scale(${scale})`,
			}}
		>
			<div
				style={{
					flexShrink: 0,
					width: 72,
					height: 72,
					borderRadius: "50%",
					backgroundColor: TOKENS.accent,
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					fontFamily: "Inter, sans-serif",
					fontWeight: 800,
					fontSize: 44,
					color: "#FFFFFF",
				}}
			>
				✓
			</div>
			<div
				style={{
					fontFamily: "Inter, sans-serif",
					fontWeight: 800,
					fontSize: 56,
					lineHeight: 1.1,
					color: TOKENS.text,
				}}
			>
				{label}
			</div>
			{children}
		</div>
	);
};

// ---------------------------------------------------------------------------
// Ticker: a quiet mono ticker that cycles one label at a time (S04). The
// label changes every `step` seconds, deterministic from the frame. Muted
// colour, small, ambient - under 5% of the hero travel.
// ---------------------------------------------------------------------------
export const Ticker: React.FC<{
	labels: string[];
	top: number;
	step?: number;
}> = ({labels, top, step = 0.7}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const idx = Math.floor(t / step) % labels.length;
	return (
		<div
			style={{
				position: "absolute",
				top,
				left: 0,
				right: 0,
				textAlign: "center",
				fontFamily: "'JetBrains Mono', monospace",
				fontWeight: 700,
				fontSize: 34,
				letterSpacing: 6,
				color: TOKENS.muted,
			}}
		>
			{labels[idx]}
		</div>
	);
};

