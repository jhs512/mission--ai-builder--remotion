import { useCurrentFrame, useVideoConfig, interpolate, Easing, AbsoluteFill } from "remotion";

const HOPS = ["🖥️", "📡", "🔀", "📡", "🖥️"];
const HOP_LABELS = ["클라이언트", "", "라우터", "", "서버"];

const PACKETS = [
  { id: 1, color: "#10B981", label: "PKT 1", loseAt: 1.0, delay: 1.2 },
  { id: 2, color: "#EF4444", label: "PKT 2", loseAt: 0.45, delay: 1.8 },
  { id: 3, color: "#F59E0B", label: "PKT 3", loseAt: 0.75, delay: 2.4 },
];

const PROBLEMS = [
  { text: "패킷 손실", color: "#EF4444" },
  { text: "순서 뒤바뀜", color: "#F59E0B" },
  { text: "중복 수신", color: "#8B5CF6" },
];

export const ProblemScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [0, 0.5 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const titleY = interpolate(frame, [0, 0.5 * fps], [-30, 0], { easing: Easing.bezier(0.16, 1, 0.3, 1), extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const topologyOpacity = interpolate(frame, [0.4 * fps, 0.9 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const problemOpacity = interpolate(frame, [3.5 * fps, 4 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{
      background: "linear-gradient(135deg, #0f1117 0%, #1a1f35 100%)",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      padding: "80px 60px",
      fontFamily: "'SF Pro Display', 'Helvetica Neue', sans-serif",
    }}>
      {/* Title */}
      <div style={{ opacity: titleOpacity, transform: `translateY(${titleY}px)`, textAlign: "center", marginBottom: 52 }}>
        <div style={{ fontSize: 44, fontWeight: 700, color: "#F1F5F9" }}>
          문제: <span style={{ color: "#EF4444" }}>데이터 전달의 어려움</span>
        </div>
        <div style={{ fontSize: 20, color: "#64748B", marginTop: 12 }}>
          인터넷에서 패킷은 수많은 장비를 거쳐 전달된다
        </div>
      </div>

      {/* Network topology */}
      <div style={{ opacity: topologyOpacity, position: "relative", width: "100%", marginBottom: 48 }}>
        {/* Nodes row */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
          {HOPS.map((icon, i) => (
            <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, zIndex: 2 }}>
              <div style={{
                width: i === 0 || i === 4 ? 60 : 44,
                height: i === 0 || i === 4 ? 60 : 44,
                borderRadius: 14,
                background: i === 0 || i === 4 ? "rgba(59,130,246,0.2)" : "rgba(100,116,139,0.2)",
                border: `2px solid ${i === 0 || i === 4 ? "#3B82F6" : "#475569"}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: i === 0 || i === 4 ? 30 : 28,
              }}>{icon}</div>
              {HOP_LABELS[i] && (
                <div style={{ fontSize: 13, color: i === 0 || i === 4 ? "#60A5FA" : "#64748B", fontWeight: 600 }}>
                  {HOP_LABELS[i]}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Connection line */}
        <div style={{
          position: "absolute",
          top: 30, left: 30, right: 30, height: 2,
          background: "linear-gradient(90deg, #3B82F6, #475569, #475569, #475569, #3B82F6)",
          opacity: 0.4,
          zIndex: 1,
        }} />

        {/* Animated packets */}
        {PACKETS.map((pkt) => {
          const start = pkt.delay * fps;
          const rawProgress = interpolate(frame, [start, start + 1.8 * fps], [0, 1], {
            easing: Easing.bezier(0.4, 0, 0.6, 1),
            extrapolateLeft: "clamp", extrapolateRight: "clamp",
          });
          const progress = Math.min(rawProgress, pkt.loseAt);
          const isLost = rawProgress > pkt.loseAt && pkt.loseAt < 1.0;
          const opacity = isLost
            ? interpolate(frame, [start + pkt.loseAt * 1.8 * fps, start + pkt.loseAt * 1.8 * fps + 15], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
            : interpolate(frame, [start, start + 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

          const leftPct = progress * 86 + 2;

          return (
            <div key={pkt.id} style={{
              position: "absolute",
              top: 14,
              left: `${leftPct}%`,
              opacity,
              zIndex: 3,
              display: "flex", flexDirection: "column", alignItems: "center", gap: 4,
              transform: "translateX(-50%)",
            }}>
              <div style={{ fontSize: 11, color: pkt.color, fontWeight: 700, fontFamily: "monospace" }}>
                {isLost ? "✗" : pkt.label}
              </div>
              <div style={{
                width: 32, height: 20, borderRadius: 4,
                background: pkt.color + "33",
                border: `2px solid ${pkt.color}`,
                boxShadow: `0 0 8px ${pkt.color}88`,
              }} />
            </div>
          );
        })}
      </div>

      {/* Problem badges - vertical stack */}
      <div style={{ opacity: problemOpacity, display: "flex", flexDirection: "column", gap: 12, width: "100%" }}>
        {PROBLEMS.map((p) => (
          <div key={p.text} style={{
            background: p.color + "18",
            border: `1.5px solid ${p.color}55`,
            borderRadius: 10,
            padding: "14px 28px",
            fontSize: 18,
            fontWeight: 700,
            color: p.color,
            textAlign: "center",
          }}>
            ⚠️ {p.text}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
