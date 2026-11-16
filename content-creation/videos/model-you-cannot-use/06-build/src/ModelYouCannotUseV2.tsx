import React from 'react';
import {AbsoluteFill, Sequence, interpolate, useCurrentFrame} from 'remotion';

// V2: account signature style from own-style.md §3a (v20 @speedy_devv AI explainer grammar).
// Nav: kinetic top captions, word chips + curved arcs, one 3D hero device with output strip,
// rolling mono counters, black/white stage flips, persistent source footer, one accent.

const SANS = 'Arial, Helvetica, sans-serif';
const MONO = 'Consolas, "Courier New", monospace';
const SERIF = 'Georgia, serif';
const BLACK = '#0B0D10';
const WHITE = '#FFFFFF';
const BLUE = '#2E6BFF';
const GREY = '#8A94A6';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const rise = (f: number, s: number, d = 14) => interpolate(f, [s, s + d], [0, 1], clamp);
const slide = (f: number, s: number, from = -60, d = 18) =>
  interpolate(f, [s, s + d], [from, 0], clamp);

const Stage: React.FC<{light?: boolean; children: React.ReactNode}> = ({light, children}) => (
  <AbsoluteFill style={{backgroundColor: light ? WHITE : BLACK, color: light ? BLACK : WHITE, fontFamily: SANS}}>
    {children}
  </AbsoluteFill>
);

const Watermark: React.FC<{light?: boolean}> = ({light}) => (
  <div style={{position: 'absolute', right: 54, bottom: 46, fontFamily: MONO, fontSize: 28,
    fontWeight: 700, color: light ? 'rgba(11,13,16,0.55)' : 'rgba(255,255,255,0.6)'}}>
    @thewrapper.economy
  </div>
);

const SourceFooter: React.FC<{light?: boolean; text: string}> = ({light, text}) => (
  <div style={{position: 'absolute', left: 70, bottom: 46, fontFamily: MONO, fontSize: 27,
    letterSpacing: 1, color: light ? 'rgba(11,13,16,0.65)' : 'rgba(255,255,255,0.65)'}}>
    {text}
  </div>
);

const Caption: React.FC<{text: string; active: number; light?: boolean}> = ({text, active, light}) => {
  const words = text.split(' ');
  return (
    <div style={{position: 'absolute', top: 260, left: 70, right: 70, display: 'flex', flexWrap: 'wrap',
      gap: '0 16px', justifyContent: 'center', fontSize: 60, fontWeight: 800, lineHeight: 1.2, textAlign: 'center'}}>
      {words.map((w, i) => (
        <span key={i} style={{border: i === active ? `3px dotted ${BLUE}` : '3px solid transparent',
          borderRadius: 8, padding: '0 6px', background: i === active ? 'rgba(46,107,255,0.16)' : 'transparent'}}>
          {w}
        </span>
      ))}
    </div>
  );
};

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const n = Math.round(interpolate(f, [0, 70], [0, 65], clamp));
  return (
    <Stage>
      <div style={{position: 'absolute', top: 470, left: 0, right: 0, textAlign: 'center'}}>
        <div style={{fontFamily: MONO, fontSize: 260, fontWeight: 700, letterSpacing: -8, lineHeight: 1}}>{n}</div>
        <div style={{fontFamily: MONO, fontSize: 34, color: BLUE, letterSpacing: 3, marginTop: 10}}>INTELLIGENCE INDEX</div>
      </div>
      <Caption text="NUMBER ONE IN THE WORLD." active={f > 40 ? 2 : 0} />
      <div style={{position: 'absolute', top: 1140, left: 70, right: 70, textAlign: 'center', fontSize: 76,
        fontWeight: 800, opacity: rise(f, 45)}}>YOU CANNOT USE IT.</div>
      <SourceFooter text="ARTIFICIAL ANALYSIS · NOV 2026" />
      <Watermark />
    </Stage>
  );
};

