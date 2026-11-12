import {useEffect, useRef} from "react";
import {
	AbsoluteFill,
	Img,
	interpolate,
	staticFile,
	useCurrentFrame,
	useVideoConfig,
} from "remotion";
import gsap from "gsap";
import {CAPTIONS} from "./captions";

export const TOKENS = {
	bg: "#0B0D10",
	text: "#F5F5F2",
	accent: "#FFD400",
	muted: "#9AA0A6",
	good: "#3DDC97",
	bad: "#FF4D4D",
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
// Photo: full-bleed push-in. `frames` = shot length in frames.
// `punch` = zoom-punch at the shot start (scale 1.12 -> 1, 0.4s).
// `dim` = dark overlay opacity so graphics/text read over the photo.
// ---------------------------------------------------------------------------
export const Photo: React.FC<{
	src: string;
	frame: number;
	frames: number;
	dim?: number;
	punch?: boolean;
	from?: number;
	to?: number;
}> = ({src, frame, frames, dim = 0, punch = false, from = 1, to = 1.08}) => {
	const scale = interpolate(frame, [0, frames], [from, to], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const setRef = useGsapTimeline((tl, els) => {
		if (punch && els.wrap) {
			tl.fromTo(
				els.wrap,
				{scale: 1.12},
				{scale: 1, duration: 0.4, ease: "power2.out"},
				0,
			);
		}
	});
	return (
		<AbsoluteFill>
			<div
				ref={setRef("wrap")}
				style={{width: "100%", height: "100%", overflow: "hidden"}}
			>
				<Img
					src={staticFile(src)}
					style={{
						width: "100%",
						height: "100%",
						objectFit: "cover",
						transform: `scale(${scale})`,
					}}
				/>
			</div>
			{dim > 0 && (
				<AbsoluteFill style={{backgroundColor: `rgba(0,0,0,${dim})`}} />
			)}
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------------------
// Captions (composition-level): word-highlight from whisper timings.
// 72px Inter 800, dark pill, active word in accent (text colour only).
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
				display: "flex",
				justifyContent: "center",
				pointerEvents: "none",
			}}
		>
			<div
				style={{
					backgroundColor: "rgba(0,0,0,0.68)",
					borderRadius: 16,
					padding: "22px 36px",
					maxWidth: 960,
					textAlign: "center",
					fontFamily: "Inter, sans-serif",
					fontWeight: 800,
					fontSize: 72,
					lineHeight: 1.05,
					color: TOKENS.text,
				}}
			>
				{chunk.words.map((w, i) => (
					<span
						key={i}
						style={{
							color: i === activeIdx ? TOKENS.accent : TOKENS.text,
						}}
					>
						{w.text}
						{i < chunk.words.length - 1 ? " " : ""}
					</span>
				))}
			</div>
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
}> = ({text, fontSize, top, delay = 0, accentIdx = [], byLetter = false}) => {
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
				color: TOKENS.text,
			}}
		>
			{units.map((u, i) => (
				<span
					key={i}
					ref={setRef(`u${i}`)}
					style={{
						display: "inline-block",
						color: accentIdx.includes(i) ? TOKENS.accent : TOKENS.text,
						marginRight:
							!byLetter && i < units.length - 1 ? "0.25em" : 0,
					}}
				>
					{u}
				</span>
			))}
		</div>
	);
};

