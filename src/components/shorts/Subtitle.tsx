import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

export const Subtitle: React.FC<{
	text: string;
}> = ({ text }) => {
	const frame = useCurrentFrame();
	const opacity = interpolate(frame, [0, 5], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	return (
		<div
			style={{
				position: 'absolute',
				bottom: 120, // Slightly lowered
				width: '100%',
				textAlign: 'center',
				padding: '0 60px',
				fontSize: '75px', // Slightly larger to compensate for no background
				fontWeight: '900',
				color: 'white',
				opacity,
				lineHeight: 1.1,
				zIndex: 100,
				fontFamily: 'Pretendard, system-ui, sans-serif',
				// High-end motion graphics stroke/shadow style
				textShadow: `
					-2px -2px 0 #000,  
					 2px -2px 0 #000,
					-2px  2px 0 #000,
					 2px  2px 0 #000,
					 0px 5px 15px rgba(0,0,0,0.8),
					 0px 10px 30px rgba(0,0,0,0.4)
				`,
			}}
		>
			{text}
		</div>
	);
};
