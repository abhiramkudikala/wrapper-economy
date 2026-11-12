import {
	AbsoluteFill,
	Composition,
	Sequence,
	interpolate,
	staticFile,
	useCurrentFrame,
	useVideoConfig,
} from "remotion";
import {loadFont} from "@remotion/fonts";
import {
	BigNumber,
	Camera,
	Captions,
	KineticText,
	MonoTag,
	PhotoCard,
	Pop,
	RectStamp,
	ShotEnter,
	TOKENS,
	WordChip,
	PaperCard,
	Watermark,
} from "./components";
// NO animated background (upload-77, 2026-11-10): backgrounds are static and
// minimal — one solid colour per beat. The composition root is solid
// #0B0D10; S04 covers it with opaque black. No ShaderBackground/Pixelfx.

// Local fonts (woff2 in public/fonts/).
await loadFont({family: "Anton", url: staticFile("fonts/Anton-Regular.woff2")});
await loadFont({
	family: "Inter",
	url: staticFile("fonts/Inter-Variable.woff2"),
	weight: "800",
});
await loadFont({
	family: "Inter",
	url: staticFile("fonts/Inter-Variable.woff2"),
	weight: "600",
});
await loadFont({
	family: "Inter",
	url: staticFile("fonts/Inter-Variable.woff2"),
	weight: "700",
});
await loadFont({
	family: "JetBrains Mono",
	url: staticFile("fonts/JetBrainsMono-Variable.woff2"),
	weight: "700",
});

export const NvidiaComposition = () => {
	return (
		<Composition
			id="NvidiaExplainer"
			component={NvidiaExplainer}
			durationInFrames={1869} // 62.30s * 30fps
			fps={30}
			width={1080}
			height={1920}
			defaultProps={{}}
		/>
	);
};

// Frame range for a shot: {from, durationInFrames} from storyboard seconds.
// Sequences are CONTIGUOUS so the visual holds through VO pauses — no empty gaps.
const F = (start: number, end: number) => ({
	from: Math.round(start * 30),
	durationInFrames: Math.round(end * 30) - Math.round(start * 30),
});

// FallChart: the NVDA $229 -> $177 line. Code-drawn diagram from claim C1.
// `draw` = seconds over which the line draws (S01, the hook); `draw={0}`
// renders it fully drawn (S02, now with the $ labels). Labels pop at their
// word times (shot-local seconds) — never before the VO says them.
const FallChart: React.FC<{
	top: number;
	draw?: number;
	label229At?: number;
	label177At?: number;
}> = ({top, draw = 0, label229At, label177At}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const d = draw > 0 ? interpolate(t, [0, draw], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	}) : 1;
	const op229 = label229At !== undefined ? interpolate(t, [label229At, label229At + 0.12], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	}) : 0;
	const op177 = label177At !== undefined ? interpolate(t, [label177At, label177At + 0.12], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	}) : 0;
	return (
		<div style={{position: "absolute", top, left: 60, width: 960, height: 340}}>
			<svg width={960} height={340}>
				<line x1={60} y1={300} x2={920} y2={300} stroke="#4A4642" strokeWidth={4} />
				<line x1={60} y1={40} x2={60} y2={300} stroke="#4A4642" strokeWidth={4} />
				<path
					d="M 80 70 C 300 100, 500 190, 700 250 S 850 295, 890 305"
					fill="none"
					stroke={TOKENS.bad}
					strokeWidth={9}
					strokeLinecap="round"
					pathLength={100}
					strokeDasharray={100}
					strokeDashoffset={100 * (1 - d)}
				/>
				<circle cx={80} cy={70} r={12} fill={TOKENS.text} opacity={d} />
				<circle cx={890} cy={305} r={14} fill={TOKENS.bad} opacity={d} />
			</svg>
			<div
				style={{
					position: "absolute",
					left: 20,
					top: -58,
					fontFamily: "Anton, sans-serif",
					fontSize: 64,
					color: TOKENS.text,
					opacity: op229,
				}}
			>
				$229
			</div>
			<div
				style={{
					position: "absolute",
					left: 770,
					top: 300,
					fontFamily: "Anton, sans-serif",
					fontSize: 64,
					color: TOKENS.bad,
					opacity: op177,
				}}
			>
				$177
			</div>
		</div>
	);
};