// ---------------------------------------------------------------------------
// EvidenceCard: clean quote card. NO source text on screen (his order):
// no publisher masthead, no "Source:" footer. Credits live in the
// description / publish pack only. Marker sweep on the key phrase.
// ---------------------------------------------------------------------------
export const EvidenceCard: React.FC<{
	head?: string;
	quotePre: string;
	hl: string;
	quotePost: string;
	sweepAt: number;
	top?: number;
	frames: number;
}> = ({head, quotePre, hl, quotePost, sweepAt, top = 450, frames}) => {
	const frame = useCurrentFrame();
	// Continuous slow zoom so the card never sits static (freezedetect).
	const zoom = interpolate(frame, [0, frames], [1, 1.03], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const setRef = useGsapTimeline((tl, els) => {
		if (els.card) {
			tl.fromTo(
				els.card,
				{opacity: 0, scale: 0.92, y: 20},
				{opacity: 1, scale: 1, y: 0, duration: 0.35, ease: "power3.out"},
				0,
			);
		}
		if (els.bar) {
			tl.fromTo(
				els.bar,
				{scaleX: 0},
				{scaleX: 1, duration: 0.45, ease: "power2.inOut"},
				sweepAt,
			);
		}
	});
	return (
		<div
			style={{
				position: "absolute",
				left: 90,
				width: 900,
				top,
				transform: `scale(${zoom})`,
			}}
		>
		<div
			ref={setRef("card")}
			style={{
				backgroundColor: "#F5F5F2",
				color: "#0B0D10",
				borderRadius: 8,
				padding: "52px 56px",
			}}
		>
			{head && (
				<div
					style={{
						fontFamily: "Inter, sans-serif",
						fontWeight: 800,
						fontSize: 52,
						lineHeight: 1.08,
						marginBottom: 28,
					}}
				>
					{head}
				</div>
			)}
			<div
				style={{
					fontFamily: "Inter, sans-serif",
					fontWeight: 600,
					fontSize: 44,
					lineHeight: 1.28,
				}}
			>
				{quotePre}
				<span
					style={{
						position: "relative",
						fontWeight: 800,
						whiteSpace: "nowrap",
					}}
				>
					<span
						ref={setRef("bar")}
						style={{
							position: "absolute",
							left: "-4px",
							right: "-4px",
							top: "55%",
							height: "52%",
							backgroundColor: TOKENS.accent,
							transformOrigin: "left center",
							zIndex: 0,
						}}
					/>
					<span style={{position: "relative", zIndex: 1}}>{hl}</span>
				</span>
				{quotePost}
			</div>
		</div>
		</div>
	);
};

// ---------------------------------------------------------------------------
// LogoCard: white card with a brand SVG. `delay`/`end` are shot-local
// seconds; `noEntrance` keeps it static (it persists across a cut).
// ---------------------------------------------------------------------------
export const LogoCard: React.FC<{
	logo: string;
	top: number;
	delay?: number;
	end?: number;
	noEntrance?: boolean;
}> = ({logo, top, delay = 0, end, noEntrance = false}) => {
	const setRef = useGsapTimeline((tl, els) => {
		if (!els.card || noEntrance) {
			return;
		}
		tl.fromTo(
			els.card,
			{opacity: 0, scale: 0.7, y: 30},
			{opacity: 1, scale: 1, y: 0, duration: 0.4, ease: "back.out(1.8)"},
			delay,
		);
		if (end !== undefined) {
			tl.to(els.card, {opacity: 0, duration: 0.15}, end);
		}
	});
	return (
		<div
			ref={setRef("card")}
			style={{
				position: "absolute",
				left: 150,
				top,
				width: 780,
				backgroundColor: "#FFFFFF",
				borderRadius: 40,
				padding: "36px 60px",
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
				boxShadow: "0 18px 60px rgba(0,0,0,0.5)",
			}}
		>
			<Img
				src={staticFile(logo)}
				style={{maxWidth: 660, maxHeight: 220, objectFit: "contain"}}
			/>
		</div>
	);
};

// ---------------------------------------------------------------------------
// Pill: PROPOSED qualifier (not a source tag). Simple fade.
// ---------------------------------------------------------------------------
export const Pill: React.FC<{text: string; top: number; delay?: number}> = ({
	text,
	top,
	delay = 0,
}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const opacity = interpolate(t, [delay, delay + 0.2], [0, 1], {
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
			}}
		>
			<div
				style={{
					fontFamily: "'JetBrains Mono', monospace",
					fontWeight: 700,
					fontSize: 34,
					letterSpacing: 4,
					color: "#0B0D10",
					backgroundColor: TOKENS.accent,
					borderRadius: 999,
					padding: "12px 28px",
				}}
			>
				{text}
			</div>
		</div>
	);
};

// ---------------------------------------------------------------------------
// Strip: compact mono display, no source suffix (v2). Fades in at `delay`.
// ---------------------------------------------------------------------------
export const Strip: React.FC<{
	text: string;
	top?: number;
	delay: number;
}> = ({text, top = 1150, delay}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const opacity = interpolate(t, [delay, delay + 0.25], [0, 1], {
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
			}}
		>
			<div
				style={{
					backgroundColor: "rgba(0,0,0,0.68)",
					borderRadius: 12,
					padding: "16px 28px",
					fontFamily: "'JetBrains Mono', monospace",
					fontWeight: 700,
					fontSize: 34,
					color: TOKENS.accent,
				}}
			>
				{text}
			</div>
		</div>
	);
};

