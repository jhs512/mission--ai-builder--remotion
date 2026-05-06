import { AbsoluteFill, Audio, staticFile } from "remotion";
import { TransitionSeries, linearTiming, springTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";

import { TitleScene }    from "../../../../shared/scenes/TitleScene";
import { RowListScene }  from "../../../../shared/scenes/RowListScene";
import { CardListScene } from "../../../../shared/scenes/CardListScene";
import { OutroScene }    from "../../../../shared/scenes/OutroScene";
import { GitFlowScene }    from "./scenes/GitFlowScene";
import { GithubFlowScene } from "./scenes/GithubFlowScene";

import { CONTENT } from "./content";
import { TIMING }  from "./generated";

const T = 15;
const AUDIO = (name: string) => staticFile(`audio/git/workflow/001-branch-strategy/${name}.wav`);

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
          <RowListScene {...CONTENT.scenes.problem} />
          <Audio src={AUDIO("problem")} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={springTiming({ config: { damping: 200 }, durationInFrames: T })} />

        <TransitionSeries.Sequence durationInFrames={TIMING.gitflow}>
          <GitFlowScene />
          <Audio src={AUDIO("gitflow")} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />

        <TransitionSeries.Sequence durationInFrames={TIMING.githubflow}>
          <GithubFlowScene />
          <Audio src={AUDIO("githubflow")} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={springTiming({ config: { damping: 200 }, durationInFrames: T })} />

        <TransitionSeries.Sequence durationInFrames={TIMING.comparison}>
          <CardListScene {...CONTENT.scenes.comparison} />
          <Audio src={AUDIO("comparison")} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />

        <TransitionSeries.Sequence durationInFrames={TIMING.outro}>
          <OutroScene {...CONTENT.scenes.outro} />
          <Audio src={AUDIO("outro")} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
