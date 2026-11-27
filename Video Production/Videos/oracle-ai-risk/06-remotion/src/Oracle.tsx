import {
	AbsoluteFill,
	Composition,
	Img,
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
	EvidenceCard,
	KineticText,
	MonoTag,
	Pop,
	ShotEnter,
	TOKENS,
	Watermark,
	usePop,
} from "./components";
// NO animated background (upload-77, 2026-11-10): backgrounds are static and
// minimal — one solid colour per beat. The composition root is solid
// #0B0D10; S09 covers it with opaque white. No ShaderBackground/Pixelfx.
// All figures are real Oracle/Reuters figures or our own readable cards —
// the evidence captures are SOURCE ONLY, never shown on screen.
// Timings: 03-assets/audio/timings.json (whisper-aligned, 166/187 units;
// unmatched number-words interpolated — see compute_timings.py).
// Duration 66.56s (VO ends 65.16s + 1.4s end-card hold).
// Hold the reveal: frame 1 is a datacenter photo + "BIGGEST WINNER?" — no
// Oracle name or logo until S02 (6.2s).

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

export const OracleComposition = () => {
	return (
		<Composition
			id="OracleAiRisk"
			component={OracleAiRisk}
			durationInFrames={1997} // 66.56s * 30fps (VO 65.16s + 1.4s hold)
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

// ---------------------------------------------------------------------------
// PhotoShot: full-bleed real photo + dark scrim + slow push-in (Camera).
// The scrim keeps captions/kinetic type legible; the photo is the B-roll.
// ---------------------------------------------------------------------------
const PhotoShot: React.FC<{
	src: string;
	children?: React.ReactNode;
	scrim?: number;
}> = ({src, children, scrim = 0.55}) => {
	return (
		<AbsoluteFill style={{backgroundColor: TOKENS.bg}}>
			<Camera frames={9999} scaleStops={[[0, 1.0], [1, 1.08]]}>
				<Img
					src={staticFile(src)}
					style={{width: 1080, height: 1920, objectFit: "cover"}}
				/>
			</Camera>
			<AbsoluteFill style={{backgroundColor: `rgba(0,0,0,${scrim})`}} />
			{children}
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------------------
// FlowNode: one pill in the cash-flow diagram. FlowArrow: a "→" between pills.
// ---------------------------------------------------------------------------
const FlowNode: React.FC<{
	label: string;
	sub?: string;
	at?: number;
	accent?: boolean;
}> = ({label, sub, at = 0, accent = false}) => {
	const {scale, opacity} = usePop(at);
	return (
		<div
			style={{
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				opacity,
				transform: `scale(${scale})`,
			}}
		>
			<div
				style={{
					fontFamily: "Inter, sans-serif",
					fontWeight: 800,
					fontSize: 40,
					letterSpacing: 2,
					color: accent ? "#FFFFFF" : TOKENS.text,
					backgroundColor: accent ? TOKENS.accent : "#1C1A18",
					border: `3px solid ${accent ? TOKENS.accent : "#4A4642"}`,
					borderRadius: 16,
					padding: "18px 26px",
					textAlign: "center",
				}}
			>
				{label}
			</div>
			{sub && (
				<div
					style={{
						fontFamily: "'JetBrains Mono', monospace",
						fontWeight: 700,
						fontSize: 26,
						letterSpacing: 3,
						color: TOKENS.muted,
						marginTop: 10,
					}}
				>
					{sub}
				</div>
			)}
		</div>
	);
};

const FlowArrow: React.FC<{at?: number}> = ({at = 0}) => {
	const {opacity} = usePop(at);
	return (
		<div
			style={{
				fontFamily: "Inter, sans-serif",
				fontWeight: 800,
				fontSize: 56,
				color: TOKENS.accent,
				opacity,
				padding: "0 6px",
				transform: "translateY(-18px)",
			}}
		>
			→
		</div>
	);
};

const FlowRow: React.FC<{
	children: React.ReactNode;
	top: number;
}> = ({children, top}) => (
	<div
		style={{
			position: "absolute",
			top,
			left: 0,
			right: 0,
			display: "flex",
			justifyContent: "center",
			alignItems: "flex-start",
		}}
	>
		{children}
	</div>
);

// PopInline: like Pop but in-flow (for flex rows) — opacity/scale only,
// no absolute positioning.
const PopInline: React.FC<{at: number; children: React.ReactNode}> = ({
	at,
	children,
}) => {
	const {scale, opacity} = usePop(at);
	return (
		<div style={{opacity, transform: `scale(${scale})`, textAlign: "center"}}>
			{children}
		</div>
	);
};

// ---------------------------------------------------------------------------
// GrowBar: a horizontal bar that grows left-to-right at `at` (shot-local).
// ---------------------------------------------------------------------------
const GrowBar: React.FC<{
	at: number;
	dur?: number;
	width: number;
	top: number;
	left: number;
	color: string;
	label: string;
	value: string;
}> = ({at, dur = 0.6, width, top, left, color, label, value}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const w = interpolate(t, [at, at + dur], [0, width], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const opacity = interpolate(t, [at, at + 0.1], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return (
		<div style={{position: "absolute", top, left, opacity}}>
			<div
				style={{
					display: "flex",
					justifyContent: "space-between",
					width: 900,
					fontFamily: "'JetBrains Mono', monospace",
					fontWeight: 700,
					fontSize: 34,
					letterSpacing: 3,
					color: TOKENS.text,
					marginBottom: 10,
				}}
			>
				<span>{label}</span>
				<span style={{color}}>{value}</span>
			</div>
			<div
				style={{
					width: 900,
					height: 44,
					backgroundColor: TOKENS.line,
					borderRadius: 8,
				}}
			>
				<div
					style={{
						width: w,
						height: 44,
						backgroundColor: color,
						borderRadius: 8,
					}}
				/>
			</div>
		</div>
	);
};

// ---------------------------------------------------------------------------
// Main composition
// ---------------------------------------------------------------------------
const OracleAiRisk: React.FC = () => {
	return (
		<AbsoluteFill style={{backgroundColor: TOKENS.bg}}>
			{/* S01 HOOK 0.00–4.67 — datacenter photo, no company name anywhere. */}
			<Sequence {...F(0, 4.67)}>
				<ShotEnter enter="none">
					<PhotoShot src="images/datacenter-racks.jpg">
						<KineticText
							text="BIGGEST WINNER?"
							fontSize={150}
							top={560}
							times={[1.5, 1.66]}
						/>
						<KineticText
							text="BIGGEST RISK?"
							fontSize={150}
							top={760}
							times={[3.22, 3.7]}
							accentIdx={[0]}
							color={TOKENS.accentLight}
						/>
						<MonoTag text="THE AI BOOM" top={420} at={0} />
					</PhotoShot>
				</ShotEnter>
			</Sequence>

			{/* S02 REVEAL 4.67–6.99 — Oracle logo pops on "Oracle" (1.53 local). */}
			<Sequence {...F(4.67, 6.99)}>
				<ShotEnter enter="punch">
					<Camera frames={70} scaleStops={[[0, 1.0], [1, 1.04]]}>
						<MonoTag
							text="THE COMPANY AT THE CENTRE"
							top={560}
							at={0.4}
							color={TOKENS.muted}
						/>
						<Pop at={1.53} top={700}>
							<Img
								src={staticFile("logos/oracle-logo.png")}
								style={{width: 620, height: 81, objectFit: "contain"}}
							/>
						</Pop>
						<MonoTag text="NYSE: ORCL" top={880} at={1.53} color={TOKENS.muted} />
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S03 WHY RENT 6.99–11.95 — cash-flow diagram nodes 1–2. */}
			<Sequence {...F(6.99, 11.95)}>
				<ShotEnter enter="slide">
					<Camera frames={149} scaleStops={[[0, 1.0], [1, 1.05]]}>
						<MonoTag text="WHY RENT?" top={330} at={0} color={TOKENS.accentLight} />
						<FlowRow top={560}>
							<FlowNode label="CUSTOMERS" sub="AI COMPANIES" at={0} />
							<FlowArrow at={3.37} />
							<FlowNode label="RENT COMPUTE" sub="PAY AS YOU GO" at={3.37} accent />
						</FlowRow>
						<MonoTag
							text="BUILDING IT YOURSELF COSTS BILLIONS"
							top={860}
							at={3.37}
							color={TOKENS.muted}
							fontSize={32}
						/>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S04 ORDERS 11.95–16.07 — second datacenter photo, ORDERS SIGNED chip. */}
			<Sequence {...F(11.95, 16.07)}>
				<ShotEnter enter="whip">
					<PhotoShot src="images/datacenter-amravati.jpg">
						<MonoTag text="SO ORACLE BUILDS" top={520} at={0} />
						<Pop at={3.13} top={640}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 150,
									letterSpacing: 2,
									color: TOKENS.text,
									textAlign: "center",
								}}
							>
								ORDERS
								<br />
								<span style={{color: TOKENS.accentLight}}>SIGNED</span>
							</div>
						</Pop>
					</PhotoShot>
				</ShotEnter>
			</Sequence>

			{/* S05 RPO 16.07–22.13 — $638B count-up + evidence card. */}
			<Sequence {...F(16.07, 22.13)}>
				<ShotEnter enter="none">
					<Camera frames={200} scaleStops={[[0, 1.0], [1, 1.03]]}>
						<BigNumber
							value={638}
							prefix="$"
							suffix="B"
							top={300}
							startAt={0.15}
							dur={1.2}
							fontSize={210}
							color={TOKENS.accentLight}
							label="CONTRACTED FUTURE REVENUE"
						/>
						<EvidenceCard
							quote={[
								{text: "Remaining Performance Obligations ended the quarter at "},
								{text: "$638 billion, up 363%", hl: true},
								{text: " year over year."},
							]}
							publisher="ORACLE — FY2026 RESULTS"
							top={760}
							hlAt={0.15}
							at={0}
							quoteSize={44}
						/>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S06 PROMISED 22.13–27.61 — balance: promised vs paid now. */}
			<Sequence {...F(22.13, 27.61)}>
				<ShotEnter enter="slide">
					<Camera frames={164} scaleStops={[[0, 1.0], [1, 1.04]]}>
						<KineticText
							text="PROMISED, NOT PAID"
							fontSize={110}
							top={380}
							times={[1.11, 1.49, 1.95]}
							accentIdx={[0]}
						/>
						<GrowBar
							at={1.11}
							width={900}
							top={620}
							left={90}
							color={TOKENS.accent}
							label="PROMISED"
							value="$638B"
						/>
						<GrowBar
							at={1.86}
							width={60}
							top={780}
							left={90}
							color={TOKENS.muted}
							label="PAID NOW"
							value="NOT YET"
						/>
						<MonoTag
							text="ORACLE BUILDS FIRST — AND PAYS NOW"
							top={980}
							at={1.86}
							color={TOKENS.muted}
							fontSize={32}
						/>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S07 HARDWARE 27.61–31.95 — $75B evidence card. */}
			<Sequence {...F(27.61, 31.95)}>
				<ShotEnter enter="punch">
					<Camera frames={130} scaleStops={[[0, 1.0], [1, 1.03]]}>
						<BigNumber
							value={75}
							prefix="$"
							suffix="B"
							top={300}
							startAt={0.15}
							dur={0.9}
							fontSize={200}
							color={TOKENS.accentLight}
							label="PREPAID OR SUPPLIED BY CUSTOMERS"
						/>
						<EvidenceCard
							quote={[
								{text: "The prepaid and customer supplied hardware portions of our large AI contracts now total "},
								{text: "$75 billion.", hl: true},
							]}
							publisher="ORACLE — FY2026 RESULTS"
							top={780}
							hlAt={0.15}
							at={0}
							quoteSize={42}
						/>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S08 FINANCING 31.95–39.79 — $43B debt + $5B equity card. */}
			<Sequence {...F(31.95, 39.79)}>
				<ShotEnter enter="fade">
					<Camera frames={235} scaleStops={[[0, 1.0], [1, 1.03]]}>
						<FlowRow top={300}>
							<FlowNode label="INVESTORS" sub="DEBT + EQUITY" at={0} />
							<FlowArrow at={0.4} />
							<FlowNode label="ORACLE" sub="BUILDS" at={0.4} accent />
						</FlowRow>
						<EvidenceCard
							quote={[
								{text: "In fiscal year 2026, Oracle raised "},
								{text: "$43 billion in debt", hl: true},
								{text: " and $5 billion in equity financing."},
							]}
							publisher="ORACLE — FY2026 RESULTS"
							top={620}
							hlAt={1.57}
							at={0}
							quoteSize={44}
						/>
						<MonoTag
							text="FY2027: ~$40B MORE EXPECTED"
							top={1080}
							at={5.51}
							color={TOKENS.accentLight}
						/>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S09 CASH FLOW 39.79–45.87 — WHITE stage. FCF vs OCF. */}
			<Sequence {...F(39.79, 45.87)}>
				<AbsoluteFill style={{backgroundColor: TOKENS.white}}>
					<ShotEnter enter="none">
						<Camera frames={182} scaleStops={[[0, 1.0], [1, 1.03]]}>
							<div
								style={{
									position: "absolute",
									top: 290,
									left: 0,
									right: 0,
									display: "flex",
									flexDirection: "column",
									alignItems: "center",
									gap: 28,
								}}
							>
								<PopInline at={1.19}>
									<div>
										<div
											style={{
												fontFamily: "Anton, sans-serif",
												fontSize: 130,
												color: TOKENS.bad,
												lineHeight: 1,
											}}
										>
											−$23.7B
										</div>
										<div
											style={{
												fontFamily: "'JetBrains Mono', monospace",
												fontWeight: 700,
												fontSize: 30,
												letterSpacing: 3,
												color: TOKENS.ink,
												marginTop: 10,
											}}
										>
											FREE CASH FLOW
										</div>
									</div>
								</PopInline>
								<PopInline at={2.78}>
									<div>
										<div
											style={{
												fontFamily: "Anton, sans-serif",
												fontSize: 130,
												color: "#1E9E5A",
												lineHeight: 1,
											}}
										>
											$32.0B
										</div>
										<div
											style={{
												fontFamily: "'JetBrains Mono', monospace",
												fontWeight: 700,
												fontSize: 30,
												letterSpacing: 3,
												color: TOKENS.ink,
												marginTop: 10,
											}}
										>
											OPERATING CASH FLOW
										</div>
									</div>
								</PopInline>
							</div>
							<EvidenceCard
								quote={[
									{
										text: "Free cash flow was negative $23.7 billion for fiscal year 2026.",
									},
								]}
								publisher="ORACLE — FY2026 RESULTS"
								top={800}
								at={0}
								quoteSize={42}
							/>
						</Camera>
					</ShotEnter>
				</AbsoluteFill>
			</Sequence>

			{/* S10 CAPEX 45.87–50.67 — Reuters card + OCF vs CAPEX bars. */}
			<Sequence {...F(45.87, 50.67)}>
				<ShotEnter enter="whip">
					<Camera frames={144} scaleStops={[[0, 1.0], [1, 1.03]]}>
						<EvidenceCard
							quote={[
								{text: "Capex came to "},
								{text: "$55.7 billion", hl: true},
								{
									text: " in its most recent fiscal year, compared with operating cash flow of $32 billion.",
								},
							]}
							publisher="REUTERS — JUL 22, 2026"
							top={300}
							hlAt={0.71}
							at={0}
							quoteSize={44}
						/>
						<GrowBar
							at={0.71}
							width={520}
							top={820}
							left={90}
							color={TOKENS.good}
							label="OPERATING CASH FLOW"
							value="$32.0B"
						/>
						<GrowBar
							at={0.71}
							width={900}
							top={980}
							left={90}
							color={TOKENS.bad}
							label="CAPEX — 174% OF CASH FLOW"
							value="$55.7B"
						/>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S11 BULL 50.67–55.09 — green bull card. */}
			<Sequence {...F(50.67, 55.09)}>
				<ShotEnter enter="slide">
					<Camera frames={133} scaleStops={[[0, 1.0], [1, 1.04]]}>
						<MonoTag text="THE BULL CASE" top={330} at={0.31} color={TOKENS.good} />
						<BigNumber
							value={90}
							prefix="$"
							suffix="B"
							top={430}
							startAt={0.31}
							dur={1.0}
							fontSize={220}
							color={TOKENS.good}
							label="TOTAL REVENUE GUIDED — FY2027"
						/>
						<MonoTag
							text="IF DEMAND HOLDS, THE BET PAYS"
							top={1020}
							at={1.36}
							color={TOKENS.muted}
							fontSize={32}
						/>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S12 BEAR 55.09–60.34 — red bear card. */}
			<Sequence {...F(55.09, 60.34)}>
				<ShotEnter enter="punch">
					<Camera frames={158} scaleStops={[[0, 1.0], [1, 1.04]]}>
						<MonoTag text="THE BEAR CASE" top={330} at={0.43} color={TOKENS.bad} />
						<Pop at={0.43} top={480}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 110,
									lineHeight: 1.08,
									letterSpacing: 2,
									color: TOKENS.text,
									textAlign: "center",
									width: 1000,
								}}
							>
								THE DEBT <span style={{color: TOKENS.bad}}>STAYS</span>
								<br />
								THE DATACENTERS
								<br />
								STILL NEED
								<br />
								PAYING FOR
							</div>
						</Pop>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S13 CLOSER 60.34–66.56 — full cash-flow loop + the question. */}
			<Sequence {...F(60.34, 66.56)}>
				<ShotEnter enter="fade">
					<Camera frames={187} scaleStops={[[0, 1.0], [1, 1.03]]}>
						<MonoTag text="$638B PROMISED" top={300} at={0.15} color={TOKENS.accentLight} />
						<FlowRow top={460}>
							<FlowNode label="INVESTORS" at={0} />
							<FlowArrow at={0.3} />
							<FlowNode label="ORACLE" at={0.3} accent />
							<FlowArrow at={0.6} />
							<FlowNode label="BUILD" at={0.6} />
						</FlowRow>
						<FlowRow top={680}>
							<FlowNode label="CUSTOMERS" at={0.9} />
							<FlowArrow at={1.2} />
							<FlowNode label="PAYMENTS" at={1.2} accent />
						</FlowRow>
						<Pop at={2.48} top={920}>
							<div
								style={{
									fontFamily: "Inter, sans-serif",
									fontWeight: 800,
									fontSize: 54,
									lineHeight: 1.25,
									color: TOKENS.text,
									textAlign: "center",
									width: 700,
								}}
							>
								What is it worth after the building, the borrowing, and the
								wait?
							</div>
						</Pop>
					</Camera>
				</ShotEnter>
			</Sequence>

			<Captions />
			<Watermark />
		</AbsoluteFill>
	);
};
