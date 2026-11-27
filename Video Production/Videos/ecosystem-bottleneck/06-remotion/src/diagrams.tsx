import {interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import {TOKENS} from "./components";

// ---------------------------------------------------------------------------
// GpuBars (S05): two count-up bars — 100,000 GPUs, then 200,000.
// Bar 1 grows from shot-local 0 (word "100,000" @15.40); bar 2 from 2.82
// (word "200,000" @18.22). Numbers count up alongside the bars.
// ---------------------------------------------------------------------------
export const GpuBars: React.FC<{top: number}> = ({top}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const bars = [
		{label: "GPUs", value: 100000, startAt: 0, color: TOKENS.ink, width: 420},
		{label: "GPUs ×2", value: 200000, startAt: 2.82, color: TOKENS.bottleneck, width: 840},
	];
	return (
		<div style={{position: "absolute", top, left: 90, right: 90}}>
			{bars.map((b) => {
				const w = interpolate(t, [b.startAt, b.startAt + 0.9], [0, b.width], {
					extrapolateLeft: "clamp",
					extrapolateRight: "clamp",
				});
				const raw = interpolate(t, [b.startAt, b.startAt + 0.9], [0, b.value], {
					extrapolateLeft: "clamp",
					extrapolateRight: "clamp",
				});
				const o = interpolate(t, [b.startAt, b.startAt + 0.12], [0, 1], {
					extrapolateLeft: "clamp",
					extrapolateRight: "clamp",
				});
				return (
					<div key={b.label} style={{marginBottom: 48, opacity: o}}>
						<div
							style={{
								fontFamily: "Anton, sans-serif",
								fontSize: 110,
								lineHeight: 1,
								color: TOKENS.ink,
							}}
						>
							{Math.round(raw).toLocaleString("en-US")}
						</div>
						<div
							style={{
								height: 46,
								width: w,
								backgroundColor: b.color,
								borderRadius: 8,
								marginTop: 16,
							}}
						/>
					</div>
				);
			})}
		</div>
	);
};

// ---------------------------------------------------------------------------
// GridDiagram (S06a): a power-grid schematic — 3 pylons, lines between
// them. On "could not keep up" (shot-local ~0.86) the middle line flickers
// red and the right pylon dims: the grid failing.
// ---------------------------------------------------------------------------
export const GridDiagram: React.FC<{top: number}> = ({top}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	// flicker window: local 0.86-1.30, 5 Hz square-ish blink
	const flick =
		t >= 0.86 && t <= 1.3
			? Math.sin(t * 2 * Math.PI * 5) > 0
				? 1
				: 0.15
			: 0;
	const dim = t >= 0.86 ? interpolate(t, [0.86, 1.1], [1, 0.35], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	}) : 1;
	const pylon = (x: number, opacity: number) => (
		<g opacity={opacity}>
			<path
				d={`M ${x} 300 L ${x - 42} 420 L ${x + 42} 420 Z`}
				fill="none"
				stroke={TOKENS.ink}
				strokeWidth={6}
			/>
			<line x1={x - 52} y1={330} x2={x + 52} y2={330} stroke={TOKENS.ink} strokeWidth={6} />
			<line x1={x} y1={300} x2={x} y2={260} stroke={TOKENS.ink} strokeWidth={6} />
		</g>
	);
	return (
		<div style={{position: "absolute", left: 0, right: 0, top}}>
			<svg width={1080} height={460} viewBox="0 0 1080 460">
				{/* lines */}
				<line x1={190} y1={330} x2={540} y2={330} stroke={TOKENS.ink} strokeWidth={8} />
				<line
					x1={540}
					y1={330}
					x2={890}
					y2={330}
					stroke={flick > 0.5 ? TOKENS.bottleneck : TOKENS.ink}
					strokeWidth={8}
					strokeDasharray={flick > 0.5 ? "18 12" : undefined}
				/>
				{pylon(190, 1)}
				{pylon(540, 1)}
				{pylon(890, dim)}
				<text
					x={190}
					y={455}
					textAnchor="middle"
					fontFamily="'JetBrains Mono', monospace"
					fontWeight={700}
					fontSize={26}
					letterSpacing={2}
					fill={TOKENS.ink}
				>
					PLANT
				</text>
				<text
					x={540}
					y={455}
					textAnchor="middle"
					fontFamily="'JetBrains Mono', monospace"
					fontWeight={700}
					fontSize={26}
					letterSpacing={2}
					fill={TOKENS.ink}
				>
					SUBSTATION
				</text>
				<text
					x={890}
					y={455}
					textAnchor="middle"
					fontFamily="'JetBrains Mono', monospace"
					fontWeight={700}
					fontSize={26}
					letterSpacing={2}
					fill={flick > 0.5 ? TOKENS.bottleneck : TOKENS.ink}
				>
					DATA CENTER
				</text>
			</svg>
		</div>
	);
};

