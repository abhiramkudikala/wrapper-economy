import {
	AbsoluteFill,
	Composition,
	Img,
	Sequence,
	staticFile,
} from "remotion";
import {loadFont} from "@remotion/fonts";
import {
	BigNumber,
	Camera,
	Captions,
	FullBleed,
	KineticText,
	LogoCard,
	MonoTag,
	PhotoCard,
	ShotEnter,
	TOKENS,
	WordChip,
} from "./components";
import {CircleDiagram, DebtBars, RaceTrack, ShelfDiagram} from "./diagrams";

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
	family: "JetBrains Mono",
	url: staticFile("fonts/JetBrainsMono-Variable.woff2"),
	weight: "700",
});

export const AmazonComposition = () => {
	return (
		<Composition
			id="AmazonNoFrontendLab"
			component={AmazonNoFrontendLab}
			durationInFrames={2133} // 71.09s * 30fps
			fps={30}
			width={1080}
			height={1920}
			defaultProps={{}}
		/>
	);
};

// Frame range for a shot: {from, durationInFrames} from storyboard seconds.
const F = (start: number, end: number) => ({
	from: Math.round(start * 30),
	durationInFrames: Math.round(end * 30) - Math.round(start * 30),
});

const BG = (color: string) => (
	<AbsoluteFill style={{backgroundColor: color, pointerEvents: "none"}} />
);

// --- Shots (all display times are SHOT-LOCAL seconds, from words.json).
// NEVER before the word. ---

// S01 HOOK (0.00-2.48): black. REAL Spheres photo (a01) full-bleed, push-in.
// "AMAZON OWNS" @0.28, "THE TRACK" @2.06 (accent yellow).
const S01: React.FC = () => {
	return (
		<Camera frames={74} origin="50% 40%" scaleStops={[[0, 1], [1, 1.06]]}>
			<FullBleed src="images/amazon-spheres.jpg" objectPosition="50% 30%" />
			<KineticText text="AMAZON OWNS" fontSize={130} top={1240} delay={0.28} />
			<KineticText
				text="THE TRACK"
				fontSize={130}
				top={1380}
				delay={2.06}
				color={TOKENS.accent}
			/>
		</Camera>
	);
};

// S02 STAKE-a (2.48-5.24): white. Amazon logo card.
// "NO CHATBOT." @2.84 (local 0.36).
const S02: React.FC = () => {
	return (
		<Camera frames={83} origin="50% 40%" scaleStops={[[0, 1], [1, 1.05]]}>
			{BG(TOKENS.bgWhite)}
			<LogoCard
				src="logos/amazon-logo.svg"
				width={760}
				height={420}
				top={560}
				stage="white"
				logoSize={480}
			/>
			<KineticText
				text="NO CHATBOT."
				fontSize={130}
				top={1240}
				delay={0.36}
				color={TOKENS.ink}
			/>
		</Camera>
	);
};

// S03 STAKE-b (5.24-8.36): white. Race-track diagram.
// "BETTER." @5.82 (local 0.58), "THE GROUND" @6.38 (local 1.14).
const S03: React.FC = () => {
	return (
		<ShotEnter enter="whip">
			<Camera frames={94} origin="50% 40%" scaleStops={[[0, 1.06], [1, 1]]}>
				{BG(TOKENS.bgWhite)}
				<RaceTrack top={620} />
				<KineticText
					text="BETTER."
					fontSize={130}
					top={1240}
					delay={0.58}
					color={TOKENS.amazon}
				/>
				<KineticText
					text="THE GROUND"
					fontSize={130}
					top={1380}
					delay={1.14}
					color={TOKENS.ink}
				/>
			</Camera>
		</ShotEnter>
	);
};

// S04 B1-a (8.36-12.40): black. $8B count-up + Anthropic logo.
// "$8B" @9.08 (local 0.72), "→ ANTHROPIC" @10.32 (local 1.96).
const S04: React.FC = () => {
	return (
		<Camera frames={121} origin="50% 40%" scaleStops={[[0, 1], [1, 1.05]]}>
			{BG(TOKENS.bgBlack)}
			<BigNumber
				value={8}
				prefix="$"
				suffix="B"
				top={700}
				startAt={0.72}
				dur={0.9}
				fontSize={260}
				label="BILLION DOLLARS"
			/>
			<LogoCard
				src="logos/anthropic-logo.svg"
				width={640}
				height={240}
				top={1150}
				stage="black"
				logoSize={420}
				at={1.96}
			/>
			<KineticText
				text="→ ANTHROPIC"
				fontSize={110}
				top={1440}
				delay={1.96}
				color={TOKENS.textOnBlack}
			/>
		</Camera>
	);
};

