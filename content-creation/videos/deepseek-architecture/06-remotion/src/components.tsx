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

// Explainer-video tokens (practicalskills.ai reference, style-spec.json).
export const TOKENS = {
	bg: "#F4EBCE",
	text: "#12100C",
	accent: "#FF6416",
	blue: "#226BFF",
	purple: "#7957F8",
	pink: "#F35589",
	green: "#17855C",
	tan: "#F2C67C",
	grey: "#D1C9AE",
	card: "#FEF1CB",
	red: "#E5484D",
};

// ---------------------------------------------------------------------------
// GSAP hook: a paused timeline SEEKED from the shot-local frame.
// Deterministic: no wall-clock, no Math.random, no CSS transitions.
// Elements are always rendered; the timeline drives their visibility.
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
// Camera: a directed camera move over the shot — scale + translate on
// keyframe stops, with a transform-origin so the zoom moves TOWARD the
// object the voice is talking about. Stops are [progress 0..1, value],
// linearly interpolated. The move is continuous, so no shot ever sits
// static (freezedetect). This replaces v1's SlowZoom (a generic push-in
// that never moved toward anything).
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
// ShotEnter: the transition INTO this shot. Wipe is a separate element
// (rendered last inside the Sequence, as in v1). Slide and fade are
// wrappers. Hard cut = no wrapper at all. The zoom-through (S04) and
// zoom-out (S08) entrances are done with the Camera's scaleStops, not
// here, so the entrance and the shot's camera move are one motion.
// ---------------------------------------------------------------------------
export const ShotEnter: React.FC<{
	enter: "slide" | "fade" | "none";
	children: React.ReactNode;
}> = ({enter, children}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	if (enter === "slide") {
		const x = interpolate(t, [0, 0.35], [1080, 0], {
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
						backgroundColor: TOKENS.bg,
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
// NO dark pill (that is the TeraFab style). Inactive words: black on
// transparent. Active word: WHITE text on a solid orange rounded box.
// 64px Inter 800, centred at y ~1660. v2: NO brand mark below the
// captions — "THE WRAPPER ECONOMY" is removed from every frame.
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
				top: 1660,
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
					maxWidth: 1000,
					fontFamily: "Inter, sans-serif",
					fontWeight: 800,
					fontSize: 64,
					lineHeight: 1.15,
					textAlign: "center",
				}}
			>
				{chunk.words.map((w, i) => (
					<span
						key={i}
						style={
							i === activeIdx
								? {
										display: "inline-block",
										color: "#FFFFFF",
										backgroundColor: TOKENS.accent,
										borderRadius: 12,
										padding: "4px 14px",
										margin: "0 3px",
									}
								: {
										display: "inline-block",
										color: TOKENS.text,
										padding: "4px 3px",
										margin: "0 3px",
									}
						}
					>
						{w.text}
					</span>
				))}
			</div>
		</div>
	);
};

// ---------------------------------------------------------------------------
// Title: section title (Anton 108px, all caps) + a subtitle line
// (Inter 800, 44px). Words pop in with GSAP.
// ---------------------------------------------------------------------------
export const Title: React.FC<{
	title: string;
	sub?: string;
	titleSize?: number;
	subSize?: number;
	top?: number;
	delay?: number;
	subDelay?: number;
}> = ({title, sub, titleSize = 108, subSize = 44, top = 240, delay = 0, subDelay}) => {
	const words = title.split(" ");
	const setRef = useGsapTimeline((tl, els) => {
		words.forEach((_, i) => {
			const el = els[`w${i}`];
			if (!el) {
				return;
			}
			tl.fromTo(
				el,
				{opacity: 0, scale: 1.4, y: 30},
				{opacity: 1, scale: 1, y: 0, duration: 0.3, ease: "back.out(2)"},
				delay + i * 0.07,
			);
		});
		if (sub && els.sub) {
			tl.fromTo(
				els.sub,
				{opacity: 0, y: 20},
				{opacity: 1, y: 0, duration: 0.3, ease: "power2.out"},
				subDelay !== undefined ? subDelay : delay + 0.3,
			);
		}
	});
	return (
		<div
			style={{
				position: "absolute",
				left: 0,
				right: 0,
				top,
				textAlign: "center",
				padding: "0 60px",
			}}
		>
			<div
				style={{
					fontFamily: "Anton, sans-serif",
					fontSize: titleSize,
					lineHeight: 1.0,
					letterSpacing: 2,
					color: TOKENS.text,
					textTransform: "uppercase",
				}}
			>
				{words.map((w, i) => (
					<span
						key={i}
						ref={setRef(`w${i}`)}
						style={{
							display: "inline-block",
							marginRight: i < words.length - 1 ? "0.28em" : 0,
						}}
					>
						{w}
					</span>
				))}
			</div>
			{sub && (
				<div
					ref={setRef("sub")}
					style={{
						fontFamily: "Inter, sans-serif",
						fontWeight: 800,
						fontSize: subSize,
						lineHeight: 1.25,
						color: TOKENS.text,
						maxWidth: 920,
						margin: "18px auto 0",
					}}
				>
					{sub}
				</div>
			)}
		</div>
	);
};