const Chips: React.FC = () => {
  const f = useCurrentFrame();
  const chips = [
    {label: 'FABLE', w: 300, y: 520, color: BLUE},
    {label: 'CARBON', w: 250, y: 760, color: '#7A5AF8'},
    {label: 'NEXT', w: 200, y: 1000, color: GREY},
  ];
  return (
    <Stage light>
      <Caption text="TOP OF THE CHART. THEN THE GATE." active={f > 120 ? 4 : f > 60 ? 2 : 0} light />
      <svg width={1080} height={1920} style={{position: 'absolute', top: 0, left: 0}}>
        <path d="M 540 600 Q 830 700 540 820" stroke={BLUE} strokeWidth={14} fill="none" opacity={rise(f, 60)} />
        <path d="M 540 820 Q 300 920 540 1060" stroke={GREY} strokeWidth={6} fill="none" opacity={rise(f, 100)} />
      </svg>
      {chips.map((c, i) => (
        <div key={c.label} style={{position: 'absolute', left: 540 - c.w / 2 + slide(f, 30 + i * 20), top: c.y,
          width: c.w, padding: '26px 10px', textAlign: 'center', border: `4px solid ${c.color}`,
          borderRadius: 14, fontFamily: MONO, fontSize: 46, fontWeight: 700, color: c.color,
          opacity: rise(f, 30 + i * 20)}}>{c.label}</div>
      ))}
      <div style={{position: 'absolute', left: 90, bottom: 190, fontFamily: MONO, fontSize: 30, color: '#3A4150'}}>
        LEGEND · THICKER ARC = MORE IMPORTANT
      </div>
      <SourceFooter light text="ARTIFICIAL ANALYSIS INDEX V5.0.1" />
      <Watermark light />
    </Stage>
  );
};

const Device: React.FC = () => {
  const f = useCurrentFrame();
  const cost = interpolate(f, [60, 220], [0, 26.54], clamp);
  const h1 = interpolate(f, [40, 140], [0, 520], clamp);
  const h2 = interpolate(f, [40, 140], [0, 430], clamp);
  return (
    <Stage>
      <Caption text="IT COSTS TWENTY SIX DOLLARS PER TASK." active={f > 200 ? 3 : f > 140 ? 2 : 0} />
      <div style={{position: 'absolute', top: 560, left: 90, right: 90, display: 'flex', alignItems: 'flex-end', gap: 60, height: 560}}>
        <div style={{width: 300}}>
          <div style={{height: h1, background: BLUE, borderRadius: '14px 14px 0 0'}} />
          <div style={{fontFamily: MONO, fontSize: 92, fontWeight: 700, marginTop: 16}}>65</div>
          <div style={{fontFamily: MONO, fontSize: 28, color: GREY, marginTop: 6}}>FABLE</div>
        </div>
        <div style={{width: 300}}>
          <div style={{height: h2, background: '#3A4150', borderRadius: '14px 14px 0 0'}} />
          <div style={{fontFamily: MONO, fontSize: 92, fontWeight: 700, marginTop: 16, color: GREY}}>60</div>
          <div style={{fontFamily: MONO, fontSize: 28, color: GREY, marginTop: 6}}>NEXT</div>
        </div>
      </div>
      {/* the one 3D hero device, drawn in code, with its output strip beneath */}
      <div style={{position: 'absolute', top: 1230, left: 180, width: 720, height: 180,
        border: `4px solid ${BLUE}`, borderRadius: 18, transform: 'perspective(700px) rotateX(12deg)',
        background: 'linear-gradient(180deg, rgba(46,107,255,0.18), rgba(46,107,255,0.02))',
        display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: rise(f, 210)}}>
        <div style={{fontFamily: MONO, fontSize: 54, fontWeight: 700}}>${cost.toFixed(2)} / TASK</div>
      </div>
      <div style={{position: 'absolute', left: 180, top: 1420, fontFamily: SERIF, fontStyle: 'italic', fontSize: 34, color: GREY}}>
        …is to practice
      </div>
      <SourceFooter text="SOURCES · ARTIFICIAL ANALYSIS" />
      <Watermark />
    </Stage>
  );
};

