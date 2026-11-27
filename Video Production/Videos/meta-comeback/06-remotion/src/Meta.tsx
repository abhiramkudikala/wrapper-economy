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
	EvidenceCard,
	KineticText,
	MonoTag,
	Pop,
	ShotEnter,
	TOKENS,
	Underline,
	Watermark,
	usePop,
} from "./components";
// NO animated background (upload-77): static solid stages only — dark
// #0B0D10 everywhere; S07 covers it with opaque white. No ShaderBackground.
// All figures are rebuilt evidence cards from Meta's Q3 2026 release (T1)
// or real CC photos (HQ, data centre). No source/credit text on any frame.
// Task order (2026-11-10): build with hook H1 as default, no Gate A/B wait.
// Timings: 03-assets/audio/timings.json (whisper-aligned, 183/186 words;
// 3 "percent" words interpolated). Duration 68.74s (VO ends 67.34s + 1.4s hold).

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

export const MetaComposition = () => {
	return (
		<Composition
			id="MetaComeback"
			component={MetaComeback}
			durationInFrames={2062} // 68.74s * 30fps (VO 67.34s + 1.4s hold)
			fps={30}
			width={1080}
			height={1920}
			defaultProps={{}}
		/>
	);
};

const F = (start: number, end: number) => ({
	from: Math.round(start * 30),
	durationInFrames: Math.round(end * 30) - Math.round(start * 30),
});

// Bar: horizontal bar that grows 0 -> width over [at, at+dur] (shot-local).
const Bar: React.FC<{
	at: number;
	dur?: number;
	top: number;
	left: number;
	width: number;
	height: number;
	color: string;
	label: string;
	value: string;
}> = ({at, dur = 0.8, top, left, width, height, color, label, value}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const w = interpolate(t, [at, at + dur], [0, width], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const o = interpolate(t, [at, at + 0.1], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return (
		<div style={{position: "absolute", top, left, opacity: o}}>
			<div
				style={{
					fontFamily: "'JetBrains Mono', monospace",
					fontWeight: 700,
					fontSize: 34,
					letterSpacing: 3,
					color: TOKENS.muted,
					marginBottom: 10,
				}}
			>
				{label}
			</div>
			<div
				style={{
					width,
					height,
					backgroundColor: "#1C2330",
					borderRadius: 10,
					overflow: "hidden",
				}}
			>
				<div style={{width: w, height: "100%", backgroundColor: color}} />
			</div>
			<div
				style={{
					fontFamily: "Anton, sans-serif",
					fontSize: 72,
					lineHeight: 1,
					color: TOKENS.text,
					marginTop: 12,
				}}
			>
				{value}
			</div>
		</div>
	);
};

// AssetChip: one node of the four-asset diagram. Pops at `at` (shot-local).
const AssetChip: React.FC<{label: string; sub: string; top: number; at: number}> = ({
	label,
	sub,
	top,
	at,
}) => {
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
				gap: 26,
				opacity,
				transform: `scale(${scale})`,
			}}
		>
			<div
				style={{
					flexShrink: 0,
					width: 72,
					height: 72,
					borderRadius: 18,
					backgroundColor: TOKENS.accent,
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					fontFamily: "Inter, sans-serif",
					fontWeight: 800,
					fontSize: 38,
					color: "#FFFFFF",
				}}
			>
				✓
			</div>
			<div>
				<div
					style={{
						fontFamily: "Inter, sans-serif",
						fontWeight: 800,
						fontSize: 48,
						lineHeight: 1.05,
						color: TOKENS.text,
					}}
				>
					{label}
				</div>
				<div
					style={{
						fontFamily: "'JetBrains Mono', monospace",
						fontWeight: 700,
						fontSize: 26,
						letterSpacing: 3,
						color: TOKENS.muted,
						marginTop: 6,
					}}
				>
					{sub}
				</div>
			</div>
		</div>
	);
};

// MarkReveal: Meta mark image, pops at `at` (shot-local), holds.
const MarkReveal: React.FC<{top: number; size: number; at: number}> = ({top, size, at}) => {
	const {scale, opacity} = usePop(at);
	return (
		<div
			style={{
				position: "absolute",
				top,
				left: (1080 - size) / 2,
				width: size,
				height: size,
				opacity,
				transform: `scale(${scale})`,
			}}
		>
			<img
				src={staticFile("logos/meta-mark-transparent.png")}
				style={{width: "100%", height: "100%", objectFit: "contain"}}
				alt="Meta"
			/>
		</div>
	);
};

