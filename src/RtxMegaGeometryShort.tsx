import React from 'react';
import {
	AbsoluteFill,
	Html5Audio,
	Sequence,
	interpolate,
	spring,
	staticFile,
	useCurrentFrame,
	useVideoConfig,
} from 'remotion';

const green = '#76ff03';
const green2 = '#00f5a0';
const white = '#f6fff7';
const dim = '#789485';
const panel = 'rgba(6, 14, 11, 0.78)';

const narration = [
	{
		from: 0,
		duration: 123,
		text: '진짜 디테일은 삼각형에서 나옵니다',
	},
	{
		from: 123,
		duration: 204,
		text: '실제 지오메트리로 표현하면 더 현실적이죠',
	},
	{
		from: 327,
		duration: 151,
		text: '레이 트레이싱은 계속 추적해야 합니다',
	},
	{
		from: 478,
		duration: 121,
		text: '그래서 등장한 기술, RTX Mega Geometry',
	},
	{
		from: 599,
		duration: 129,
		text: '삼각형을 클러스터 단위로 묶고,',
	},
	{
		from: 728,
		duration: 126,
		text: '레이 트레이싱용 구조를 더 빠르게 만듭니다',
	},
	{
		from: 854,
		duration: 150,
		text: 'GPU가 복잡한 장면을 더 똑똑하게 정리합니다',
	},
	{
		from: 1003,
		duration: 105,
		text: '더 많은 디테일을 실시간으로 처리합니다',
	},
	{
		from: 1108,
		duration: 178,
		text: 'Alan Wake 2: FPS 향상, VRAM 감소',
	},
	{
		from: 1286,
		duration: 82,
		text: 'RTX Mega Geometry는,',
	},
	{
		from: 1368,
		duration: 106,
		text: '그래픽 품질과 성능을 향상시키는 기술입니다',
	},
];

const triangles = Array.from({length: 64}, (_, i) => ({
	id: i,
	x: 70 + ((i * 137) % 940),
	y: 120 + ((i * 223) % 1540),
	size: 18 + ((i * 19) % 48),
	rot: (i * 47) % 360,
	delay: i % 18,
}));

const denseDots = Array.from({length: 180}, (_, i) => ({
	id: i,
	x: 130 + ((i * 61) % 820),
	y: 510 + ((i * 97) % 600),
	size: 4 + (i % 4),
}));

const clusterBoxes = Array.from({length: 18}, (_, i) => ({
	id: i,
	x: 82 + (i % 3) * 304,
	y: 420 + Math.floor(i / 3) * 176,
}));

const rayLines = Array.from({length: 22}, (_, i) => ({
	id: i,
	y: 330 + i * 55,
	angle: -26 + (i % 7) * 8,
}));

const clamp = (value: number, min = 0, max = 1) =>
	Math.min(max, Math.max(min, value));