// S05 B1-b (12.40-17.84): white. AWS + Claude logo cards + arc.
// "AWS = CLAUDE'S HOME" @12.40 (local 0), "TRAINIUM INSIDE" @16.40 (local 4.0).
const S05: React.FC = () => {
	return (
		<Camera frames={163} origin="50% 40%" scaleStops={[[0, 1], [1, 1.05]]}>
			{BG(TOKENS.bgWhite)}
			<LogoCard
				src="logos/aws-logo.svg"
				width={440}
				height={380}
				top={560}
				left={70}
				stage="white"
				logoSize={300}
			/>
			<LogoCard
				src="logos/claude-logo.svg"
				width={440}
				height={380}
				top={560}
				left={570}
				stage="white"
				logoSize={300}
			/>
			<KineticText
				text="AWS = CLAUDE'S HOME"
				fontSize={84}
				top={1240}
				delay={0}
				color={TOKENS.ink}
			/>
			<WordChip text="TRAINIUM INSIDE" top={1420} at={4.0} stage="white" accent />
		</Camera>
	);
};

// S06 B2-a (17.84-23.54): black. REAL Trainium2 chip photo (a02, AWS press
// render, transparent PNG) on black, push-in. "RAINIER:" @17.84 (local 0),
// "500,000 CHIPS" count-up @19.22 (local 1.38).
const S06: React.FC = () => {
	return (
		<Camera frames={171} origin="50% 45%" scaleStops={[[0, 1], [1, 1.07]]}>
			{BG(TOKENS.bgBlack)}
			<div
				style={{
					position: "absolute",
					left: 0,
					right: 0,
					top: 560,
					display: "flex",
					justifyContent: "center",
				}}
			>
				<Img
					src={staticFile("images/trainium2-chip.png")}
					style={{width: 940, height: "auto"}}
				/>
			</div>
			<KineticText text="RAINIER:" fontSize={120} top={1240} delay={0} />
			<BigNumber
				value={500000}
				suffix=" CHIPS"
				top={1400}
				startAt={1.38}
				dur={1.2}
				fontSize={110}
				color={TOKENS.amazon}
			/>
		</Camera>
	);
};

// S07 B2-b (23.54-25.92): black. Chip continues, tighter crop.
// "1M+ TRAINIUM" @24.40 (local 0.86).
const S07: React.FC = () => {
	return (
		<Camera frames={71} origin="50% 45%" scaleStops={[[0, 1.07], [1, 1.12]]}>
			{BG(TOKENS.bgBlack)}
			<div
				style={{
					position: "absolute",
					left: 0,
					right: 0,
					top: 560,
					display: "flex",
					justifyContent: "center",
				}}
			>
				<Img
					src={staticFile("images/trainium2-chip.png")}
					style={{width: 940, height: "auto"}}
				/>
			</div>
			<BigNumber
				value={1}
				suffix="M+"
				top={1300}
				startAt={0.86}
				dur={0.6}
				fontSize={220}
				label="TRAINIUM"
				color={TOKENS.amazon}
			/>
		</Camera>
	);
};

// S08 B3-a (25.92-31.08): white. Bedrock shelf diagram.
// "BEDROCK: 100+ MODELS" @28.14 (local 2.22), "100+" count-up @30.36 (local 4.44).
const S08: React.FC = () => {
	return (
		<ShotEnter enter="whip">
			<Camera frames={155} origin="50% 40%" scaleStops={[[0, 1.05], [1, 1]]}>
				{BG(TOKENS.bgWhite)}
				<ShelfDiagram top={560} litCount={0} showCount countAt={4.44} />
				<KineticText
					text="BEDROCK: 100+ MODELS"
					fontSize={84}
					top={1240}
					delay={2.22}
					color={TOKENS.ink}
				/>
			</Camera>
		</ShotEnter>
	);
};

