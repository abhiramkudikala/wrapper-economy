import React from 'react';
import {AbsoluteFill, Img, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {WORDS, type Word} from './words';

const FontFaces: React.FC = () => (
  <style>{`
    @font-face { font-family:'Anton'; src:url('${staticFile('fonts/Anton-Regular.woff2')}') format('woff2'); font-weight:400; }
    @font-face { font-family:'Inter'; src:url('${staticFile('fonts/Inter-Variable.woff2')}') format('woff2'); font-weight:800; }
    @font-face { font-family:'JetBrains Mono'; src:url('${staticFile('fonts/JetBrainsMono-Variable.woff2')}') format('woff2'); font-weight:700; }
  `}</style>
);

const BLACK = '#0B0D10';
const WHITE = '#F4EBCE';
const INK = '#12100C';
const BLUE = '#2E6BFF';
const GREY = '#8A94A6';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const F = (a: number, b: number) => ({from: Math.round(a * 30), durationInFrames: Math.round(b * 30) - Math.round(a * 30)});

// Slow push-in on every shot, exactly like the finished videos' Camera component.
const Camera: React.FC<{children: React.ReactNode; origin?: string}> = ({children, origin = '50% 45%'}) => {
  const f = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const s = interpolate(f, [0, durationInFrames], [1, 1.07], clamp);
  return (
    <AbsoluteFill style={{transform: `scale(${s})`, transformOrigin: origin}}>
      {children}
    </AbsoluteFill>
  );
};

const Bg: React.FC<{light?: boolean}> = ({light}) => (
  <AbsoluteFill style={{backgroundColor: light ? WHITE : BLACK, pointerEvents: 'none'}} />
);

const Watermark: React.FC<{light?: boolean}> = ({light}) => (
  <div style={{position: 'absolute', right: 54, bottom: 46, fontFamily: 'Inter, sans-serif', fontSize: 28,
    fontWeight: 800, color: light ? 'rgba(18,16,12,0.55)' : 'rgba(255,255,255,0.6)'}}>
    @thewrapper.economy
  </div>
);

const Footer: React.FC<{light?: boolean; text: string}> = ({light, text}) => (
  <div style={{position: 'absolute', left: 70, bottom: 46, fontFamily: 'JetBrains Mono, monospace', fontSize: 27,
    color: light ? 'rgba(18,16,12,0.65)' : 'rgba(255,255,255,0.65)'}}>{text}</div>
);

// Pop-in: scale 1.35 -> 1 over 0.22s, fade over 0.1s (same numbers as the finished build).
const usePop = (at: number) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  return {
    scale: interpolate(t, [at, at + 0.22], [1.35, 1], clamp),
    opacity: interpolate(t, [at, at + 0.1], [0, 1], clamp),
  };
};

const Pop: React.FC<{at: number; children: React.ReactNode; style?: React.CSSProperties}> = ({at, children, style}) => {
  const {scale, opacity} = usePop(at);
  return <div style={{opacity, transform: `scale(${scale})`, ...style}}>{children}</div>;
};

// Real screenshot card. The image is shown large and legible with a slow push-in;
// we never just zoom a screenshot as decoration (house rule upload-49).
const Shot: React.FC<{src: string; at: number; top?: number; width?: number}> = ({src, at, top = 520, width = 980}) => {
  const {opacity} = usePop(at);
  return (
    <Pop at={at} style={{position: 'absolute', left: 0, right: 0, top, display: 'flex', justifyContent: 'center'}}>
      <div style={{opacity, border: '3px solid rgba(128,138,166,0.45)', borderRadius: 16, overflow: 'hidden',
        boxShadow: '0 24px 80px rgba(0,0,0,0.45)'}}>
        <Img src={staticFile(src)} style={{width, display: 'block'}} />
      </div>
    </Pop>
  );
};

// Kinetic captions: phrases of up to 4 words, each shown during its own span,
// active word marked with the locked corner-dotted selection box.
const phrases: {words: Word[]; start: number; end: number}[] = (() => {
  const out: {words: Word[]; start: number; end: number}[] = [];
  for (let i = 0; i < WORDS.length; i += 4) {
    const chunk = WORDS.slice(i, i + 4);
    out.push({words: chunk, start: chunk[0].start, end: chunk[chunk.length - 1].end});
  }
  return out;
})();

const Captions: React.FC<{light?: boolean}> = ({light}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const idx = phrases.findIndex((p) => t >= p.start && t < p.end + 0.15);
  if (idx < 0) return null;
  const p = phrases[idx];
  const active = p.words.findIndex((w) => t >= w.start && t < w.end);
  return (
    <div style={{position: 'absolute', top: 250, left: 70, right: 70, display: 'flex', flexWrap: 'wrap',
      gap: '0 16px', justifyContent: 'center', fontFamily: 'Inter, sans-serif', fontWeight: 800,
      fontSize: 60, lineHeight: 1.2, color: light ? INK : '#F5F5F2'}}>
      {p.words.map((w, i) => (
        <span key={i} style={{border: i === active ? `3px dotted ${BLUE}` : '3px solid transparent',
          borderRadius: 8, padding: '0 6px', background: i === active ? 'rgba(46,107,255,0.16)' : 'transparent'}}>
          {w.word}
        </span>
      ))}
    </div>
  );
};