// ---------------------------------------------------------------------------
// KineticText: hero display, words (or letters) pop in with GSAP.
// ---------------------------------------------------------------------------
export const KineticText: React.FC<{
	text: string;
	fontSize: number;
	top: number;
	delay?: number;
	accentIdx?: number[];
	byLetter?: boolean;
	color?: string;
}> = ({
	text,
	fontSize,
	top,
	delay = 0,
	accentIdx = [],
	byLetter = false,
	color = TOKENS.text,
}) => {
	const units = byLetter ? text.split("") : text.split(" ");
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
				delay + i * (byLetter ? 0.05 : 0.07),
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
						marginRight: !byLetter && i < units.length - 1 ? "0.25em" : 0,
					}}
				>
					{u}
				</span>
			))}
		</div>
	);
};

// ---------------------------------------------------------------------------
// BigNumber: a huge orange count-up. `startAt`/`dur` are shot-local seconds.
// ---------------------------------------------------------------------------
export const BigNumber: React.FC<{
	value: number;
	suffix?: string;
	top: number;
	startAt?: number;
	dur?: number;
	fontSize?: number;
	label?: string;
}> = ({value, suffix = "", top, startAt = 0, dur = 0.7, fontSize = 284, label}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const n = Math.round(
		interpolate(t, [startAt, startAt + dur], [0, value], {
			extrapolateLeft: "clamp",
			extrapolateRight: "clamp",
		}),
	);
	const scale = interpolate(t, [startAt, startAt + 0.3], [1.3, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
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
					color: TOKENS.accent,
				}}
			>
				{n}
				{suffix}
			</div>
			{label && (
				<div
					style={{
						fontFamily: "'JetBrains Mono', monospace",
						fontWeight: 700,
						fontSize: 40,
						letterSpacing: 4,
						color: TOKENS.text,
						marginTop: 16,
					}}
				>
					{label}
				</div>
			)}
		</div>
	);
};

// ---------------------------------------------------------------------------
// Wipe: the orange wipe transition. Rendered at the START of an incoming
// shot (inside its Sequence, last element so it covers the shot's content).
// Phase 1 (0-0.15s): the orange bar rises from the bottom, covering the
// screen. At the midpoint a near-black frame flashes (reference behaviour).
// Phase 2 (0.15-0.30s): the bar slides up off the screen, revealing the shot.
// v2: used at most twice (S03, S06), never twice in a row.
// ---------------------------------------------------------------------------
export const Wipe: React.FC<{duration?: number}> = ({duration = 0.3}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	if (t > duration) {
		return null;
	}
	const cover = interpolate(t, [0, 0.15], [0, 1920], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const lift = interpolate(t, [0.15, 0.3], [0, 1920], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const dark = interpolate(t, [0.12, 0.15, 0.18], [0, 0.85, 0], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return (
		<>
			<div
				style={{
					position: "absolute",
					left: 0,
					right: 0,
					bottom: 0,
					height: cover,
					transform: `translateY(${-lift}px)`,
					backgroundColor: TOKENS.accent,
				}}
			/>
			{dark > 0 && (
				<AbsoluteFill
					style={{backgroundColor: `rgba(18,16,12,${dark})`}}
				/>
			)}
		</>
	);
};

// ---------------------------------------------------------------------------
// Stamp: a tilted circle stamp (green check / red X). Scale-pop + rotation.
// ---------------------------------------------------------------------------
export const Stamp: React.FC<{
	kind: "check" | "x";
	top: number;
	left: number;
	at: number;
	size?: number;
}> = ({kind, top, left, at, size = 110}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const scale = interpolate(t, [at, at + 0.25], [1.6, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const opacity = interpolate(t, [at, at + 0.12], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const color = kind === "check" ? TOKENS.green : TOKENS.red;
	return (
		<div
			style={{
				position: "absolute",
				top,
				left,
				width: size,
				height: size,
				borderRadius: "50%",
				border: `7px solid ${color}`,
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
				transform: `rotate(-12deg) scale(${scale})`,
				opacity,
				backgroundColor: "rgba(254,241,203,0.9)",
			}}
		>
			<span
				style={{
					fontFamily: "Inter, sans-serif",
					fontWeight: 800,
					fontSize: size * 0.55,
					color,
					lineHeight: 1,
				}}
			>
				{kind === "check" ? "✓" : "✕"}
			</span>
		</div>
	);
};
