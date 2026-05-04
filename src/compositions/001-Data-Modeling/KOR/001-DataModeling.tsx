import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';
import {
  PALETTE as C,
  Background,
  SceneHeader,
  NarrationBox,
  ProgressDots,
  useSlideIn,
  useScaleIn,
  useFadeIn,
} from '../../../utils/scene';
import { narrationSplits } from './001-audio';

// ─── Scene timing (frames @ 30fps) ───────────────────────────────────────────
// 사용자 요청에 따라 각 씬 말미 빈 구간 제거
export const SCENE_INTRO_DUR = 60;        // 2s
export const SCENE_CONCEPTUAL_DUR = 360;  // 12s  (기존 18s → 14s에서 컷)
export const SCENE_LOGICAL_DUR = 360;     // 12s  (기존 18s → 32s에서 컷)
export const SCENE_PHYSICAL_DUR = 300;    // 10s  (기존 22s → 48s에서 컷)
export const SCENE_SUMMARY_DUR = 300;     // 10s  (기존 13s → 70s에서 컷)
export const TOTAL_FRAMES =
  SCENE_INTRO_DUR + SCENE_CONCEPTUAL_DUR + SCENE_LOGICAL_DUR +
  SCENE_PHYSICAL_DUR + SCENE_SUMMARY_DUR; // 1380 frames = 46s

const FADE = 12; // 씬 전환 페이드 프레임 수

// 나레이션 스크립트 — sync.ts 가 이 배열을 읽어 TTS를 생성합니다
export const NARRATION_SCRIPT: Array<{ frame: number; text: string }> = [
  {
    frame: 8,
    text: '집 짓기로 배우는 데이터 모델링!',
  },
  {
    frame: SCENE_INTRO_DUR + 20,
    text: '먼저 개념적 모델링이에요. 안방, 거실, 화장실... 집에 어떤 공간이 필요한지만 나열하는 단계예요. 크기나 위치 같은 세부 사항은 아직 몰라도 돼요.',
  },
  {
    frame: SCENE_INTRO_DUR + SCENE_CONCEPTUAL_DUR + 20,
    text: '다음은 논리적 모델링이에요. 거실과 주방은 인접하고, 안방은 화장실을 전용으로 사용해요. 이처럼 공간 간의 관계와 속성을 정의하는 단계예요.',
  },
  {
    frame: SCENE_INTRO_DUR + SCENE_CONCEPTUAL_DUR + SCENE_LOGICAL_DUR + 20,
    text: '세 번째, 물리적 모델링이에요. 거실은 이십 제곱미터 일 층, 안방은 십오 제곱미터 이 층. 각 공간의 세부 명세를 모두 확정하는 단계예요.',
  },
  {
    frame: SCENE_INTRO_DUR + SCENE_CONCEPTUAL_DUR + SCENE_LOGICAL_DUR + SCENE_PHYSICAL_DUR + 15,
    text: '개념적, 논리적, 물리적! 이 세 단계를 차례로 거치면 완성도 높은 데이터베이스를 만들 수 있어요. 집처럼, 설계 없이는 좋은 데이터베이스도 없답니다.',
  },
];

// 씬 전환 페이드 래퍼
const SceneWrapper: React.FC<{ duration: number; children: React.ReactNode }> = ({ duration, children }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(
    frame,
    [0, FADE, duration - FADE, duration],
    [0, 1, 1, 0],
    { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' },
  );
  return <AbsoluteFill style={{ opacity }}>{children}</AbsoluteFill>;
};

// ─── Scene 1: Intro ───────────────────────────────────────────────────────────
const SceneIntro: React.FC = () => {
  const subStyle = useSlideIn(5);
  const titleStyle = useScaleIn(10);
  const barStyle = useFadeIn(25);

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
        gap: 16,
      }}
    >
      <div style={subStyle}>
        <p style={{ fontSize: 34, color: C.sub, fontWeight: 400, margin: 0, letterSpacing: 3 }}>
          집 짓기로 배우는
        </p>
      </div>
      <div style={titleStyle}>
        <h1
          style={{
            fontSize: 96,
            fontWeight: 900,
            color: C.text,
            margin: 0,
            textAlign: 'center',
            lineHeight: 1.1,
            letterSpacing: '-3px',
          }}
        >
          데이터
          <br />
          모델링
        </h1>
      </div>
      <div style={{ ...barStyle, marginTop: 24, width: 220, height: 5, borderRadius: 3,
        background: `linear-gradient(90deg, ${C.conceptual}, ${C.logical}, ${C.physical})`,
      }} />
      <div style={{ ...useFadeIn(30), marginTop: 8 }}>
        <p style={{ fontSize: 28, color: C.sub, margin: 0, textAlign: 'center' }}>
          개념적 · 논리적 · 물리적
        </p>
      </div>
    </AbsoluteFill>
  );
};

