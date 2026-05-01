import React from 'react';
import { Series, Audio, staticFile } from 'remotion';
import { Scene1Problem } from './Scenes/Scene1Problem';
import { Scene3Image } from './Scenes/Scene3Image';
import { Scene4Container } from './Scenes/Scene4Container';
import { Scene5Clean } from './Scenes/Scene5Clean';
import { Scene6Compose } from './Scenes/Scene6Compose';
import { Scene7End } from './Scenes/Scene7End';

export const DockerShortsMain: React.FC = () => {
	return (
		<Series>
			<Series.Sequence durationInFrames={138}> {/* 4.6s */}
				<Audio src={staticFile("audio/s1.mp3")} />
				<Scene1Problem />
			</Series.Sequence>
			<Series.Sequence durationInFrames={224}> {/* 7.5s */}
				<Audio src={staticFile("audio/s3.mp3")} />
				<Scene3Image />
			</Series.Sequence>
			<Series.Sequence durationInFrames={146}> {/* 4.9s */}
				<Audio src={staticFile("audio/s4.mp3")} />
				<Scene4Container />
			</Series.Sequence>
			<Series.Sequence durationInFrames={222}> {/* 7.4s */}
				<Audio src={staticFile("audio/s5.mp3")} />
				<Scene5Clean />
			</Series.Sequence>
			<Series.Sequence durationInFrames={131}> {/* 4.4s */}
				<Audio src={staticFile("audio/s6.mp3")} />
				<Scene6Compose />
			</Series.Sequence>
			<Series.Sequence durationInFrames={102}> {/* 3.4s */}
				<Audio src={staticFile("audio/s7.mp3")} />
				<Scene7End />
			</Series.Sequence>
		</Series>
	);
};
