import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const PALETTE = {
  bg: '#06060F',
  card: '#0E0E1C',
  conceptual: '#00C896',
  logical: '#4D9FFF',
  physical: '#FF7040',
  text: '#F0F4FF',
  sub: '#7B87A0',
  divider: '#1C2538',
} as const;

// ─── Animation hooks ─────────────────────────────────────────────────────────

export function useSlideIn(delay = 0, damping = 14, stiffness = 120) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = Math.max(0, frame - delay);
  const progress = spring({ frame: f, fps, config: { damping, stiffness } });
  const opacity = interpolate(f, [0, 8], [0, 1], { extrapolateRight: 'clamp' });
  const y = interpolate(progress, [0, 1], [60, 0]);
  return { opacity, transform: `translateY(${y}px)` } as React.CSSProperties;
}

export function useScaleIn(delay = 0) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = Math.max(0, frame - delay);
  const progress = spring({ frame: f, fps, config: { damping: 12, stiffness: 150 } });
  const opacity = interpolate(f, [0, 6], [0, 1], { extrapolateRight: 'clamp' });
  const scale = interpolate(progress, [0, 1], [0.75, 1]);
  return { opacity, transform: `scale(${scale})` } as React.CSSProperties;
}

export function useFadeIn(delay = 0, duration = 15) {
  const frame = useCurrentFrame();
  const f = Math.max(0, frame - delay);
  const opacity = interpolate(f, [0, duration], [0, 1], { extrapolateRight: 'clamp' });
  return { opacity } as React.CSSProperties;
}

// ─── Shared components ────────────────────────────────────────────────────────

export const Background: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <div
    style={{
      position: 'absolute',
      inset: 0,
      background: `radial-gradient(ellipse at 50% 20%, #0D0D28 0%, ${PALETTE.bg} 70%)`,
      fontFamily:
        '"Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", -apple-system, sans-serif',
    }}
  >
    {children}
  </div>
);

export const SceneHeader: React.FC<{
  num: string;
  label: string;
  color: string;
  delay?: number;
}> = ({ num, label, color, delay = 0 }) => {
  const style = useSlideIn(delay);
  return (
    <div style={{ ...style, display: 'flex', alignItems: 'center', gap: 18 }}>
      <div
        style={{
          width: 58,
          height: 58,
          borderRadius: '50%',
          background: color,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 24,
          fontWeight: 900,
          color: '#000',
          flexShrink: 0,
          boxShadow: `0 0 24px ${color}55`,
        }}
      >
        {num}
      </div>
      <span style={{ fontSize: 38, fontWeight: 700, color, letterSpacing: '-0.5px' }}>
        {label}
      </span>
    </div>
  );
};

export const NarrationBox: React.FC<{ lines: string[]; delay?: number }> = ({
  lines,
  delay = 0,
}) => {
  const style = useSlideIn(delay, 20, 100);
  return (
    <div
      style={{
        ...style,
        position: 'absolute',
        bottom: 110,
        left: 56,
        right: 56,
        background: 'rgba(6,6,15,0.88)',
        backdropFilter: 'blur(16px)',
        borderRadius: 22,
        padding: '28px 36px',
        border: `1px solid ${PALETTE.divider}`,
      }}
    >
      {lines.map((line, i) => (
        <p
          key={i}
          style={{
            margin: i === 0 ? 0 : '8px 0 0',
            fontSize: 32,
            lineHeight: 1.55,
            color: i === 0 ? PALETTE.text : PALETTE.sub,
            fontWeight: i === 0 ? 600 : 400,
          }}
        >
          {line}
        </p>
      ))}
    </div>
  );
};

export const ProgressDots: React.FC<{ current: number; total: number }> = ({
  current,
  total,
}) => (
  <div
    style={{
      position: 'absolute',
      bottom: 52,
      left: '50%',
      transform: 'translateX(-50%)',
      display: 'flex',
      gap: 10,
    }}
  >
    {Array.from({ length: total }).map((_, i) => (
      <div
        key={i}
        style={{
          width: i === current ? 28 : 8,
          height: 8,
          borderRadius: 4,
          background: i === current ? PALETTE.text : PALETTE.divider,
          transition: 'width 0.3s',
        }}
      />
    ))}
  </div>
);