const Counter: React.FC<{to: number; prefix?: string; suffix?: string; at: number}> = ({to, prefix = '', suffix = '', at}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const v = interpolate(t, [at, at + 1.4], [0, to], clamp);
  return <span style={{fontFamily: 'JetBrains Mono, monospace', fontWeight: 700, color: '#F5F5F2'}}>{prefix}{v.toFixed(2)}{suffix}</span>;
};

const S1: React.FC = () => (
  <Camera><Bg />
    <div style={{position: 'absolute', top: 560, left: 0, right: 0, textAlign: 'center'}}>
      <div style={{fontFamily: 'Anton, sans-serif', fontSize: 300, lineHeight: 1, color: '#F5F5F2'}}>
        <Counter to={65} at={0} />
      </div>
      <div style={{fontFamily: 'JetBrains Mono, monospace', fontSize: 34, color: BLUE, letterSpacing: 3}}>INTELLIGENCE INDEX</div>
    </div>
    <Shot src="aa-index.png" at={1.4} top={980} width={900} />
    <Footer text="ARTIFICIAL ANALYSIS · NOV 2026" /><Watermark />
  </Camera>
);

const S2: React.FC = () => (
  <Camera><Bg light />
    <Shot src="aa-index.png" at={0.4} top={620} width={940} />
    <div style={{position: 'absolute', top: 1480, left: 0, right: 0, textAlign: 'center',
      fontFamily: 'Anton, sans-serif', fontSize: 72, color: INK}}>TOP OF THE CHART.</div>
    <Footer light text="ARTIFICIAL ANALYSIS INDEX V5.0.1" /><Watermark light />
  </Camera>
);

const S3: React.FC = () => (
  <Camera><Bg />
    <Shot src="aa-providers.png" at={0.8} top={540} width={960} />
    <div style={{position: 'absolute', top: 1420, left: 0, right: 0, textAlign: 'center',
      fontFamily: 'Anton, sans-serif', fontSize: 96, color: '#F5F5F2'}}>
      <Counter to={26.54} prefix="$" suffix=" / TASK" at={1.8} />
    </div>
    <Footer text="SOURCE · ARTIFICIAL ANALYSIS PROVIDER BENCHMARK" /><Watermark />
  </Camera>
);

const S4: React.FC = () => (
  <Camera><Bg light />
    <Shot src="carbon-model-card.png" at={0.6} top={560} width={960} />
    <Pop at={2.2} style={{position: 'absolute', top: 1420, left: 0, right: 0, textAlign: 'center'}}>
      <div style={{fontFamily: 'Anton, sans-serif', fontSize: 64, color: INK}}>LIMITED ACCESS AT LAUNCH</div>
    </Pop>
    <Footer light text="GOOGLE DEEPMIND · OCT 2026" /><Watermark light />
  </Camera>
);

const S5: React.FC = () => (
  <Camera><Bg />
    <Shot src="carbon-access.png" at={0.5} top={620} width={960} />
    <div style={{position: 'absolute', top: 1460, left: 0, right: 0, textAlign: 'center',
      fontFamily: 'Anton, sans-serif', fontSize: 70, color: '#F5F5F2'}}>RANKING IS NOT THE PRODUCT.</div>
    <Footer text="THE MODEL YOU CAN CALL" /><Watermark />
  </Camera>
);

const S6: React.FC = () => (
  <Camera><Bg />
    <div style={{position: 'absolute', top: 660, left: 80, right: 80, textAlign: 'center',
      fontFamily: 'Anton, sans-serif', fontSize: 84, lineHeight: 1.15, color: '#F5F5F2'}}>
      THE BEST MODEL IS THE ONE YOU CAN CALL.
    </div>
    <div style={{position: 'absolute', top: 1010, left: 100, right: 100, textAlign: 'center',
      fontFamily: 'Inter, sans-serif', fontSize: 46, color: GREY}}>everything else is a screenshot</div>
    <Footer text="FOLLOW FOR THE LAYER UNDERNEATH" /><Watermark />
  </Camera>
);

export const V3: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: BLACK}}>
    <FontFaces />
    <Sequence {...F(0, 3)}><S1 /></Sequence>
    <Sequence {...F(3, 12)}><S2 /></Sequence>
    <Sequence {...F(12, 25)}><S3 /></Sequence>
    <Sequence {...F(25, 38)}><S4 /></Sequence>
    <Sequence {...F(38, 50)}><S5 /></Sequence>
    <Sequence {...F(50, 58)}><S6 /></Sequence>
    {/* Captions sit above every shot, on global time, using Whisper word timings. */}
    <Captions />
  </AbsoluteFill>
);