// ─── Scene 2: 개념적 모델링 ───────────────────────────────────────────────────
const HouseSketch: React.FC<{ delay?: number }> = ({ delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = Math.max(0, frame - delay);
  const progress = spring({ frame: f, fps, config: { damping: 20, stiffness: 60 } });
  const dashLen = interpolate(progress, [0, 1], [0, 300]);

  return (
    <svg width="280" height="220" viewBox="0 0 280 220">
      {/* House body */}
      <rect
        x="40" y="110" width="200" height="100"
        fill="none"
        stroke={C.conceptual}
        strokeWidth="3"
        strokeDasharray={`${dashLen} 300`}
        strokeLinecap="round"
      />
      {/* Roof */}
      <polyline
        points="20,110 140,20 260,110"
        fill="none"
        stroke={C.conceptual}
        strokeWidth="3"
        strokeDasharray={`${dashLen} 300`}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Door */}
      <rect
        x="110" y="155" width="60" height="55"
        fill="none"
        stroke={`${C.conceptual}88`}
        strokeWidth="2"
        strokeDasharray="6 4"
      />
      {/* Window */}
      <rect
        x="60" y="130" width="45" height="40"
        fill="none"
        stroke={`${C.conceptual}88`}
        strokeWidth="2"
        strokeDasharray="6 4"
      />
      <rect
        x="175" y="130" width="45" height="40"
        fill="none"
        stroke={`${C.conceptual}88`}
        strokeWidth="2"
        strokeDasharray="6 4"
      />
      {/* Question mark */}
      <text x="140" y="80" textAnchor="middle" fill={`${C.conceptual}99`}
        fontSize="28" fontWeight="700">?</text>
    </svg>
  );
};

