import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FileText, Copy } from 'lucide-react';
import { ShortsLayout } from '../../../components/shorts/ShortsLayout';
import { Subtitle } from '../../../components/shorts/Subtitle';

export const Scene4Image: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	const scale = spring({
		frame,
		fps,
		config: { damping: 10 },
	});

	const rotate = interpolate(frame, [0, fps * 10], [0, 5]);

	return (
		<ShortsLayout backgroundColor="#1e293b">
			<div
				style={{
					display: 'flex',
					flexDirection: 'column',
					alignItems: 'center',
					transform: `scale(${scale}) rotate(${rotate}deg)`,
				}}
			>
				<div style={{ position: 'relative' }}>
					<FileText size={450} color="#38bdf8" />
					<Copy 
						size={150} 
						color="#38bdf8" 
						style={{ 
							position: 'absolute', 
							bottom: -20, 
							right: -20,
							opacity: interpolate(frame, [15, 30], [0, 1])
						}} 
					/>
				</div>
				<div
					style={{
						marginTop: 80,
						fontSize: 90,
						fontWeight: '900',
						color: '#38bdf8',
						textAlign: 'center'
					}}
				>
					IMAGE<br/>
					<span style={{ fontSize: 50, color: 'white', fontWeight: '500' }}>[ 환경 복사 설계도 ]</span>
				</div>
			</div>
			<Subtitle text="도커 이미지는 환경까지 통째로 복사하는 붕어빵 틀입니다." />
		</ShortsLayout>
	);
};
