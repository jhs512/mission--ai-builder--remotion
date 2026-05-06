import { useCurrentFrame, useVideoConfig, interpolate, Easing, AbsoluteFill } from "remotion";

const STEPS = [
  { step: 1, from: "클라이언트", to: "서버",       msg: "SYN",         desc: "연결 요청",       color: "#3B82F6", delay: 0.7 },
  { step: 2, from: "서버",       to: "클라이언트", msg: "SYN-ACK",     desc: "요청 수락 + 확인", color: "#10B981", delay: 1.4 },
  { step: 3, from: "클라이언트", to: "서버",       msg: "ACK",         desc: "확인 완료",       color: "#8B5CF6", delay: 2.1 },
];

export const HandshakeScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ease = Easing.bezier(0.16, 1, 0.3, 1);
  const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

  const titleOpacity = interpolate(frame, [0, 0.5 * fps], [0, 1], clamp);
  const titleY       = interpolate(frame, [0, 0.5 * fps], [-40, 0], { easing: ease, ...clamp });
  const headerOp     = interpolate(frame, [0.3 * fps, 0.7 * fps], [0, 1], clamp);
  const resultOp     = interpolate(frame, [3.0 * fps, 3.6 * fps], [0, 1], clamp);

  const isFromClient = (step: typeof STEPS[0]) => step.from === "클라이언트";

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
          <span style={{ color: "#3B82F6" }}>3-Way</span> Handshake
        </div>
        <div style={{ fontSize: 30, color: "#64748B", marginTop: 16 }}>
          TCP 연결 수립의 세 단계
        </div>
      </div>

      {/* 클라이언트 / 서버 헤더 */}
      <div style={{
        opacity: headerOp,
        display: "flex", justifyContent: "space-between", width: "100%", marginBottom: 24,
      }}>
        {["🖥️ 클라이언트", "🖥️ 서버"].map((label) => (
          <div key={label} style={{
            background: "rgba(30,33,48,0.9)",
            border: "1.5px solid rgba(59,130,246,0.35)",
            borderRadius: 14, padding: "14px 28px",
            fontSize: 24, fontWeight: 700, color: "#94A3B8",
          }}>
            {label}
          </div>
        ))}
      </div>

      {/* 3단계 */}
      <div style={{ display: "flex", flexDirection: "column", gap: 20, width: "100%", marginBottom: 36 }}>
        {STEPS.map((s) => {
          const op  = interpolate(frame, [s.delay * fps, (s.delay + 0.45) * fps], [0, 1], clamp);
          const arrowWidth = interpolate(frame, [s.delay * fps, (s.delay + 0.45) * fps], [0, 1], { easing: ease, ...clamp });
          const fromClient = isFromClient(s);

          return (
            <div key={s.step} style={{
              opacity: op,
              display: "flex", alignItems: "center", gap: 12,
              flexDirection: fromClient ? "row" : "row-reverse",
            }}>
              {/* 스텝 번호 */}
              <div style={{
                width: 36, height: 36, borderRadius: "50%",
                background: s.color, flexShrink: 0,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 16, fontWeight: 700, color: "white",
              }}>{s.step}</div>

              {/* 화살표 + 메시지 */}
              <div style={{
                flex: 1, display: "flex", flexDirection: "column",
                alignItems: "center", gap: 6,
              }}>
                <div style={{
                  fontSize: 28, fontWeight: 800, color: s.color,
                  fontFamily: "monospace",
                }}>{s.msg}</div>
                <div style={{
                  width: "100%", height: 4, borderRadius: 2,
                  background: `linear-gradient(${fromClient ? "90deg" : "270deg"}, ${s.color}, ${s.color}44)`,
                  transformOrigin: fromClient ? "left" : "right",
                  transform: `scaleX(${arrowWidth})`,
                }} />
                <div style={{ fontSize: 22, color: "#64748B" }}>{s.desc}</div>
              </div>

              {/* 방향 표시 (빈 공간 균형) */}
              <div style={{ width: 36, flexShrink: 0 }} />
            </div>
          );
        })}
      </div>

      {/* 연결 완료 */}
      <div style={{
        opacity: resultOp,
        background: "rgba(16,185,129,0.1)",
        border: "1.5px solid rgba(16,185,129,0.4)",
        borderRadius: 14, padding: "18px 32px",
        fontSize: 26, color: "#34D399", textAlign: "center", width: "100%",
        fontWeight: 600,
      }}>
        ✅ 연결 수립 완료 — 데이터 전송 시작
      </div>
    </AbsoluteFill>
  );
};