const RoomCard: React.FC<{ emoji: string; name: string; delay?: number }> = ({ emoji, name, delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = Math.max(0, frame - delay);
  const p = spring({ frame: f, fps, config: { damping: 14, stiffness: 140 } });
  const opacity = interpolate(f, [0, 8], [0, 1], { extrapolateRight: 'clamp' });
  const scale = interpolate(p, [0, 1], [0.6, 1]);
  return (
    <div style={{
      opacity, transform: `scale(${scale})`,
      background: `${C.conceptual}12`,
      border: `2px solid ${C.conceptual}`,
      borderRadius: 20,
      padding: '20px 28px',
      display: 'flex', alignItems: 'center', gap: 16,
      boxShadow: `0 0 20px ${C.conceptual}22`,
    }}>
      <span style={{ fontSize: 44 }}>{emoji}</span>
      <span style={{ fontSize: 32, fontWeight: 700, color: C.conceptual }}>{name}</span>
    </div>
  );
};

const SceneConceptual: React.FC = () => {
  const headerStyle = useSlideIn(5);

  return (
    <AbsoluteFill style={{ paddingTop: 120 }}>
      <div style={{ ...headerStyle, paddingLeft: 60, paddingRight: 60 }}>
        <SceneHeader num="01" label="개념적 모델링" color={C.conceptual} />
      </div>

      {/* House sketch */}
      <div style={{
        position: 'absolute', top: 260, left: '50%',
        transform: 'translateX(-50%)',
        ...useFadeIn(15),
      }}>
        <HouseSketch delay={15} />
        <p style={{
          textAlign: 'center', fontSize: 22, color: `${C.conceptual}99`,
          marginTop: 8, fontStyle: 'italic',
        }}>
          ← 구상 단계 →
        </p>
      </div>

      {/* Room cards 2×2 grid */}
      <div style={{
        position: 'absolute', top: 530, left: 60, right: 60,
        display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20,
      }}>
        <RoomCard emoji="🛋️" name="거실" delay={20} />
        <RoomCard emoji="🍳" name="주방" delay={28} />
        <RoomCard emoji="🛏️" name="안방" delay={36} />
        <RoomCard emoji="🚿" name="화장실" delay={44} />
      </div>

      {/* Label */}
      <div style={{ position: 'absolute', top: 820, left: 60, right: 60, ...useFadeIn(52) }}>
        <div style={{
          background: `${C.conceptual}12`,
          border: `1px solid ${C.conceptual}44`,
          borderRadius: 14, padding: '16px 24px',
        }}>
          <p style={{ margin: 0, fontSize: 28, color: C.sub, lineHeight: 1.6 }}>
            ✅ 세부 사항 없이 공간만 나열
            <br />
            ✅ 크기·위치는 아직 결정 안 해도 됨
          </p>
        </div>
      </div>

      <NarrationBox
        lines={[
          '개념적 모델링 = 필요한 공간 나열',
          '어떤 방이 필요한지 큰 그림만 그려요.',
        ]}
        delay={55}
      />
      <ProgressDots current={0} total={3} />
    </AbsoluteFill>
  );
};

// ─── Scene 3: 논리적 모델링 ───────────────────────────────────────────────────
const BlueprintHouse: React.FC = () => {
  const style = useFadeIn(10);
  return (
    <div style={{ ...style, position: 'relative' }}>
      <svg width="280" height="220" viewBox="0 0 280 220">
        {/* Grid background */}
        <defs>
          <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke={`${C.logical}22`} strokeWidth="0.5"/>
          </pattern>
        </defs>
        <rect width="280" height="220" fill="url(#grid)" rx="8" />
        {/* House outline */}
        <rect x="40" y="110" width="200" height="100" fill={`${C.logical}15`}
          stroke={C.logical} strokeWidth="2.5" />
        <polyline points="20,110 140,20 260,110" fill="none"
          stroke={C.logical} strokeWidth="2.5" />
        {/* Room dividers */}
        <line x1="140" y1="110" x2="140" y2="210" stroke={`${C.logical}88`} strokeWidth="2" strokeDasharray="8 4" />
        <line x1="40" y1="160" x2="240" y2="160" stroke={`${C.logical}88`} strokeWidth="2" strokeDasharray="8 4" />
        {/* Room labels */}
        <text x="90" y="140" textAnchor="middle" fill={C.logical} fontSize="14" fontWeight="600">거실</text>
        <text x="190" y="140" textAnchor="middle" fill={C.logical} fontSize="14" fontWeight="600">주방</text>
        <text x="90" y="188" textAnchor="middle" fill={C.logical} fontSize="14" fontWeight="600">침실1</text>
        <text x="190" y="188" textAnchor="middle" fill={C.logical} fontSize="14" fontWeight="600">침실2</text>
        {/* Dimension arrows */}
        <line x1="40" y1="218" x2="240" y2="218" stroke={`${C.logical}66`} strokeWidth="1.5" markerEnd="url(#arr)"/>
        <text x="140" y="214" textAnchor="middle" fill={`${C.logical}99`} fontSize="12">10m</text>
      </svg>
    </div>
  );
};

const RoomRelationDiagram: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const anim = (delay: number) => {
    const f = Math.max(0, frame - delay);
    const p = spring({ frame: f, fps, config: { damping: 14, stiffness: 120 } });
    return {
      opacity: interpolate(f, [0, 8], [0, 1], { extrapolateRight: 'clamp' }),
      transform: `scale(${interpolate(p, [0, 1], [0.7, 1])})`,
    };
  };

  const roomBox = (emoji: string, name: string, attrs: string[]) => (
    <div style={{
      background: `${C.logical}12`, border: `2px solid ${C.logical}`,
      borderRadius: 14, padding: '12px 18px', minWidth: 190,
      boxShadow: `0 0 16px ${C.logical}22`,
    }}>
      <div style={{
        fontSize: 22, fontWeight: 800, color: C.logical,
        borderBottom: `1px solid ${C.logical}44`,
        paddingBottom: 6, marginBottom: 8,
        display: 'flex', alignItems: 'center', gap: 8,
      }}>{emoji} {name}</div>
      {attrs.map((a, i) => (
        <div key={i} style={{ fontSize: 17, color: C.sub, marginTop: 4 }}>• {a}</div>
      ))}
    </div>
  );

  const arrow = (label: string, delay: number) => {
    const f = Math.max(0, frame - delay);
    const op = interpolate(f, [0, 10], [0, 1], { extrapolateRight: 'clamp' });
    return (
      <div style={{ opacity: op, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
        <span style={{ fontSize: 18, color: `${C.logical}99` }}>{label}</span>
        <span style={{ fontSize: 24, color: C.logical }}>↓</span>
      </div>
    );
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0 }}>
      {/* 거실 */}
      <div style={anim(15)}>{roomBox('🛋️', '거실', ['넓이', '층수', '용도'])}</div>
      {/* 거실→(주방, 안방) */}
      <div style={{ display: 'flex', gap: 80, marginTop: 4 }}>
        {arrow('인접', 25)}
        {arrow('연결', 28)}
      </div>
      <div style={{ display: 'flex', gap: 40 }}>
        <div style={anim(30)}>{roomBox('🍳', '주방', ['넓이', '층수'])}</div>
        <div style={anim(33)}>{roomBox('🛏️', '안방', ['넓이', '창문 수', '층수'])}</div>
      </div>
      {/* 안방→화장실 */}
      <div style={{ alignSelf: 'flex-end', marginRight: 20 }}>
        {arrow('전용', 42)}
      </div>
      <div style={{ alignSelf: 'flex-end', ...anim(46) }}>
        {roomBox('🚿', '화장실', ['넓이', '용도'])}
      </div>
    </div>
  );
};

