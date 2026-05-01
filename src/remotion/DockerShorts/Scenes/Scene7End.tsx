import React from 'react';
import { spring, useCurrentFrame, useVideoConfig, Img, interpolate, AbsoluteFill } from 'remotion';
import { LOGOS } from '../assets';

export const Scene7End: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps, durationInFrames } = useVideoConfig();

	// Floating animation for Docker Whale
	const float = Math.sin(frame / 20) * 15;

	// Spring entrance for text
	const ctaEntrance = spring({
		frame: frame - 10,
		fps,
		config: { damping: 10, stiffness: 100 },
	});

	// Zoom-in and Fade-out effect at the very end
	const zoom = interpolate(frame, [durationInFrames - 30, durationInFrames], [1, 1.2], {
		extrapolateLeft: 'clamp',
	});
	const opacity = interpolate(frame, [durationInFrames - 20, durationInFrames - 5], [1, 0], {
		extrapolateLeft: 'clamp',
	});

	return (
		<AbsoluteFill style={{ 
			backgroundColor: '#05070a', 
			display: 'flex', 
			flexDirection: 'column', 
			alignItems: 'center', 
			justifyContent: 'center',
			opacity,
			transform: `scale(${zoom})`
		}}>
			{/* Radial Blue Glow Background */}
			<div style={{
				position: 'absolute',
				width: '100%',
				height: '100%',
				background: 'radial-gradient(circle, rgba(3, 105, 161, 0.2) 0%, transparent 70%)',
				zIndex: 0
			}} />

			<div style={{ zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
				{/* Floating Docker Logo */}
				<div style={{ transform: `translateY(${float}px)` }}>
					<Img src={LOGOS.DOCKER} style={{ width: 400, filter: 'drop-shadow(0 0 40px rgba(56, 189, 248, 0.3))' }} />
				</div>

				{/* High-end Neon Typography */}
				<div style={{
					marginTop: 100,
					fontSize: 80,
					fontWeight: '900',
					color: 'white',
					fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
					textShadow: '0 0 20px rgba(56, 189, 248, 0.8), 0 0 40px rgba(56, 189, 248, 0.4)',
					transform: `scale(${ctaEntrance})`,
					opacity: ctaEntrance,
					letterSpacing: '-2px'
				}}>
					지금 시작하세요!
				</div>
			</div>
		</AbsoluteFill>
	);
};
