import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig, Img, AbsoluteFill } from 'remotion';
import { FileCode, FolderCog, Binary, Settings } from 'lucide-react';
import { ShortsLayout } from '../../../components/shorts/ShortsLayout';
import { Subtitle } from '../../../components/shorts/Subtitle';
import { Terminal } from '../../../components/shorts/Terminal';
import { LOGOS } from '../assets';

export const Scene3Image: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	// Timeline
	// 0 - 60f: Terminal typing
	// 60f - 120f: Merging
	// 120f - 180f: Result cube

	const mergeProgress = spring({
		frame: frame - 60,
		fps,
		config: { damping: 12, stiffness: 100 },
	});

	const isMerging = frame > 60;
	const isResult = frame > 130;

	const leftX = interpolate(mergeProgress, [0, 1], [-320, 0]);
	const rightX = interpolate(mergeProgress, [0, 1], [320, 0]);
	const scale = interpolate(mergeProgress, [0, 0.9, 1], [1, 1.2, 1]);

	return (
		<ShortsLayout backgroundColor="#020617">
			<div style={{ position: 'absolute', top: 150, width: '100%', display: 'flex', justifyContent: 'center' }}>
				<Terminal command="docker build -t my-app ." typingSpeed={1} />
			</div>

			<div style={{ position: 'relative', width: '100%', height: 800, display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: 300 }}>
				{!isResult ? (
					<>
						{/* Left Side: Spring Boot Logo (Code) */}
						<div style={{ transform: `translateX(${leftX}px)`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
							<Img src={LOGOS.SPRINGBOOT} style={{ width: 200 }} />
							<div style={{ fontSize: 35, fontWeight: 'bold', color: '#6db33f' }}>SPRING BOOT</div>
						</div>

						{/* Right Side: Ubuntu Logo (OS) */}
						<div style={{ transform: `translateX(${rightX}px)`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
							<Img src={LOGOS.UBUNTU} style={{ width: 200 }} />
							<div style={{ fontSize: 35, fontWeight: 'bold', color: '#E94302' }}>UBUNTU OS</div>
						</div>
					</>

				) : (
					/* The Result: Glowing Blue Docker Image Cube */
					<div 
						style={{ 
							width: 450, 
							height: 450, 
							backgroundColor: '#38bdf8', 
							borderRadius: '30px',
							display: 'flex',
							flexDirection: 'column',
							justifyContent: 'center',
							alignItems: 'center',
							boxShadow: '0 0 100px #38bdf8',
							transform: `scale(${spring({ frame: frame - 130, fps, config: { damping: 8 } })}) rotate(${interpolate(frame, [130, 180], [0, 15])}deg)`,
						}}
					>
						<Img src={LOGOS.DOCKER} style={{ width: 280 }} />
						<div style={{ fontSize: 60, fontWeight: '900', color: 'white', marginTop: 20 }}>IMAGE</div>
					</div>
				)}
			</div>

			<Subtitle text="정답은 도커입니다. 구동에 필요한 코드와 OS 환경을 하나로 압축하세요." />
		</ShortsLayout>
	);
};
