import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { Box, FileText } from 'lucide-react';
import { ShortsLayout } from '../../../components/shorts/ShortsLayout';
import { Subtitle } from '../../../components/shorts/Subtitle';

export const Scene5Container: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	const boxes = [0, 1, 2, 3];

	return (
		<ShortsLayout backgroundColor="#0f172a">
			<div
				style={{
					display: 'flex',
					flexDirection: 'column',
					alignItems: 'center',
					width: '100%',
				}}
			>
				{/* The Blueprint */}
				<FileText size={200} color="#38bdf8" style={{ marginBottom: 60 }} />

				{/* Produced Containers */}
				<div
					style={{
						display: 'grid',
						gridTemplateColumns: 'repeat(2, 1fr)',
						gap: 40,
					}}
				>
					{boxes.map((i) => {
						const scale = spring({
							frame: frame - i * 10,
							fps,
							config: { damping: 10 },
						});
						return (
							<div
								key={i}
								style={{
									transform: `scale(${scale})`,
									display: 'flex',
									flexDirection: 'column',
									alignItems: 'center',
								}}
							>
								<Box size={250} color="#22c55e" />
								<div style={{ marginTop: 10, fontSize: 30, color: '#22c55e', fontWeight: 'bold' }}>
									CONTAINER {i + 1}
								</div>
							</div>
						);
					})}
				</div>
			</div>
			<Subtitle text="이 틀로 찍어내면, 어디서든 똑같이 돌아가는 컨테이너가 되죠." />
		</ShortsLayout>
	);
};
