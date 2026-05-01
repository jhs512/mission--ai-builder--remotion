import { Composition } from "remotion";
import {
  DURATION_IN_FRAMES,
  VIDEO_FPS,
  VIDEO_HEIGHT,
  VIDEO_WIDTH,
} from "../../types/constants";
import { DockerShortsMain } from "./DockerShorts/DockerShortsMain";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="DockerShorts"
        component={DockerShortsMain}
        durationInFrames={963} // ~32s * 30fps
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
    </>
  );
};
