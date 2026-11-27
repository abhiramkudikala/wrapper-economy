import {Easing, interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import {TOKENS} from "./components";

// ---------------------------------------------------------------------------
// Geometry helpers for quadratic Bézier sub-curves (route diagram).
// ---------------------------------------------------------------------------
type Pt = [number, number];
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerpPt = (a: Pt, b: Pt, t: number): Pt => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];

// Split a quadratic at t -> [left, right], each [P0, C, P2].
function quadSplit(p0: Pt, c: Pt, p2: Pt, t: number): [[Pt, Pt, Pt], [Pt, Pt, Pt]] {
	const q0 = lerpPt(p0, c, t);
	const q1 = lerpPt(c, p2, t);
	const b = lerpPt(q0, q1, t);
	return [
		[p0, q0, b],
		[b, q1, p2],
	];
}

// Sub-curve of a quadratic from t0 to t1 -> SVG path string.
function quadSegment(p0: Pt, c: Pt, p2: Pt, t0: number, t1: number): string {
	const [, right] = quadSplit(p0, c, p2, t0);
	const [mid] = quadSplit(right[0], right[1], right[2], (t1 - t0) / (1 - t0));
	const [m0, mc, m1] = mid;
	return `M ${m0[0]} ${m0[1]} Q ${mc[0]} ${mc[1]} ${m1[0]} ${m1[1]}`;
}

function quadPath(p0: Pt, c: Pt, p2: Pt): string {
	return `M ${p0[0]} ${p0[1]} Q ${c[0]} ${c[1]} ${p2[0]} ${p2[1]}`;
}

// Point on a quadratic at t (for the travelling chip).
function quadPoint(p0: Pt, c: Pt, p2: Pt, t: number): Pt {
	const x =
		(1 - t) * (1 - t) * p0[0] + 2 * (1 - t) * t * c[0] + t * t * p2[0];
	const y =
		(1 - t) * (1 - t) * p0[1] + 2 * (1 - t) * t * c[1] + t * t * p2[1];
	return [x, y];
}

// ---------------------------------------------------------------------------
// ChipGlyph: a gold chip (SVG). The recurring hero object.
// ---------------------------------------------------------------------------
export const ChipGlyph: React.FC<{
	size?: number;
	color?: string;
	glow?: boolean;
}> = ({size = 320, color = TOKENS.singapore, glow = false}) => {
	const u = size / 320; // unit scale
	return (
		<svg
			width={size}
			height={size}
			viewBox="0 0 320 320"
			style={{
				filter: glow ? `drop-shadow(0 0 ${28 * u}px ${color})` : undefined,
			}}
		>
			{/* pins */}
			{[-1, 0, 1].map((k) => (
				<g key={k}>
					<rect x={140 + k * 44} y={4} width={16} height={26} fill={color} />
					<rect x={140 + k * 44} y={290} width={16} height={26} fill={color} />
					<rect x={4} y={140 + k * 44} width={26} height={16} fill={color} />
					<rect x={290} y={140 + k * 44} width={26} height={16} fill={color} />
				</g>
			))}
			<rect
				x={30}
				y={30}
				width={260}
				height={260}
				rx={28}
				fill="#141210"
				stroke={color}
				strokeWidth={6}
			/>
			<rect
				x={72}
				y={72}
				width={176}
				height={176}
				rx={14}
				fill="none"
				stroke={color}
				strokeWidth={4}
			/>
			{/* circuit traces */}
			<path
				d="M 72 130 H 130 M 190 130 H 248 M 130 72 V 130 M 190 190 V 248 M 72 190 H 130 M 190 72 V 130"
				stroke={color}
				strokeWidth={5}
				fill="none"
			/>
			<circle cx={130} cy={130} r={10} fill={color} />
			<circle cx={190} cy={190} r={10} fill={color} />
			<rect x={140} y={140} width={40} height={40} rx={8} fill={color} />
		</svg>
	);
};

// ---------------------------------------------------------------------------
// RouteDiagram: the recurring chip-route object.
// Nodes (schematic, left -> right): USA -> Singapore -> Malaysia ->
// Thailand -> Beijing. Arcs curve upward; thickness = importance.
// Props drive which features are live at the shot-local time.
// ---------------------------------------------------------------------------
const NODES = {
	usa: {x: 110, y: 250, r: 16, color: TOKENS.usa, label: "USA"},
	singapore: {x: 410, y: 250, r: 26, color: TOKENS.singapore, label: "SINGAPORE"},
	malaysia: {x: 600, y: 250, r: 14, color: TOKENS.hubGrey, label: "MALAYSIA"},
	thailand: {x: 770, y: 250, r: 14, color: TOKENS.hubGrey, label: "THAILAND"},
	beijing: {x: 930, y: 250, r: 16, color: TOKENS.china, label: "BEIJING"},
};
const SEGMENTS = [
	{from: "usa", to: "singapore", width: 12},
	{from: "singapore", to: "malaysia", width: 8},
	{from: "malaysia", to: "thailand", width: 7},
	{from: "thailand", to: "beijing", width: 7},
] as const;

