import React from "react";
import { Composition } from "remotion";
import { TcpIpShorts } from "./compositions/TcpIpShorts";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="TcpIpShorts"
        component={TcpIpShorts}
        durationInFrames={1489}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