const fade = (frame: number, start: number, end: number) =>
	interpolate(frame, [start, end], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

const sceneProgress = (frame: number, start: number, end: number) =>
	clamp((frame - start) / (end - start));

const typeStyle: React.CSSProperties = {
	fontFamily:
		'Inter, Pretendard, Noto Sans KR, Arial, Helvetica, sans-serif',
	color: white,
	letterSpacing: 0,
};

const Triangle: React.FC<{
	x: number;
	y: number;
	size: number;
	rotation: number;
	opacity?: number;
	color?: string;
}> = ({x, y, size, rotation, opacity = 1, color = green}) => (
	<div
		style={{
			position: 'absolute',
			left: x,
			top: y,
			width: 0,
			height: 0,
			borderLeft: `${size / 2}px solid transparent`,
			borderRight: `${size / 2}px solid transparent`,
			borderBottom: `${size}px solid ${color}`,
			opacity,
			filter: `drop-shadow(0 0 ${Math.max(10, size / 2)}px ${color})`,
			transform: `rotate(${rotation}deg)`,
		}}
	/>
);

const Caption: React.FC<{frame: number}> = ({frame}) => {
	const current = narration.find(
		(item) => frame >= item.from && frame < item.from + item.duration,
	);
	if (!current) {
		return null;
	}

	const local = frame - current.from;
	const opacity = Math.min(fade(local, 0, 10), fade(current.duration - local, 0, 12));

	return (
		<div
			style={{
				position: 'absolute',
				left: 76,
				right: 76,
				bottom: 116,
				padding: '28px 34px',
				background: 'rgba(0, 0, 0, 0.58)',
				border: `2px solid rgba(118, 255, 3, ${0.25 + opacity * 0.35})`,
				boxShadow: `0 0 44px rgba(118, 255, 3, ${opacity * 0.25})`,
				opacity,
			}}
		>
			<div
				style={{
					...typeStyle,
					fontSize: 36,
					lineHeight: 1.18,
					fontWeight: 900,
					textAlign: 'center',
					whiteSpace: 'nowrap',
				}}
			>
				{current.text}
			</div>
		</div>
	);
};

const Hud: React.FC<{label: string; time: string}> = ({label, time}) => (
	<>
		<div
			style={{
				position: 'absolute',
				top: 54,
				left: 54,
				...typeStyle,
				color: green,
				fontSize: 24,
				fontWeight: 900,
				textTransform: 'uppercase',
			}}
		>
			RTX // MEGA GEOMETRY
		</div>
		<div
			style={{
				position: 'absolute',
				top: 54,
				right: 54,
				...typeStyle,
				color: dim,
				fontSize: 23,
				fontWeight: 800,
			}}
		>
			{time}
		</div>
		<div
			style={{
				position: 'absolute',
				top: 92,
				left: 54,
				right: 54,
				height: 2,
				background:
					'linear-gradient(90deg, rgba(118,255,3,0.95), rgba(255,255,255,0.18), transparent)',
			}}
		/>
		<div
			style={{
				position: 'absolute',
				top: 116,
				right: 54,
				...typeStyle,
				color: 'rgba(246,255,247,0.56)',
				fontSize: 20,
				fontWeight: 800,
			}}
		>
			{label}
		</div>
	</>
);

const Background: React.FC = () => {
	const frame = useCurrentFrame();
	const pulse = 0.55 + Math.sin(frame / 18) * 0.12;

	return (
		<AbsoluteFill
			style={{
				background:
					'radial-gradient(circle at 50% 32%, rgba(118,255,3,0.18), transparent 28%), linear-gradient(180deg, #020403 0%, #07110c 44%, #010201 100%)',
				overflow: 'hidden',
			}}
		>
			<div
				style={{
					position: 'absolute',
					inset: 0,
					opacity: 0.18,
					backgroundImage:
						'linear-gradient(rgba(118,255,3,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(118,255,3,0.28) 1px, transparent 1px)',
					backgroundSize: '54px 54px',
					transform: `translateY(${(frame * 1.2) % 54}px)`,
				}}
			/>
			<div
				style={{
					position: 'absolute',
					inset: 0,
					opacity: pulse,
					background:
						'linear-gradient(120deg, transparent 0%, rgba(118,255,3,0.08) 42%, transparent 58%)',
					transform: `translateX(${interpolate(frame % 180, [0, 180], [-700, 700])}px)`,
				}}
			/>
			<div
				style={{
					position: 'absolute',
					inset: 0,
					background:
						'linear-gradient(180deg, rgba(255,255,255,0.04) 0 1px, transparent 1px 7px)',
					opacity: 0.14,
				}}
			/>
		</AbsoluteFill>
	);
};

const SceneOne: React.FC = () => {
	const frame = useCurrentFrame();
	const p = sceneProgress(frame, 0, 90);

	return (
		<AbsoluteFill>
			{triangles.map((tri) => {
				const appear = spring({
					frame: frame - tri.delay,
					fps: 30,
					config: {damping: 16, stiffness: 90},
				});
				return (
					<Triangle
						key={tri.id}
						x={tri.x}
						y={tri.y - 120 + appear * 120}
						size={tri.size}
						rotation={tri.rot + frame * 0.7}
						opacity={Math.min(0.9, appear)}
						color={tri.id % 4 === 0 ? white : green}
					/>
				);
			})}
			<div
				style={{
					position: 'absolute',
					left: 76,
					right: 76,
					top: 450,
					transform: `scale(${0.92 + p * 0.08})`,
				}}
			>
				<div style={{...typeStyle, color: green, fontSize: 38, fontWeight: 900}}>
					TRIANGLE SOURCE
				</div>
				<div
					style={{
						...typeStyle,
						fontSize: 86,
						lineHeight: 1.05,
						fontWeight: 950,
						textShadow: '0 0 32px rgba(118,255,3,0.45)',
					}}
				>
					진짜 디테일은
					<br />
					삼각형에서
					<br />
					나옵니다
				</div>
			</div>
		</AbsoluteFill>
	);
};

const SceneTwo: React.FC = () => {
	const frame = useCurrentFrame();
	const p = sceneProgress(frame, 0, 150);
	const morph = spring({
		frame: frame - 8,
		fps: 30,
		config: {damping: 18, stiffness: 58},
	});

	return (
		<AbsoluteFill>
			<div
				style={{
					position: 'absolute',
					left: 120,
					right: 120,
					top: 290,
					height: 930,
					border: '2px solid rgba(118,255,3,0.28)',
					background: 'rgba(4,10,7,0.42)',
					boxShadow: '0 0 70px rgba(118,255,3,0.13) inset',
				}}
			/>
			<div
				style={{
					position: 'absolute',
					left: 236,
					top: 510,
					width: 610,
					height: 520,
					clipPath: 'polygon(50% 0%, 100% 34%, 80% 100%, 20% 100%, 0% 34%)',
					background:
						'linear-gradient(135deg, rgba(118,255,3,0.25), rgba(246,255,247,0.1))',
					border: '3px solid rgba(246,255,247,0.6)',
					filter: 'drop-shadow(0 0 34px rgba(118,255,3,0.38))',
					transform: `rotateX(${28 - morph * 12}deg) rotateZ(${-8 + morph * 8}deg) scale(${1 + morph * 0.08})`,
				}}
			/>
			{denseDots.map((dot) => (
				<div
					key={dot.id}
					style={{
						position: 'absolute',
						left: dot.x,
						top: dot.y,
						width: dot.size + morph * 7,
						height: dot.size + morph * 7,
						borderRadius: 999,
						background: dot.id % 5 === 0 ? white : green,
						opacity: interpolate(p, [0, 0.35, 1], [0, 0.25, 0.95]),
						boxShadow: '0 0 15px rgba(118,255,3,0.85)',
						transform: `translate(${Math.sin((dot.id + frame) / 12) * 10}px, ${Math.cos((dot.id - frame) / 13) * 10}px)`,
					}}
				/>
			))}
			<div style={{position: 'absolute', left: 76, right: 76, top: 1230}}>
				<div style={{...typeStyle, color: green, fontSize: 36, fontWeight: 950}}>
					LOW POLY
				</div>
				<div style={{...typeStyle, fontSize: 90, lineHeight: 1, fontWeight: 950}}>
					고밀도
					<br />
					지오메트리로
					<br />
					변환
				</div>
			</div>
		</AbsoluteFill>
	);
};

const SceneThree: React.FC = () => {
	const frame = useCurrentFrame();
	const p = sceneProgress(frame, 0, 150);
	const choke = Math.sin(frame / 5) > 0.45;

	return (
		<AbsoluteFill>
			<div
				style={{
					position: 'absolute',
					left: 92,
					right: 92,
					top: 280,
					bottom: 390,
					border: '2px solid rgba(246,255,247,0.18)',
				}}
			/>
			{rayLines.map((line) => (
				<div
					key={line.id}
					style={{
						position: 'absolute',
						left: interpolate(p, [0, 1], [-260, 820]),
						top: line.y,
						width: 520,
						height: 3,
						background:
							line.id % 4 === 0
								? 'rgba(246,255,247,0.9)'
								: 'rgba(118,255,3,0.78)',
						boxShadow: '0 0 20px rgba(118,255,3,0.7)',
						transform: `rotate(${line.angle}deg)`,
						opacity: 0.35 + (line.id % 5) * 0.1,
					}}
				/>
			))}
			{Array.from({length: 9}, (_, i) => (
				<div
					key={i}
					style={{
						position: 'absolute',
						left: 178 + (i % 3) * 244,
						top: 410 + Math.floor(i / 3) * 210,
						width: 170,
						height: 132,
						border: `3px solid ${i === 4 && choke ? '#ff4141' : green}`,
						background: i === 4 && choke ? 'rgba(255,65,65,0.17)' : panel,
						boxShadow:
							i === 4 && choke
								? '0 0 36px rgba(255,65,65,0.75)'
								: '0 0 28px rgba(118,255,3,0.22)',
					}}
				>
					<div
						style={{
							...typeStyle,
							color: i === 4 && choke ? '#ff7777' : green,
							fontSize: 24,
							fontWeight: 900,
							textAlign: 'center',
							marginTop: 48,
						}}
					>
						BVH
					</div>
				</div>
			))}
			<div
				style={{
					position: 'absolute',
					left: 128,
					right: 128,
					top: 1016,
					display: 'flex',
					justifyContent: 'space-between',
					gap: 22,
				}}
			>
				{['RAY CHECKS', 'BVH UPDATE', 'TRACE COST'].map((label, i) => (
					<div
						key={label}
						style={{
							...typeStyle,
							flex: 1,
							padding: '18px 12px',
							border: `2px solid ${i === 2 ? '#ff6060' : 'rgba(118,255,3,0.75)'}`,
							background:
								i === 2 ? 'rgba(255,64,64,0.13)' : 'rgba(118,255,3,0.08)',
							color: i === 2 ? '#ff7474' : green,
							fontSize: 27,
							fontWeight: 950,
							textAlign: 'center',
							boxShadow:
								i === 2
									? '0 0 24px rgba(255,64,64,0.42)'
									: '0 0 22px rgba(118,255,3,0.28)',
						}}
					>
						{label}
					</div>
				))}
			</div>
			<div style={{position: 'absolute', left: 76, right: 76, top: 1190}}>
				<div style={{...typeStyle, color: '#ff6060', fontSize: 42, fontWeight: 950}}>
					BOTTLENECK
				</div>
				<div style={{...typeStyle, fontSize: 88, lineHeight: 1.02, fontWeight: 950}}>
					레이 추적은
					<br />
					복잡할수록
					<br />
					느려집니다
				</div>
			</div>
		</AbsoluteFill>
	);
};

const SceneFour: React.FC = () => {
	const frame = useCurrentFrame();
	const local = frame;
	const pop = spring({
		frame: local,
		fps: 30,
		config: {damping: 13, stiffness: 78},
	});
	const scan = interpolate(local % 70, [0, 70], [-120, 980]);

	return (
		<AbsoluteFill>
			<div
				style={{
					position: 'absolute',
					left: 75,
					top: 330,
					width: 930,
					height: 930,
					border: '4px solid rgba(118,255,3,0.72)',
					boxShadow: '0 0 110px rgba(118,255,3,0.25), inset 0 0 85px rgba(118,255,3,0.12)',
					transform: `scale(${0.82 + pop * 0.18}) rotate(${local * 0.08}deg)`,
				}}
			/>
			<div
				style={{
					position: 'absolute',
					left: 75 + scan,
					top: 260,
					width: 5,
					height: 1100,
					background: green,
					boxShadow: '0 0 46px rgba(118,255,3,0.95)',
					opacity: 0.9,
				}}
			/>
			<div style={{position: 'absolute', left: 76, right: 76, top: 520}}>
				<div
					style={{
						...typeStyle,
						color: green,
						fontSize: 40,
						fontWeight: 950,
						textAlign: 'center',
					}}
				>
					NVIDIA RTX
				</div>
				<div
					style={{
						...typeStyle,
						fontSize: 110,
						lineHeight: 0.92,
						fontWeight: 950,
						textAlign: 'center',
						textShadow: '0 0 50px rgba(118,255,3,0.65)',
					}}
				>
					MEGA
					<br />
					GEOMETRY
				</div>
				<div
					style={{
						...typeStyle,
						marginTop: 28,
						color: white,
						fontSize: 42,
						fontWeight: 850,
						textAlign: 'center',
					}}
				>
					게임 그래픽의 한계를 뛰어넘다
				</div>
			</div>
		</AbsoluteFill>
	);
};

const SceneFive: React.FC = () => {
	const frame = useCurrentFrame();
	const p = sceneProgress(frame, 0, 270);

	return (
		<AbsoluteFill>
			{clusterBoxes.map((box, i) => {
				const local = clamp((p - i * 0.025) / 0.55);
				return (
					<div
						key={box.id}
						style={{
							position: 'absolute',
							left: box.x,
							top: box.y,
							width: 252,
							height: 132,
							border: `3px solid rgba(118,255,3,${0.2 + local * 0.7})`,
							background: `rgba(118,255,3,${0.04 + local * 0.06})`,
							boxShadow: `0 0 ${local * 34}px rgba(118,255,3,0.5)`,
							transform: `scale(${0.88 + local * 0.12})`,
						}}
					>
						{Array.from({length: 8}, (_, j) => (
							<Triangle
								key={j}
								x={18 + (j % 4) * 52}
								y={24 + Math.floor(j / 4) * 42}
								size={18}
								rotation={frame * 1.4 + j * 35}
								opacity={local}
								color={j % 3 === 0 ? white : green}
							/>
						))}
					</div>
				);
			})}
			<div
				style={{
					position: 'absolute',
					left: 120,
					right: 120,
					top: 1450,
					height: 14,
					background:
						'linear-gradient(90deg, rgba(118,255,3,0.05), rgba(118,255,3,0.95), rgba(246,255,247,0.8))',
					transform: `scaleX(${p})`,
					transformOrigin: 'left',
					boxShadow: '0 0 28px rgba(118,255,3,0.8)',
				}}
			/>
			<div
				style={{
					position: 'absolute',
					left: 76,
					right: 76,
					top: 1048,
					display: 'grid',
					gridTemplateColumns: '1fr 44px 1fr 44px 1fr',
					alignItems: 'center',
					gap: 12,
				}}
			>
				{['TRIANGLES', 'CLUSTERS', 'FAST RT STRUCTURE'].map((label, i) => (
					<React.Fragment key={label}>
						<div
							style={{
								...typeStyle,
								padding: '16px 12px',
								border: '2px solid rgba(118,255,3,0.78)',
								background: 'rgba(6,14,11,0.72)',
								color: i === 2 ? white : green,
								fontSize: i === 2 ? 24 : 28,
								fontWeight: 950,
								textAlign: 'center',
								boxShadow: '0 0 22px rgba(118,255,3,0.3)',
							}}
						>
							{label}
						</div>
						{i < 2 ? (
							<div
								style={{
									...typeStyle,
									color: green,
									fontSize: 34,
									fontWeight: 950,
									textAlign: 'center',
								}}
							>
								&gt;
							</div>
						) : null}
					</React.Fragment>
				))}
			</div>
			<div style={{position: 'absolute', left: 76, right: 76, top: 1200}}>
				<div style={{...typeStyle, color: green, fontSize: 42, fontWeight: 950}}>
					CLUSTER BUILD
				</div>
				<div style={{...typeStyle, fontSize: 88, lineHeight: 1, fontWeight: 950}}>
					삼각형을
					<br />
					클러스터로
					<br />
					정리
				</div>
			</div>
		</AbsoluteFill>
	);
};

const SceneSix: React.FC = () => {
	const frame = useCurrentFrame();
	const p = sceneProgress(frame, 0, 210);

	return (
		<AbsoluteFill>
			<div
				style={{
					position: 'absolute',
					left: 110,
					top: 280,
					width: 860,
					height: 860,
					background:
						'radial-gradient(circle at 50% 50%, rgba(246,255,247,0.2), rgba(118,255,3,0.1) 36%, rgba(0,0,0,0) 64%)',
					filter: 'blur(1px)',
					transform: `scale(${0.9 + p * 0.18})`,
				}}
			/>
			{Array.from({length: 48}, (_, i) => (
				<div
					key={i}
					style={{
						position: 'absolute',
						left: 140 + ((i * 83) % 800),
						top: 315 + ((i * 149) % 820),
						width: 8 + (i % 4) * 7,
						height: 160 + (i % 5) * 34,
						background:
							i % 3 === 0
								? 'linear-gradient(180deg, rgba(246,255,247,0.8), rgba(118,255,3,0.08))'
								: 'linear-gradient(180deg, rgba(118,255,3,0.75), rgba(118,255,3,0.05))',
						opacity: interpolate(p, [0, 0.35, 1], [0, 0.55, 0.9]),
						transform: `rotate(${-17 + (i % 7) * 6}deg) scaleY(${0.45 + p * 0.55})`,
						transformOrigin: 'bottom',
						boxShadow: '0 0 24px rgba(118,255,3,0.4)',
					}}
				/>
			))}
			{Array.from({length: 14}, (_, i) => (
				<div
					key={i}
					style={{
						position: 'absolute',
						left: 80 + i * 70,
						top: 1020 + Math.sin((frame + i * 9) / 18) * 22,
						width: 380,
						height: 3,
						background: 'rgba(246,255,247,0.65)',
						transform: `rotate(${-26 + i * 4}deg)`,
						opacity: 0.18 + (i % 4) * 0.09,
					}}
				/>
			))}
			<div style={{position: 'absolute', left: 76, right: 76, top: 1220}}>
				<div style={{...typeStyle, color: green2, fontSize: 38, fontWeight: 950}}>
					PATH TRACING DETAIL
				</div>
				<div style={{...typeStyle, fontSize: 86, lineHeight: 1, fontWeight: 950}}>
					반사
					<br />
					그림자
					<br />
					숲 디테일
				</div>
			</div>
		</AbsoluteFill>
	);
};

const SceneSeven: React.FC = () => {
	const frame = useCurrentFrame();
	const p = sceneProgress(frame, 0, 210);
	const pop = spring({
		frame: frame - 15,
		fps: 30,
		config: {damping: 14, stiffness: 72},
	});

	return (
		<AbsoluteFill>
			<div
				style={{
					position: 'absolute',
					left: 76,
					right: 76,
					top: 300,
					padding: '54px 48px',
					background: panel,
					border: '3px solid rgba(118,255,3,0.65)',
					boxShadow: '0 0 80px rgba(118,255,3,0.22)',
					transform: `translateY(${(1 - pop) * 90}px) scale(${0.95 + pop * 0.05})`,
					opacity: fade(p, 0, 0.18),
				}}
			>
				<div style={{...typeStyle, color: green, fontSize: 42, fontWeight: 950}}>
					ALAN WAKE 2
				</div>
				<div style={{...typeStyle, fontSize: 82, lineHeight: 1.02, fontWeight: 950}}>
					공개 사례
				</div>
				<div
					style={{
						marginTop: 48,
						display: 'grid',
						gridTemplateColumns: '1fr 1fr',
						gap: 28,
					}}
				>
					<div
						style={{
							border: '2px solid rgba(118,255,3,0.75)',
							padding: 32,
							background: 'rgba(118,255,3,0.08)',
						}}
					>
						<div style={{...typeStyle, color: green, fontSize: 34, fontWeight: 950}}>
							FPS
						</div>
						<div style={{...typeStyle, fontSize: 72, fontWeight: 950}}>UP</div>
					</div>
					<div
						style={{
							border: '2px solid rgba(246,255,247,0.55)',
							padding: 32,
							background: 'rgba(246,255,247,0.06)',
						}}
					>
						<div style={{...typeStyle, color: white, fontSize: 34, fontWeight: 950}}>
							VRAM
						</div>
						<div style={{...typeStyle, fontSize: 72, fontWeight: 950}}>DOWN</div>
					</div>
				</div>
			</div>
			<div style={{position: 'absolute', left: 76, right: 76, top: 1130}}>
				<div style={{...typeStyle, color: green, fontSize: 42, fontWeight: 950}}>
					Alan Wake 2 사례
				</div>
				<div style={{...typeStyle, fontSize: 84, lineHeight: 1, fontWeight: 950}}>
					FPS는 올리고
					<br />
					VRAM은 줄이다
				</div>
			</div>
		</AbsoluteFill>
	);
};

const SceneEight: React.FC = () => {
	const frame = useCurrentFrame();
	const local = frame;
	const glow = 0.4 + Math.sin(frame / 8) * 0.18;

	return (
		<AbsoluteFill>
			{triangles.map((tri) => (
				<Triangle
					key={tri.id}
					x={tri.x + Math.sin((frame + tri.id) / 25) * 28}
					y={tri.y + Math.cos((frame + tri.id) / 20) * 38}
					size={tri.size * 0.8}
					rotation={tri.rot + frame * 0.9}
					opacity={0.28}
					color={tri.id % 3 === 0 ? white : green}
				/>
			))}
			<div
				style={{
					position: 'absolute',
					left: 74,
					right: 74,
					top: 470,
					transform: `translateY(${interpolate(local, [0, 24], [80, 0], {
						extrapolateLeft: 'clamp',
						extrapolateRight: 'clamp',
					})}px)`,
				}}
			>
				<div
					style={{
						...typeStyle,
						fontSize: 96,
						lineHeight: 0.98,
						fontWeight: 950,
						textAlign: 'center',
						textShadow: `0 0 ${60 + glow * 50}px rgba(118,255,3,0.85)`,
					}}
				>
					MORE
					<br />
					GEOMETRY
				</div>
				<div
					style={{
						...typeStyle,
						marginTop: 34,
						color: green,
						fontSize: 94,
						lineHeight: 1,
						fontWeight: 950,
						textAlign: 'center',
					}}
				>
					MORE
					<br />
					REALISM
				</div>
			</div>
			<div
				style={{
					position: 'absolute',
					left: 160,
					right: 160,
					top: 1180,
					height: 3,
					background: green,
					boxShadow: '0 0 35px rgba(118,255,3,0.95)',
				}}
			/>
			<div
				style={{
					position: 'absolute',
					left: 76,
					right: 76,
					top: 1240,
					...typeStyle,
					color: 'rgba(246,255,247,0.72)',
					fontSize: 30,
					lineHeight: 1.24,
					fontWeight: 850,
					textAlign: 'center',
					whiteSpace: 'nowrap',
				}}
			>
				RTX Mega Geometry는 그래픽 품질과 성능을 향상시키는 기술입니다
			</div>
			<div
				style={{
					position: 'absolute',
					left: 76,
					right: 76,
					top: 1488,
					...typeStyle,
					color: green,
					fontSize: 34,
					lineHeight: 1.2,
					fontWeight: 950,
					textAlign: 'center',
					textShadow: '0 0 28px rgba(118,255,3,0.75)',
				}}
			>
				RTX MEGA GEOMETRY
				<br />
				REAL-TIME TRIANGLE DETAIL
			</div>
		</AbsoluteFill>
	);
};

export const RtxMegaGeometryShort: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const seconds = Math.floor(frame / fps);

	return (
		<AbsoluteFill>
			<Html5Audio src={staticFile('voice.mp3')} volume={1} />
			<Html5Audio src={staticFile('bgm.wav')} volume={0.12} />
			<Background />
			<Hud label="Real-time path traced geometry" time={`00:${seconds.toString().padStart(2, '0')}`} />
			<Sequence from={0} durationInFrames={90}>
				<SceneOne />
			</Sequence>
			<Sequence from={90} durationInFrames={150}>
				<SceneTwo />
			</Sequence>
			<Sequence from={240} durationInFrames={240}>
				<SceneThree />
			</Sequence>
			<Sequence from={480} durationInFrames={120}>
				<SceneFour />
			</Sequence>
			<Sequence from={600} durationInFrames={270}>
				<SceneFive />
			</Sequence>
			<Sequence from={870} durationInFrames={210}>
				<SceneSix />
			</Sequence>
			<Sequence from={1080} durationInFrames={210}>
				<SceneSeven />
			</Sequence>
			<Sequence from={1290} durationInFrames={210}>
				<SceneEight />
			</Sequence>
			<Caption frame={frame} />
		</AbsoluteFill>
	);
};