// ===========================================================================
// MOTION GRAPHICS (GSAP, shot-local seconds)
// ===========================================================================

// LengthBar: "2.5 MILES" — the line draws itself, end ticks land.
export const LengthBar: React.FC<{endAt: number}> = ({endAt}) => {
	const setRef = useGsapTimeline((tl, els) => {
		if (els.line) {
			tl.fromTo(
				els.line,
				{scaleX: 0},
				{scaleX: 1, duration: 0.8, ease: "power2.inOut"},
				0.12,
			);
		}
		if (els.label) {
			tl.fromTo(
				els.label,
				{opacity: 0, scale: 1.3},
				{opacity: 1, scale: 1, duration: 0.35, ease: "back.out(2)"},
				0.55,
			);
		}
		if (els.tickL) {
			tl.fromTo(els.tickL, {opacity: 0}, {opacity: 1, duration: 0.15}, 0.12);
		}
		if (els.tickR) {
			tl.fromTo(els.tickR, {opacity: 0}, {opacity: 1, duration: 0.15}, 0.85);
		}
		if (els.wrap) {
			tl.to(els.wrap, {opacity: 0, duration: 0.2}, endAt);
		}
	});
	return (
		<div
			ref={setRef("wrap")}
			style={{position: "absolute", left: 110, right: 110, top: 780}}
		>
			<div
				ref={setRef("label")}
				style={{
					fontFamily: "Anton, sans-serif",
					fontSize: 120,
					lineHeight: 1,
					color: TOKENS.text,
					textAlign: "center",
					marginBottom: 30,
				}}
			>
				2.5 MILES
			</div>
			<div
				style={{
					position: "relative",
					height: 6,
					backgroundColor: "rgba(245,245,242,0.25)",
				}}
			>
				<div
					ref={setRef("line")}
					style={{
						position: "absolute",
						left: 0,
						top: 0,
						height: 6,
						width: "100%",
						backgroundColor: TOKENS.accent,
						transformOrigin: "left center",
					}}
				/>
				<div
					ref={setRef("tickL")}
					style={{
						position: "absolute",
						left: 0,
						top: -17,
						width: 4,
						height: 40,
						backgroundColor: TOKENS.text,
					}}
				/>
				<div
					ref={setRef("tickR")}
					style={{
						position: "absolute",
						right: 0,
						top: -17,
						width: 4,
						height: 40,
						backgroundColor: TOKENS.text,
					}}
				/>
			</div>
		</div>
	);
};

