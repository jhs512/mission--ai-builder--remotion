import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { Ship, Heart } from 'lucide-react';
import { ShortsLayout } from '../../../components/shorts/ShortsLayout';
import { Subtitle } from '../../../components/shorts/Subtitle';

export const Scene6Conclusion: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps, durationInFrames } = useVideoConfig();

	const opacity = interpolate(
		frame,
		[durationInFrames - 30, durationInFrames - 10],
		[1, 0],
		{ extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
	);

	return (
		<ShortsLayout backgroundColor="#1e40af">
			<div
				style={{
					display: 'flex',
					flexDirection: 'column',
					alignItems: 'center',
					opacity,
				}}
			>
				<Ship size={300} color="white" />
				<div
					style={{
						marginTop: 40,
						fontSize: 90,
						fontWeight: '900',
						textAlign: 'center',
					}}
				>
					배포 끝,<br />
					개발 시작!
				</div>
                
				<div style={{ marginTop: 100, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
					<Heart size={150} color="#f43f5e" fill="#f43f5e" />
					<div style={{ marginTop: 20, fontSize: 50, fontWeight: 'bold' }}>구독하고 더 알아보기</div>
				</div>
			</div>
			<Subtitle text="이제 설정 말고 개발하세요. 배포 끝, 개발 시작!" />
		</ShortsLayout>
	);
};
