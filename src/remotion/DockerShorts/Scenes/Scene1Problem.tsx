import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig, Img, AbsoluteFill } from 'remotion';
import { ShortsLayout } from '../../../components/shorts/ShortsLayout';
import { Subtitle } from '../../../components/shorts/Subtitle';
import { Terminal } from '../../../components/shorts/Terminal';
import { LOGOS } from '../assets';

export const Scene1Problem: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	// Sequence timings
	const showResult = 60; // 2 seconds in

	const resultProgress = spring({
		frame: frame - showResult,
		fps,
		config: { damping: 12 },
	});

	return (
		<ShortsLayout backgroundColor="#020617">
			<div style={{ display: 'flex', width: '100%', height: '80%', gap: 20, alignItems: 'center' }}>
				{/* LEFT: MY LOCAL (MAC) */}
				<div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
					<div style={{ marginBottom: 50, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
						<Img src={LOGOS.MACOS} style={{ width: 120, filter: 'drop-shadow(0 0 20px rgba(255,255,255,0.2))' }} />
						<span style={{ fontSize: 35, fontWeight: '900', color: '#94a3b8' }}>MY LOCAL</span>
					</div>
					
					<div style={{ width: '100%', transform: `translateY(${interpolate(resultProgress, [0, 1], [0, -30])}px)` }}>
						<Terminal command="./gradlew bootRun" typingSpeed={1} />
						{frame > showResult && (
							<div style={{ 
								marginTop: 15, 
								color: '#50fa7b', 
								fontFamily: 'monospace', 
								fontSize: 22,
								backgroundColor: 'rgba(80, 250, 123, 0.1)',
								padding: '12px',
								borderRadius: '8px',
								border: '2px solid #50fa7b',
                                textAlign: 'center'
							}}>
								SUCCESS ✨
							</div>
						)}
					</div>
					{frame > showResult && <div style={{ fontSize: 120, marginTop: 30 }}>✅</div>}
				</div>

				{/* Vertical Divider */}
				<div style={{ width: 6, backgroundColor: '#1e293b', height: '60%', borderRadius: 3 }} />

				{/* RIGHT: TEAMMATE LOCAL (WINDOWS) */}
				<div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
					<div style={{ marginBottom: 50, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
						<Img src={LOGOS.WINDOWS} style={{ width: 120, filter: 'drop-shadow(0 0 20px rgba(0,164,239,0.2))' }} />
						<span style={{ fontSize: 35, fontWeight: '900', color: '#94a3b8' }}>TEAMMATE</span>
					</div>

					<div style={{ width: '100%', transform: `translateY(${interpolate(resultProgress, [0, 1], [0, -30])}px)` }}>
						<Terminal command="./gradlew bootRun" typingSpeed={1} />
						{frame > showResult && (
							<div style={{ 
								marginTop: 15, 
								color: '#ff5555', 
								fontFamily: 'monospace', 
								fontSize: 22,
								backgroundColor: 'rgba(255, 85, 85, 0.1)',
								padding: '12px',
								borderRadius: '8px',
								border: '2px solid #ff5555',
                                textAlign: 'center',
                                transform: `translateX(${Math.sin(frame * 0.8) * 8}px)`
							}}>
								FAILED ❌
							</div>
						)}
					</div>
					{frame > showResult && <div style={{ fontSize: 120, marginTop: 30 }}>🚫</div>}
				</div>
			</div>

			<Subtitle text="내 환경에선 되는데 팀원 환경에선 안 된다고요?" />
		</ShortsLayout>
	);
};
