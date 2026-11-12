import {
	AbsoluteFill,
	Composition,
	Sequence,
	interpolate,
	staticFile,
	useCurrentFrame,
	useVideoConfig,
} from "remotion";
import {Audio} from "@remotion/media";
import {loadFont} from "@remotion/fonts";
import {
	Captions,
	DotGrid,
	EqualBars,
	EvidenceCard,
	FootprintGraphic,
	KineticText,
	LengthBar,
	LogoCard,
	MoneyBar,
	Photo,
	Pill,
	Strip,
	TOKENS,
	TimelineGraphic,
} from "./components";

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

export const TerafabV2Composition = () => {
	return (
		<Composition
			id="TerafabV2"
			component={TerafabV2}
			durationInFrames={1492}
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

// --- Shots (each reads the shot-local frame via useCurrentFrame) ---

const S01: React.FC = () => {
	const frame = useCurrentFrame();
	return (
		<>
			<Photo src="assets/hook-wafer-macro.jpg" frame={frame} frames={53} />
			<KineticText text="EVERYONE WAITS." fontSize={150} top={760} delay={0.1} />
		</>
	);
};

const S02: React.FC = () => {
	const frame = useCurrentFrame();
	return (
		<>
			<Photo src="assets/hook-musk.jpg" frame={frame} frames={82} />
			<KineticText text="EVERYONE WAITS." fontSize={150} top={760} delay={0.1} />
			<Strip text="richest man on Earth" delay={0.58} />
		</>
	);
};

const S03: React.FC = () => {
	const frame = useCurrentFrame();
	return <Photo src="assets/beat1-tsmc-fab.jpg" frame={frame} frames={46} />;
};

const S04: React.FC = () => {
	return (
		<>
			<EvidenceCard
				head="TSMC 2nm Wafer Price Hits $30,000, Booked to 2028"
				quotePre="Reports say the company's order books for N2 are "
				hl="already full into 2028"
				quotePost=", a claim TSMC itself has not confirmed."
				sweepAt={0.5}
				frames={99}
			/>
			<LogoCard logo="assets/logo-tsmc.svg" top={300} delay={0} />
		</>
	);
};

const S05: React.FC = () => {
	const frame = useCurrentFrame();
	return (
		<>
			<Photo
				src="assets/beat1-tsmc-fab.jpg"
				frame={frame}
				frames={157}
				dim={0.45}
				from={1}
				to={1.12}
			/>
			<LogoCard logo="assets/logo-tsmc.svg" top={300} noEntrance />
			<TimelineGraphic />
		</>
	);
};

const S06: React.FC = () => {
	const frame = useCurrentFrame();
	return <Photo src="assets/beat2-giga-texas.jpg" frame={frame} frames={81} />;
};

const S07: React.FC = () => {
	return (
		<EvidenceCard
			quotePre="serves only Tesla and SpaceX internal demand with "
			hl="no external customers"
			quotePost=" as a captive fab"
			sweepAt={1.52}
			frames={64}
		/>
	);
};

const S08: React.FC = () => {
	const frame = useCurrentFrame();
	return (
		<>
			<Photo
				src="assets/beat2-giga-texas.jpg"
				frame={frame}
				frames={135}
				from={1}
				to={1.12}
			/>
			<KineticText text="FOR HIM." fontSize={150} top={700} delay={0.3} />
			<LogoCard logo="assets/logo-tesla.svg" top={880} delay={1.96} end={2.74} />
			<LogoCard logo="assets/logo-spacex.svg" top={880} delay={2.74} end={3.78} />
			<LogoCard logo="assets/logo-xai.svg" top={880} delay={3.78} />
		</>
	);
};

const S09: React.FC = () => {
	const frame = useCurrentFrame();
	return (
		<>
			<Photo
				src="assets/beat3-terafab-site.jpg"
				frame={frame}
				frames={115}
				dim={0.5}
				punch
			/>
			<LengthBar endAt={1.18} />
			<FootprintGraphic />
		</>
	);
};

const S10: React.FC = () => {
	return (
		<>
			<EvidenceCard
				head="SpaceX Sues to Seal Records; County Filings Reveal $119 Billion TeraFab Buildout"
				quotePre="Together, the four phases sum to "
				hl="more than $119 billion"
				quotePost=" in potential capital outlay"
				sweepAt={0.4}
				frames={75}
			/>
			<MoneyBar />
			<Pill text="PROPOSED" top={340} />
		</>
	);
};

const S11: React.FC = () => {
	const frame = useCurrentFrame();
	return (
		<>
			<Photo src="assets/beat3-site-plan.jpg" frame={frame} frames={69} />
			<KineticText
				text="LARGEST BUILDING ON EARTH"
				fontSize={150}
				top={700}
				delay={0.1}
			/>
			<Pill text="PROPOSED" top={340} />
		</>
	);
};

const S12: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const k = Math.round(
		interpolate(t, [0.15, 2.2], [0, 100], {
			extrapolateLeft: "clamp",
			extrapolateRight: "clamp",
		}),
	);
	return (
		<>
			<Photo src="assets/beat4-wafers.jpg" frame={frame} frames={74} />
			<div
				style={{
					position: "absolute",
					left: 0,
					right: 0,
					top: 430,
					textAlign: "center",
				}}
			>
				<div
					style={{
						fontFamily: "Anton, sans-serif",
						fontSize: 150,
						lineHeight: 1,
						color: TOKENS.text,
					}}
				>
					{k}K
				</div>
				<div
					style={{
						fontFamily: "Inter, sans-serif",
						fontWeight: 800,
						fontSize: 48,
						letterSpacing: 3,
						color: TOKENS.text,
						marginTop: 12,
					}}
				>
					WAFERS PER MONTH
				</div>
			</div>
			<DotGrid />
		</>
	);
};

const S13: React.FC = () => {
	const frame = useCurrentFrame();
	return (
		<>
			<Photo src="assets/beat4-cleanroom.jpg" frame={frame} frames={114} dim={0.35} />
			<EqualBars />
		</>
	);
};

const S14: React.FC = () => {
	const frame = useCurrentFrame();
	return (
		<>
			<Photo src="assets/beat4-optimus.jpg" frame={frame} frames={60} />
			<KineticText
				text="TSMC'S ENTIRE 2NM LINE"
				fontSize={150}
				top={700}
				delay={0.1}
			/>
		</>
	);
};

const S15: React.FC = () => {
	const frame = useCurrentFrame();
	return (
		<>
			<Photo src="assets/beat4-starship.jpg" frame={frame} frames={59} />
			<KineticText
				text="40 YEARS"
				fontSize={220}
				top={700}
				delay={0}
				accentIdx={[0]}
			/>
		</>
	);
};

const S16: React.FC = () => {
	const frame = useCurrentFrame();
	return (
		<>
			<Photo
				src="assets/closer-earth.jpg"
				frame={frame}
				frames={178}
				from={1}
				to={1.05}
			/>
			<KineticText
				text="TERAFAB"
				fontSize={190}
				top={700}
				delay={0.1}
				byLetter
			/>
		</>
	);
};

// --- Main composition ---

export const TerafabV2: React.FC = () => {
	return (
		<AbsoluteFill style={{backgroundColor: "#0B0D10"}}>
			<Audio src={staticFile("vo_full.wav")} />
			<Sequence {...F(0, 1.78)} name="S01">
				<S01 />
			</Sequence>
			<Sequence {...F(1.78, 4.49)} name="S02">
				<S02 />
			</Sequence>
			<Sequence {...F(4.62, 6.18)} name="S03">
				<S03 />
			</Sequence>
			<Sequence {...F(6.18, 9.46)} name="S04">
				<S04 />
			</Sequence>
			<Sequence {...F(9.46, 14.71)} name="S05">
				<S05 />
			</Sequence>
			<Sequence {...F(15.02, 17.72)} name="S06">
				<S06 />
			</Sequence>
			<Sequence {...F(17.72, 19.86)} name="S07">
				<S07 />
			</Sequence>
			<Sequence {...F(19.86, 24.37)} name="S08">
				<S08 />
			</Sequence>
			<Sequence {...F(24.52, 28.38)} name="S09">
				<S09 />
			</Sequence>
			<Sequence {...F(28.38, 30.86)} name="S10">
				<S10 />
			</Sequence>
			<Sequence {...F(30.86, 33.15)} name="S11">
				<S11 />
			</Sequence>
			<Sequence {...F(33.38, 35.84)} name="S12">
				<S12 />
			</Sequence>
			<Sequence {...F(35.84, 39.64)} name="S13">
				<S13 />
			</Sequence>
			<Sequence {...F(39.64, 41.64)} name="S14">
				<S14 />
			</Sequence>
			<Sequence {...F(41.64, 43.59)} name="S15">
				<S15 />
			</Sequence>
			<Sequence {...F(43.8, 49.71)} name="S16">
				<S16 />
			</Sequence>
			<Captions />
		</AbsoluteFill>
	);
};
