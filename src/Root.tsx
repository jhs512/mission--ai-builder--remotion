import "./index.css";
import { Composition } from "remotion";
import { MyComposition as JavaConcurrencyThreadLocal } from "./videos/java/concurrency/001-threadlocal/Composition";
import { TOTAL_FRAMES as TL_FRAMES } from "./videos/java/concurrency/001-threadlocal/generated";
import { MyComposition as NetworkTcpIpOverview } from "./videos/network/tcp-ip/001-overview/Composition";
import { TOTAL_FRAMES as TCPIP_FRAMES } from "./videos/network/tcp-ip/001-overview/generated";
import { MyComposition as GitWorkflowBranchStrategy } from "./videos/git/workflow/001-branch-strategy/Composition";
import { TOTAL_FRAMES as GIT_BS_FRAMES } from "./videos/git/workflow/001-branch-strategy/generated";
import { CompositionShorts as ThreadLocalShorts } from "./videos/java/concurrency/001-threadlocal-shorts/CompositionShorts";
import { TOTAL_FRAMES as TL_SHORTS_FRAMES } from "./videos/java/concurrency/001-threadlocal/generated";
import { CompositionShorts as TcpIpShorts } from "./videos/network/tcp-ip/001-overview-shorts/CompositionShorts";
import { TOTAL_FRAMES as TCPIP_SHORTS_FRAMES } from "./videos/network/tcp-ip/001-overview/generated";
import { CompositionShorts as GitBranchShorts } from "./videos/git/workflow/001-branch-strategy-shorts/CompositionShorts";
import { TOTAL_FRAMES as GIT_BS_SHORTS_FRAMES } from "./videos/git/workflow/001-branch-strategy/generated";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="java-concurrency-threadlocal"
        component={JavaConcurrencyThreadLocal}
        durationInFrames={TL_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="network-tcp-ip-overview"
        component={NetworkTcpIpOverview}
        durationInFrames={TCPIP_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="git-workflow-branch-strategy"
        component={GitWorkflowBranchStrategy}
        durationInFrames={GIT_BS_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="java-concurrency-threadlocal-shorts"
        component={ThreadLocalShorts}
        durationInFrames={TL_SHORTS_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="network-tcp-ip-overview-shorts"
        component={TcpIpShorts}
        durationInFrames={TCPIP_SHORTS_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="git-workflow-branch-strategy-shorts"
        component={GitBranchShorts}
        durationInFrames={GIT_BS_SHORTS_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
