import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig, Img } from 'remotion';
import { Monitor } from 'lucide-react';
import { ShortsLayout } from '../../../components/shorts/ShortsLayout';
import { Subtitle } from '../../../components/shorts/Subtitle';
import { LOGOS } from '../assets';

export const Scene5Clean: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	const entrance = spring({
		frame,
		fps,
		config: { damping: 15 },
	});

	const float = Math.sin(frame / 15) * 15;

	return (
		<ShortsLayout backgroundColor="#020617">
			{/* Level 1: HOST OS */}
			<div style={{
				width: '90%',
				height: '70%',
				border: '10px solid #334155',
				borderRadius: '40px',
				backgroundColor: 'rgba(51, 65, 85, 0.1)',
				display: 'flex',
				flexDirection: 'column',
				alignItems: 'center',
				position: 'relative',
				padding: '30px',
				transform: `scale(${entrance}) translateY(-120px)`,
				overflow: 'hidden'
			}}>
				<div style={{
					alignSelf: 'flex-start',
					display: 'flex',
					alignItems: 'center',
					gap: 20,
					color: '#94a3b8',
					fontSize: 40,
					fontWeight: '900',
					fontFamily: 'monospace',
					marginBottom: 40
				}}>
					<Monitor size={50} /> HOST OS
				</div>

				<div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%', gap: 30 }}>
					
					{/* TOP: Normal Apps */}
					<div style={{ 
						height: '25%',
						border: '4px dashed #334155', 
						borderRadius: '25px', 
						padding: '20px',
						display: 'flex',
						flexDirection: 'column',
						gap: 10,
						alignItems: 'center',
                        justifyContent: 'center',
						position: 'relative'
					}}>
						<div style={{ 
							position: 'absolute',
							top: -25,
							left: 40,
							backgroundColor: '#334155',
							color: 'white',
							padding: '6px 25px',
							borderRadius: '8px',
							fontSize: 25,
							fontWeight: 'bold',
							fontFamily: 'monospace' 
						}}>
							LOCAL APPS
						</div>
						<div style={{ display: 'flex', gap: 40, alignItems: 'center', justifyContent: 'center' }}>
							<Img src={LOGOS.CHROME} style={{ width: 80 }} />
							<Img src={LOGOS.KAKAOTALK} style={{ width: 80 }} />
							<Img src={LOGOS.ZOOM} style={{ width: 80 }} />
							<Img src={LOGOS.SLACK} style={{ width: 80 }} />
							<Img src={LOGOS.NOTION} style={{ width: 80 }} />
						</div>
					</div>

					{/* THICKER LASER WALL DIVIDER */}
					<div style={{
						width: '100%',
						height: '8px',
						background: 'linear-gradient(90deg, transparent, #ef4444, #ef4444, transparent)',
						boxShadow: '0 0 25px #ef4444',
						borderRadius: '4px'
					}} />

					{/* BOTTOM: Docker & Container Hierarchy */}
					<div style={{ 
						height: '60%', 
						display: 'flex', 
						flexDirection: 'column', 
						alignItems: 'center',
						justifyContent: 'center',
						position: 'relative'
					}}>
						{/* Level 2: DOCKER ENGINE */}
						<div style={{
							width: '95%',
							height: '95%',
							border: '8px solid #0369a1',
							borderRadius: '30px',
							backgroundColor: 'rgba(3, 105, 161, 0.15)',
							position: 'relative',
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
							boxShadow: '0 0 50px rgba(3, 105, 161, 0.4)',
						}}>
							<div style={{
								position: 'absolute',
								top: -30,
								backgroundColor: '#0369a1',
								color: 'white',
								padding: '8px 40px',
								borderRadius: '10px',
								fontSize: 30,
								fontWeight: '900',
								fontFamily: 'monospace'
							}}>
								DOCKER
							</div>

							{/* Level 3: DISTINCT INDIVIDUAL CONTAINERS */}
							<div style={{
								width: '90%',
								height: '80%',
								transform: `translateY(${float}px)`,
								display: 'flex',
								justifyContent: 'center',
								alignItems: 'center',
								gap: 40,
							}}>
                                {/* MySQL Container Box */}
                                <div style={{ 
                                    width: 250, height: 300, 
                                    backgroundColor: 'rgba(56, 189, 248, 0.2)', 
                                    backdropFilter: 'blur(15px)',
                                    borderRadius: '20px', 
                                    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20,
                                    border: '3px solid #38bdf8',
                                    boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
                                    position: 'relative'
                                }}>
                                    <div style={{ position: 'absolute', top: -15, backgroundColor: '#38bdf8', color: 'white', padding: '2px 15px', borderRadius: '5px', fontSize: 30, fontWeight: 'bold' }}>MYSQL</div>
								    <Img src={LOGOS.MYSQL} style={{ width: 120 }} />
                                </div>

                                {/* Spring Container Box */}
                                <div style={{ 
                                    width: 250, height: 300, 
                                    backgroundColor: 'rgba(56, 189, 248, 0.2)', 
                                    backdropFilter: 'blur(15px)',
                                    borderRadius: '20px', 
                                    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20,
                                    border: '3px solid #38bdf8',
                                    boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
                                    position: 'relative'
                                }}>
                                    <div style={{ position: 'absolute', top: -15, backgroundColor: '#38bdf8', color: 'white', padding: '2px 15px', borderRadius: '5px', fontSize: 30, fontWeight: 'bold' }}>SPRING</div>
								    <Img src={LOGOS.SPRINGBOOT} style={{ width: 120 }} />
                                </div>
							</div>
						</div>
					</div>
				</div>
			</div>

			<Subtitle text="내 시스템은 건드리지 않습니다. 격리된 컨테이너 안에서만 실행하세요." />
		</ShortsLayout>
	);
};
