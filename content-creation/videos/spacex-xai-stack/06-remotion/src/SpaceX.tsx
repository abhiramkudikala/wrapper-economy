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
	ChecklistRow,
	MonoTag,
	Pop,
	ShotEnter,
	TOKENS,
	Watermark,
	WordChip,
	Zoomable,
	usePop,
} from "./components";
// SpaceX + xAI: the infrastructure stack.
// Static solid stages only (upload-77): dark #0B0D10, white flip on S08.
// No ShaderBackground/Pixelfx. Evidence cards are REBUILT components
// (never zoomed screenshots). No orbital data-centre visual anywhere.
// Timings: 03-assets/audio/timings.json (whisper-aligned, 192/192 words).
// Duration 70.98s (VO ends 69.58s + 1.4s end-card hold).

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

export const SpaceXComposition = () => {
	return (
		<Composition
			id="SpaceXXAI"
			component={SpaceXXAI}
			durationInFrames={2129} // 70.98s * 30fps (VO 69.58s + 1.4s hold)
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

// One ecosystem-map layer. Pops (opacity + accent bar) exactly on its VO word.
const MapLayer: React.FC<{
	label: string;
	sub: string;
	top: number;
	at: number;
	accent?: boolean;
	glowAt?: number;
}> = ({label, sub, top, at, glowAt}) => {
	const {scale, opacity} = usePop(at);
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const glow =
		glowAt !== undefined
			? interpolate(t, [glowAt, glowAt + 0.15], [0, 1], {
					extrapolateLeft: "clamp",
					extrapolateRight: "clamp",
				})
			: 0;
	return (
		<div
			style={{
				position: "absolute",
				top,
				left: 60,
				right: 60,
				height: 150,
				backgroundColor: TOKENS.card,
				borderLeft: `10px solid ${TOKENS.accent}`,
				borderRadius: 16,
				display: "flex",
				flexDirection: "column",
				justifyContent: "center",
				padding: "0 36px",
				opacity,
				transform: `scale(${scale})`,
				boxShadow:
					glow > 0
						? `0 0 ${Math.round(40 * glow)}px rgba(255, 212, 0, ${0.55 * glow})`
						: "0 12px 30px rgba(0,0,0,0.4)",
			}}
		>
			<div
				style={{
					fontFamily: "Anton, sans-serif",
					fontSize: 54,
					lineHeight: 1,
					letterSpacing: 2,
					color: TOKENS.text,
				}}
			>
				{label}
			</div>
			<div
				style={{
					fontFamily: "Inter, sans-serif",
					fontWeight: 800,
					fontSize: 32,
					lineHeight: 1.2,
					color: TOKENS.muted,
					marginTop: 8,
				}}
			>
				{sub}
			</div>
		</div>
	);
};

// Dark scrim behind the caption zone on full-bleed photos.
const CaptionScrim: React.FC = () => (
	<div
		style={{
			position: "absolute",
			left: 0,
			right: 0,
			top: 1220,
			height: 250,
			backgroundColor: "rgba(11, 13, 16, 0.55)",
		}}
	/>
);

const SpaceXXAI: React.FC = () => {
	return (
		<AbsoluteFill style={{backgroundColor: TOKENS.bg}}>
			{/* S01 — HOOK (0.00–4.41). Frame 1: Falcon 9 photo + kicker.
			    No company name/logo — hold the reveal. */}
			<Sequence {...F(0, 4.41)}>
				<ShotEnter enter="none">
					<Camera
						frames={132}
						scaleStops={[[0, 1], [1, 1.07]]}
						xStops={[[0, 0], [1, -12]]}
						yStops={[[0, 0], [1, 8]]}
					>
						<img
							src={staticFile("images/falcon9.jpg")}
							style={{
								position: "absolute",
								inset: 0,
								width: "100%",
								height: "100%",
								objectFit: "cover",
								objectPosition: "center 30%",
							}}
							alt="Falcon 9 on the pad"
						/>
						<CaptionScrim />
						<MonoTag text="WHAT IF THE NEXT AI GIANT" top={380} at={0} color={TOKENS.text} />
						<Pop at={2.12} top={520}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 150,
									lineHeight: 1,
									letterSpacing: 2,
									color: TOKENS.accent,
									textAlign: "center",
									textShadow: "0 4px 24px rgba(0,0,0,0.6)",
								}}
							>
								AI MODELS
							</div>
						</Pop>
						<Pop at={2.9} top={720}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 84,
									lineHeight: 1.05,
									letterSpacing: 2,
									color: TOKENS.text,
									textAlign: "center",
									maxWidth: 960,
									margin: "0 auto",
									textShadow: "0 4px 24px rgba(0,0,0,0.6)",
								}}
							>
								THE INFRASTRUCTURE BENEATH THEM
							</div>
						</Pop>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S02 — RENT (4.41–10.01). Three RENTED rows pop on their words. */}
			<Sequence {...F(4.41, 10.01)}>
				<ShotEnter enter="whip">
					<Camera
						frames={168}
						scaleStops={[[0, 1], [1, 1.06]]}
						xStops={[[0, 0], [1, 12]]}
						yStops={[[0, 0], [1, -8]]}
					>
						<MonoTag text="MOST AI COMPANIES" top={300} at={0} color={TOKENS.muted} />
						<ChecklistRow label="Compute" top={420} at={1.57}>
							<RentedTag />
						</ChecklistRow>
						<ChecklistRow label="Power" top={580} at={3.01}>
							<RentedTag />
						</ChecklistRow>
						<ChecklistRow label="Connectivity" top={740} at={4.45}>
							<RentedTag />
						</ChecklistRow>
						<Pop at={4.45} top={920}>
							<div
								style={{
									fontFamily: "Inter, sans-serif",
									fontWeight: 800,
									fontSize: 48,
									color: TOKENS.muted,
									textAlign: "center",
								}}
							>
								rented, not owned
							</div>
						</Pop>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S03 — REVEAL (10.01–17.81). Rebuilt SEC evidence card (c1);
			    zoom punch into "wholly owned subsidiary" on "wholly" (6.11). */}
			<Sequence {...F(10.01, 17.81)}>
				<ShotEnter enter="none">
					<Camera
						frames={234}
						scaleStops={[[0, 1], [1, 1.05]]}
						xStops={[[0, 0], [1, -10]]}
						yStops={[[0, 0], [1, 8]]}
					>
						<div
							style={{
								position: "absolute",
								top: 300,
								left: 0,
								width: 1080,
								height: 700,
							}}
						>
							<Zoomable at={6.11} dur={0.35} scale={1.35} ox={400} oy={240}>
								<img
									src={staticFile("evidence/c1-sec-filing.png")}
									style={{width: 1080, height: 700, objectFit: "fill"}}
									alt="SEC filing: xAI became a wholly owned subsidiary, 2 February 2026"
								/>
							</Zoomable>
						</div>
						<MonoTag text="THE FILING, NOT A RUMOUR" top={1060} at={0.47} color={TOKENS.muted} />
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S04 — LAYERS (17.81–24.71). The four-layer map builds in VO
			    order: rockets 3.21, satellites 3.89, AI models 4.61, compute 5.63 */}
			<Sequence {...F(17.81, 24.71)}>
				<ShotEnter enter="punch">
					<Camera
						frames={207}
						scaleStops={[[0, 1], [1, 1.04]]}
						xStops={[[0, 0], [1, 10]]}
						yStops={[[0, 0], [1, -8]]}
					>
						<MonoTag text="ONE COMPANY NOW HOLDS" top={230} at={0.55} color={TOKENS.muted} />
						<MapLayer label="LAUNCH" sub="rockets & deployment" top={330} at={3.21} />
						<MapLayer label="CONNECTIVITY" sub="satellites & networks" top={510} at={3.89} />
						<MapLayer label="COMPUTE + ENERGY" sub="data centres & power" top={690} at={5.63} />
						<MapLayer label="AI PRODUCTS" sub="models, customers & revenue" top={870} at={4.61} />
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S05 — MAP IN USE (24.71–32.39). Layers glow on their word;
			    Starlink map image below as B-roll. */}
			<Sequence {...F(24.71, 32.39)}>
				<ShotEnter enter="none">
					<Camera
						frames={230}
						scaleStops={[[0, 1], [1, 1.05]]}
						xStops={[[0, 0], [1, -10]]}
						yStops={[[0, 0], [1, 8]]}
					>
						<MapLayer label="LAUNCH" sub="puts hardware in orbit" top={250} at={0} glowAt={0.15} />
						<MapLayer label="CONNECTIVITY" sub="moves the data" top={420} at={0} glowAt={2.41} />
						<MapLayer label="COMPUTE" sub="trains the models" top={590} at={0} glowAt={3.53} />
						<MapLayer label="ENERGY" sub="powers all of it" top={760} at={0} glowAt={5.95} />
						<img
							src={staticFile("images/starlink-map.jpg")}
							style={{
								position: "absolute",
								top: 950,
								left: 120,
								width: 840,
								height: 270,
								objectFit: "cover",
								objectPosition: "center",
								borderRadius: 16,
							}}
							alt="Starlink constellation map"
						/>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S06 — REAL SYNERGY (32.39–35.99). Datacenter photo full-bleed;
			    Google chip on "Google" (2.21), Anthropic on "Anthropic" (2.75). */}
			<Sequence {...F(32.39, 35.99)}>
				<ShotEnter enter="slide">
					<Camera
						frames={108}
						scaleStops={[[0, 1], [1, 1.08]]}
						xStops={[[0, 0], [1, 12]]}
						yStops={[[0, 0], [1, -8]]}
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
							alt="Data centre server hall"
						/>
						<CaptionScrim />
						<Pop at={0.89} top={480}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 88,
									lineHeight: 1.05,
									letterSpacing: 2,
									color: TOKENS.text,
									textAlign: "center",
									maxWidth: 960,
									margin: "0 auto",
									textShadow: "0 4px 24px rgba(0,0,0,0.7)",
								}}
							>
								ALREADY RENTING COMPUTE TO
							</div>
						</Pop>
						<WordChip text="GOOGLE" top={740} at={2.21} accent />
						<WordChip text="ANTHROPIC" top={860} at={2.75} accent />
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S07 — STARBASE (35.99–42.87). Starbase photo dimmed behind the
			    rebuilt Reuters card (c2); $24B count-up lands on "twenty-four" (2.27). */}
			<Sequence {...F(35.99, 42.87)}>
				<ShotEnter enter="whip">
					<Camera
						frames={206}
						scaleStops={[[0, 1], [1, 1.06]]}
						xStops={[[0, 0], [1, -10]]}
						yStops={[[0, 0], [1, 8]]}
					>
						<img
							src={staticFile("images/starbase.jpg")}
							style={{
								position: "absolute",
								inset: 0,
								width: "100%",
								height: "100%",
								objectFit: "cover",
								objectPosition: "center 30%",
							}}
							alt="Starbase, Texas"
						/>
						<div
							style={{
								position: "absolute",
								inset: 0,
								backgroundColor: "rgba(11, 13, 16, 0.45)",
							}}
						/>
						<img
							src={staticFile("evidence/c2-reuters.png")}
							style={{
								position: "absolute",
								top: 280,
								left: 0,
								width: 1080,
								height: 700,
								objectFit: "fill",
							}}
							alt="Reuters: roughly $24 billion gas-fired power plant and super-compute facility in Starbase, Texas — proposed"
						/>
						<BigNumber value={24} prefix="$" suffix="B" top={990} startAt={2.27} dur={0.9} fontSize={130} label="PROPOSED — INITIAL PHASES" />
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S08 — CORRECTION (42.87–50.05). WHITE stage flip (pattern
			    interrupt): PROPOSED, NOT BUILT. */}
			<Sequence {...F(42.87, 50.05)}>
				<AbsoluteFill style={{backgroundColor: TOKENS.white}} />
				<ShotEnter enter="none">
					<Camera
						frames={215}
						scaleStops={[[0, 1], [1, 1.05]]}
						xStops={[[0, 0], [1, 12]]}
						yStops={[[0, 0], [1, -8]]}
					>
						<Pop at={0.15} top={380}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 150,
									lineHeight: 1,
									letterSpacing: 2,
									color: TOKENS.ink,
									textAlign: "center",
								}}
							>
								PROPOSED,
							</div>
						</Pop>
						<Pop at={0.15} top={550}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 150,
									lineHeight: 1,
									letterSpacing: 2,
									color: TOKENS.ink,
									textAlign: "center",
									backgroundColor: TOKENS.accent,
									display: "inline-block",
									padding: "6px 28px",
								}}
							>
								NOT BUILT.
							</div>
						</Pop>
						<MonoTag text="DEC 9 — CITY CONSIDERS TAX BREAKS" top={830} at={3.63} color={TOKENS.ink} />
						<MonoTag text="NO CAPACITY FIGURES IN THE FILING" top={920} at={5.53} color={TOKENS.ink} />
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S09 — ADVANTAGE vs BET (50.05–56.67). Grid-wait advantage on "grid" (2.61); "$24B IS A BET" on "bet" (5.01); "NOT A MOAT" on "moat" (5.93). */}
			<Sequence {...F(50.05, 56.67)}>
				<ShotEnter enter="punch">
					<Camera
						frames={199}
						scaleStops={[[0, 1], [1, 1.05]]}
						xStops={[[0, 0], [1, -10]]}
						yStops={[[0, 0], [1, 8]]}
					>
						<MonoTag text="THE ADVANTAGE" top={300} at={0} color={TOKENS.muted} />
						<Pop at={2.61} top={420}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 96,
									lineHeight: 1.05,
									letterSpacing: 2,
									color: TOKENS.text,
									textAlign: "center",
									maxWidth: 960,
									margin: "0 auto",
								}}
							>
								SKIP THE <span style={{color: TOKENS.accent}}>GRID WAIT</span>
							</div>
						</Pop>
						<Pop at={5.01} top={700}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 96,
									lineHeight: 1.05,
									letterSpacing: 2,
									color: TOKENS.accent,
									textAlign: "center",
									maxWidth: 960,
									margin: "0 auto",
								}}
							>
								BUT $24B IS A BET,
							</div>
						</Pop>
						<Pop at={5.93} top={900}>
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
								NOT A MOAT.
							</div>
						</Pop>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S10 — CONSTRAINTS (56.67–65.23). Chips on their words; "40 / 41"
			    hero number lands on "forty" (6.53). */}
			<Sequence {...F(56.67, 65.23)}>
				<ShotEnter enter="slide">
					<Camera
						frames={257}
						scaleStops={[[0, 1], [1, 1.04]]}
						xStops={[[0, 0], [1, 10]]}
						yStops={[[0, 0], [1, -8]]}
					>
						<WordChip text="PERMITS" top={360} at={0.15} />
						<WordChip text="GAS PRICES" top={480} at={0.93} />
						<WordChip text="LOCAL OPPOSITION" top={600} at={1.97} />
						<BigNumber value={40} suffix=" / 41" top={760} startAt={6.53} dur={0.9} fontSize={190} label="LOCAL VOTES REJECTED DATA CENTRES" />
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S11 — CLOSER (65.23–70.98). Falcon photo returns (echo hook);
			    "MOAT?" on "moat" (1.25), "BET?" on "bet" (3.63). */}
			<Sequence {...F(65.23, 70.98)}>
				<ShotEnter enter="fade">
					<Camera
						frames={172}
						scaleStops={[[0, 1], [1, 1.05]]}
						xStops={[[0, 0], [1, -8]]}
						yStops={[[0, 0], [1, 6]]}
					>
						<img
							src={staticFile("images/falcon9.jpg")}
							style={{
								position: "absolute",
								inset: 0,
								width: "100%",
								height: "100%",
								objectFit: "cover",
								objectPosition: "center 30%",
							}}
							alt="Falcon 9 on the pad"
						/>
						<CaptionScrim />
						<Pop at={1.25} top={480}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 170,
									lineHeight: 1,
									letterSpacing: 2,
									color: TOKENS.accent,
									textAlign: "center",
									textShadow: "0 4px 24px rgba(0,0,0,0.6)",
								}}
							>
								MOAT?
							</div>
						</Pop>
						<Pop at={3.63} top={720}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 84,
									lineHeight: 1.1,
									letterSpacing: 2,
									color: TOKENS.text,
									textAlign: "center",
									maxWidth: 960,
									margin: "0 auto",
									textShadow: "0 4px 24px rgba(0,0,0,0.6)",
								}}
							>
								OR THE MOST EXPENSIVE BET IN AI?
							</div>
						</Pop>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* Locked caption system + watermark, composition-level. */}
			<Captions />
			<Watermark />
		</AbsoluteFill>
	);
};

// "RENTED" pill inside a ChecklistRow.
const RentedTag: React.FC = () => (
	<div
		style={{
			marginLeft: "auto",
			backgroundColor: TOKENS.accent,
			borderRadius: 999,
			padding: "8px 18px",
			fontFamily: "'JetBrains Mono', monospace",
			fontWeight: 700,
			fontSize: 30,
			letterSpacing: 2,
			color: "#0B0D10",
		}}
	>
		RENTED
	</div>
);
