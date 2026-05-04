import React from 'react';
import { Composition } from 'remotion';
import { DataModelingKOR001, TOTAL_FRAMES } from './compositions/001-Data-Modeling/KOR/001-DataModeling';
import { WIDTH, HEIGHT } from './compositions/001-Data-Modeling/KOR/config';
import { FPS } from './config';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="001-KOR-001"
      component={DataModelingKOR001}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  </>
);
