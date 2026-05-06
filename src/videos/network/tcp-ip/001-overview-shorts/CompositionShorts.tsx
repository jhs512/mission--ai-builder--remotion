import { AbsoluteFill, Audio, staticFile } from "remotion";
import { TransitionSeries, linearTiming, springTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";

import { TitleScene }     from "./scenes/TitleScene";
import { ProblemScene }   from "./scenes/ProblemScene";
import { LayersScene }    from "./scenes/LayersScene";
import { HandshakeScene } from "./scenes/HandshakeScene";
import { CardListScene }  from "../../../../shared/scenes/CardListScene";
import { OutroScene }     from "../../../../shared/scenes/OutroScene";

import { CONTENT } from "../001-overview/content";
import { TIMING }  from "../001-overview/generated";

const T = 15;
const AUDIO = (name: string) => staticFile(`audio/network/tcp-ip/001-overview/${name}.wav`);

export const CompositionShorts: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: "#0f1117" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={TIMING.title}>
          <TitleScene {...CONTENT.scenes.title} />
          <Audio src={AUDIO("title")} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />

        <TransitionSeries.Sequence durationInFrames={TIMING.problem}>
          <ProblemScene />
          <Audio src={AUDIO("problem")} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={springTiming({ config: { damping: 200 }, durationInFrames: T })} />

        <TransitionSeries.Sequence durationInFrames={TIMING.layers}>
          <LayersScene />
          <Audio src={AUDIO("layers")} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />

        <TransitionSeries.Sequence durationInFrames={TIMING.handshake}>
          <HandshakeScene />
          <Audio src={AUDIO("handshake")} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={springTiming({ config: { damping: 200 }, durationInFrames: T })} />

        <TransitionSeries.Sequence durationInFrames={TIMING.features}>
          <CardListScene {...CONTENT.scenes.features} />
          <Audio src={AUDIO("features")} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />

        <TransitionSeries.Sequence durationInFrames={TIMING.compare}>
          <CardListScene {...CONTENT.scenes.compare} />
          <Audio src={AUDIO("compare")} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={springTiming({ config: { damping: 200 }, durationInFrames: T })} />

        <TransitionSeries.Sequence durationInFrames={TIMING.outro}>
          <OutroScene {...CONTENT.scenes.outro} />
          <Audio src={AUDIO("outro")} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
