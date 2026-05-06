import { AbsoluteFill, Audio, staticFile } from "remotion";
import { TransitionSeries, linearTiming, springTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";

import { TitleScene }    from "./scenes/TitleScene";
import { ProblemScene }  from "./scenes/ProblemScene";
import { ConceptScene }  from "./scenes/ConceptScene";
import { CodeScene }     from "./scenes/CodeScene";
import { UsecasesScene } from "./scenes/UsecasesScene";
import { WarningScene }  from "./scenes/WarningScene";
import { OutroScene }    from "./scenes/OutroScene";

import { CONTENT } from "../001-threadlocal/content";
import { TIMING }  from "../001-threadlocal/generated";

const T = 15;
const AUDIO = (name: string) => staticFile(`audio/java/concurrency/001-threadlocal/${name}.wav`);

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

        <TransitionSeries.Sequence durationInFrames={TIMING.concept}>
          <ConceptScene />
          <Audio src={AUDIO("concept")} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />

        <TransitionSeries.Sequence durationInFrames={TIMING.code}>
          <CodeScene />
          <Audio src={AUDIO("code")} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={springTiming({ config: { damping: 200 }, durationInFrames: T })} />

        <TransitionSeries.Sequence durationInFrames={TIMING.usecases}>
          <UsecasesScene />
          <Audio src={AUDIO("usecases")} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />

        <TransitionSeries.Sequence durationInFrames={TIMING.warning}>
          <WarningScene />
          <Audio src={AUDIO("warning")} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={springTiming({ config: { damping: 200 }, durationInFrames: T })} />

        <TransitionSeries.Sequence durationInFrames={TIMING.outro}>
          <OutroScene />
          <Audio src={AUDIO("outro")} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