const MetaComeback: React.FC = () => {
	return (
		<AbsoluteFill style={{backgroundColor: TOKENS.bg}}>
			{/* S01 — HOOK (0.00–4.97). Frame 1 IS the hook: "FALLEN BEHIND IN AI?"
			    then "A DIFFERENT GAME" at the VO word "game" (4.26 local).
			    No logo, no wordmark, no Meta name on screen — hold the reveal. */}
			<Sequence {...F(0, 4.97)}>
				<ShotEnter enter="none">
					<Camera
						frames={149}
						scaleStops={[[0, 1], [1, 1.05]]}
						xStops={[[0, 0], [1, -12]]}
						yStops={[[0, 0], [1, 8]]}
					>
						<div
							style={{
								position: "absolute",
								top: 430,
								left: 0,
								right: 0,
								textAlign: "center",
								fontFamily: "Anton, sans-serif",
								fontSize: 320,
								lineHeight: 1,
								color: TOKENS.accent,
							}}
						>
							?
						</div>
						{/* Kinetic fades out 4.10–4.26 as "A DIFFERENT GAME" pops in —
						    the two texts would otherwise collide on the second line. */}
						<div
							style={{
								opacity: interpolate(
									useCurrentFrame(),
									[123, 128],
									[1, 0],
									{extrapolateLeft: "clamp", extrapolateRight: "clamp"},
								),
							}}
						>
							<KineticText
								text="FALLEN BEHIND IN AI?"
								fontSize={150}
								top={820}
								times={[1.08, 1.28, 1.64, 1.8]}
							/>
						</div>
						<Pop at={4.26} top={1010}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 120,
									lineHeight: 1,
									letterSpacing: 2,
									color: TOKENS.accentLight,
									textAlign: "center",
								}}
							>
								A DIFFERENT GAME
							</div>
						</Pop>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S02 — SETBACK (4.97–11.63). Meta HQ photo + dark scrim.
			    "LLAMA 4 — APRIL 2025" lands on "Llama" (1.49 local). */}
			<Sequence {...F(4.97, 11.63)}>
				<ShotEnter enter="slide">
					<Camera
						frames={200}
						scaleStops={[[0, 1], [1, 1.08]]}
						xStops={[[0, 0], [1, -14]]}
						yStops={[[0, 0], [1, 10]]}
					>
						<img
							src={staticFile("images/meta-hq.jpg")}
							style={{
								position: "absolute",
								inset: 0,
								width: "100%",
								height: "100%",
								objectFit: "cover",
								objectPosition: "center",
							}}
							alt="Meta headquarters, Menlo Park"
						/>
						<div
							style={{
								position: "absolute",
								inset: 0,
								backgroundColor: "rgba(0,0,0,0.55)",
							}}
						/>
						<MonoTag text="LLAMA 4 — APRIL 2025" top={620} at={1.49} fontSize={52} />
						<Pop at={5.15} top={760}>
							<div
								style={{
									fontFamily: "Inter, sans-serif",
									fontWeight: 800,
									fontSize: 56,
									lineHeight: 1.2,
									color: TOKENS.text,
									textAlign: "center",
									maxWidth: 880,
									margin: "0 auto",
								}}
							>
								The frontier moved on without it.
							</div>
						</Pop>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S03 — ASSETS (11.63–19.65). Four-asset diagram, nodes pop on
			    their words; DAP count-up lands on "Three" (2.97 local). */}
			<Sequence {...F(11.63, 19.65)}>
				<ShotEnter enter="whip">
					<Camera
						frames={241}
						scaleStops={[[0, 1], [1, 1.04]]}
						xStops={[[0, 0], [1, 10]]}
						yStops={[[0, 0], [1, -8]]}
					>
						<MonoTag text="WHAT META ALREADY OWNED" top={260} at={0.15} color={TOKENS.muted} fontSize={40} />
						<AssetChip label="Distribution" sub="3.64B PEOPLE A DAY" top={640} at={0.83} />
						<AssetChip label="Data" sub="EVERY SCROLL, EVERY CHAT" top={770} at={1.47} />
						<AssetChip label="Compute" sub="DATA CENTRES AT SCALE" top={900} at={1.93} />
						<AssetChip label="Monetization" sub="THE ADS PAY FOR IT ALL" top={1030} at={6.07} />
						<BigNumber
							value={3.64}
							decimals={2}
							suffix="B"
							top={330}
							startAt={2.97}
							dur={0.9}
							fontSize={150}
							label="DAILY ACTIVE PEOPLE"
							color={TOKENS.accentLight}
						/>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S04 — SHIFT (19.65–27.09). Data-centre photo + scrim. Meta mark
			    reveals on "Muse" (3.69 local) — first logo appearance.
			    "PROMETHEUS — OHIO" chip on "Ohio" (6.77 local). */}
			<Sequence {...F(19.65, 27.09)}>
				<ShotEnter enter="punch">
					<Camera
						frames={223}
						scaleStops={[[0, 1], [1, 1.07]]}
						xStops={[[0, 0], [1, 12]]}
						yStops={[[0, 0], [1, -10]]}
					>
						<img
							src={staticFile("images/datacenter.jpg")}
							style={{
								position: "absolute",
								inset: 0,
								width: "100%",
								height: "100%",
								objectFit: "cover",
								objectPosition: "center",
							}}
							alt="Data centre"
						/>
						<div
							style={{
								position: "absolute",
								inset: 0,
								backgroundColor: "rgba(0,0,0,0.62)",
							}}
						/>
						<Pop at={0.15} top={330}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 110,
									lineHeight: 1,
									letterSpacing: 2,
									color: TOKENS.text,
									textAlign: "center",
								}}
							>
								IT REBUILT.
							</div>
						</Pop>
						<MarkReveal top={560} size={300} at={3.69} />
						<MonoTag text="MUSE WONDER — FIRST FRONTIER MODEL" top={900} at={3.69} fontSize={40} />
						<MonoTag text="PROMETHEUS DATA CENTRE — OHIO" top={990} at={6.77} fontSize={40} color={TOKENS.accentLight} />
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S05 — ECONOMICS (27.09–35.69). Evidence cards, rebuilt from the
			    Q3 2026 release. Revenue count-up lands on "Revenue" (0.15);
			    "+14%" pops on "Ad" (4.33 local). */}
			<Sequence {...F(27.09, 35.69)}>
				<ShotEnter enter="slide">
					<Camera
						frames={258}
						scaleStops={[[0, 1], [1, 1.04]]}
						xStops={[[0, 0], [1, -10]]}
						yStops={[[0, 0], [1, 8]]}
					>
						<MonoTag text="Q3 2026 — THE NUMBERS" top={300} at={0.15} color={TOKENS.muted} fontSize={40} />
						<BigNumber
							value={64.6}
							decimals={1}
							prefix="$"
							suffix="B"
							top={420}
							startAt={0.93}
							dur={1.0}
							fontSize={220}
							label="REVENUE"
							color={TOKENS.accentLight}
						/>
						<Pop at={3.81} top={700}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 130,
									lineHeight: 1,
									letterSpacing: 2,
									color: TOKENS.good,
									textAlign: "center",
								}}
							>
								UP 26%
							</div>
						</Pop>
						<Pop at={4.33} top={880}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 110,
									lineHeight: 1,
									letterSpacing: 2,
									color: TOKENS.good,
									textAlign: "center",
								}}
							>
								AD PRICE +14%
							</div>
						</Pop>
						<Pop at={6.93} top={1000}>
							<div
								style={{
									fontFamily: "Inter, sans-serif",
									fontWeight: 800,
									fontSize: 52,
									lineHeight: 1.2,
									color: TOKENS.text,
									textAlign: "center",
									maxWidth: 880,
									margin: "0 auto",
								}}
							>
								The ads are paying for the AI.
							</div>
						</Pop>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S06 — SPENDING (35.69–44.47). Capex vs cash-in bars grow on
			    "Thirty-four" (1.87 local); FCF −$2.12B pops on "Free" (7.05). */}
			<Sequence {...F(35.69, 44.47)}>
				<ShotEnter enter="fade">
					<Camera
						frames={263}
						scaleStops={[[0, 1], [1, 1.04]]}
						xStops={[[0, 0], [1, 10]]}
						yStops={[[0, 0], [1, -8]]}
					>
						<MonoTag text="BUT THE BILL IS BRUTAL" top={300} at={0.15} color={TOKENS.bad} fontSize={44} />
						<Bar
							at={1.87}
							top={430}
							left={90}
							width={700}
							height={56}
							color={TOKENS.accent}
							label="SPENDING IN ONE QUARTER"
							value="$34.91B"
						/>
						<Bar
							at={5.51}
							top={700}
							left={90}
							width={655}
							height={56}
							color={TOKENS.good}
							label="CASH THE BUSINESS BROUGHT IN"
							value="$32.79B"
						/>
						<Pop at={7.05} top={1000}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 120,
									lineHeight: 1,
									letterSpacing: 2,
									color: TOKENS.bad,
									textAlign: "center",
								}}
							>
								FREE CASH FLOW −$2.12B
							</div>
						</Pop>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S07 — LEGAL (44.47–53.09). WHITE stage (pattern interrupt).
			    Paper evidence card: costs +68%, $9.89B charge highlighted
			    on "ten" (3.13 local), ex-charge income $22.88B on "rose" (7.77). */}
			<Sequence {...F(44.47, 53.09)}>
				<ShotEnter enter="whip">
					<Camera
						frames={259}
						scaleStops={[[0, 1], [1, 1.04]]}
						xStops={[[0, 0], [1, -10]]}
						yStops={[[0, 0], [1, 8]]}
					>
						<AbsoluteFill style={{backgroundColor: TOKENS.white}} />
						<EvidenceCard
							quote={[
								{text: "Costs jumped 68%. ", hl: false},
								{text: "Nearly $10 billion was a one-off legal charge. ", hl: true},
								{text: "Without it, operating profit rose.", hl: false},
							]}
							publisher="META — Q3 2026 RESULTS"
							top={330}
							hlAt={3.13}
							at={0.15}
							quoteSize={52}
						/>
						<BigNumber
							value={22.88}
							decimals={2}
							prefix="$"
							suffix="B"
							top={880}
							startAt={7.77}
							dur={0.7}
							fontSize={150}
							label="OPERATING INCOME, EX-CHARGE"
							color={TOKENS.accent}
							labelColor={TOKENS.ink}
						/>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S08 — QUESTION (53.09–62.81). Big Anton question; underline
			    draws under "ONE THING" from "one" (5.57 local). */}
			<Sequence {...F(53.09, 62.81)}>
				<ShotEnter enter="punch">
					<Camera
						frames={292}
						scaleStops={[[0, 1], [1, 1.05]]}
						xStops={[[0, 0], [1, 12]]}
						yStops={[[0, 0], [1, -8]]}
					>
						<KineticText
							text="COMEBACK? OR BUYING BACK IN?"
							fontSize={120}
							top={520}
							times={[0.99, 1.21, 3.05, 3.59, 3.81]}
						/>
						<Underline top={860} width={520} at={5.57} dur={0.6} />
						<Pop at={6.63} top={950}>
							<div
								style={{
									fontFamily: "Inter, sans-serif",
									fontWeight: 800,
									fontSize: 54,
									lineHeight: 1.25,
									color: TOKENS.text,
									textAlign: "center",
									maxWidth: 900,
									margin: "0 auto",
								}}
							>
								Whether the spending turns into products people pay for.
							</div>
						</Pop>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S09 — CLOSER (62.81–68.74). Meta mark + closing line, echoes
			    the hook framing. Mark pops on "Meta" (0.15 local). */}
			<Sequence {...F(62.81, 68.74)}>
				<ShotEnter enter="fade">
					<Camera
						frames={178}
						scaleStops={[[0, 1], [1, 1.05]]}
						xStops={[[0, 0], [1, -10]]}
						yStops={[[0, 0], [1, 8]]}
					>
						<MarkReveal top={380} size={340} at={0.15} />
						<KineticText
							text="OWN WHERE AI GETS USED."
							fontSize={110}
							top={800}
							times={[2.99, 3.27, 3.53, 3.79, 4.15]}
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
