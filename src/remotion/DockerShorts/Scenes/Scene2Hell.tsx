import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { ShortsLayout } from '../../../components/shorts/ShortsLayout';
import { Subtitle } from '../../../components/shorts/Subtitle';

export const Scene2Hell: React.FC = () => {
	const frame = useCurrentFrame();

	return (
		<ShortsLayout backgroundColor="#000">
			{/* Rapid Error Logs */}
			<div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', overflow: 'hidden', opacity: 0.4 }}>
				{new Array(20).fill(0).map((_, i) => (
					<div 
						key={i} 
						style={{ 
							color: '#ef4444', 
							fontFamily: 'monospace', 
							fontSize: 30, 
							whiteSpace: 'nowrap',
							transform: `translateY(${(frame * (i + 5)) % 2000}px)`
						}}
					>
						npm ERR! code ERESOLVE | Version Conflict: node_modules/react...
					</div>
				))}
			</div>

			{/* Giant Text */}
			<div
				style={{
					fontSize: 150,
					fontWeight: '900',
					color: '#ef4444',
					textAlign: 'center',
					zIndex: 10,
					textShadow: '0 0 50px rgba(239, 68, 68, 0.8)',
					transform: `scale(${interpolate(frame, [0, 10], [0.5, 1], { extrapolateRight: 'clamp' })})`,
				}}
			>
				VERSION<br />CONFLICT
			</div>

			<Subtitle text="지긋지긋한 환경 설정 지옥." />
		</ShortsLayout>
	);
};
