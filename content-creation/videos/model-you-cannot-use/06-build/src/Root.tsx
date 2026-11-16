import React from 'react';
import {Composition} from 'remotion';
import {V3} from './V3';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="ModelYouCannotUse"
      component={V3}
      durationInFrames={1740}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
