import React from 'react';
import { AbsoluteFill } from 'remotion';

export const ShortsLayout: React.FC<{
	children: React.ReactNode;
	backgroundColor?: string;
}> = ({ children, backgroundColor = '#0f172a' }) => {
	return (
		<AbsoluteFill
			style={{
				backgroundColor,
				color: 'white',
				fontFamily: 'Inter, system-ui, sans-serif',
				display: 'flex',
				flexDirection: 'column',
				alignItems: 'center',
				justifyContent: 'center',
				padding: '80px',
			}}
		>
			{children}
		</AbsoluteFill>
	);
};