// S09 B3-b (31.08-34.84): white. Shelf chips light up as named.
// "CLAUDE" @31.90 (local 0.82), "LLAMA" @32.40 (local 1.32),
// "NOVA" @33.16 (local 2.08), "OPENAI" @33.50 (local 2.42).
const S09: React.FC = () => {
	return (
		<Camera frames={113} origin="50% 40%" scaleStops={[[0, 1], [1, 1.04]]}>
			{BG(TOKENS.bgWhite)}
			<ShelfDiagram top={560} litTimes={[0.82, 1.32, 2.08, 2.42]} />
			<KineticText
				text="CLAUDE · LLAMA"
				fontSize={96}
				top={1240}
				delay={0.82}
				color={TOKENS.ink}
			/>
			<KineticText
				text="NOVA · OPENAI"
				fontSize={96}
				top={1380}
				delay={2.08}
				color={TOKENS.amazon}
			/>
		</Camera>
	);
};

// S10 B3-c (34.84-37.44): white. Shelf + commission bar.
// "AMAZON TAKES A CUT" @35.86 (local 1.02).
const S10: React.FC = () => {
	return (
		<Camera frames={78} origin="50% 40%" scaleStops={[[0, 1], [1, 1.02]]}>
			{BG(TOKENS.bgWhite)}
			<ShelfDiagram top={560} litCount={8} cutAt={1.02} />
		</Camera>
	);
};

// S11 B4-a (37.44-43.62): PATTERN INTERRUPT — dark stage flip + zoom punch.
// Azure logo card. "STRANGER." @38.34 (local 0.90), "$30B TO AZURE" @40.70 (local 3.26).
const S11: React.FC = () => {
	return (
		<Camera
			frames={185}
			origin="50% 45%"
			scaleStops={[[0, 1], [0.18, 1.14], [1, 1.05]]}
		>
			{BG(TOKENS.bgBlack)}
			<LogoCard
				src="logos/azure-logo.svg"
				width={760}
				height={420}
				top={560}
				stage="black"
				logoSize={480}
			/>
			<KineticText
				text="STRANGER."
				fontSize={130}
				top={1240}
				delay={0.9}
				color={TOKENS.twist}
			/>
			<KineticText
				text="$30B TO AZURE"
				fontSize={110}
				top={1400}
				delay={3.26}
				color={TOKENS.accent}
			/>
		</Camera>
	);
};

// S12 B4-b (43.62-45.54): black. REAL S-1 cover (SEC EDGAR) slides in.
// "FILED FOR IPO" @43.80 (local 0.18).
const S12: React.FC = () => {
	return (
		<ShotEnter enter="slide">
			<Camera frames={58} origin="50% 40%" scaleStops={[[0, 1], [1, 1.05]]}>
				{BG(TOKENS.bgBlack)}
				<PhotoCard
					src="evidence/s1-cover.png"
					width={760}
					height={950}
					top={480}
					stage="black"
				/>
				<KineticText
					text="FILED FOR IPO"
					fontSize={110}
					top={1520}
					delay={0.18}
					color={TOKENS.textOnBlack}
				/>
			</Camera>
		</ShotEnter>
	);
};

// S13 B4-c (45.54-55.62): black. S-1 cover left + debt bars right.
// "$110B AMAZON" @46.44 (local 0.90), "$114B GOOGLE" @48.12 (local 2.58),
// "$45B MICROSOFT" @50.26 (local 4.72), "47% OF REVENUE" @53.44 (local 7.90).
const S13: React.FC = () => {
	return (
		<Camera frames={302} origin="50% 40%" scaleStops={[[0, 1], [1, 1.04]]}>
			{BG(TOKENS.bgBlack)}
			<PhotoCard
				src="evidence/s1-cover.png"
				width={400}
				height={500}
				top={480}
				left={60}
				stage="black"
			/>
			<DebtBars top={560} left={520} right={60} revenueAt={7.9} />
			<MonoTag text="FORM S-1 · OCT 26, 2026" top={1020} left={60} color={TOKENS.muted} at={0} fontSize={30} />
		</Camera>
	);
};