// FootprintGraphic: "10x GIGA TEXAS" — the TERAFAB footprint grows to 10x
// the AREA of the Giga Texas footprint (sides x sqrt(10) = 3.16x).
export const FootprintGraphic: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const mult = Math.round(
		interpolate(t, [1.5, 3.2], [1, 10], {
			extrapolateLeft: "clamp",
			extrapolateRight: "clamp",
		}),
	);
	const setRef = useGsapTimeline((tl, els) => {
		if (els.wrap) {
			tl.fromTo(els.wrap, {opacity: 0}, {opacity: 1, duration: 0.3}, 1.18);
		}
		if (els.big) {
			tl.fromTo(
				els.big,
				{scale: 0},
				{scale: 1, duration: 1.7, ease: "power2.inOut"},
				1.18,
			);
		}
		if (els.small) {
			tl.fromTo(
				els.small,
				{opacity: 0, scale: 0.8},
				{opacity: 1, scale: 1, duration: 0.3, ease: "power2.out"},
				1.18,
			);
		}
		if (els.counter) {
			tl.fromTo(
				els.counter,
				{opacity: 0, scale: 1.4},
				{opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2)"},
				1.3,
			);
		}
	});
	const small = 140;
	const big = Math.round(small * Math.sqrt(10)); // 443
	return (
		<div
			ref={setRef("wrap")}
			style={{
				position: "absolute",
				left: 0,
				right: 0,
				top: 520,
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
			}}
		>
			<div
				style={{
					position: "relative",
					width: big + 60,
					height: big + 60,
					backgroundImage:
						"linear-gradient(rgba(245,245,242,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(245,245,242,0.08) 1px, transparent 1px)",
					backgroundSize: "40px 40px",
					border: "1px solid rgba(245,245,242,0.2)",
				}}
			>
				<div
					ref={setRef("big")}
					style={{
						position: "absolute",
						left: 30,
						bottom: 30,
						width: big,
						height: big,
						backgroundColor: "rgba(255,212,0,0.16)",
						border: "3px solid #FFD400",
						transformOrigin: "left bottom",
					}}
				>
					<div
						style={{
							position: "absolute",
							left: 16,
							top: 14,
							fontFamily: "'JetBrains Mono', monospace",
							fontWeight: 700,
							fontSize: 30,
							letterSpacing: 2,
							color: "#FFD400",
						}}
					>
						TERAFAB
					</div>
				</div>
				<div
					ref={setRef("small")}
					style={{
						position: "absolute",
						left: 30,
						bottom: 30,
						width: small,
						height: small,
						backgroundColor: "rgba(245,245,242,0.85)",
						transformOrigin: "left bottom",
					}}
				/>
				<div
					style={{
						position: "absolute",
						left: 30,
						bottom: -38,
						fontFamily: "'JetBrains Mono', monospace",
						fontWeight: 700,
						fontSize: 20,
						letterSpacing: 1,
						color: TOKENS.text,
					}}
				>
					GIGA TEXAS
				</div>
			</div>
			<div
				ref={setRef("counter")}
				style={{
					fontFamily: "Anton, sans-serif",
					fontSize: 140,
					lineHeight: 1,
					color: TOKENS.text,
					marginTop: 56,
				}}
			>
				{mult}×
			</div>
		</div>
	);
};

// MoneyBar: "$119B" — Phase 1 ($16.8B) + Phases 2-4 stack to $119B.
export const MoneyBar: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const billions = Math.round(
		interpolate(t, [0, 1.6], [0, 119], {
			extrapolateLeft: "clamp",
			extrapolateRight: "clamp",
		}),
	);
	const setRef = useGsapTimeline((tl, els) => {
		if (els.bar) {
			tl.fromTo(
				els.bar,
				{scaleX: 0},
				{scaleX: 1, duration: 1.6, ease: "power2.inOut"},
				0,
			);
		}
		if (els.num) {
			tl.fromTo(
				els.num,
				{opacity: 0, scale: 1.3},
				{opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2)"},
				0.1,
			);
		}
	});
	const phase1 = 16.8 / 119; // 14.1%
	return (
		<div style={{position: "absolute", left: 90, width: 900, top: 1010}}>
			<div
				ref={setRef("num")}
				style={{
					fontFamily: "Anton, sans-serif",
					fontSize: 110,
					lineHeight: 1,
					color: TOKENS.text,
					textAlign: "center",
					marginBottom: 18,
				}}
			>
				${billions}B
			</div>
			<div
				ref={setRef("bar")}
				style={{
					display: "flex",
					height: 44,
					borderRadius: 6,
					overflow: "hidden",
					transformOrigin: "left center",
				}}
			>
				<div
					style={{width: `${phase1 * 100}%`, backgroundColor: TOKENS.muted}}
				/>
				<div style={{flex: 1, backgroundColor: TOKENS.accent}} />
			</div>
			<div
				style={{
					display: "flex",
					justifyContent: "space-between",
					marginTop: 12,
					fontFamily: "'JetBrains Mono', monospace",
					fontWeight: 700,
					fontSize: 24,
					letterSpacing: 1,
					color: TOKENS.muted,
				}}
			>
				<span>PHASE 1 · $16.8B</span>
				<span>UP TO $119B</span>
			</div>
		</div>
	);
};

