import React from 'react';
import { spring, useCurrentFrame, useVideoConfig, AbsoluteFill, interpolate } from 'remotion';
import { Ship } from 'lucide-react';
import { ShortsLayout } from '../../../components/shorts/ShortsLayout';
import { Subtitle } from '../../../components/shorts/Subtitle';

export const Scene3Savior: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	const entrance = spring({
		frame,
		fps,
		config: { damping: 12 },
	});

	const translateY = interpolate(entrance, [0, 1], [1000, 0]);

	return (
		<ShortsLayout backgroundColor="#1e40af">
			<div
				style={{
					display: 'flex',
					flexDirection: 'column',
					alignItems: 'center',
					transform: `translateY(${translateY}px)`,
				}}
			>
				<Ship size={500} color="white" />
				<div
					style={{
						marginTop: 60,
						fontSize: 150,
						fontWeight: '900',
						letterSpacing: '-5px',
					}}
				>
					DOCKER
				</div>
			</div>
			<Subtitle text="이제 도커(Docker)가 다 해결합니다." />
		</ShortsLayout>
	);
};