const SceneLogical: React.FC = () => {
  return (
    <AbsoluteFill style={{ paddingTop: 120 }}>
      <div style={{ paddingLeft: 60, paddingRight: 60, ...useSlideIn(5) }}>
        <SceneHeader num="02" label="논리적 모델링" color={C.logical} />
      </div>

      {/* Blueprint house */}
      <div style={{
        position: 'absolute', top: 240, left: '50%',
        transform: 'translateX(-50%)',
      }}>
        <BlueprintHouse />
        <p style={{
          textAlign: 'center', fontSize: 22, color: `${C.logical}99`,
          marginTop: 6, fontStyle: 'italic',
        }}>← 상세 설계도 →</p>
      </div>

      {/* Room relation diagram */}
      <div style={{
        position: 'absolute', top: 510, left: '50%',
        transform: 'translateX(-50%)',
      }}>
        <RoomRelationDiagram />
      </div>

      {/* Info badge */}
      <div style={{ position: 'absolute', bottom: 220, left: 60, right: 60, ...useFadeIn(50) }}>
        <div style={{
          background: `${C.logical}12`,
          border: `1px solid ${C.logical}44`,
          borderRadius: 14, padding: '14px 22px',
          display: 'flex', gap: 24,
        }}>
          <span style={{ fontSize: 26, color: C.sub }}>✅ 공간 간 관계 정의</span>
          <span style={{ fontSize: 26, color: C.sub }}>✅ 속성 명시</span>
        </div>
      </div>

      <NarrationBox
        lines={[
          '논리적 모델링 = 방 간 관계도',
          '인접, 연결, 전용 관계와 속성을 정의해요.',
        ]}
        delay={55}
      />
      <ProgressDots current={1} total={3} />
    </AbsoluteFill>
  );
};

// ─── Scene 4: 물리적 모델링 ───────────────────────────────────────────────────
const SolidHouse: React.FC = () => {
  const style = useScaleIn(5);
  return (
    <div style={style}>
      <svg width="280" height="220" viewBox="0 0 280 220">
        {/* House body */}
        <rect x="40" y="110" width="200" height="100"
          fill={`${C.physical}18`} stroke={C.physical} strokeWidth="2.5" rx="2" />
        {/* Roof */}
        <polygon points="20,110 140,18 260,110"
          fill={`${C.physical}25`} stroke={C.physical} strokeWidth="2.5" />
        {/* Door */}
        <rect x="110" y="155" width="60" height="55"
          fill={`${C.physical}30`} stroke={C.physical} strokeWidth="2" />
        {/* Door knob */}
        <circle cx="158" cy="182" r="4" fill={C.physical} />
        {/* Windows */}
        <rect x="55" y="128" width="50" height="42"
          fill={`${C.physical}20`} stroke={C.physical} strokeWidth="2" />
        <line x1="80" y1="128" x2="80" y2="170" stroke={`${C.physical}66`} strokeWidth="1.5" />
        <line x1="55" y1="149" x2="105" y2="149" stroke={`${C.physical}66`} strokeWidth="1.5" />
        <rect x="175" y="128" width="50" height="42"
          fill={`${C.physical}20`} stroke={C.physical} strokeWidth="2" />
        <line x1="200" y1="128" x2="200" y2="170" stroke={`${C.physical}66`} strokeWidth="1.5" />
        <line x1="175" y1="149" x2="225" y2="149" stroke={`${C.physical}66`} strokeWidth="1.5" />
        {/* Chimney */}
        <rect x="175" y="30" width="24" height="50"
          fill={`${C.physical}22`} stroke={C.physical} strokeWidth="2" />
        {/* Glow */}
        <circle cx="140" cy="110" r="80" fill={`${C.physical}06`} />
      </svg>
    </div>
  );
};