// DotGrid: "100K wafers" — 10x10 dots, each = 1,000 wafers, lighting up.
export const DotGrid: React.FC = () => {
	const setRef = useGsapTimeline((tl, els) => {
		for (let i = 0; i < 100; i++) {
			const el = els[`d${i}`];
			if (!el) {
				continue;
			}
			tl.fromTo(
				el,
				{opacity: 0.18, scale: 0.6},
				{opacity: 1, scale: 1, duration: 0.25, ease: "power2.out"},
				0.15 + i * 0.02,
			);
		}
	});
	const dots = Array.from({length: 100}, (_, i) => i);
	return (
		<div
			style={{
				position: "absolute",
				left: 0,
				right: 0,
				top: 660,
				display: "flex",
				justifyContent: "center",
			}}
		>
			<div
				style={{
					display: "grid",
					gridTemplateColumns: "repeat(10, 40px)",
					gap: 10,
					padding: 24,
					backgroundColor: "rgba(0,0,0,0.45)",
					borderRadius: 16,
				}}
			>
				{dots.map((i) => (
					<div
						key={i}
						ref={setRef(`d${i}`)}
						style={{
							width: 40,
							height: 40,
							borderRadius: "50%",
							backgroundColor: TOKENS.accent,
						}}
					/>
				))}
			</div>
		</div>
	);
};

// EqualBars: "TSMC's entire 2nm line" — two bars grow to the SAME length.
export const EqualBars: React.FC = () => {
	const setRef = useGsapTimeline((tl, els) => {
		if (els.bar1) {
			tl.fromTo(
				els.bar1,
				{scaleX: 0},
				{scaleX: 1, duration: 1.2, ease: "power2.inOut"},
				0.2,
			);
		}
		if (els.bar2) {
			tl.fromTo(
				els.bar2,
				{scaleX: 0},
				{scaleX: 1, duration: 1.2, ease: "power2.inOut"},
				1.5,
			);
		}
		if (els.eq) {
			tl.fromTo(
				els.eq,
				{opacity: 0, scale: 1.5},
				{opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2)"},
				2.7,
			);
		}
		if (els.l1) {
			tl.fromTo(
				els.l1,
				{opacity: 0, y: 16},
				{opacity: 1, y: 0, duration: 0.3},
				0.2,
			);
		}
		if (els.l2) {
			tl.fromTo(
				els.l2,
				{opacity: 0, y: 16},
				{opacity: 1, y: 0, duration: 0.3},
				1.5,
			);
		}
	});
	return (
		<div style={{position: "absolute", left: 90, width: 900, top: 640}}>
			<div
				ref={setRef("l1")}
				style={{
					fontFamily: "'JetBrains Mono', monospace",
					fontWeight: 700,
					fontSize: 30,
					letterSpacing: 2,
					color: TOKENS.text,
					marginBottom: 14,
				}}
			>
				TERAFAB
			</div>
			<div
				style={{
					height: 56,
					backgroundColor: "rgba(245,245,242,0.15)",
					borderRadius: 8,
					overflow: "hidden",
				}}
			>
				<div
					ref={setRef("bar1")}
					style={{
						height: "100%",
						width: "100%",
						backgroundColor: TOKENS.accent,
						transformOrigin: "left center",
					}}
				/>
			</div>
			<div
				style={{
					display: "flex",
					justifyContent: "flex-end",
					marginTop: 10,
					fontFamily: "Anton, sans-serif",
					fontSize: 56,
					color: TOKENS.accent,
				}}
			>
				100K / MO
			</div>
			<div
				ref={setRef("eq")}
				style={{
					fontFamily: "Anton, sans-serif",
					fontSize: 110,
					color: TOKENS.text,
					textAlign: "center",
					margin: "18px 0",
				}}
			>
				=
			</div>
			<div
				ref={setRef("l2")}
				style={{
					fontFamily: "'JetBrains Mono', monospace",
					fontWeight: 700,
					fontSize: 30,
					letterSpacing: 2,
					color: TOKENS.text,
					marginBottom: 14,
				}}
			>
				TSMC 2NM LINE
			</div>
			<div
				style={{
					height: 56,
					backgroundColor: "rgba(245,245,242,0.15)",
					borderRadius: 8,
					overflow: "hidden",
				}}
			>
				<div
					ref={setRef("bar2")}
					style={{
						height: "100%",
						width: "100%",
						backgroundColor: TOKENS.text,
						transformOrigin: "left center",
					}}
				/>
			</div>
			<div
				style={{
					display: "flex",
					justifyContent: "flex-end",
					marginTop: 10,
					fontFamily: "Anton, sans-serif",
					fontSize: 56,
					color: TOKENS.text,
				}}
			>
				100K / MO
			</div>
		</div>
	);
};

