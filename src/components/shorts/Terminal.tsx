import React from 'react';
import { useCurrentFrame } from 'remotion';

export const Terminal: React.FC<{
	command: string;
	typingSpeed?: number;
}> = ({ command, typingSpeed = 2 }) => {
	const frame = useCurrentFrame();
	const charsToShow = Math.floor(frame / typingSpeed);
	const displayedCommand = command.slice(0, charsToShow);
	const showCursor = Math.floor(frame / 10) % 2 === 0;

	return (
		<div
			style={{
				backgroundColor: '#1e1e1e',
				color: '#f8f8f2',
				fontFamily: 'monospace',
				padding: '30px',
				borderRadius: '15px',
				fontSize: '40px',
				width: '90%',
				boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
				border: '1px solid #333',
			}}
		>
			<div style={{ display: 'flex', gap: '15px' }}>
				<div style={{ width: 15, height: 15, borderRadius: '50%', backgroundColor: '#ff5f56' }} />
				<div style={{ width: 15, height: 15, borderRadius: '50%', backgroundColor: '#ffbd2e' }} />
				<div style={{ width: 15, height: 15, borderRadius: '50%', backgroundColor: '#27c93f' }} />
			</div>
			<div style={{ marginTop: '25px', display: 'flex' }}>
				<span style={{ color: '#50fa7b', marginRight: '15px' }}>$</span>
				<span>
					{displayedCommand}
					{showCursor && <span style={{ backgroundColor: '#f8f8f2', marginLeft: '2px' }}>&nbsp;</span>}
				</span>
			</div>
		</div>
	);
};