// SelloffBars: Nov 5 — NVDA -9.3% (red) vs SMH -11.2% (blue). Bars grow
// from `growAt`; each row's label pops at its word time (shot-local s).
const SelloffBars: React.FC<{top: number; growAt: number; times: number[]}> = ({
	top,
	growAt,
	times,
}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const rows = [
		{label: "NVIDIA · NOV 5", value: "-9.3%", w: 480, color: TOKENS.bad},
		{label: "SMH · SAME DAY", value: "-11.2%", w: 580, color: TOKENS.accentBlue},
	];
	return (
		<div style={{position: "absolute", top, left: 90, width: 900}}>
			{rows.map((r, i) => {
				const grow = interpolate(t, [growAt, growAt + 0.8], [0, 1], {
					extrapolateLeft: "clamp",
					extrapolateRight: "clamp",
				});
				const labelOp = interpolate(t, [times[i], times[i] + 0.15], [0, 1], {
					extrapolateLeft: "clamp",
					extrapolateRight: "clamp",
				});
				return (
					<div key={r.label} style={{marginBottom: 36, opacity: labelOp}}>
						<div
							style={{
								display: "flex",
								justifyContent: "space-between",
								fontFamily: "'JetBrains Mono', monospace",
								fontWeight: 700,
								fontSize: 34,
								letterSpacing: 2,
								color: TOKENS.text,
								marginBottom: 10,
							}}
						>
							<span>{r.label}</span>
							<span style={{color: r.color}}>{r.value}</span>
						</div>
						<div
							style={{
								height: 44,
								width: Math.max(4, r.w * grow),
								backgroundColor: r.color,
								borderRadius: 8,
							}}
						/>
					</div>
				);
			})}
		</div>
	);
};

