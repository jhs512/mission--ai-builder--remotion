import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig, Img } from 'remotion';
import { ShortsLayout } from '../../../components/shorts/ShortsLayout';
import { Subtitle } from '../../../components/shorts/Subtitle';
import { LOGOS } from '../assets';

export const Scene5Hub: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	const logos = [
		{ src: LOGOS.MYSQL, delay: 0 },
		{ src: LOGOS.REDIS, delay: 20 },
		{ src: LOGOS.NGINX, delay: 40 },
	];

	return (
		<ShortsLayout backgroundColor="#0f172a">
			<div
				style={{
					fontSize: 100,
					fontWeight: '900',
					color: '#38bdf8',
					marginBottom: 100,
					opacity: interpolate(frame, [0, 10], [0, 1]),
				}}
			>
				DOCKER HUB
			</div>

			<div style={{ display: 'flex', flexDirection: 'column', gap: 40, alignItems: 'center' }}>
				{logos.map((logo, i) => {
					const drop = spring({
						frame: frame - logo.delay,
						fps,
						config: { damping: 12 },
					});
					const translateY = interpolate(drop, [0, 1], [-1000, 0]);
					return (
						<div
							key={i}
							style={{
								transform: `translateY(${translateY}px)`,
								backgroundColor: 'white',
								padding: '20px',
								borderRadius: '20px',
								boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
								display: 'flex',
								alignItems: 'center',
								gap: '30px',
								width: '80%'
							}}
						>
							<Img src={logo.src} style={{ width: 120 }} />
							<div style={{ color: '#333', fontSize: 60, fontWeight: 'bold' }}>
								{logo.src.split('/').pop()?.split('-')[0].toUpperCase()}
							</div>
						</div>
					);
				})}
			</div>

			<Subtitle text="DB나 서버요? 남이 만든 걸 레고처럼 쓰세요." />
		</ShortsLayout>
	);
};
