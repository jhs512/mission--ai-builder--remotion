import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { XCircle } from 'lucide-react';
import { ShortsLayout } from '../../../components/shorts/ShortsLayout';
import { Subtitle } from '../../../components/shorts/Subtitle';

export const Scene2Problem: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	// Glitch shake effect
	const shakeX = Math.random() * 10 - 5;
	const shakeY = Math.random() * 10 - 5;

	return (
		<ShortsLayout backgroundColor="#111">
			<div
				style={{
					display: 'flex',
					flexDirection: 'column',
					alignItems: 'center',
					justifyContent: 'center',
					textAlign: 'center',
					transform: `translate(${shakeX}px, ${shakeY}px)`,
				}}
			>
				<div
					style={{
						fontSize: 120,
						fontWeight: '900',
						color: '#ef4444',
						lineHeight: 1,
						marginBottom: 40,
					}}
				>
					VERSION<br />CONFLICT
				</div>
                
				<div style={{ display: 'flex', gap: 20 }}>
					{[0, 1, 2].map((i) => (
						<XCircle 
                            key={i} 
                            size={100} 
                            color="#ef4444" 
                            style={{ 
                                opacity: interpolate(frame, [i * 5, i * 5 + 5], [0, 1]) 
                            }} 
                        />
					))}
				</div>

				<div 
                    style={{ 
                        marginTop: 60, 
                        fontSize: 50, 
                        color: '#94a3b8',
                        opacity: interpolate(frame, [10, 20], [0, 1])
                    }}
                >
					Node.js 14 vs 20...<br/>
                    OS mismatch...
				</div>
			</div>
			<Subtitle text="OS 다르고, 버전 꼬이고... 환경 설정 지옥이죠?" />
		</ShortsLayout>
	);
};