const RoomSpecCards: React.FC<{ delay?: number }> = ({ delay = 0 }) => {
  const frame = useCurrentFrame();
  const f = Math.max(0, frame - delay);

  const rooms = [
    {
      emoji: '🛋️', name: '거실',
      rows: [
        { label: '넓이', value: '20㎡' },
        { label: '층수', value: '1층' },
        { label: '용도', value: '가족 공간' },
        { label: '창문', value: '3개' },
        { label: '연결', value: '주방, 안방' },
      ],
    },
    {
      emoji: '🛏️', name: '안방',
      rows: [
        { label: '넓이', value: '15㎡' },
        { label: '층수', value: '2층' },
        { label: '용도', value: '침실' },
        { label: '창문', value: '2개' },
        { label: '연결', value: '화장실 (전용)' },
      ],
    },
  ];

  const card = (room: typeof rooms[0], cardDelay: number) => (
    <div style={{
      background: `${C.physical}10`,
      border: `2px solid ${C.physical}`,
      borderRadius: 16, padding: '16px 20px',
      flex: 1,
      boxShadow: `0 0 20px ${C.physical}20`,
    }}>
      <div style={{
        fontSize: 22, fontWeight: 800, color: C.physical,
        borderBottom: `1px solid ${C.physical}44`,
        paddingBottom: 8, marginBottom: 10,
        display: 'flex', alignItems: 'center', gap: 8,
      }}>
        {room.emoji} {room.name} 명세서
      </div>
      {room.rows.map(({ label, value }, i) => {
        const rowOp = interpolate(
          Math.max(0, f - cardDelay - i * 4),
          [0, 8], [0, 1], { extrapolateRight: 'clamp' },
        );
        return (
          <div key={i} style={{
            opacity: rowOp, display: 'flex', justifyContent: 'space-between',
            marginTop: 8, paddingBottom: 6,
            borderBottom: i < room.rows.length - 1 ? `1px solid ${C.divider}` : 'none',
          }}>
            <span style={{ fontSize: 20, color: C.sub }}>{label}</span>
            <span style={{ fontSize: 20, color: C.text, fontWeight: 600 }}>{value}</span>
          </div>
        );
      })}
    </div>
  );

  const containerOp = interpolate(f, [0, 8], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <div style={{ opacity: containerOp, display: 'flex', gap: 20 }}>
      {card(rooms[0], 0)}
      {card(rooms[1], 5)}
    </div>
  );
};


const ScenePhysical: React.FC = () => {
  return (
    <AbsoluteFill style={{ paddingTop: 120 }}>
      <div style={{ paddingLeft: 60, paddingRight: 60, ...useSlideIn(5) }}>
        <SceneHeader num="03" label="물리적 모델링" color={C.physical} />
      </div>

      {/* House */}
      <div style={{
        position: 'absolute', top: 240, left: '50%',
        transform: 'translateX(-50%)',
      }}>
        <SolidHouse />
        <p style={{
          textAlign: 'center', fontSize: 22, color: `${C.physical}99`,
          marginTop: 6, fontStyle: 'italic',
        }}>← 완성된 건물 →</p>
      </div>

      {/* Room spec cards */}
      <div style={{
        position: 'absolute', top: 530, left: 56, right: 56,
        ...useFadeIn(15),
      }}>
        <RoomSpecCards delay={15} />
      </div>

      <NarrationBox
        lines={[
          '물리적 모델링 = 공간 세부 명세서',
          '넓이, 층수, 창문 수까지 모두 확정해요.',
        ]}
        delay={60}
      />
      <ProgressDots current={2} total={3} />
    </AbsoluteFill>
  );
};

