import { useCurrentFrame, useVideoConfig, interpolate, Easing, AbsoluteFill } from "remotion";

const BRANCHES = [
  { name: "main",      color: "#3B82F6", icon: "🔒", role: "배포 안정 버전",   delay: 0.4 },
  { name: "develop",   color: "#10B981", icon: "🔧", role: "개발 통합 브랜치", delay: 0.85 },
  { name: "feature/*", color: "#8B5CF6", icon: "✨", role: "기능 개발",        delay: 1.3 },
  { name: "release/*", color: "#F59E0B", icon: "📦", role: "배포 준비 · QA",  delay: 1.75 },
  { name: "hotfix/*",  color: "#EF4444", icon: "🚨", role: "긴급 버그 수정",  delay: 2.2 },
];

export const GitFlowScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [0, 0.5 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const titleY = interpolate(frame, [0, 0.5 * fps], [-30, 0], { easing: Easing.bezier(0.16, 1, 0.3, 1), extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{
      background: "linear-gradient(135deg, #0f1117 0%, #1a1f35 100%)",
      display: "flex", flexDirection: "column",
      alignItems: "stretch", justifyContent: "center",
      padding: "80px 60px",
      fontFamily: "'SF Pro Display', 'Helvetica Neue', sans-serif",
    }}>
      <div style={{ opacity: titleOpacity, transform: `translateY(${titleY}px)`, textAlign: "center", marginBottom: 32 }}>
        <div style={{ fontSize: 44, fontWeight: 700, color: "#F1F5F9" }}>
          Git <span style={{ color: "#10B981" }}>Flow</span>
        </div>
        <div style={{ fontSize: 18, color: "#64748B", marginTop: 8 }}>
          구조화된 릴리스 관리 전략 — 5가지 브랜치 역할
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {BRANCHES.map((branch) => {
          const rowOpacity = interpolate(frame, [branch.delay * fps, (branch.delay + 0.35) * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          const rowX = interpolate(frame, [branch.delay * fps, (branch.delay + 0.35) * fps], [-24, 0], { easing: Easing.bezier(0.16, 1, 0.3, 1), extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          const lineProgress = interpolate(frame, [(branch.delay + 0.1) * fps, (branch.delay + 0.7) * fps], [0, 1], { easing: Easing.bezier(0.16, 1, 0.3, 1), extrapolateLeft: "clamp", extrapolateRight: "clamp" });

          return (
            <div key={branch.name} style={{
              opacity: rowOpacity,
              transform: `translateX(${rowX}px)`,
              display: "flex", alignItems: "center", gap: 16,
              background: `${branch.color}0d`,
              border: `1px solid ${branch.color}28`,
              borderLeft: `4px solid ${branch.color}`,
              borderRadius: 12, padding: "14px 20px",
            }}>
              {/* Icon + name */}
              <div style={{ display: "flex", alignItems: "center", gap: 12, width: 220, flexShrink: 0 }}>
                <span style={{ fontSize: 24 }}>{branch.icon}</span>
                <div>
                  <div style={{
                    fontFamily: "'SF Mono', 'Fira Code', monospace",
                    fontSize: 15, fontWeight: 700, color: branch.color,
                  }}>
                    {branch.name}
                  </div>
                  <div style={{ fontSize: 13, color: "#94A3B8", marginTop: 2 }}>{branch.role}</div>
                </div>
              </div>

              {/* Animated line */}
              <div style={{ flex: 1, position: "relative", height: 20 }}>
                <div style={{
                  position: "absolute", top: "50%", left: 5,
                  width: `calc(${lineProgress * 100}% - 10px)`,
                  height: 2,
                  background: `linear-gradient(90deg, ${branch.color}, ${branch.color}66)`,
                  transform: "translateY(-50%)",
                  boxShadow: `0 0 8px ${branch.color}44`,
                }} />
                <div style={{
                  position: "absolute", top: "50%", left: 0,
                  width: 10, height: 10, borderRadius: "50%",
                  background: branch.color,
                  transform: "translateY(-50%)",
                  boxShadow: `0 0 8px ${branch.color}`,
                  opacity: lineProgress > 0.05 ? 1 : 0,
                }} />
                <div style={{
                  position: "absolute", top: "50%",
                  left: `${Math.max(0, lineProgress * 100 - 1)}%`,
                  width: 10, height: 10, borderRadius: "50%",
                  background: branch.color,
                  transform: "translate(-50%, -50%)",
                  boxShadow: `0 0 8px ${branch.color}`,
                  opacity: lineProgress > 0.15 ? 1 : 0,
                }} />
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