const Access: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Stage light>
      <Caption text="AT LAUNCH, ACCESS WAS LIMITED." active={f > 140 ? 3 : 0} light />
      <div style={{position: 'absolute', top: 620, left: 90, right: 90}}>
        <div style={{display: 'inline-block', fontFamily: MONO, fontSize: 34, fontWeight: 700, color: BLUE,
          border: `3px solid ${BLUE}`, borderRadius: 8, padding: '10px 22px', opacity: rise(f, 10)}}>AT LAUNCH</div>
        <div style={{marginTop: 50, fontFamily: 'Arial Black, Arial, sans-serif', fontSize: 78, fontWeight: 900,
          opacity: rise(f, 35)}}>GEMINI 4 CARBON</div>
        <div style={{marginTop: 30, fontFamily: MONO, fontSize: 64, fontWeight: 700, opacity: rise(f, 80)}}>LIMITED ACCESS</div>
        <div style={{marginTop: 16, fontFamily: SERIF, fontStyle: 'italic', fontSize: 44, color: '#3A4150', opacity: rise(f, 130)}}>
          the Fairwind program
        </div>
      </div>
      <SourceFooter light text="GOOGLE DEEPMIND · OCT 2026" />
      <Watermark light />
    </Stage>
  );
};

const Verdict: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Stage>
      <Caption text="RANKING IS NOT THE PRODUCT." active={f > 90 ? 1 : 0} />
      <div style={{position: 'absolute', top: 640, left: 70, right: 70, display: 'flex', gap: 28}}>
        <div style={{flex: 1, border: '3px solid #3A4150', borderRadius: 16, padding: '40px 24px', minHeight: 360,
          transform: `translateX(${slide(f, 0, -400)}px)`}}>
          <div style={{fontFamily: MONO, fontSize: 30, color: GREY}}>BENCHMARK #1</div>
          <div style={{fontFamily: 'Arial Black, Arial', fontSize: 64, marginTop: 30}}>FABLE</div>
        </div>
        <div style={{flex: 1, border: `3px solid ${BLUE}`, borderRadius: 16, padding: '40px 24px', minHeight: 360,
          transform: `translateX(${slide(f, 20, 400)}px)`}}>
          <div style={{fontFamily: MONO, fontSize: 30, color: BLUE}}>USABLE #1</div>
          <div style={{fontFamily: 'Arial Black, Arial', fontSize: 64, marginTop: 30}}>DIFFERENT</div>
        </div>
      </div>
      <SourceFooter text="THE MODEL YOU CAN CALL" />
      <Watermark />
    </Stage>
  );
};

const Closer: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Stage>
      <div style={{position: 'absolute', top: 680, left: 80, right: 80, textAlign: 'center',
        fontFamily: 'Arial Black, Arial', fontSize: 78, lineHeight: 1.15, opacity: rise(f, 0)}}>
        THE BEST MODEL IS THE ONE YOU CAN CALL.
      </div>
      <div style={{position: 'absolute', top: 1010, left: 100, right: 100, textAlign: 'center',
        fontFamily: SERIF, fontStyle: 'italic', fontSize: 50, color: GREY, opacity: rise(f, 90)}}>
        everything else is a screenshot
      </div>
      <SourceFooter text="FOLLOW FOR THE LAYER UNDERNEATH" />
      <Watermark />
    </Stage>
  );
};

export const ModelYouCannotUseV2: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: BLACK}}>
    <Sequence from={0} durationInFrames={90}><Hook /></Sequence>
    <Sequence from={90} durationInFrames={270}><Chips /></Sequence>
    <Sequence from={360} durationInFrames={390}><Device /></Sequence>
    <Sequence from={750} durationInFrames={390}><Access /></Sequence>
    <Sequence from={1140} durationInFrames={360}><Verdict /></Sequence>
    <Sequence from={1500} durationInFrames={240}><Closer /></Sequence>
  </AbsoluteFill>
);
