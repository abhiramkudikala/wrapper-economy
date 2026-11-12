import {
	AbsoluteFill,
	Composition,
	interpolate,
	Sequence,
	staticFile,
	useCurrentFrame,
	useVideoConfig,
} from "remotion";
import {loadFont} from "@remotion/fonts";
import {
	BigNumber,
	Camera,
	Captions,
	FullBleed,
	KineticText,
	LogoCard,
	PhotoCard,
	ShotEnter,
	TOKENS,
	WordChip,
} from "./components";
import {ThresholdBar, VetoBars} from "./diagrams";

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

export const USPauseComposition = () => {
	return (
		<Composition
			id="USPauseChinaAGI"
			component={USPauseChinaAGI}
			durationInFrames={2054} // 68.45s * 30fps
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

// S01 HOOK 1 (0.00-2.66): REAL Capitol photo (a01) full-bleed, push-in.
// "20 YEARS IN PRISON" @0.00.
const S01: React.FC = () => {
	return (
		<Camera frames={80} origin="50% 40%" scaleStops={[[0, 1], [1, 1.06]]}>
			<FullBleed src="images/capitol-2012-small.jpg" objectPosition="50% 30%" />
			<KineticText text="20 YEARS IN PRISON" fontSize={130} top={1240} delay={0} color={TOKENS.twist} />
		</Camera>
	);
};

// S02 HOOK 2 (2.66-4.30): black. "THAT BILL IS REAL" @2.66 (local 0).
const S02: React.FC = () => {
	return (
		<ShotEnter enter="whip">
			<Camera frames={49} origin="50% 40%" scaleStops={[[0, 1], [1, 1.02]]}>
				{BG(TOKENS.bgBlack)}
				<KineticText
					text="THAT BILL IS REAL"
					fontSize={120}
					top={1240}
					delay={0}
					color={TOKENS.textOnBlack}
				/>
			</Camera>
		</ShotEnter>
	);
};

// Split-screen half (S03): USA blue vs China red. Pops in at `at`.
const SplitHalf: React.FC<{
	left: boolean;
	bg: string;
	line1: string;
	line2: string;
	at: number;
}> = ({left, bg, line1, line2, at}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const scale = interpolate(t, [at, at + 0.25], [1.35, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const opacity = interpolate(t, [at, at + 0.12], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return (
		<div
			style={{
				position: "absolute",
				left: left ? 0 : 540,
				top: 0,
				width: 540,
				height: 1920,
				backgroundColor: bg,
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				justifyContent: "center",
				opacity,
				transform: `scale(${scale})`,
			}}
		>
			<div
				style={{
					fontFamily: "Anton, sans-serif",
					fontSize: 110,
					lineHeight: 1.02,
					letterSpacing: 2,
					color: "#FFFFFF",
					textAlign: "center",
				}}
			>
				{line1}
				<br />
				{line2}
			</div>
		</div>
	);
};

// S03 STAKE (4.30-9.32): split screen USA blue / China red.
// "AMERICA DEBATES" @4.30 (local 0); "CHINA BUILDS" @7.30 (local 3.00).
const S03: React.FC = () => {
	return (
		<Camera frames={151} origin="50% 40%" scaleStops={[[0, 1], [1, 1.04]]}>
			<SplitHalf left bg={TOKENS.usa} line1="AMERICA" line2="DEBATES" at={0} />
			<SplitHalf left={false} bg={TOKENS.china} line1="CHINA" line2="BUILDS" at={3.0} />
		</Camera>
	);
};

// Bill document card (S04): v22 clipboard style. A document, not an object.
// Header + the two bill numbers + a "PROPOSED — NOT LAW" tag.
const BillDoc: React.FC = () => {
	return (
		<div
			style={{
				position: "absolute",
				left: 70,
				right: 70,
				top: 470,
				backgroundColor: "#FFFFFF",
				border: `4px solid ${TOKENS.ink}`,
				borderRadius: 18,
				boxShadow: "0 18px 50px rgba(10,9,8,0.25)",
				padding: "48px 44px",
			}}
		>
			<div
				style={{
					fontFamily: "Anton, sans-serif",
					fontSize: 64,
					lineHeight: 1.05,
					letterSpacing: 1,
					color: TOKENS.ink,
					textAlign: "center",
				}}
			>
				THE BAN ARTIFICIAL
				<br />
				SUPERINTELLIGENCE ACT
			</div>
			<div
				style={{
					marginTop: 28,
					fontFamily: "'JetBrains Mono', monospace",
					fontWeight: 700,
					fontSize: 40,
					letterSpacing: 2,
					color: TOKENS.ink,
					textAlign: "center",
				}}
			>
				S.5493 · SENATE · SEP 23, 2026
			</div>
			<div
				style={{
					marginTop: 10,
					fontFamily: "'JetBrains Mono', monospace",
					fontWeight: 700,
					fontSize: 40,
					letterSpacing: 2,
					color: TOKENS.ink,
					textAlign: "center",
				}}
			>
				H.R.10538 · HOUSE · SEP 24, 2026
			</div>
			<div
				style={{
					marginTop: 32,
					display: "flex",
					justifyContent: "center",
				}}
			>
				<div
					style={{
						fontFamily: "'JetBrains Mono', monospace",
						fontWeight: 700,
						fontSize: 36,
						letterSpacing: 3,
						color: TOKENS.twist,
						border: `3px solid ${TOKENS.twist}`,
						borderRadius: 999,
						padding: "10px 28px",
					}}
				>
					PROPOSED — NOT LAW
				</div>
			</div>
		</div>
	);
};

// S04 BEAT 1a (9.32-13.84): white. Bill document card.
// "S.5493 / H.R.10538" @9.44 (local 0.12);
// "INTRODUCED SEPTEMBER" @11.92 (local 2.60).
const S04: React.FC = () => {
	return (
		<Camera frames={136} origin="50% 40%" scaleStops={[[0, 1], [1, 1.03]]}>
			{BG(TOKENS.bgWhite)}
			<BillDoc />
			<KineticText text="S.5493 / H.R.10538" fontSize={96} top={1240} delay={0.12} color={TOKENS.ink} />
			<KineticText
				text="INTRODUCED SEPTEMBER"
				fontSize={84}
				top={1400}
				delay={2.6}
				color={TOKENS.ink}
			/>
		</Camera>
	);
};

// S05 BEAT 1b (13.84-21.30): black. Threshold diagram + PAUSED stamp.
// "10^25 OPS" bar label @15.66 (local 1.82);
// "NEW DEPT. OF AI" @18.42 (local 4.58).
const S05: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const stampO = interpolate(t, [0.1, 0.25], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return (
		<Camera frames={224} origin="50% 40%" scaleStops={[[0, 1], [1, 1.04]]}>
			{BG(TOKENS.bgBlack)}
			<ThresholdBar top={620} at={1.82} />
			<div
				style={{
					position: "absolute",
					left: 0,
					right: 0,
					top: 980,
					display: "flex",
					justifyContent: "center",
					opacity: stampO,
				}}
			>
				<div
					style={{
						fontFamily: "Anton, sans-serif",
						fontSize: 120,
						letterSpacing: 6,
						color: TOKENS.twist,
						border: `6px solid ${TOKENS.twist}`,
						borderRadius: 18,
						padding: "8px 40px",
						transform: "rotate(-4deg)",
					}}
				>
					PAUSED
				</div>
			</div>
			<KineticText
				text="NEW DEPT. OF AI"
				fontSize={96}
				top={1240}
				delay={4.58}
				color={TOKENS.textOnBlack}
			/>
		</Camera>
	);
};

// S06 BEAT 2a (21.30-26.80): REAL House chamber photo (a02) as a band.
// "JANUARY: FLOOD OF BILLS" @22.86 (local 1.56); "FLOOD" @25.00 (local 3.70).
const S06: React.FC = () => {
	return (
		<Camera frames={165} origin="50% 40%" scaleStops={[[0, 1], [1, 1.05]]}>
			{BG(TOKENS.bgBlack)}
			<PhotoCard
				src="images/house-chamber.jpg"
				width={1080}
				height={566}
				top={470}
				stage="black"
			/>
			<KineticText
				text="JANUARY: FLOOD OF BILLS"
				fontSize={96}
				top={1240}
				delay={1.56}
				color={TOKENS.textOnBlack}
			/>
			<KineticText text="FLOOD" fontSize={150} top={1400} delay={3.7} color={TOKENS.usa} />
		</Camera>
	);
};

// S07 BEAT 2b (26.80-30.70): black. a03 server-room PhotoCard + three
// word-chips. "POWER" @26.80 (local 0); "TESTING" @28.04 (local 1.24);
// "LIABILITY" @29.16 (local 2.36).
const S07: React.FC = () => {
	return (
		<Camera frames={117} origin="50% 40%" scaleStops={[[0, 1], [1, 1.04]]}>
			{BG(TOKENS.bgBlack)}
			<PhotoCard
				src="images/datacenter-baltic.jpg"
				width={760}
				height={480}
				top={470}
				stage="black"
			/>
			<WordChip text="POWER" top={1010} at={0} stage="black" />
			<WordChip text="TESTING" top={1190} at={1.24} stage="black" />
			<WordChip text="LIABILITY" top={1370} at={2.36} stage="black" accent />
		</Camera>
	);
};

// S08 BEAT 3a (30.70-34.34): PATTERN INTERRUPT — stage flip + zoom punch.
// "NOTHING BANS AI TODAY" @30.80 (local 0.10);
// "TRUMP HOLDS THE VETO" @32.88 (local 2.18).
const S08: React.FC = () => {
	return (
		<Camera
			frames={109}
			origin="50% 45%"
			scaleStops={[[0, 1], [0.18, 1.14], [1, 1.05]]}
		>
			{BG(TOKENS.bgBlack)}
			<KineticText
				text="NOTHING BANS AI TODAY"
				fontSize={110}
				top={1240}
				delay={0.1}
				color={TOKENS.textOnBlack}
			/>
			<KineticText
				text="TRUMP HOLDS THE VETO"
				fontSize={110}
				top={1400}
				delay={2.18}
				color={TOKENS.twist}
			/>
		</Camera>
	);
};

// S09 BEAT 3b (34.34-39.50): black. Veto math diagram.
// "2/3 TO OVERRIDE" @35.34 (local 1.00); "54 vs 67" in the diagram;
// "HEARINGS > LAWS" @37.36 (local 3.02).
const S09: React.FC = () => {
	return (
		<Camera frames={155} origin="50% 40%" scaleStops={[[0, 1], [1, 1.03]]}>
			{BG(TOKENS.bgBlack)}
			<VetoBars top={620} />
			<KineticText
				text="2/3 TO OVERRIDE"
				fontSize={110}
				top={1240}
				delay={1.0}
				color={TOKENS.accent}
			/>
			<KineticText
				text="HEARINGS > LAWS"
				fontSize={96}
				top={1400}
				delay={3.02}
				color={TOKENS.textOnBlack}
			/>
		</Camera>
	);
};

// S10 BEAT 4a (39.50-43.24): black. "THE LABS DISAGREE" @40.24 (local 0.74);
// "YEAR, NOT DIRECTION" @41.38 (local 1.88).
const S10: React.FC = () => {
	return (
		<Camera frames={112} origin="50% 40%" scaleStops={[[0, 1], [1, 1.03]]}>
			{BG(TOKENS.bgBlack)}
			<KineticText
				text="THE LABS DISAGREE"
				fontSize={120}
				top={1240}
				delay={0.74}
				color={TOKENS.textOnBlack}
			/>
			<KineticText
				text="YEAR, NOT DIRECTION"
				fontSize={96}
				top={1400}
				delay={1.88}
				color={TOKENS.accent}
			/>
		</Camera>
	);
};

// S11 BEAT 4b (43.24-45.98): white. OpenAI logo card.
// "ALTMAN: WE KNOW HOW" @43.24 (local 0); "BUILD AGI" @44.50 (local 1.26).
const S11: React.FC = () => {
	return (
		<Camera frames={82} origin="50% 40%" scaleStops={[[0, 1], [1, 1.04]]}>
			{BG(TOKENS.bgWhite)}
			<LogoCard
				src="logos/openai-symbol.svg"
				width={440}
				height={380}
				top={560}
				left={320}
				stage="white"
				logoSize={300}
				at={0}
			/>
			<KineticText
				text="ALTMAN: WE KNOW HOW"
				fontSize={96}
				top={1240}
				delay={0}
				color={TOKENS.ink}
			/>
			<KineticText
				text="BUILD AGI"
				fontSize={110}
				top={1400}
				delay={1.26}
				color={TOKENS.ink}
				accentIdx={[1]}
			/>
		</Camera>
	);
};

// S12 BEAT 4c (45.98-51.36): white. Anthropic logo card.
// "AMODEI: 2026-27" @45.98 (local 0); "2026, 2027" @48.18 (local 2.20).
const S12: React.FC = () => {
	return (
		<Camera frames={161} origin="50% 40%" scaleStops={[[0, 1], [1, 1.04]]}>
			{BG(TOKENS.bgWhite)}
			<LogoCard
				src="logos/anthropic-logo.svg"
				width={440}
				height={380}
				top={560}
				left={320}
				stage="white"
				logoSize={300}
				at={0}
			/>
			<KineticText
				text="AMODEI: 2026-27"
				fontSize={96}
				top={1240}
				delay={0}
				color={TOKENS.ink}
			/>
			<KineticText text="2026, 2027" fontSize={130} top={1400} delay={2.2} color={TOKENS.claude} />
		</Camera>
	);
};

// S13 BEAT 4d (51.36-53.44): white. Google DeepMind logo card.
// "HASSABIS: 2030" @51.36 (local 0).
const S13: React.FC = () => {
	return (
		<Camera frames={62} origin="50% 40%" scaleStops={[[0, 1], [1, 1.04]]}>
			{BG(TOKENS.bgWhite)}
			<LogoCard
				src="logos/deepmind-logo.svg"
				width={440}
				height={380}
				top={560}
				left={320}
				stage="white"
				logoSize={300}
				at={0}
			/>
			<KineticText
				text="HASSABIS: 2030"
				fontSize={110}
				top={1240}
				delay={0}
				color={TOKENS.ink}
			/>
		</Camera>
	);
};

// S14 BEAT 5a (53.44-60.94): REAL solar aerial Qingdao (a04) full-bleed.
// "CHINA: NO PAUSE DEBATE" @53.44 (local 0); "AI EVERYWHERE" @56.28
// (local 2.84); "70% BY 2027" count-up @57.70 (local 4.26).
const S14: React.FC = () => {
	return (
		<ShotEnter enter="whip">
			<Camera frames={225} origin="50% 40%" scaleStops={[[0, 1], [1, 1.08]]}>
				<FullBleed src="images/solar-qingdao-small.jpg" objectPosition="50% 50%" />
				<BigNumber
					value={70}
					suffix="%"
					top={700}
					startAt={4.26}
					dur={1.0}
					fontSize={240}
					label="ADOPTION BY 2027"
					color={TOKENS.accent}
				/>
				<KineticText
					text="CHINA: NO PAUSE DEBATE"
					fontSize={96}
					top={1240}
					delay={0}
					color={TOKENS.textOnBlack}
				/>
				<KineticText
					text="AI EVERYWHERE"
					fontSize={110}
					top={1400}
					delay={2.84}
					color={TOKENS.textOnBlack}
				/>
			</Camera>
		</ShotEnter>
	);
};

// S15 BEAT 5b (60.94-63.12): white. DeepSeek + Qwen logo cards.
// "DEEPSEEK" @61.02 (local 0.08); "QWEN" @61.58 (local 0.64).
const S15: React.FC = () => {
	return (
		<Camera frames={65} origin="50% 40%" scaleStops={[[0, 1], [1, 1.04]]}>
			{BG(TOKENS.bgWhite)}
			<LogoCard
				src="logos/deepseek-icon.svg"
				width={440}
				height={380}
				top={560}
				left={70}
				stage="white"
				logoSize={300}
				at={0.08}
			/>
			<LogoCard
				src="logos/qwen-logo.svg"
				width={440}
				height={380}
				top={560}
				left={570}
				stage="white"
				logoSize={300}
				at={0.64}
			/>
			<KineticText text="DEEPSEEK" fontSize={96} top={1240} delay={0.08} color={TOKENS.ink} />
			<KineticText text="QWEN" fontSize={96} top={1380} delay={0.64} color={TOKENS.ink} />
		</Camera>
	);
};

// S16 PAYOFF (63.12-67.74): black. "ONE ARGUES. ONE BUILDS." @63.12
// (local 0); "THE OTHER ALREADY ANSWERED" @66.14 (local 3.02).
const S16: React.FC = () => {
	return (
		<Camera frames={139} origin="50% 40%" scaleStops={[[0, 1], [1, 1.03]]}>
			{BG(TOKENS.bgBlack)}
			<KineticText
				text="ONE ARGUES. ONE BUILDS."
				fontSize={110}
				top={1240}
				delay={0}
				color={TOKENS.textOnBlack}
				accentIdx={[3]}
			/>
			<KineticText
				text="THE OTHER ALREADY ANSWERED"
				fontSize={84}
				top={1400}
				delay={3.02}
				color={TOKENS.textOnBlack}
				accentIdx={[3]}
			/>
		</Camera>
	);
};

// S17 LOOP (67.74-68.45): black. a01 Capitol dimmed echo.
// "THE PAUSE." @67.74 (local 0).
const S17: React.FC = () => {
	return (
		<Camera frames={21} origin="50% 45%" scaleStops={[[0, 1], [1, 1.05]]}>
			<FullBleed src="images/capitol-2012-small.jpg" objectPosition="50% 30%" dim={0.55} />
			<KineticText text="THE PAUSE." fontSize={150} top={1500} delay={0} color={TOKENS.accent} />
		</Camera>
	);
};

// --- Main composition ---
// Each Sequence runs to the NEXT shot's start, so inter-beat gaps are a
// hold of the previous shot with the camera still moving — never a static
// frame (freezedetect). The next shot still starts at its locked time.

export const USPauseChinaAGI: React.FC = () => {
	return (
		<AbsoluteFill style={{backgroundColor: TOKENS.bgBlack}}>
			{/* SILENT render — VO + SFX + bed are mixed in ffmpeg post. */}
			<Sequence {...F(0, 2.66)} name="S01">
				<S01 />
			</Sequence>
			<Sequence {...F(2.66, 4.3)} name="S02">
				<S02 />
			</Sequence>
			<Sequence {...F(4.3, 9.32)} name="S03">
				<S03 />
			</Sequence>
			<Sequence {...F(9.32, 13.84)} name="S04">
				<S04 />
			</Sequence>
			<Sequence {...F(13.84, 21.3)} name="S05">
				<S05 />
			</Sequence>
			<Sequence {...F(21.3, 26.8)} name="S06">
				<S06 />
			</Sequence>
			<Sequence {...F(26.8, 30.7)} name="S07">
				<S07 />
			</Sequence>
			<Sequence {...F(30.7, 34.34)} name="S08">
				<S08 />
			</Sequence>
			<Sequence {...F(34.34, 39.5)} name="S09">
				<S09 />
			</Sequence>
			<Sequence {...F(39.5, 43.24)} name="S10">
				<S10 />
			</Sequence>
			<Sequence {...F(43.24, 45.98)} name="S11">
				<S11 />
			</Sequence>
			<Sequence {...F(45.98, 51.36)} name="S12">
				<S12 />
			</Sequence>
			<Sequence {...F(51.36, 53.44)} name="S13">
				<S13 />
			</Sequence>
			<Sequence {...F(53.44, 60.94)} name="S14">
				<S14 />
			</Sequence>
			<Sequence {...F(60.94, 63.12)} name="S15">
				<S15 />
			</Sequence>
			<Sequence {...F(63.12, 67.74)} name="S16">
				<S16 />
			</Sequence>
			<Sequence {...F(67.74, 68.45)} name="S17">
				<S17 />
			</Sequence>
			<Captions />
		</AbsoluteFill>
	);
};
