import {interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import {TOKENS} from "./components";

// All diagrams are SHOT-LOCAL: they live inside a <Sequence>, so
// useCurrentFrame() is shot-local seconds. `at` params are shot-local too.

const MONO = "'JetBrains Mono', monospace";

// ---------------------------------------------------------------------------
// RaceTrack: the ground everyone runs on. A horizontal track with four
// model chips as runners. Chips slide in from the left as the VO names the
// ground (S03). Pure diagram — the hero objects here are photos elsewhere.
// ---------------------------------------------------------------------------
const RUNNERS = ["CLAUDE", "LLAMA", "NOVA", "OPENAI"];
export const RaceTrack: React.FC<{top: number}> = ({top}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	return (
		<div style={{position: "absolute", left: 0, right: 0, top}}>
			{/* track */}
			<div
				style={{
					margin: "0 90px",
					height: 130,
					borderTop: `6px dashed ${TOKENS.ink}`,
					borderBottom: `6px dashed ${TOKENS.ink}`,
					position: "relative",
				}}
			>
				{RUNNERS.map((r, i) => {
					const x = interpolate(t, [0.4 + i * 0.35, 0.9 + i * 0.35], [-220, 60 + i * 210], {
						extrapolateLeft: "clamp",
						extrapolateRight: "clamp",
					});
					const o = interpolate(t, [0.4 + i * 0.35, 0.55 + i * 0.35], [0, 1], {
						extrapolateLeft: "clamp",
						extrapolateRight: "clamp",
					});
					return (
						<div
							key={r}
							style={{
								position: "absolute",
								top: 18 + (i % 2) * 8,
								left: x,
								opacity: o,
								fontFamily: MONO,
								fontWeight: 700,
								fontSize: 40,
								letterSpacing: 2,
								color: TOKENS.ink,
								backgroundColor: "#FFFFFF",
								border: `3px solid ${TOKENS.ink}`,
								borderRadius: 999,
								padding: "10px 22px",
							}}
						>
							{r}
						</div>
					);
				})}
			</div>
			<div
				style={{
					textAlign: "center",
					marginTop: 26,
					fontFamily: MONO,
					fontWeight: 700,
					fontSize: 36,
					letterSpacing: 6,
					color: TOKENS.muted,
				}}
			>
				THE GROUND EVERYONE RUNS ON
			</div>
		</div>
	);
};

// ---------------------------------------------------------------------------
// ShelfDiagram: Bedrock as a shop shelf. Model chips sit on the shelf;
// each lights up (accent + lift) once lit. `litCount` = how many chips are
// lit (driven by the parent shot). `cutAt` slides in the commission bar.
// `showCount` renders the 100+ count-up.
// ---------------------------------------------------------------------------
const SHELF_MODELS = ["CLAUDE", "LLAMA", "NOVA", "OPENAI", "MISTRAL", "DEEPSEEK", "COHERE", "GEMINI"];
export const ShelfDiagram: React.FC<{
	top: number;
	litCount?: number;
	litTimes?: number[];
	cutAt?: number;
	showCount?: boolean;
	countAt?: number;
}> = ({top, litCount = 0, litTimes, cutAt, showCount = false, countAt = 0}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const lit = litTimes ? litTimes.filter((x) => t >= x).length : litCount;
	const cutO = cutAt === undefined ? 0 : interpolate(t, [cutAt, cutAt + 0.25], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const count = showCount
		? Math.round(interpolate(t, [countAt, countAt + 1.2], [0, 100], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}))
		: null;
	return (
		<div style={{position: "absolute", left: 0, right: 0, top}}>
			{/* shelf board */}
			<div style={{margin: "0 70px", position: "relative", height: 420}}>
				<div
					style={{
						position: "absolute",
						left: 0,
						right: 0,
						top: 330,
						height: 16,
						backgroundColor: TOKENS.ink,
						borderRadius: 8,
					}}
				/>
				<div style={{display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 18, paddingTop: 30}}>
					{SHELF_MODELS.map((m, i) => {
						const isLit = i < lit;
						return (
							<div
								key={m}
								style={{
									fontFamily: MONO,
									fontWeight: 700,
									fontSize: 38,
									letterSpacing: 2,
									color: isLit ? TOKENS.ink : TOKENS.muted,
									backgroundColor: isLit ? TOKENS.accent : "#FFFFFF",
									border: `3px solid ${isLit ? TOKENS.ink : "#C9C9C9"}`,
									borderRadius: 14,
									padding: "16px 24px",
									transform: isLit ? "translateY(-8px)" : "none",
									opacity: isLit ? 1 : 0.55,
								}}
							>
								{m}
							</div>
						);
					})}
				</div>
			</div>
			{/* commission bar */}
			{cutAt !== undefined && (
				<div
					style={{
						margin: "10px 90px 0",
						height: 64,
						borderRadius: 12,
						backgroundColor: TOKENS.amazon,
						display: "flex",
						alignItems: "center",
						justifyContent: "center",
						opacity: cutO,
						fontFamily: "Anton, sans-serif",
						fontSize: 44,
						letterSpacing: 3,
						color: "#FFFFFF",
					}}
				>
					AMAZON TAKES A CUT
				</div>
			)}
			{showCount && (
				<div
					style={{
						textAlign: "center",
						marginTop: 18,
						fontFamily: "Anton, sans-serif",
						fontSize: 120,
						lineHeight: 1,
						color: TOKENS.amazon,
					}}
				>
					{count}+
				</div>
			)}
		</div>
	);
};

// ---------------------------------------------------------------------------
// CircleDiagram: investor -> landlord -> shop -> rival on an arc.
// Each role lights up at its `at` time (shot-local seconds).
// ---------------------------------------------------------------------------
const ROLES = [
	{label: "INVESTOR", at: 0.86},
	{label: "LANDLORD", at: 1.72},
	{label: "SHOP", at: 2.52},
	{label: "RIVAL", at: 3.16},
];
export const CircleDiagram: React.FC<{top: number}> = ({top}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	return (
		<div style={{position: "absolute", left: 0, right: 0, top}}>
			<svg width="1080" height="560" viewBox="0 0 1080 560">
				{/* arc */}
				<path
					d="M 140 480 A 400 400 0 0 1 940 480"
					fill="none"
					stroke={TOKENS.ink}
					strokeWidth="6"
					strokeDasharray="14 12"
				/>
				{ROLES.map((r, i) => {
					const angle = Math.PI * (1 - (i / 3) * 0.82) - Math.PI * 0.09;
					const cx = 540 + 400 * Math.cos(angle);
					const cy = 480 - 400 * Math.sin(angle) * 0.62;
					const lit = t >= r.at;
					return (
						<g key={r.label}>
							<circle
								cx={cx}
								cy={cy}
								r={lit ? 62 : 52}
								fill={lit ? TOKENS.accent : "#FFFFFF"}
								stroke={TOKENS.ink}
								strokeWidth="5"
							/>
							<text
								x={cx}
								y={cy + 8}
								textAnchor="middle"
								fontFamily="'JetBrains Mono', monospace"
								fontWeight={700}
								fontSize={26}
								fill={TOKENS.ink}
							>
								{i + 1}
							</text>
							<text
								x={cx}
								y={cy + 108}
								textAnchor="middle"
								fontFamily="Anton, sans-serif"
								fontSize={44}
								letterSpacing={2}
								fill={lit ? TOKENS.ink : TOKENS.muted}
							>
								{r.label}
							</text>
						</g>
					);
				})}
			</svg>
			<div
				style={{
					textAlign: "center",
					fontFamily: MONO,
					fontWeight: 700,
					fontSize: 36,
					letterSpacing: 6,
					color: TOKENS.muted,
					marginTop: 10,
				}}
			>
				ALL AT ONCE
			</div>
		</div>
	);
};

// ---------------------------------------------------------------------------
// DebtBars: the S-1 commitments. Bars grow at their `at` times.
// Values in $B; max scale = 114.
// ---------------------------------------------------------------------------
const DEBTS = [
	{label: "AMAZON", value: 110, at: 0.9, color: "#FF9900"},
	{label: "GOOGLE", value: 114, at: 2.58, color: "#4285F4"},
	{label: "MICROSOFT", value: 45, at: 4.72, color: "#0078D4"},
];
export const DebtBars: React.FC<{top: number; revenueAt?: number; left?: number; right?: number}> = ({top, revenueAt, left = 70, right = 70}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const revO = revenueAt === undefined ? 0 : interpolate(t, [revenueAt, revenueAt + 0.25], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return (
		<div style={{position: "absolute", left, right, top}}>
			{DEBTS.map((d) => {
				const w = interpolate(t, [d.at, d.at + 0.9], [0, (d.value / 114) * 100], {
					extrapolateLeft: "clamp",
					extrapolateRight: "clamp",
				});
				const o = interpolate(t, [d.at, d.at + 0.15], [0, 1], {
					extrapolateLeft: "clamp",
					extrapolateRight: "clamp",
				});
				return (
					<div key={d.label} style={{marginBottom: 26, opacity: o}}>
						<div
							style={{
								display: "flex",
								justifyContent: "space-between",
								fontFamily: MONO,
								fontWeight: 700,
								fontSize: 38,
								letterSpacing: 2,
								color: "#F5F5F2",
								marginBottom: 8,
							}}
						>
							<span>{d.label}</span>
							<span style={{color: d.color}}>${d.value}B</span>
						</div>
						<div style={{height: 42, backgroundColor: "#2A2622", borderRadius: 10, overflow: "hidden"}}>
							<div style={{width: `${w}%`, height: "100%", backgroundColor: d.color, borderRadius: 10}} />
						</div>
					</div>
				);
			})}
			{revenueAt !== undefined && (
				<div
					style={{
						marginTop: 18,
						textAlign: "center",
						opacity: revO,
						fontFamily: "Anton, sans-serif",
						fontSize: 72,
						letterSpacing: 2,
						color: TOKENS.accent,
					}}
				>
					47% OF REVENUE
				</div>
			)}
		</div>
	);
};