// S14 B5 (55.62-63.60): white. Circle diagram (4 roles on an arc).
// "INVESTOR" @56.48 (local 0.86), "LANDLORD" @57.34 (local 1.72),
// "SHOP" @58.14 (local 2.52), "RIVAL" @58.78 (local 3.16),
// "SELLS CLAUDE" @60.76 (local 5.14), "BUILDS NOVA" @61.98 (local 6.36).
const S14: React.FC = () => {
	return (
		<Camera frames={239} origin="50% 40%" scaleStops={[[0, 1], [1, 1.05]]}>
			{BG(TOKENS.bgWhite)}
			<CircleDiagram top={520} />
			<WordChip text="SELLS CLAUDE" top={1300} at={5.14} stage="white" />
			<WordChip text="BUILDS NOVA" top={1430} at={6.36} stage="white" accent />
		</Camera>
	);
};

// S15 PAYOFF (63.60-68.36): paper card (v21). One giant condensed line.
// "OWNS THE SHELF" @66.22 (local 2.62).
const S15: React.FC = () => {
	return (
		<Camera frames={143} origin="50% 45%" scaleStops={[[0, 1], [1, 1.05]]}>
			{BG(TOKENS.paper)}
			<LogoCard
				src="logos/amazon-logo.svg"
				width={420}
				height={220}
				top={520}
				stage="white"
				logoSize={300}
			/>
			<KineticText
				text="OWNS THE SHELF"
				fontSize={150}
				top={900}
				delay={2.62}
				color={TOKENS.amazon}
			/>
		</Camera>
	);
};

// S16 LOOP (68.36-71.09): black. Spheres dimmed echo of S01.
// "THE RACE TRACK." @68.46 (local 0.10), "FOLLOW" @69.46 (local 1.10).
const S16: React.FC = () => {
	return (
		<Camera frames={82} origin="50% 45%" scaleStops={[[0, 1], [1, 1.05]]}>
			<FullBleed src="images/amazon-spheres.jpg" objectPosition="50% 30%" dim={0.55} />
			<KineticText
				text="THE RACE TRACK."
				fontSize={130}
				top={1150}
				delay={0.1}
				color={TOKENS.accent}
			/>
			<KineticText text="FOLLOW" fontSize={110} top={1380} delay={1.1} />
		</Camera>
	);
};

// --- Main composition ---
// Each Sequence runs to the NEXT shot's start, so inter-beat gaps are a
// hold of the previous shot with the camera still moving — never a static
// frame (freezedetect). The next shot still starts at its locked time.

export const AmazonNoFrontendLab: React.FC = () => {
	return (
		<AbsoluteFill style={{backgroundColor: TOKENS.bgBlack}}>
			{/* SILENT render — VO + SFX + bed are mixed in ffmpeg post. */}
			<Sequence {...F(0, 2.48)} name="S01">
				<S01 />
			</Sequence>
			<Sequence {...F(2.48, 5.24)} name="S02">
				<S02 />
			</Sequence>
			<Sequence {...F(5.24, 8.36)} name="S03">
				<S03 />
			</Sequence>
			<Sequence {...F(8.36, 12.4)} name="S04">
				<S04 />
			</Sequence>
			<Sequence {...F(12.4, 17.84)} name="S05">
				<S05 />
			</Sequence>
			<Sequence {...F(17.84, 23.54)} name="S06">
				<S06 />
			</Sequence>
			<Sequence {...F(23.54, 25.92)} name="S07">
				<S07 />
			</Sequence>
			<Sequence {...F(25.92, 31.08)} name="S08">
				<S08 />
			</Sequence>
			<Sequence {...F(31.08, 34.84)} name="S09">
				<S09 />
			</Sequence>
			<Sequence {...F(34.84, 37.44)} name="S10">
				<S10 />
			</Sequence>
			<Sequence {...F(37.44, 43.62)} name="S11">
				<S11 />
			</Sequence>
			<Sequence {...F(43.62, 45.54)} name="S12">
				<S12 />
			</Sequence>
			<Sequence {...F(45.54, 55.62)} name="S13">
				<S13 />
			</Sequence>
			<Sequence {...F(55.62, 63.6)} name="S14">
				<S14 />
			</Sequence>
			<Sequence {...F(63.6, 68.36)} name="S15">
				<S15 />
			</Sequence>
			<Sequence {...F(68.36, 71.09)} name="S16">
				<S16 />
			</Sequence>
			<Captions />
		</AbsoluteFill>
	);
};
