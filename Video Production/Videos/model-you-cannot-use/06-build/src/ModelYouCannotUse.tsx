import React from 'react';
import {AbsoluteFill, Sequence, interpolate, useCurrentFrame} from 'remotion';

const FONT = 'Arial, Helvetica, sans-serif';
const STAGE = '#0B0D10';
const WHITE = '#FFFFFF';
const BLUE = '#2E6BFF';
const MUTED = '#8A94A6';

const Stage: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{backgroundColor: STAGE, fontFamily: FONT, color: WHITE}}>
    {children}
  </AbsoluteFill>
);

const Watermark: React.FC = () => (
  <div
    style={{
      position: 'absolute',
      right: 56,
      bottom: 52,
      fontFamily: FONT,
      fontSize: 30,
      fontWeight: 700,
      color: 'rgba(255,255,255,0.6)',
    }}
  >
    @thewrapper.economy
  </div>
);

const pop = (frame: number, start: number, dur = 12) =>
  interpolate(frame, [start, start + dur], [0.86, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

const fade = (frame: number, start: number, dur = 14) =>
  interpolate(frame, [start, start + dur], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

const Caption: React.FC<{text: string; activeWord: number}> = ({text, activeWord}) => {
  const words = text.split(' ');
  return (
    <div
      style={{
        position: 'absolute',
        left: 90,
        right: 90,
        bottom: 250,
        display: 'flex',
        flexWrap: 'wrap',
        gap: '0 18px',
        justifyContent: 'center',
        fontSize: 52,
        fontWeight: 800,
        lineHeight: 1.25,
        textAlign: 'center',
      }}
    >
      {words.map((w, i) => (
        <span
          key={i}
          style={{
            border: i === activeWord ? `3px dotted ${BLUE}` : '3px solid transparent',
            borderRadius: 8,
            padding: '0 6px',
            background: i === activeWord ? 'rgba(46,107,255,0.18)' : 'transparent',
          }}
        >
          {w}
        </span>
      ))}
    </div>
  );
};

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Stage>
      <div
        style={{
          position: 'absolute',
          top: 620,
          left: 70,
          right: 70,
          textAlign: 'center',
          fontSize: 96,
          fontWeight: 800,
          lineHeight: 1.1,
          letterSpacing: -2,
        }}
      >
        <div style={{opacity: 1, transform: 'scale(1)'}}>NUMBER ONE IN THE WORLD.</div>
        <div
          style={{
            marginTop: 60,
            color: WHITE,
            opacity: fade(f, 38),
            transform: `scale(${pop(f, 38)})`,
          }}
        >
          YOU CANNOT USE IT.
        </div>
      </div>
      <Watermark />
    </Stage>
  );
};

const Leaderboard: React.FC = () => {
  const f = useCurrentFrame();
  const rows = ['MODEL A', 'MODEL B', 'MODEL C', 'MODEL D'];
  return (
    <Stage>
      <div style={{position: 'absolute', top: 300, left: 90, right: 90}}>
        <div style={{fontSize: 60, fontWeight: 800, opacity: fade(f, 0)}}>TOP OF THE CHART</div>
        <div style={{marginTop: 70, display: 'grid', gap: 24}}>
          {rows.map((r, i) => {
            const local = f - 30 - i * 18;
            const x = interpolate(local, [0, 20], [-80, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            const locked = i === 0 && f > 120;
            return (
              <div
                key={r}
                style={{
                  transform: `translateX(${x}px)`,
                  opacity: fade(f, 30 + i * 18),
                  border: `3px solid ${locked ? BLUE : '#3A4150'}`,
                  borderRadius: 18,
                  padding: '34px 40px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: 52,
                  fontWeight: 700,
                }}
              >
                <span>{r}</span>
                <span style={{color: locked ? BLUE : MUTED}}>{locked ? 'LOCKED' : 'OPEN'}</span>
              </div>
            );
          })}
        </div>
      </div>
      <Caption text="THEN YOU TRY TO CALL IT." activeWord={f > 150 ? 4 : f > 100 ? 3 : 0} />
      <Watermark />
    </Stage>
  );
};

const Price: React.FC = () => {
  const f = useCurrentFrame();
  const bar1 = interpolate(f, [40, 130], [0, 620], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const bar2 = interpolate(f, [40, 130], [0, 270], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const score = Math.round(interpolate(f, [40, 130], [0, 65], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  }));
  return (
    <Stage>
      <div style={{position: 'absolute', top: 240, left: 90, right: 90}}>
        <div style={{fontSize: 42, color: MUTED, fontWeight: 700, marginBottom: 20}}>ARTIFICIAL ANALYSIS INDEX</div>
        <div style={{marginTop: 40, display: 'flex', alignItems: 'flex-end', gap: 40, height: 700}}>
          <div style={{width: 300}}>
            <div style={{height: bar1, background: BLUE, borderRadius: '12px 12px 0 0'}} />
            <div style={{fontSize: 120, fontWeight: 800, marginTop: 20}}>{score}</div>
            <div style={{fontSize: 34, color: MUTED}}>FABLE 5.2</div>
          </div>
          <div style={{width: 300}}>
            <div style={{height: bar2, background: '#3A4150', borderRadius: '12px 12px 0 0'}} />
            <div style={{fontSize: 120, fontWeight: 800, marginTop: 20, color: MUTED}}>60</div>
            <div style={{fontSize: 34, color: MUTED}}>NEXT MODEL</div>
          </div>
        </div>
        <div
          style={{
            marginTop: 40,
            opacity: fade(f, 210),
            border: `3px solid ${BLUE}`,
            borderRadius: 18,
            padding: '30px 40px',
            fontSize: 76,
            fontWeight: 800,
            textAlign: 'center',
          }}
        >
          $26.54 / TASK
        </div>
      </div>
      <Caption
        text="THE MOST EXPENSIVE WIN ON THE CHART."
        activeWord={f > 260 ? 4 : f > 210 ? 2 : 0}
      />
      <Watermark />
    </Stage>
  );
};

const Access: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Stage>
      <div style={{position: 'absolute', top: 420, left: 90, right: 90}}>
        <div
          style={{
            display: 'inline-block',
            border: `3px solid ${BLUE}`,
            borderRadius: 10,
            padding: '10px 22px',
            fontSize: 34,
            fontWeight: 800,
            color: BLUE,
            opacity: fade(f, 0),
          }}
        >
          AT LAUNCH
        </div>
        <div style={{marginTop: 60, fontSize: 84, fontWeight: 800, opacity: fade(f, 20)}}>
          GEMINI 4 CARBON
        </div>
        <div style={{marginTop: 36, fontSize: 64, fontWeight: 700, opacity: fade(f, 60)}}>
          LIMITED ACCESS
        </div>
        <div style={{marginTop: 18, fontSize: 48, color: MUTED, opacity: fade(f, 100)}}>
          FAIRWIND PROGRAM
        </div>
      </div>
      <Caption text="THE BEST MODEL YOU COULD CALL WAS DIFFERENT." activeWord={f > 200 ? 6 : 0} />
      <Watermark />
    </Stage>
  );
};

const Point: React.FC = () => {
  const f = useCurrentFrame();
  const leftX = interpolate(f, [0, 25], [-500, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const rightX = interpolate(f, [15, 40], [500, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <Stage>
      <div style={{position: 'absolute', top: 520, left: 70, right: 70, display: 'flex', gap: 30}}>
        <div
          style={{
            flex: 1,
            transform: `translateX(${leftX}px)`,
            border: '3px solid #3A4150',
            borderRadius: 20,
            padding: '50px 30px',
            textAlign: 'center',
            minHeight: 420,
          }}
        >
          <div style={{fontSize: 40, color: MUTED}}>BENCHMARK NUMBER ONE</div>
          <div style={{fontSize: 76, fontWeight: 800, marginTop: 40}}>FABLE</div>
        </div>
        <div
          style={{
            flex: 1,
            transform: `translateX(${rightX}px)`,
            border: `3px solid ${BLUE}`,
            borderRadius: 20,
            padding: '50px 30px',
            textAlign: 'center',
            minHeight: 420,
          }}
        >
          <div style={{fontSize: 40, color: BLUE}}>USABLE NUMBER ONE</div>
          <div style={{fontSize: 76, fontWeight: 800, marginTop: 40}}>DIFFERENT</div>
        </div>
      </div>
      <Caption text="RANKING IS NOT THE PRODUCT." activeWord={f > 120 ? 1 : 0} />
      <Watermark />
    </Stage>
  );
};

const Closer: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Stage>
      <div
        style={{
          position: 'absolute',
          top: 700,
          left: 70,
          right: 70,
          textAlign: 'center',
          fontSize: 82,
          fontWeight: 800,
          lineHeight: 1.2,
          opacity: fade(f, 0),
        }}
      >
        THE BEST MODEL IS THE ONE YOU CAN CALL.
      </div>
      <div
        style={{
          position: 'absolute',
          top: 1000,
          left: 100,
          right: 100,
          textAlign: 'center',
          fontSize: 50,
          color: MUTED,
          opacity: fade(f, 80),
        }}
      >
        EVERYTHING ELSE IS A SCREENSHOT.
      </div>
      <Watermark />
    </Stage>
  );
};

export const ModelYouCannotUse: React.FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: STAGE}}>
      <Sequence from={0} durationInFrames={90}>
        <Hook />
      </Sequence>
      <Sequence from={90} durationInFrames={270}>
        <Leaderboard />
      </Sequence>
      <Sequence from={360} durationInFrames={390}>
        <Price />
      </Sequence>
      <Sequence from={750} durationInFrames={390}>
        <Access />
      </Sequence>
      <Sequence from={1140} durationInFrames={360}>
        <Point />
      </Sequence>
      <Sequence from={1500} durationInFrames={240}>
        <Closer />
      </Sequence>
    </AbsoluteFill>
  );
};