function arcControl(a: Pt, b: Pt): Pt {
	return [(a[0] + b[0]) / 2, 250 - 110];
}

export const RouteDiagram: React.FC<{
	top: number;
	stage: "black" | "white";
	// draw-in windows per segment [start, end] shot-local; omit = drawn
	drawWindows?: Partial<Record<string, [number, number]>>;
	// node appearance times shot-local; omit = visible
	nodeAt?: Partial<Record<keyof typeof NODES, number>>;
	// node label appearance times shot-local
	labelAt?: Partial<Record<keyof typeof NODES, number>>;
	// straight-line bend window [start, end] (S08): the USA->Beijing line
	// bends down while a chip travels it
	bendWindow?: [number, number];
	travelWindow?: [number, number];
	// gap in the USA->Singapore leg (S15)
	gapOpenAt?: number;
	gapFillWindow?: [number, number];
}> = ({
	top,
	stage,
	drawWindows,
	nodeAt,
	labelAt,
	bendWindow,
	travelWindow,
	gapOpenAt,
	gapFillWindow,
}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const lineColor = stage === "white" ? "#C9C2B8" : "#4A4642";
	const labelColor = stage === "white" ? TOKENS.ink : TOKENS.textOnBlack;

	const segOpacity = (key: string) => {
		const w = drawWindows?.[key];
		if (!w) return 1;
		return interpolate(t, [w[0], w[1]], [0, 1], {
			extrapolateLeft: "clamp",
			extrapolateRight: "clamp",
		});
	};
	const nodeOpacity = (key: keyof typeof NODES) => {
		// If nodeAt lists only some nodes, the unlisted ones stay hidden
		// (S08 shows only USA + Beijing; the hub nodes are S09a's reveal).
		if (nodeAt && !(key in nodeAt)) return 0;
		const at = nodeAt?.[key];
		if (at === undefined) return 1;
		return interpolate(t, [at, at + 0.15], [0, 1], {
			extrapolateLeft: "clamp",
			extrapolateRight: "clamp",
		});
	};
	const labelOpacity = (key: keyof typeof NODES) => {
		const at = labelAt?.[key];
		if (at === undefined) return 0;
		return interpolate(t, [at, at + 0.15], [0, 1], {
			extrapolateLeft: "clamp",
			extrapolateRight: "clamp",
		});
	};

	// S08 bend: control point of the USA->Beijing straight line drops.
	const bend = bendWindow
		? interpolate(t, [bendWindow[0], bendWindow[1]], [0, 1], {
				extrapolateLeft: "clamp",
				extrapolateRight: "clamp",
			})
		: 0;
	const bendCtrl: Pt = [520, 250 + bend * 180];
	const travel = travelWindow
		? interpolate(t, [travelWindow[0], travelWindow[1]], [0, 0.62], {
				extrapolateLeft: "clamp",
				extrapolateRight: "clamp",
			})
		: 0;
	const chipPos = quadPoint(
		[NODES.usa.x, NODES.usa.y],
		bendCtrl,
		[NODES.beijing.x, NODES.beijing.y],
		travel,
	);

	// S15 gap: the middle third of the USA->Singapore arc.
	const usSg = SEGMENTS[0];
	const a: Pt = [NODES.usa.x, NODES.usa.y];
	const b: Pt = [NODES.singapore.x, NODES.singapore.y];
	const gapPath = quadSegment(a, arcControl(a, b), b, 0.33, 0.66);
	const gapMaskOpacity =
		gapOpenAt !== undefined
			? interpolate(t, [gapOpenAt, gapOpenAt + 0.15], [0, 1], {
					extrapolateLeft: "clamp",
					extrapolateRight: "clamp",
				})
			: 0;
	const gapFill = gapFillWindow
		? interpolate(t, [gapFillWindow[0], gapFillWindow[1]], [0, 1], {
				extrapolateLeft: "clamp",
				extrapolateRight: "clamp",
			})
		: 0;
	const stageBg = stage === "white" ? "#FFFFFF" : "#0A0908";

	return (
		<div style={{position: "absolute", left: 0, right: 0, top}}>
			<svg width={1080} height={500} viewBox="0 0 1080 500">
				{bendWindow ? (
					<>
						<path
							d={quadPath(
								[NODES.usa.x, NODES.usa.y],
								bendCtrl,
								[NODES.beijing.x, NODES.beijing.y],
							)}
							stroke={lineColor}
							strokeWidth={10}
							strokeDasharray="16 12"
							fill="none"
						/>
						{travel > 0 && (
							<g transform={`translate(${chipPos[0] - 26}, ${chipPos[1] - 26})`}>
								<rect
									width={52}
									height={52}
									rx={10}
									fill="#141210"
									stroke={TOKENS.singapore}
									strokeWidth={4}
								/>
								<rect x={16} y={16} width={20} height={20} rx={4} fill={TOKENS.singapore} />
							</g>
						)}
					</>
				) : (
					SEGMENTS.map((s) => {
						const p0: Pt = [NODES[s.from].x, NODES[s.from].y];
						const p1: Pt = [NODES[s.to].x, NODES[s.to].y];
						const key = `${s.from}-${s.to}`;
						return (
							<path
								key={key}
								d={quadPath(p0, arcControl(p0, p1), p1)}
								stroke={lineColor}
								strokeWidth={s.width}
								fill="none"
								opacity={segOpacity(key)}
								strokeLinecap="round"
							/>
						);
					})
				)}
				{/* S15 gap mask + gold fill (over the USA->Singapore arc) */}
				{gapOpenAt !== undefined && (
					<>
						<path
							d={gapPath}
							stroke={stageBg}
							strokeWidth={usSg.width + 6}
							fill="none"
							opacity={gapMaskOpacity}
							strokeLinecap="round"
						/>
						{gapFill > 0 && (
							<path
								d={gapPath}
								stroke={TOKENS.accent}
								strokeWidth={usSg.width}
								fill="none"
								strokeLinecap="round"
								strokeDasharray={380}
								strokeDashoffset={380 * (1 - gapFill)}
							/>
						)}
					</>
				)}
				{/* nodes */}
				{(Object.keys(NODES) as (keyof typeof NODES)[]).map((k) => {
					const n = NODES[k];
					return (
						<g key={k} opacity={nodeOpacity(k)}>
							<circle
								cx={n.x}
								cy={n.y}
								r={n.r}
								fill={n.color}
								stroke={stageBg}
								strokeWidth={4}
							/>
							{k === "singapore" && (
								<circle
									cx={n.x}
									cy={n.y}
									r={n.r + 12}
									fill="none"
									stroke={n.color}
									strokeWidth={3}
									opacity={0.55}
								/>
							)}
						</g>
					);
				})}
				{/* labels — USA anchored start, Beijing anchored end so nothing
				    clips at the frame edges or collides with its neighbour */}
				{(Object.keys(NODES) as (keyof typeof NODES)[]).map((k) => {
					const n = NODES[k];
					const anchor =
						k === "usa" ? "start" : k === "beijing" ? "end" : "middle";
					// Thailand's label drops to a second row — its node sits
					// 160px from Beijing's and the two labels would collide.
					const dy = k === "thailand" ? 38 : 0;
					return (
						<text
							key={k}
							x={n.x}
							y={n.y + n.r + 44 + dy}
							textAnchor={anchor}
							fontFamily="'JetBrains Mono', monospace"
							fontWeight={700}
							fontSize={26}
							letterSpacing={2}
							fill={labelColor}
							opacity={labelOpacity(k)}
						>
							{n.label}
						</text>
					);
				})}
			</svg>
		</div>
	);
};

