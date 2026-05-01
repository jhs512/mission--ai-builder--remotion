import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig, Img } from 'remotion';
import { ShortsLayout } from '../../../components/shorts/ShortsLayout';
import { Subtitle } from '../../../components/shorts/Subtitle';
import { Terminal } from '../../../components/shorts/Terminal';
import { LOGOS } from '../assets';

export const Scene4Container: React.FC = () => {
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
			{/* Top Indicator: Even Larger and Brighter */}
			<div style={{
				position: 'absolute',
				top: 130, 
				width: '100%',
				display: 'flex',
				flexDirection: 'column',
				alignItems: 'center',
				opacity: interpolate(frame, [0, 15], [0, 1]),
				zIndex: 10
			}}>
				<Img src={LOGOS.DOCKER} style={{ width: 220, filter: 'drop-shadow(0 0 40px #0369a1)' }} />
				<div style={{
					marginTop: 20,
					fontSize: 55, 
					fontWeight: '900',
					color: '#38bdf8', 
					fontFamily: 'monospace',
					letterSpacing: 10,
                    textShadow: '0 0 30px rgba(56, 189, 248, 0.6)'
				}}>
					DOCKER RUNTIME
				</div>
			</div>

			<div style={{ display: 'flex', width: '100%', height: '80%', gap: 25, alignItems: 'center', transform: 'translateY(150px)', padding: '0 15px' }}>
				{/* LEFT: MY LOCAL inside DOCKER */}
				<div style={{ 
					flex: 1, 
					display: 'flex', 
					flexDirection: 'column', 
					alignItems: 'center', 
					justifyContent: 'center',
					border: '6px solid #38bdf8',
					borderRadius: '35px',
					backgroundColor: 'rgba(56, 189, 248, 0.15)',
					padding: '45px 10px',
					position: 'relative',
                    boxShadow: '0 0 50px rgba(56, 189, 248, 0.3)'
				}}>
					<div style={{ position: 'absolute', top: -30, backgroundColor: '#38bdf8', color: 'white', padding: '6px 35px', borderRadius: '10px', fontSize: 28, fontWeight: '900' }}>DOCKER</div>
					<div style={{ marginBottom: 35, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 15 }}>
						<Img src={LOGOS.MACOS} style={{ width: 110, filter: 'drop-shadow(0 0 20px rgba(255,255,255,0.1))' }} />
						<span style={{ fontSize: 32, fontWeight: '900', color: '#94a3b8' }}>MY LOCAL</span>
					</div>
					
					<div style={{ width: '100%', transform: `translateY(${interpolate(resultProgress, [0, 1], [0, -20])}px)` }}>
						<Terminal command="docker run app" typingSpeed={1} />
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
								RUNNING ✨
							</div>
						)}
					</div>
					{frame > showResult && <div style={{ fontSize: 100, marginTop: 30 }}>✅</div>}
				</div>

				{/* RIGHT: TEAMMATE LOCAL inside DOCKER */}
				<div style={{ 
					flex: 1, 
					display: 'flex', 
					flexDirection: 'column', 
					alignItems: 'center', 
					justifyContent: 'center',
					border: '6px solid #38bdf8',
					borderRadius: '35px',
					backgroundColor: 'rgba(56, 189, 248, 0.15)',
					padding: '45px 10px',
					position: 'relative',
                    boxShadow: '0 0 50px rgba(56, 189, 248, 0.3)'
				}}>
					<div style={{ position: 'absolute', top: -30, backgroundColor: '#38bdf8', color: 'white', padding: '6px 35px', borderRadius: '10px', fontSize: 28, fontWeight: '900' }}>DOCKER</div>
					<div style={{ marginBottom: 35, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 15 }}>
						<Img src={LOGOS.WINDOWS} style={{ width: 110, filter: 'drop-shadow(0 0 20px rgba(255,255,255,0.1))' }} />
						<span style={{ fontSize: 32, fontWeight: '900', color: '#94a3b8' }}>TEAMMATE</span>
					</div>

					<div style={{ width: '100%', transform: `translateY(${interpolate(resultProgress, [0, 1], [0, -20])}px)` }}>
						<Terminal command="docker run app" typingSpeed={1} />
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
								RUNNING ✨
							</div>
						)}
					</div>
					{frame > showResult && <div style={{ fontSize: 100, marginTop: 30 }}>✅</div>}
				</div>
			</div>

			<Subtitle text="이제 어디서든 똑같이 돌아가는 '컨테이너'가 됩니다." />
		</ShortsLayout>
	);
};
