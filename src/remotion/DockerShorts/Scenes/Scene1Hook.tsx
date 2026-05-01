import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { Laptop, Server, CheckCircle2, AlertCircle } from 'lucide-react';
import { ShortsLayout } from '../../../components/shorts/ShortsLayout';
import { Subtitle } from '../../../components/shorts/Subtitle';

export const Scene1Hook: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	// Timeline:
	// 0s - 1.5s: Laptop + Check (Working)
	// 1.5s - 3s: Switch to Server + Red Flash + Shake (Breaking)
	const isBreaking = frame > fps * 1.5;

	const laptopScale = spring({
		frame,
		fps,
		config: { damping: 10 },
	});

	const serverScale = spring({
		frame: frame - fps * 1.5,
		fps,
		config: { damping: 10 },
	});

	// Shake effect
	const shake = isBreaking
		? Math.sin(frame * 0.8) * 20 * interpolate(frame, [fps * 1.5, fps * 2.5], [1, 0], { extrapolateRight: 'clamp' })
		: 0;

	return (
		<ShortsLayout backgroundColor={isBreaking ? '#450a0a' : '#0f172a'}>
			<div
				style={{
					display: 'flex',
					flexDirection: 'column',
					alignItems: 'center',
					transform: `translateX(${shake}px)`,
				}}
			>
				{!isBreaking ? (
					<div style={{ transform: `scale(${laptopScale})`, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
						<Laptop size={400} color="#3b82f6" />
						<CheckCircle2
							size={120}
							color="#22c55e"
							style={{ position: 'absolute', top: -40, right: -40 }}
						/>
						<div style={{ marginTop: 40, fontSize: 60, fontWeight: 'bold' }}>내 컴에선 되는데?</div>
					</div>
				) : (
					<div style={{ transform: `scale(${serverScale})`, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
						<Server size={400} color="#ef4444" />
						<AlertCircle
							size={120}
							color="#ef4444"
							style={{ position: 'absolute', top: -40, right: -40 }}
						/>
						<div style={{ marginTop: 40, fontSize: 80, fontWeight: '900', color: '#ef4444' }}>펑!</div>
					</div>
				)}
			</div>
			<Subtitle text="내 컴퓨터에선 되는데, 서버에선 펑!" />
		</ShortsLayout>
	);
};
