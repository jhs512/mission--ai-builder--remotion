import { AbsoluteFill, Audio, staticFile } from "remotion";
import { TransitionSeries, linearTiming, springTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";

import { TitleScene } from "../../../../shared/scenes/TitleScene";
import { CodeScene } from "../../../../shared/scenes/CodeScene";
import { CardListScene } from "../../../../shared/scenes/CardListScene";
import { RowListScene } from "../../../../shared/scenes/RowListScene";
import { OutroScene } from "../../../../shared/scenes/OutroScene";
import { ProblemScene } from "./scenes/ProblemScene";
import { ConceptScene } from "./scenes/ConceptScene";

import { CONTENT } from "./content";
import { TIMING } from "./generated";

const T = 15;
const AUDIO = (name: string) => staticFile(`audio/java/concurrency/001-threadlocal/${name}.wav`);

export const MyComposition: React.FC = () => {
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

        <TransitionSeries.Sequence durationInFrames={TIMING.concept}>
          <ConceptScene />
          <Audio src={AUDIO("concept")} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />

        <TransitionSeries.Sequence durationInFrames={TIMING.code}>
          <CodeScene {...CONTENT.scenes.code} />
          <Audio src={AUDIO("code")} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={springTiming({ config: { damping: 200 }, durationInFrames: T })} />

        <TransitionSeries.Sequence durationInFrames={TIMING.usecases}>
          <CardListScene {...CONTENT.scenes.usecases} />
          <Audio src={AUDIO("usecases")} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />

        <TransitionSeries.Sequence durationInFrames={TIMING.warning}>
          <RowListScene {...CONTENT.scenes.warning} />
          <Audio src={AUDIO("warning")} />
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
