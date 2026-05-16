import React from 'react';
import {Composition} from 'remotion';
import {RtxMegaGeometryShort} from './RtxMegaGeometryShort';

export const Root: React.FC = () => {
	return (
		<Composition
			id="RtxMegaGeometryShort"
			component={RtxMegaGeometryShort}
			durationInFrames={1500}
			fps={30}
			width={1080}
			height={1920}
		/>
	);
};
