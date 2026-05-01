import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig, Img } from 'remotion';
import { ShortsLayout } from '../../../components/shorts/ShortsLayout';
import { Subtitle } from '../../../components/shorts/Subtitle';
import { Terminal } from '../../../components/shorts/Terminal';
import { LOGOS } from '../assets';

export const Scene6Compose: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	const isUp = frame > fps * 3;
	const entrance = spring({
		frame,
		fps,
		config: { damping: 12 },
	});

	return (
		<ShortsLayout backgroundColor="#020617">
			<div style={{ position: 'absolute', top: 150, width: '100%', display: 'flex', justifyContent: 'center' }}>
				<Terminal command="docker-compose up" typingSpeed={1} />
			</div>

			<div style={{ position: 'relative', width: '100%', height: 600, marginTop: 450, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
				
				{/* Large Docker Box wrapping all services - Positioned for seamless transition */}
				<div style={{
					width: '95%',
					height: '450px',
					border: '8px solid #0369a1',
					borderRadius: '30px',
					backgroundColor: 'rgba(3, 105, 161, 0.1)',
					display: 'flex',
					justifyContent: 'space-around',
					alignItems: 'center',
					position: 'relative',
					padding: '20px',
					transform: `scale(${entrance}) translateY(-100px)`,
					boxShadow: isUp ? '0 0 70px rgba(3, 105, 161, 0.5)' : 'none'
				}}>
					<div style={{
						position: 'absolute',
						top: -30,
						left: 40,
						backgroundColor: '#0369a1',
						color: 'white',
						padding: '5px 30px',
						borderRadius: '10px',
						fontSize: 30,
						fontWeight: '900',
						fontFamily: 'monospace'
					}}>
						DOCKER NETWORK
					</div>

					{/* Left: MySQL */}
					<div style={{ 
						width: 250, height: 300, 
						backgroundColor: isUp ? 'rgba(34, 197, 94, 0.2)' : 'rgba(255,255,255,0.05)', 
						borderRadius: '20px', 
						display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20,
						border: isUp ? '4px solid #22c55e' : '4px solid #334155',
						transition: 'all 0.3s'
					}}>
						<Img src={LOGOS.MYSQL} style={{ width: 120 }} />
						<div style={{ fontSize: 30, fontWeight: 'bold', color: isUp ? '#22c55e' : '#64748b' }}>DB</div>
					</div>

					{/* Center: Spring Boot */}
					<div style={{ 
						width: 300, height: 350, 
						backgroundColor: isUp ? 'rgba(34, 197, 94, 0.3)' : 'rgba(255,255,255,0.05)', 
						borderRadius: '20px', 
						display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20,
						border: isUp ? '6px solid #22c55e' : '6px solid #334155',
						boxShadow: isUp ? '0 0 50px #22c55e' : 'none',
						transition: 'all 0.3s',
						transform: isUp ? 'scale(1.1)' : 'scale(1)'
					}}>
						<Img src={LOGOS.SPRINGBOOT} style={{ width: 150 }} />
						<div style={{ fontSize: 35, fontWeight: '900', color: isUp ? '#22c55e' : '#64748b' }}>SPRING</div>
					</div>

					{/* Right: Redis */}
					<div style={{ 
						width: 250, height: 300, 
						backgroundColor: isUp ? 'rgba(34, 197, 94, 0.2)' : 'rgba(255,255,255,0.05)', 
						borderRadius: '20px', 
						display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20,
						border: isUp ? '4px solid #22c55e' : '4px solid #334155',
						transition: 'all 0.3s'
					}}>
						<Img src={LOGOS.REDIS} style={{ width: 120 }} />
						<div style={{ fontSize: 30, fontWeight: 'bold', color: isUp ? '#22c55e' : '#64748b' }}>CACHE</div>
					</div>
				</div>
			</div>

			<Subtitle text="명령어 한 줄이면 시스템 전체가 켜집니다." />
		</ShortsLayout>
	);
};
