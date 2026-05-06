import { useCurrentFrame, useVideoConfig, interpolate, Easing, AbsoluteFill } from "remotion";

const STEPS = [
  { label: "SYN",     dir: "→", from: "client", desc: "연결 요청",    color: "#3B82F6", delay: 0.8 },
  { label: "SYN-ACK", dir: "←", from: "server", desc: "수락 + 확인", color: "#10B981", delay: 1.8 },
  { label: "ACK",     dir: "→", from: "client", desc: "확인 완료",   color: "#8B5CF6", delay: 2.8 },
];

export const HandshakeScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [0, 0.5 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const titleY = interpolate(frame, [0, 0.5 * fps], [-30, 0], { easing: Easing.bezier(0.16, 1, 0.3, 1), extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const clientOpacity = interpolate(frame, [0.3 * fps, 0.7 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const serverOpacity = interpolate(frame, [0.5 * fps, 0.9 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const connectedOpacity = interpolate(frame, [3.8 * fps, 4.3 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const connectedScale = interpolate(frame, [3.8 * fps, 4.3 * fps], [0.7, 1], {
    easing: Easing.bezier(0.34, 1.56, 0.64, 1),
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{
      background: "linear-gradient(135deg, #0f1117 0%, #1a1f35 100%)",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      padding: "80px 60px 60px",
      fontFamily: "'SF Pro Display', 'Helvetica Neue', sans-serif",
    }}>
      {/* Title */}
      <div style={{ opacity: titleOpacity, transform: `translateY(${titleY}px)`, textAlign: "center", marginBottom: 48 }}>
        <div style={{ fontSize: 44, fontWeight: 700, color: "#F1F5F9" }}>
          TCP <span style={{ color: "#3B82F6" }}>3-way Handshake</span>
        </div>
        <div style={{ fontSize: 20, color: "#64748B", marginTop: 12 }}>
          연결 수립을 위한 세 단계 메시지 교환
        </div>
      </div>

      {/* Diagram */}
      <div style={{ display: "flex", alignItems: "flex-start", width: "100%", gap: 0, position: "relative" }}>
        {/* Client */}
        <div style={{ opacity: clientOpacity, display: "flex", flexDirection: "column", alignItems: "center", width: 140, flexShrink: 0 }}>
          <div style={{
            background: "rgba(59,130,246,0.15)",
            border: "2px solid #3B82F6",
            borderRadius: 14, padding: "16px 24px",
            textAlign: "center", width: "100%",
          }}>
            <div style={{ fontSize: 36 }}>🖥️</div>
            <div style={{ fontSize: 18, fontWeight: 700, color: "#60A5FA", marginTop: 8 }}>클라이언트</div>
          </div>
          <div style={{ width: 2, height: 220, background: "rgba(59,130,246,0.25)", marginTop: 0 }} />
        </div>

        {/* Message arrows */}
        <div style={{ flex: 1, paddingTop: 68, display: "flex", flexDirection: "column", gap: 0 }}>
          {STEPS.map((step, i) => {
            const arrowProgress = interpolate(frame, [step.delay * fps, (step.delay + 0.6) * fps], [0, 1], {
              easing: Easing.bezier(0.16, 1, 0.3, 1),
              extrapolateLeft: "clamp", extrapolateRight: "clamp",
            });
            const labelOpacity = interpolate(frame, [(step.delay + 0.3) * fps, (step.delay + 0.7) * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            const isRight = step.dir === "→";

            return (
              <div key={i} style={{ height: 80, display: "flex", alignItems: "center", position: "relative" }}>
                {/* Arrow line */}
                <div style={{
                  position: "absolute",
                  left: isRight ? 0 : "auto",
                  right: isRight ? "auto" : 0,
                  width: `${arrowProgress * 100}%`,
                  height: 2,
                  background: step.color,
                  boxShadow: `0 0 8px ${step.color}88`,
                }} />
                {/* Arrowhead */}
                <div style={{
                  position: "absolute",
                  left: isRight ? "calc(100% - 8px)" : "auto",
                  right: isRight ? "auto" : "calc(100% - 8px)",
                  fontSize: 20, color: step.color,
                  lineHeight: 1,
                  opacity: interpolate(frame, [(step.delay + 0.51) * fps, (step.delay + 0.6) * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
                }}>
                  {isRight ? "▶" : "◀"}
                </div>
                {/* Label */}
                <div style={{
                  opacity: labelOpacity,
                  position: "absolute",
                  left: "50%", transform: "translateX(-50%)",
                  top: -24,
                  display: "flex", flexDirection: "column", alignItems: "center", gap: 2,
                }}>
                  <div style={{
                    background: step.color + "22",
                    border: `1.5px solid ${step.color}`,
                    borderRadius: 8, padding: "4px 16px",
                    fontSize: 18, fontWeight: 800,
                    color: step.color, fontFamily: "monospace",
                  }}>
                    {step.label}
                  </div>
                  <div style={{ fontSize: 13, color: "#94A3B8" }}>{step.desc}</div>
                </div>
              </div>
            );
          })}

          {/* Connected badge */}
          <div style={{
            opacity: connectedOpacity,
            transform: `scale(${connectedScale})`,
            marginTop: 16,
            background: "rgba(16,185,129,0.15)",
            border: "2px solid #10B981",
            borderRadius: 12,
            padding: "14px 32px",
            textAlign: "center",
            fontSize: 20, fontWeight: 700, color: "#34D399",
          }}>
            ✅ 연결 수립 완료 — 데이터 전송 시작
          </div>
        </div>

        {/* Server */}
        <div style={{ opacity: serverOpacity, display: "flex", flexDirection: "column", alignItems: "center", width: 140, flexShrink: 0 }}>
          <div style={{
            background: "rgba(16,185,129,0.15)",
            border: "2px solid #10B981",
            borderRadius: 14, padding: "16px 24px",
            textAlign: "center", width: "100%",
          }}>
            <div style={{ fontSize: 36 }}>🗄️</div>
            <div style={{ fontSize: 18, fontWeight: 700, color: "#34D399", marginTop: 8 }}>서버</div>
          </div>
          <div style={{ width: 2, height: 220, background: "rgba(16,185,129,0.25)", marginTop: 0 }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
