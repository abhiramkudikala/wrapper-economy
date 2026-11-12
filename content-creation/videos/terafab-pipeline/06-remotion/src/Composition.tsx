import {useEffect, useRef} from "react";
import {
	AbsoluteFill,
	Composition,
	interpolate,
	staticFile,
	useCurrentFrame,
	useVideoConfig,
} from "remotion";
import {Audio} from "@remotion/media";
import {loadFont} from "@remotion/fonts";
import gsap from "gsap";

// Local fonts (woff2 in public/fonts/, symlinked from 06-build/fonts/).
// loadFont resolves them via staticFile at runtime — no bundler font import.
await loadFont({family: "Anton", url: staticFile("fonts/Anton-Regular.woff2")});
await loadFont({
	family: "Inter",
	url: staticFile("fonts/Inter-Variable.woff2"),
	weight: "800",
});
await loadFont({
	family: "JetBrains Mono",
	url: staticFile("fonts/JetBrainsMono-Variable.woff2"),
	weight: "700",
});

export const MyComposition = () => {
	return (
		<Composition
			id="SmokeTest"
			component={SmokeTest}
			durationInFrames={60}
			fps={30}
			width={1080}
			height={1920}
			defaultProps={{}}
		/>
	);
};

/**
 * Smoke test: GSAP timeline SEEKED from Remotion's current frame.
 * Deterministic — no wall-clock, no Math.random, no CSS transitions.
 * The timeline is created once (paused) and seeked to frame/fps on every frame.
 * A Remotion-native progress bar runs alongside it to prove both systems coexist.
 */
export const SmokeTest: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const lineRef = useRef<HTMLDivElement>(null);
	const testRef = useRef<HTMLSpanElement>(null);
	const tlRef = useRef<gsap.core.Timeline | null>(null);

	// Create the paused timeline once, after mount (refs are set).
	useEffect(() => {
		if (tlRef.current || !lineRef.current || !testRef.current) {
			return;
		}
		const tl = gsap.timeline({paused: true});
		tl.fromTo(
			lineRef.current,
			{opacity: 0, y: 80, scale: 0.9},
			{opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "power3.out"},
			0,
		);
		tl.to(testRef.current, {color: "#FFD400", duration: 0.2}, 1.2);
		tl.to(lineRef.current, {scale: 1.06, duration: 0.15, ease: "power2.out"}, 1.5);
		tl.to(lineRef.current, {scale: 1, duration: 0.15, ease: "power2.out"}, 1.65);
		tlRef.current = tl;
	}, []);

	// Seek the timeline to Remotion's current frame (seconds).
	useEffect(() => {
		tlRef.current?.seek(frame / fps);
	}, [frame, fps]);

	const barWidth = interpolate(frame, [0, 60], [0, 1080], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});

	return (
		<AbsoluteFill style={{backgroundColor: "#0B0D10"}}>
			{/* First 2s of the TeraFab voiceover (47.7s file, trimmed by the 60-frame comp) */}
			<Audio src={staticFile("vo_full.wav")} />
			<div
				style={{
					position: "absolute",
					left: 0,
					right: 0,
					top: 760,
					textAlign: "center",
				}}
			>
				<div
					ref={lineRef}
					style={{
						fontFamily: "Anton, sans-serif",
						fontSize: 150,
						lineHeight: 1.02,
						letterSpacing: 2,
						color: "#F5F5F2",
						textTransform: "uppercase",
					}}
				>
					SMOKE <span ref={testRef}>TEST</span>
				</div>
				<div
					style={{
						fontFamily: "'JetBrains Mono', monospace",
						fontSize: 32,
						color: "#9AA0A6",
						marginTop: 40,
					}}
				>
					GSAP seek · frame {frame} / 60
				</div>
			</div>
			{/* Remotion-native progress bar (interpolate, not GSAP) */}
			<div
				style={{
					position: "absolute",
					left: 0,
					bottom: 0,
					height: 14,
					width: barWidth,
					backgroundColor: "#FFD400",
				}}
			/>
		</AbsoluteFill>
	);
};
