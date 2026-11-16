import React from 'react';
import {Composition} from 'remotion';
import {ModelYouCannotUseV2} from './ModelYouCannotUseV2';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="ModelYouCannotUse"
      component={ModelYouCannotUseV2}
      durationInFrames={1740}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