// TimelineGraphic: the 2-year queue — 2026 (you are here) -> 2027 (3nm,
// booked) -> 2028 (2nm, lights up when the VO says it) -> a queue of
// dots (every tech giant) filling in as the VO names them.
export const TimelineGraphic: React.FC = () => {
	const setRef = useGsapTimeline((tl, els) => {
		if (els.wrap) {
			tl.fromTo(els.wrap, {opacity: 0}, {opacity: 1, duration: 0.25}, 0);
		}
		if (els.n28) {
			tl.fromTo(
				els.n28,
				{scale: 0.6, backgroundColor: "#9AA0A6"},
				{
					scale: 1,
					backgroundColor: "#FFD400",
					duration: 0.35,
					ease: "back.out(2)",
				},
				0.62,
			);
		}
		if (els.l28) {
			tl.fromTo(els.l28, {opacity: 0.4}, {opacity: 1, duration: 0.3}, 0.62);
		}
		for (let i = 0; i < 8; i++) {
			const el = els[`q${i}`];
			if (!el) {
				continue;
			}
			tl.fromTo(
				el,
				{opacity: 0.15, scale: 0.6},
				{opacity: 1, scale: 1, duration: 0.25, ease: "power2.out"},
				3.36 + i * 0.18,
			);
		}
		if (els.qlabel) {
			tl.fromTo(
				els.qlabel,
				{opacity: 0, y: 16},
				{opacity: 1, y: 0, duration: 0.3},
				3.36,
			);
		}
	});
	const queueDots = Array.from({length: 8}, (_, i) => i);
	return (
		<div
			ref={setRef("wrap")}
			style={{position: "absolute", left: 90, width: 900, top: 700}}
		>
			<div
				ref={setRef("qlabel")}
				style={{
					fontFamily: "'JetBrains Mono', monospace",
					fontWeight: 700,
					fontSize: 30,
					letterSpacing: 2,
					color: TOKENS.accent,
					textAlign: "center",
					marginBottom: 24,
				}}
			>
				EVERY TECH GIANT
			</div>
			<div style={{position: "relative", height: 4, backgroundColor: "rgba(245,245,242,0.3)"}}>
				<div
					style={{
						position: "absolute",
						left: 60,
						top: -12,
						width: 28,
						height: 28,
						borderRadius: "50%",
						backgroundColor: TOKENS.accent,
					}}
				/>
				<div
					style={{
						position: "absolute",
						left: 390,
						top: -12,
						width: 28,
						height: 28,
						borderRadius: "50%",
						backgroundColor: TOKENS.text,
					}}
				/>
				<div
					ref={setRef("n28")}
					style={{
						position: "absolute",
						left: 720,
						top: -12,
						width: 28,
						height: 28,
						borderRadius: "50%",
						backgroundColor: "#9AA0A6",
					}}
				/>
				<div
					style={{
						position: "absolute",
						left: 770,
						top: -8,
						display: "flex",
						gap: 8,
					}}
				>
					{queueDots.map((i) => (
						<div
							key={i}
							ref={setRef(`q${i}`)}
							style={{
								width: 20,
								height: 20,
								borderRadius: "50%",
								backgroundColor: TOKENS.muted,
							}}
						/>
					))}
				</div>
			</div>
			<div style={{position: "relative", height: 80, marginTop: 20}}>
				<div
					style={{
						position: "absolute",
						left: 20,
						fontFamily: "'JetBrains Mono', monospace",
						fontWeight: 700,
						fontSize: 26,
						lineHeight: 1.3,
						color: TOKENS.text,
						textAlign: "center",
					}}
				>
					2026
					<br />
					YOU ARE HERE
				</div>
				<div
					style={{
						position: "absolute",
						left: 340,
						fontFamily: "'JetBrains Mono', monospace",
						fontWeight: 700,
						fontSize: 26,
						lineHeight: 1.3,
						color: TOKENS.text,
						textAlign: "center",
					}}
				>
					2027
					<br />
					3NM · BOOKED
				</div>
				<div
					ref={setRef("l28")}
					style={{
						position: "absolute",
						left: 640,
						fontFamily: "'JetBrains Mono', monospace",
						fontWeight: 700,
						fontSize: 26,
						lineHeight: 1.3,
						color: TOKENS.accent,
						textAlign: "center",
					}}
				>
					2028
					<br />
					2NM · BOOKED
				</div>
			</div>
		</div>
	);
};