// ---------------------------------------------------------------------------
// BallotSlip: a paper ballot; the check draws in at `tickAt` (shot-local).
// ---------------------------------------------------------------------------
export const BallotSlip: React.FC<{
	top: number;
	tickAt: number;
}> = ({top, tickAt}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const draw = interpolate(t, [tickAt, tickAt + 0.25], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const slipOpacity = interpolate(t, [0, 0.2], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return (
		<div
			style={{
				position: "absolute",
				top,
				left: (1080 - 700) / 2,
				width: 700,
				height: 560,
				backgroundColor: "#FFFFFF",
				border: `3px solid ${TOKENS.ink}`,
				borderRadius: 18,
				boxShadow: "0 18px 50px rgba(0,0,0,0.6)",
				opacity: slipOpacity,
				padding: "48px 56px",
			}}
		>
			<div
				style={{
					fontFamily: "'JetBrains Mono', monospace",
					fontWeight: 700,
					fontSize: 34,
					letterSpacing: 4,
					color: TOKENS.ink,
					textAlign: "center",
				}}
			>
				BALLOT 2026
			</div>
			<div style={{height: 3, backgroundColor: TOKENS.ink, margin: "28px 0 40px"}} />
			{["ECONOMY", "BORDERS", "AI"].map((item) => (
				<div
					key={item}
					style={{
						display: "flex",
						alignItems: "center",
						marginBottom: 36,
					}}
				>
					<div
						style={{
							width: 64,
							height: 64,
							border: `4px solid ${TOKENS.ink}`,
							borderRadius: 10,
							display: "flex",
							alignItems: "center",
							justifyContent: "center",
							marginRight: 28,
							position: "relative",
						}}
					>
						{item === "AI" && (
							<svg width={56} height={56} viewBox="0 0 56 56">
								<path
									d="M 10 30 L 24 44 L 48 12"
									stroke={TOKENS.china}
									strokeWidth={7}
									fill="none"
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeDasharray={70}
									strokeDashoffset={70 * (1 - draw)}
								/>
							</svg>
						)}
					</div>
					<div
						style={{
							fontFamily: "Anton, sans-serif",
							fontSize: 64,
							color: TOKENS.ink,
							lineHeight: 1,
						}}
					>
						{item}
					</div>
				</div>
			))}
		</div>
	);
};

// ---------------------------------------------------------------------------
// SeatRow: 7 seat glyphs flipping red -> blue, one per flip time.
// ---------------------------------------------------------------------------
export const SeatRow: React.FC<{
	top: number;
	flipStart: number;
	flipEnd: number;
}> = ({top, flipStart, flipEnd}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	return (
		<div
			style={{
				position: "absolute",
				top,
				left: 0,
				right: 0,
				display: "flex",
				justifyContent: "center",
				gap: 26,
			}}
		>
			{Array.from({length: 7}).map((_, i) => {
				const at = flipStart + (i * (flipEnd - flipStart)) / 6;
				const flipped = interpolate(t, [at, at + 0.18], [0, 1], {
					extrapolateLeft: "clamp",
					extrapolateRight: "clamp",
				});
				const scale = interpolate(
					t,
					[at, at + 0.1, at + 0.28],
					[1, 1.25, 1],
					{extrapolateLeft: "clamp", extrapolateRight: "clamp"},
				);
				const color =
					flipped < 0.5 ? TOKENS.china : TOKENS.usa;
				return (
					<div
						key={i}
						style={{
							width: 92,
							height: 110,
							borderRadius: 16,
							backgroundColor: color,
							transform: `scale(${scale})`,
							opacity: t >= 0 ? 1 : 0,
							display: "flex",
							alignItems: "center",
							justifyContent: "center",
							fontFamily: "Anton, sans-serif",
							fontSize: 52,
							color: "#FFFFFF",
						}}
					>
						{i + 1}
					</div>
				);
			})}
		</div>
	);
};

// ---------------------------------------------------------------------------
// ChipWall: a grid of chip glyphs stacking in as the counter runs.
// ---------------------------------------------------------------------------
export const ChipWall: React.FC<{
	top: number;
	from: number;
	to: number;
	cols?: number;
	rows?: number;
}> = ({top, from, to, cols = 8, rows = 4}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const total = cols * rows;
	const cellW = 96;
	const cellH = 96;
	const gap = 14;
	const w = cols * cellW + (cols - 1) * gap;
	return (
		<div
			style={{
				position: "absolute",
				top,
				left: (1080 - w) / 2,
				width: w,
				display: "flex",
				flexWrap: "wrap",
				gap,
			}}
		>
			{Array.from({length: total}).map((_, i) => {
				const at = from + (i / total) * (to - from);
				const s = interpolate(t, [at, at + 0.16], [0, 1], {
					extrapolateLeft: "clamp",
					extrapolateRight: "clamp",
				});
				const o = interpolate(t, [at, at + 0.1], [0, 1], {
					extrapolateLeft: "clamp",
					extrapolateRight: "clamp",
				});
				return (
					<div
						key={i}
						style={{
							width: cellW,
							height: cellH,
							borderRadius: 14,
							backgroundColor: "#1C1A18",
							border: `3px solid ${TOKENS.singapore}`,
							transform: `scale(${s})`,
							opacity: o,
							display: "flex",
							alignItems: "center",
							justifyContent: "center",
						}}
					>
						<div
							style={{
								width: 34,
								height: 34,
								borderRadius: 6,
								backgroundColor: TOKENS.singapore,
								opacity: 0.85,
							}}
						/>
					</div>
				);
			})}
		</div>
	);
};

// ---------------------------------------------------------------------------
// BillCards: two document cards sliding in from the sides at `at`.
// Neither bill is law — both say BILL.
// ---------------------------------------------------------------------------
export const BillCards: React.FC<{
	top: number;
	at: number;
}> = ({top, at}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const slide = (fromX: number) =>
		interpolate(t, [at, at + 0.45], [fromX, 0], {
			easing: Easing.out(Easing.cubic),
			extrapolateLeft: "clamp",
			extrapolateRight: "clamp",
		});
	const opacity = interpolate(t, [at, at + 0.2], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const bills = [
		{title: "AI OVERWATCH ACT", sponsors: "Banks (R) + Warren (D)"},
		{title: "CHIP SECURITY ACT", sponsors: "Cotton (R) + Warren (D)"},
	];
	return (
		<div
			style={{
				position: "absolute",
				top,
				left: 0,
				right: 0,
				display: "flex",
				justifyContent: "center",
				gap: 28,
				opacity,
			}}
		>
			{bills.map((b, i) => (
				<div
					key={b.title}
					style={{
						width: 470,
						height: 520,
						backgroundColor: "#FFFFFF",
						border: `3px solid ${TOKENS.ink}`,
						borderRadius: 16,
						boxShadow: "0 16px 44px rgba(10,9,8,0.22)",
						padding: "36px 30px",
						transform: `translateX(${slide(i === 0 ? -560 : 560)}px)`,
					}}
				>
					<div
						style={{
							display: "inline-block",
							fontFamily: "'JetBrains Mono', monospace",
							fontWeight: 700,
							fontSize: 30,
							letterSpacing: 4,
							color: TOKENS.china,
							border: `3px solid ${TOKENS.china}`,
							borderRadius: 8,
							padding: "6px 14px",
							marginBottom: 26,
						}}
					>
						BILL
					</div>
					<div
						style={{
							fontFamily: "Anton, sans-serif",
							fontSize: 52,
							lineHeight: 1.05,
							color: TOKENS.ink,
						}}
					>
						{b.title}
					</div>
					<div
						style={{
							height: 3,
							backgroundColor: "#DDD6C4",
							margin: "26px 0",
						}}
					/>
					<div
						style={{
							fontFamily: "Inter, sans-serif",
							fontWeight: 600,
							fontSize: 30,
							lineHeight: 1.35,
							color: "#55524C",
						}}
					>
						{b.sponsors}
					</div>
					<div
						style={{
							fontFamily: "'JetBrains Mono', monospace",
							fontWeight: 700,
							fontSize: 26,
							letterSpacing: 2,
							color: TOKENS.muted,
							marginTop: 24,
						}}
					>
						NOT LAW YET
					</div>
				</div>
			))}
		</div>
	);
};

// ---------------------------------------------------------------------------
// GenBars: H200 vs Rubin — two generation bars. Rubin runs ~2x longer;
// the bracket marks the 2-generation gap. Bars grow at `at`.
// ---------------------------------------------------------------------------
export const GenBars: React.FC<{
	top: number;
	at: number;
}> = ({top, at}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const grow = (end: number) =>
		interpolate(t, [at, at + 0.7], [0, end], {
			extrapolateLeft: "clamp",
			extrapolateRight: "clamp",
		});
	const labelO = interpolate(t, [at + 0.7, at + 0.9], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return (
		<div style={{position: "absolute", top, left: 90, right: 90}}>
			{[
				{label: "H200", width: 330, color: TOKENS.hubGrey, note: "WHAT CHINA CAN BUY"},
				{label: "RUBIN", width: 660, color: TOKENS.accent, note: "2 GENERATIONS AHEAD"},
			].map((b) => (
				<div key={b.label} style={{marginBottom: 34}}>
					<div
						style={{
							display: "flex",
							alignItems: "center",
							marginBottom: 10,
						}}
					>
						<span
							style={{
								fontFamily: "'JetBrains Mono', monospace",
								fontWeight: 700,
								fontSize: 34,
								letterSpacing: 3,
								color: TOKENS.textOnBlack,
								width: 170,
							}}
						>
							{b.label}
						</span>
						<span
							style={{
								fontFamily: "Inter, sans-serif",
								fontWeight: 600,
								fontSize: 26,
								color: TOKENS.muted,
								opacity: labelO,
							}}
						>
							{b.note}
						</span>
					</div>
					<div
						style={{
							height: 44,
							width: grow(b.width),
							backgroundColor: b.color,
							borderRadius: 8,
						}}
					/>
				</div>
			))}
		</div>
	);
};
