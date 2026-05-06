import { useCurrentFrame, useVideoConfig, interpolate, Easing, AbsoluteFill } from "remotion";

const BRANCHES = [
  { name: "main",      color: "#3B82F6", icon: "🔒", role: "배포 가능한 안정 버전",   delay: 0.4 },
  { name: "develop",   color: "#10B981", icon: "🔧", role: "개발 통합 브랜치",        delay: 0.85 },
  { name: "feature/*", color: "#8B5CF6", icon: "✨", role: "기능 개발",               delay: 1.3 },
  { name: "release/*", color: "#F59E0B", icon: "📦", role: "배포 준비 · QA",         delay: 1.75 },
  { name: "hotfix/*",  color: "#EF4444", icon: "🚨", role: "긴급 버그 수정",          delay: 2.2 },
];

export const GitFlowScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ease = Easing.bezier(0.16, 1, 0.3, 1);
  const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

  const titleOpacity = interpolate(frame, [0, 0.5 * fps], [0, 1], clamp);
  const titleY       = interpolate(frame, [0, 0.5 * fps], [-40, 0], { easing: ease, ...clamp });

  return (
    <AbsoluteFill style={{
      background: "linear-gradient(135deg, #0f1117 0%, #1a1f35 100%)",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      padding: "80px 60px",
      fontFamily: "'SF Pro Display', 'Helvetica Neue', sans-serif",
    }}>
      <div style={{ opacity: titleOpacity, transform: `translateY(${titleY}px)`, textAlign: "center", marginBottom: 48 }}>
        <div style={{ fontSize: 52, fontWeight: 800, color: "#F1F5F9", lineHeight: 1.15 }}>
          Git <span style={{ color: "#10B981" }}>Flow</span>
        </div>
        <div style={{ fontSize: 30, color: "#64748B", marginTop: 16 }}>
          5가지 브랜치로 릴리스를 관리한다
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 18, width: "100%" }}>
        {BRANCHES.map((branch) => {
          const op          = interpolate(frame, [branch.delay * fps, (branch.delay + 0.35) * fps], [0, 1], clamp);
          const tx          = interpolate(frame, [branch.delay * fps, (branch.delay + 0.35) * fps], [-40, 0], { easing: ease, ...clamp });
          const lineProgress = interpolate(frame, [(branch.delay + 0.1) * fps, (branch.delay + 0.7) * fps], [0, 1], { easing: ease, ...clamp });

          return (
            <div key={branch.name} style={{
              opacity: op, transform: `translateX(${tx}px)`,
              display: "flex", alignItems: "center", gap: 20,
              background: `${branch.color}0d`,
              border: `1.5px solid ${branch.color}33`,
              borderLeft: `5px solid ${branch.color}`,
              borderRadius: 16, padding: "20px 24px",
            }}>
              <div style={{ fontSize: 32, flexShrink: 0 }}>{branch.icon}</div>
              <div style={{ width: 200, flexShrink: 0 }}>
                <div style={{
                  fontFamily: "'SF Mono', 'Fira Code', monospace",
                  fontSize: 22, fontWeight: 700, color: branch.color,
                  marginBottom: 4,
                }}>
                  {branch.name}
                </div>
                <div style={{ fontSize: 20, color: "#94A3B8" }}>{branch.role}</div>
              </div>

              {/* 애니메이션 선 */}
              <div style={{ flex: 1, position: "relative", height: 20 }}>
                <div style={{
                  position: "absolute", top: "50%", left: 5,
                  width: `calc(${lineProgress * 100}% - 10px)`, height: 3,
                  background: `linear-gradient(90deg, ${branch.color}, ${branch.color}55)`,
                  transform: "translateY(-50%)",
                  boxShadow: `0 0 8px ${branch.color}55`,
                }} />
                {lineProgress > 0.05 && (
                  <div style={{
                    position: "absolute", top: "50%", left: 0,
                    width: 10, height: 10, borderRadius: "50%",
                    background: branch.color, transform: "translateY(-50%)",
                    boxShadow: `0 0 10px ${branch.color}`,
                  }} />
                )}
                {lineProgress > 0.15 && (
                  <div style={{
                    position: "absolute", top: "50%",
                    left: `${Math.max(0, lineProgress * 100 - 1)}%`,
                    width: 10, height: 10, borderRadius: "50%",
                    background: branch.color, transform: "translate(-50%, -50%)",
                    boxShadow: `0 0 10px ${branch.color}`,
                  }} />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
