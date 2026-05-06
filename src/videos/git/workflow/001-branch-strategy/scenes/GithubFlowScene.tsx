import { useCurrentFrame, useVideoConfig, interpolate, Easing, AbsoluteFill } from "remotion";

const STEPS = [
  { label: "branch",  icon: "🌿", desc: "main에서\n피처 분기",   color: "#8B5CF6", delay: 0.5  },
  { label: "commit",  icon: "📝", desc: "기능\n개발",             color: "#10B981", delay: 1.1  },
  { label: "PR",      icon: "👀", desc: "코드\n리뷰",             color: "#F59E0B", delay: 1.7  },
  { label: "merge",   icon: "🔀", desc: "main에\n병합",           color: "#3B82F6", delay: 2.3  },
  { label: "deploy",  icon: "🚀", desc: "즉시\n배포",             color: "#EF4444", delay: 2.9  },
];

// SVG path length constants (keep in sync with <path d=...> below)
const MAIN_LEN = 1100;
const FEAT_LEN = 880; // approx: 100 + 680 + 100

export const GithubFlowScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [0, 0.5 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const titleY = interpolate(frame, [0, 0.5 * fps], [-30, 0], { easing: Easing.bezier(0.16, 1, 0.3, 1), extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const mainProgress = interpolate(frame, [0.4 * fps, 1.4 * fps], [0, 1], { easing: Easing.bezier(0.16, 1, 0.3, 1), extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const featProgress = interpolate(frame, [0.9 * fps, 2.2 * fps], [0, 1], { easing: Easing.bezier(0.16, 1, 0.3, 1), extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const prOpacity    = interpolate(frame, [2.0 * fps, 2.4 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const deployOpacity = interpolate(frame, [3.0 * fps, 3.4 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ruleOpacity  = interpolate(frame, [3.5 * fps, 4.0 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const mainDash = (1 - mainProgress) * MAIN_LEN;
  const featDash = (1 - featProgress) * FEAT_LEN;

  return (
    <AbsoluteFill style={{
      background: "linear-gradient(135deg, #0f1117 0%, #1a1f35 100%)",
      display: "flex", flexDirection: "column",
      alignItems: "stretch", justifyContent: "center",
      padding: "80px 60px",
      fontFamily: "'SF Pro Display', 'Helvetica Neue', sans-serif",
    }}>
      {/* Title */}
      <div style={{ opacity: titleOpacity, transform: `translateY(${titleY}px)`, textAlign: "center", marginBottom: 28 }}>
        <div style={{ fontSize: 44, fontWeight: 700, color: "#F1F5F9" }}>
          GitHub <span style={{ color: "#10B981" }}>Flow</span>
        </div>
        <div style={{ fontSize: 18, color: "#64748B", marginTop: 8 }}>
          단순하고 빠른 배포 중심 전략
        </div>
      </div>

      {/* Branch diagram */}
      <div style={{ position: "relative", marginBottom: 32, width: "100%" }}>
        <svg
          viewBox="0 0 1100 210"
          width="100%"
          style={{ display: "block", margin: "0 auto" }}
        >
          {/* main branch label */}
          <text x="16" y="56" fill="#3B82F6" fontSize="14" fontFamily="'SF Mono', monospace" fontWeight="700">main</text>

          {/* feature branch label */}
          <text x="155" y="162" fill="#8B5CF6" fontSize="14" fontFamily="'SF Mono', monospace" fontWeight="700">feature/*</text>

          {/* main horizontal line */}
          <line
            x1="0" y1="70" x2="1100" y2="70"
            stroke="#3B82F6" strokeWidth="3"
            strokeDasharray={MAIN_LEN}
            strokeDashoffset={mainDash}
          />

          {/* feature branch: branch-off curve → horizontal → merge-back curve */}
          <path
            d="M 140 70 C 140 110 190 145 230 145 L 870 145 C 910 145 960 110 960 70"
            stroke="#8B5CF6" strokeWidth="2.5" fill="none"
            strokeDasharray={FEAT_LEN}
            strokeDashoffset={featDash}
          />

          {/* Commit dots on main */}
          {mainProgress > 0.1 && <circle cx="20"  cy="70" r="7" fill="#3B82F6" />}
          {mainProgress > 0.9 && <circle cx="1080" cy="70" r="7" fill="#3B82F6" />}
          {featProgress > 0.95 && <circle cx="960" cy="70" r="9" fill="#3B82F6" filter="url(#glow-blue)" />}

          {/* Commit dots on feature */}
          {featProgress > 0.15 && <circle cx="230" cy="145" r="6" fill="#8B5CF6" />}
          {featProgress > 0.45 && <circle cx="420" cy="145" r="6" fill="#8B5CF6" />}
          {featProgress > 0.65 && <circle cx="620" cy="145" r="6" fill="#8B5CF6" />}
          {featProgress > 0.85 && <circle cx="830" cy="145" r="6" fill="#8B5CF6" />}

          {/* Glow filter */}
          <defs>
            <filter id="glow-blue" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>

          {/* PR badge */}
          {prOpacity > 0 && (
            <g opacity={prOpacity}>
              <rect x="460" y="155" width="120" height="30" rx="8" fill="#F59E0B22" stroke="#F59E0B" strokeWidth="1.5" />
              <text x="520" y="175" fill="#F59E0B" fontSize="13" fontFamily="SF Pro Display" textAnchor="middle" fontWeight="700">👀 PR 리뷰</text>
            </g>
          )}

          {/* Deploy badge */}
          {deployOpacity > 0 && (
            <g opacity={deployOpacity}>
              <rect x="1000" y="48" width="80" height="26" rx="8" fill="#EF444422" stroke="#EF4444" strokeWidth="1.5" />
              <text x="1040" y="65" fill="#EF4444" fontSize="12" fontFamily="SF Pro Display" textAnchor="middle" fontWeight="700">🚀 배포</text>
            </g>
          )}
        </svg>
      </div>

      {/* Step flow */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 0, marginBottom: 28 }}>
        {STEPS.map((step, i) => {
          const stepOpacity = interpolate(frame, [step.delay * fps, (step.delay + 0.4) * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          const stepY = interpolate(frame, [step.delay * fps, (step.delay + 0.4) * fps], [20, 0], { easing: Easing.bezier(0.16, 1, 0.3, 1), extrapolateLeft: "clamp", extrapolateRight: "clamp" });

          return (
            <div key={step.label} style={{ display: "flex", alignItems: "center" }}>
              <div style={{
                opacity: stepOpacity, transform: `translateY(${stepY}px)`,
                display: "flex", flexDirection: "column", alignItems: "center",
                background: `${step.color}14`,
                border: `1.5px solid ${step.color}55`,
                borderRadius: 12, padding: "10px 8px", width: 80,
              }}>
                <div style={{ fontSize: 26 }}>{step.icon}</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: step.color, marginTop: 6 }}>{step.label}</div>
                <div style={{ fontSize: 11, color: "#64748B", marginTop: 4, textAlign: "center", whiteSpace: "pre-line", lineHeight: 1.4 }}>{step.desc}</div>
              </div>
              {i < STEPS.length - 1 && (
                <div style={{
                  opacity: interpolate(frame, [(step.delay + 0.2) * fps, (step.delay + 0.6) * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
                  color: "#374151", fontSize: 18, margin: "0 4px",
                }}>›</div>
              )}
            </div>
          );
        })}
      </div>

      {/* Key rule */}
      <div style={{
        opacity: ruleOpacity,
        display: "flex", alignItems: "center", justifyContent: "center", gap: 12,
        background: "rgba(16,185,129,0.08)",
        border: "1px solid rgba(16,185,129,0.3)",
        borderRadius: 12, padding: "14px 28px",
      }}>
        <span style={{ fontSize: 20 }}>✅</span>
        <span style={{ fontSize: 18, fontWeight: 600, color: "#34D399" }}>
          main은 항상 배포 가능한 상태를 유지한다
        </span>
      </div>
    </AbsoluteFill>
  );
};