const NvidiaExplainer: React.FC = () => {
	return (
		<AbsoluteFill style={{backgroundColor: TOKENS.bg}}>
			{/* Solid dark stage (#0B0D10) for every shot; S04 is opaque black.
			    Camera drift on every shot is the motion now that the animated
			    shader is gone — scale + translate must stay strictly monotonic
			    so freezedetect never flags a dead zone. */}

			{/* S01 — HOOK (0.00–6.78). Frame 1 IS the hook: words + the falling
			    chart (no numbers, no name — hold the reveal). */}
			<Sequence {...F(0, 6.78)}>
				<ShotEnter enter="none">
					<Camera
						frames={203}
						scaleStops={[[0, 1], [1, 1.1]]}
						xStops={[[0, 0], [1, -16]]}
						yStops={[[0, 0], [1, 10]]}
					>
						<KineticText
							text="THE WORLD'S MOST VALUABLE CHIPMAKER"
							fontSize={84}
							top={230}
							accentIdx={[4]}
							times={[0, 0.1, 0.5, 0.62, 1.18]}
						/>
						<FallChart top={560} draw={6.7} />
						<KineticText
							text="THE CHIPS DIDN'T BREAK. SOMETHING ELSE DID."
							fontSize={72}
							top={960}
							accentIdx={[5, 6]}
							times={[4.18, 4.28, 4.52, 4.86, 5.48, 5.72, 6.04]}
						/>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S02 — THE CHART + REVEAL (6.78–13.92). THE REVEAL: "NVIDIA"
			    lands when the VO first says it (7.62s). */}
			<Sequence {...F(6.78, 13.92)}>
				<ShotEnter enter="slide">
					<Camera
						frames={214}
						scaleStops={[[0, 1], [1, 1.1]]}
						xStops={[[0, 0], [1, 16]]}
						yStops={[[0, 0], [1, -12]]}
					>
						<KineticText
							text="NVIDIA"
							fontSize={150}
							top={240}
							accentIdx={[0]}
							times={[0.84]}
						/>
						<FallChart top={500} draw={0} label229At={1.62} label177At={3.18} />
						<BigNumber
							value={22.6}
							decimals={1}
							prefix="-"
							suffix="%"
							from={0}
							top={880}
							startAt={4.26}
							dur={1.2}
							fontSize={170}
							label="IN ONE MONTH"
						/>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S03 — HIT 1: THE AI SELL-OFF (13.92–21.52) */}
			<Sequence {...F(13.92, 21.52)}>
				<ShotEnter enter="whip">
					<Camera
						frames={228}
						scaleStops={[[0, 1], [1, 1.1]]}
						xStops={[[0, 0], [1, -16]]}
						yStops={[[0, 0], [1, 12]]}
					>
						<MonoTag
							text="NOV 5 · THE AI SELL-OFF"
							top={250}
							at={0}
							fontSize={38}
							color={TOKENS.text}
						/>
						<PhotoCard
							src="a01-h100-gpu.png"
							width={900}
							height={360}
							top={330}
							objectPosition="50% 45%"
						/>
						<SelloffBars top={740} growAt={4.62} times={[4.98, 5.98]} />
						<WordChip text="IN A SINGLE DAY" top={1120} at={6.4} />
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S04 — HIT 2: THE MIDTERMS (21.52–27.73) · BLACK STAGE, pattern interrupt */}
			<Sequence {...F(21.52, 27.73)}>
				<AbsoluteFill style={{backgroundColor: TOKENS.black}} />
				<ShotEnter enter="none">
					<Camera
						frames={186}
						scaleStops={[[0, 1], [1, 1.12]]}
						xStops={[[0, 0], [1, 18]]}
						yStops={[[0, 0], [1, -14]]}
					>
						<MonoTag
							text="HIT 2 · THE MIDTERMS"
							top={250}
							at={0}
							fontSize={38}
							color={TOKENS.text}
						/>
						<PhotoCard
							src="a02-datacenter.jpg"
							width={900}
							height={360}
							top={340}
							objectPosition="50% 40%"
						/>
						<PaperCard
							title="A DEMOCRAT SWEEP"
							meta="MIDTERMS · NOV 2026"
							top={760}
							at={2.0}
							titleSize={60}
						/>
						<WordChip text="INVESTORS FEAR A SLOWDOWN" top={1020} at={4.04} />
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S05 — HIT 3: THE PROBE (27.73–43.24). Nobody is named or shown
			    for the probe beat — no face, no photo of any person, no
			    lookalike. The HQ photo is the shot-start visual (FIX loop 1:
			    the tag-only opening tripped freeze + black detectors).
			    The ALLEGED TARGETING chip was dropped in the same fix — the
			    stamp 2.3s later carries the allegation with more punch. */}
			<Sequence {...F(27.73, 43.24)}>
				<ShotEnter enter="fade">
					<Camera
						frames={465}
						scaleStops={[[0, 1], [1, 1.12]]}
						xStops={[[0, 0], [1, -18]]}
						yStops={[[0, 0], [1, 12]]}
					>
						<MonoTag
							text="HIT 3 · NOVEMBER 9"
							top={220}
							at={0}
							fontSize={38}
							color={TOKENS.text}
						/>
						<PhotoCard
							src="a03-nvidia-hq.jpg"
							width={900}
							height={160}
							top={280}
							objectPosition="50% 55%"
						/>
						<WordChip text="NVIDIA ONLY" top={470} at={2.73} accent />
						<PaperCard
							title="BOARD OPENS AN INDEPENDENT PROBE"
							meta="INDEPENDENT DIRECTORS"
							top={560}
							at={4.41}
							titleSize={48}
						/>
						<RectStamp
							text="ALLEGED — NOT PROVEN"
							top={870}
							left={260}
							at={8.89}
							color={TOKENS.bad}
							fontSize={60}
						/>
						<WordChip text="NO SIGN SECRETS COMPROMISED" top={1040} at={11.31} />
						<WordChip text="HUANG STAYS CEO" top={1140} at={13.81} />
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S06 — THE JOKE (43.24–50.88). The parody label is visible the
			    WHOLE shot; the 12%/10% lines pop only on their words. */}
			<Sequence {...F(43.24, 50.88)}>
				<ShotEnter enter="punch">
					<Camera
						frames={229}
						scaleStops={[[0, 1], [1, 1.14]]}
						xStops={[[0, 0], [1, 24]]}
						yStops={[[0, 0], [1, -16]]}
					>
						<MonoTag
							text="PARODY JOKE — NOT REAL"
							top={250}
							at={0}
							fontSize={40}
							color={TOKENS.bad}
						/>
						<WordChip text="THE JOKE WRITES ITSELF" top={420} at={0.72} />
						<Pop at={2.26} top={560}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 110,
									lineHeight: 1,
									letterSpacing: 2,
									color: TOKENS.text,
								}}
							>
								12% ELECTION
							</div>
						</Pop>
						<Pop at={3.7} top={720}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 110,
									lineHeight: 1,
									letterSpacing: 2,
									color: TOKENS.text,
								}}
							>
								10% ERECTION
							</div>
						</Pop>
						<WordChip text="PARODY JOKE, NOT A REAL SPLIT" top={920} at={5.4} />
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S07 — THE TWIST (50.88–62.30) */}
			<Sequence {...F(50.88, 62.3)}>
				<ShotEnter enter="slide">
					<Camera
						frames={343}
						scaleStops={[[0, 1], [1, 1.1]]}
						xStops={[[0, 0], [1, -16]]}
						yStops={[[0, 0], [1, 10]]}
					>
						<KineticText
							text="BUT HERE'S THE TWIST."
							fontSize={80}
							top={240}
							accentIdx={[3]}
							times={[0, 0.2, 0.5, 0.6]}
						/>
						<BigNumber
							value={96.2}
							decimals={1}
							prefix="$"
							suffix="B"
							from={0}
							top={430}
							startAt={0}
							dur={4.24}
							fontSize={190}
						/>
						<MonoTag
							text="Q2 REVENUE"
							top={660}
							at={2.64}
							fontSize={40}
							color={TOKENS.text}
						/>
						<WordChip text="+106%" top={760} at={6.08} accent />
						<MonoTag
							text="EARNINGS · NOV 17"
							top={900}
							at={8.02}
							fontSize={38}
							color={TOKENS.accent}
						/>
						<KineticText
							text="DECIDE WHAT HAPPENS NEXT."
							fontSize={64}
							top={1020}
							accentIdx={[0]}
							times={[10.14, 10.5, 10.88, 11.2]}
						/>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* Locked caption system, composition-level, every shot. */}
			<Captions />
			{/* Permanent watermark (his order 2026-11-10 03:40 IST). */}
			<Watermark />
		</AbsoluteFill>
	);
};