// ─── Scene 5: Summary ─────────────────────────────────────────────────────────
const SummaryCard: React.FC<{
  num: string; label: string; desc: string; icon: string;
  color: string; delay: number;
}> = ({ num, label, desc, icon, color, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = Math.max(0, frame - delay);
  const p = spring({ frame: f, fps, config: { damping: 14, stiffness: 120 } });
  const opacity = interpolate(f, [0, 8], [0, 1], { extrapolateRight: 'clamp' });
  const y = interpolate(p, [0, 1], [50, 0]);

  return (
    <div style={{
      opacity,
      transform: `translateY(${y}px)`,
      background: `${color}10`,
      border: `2px solid ${color}`,
      borderRadius: 20,
      padding: '24px 28px',
      flex: 1,
      boxShadow: `0 0 28px ${color}20`,
    }}>
      <div style={{ fontSize: 42, marginBottom: 8 }}>{icon}</div>
      <div style={{ fontSize: 22, color, fontWeight: 800, marginBottom: 4 }}>
        {num}. {label}
      </div>
      <div style={{ fontSize: 24, color: C.sub, lineHeight: 1.5 }}>{desc}</div>
    </div>
  );
};

const SceneSummary: React.FC = () => {
  const titleStyle = useScaleIn(5);
  const arrowStyle = useFadeIn(45);

  return (
    <AbsoluteFill style={{ paddingTop: 120, paddingLeft: 56, paddingRight: 56 }}>
      <div style={{ ...titleStyle, marginBottom: 32 }}>
        <h2 style={{
          fontSize: 56, fontWeight: 900, color: C.text, margin: 0,
          textAlign: 'center',
        }}>
          3단계 정리
        </h2>
      </div>

      {/* Cards (stacked vertically for Shorts) */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <SummaryCard
          num="1" label="개념적 모델링" icon="🏠"
          desc="어떤 공간이 필요한지 큰 그림"
          color={C.conceptual} delay={10}
        />
        <div style={{ ...arrowStyle, textAlign: 'center', fontSize: 32, color: C.sub }}>↓</div>
        <SummaryCard
          num="2" label="논리적 모델링" icon="📐"
          desc="공간 간 관계와 속성을 상세 설계"
          color={C.logical} delay={25}
        />
        <div style={{ ...arrowStyle, textAlign: 'center', fontSize: 32, color: C.sub }}>↓</div>
        <SummaryCard
          num="3" label="물리적 모델링" icon="🔨"
          desc="넓이·층수 등 세부 명세 확정"
          color={C.physical} delay={40}
        />
      </div>

      {/* Final message */}
      <div style={{
        position: 'absolute', bottom: 110, left: 56, right: 56,
        ...useFadeIn(60),
        background: `linear-gradient(135deg, ${C.conceptual}22, ${C.logical}22, ${C.physical}22)`,
        border: `1px solid ${C.logical}44`,
        borderRadius: 20,
        padding: '22px 28px',
        textAlign: 'center',
      }}>
        <p style={{ margin: 0, fontSize: 30, fontWeight: 700, color: C.text, lineHeight: 1.5 }}>
          설계 없이는 좋은 DB도 없다! 🏗️
        </p>
      </div>
    </AbsoluteFill>
  );
};

// ─── Root composition ─────────────────────────────────────────────────────────
export const DataModelingKOR001: React.FC = () => {
  return (
    <Background>
      {/* 나레이션 오디오 — narrationSplits가 채워지면 자동 재생 */}
      {narrationSplits.map(({ frame, file }) => (
        <Sequence key={file} from={frame}>
          <Audio src={staticFile(file)} volume={1} />
        </Sequence>
      ))}

      <Sequence durationInFrames={SCENE_INTRO_DUR}>
        <SceneWrapper duration={SCENE_INTRO_DUR}><SceneIntro /></SceneWrapper>
      </Sequence>
      <Sequence from={SCENE_INTRO_DUR} durationInFrames={SCENE_CONCEPTUAL_DUR}>
        <SceneWrapper duration={SCENE_CONCEPTUAL_DUR}><SceneConceptual /></SceneWrapper>
      </Sequence>
      <Sequence from={SCENE_INTRO_DUR + SCENE_CONCEPTUAL_DUR} durationInFrames={SCENE_LOGICAL_DUR}>
        <SceneWrapper duration={SCENE_LOGICAL_DUR}><SceneLogical /></SceneWrapper>
      </Sequence>
      <Sequence
        from={SCENE_INTRO_DUR + SCENE_CONCEPTUAL_DUR + SCENE_LOGICAL_DUR}
        durationInFrames={SCENE_PHYSICAL_DUR}
      >
        <SceneWrapper duration={SCENE_PHYSICAL_DUR}><ScenePhysical /></SceneWrapper>
      </Sequence>
      <Sequence
        from={SCENE_INTRO_DUR + SCENE_CONCEPTUAL_DUR + SCENE_LOGICAL_DUR + SCENE_PHYSICAL_DUR}
        durationInFrames={SCENE_SUMMARY_DUR}
      >
        <SceneWrapper duration={SCENE_SUMMARY_DUR}><SceneSummary /></SceneWrapper>
      </Sequence>
    </Background>
  );
};