// ---------------------------------------------------------------------------
// FunnelDiagram (S08, pattern interrupt): GPUs (wide, top) funnel down to
// ELECTRICITY + LAND (narrow, bottom). The funnel draws in from 0.2s;
// the bottom bar lights gold at 2.46 (word "electricity" @35.94).
// ---------------------------------------------------------------------------
export const FunnelDiagram: React.FC<{top: number}> = ({top}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const draw = interpolate(t, [0.2, 1.0], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const lit = interpolate(t, [2.46, 2.66], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	// Labels land on their words, never before: "GPUs" word @0.98,
	// "electricity" word @2.46. The funnel outline itself may draw early.
	const gpusLabelO = interpolate(t, [0.98, 1.13], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return (
		<div style={{position: "absolute", left: 0, right: 0, top}}>
			<svg width={1080} height={560} viewBox="0 0 1080 560">
				{/* funnel outline — trapezoid narrowing down. Path length
				    ≈ 2065 (top 800 + sides 2×533 + bottom 200); dasharray
				    must exceed it or the closing edge never draws. */}
				<path
					d="M 140 40 L 940 40 L 640 480 L 440 480 Z"
					fill="none"
					stroke={TOKENS.ink}
					strokeWidth={7}
					strokeDasharray={2100}
					strokeDashoffset={2100 * (1 - draw)}
				/>
				{/* GPUs bar (top, wide) */}
				<rect
					x={190}
					y={70}
					width={700 * draw}
					height={64}
					rx={10}
					fill={TOKENS.ink}
				/>
				{/* middle bar */}
				<rect
					x={290}
					y={220}
					width={500 * draw}
					height={54}
					rx={10}
					fill="#8A8478"
				/>
				{/* bottom bar — lights gold on "electricity" */}
				<rect
					x={390}
					y={370}
					width={300 * draw}
					height={64}
					rx={10}
					fill={lit > 0.5 ? TOKENS.accent : TOKENS.bottleneck}
				/>
			</svg>
			<div
				style={{
					position: "absolute",
					top: 70,
					left: 0,
					right: 0,
					height: 64,
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					fontFamily: "Anton, sans-serif",
					fontSize: 52,
					lineHeight: 1,
					color: "#FFFFFF",
					opacity: gpusLabelO,
				}}
			>
				GPUs
			</div>
			<div
				style={{
					position: "absolute",
					top: 370,
					left: 0,
					right: 0,
					height: 64,
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					fontFamily: "Anton, sans-serif",
					fontSize: 44,
					lineHeight: 1,
					color: lit > 0.5 ? TOKENS.ink : "#FFFFFF",
					opacity: lit,
				}}
			>
				ELECTRICITY + LAND
			</div>
		</div>
	);
};

// ---------------------------------------------------------------------------
// OrbitRoute (S12): the bottleneck moves. GRID node (grey, top-left) —
// the route line draws down to LAUNCH PAD (bottom-right), which lights
// bottleneck-red at 6.14 (word "launch" @57.52). The GRID node dims as
// the line leaves it.
// ---------------------------------------------------------------------------
export const OrbitRoute: React.FC<{top: number}> = ({top}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const draw = interpolate(t, [0.3, 3.6], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const padLit = interpolate(t, [6.14, 6.34], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const gridDim = interpolate(t, [0.3, 3.6], [1, 0.45], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const total = 900;
	return (
		<div style={{position: "absolute", left: 0, right: 0, top}}>
			<svg width={1080} height={560} viewBox="0 0 1080 560">
				<path
					d="M 240 90 C 240 320, 840 240, 840 470"
					fill="none"
					stroke={TOKENS.ink}
					strokeWidth={9}
					strokeDasharray={total}
					strokeDashoffset={total * (1 - draw)}
					strokeLinecap="round"
				/>
				<circle cx={240} cy={90} r={30} fill="#8A8478" opacity={gridDim} />
				<circle
					cx={840}
					cy={470}
					r={34}
					fill={padLit > 0.5 ? TOKENS.bottleneck : "#8A8478"}
					stroke="#FFFFFF"
					strokeWidth={5}
				/>
				{/* orbit ring around the grid node */}
				<ellipse
					cx={240}
					cy={90}
					rx={86}
					ry={34}
					fill="none"
					stroke={TOKENS.solar}
					strokeWidth={5}
					opacity={gridDim}
					transform="rotate(-18 240 90)"
				/>
			</svg>
			<div
				style={{
					position: "absolute",
					top: 150,
					left: 60,
					fontFamily: "'JetBrains Mono', monospace",
					fontWeight: 700,
					fontSize: 34,
					letterSpacing: 3,
					color: TOKENS.ink,
					opacity: gridDim,
				}}
			>
				POWER GRID
			</div>
			<div
				style={{
					position: "absolute",
					top: 520,
					right: 60,
					fontFamily: "'JetBrains Mono', monospace",
					fontWeight: 700,
					fontSize: 34,
					letterSpacing: 3,
					color: padLit > 0.5 ? TOKENS.bottleneck : TOKENS.ink,
				}}
			>
				LAUNCH PAD
			</div>
		</div>
	);
};

// ---------------------------------------------------------------------------
// ModelChip (S03a): a code-drawn chip glyph with a question mark — the
// "best model" the race is NOT about. Small, on the white stage; the
// KineticText carries the message.
// ---------------------------------------------------------------------------
export const ModelChip: React.FC<{top: number}> = ({top}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const o = interpolate(t, [0, 0.25], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return (
		<div
			style={{
				position: "absolute",
				top,
				left: (1080 - 320) / 2,
				opacity: o,
			}}
		>
			<svg width={320} height={320} viewBox="0 0 320 320">
				{[-1, 0, 1].map((k) => (
					<g key={k}>
						<rect x={140 + k * 44} y={4} width={16} height={26} fill={TOKENS.ink} />
						<rect x={140 + k * 44} y={290} width={16} height={26} fill={TOKENS.ink} />
						<rect x={4} y={140 + k * 44} width={26} height={16} fill={TOKENS.ink} />
						<rect x={290} y={140 + k * 44} width={26} height={16} fill={TOKENS.ink} />
					</g>
				))}
				<rect
					x={30}
					y={30}
					width={260}
					height={260}
					rx={28}
					fill="#FFFFFF"
					stroke={TOKENS.ink}
					strokeWidth={6}
				/>
				<text
					x={160}
					y={215}
					textAnchor="middle"
					fontFamily="Anton, sans-serif"
					fontSize={150}
					fill={TOKENS.ink}
				>
					?
				</text>
			</svg>
		</div>
	);
};
