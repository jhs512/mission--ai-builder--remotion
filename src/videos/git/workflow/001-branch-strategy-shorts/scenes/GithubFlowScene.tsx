import { useCurrentFrame, useVideoConfig, interpolate, Easing, AbsoluteFill } from "remotion";

const STEPS = [
  { step: 1, icon: "🌿", label: "branch",  desc: "main에서 피처 브랜치 분기",      color: "#8B5CF6", delay: 0.5 },
  { step: 2, icon: "📝", label: "commit",  desc: "피처 브랜치에서 기능 개발",       color: "#10B981", delay: 1.0 },
  { step: 3, icon: "👀", label: "PR",      desc: "풀 리퀘스트로 코드 리뷰 요청",   color: "#F59E0B", delay: 1.5 },
  { step: 4, icon: "🔀", label: "merge",   desc: "리뷰 완료 후 main에 병합",       color: "#3B82F6", delay: 2.0 },
  { step: 5, icon: "🚀", label: "deploy",  desc: "병합 즉시 자동 배포",            color: "#EF4444", delay: 2.5 },
];

export const GithubFlowScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ease = Easing.bezier(0.16, 1, 0.3, 1);
  const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

  const titleOpacity = interpolate(frame, [0, 0.5 * fps], [0, 1], clamp);
  const titleY       = interpolate(frame, [0, 0.5 * fps], [-40, 0], { easing: ease, ...clamp });
  const ruleOpacity  = interpolate(frame, [3.1 * fps, 3.6 * fps], [0, 1], clamp);

  return (
    <AbsoluteFill style={{
      background: "linear-gradient(135deg, #0f1117 0%, #1a1f35 100%)",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      padding: "80px 60px",
      fontFamily: "'SF Pro Display', 'Helvetica Neue', sans-serif",
    }}>
      <div style={{ opacity: titleOpacity, transform: `translateY(${titleY}px)`, textAlign: "center", marginBottom: 44 }}>
        <div style={{ fontSize: 52, fontWeight: 800, color: "#F1F5F9", lineHeight: 1.15 }}>
          GitHub <span style={{ color: "#10B981" }}>Flow</span>
        </div>
        <div style={{ fontSize: 30, color: "#64748B", marginTop: 16 }}>
          단순하고 빠른 배포 중심 전략
        </div>
      </div>

      {/* 5단계 수직 파이프라인 */}
      <div style={{ display: "flex", width: "100%", gap: 0, marginBottom: 40 }}>
        {/* 연결선 */}
        <div style={{
          display: "flex", flexDirection: "column",
          alignItems: "center", paddingTop: 28, marginRight: 20, flexShrink: 0,
        }}>
          {STEPS.map((s, i) => {
            const lineOp = interpolate(frame, [(s.delay + 0.3) * fps, (s.delay + 0.7) * fps], [0, 1], clamp);
            return (
              <div key={s.step} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                <div style={{
                  width: 36, height: 36, borderRadius: "50%",
                  background: s.color, flexShrink: 0,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 16, fontWeight: 700, color: "white",
                  opacity: interpolate(frame, [s.delay * fps, (s.delay + 0.35) * fps], [0, 1], clamp),
                  boxShadow: `0 0 14px ${s.color}66`,
                }}>{s.step}</div>
                {i < STEPS.length - 1 && (
                  <div style={{
                    width: 3, height: 36, borderRadius: 2,
                    background: `linear-gradient(180deg, ${s.color}, ${STEPS[i + 1].color})`,
                    opacity: lineOp,
                  }} />
                )}
              </div>
            );
          })}
        </div>

        {/* 스텝 카드들 */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
          {STEPS.map((s) => {
            const op = interpolate(frame, [s.delay * fps, (s.delay + 0.4) * fps], [0, 1], clamp);
            const tx = interpolate(frame, [s.delay * fps, (s.delay + 0.4) * fps], [30, 0], { easing: ease, ...clamp });

            return (
              <div key={s.step} style={{
                opacity: op, transform: `translateX(${tx}px)`,
                display: "flex", alignItems: "center", gap: 16,
                background: `${s.color}0d`,
                border: `1.5px solid ${s.color}33`,
                borderLeft: `4px solid ${s.color}`,
                borderRadius: 14, padding: "16px 20px",
                minHeight: 62,
              }}>
                <div style={{ fontSize: 28, flexShrink: 0 }}>{s.icon}</div>
                <div>
                  <div style={{
                    fontSize: 22, fontWeight: 700, color: s.color,
                    fontFamily: "monospace", marginBottom: 4,
                  }}>{s.label}</div>
                  <div style={{ fontSize: 22, color: "#94A3B8" }}>{s.desc}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 핵심 규칙 */}
      <div style={{
        opacity: ruleOpacity,
        background: "rgba(16,185,129,0.1)",
        border: "1.5px solid rgba(16,185,129,0.4)",
        borderRadius: 14, padding: "18px 32px",
        fontSize: 26, color: "#34D399", textAlign: "center", width: "100%",
        fontWeight: 600,
      }}>
        ✅ main은 항상 배포 가능한 상태를 유지한다
      </div>
    </AbsoluteFill>
  );
};
