import { useCurrentFrame, useVideoConfig, interpolate, Easing, AbsoluteFill } from "remotion";

const PROBLEMS = [
  { icon: "📦", label: "패킷 손실",       desc: "중간 장비가 패킷을 드롭", color: "#EF4444", delay: 0.6 },
  { icon: "🔀", label: "순서 뒤바뀜",     desc: "패킷이 다른 경로로 도착", color: "#F59E0B", delay: 1.0 },
  { icon: "♊", label: "중복 수신",        desc: "같은 패킷이 여러 번 도착", color: "#8B5CF6", delay: 1.4 },
];

export const ProblemScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ease = Easing.bezier(0.16, 1, 0.3, 1);
  const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

  const titleOpacity = interpolate(frame, [0, 0.5 * fps], [0, 1], clamp);
  const titleY       = interpolate(frame, [0, 0.5 * fps], [-40, 0], { easing: ease, ...clamp });

  const pathOpacity  = interpolate(frame, [0.4 * fps, 0.9 * fps], [0, 1], clamp);
  const warnOpacity  = interpolate(frame, [2.2 * fps, 2.7 * fps], [0, 1], clamp);

  return (
    <AbsoluteFill style={{
      background: "linear-gradient(135deg, #0f1117 0%, #1a1f35 100%)",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      padding: "80px 60px",
      fontFamily: "'SF Pro Display', 'Helvetica Neue', sans-serif",
    }}>
      <div style={{ opacity: titleOpacity, transform: `translateY(${titleY}px)`, textAlign: "center", marginBottom: 52 }}>
        <div style={{ fontSize: 52, fontWeight: 800, color: "#F1F5F9", lineHeight: 1.15 }}>
          인터넷의 <span style={{ color: "#EF4444" }}>세 가지 문제</span>
        </div>
        <div style={{ fontSize: 30, color: "#64748B", marginTop: 16 }}>
          데이터가 목적지까지 가는 여정
        </div>
      </div>

      {/* 네트워크 경로 시각화 */}
      <div style={{
        opacity: pathOpacity,
        width: "100%", marginBottom: 40,
        display: "flex", alignItems: "center", justifyContent: "center", gap: 12,
      }}>
        {["🖥️ 클라이언트", "📡 라우터", "🔌 스위치", "🖥️ 서버"].map((node, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{
              background: "rgba(30,33,48,0.9)",
              border: "1.5px solid rgba(59,130,246,0.35)",
              borderRadius: 12, padding: "12px 16px",
              fontSize: 18, color: "#94A3B8", textAlign: "center",
              fontWeight: 600, whiteSpace: "nowrap" as const,
            }}>
              {node}
            </div>
            {i < 3 && <div style={{ fontSize: 20, color: "#3B82F6", fontWeight: 700 }}>→</div>}
          </div>
        ))}
      </div>

      {/* 문제 목록 */}
      <div style={{ display: "flex", flexDirection: "column", gap: 20, width: "100%", marginBottom: 36 }}>
        {PROBLEMS.map((p) => {
          const op = interpolate(frame, [p.delay * fps, (p.delay + 0.45) * fps], [0, 1], clamp);
          const tx = interpolate(frame, [p.delay * fps, (p.delay + 0.45) * fps], [-40, 0], { easing: ease, ...clamp });

          return (
            <div key={p.label} style={{
              opacity: op, transform: `translateX(${tx}px)`,
              display: "flex", alignItems: "center", gap: 20,
              background: `${p.color}0d`,
              border: `1.5px solid ${p.color}44`,
              borderLeft: `5px solid ${p.color}`,
              borderRadius: 16, padding: "22px 28px",
            }}>
              <div style={{ fontSize: 40, flexShrink: 0 }}>{p.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 28, fontWeight: 700, color: p.color, marginBottom: 6 }}>{p.label}</div>
                <div style={{ fontSize: 24, color: "#94A3B8" }}>{p.desc}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 해결 예고 */}
      <div style={{
        opacity: warnOpacity,
        background: "rgba(59,130,246,0.08)",
        border: "1.5px solid rgba(59,130,246,0.3)",
        borderRadius: 14, padding: "18px 32px",
        fontSize: 26, color: "#60A5FA", textAlign: "center", width: "100%",
      }}>
        🔧 TCP/IP가 이 모든 문제를 해결한다
      </div>
    </AbsoluteFill>
  );
};
