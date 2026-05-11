import { useCurrentFrame, useVideoConfig, interpolate, Easing, AbsoluteFill } from "remotion";

const LAYERS = [
  { name: "응용 계층",           en: "Application Layer",    protocols: "HTTP · FTP · SMTP · DNS", color: "#3B82F6", delay: 2.0 },
  { name: "전송 계층",           en: "Transport Layer",      protocols: "TCP · UDP",               color: "#10B981", delay: 1.5 },
  { name: "인터넷 계층",         en: "Internet Layer",       protocols: "IP · ICMP · ARP",         color: "#8B5CF6", delay: 1.0 },
  { name: "네트워크 액세스 계층", en: "Network Access Layer", protocols: "Ethernet · Wi-Fi",        color: "#F59E0B", delay: 0.5 },
];

export const LayersScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [0, 0.5 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const titleY = interpolate(frame, [0, 0.5 * fps], [-30, 0], { easing: Easing.bezier(0.16, 1, 0.3, 1), extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{
      background: "linear-gradient(135deg, #0f1117 0%, #1a1f35 100%)",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      padding: "80px 60px",
      fontFamily: "'SF Pro Display', 'Helvetica Neue', sans-serif",
    }}>
      <div style={{ opacity: titleOpacity, transform: `translateY(${titleY}px)`, textAlign: "center", marginBottom: 40 }}>
        <div style={{ fontSize: 48, fontWeight: 700, color: "#F1F5F9" }}>
          TCP/IP <span style={{ color: "#3B82F6" }}>4계층 모델</span>
        </div>
        <div style={{ fontSize: 20, color: "#64748B", marginTop: 12 }}>
          각 계층은 독립적인 역할을 담당한다
        </div>
      </div>

      {/* Layer stack - full width */}
      <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 16 }}>
        {LAYERS.map((layer) => {
          const opacity = interpolate(frame, [layer.delay * fps, (layer.delay + 0.5) * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          const y = interpolate(frame, [layer.delay * fps, (layer.delay + 0.5) * fps], [30, 0], { easing: Easing.bezier(0.16, 1, 0.3, 1), extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          const protocolOpacity = interpolate(frame, [(layer.delay + 0.5) * fps, (layer.delay + 1.0) * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

          return (
            <div key={layer.name} style={{
              opacity, transform: `translateY(${y}px)`,
              background: layer.color + "18",
              border: `2px solid ${layer.color}55`,
              borderLeft: `6px solid ${layer.color}`,
              borderRadius: 12,
              padding: "20px 24px",
              display: "flex", alignItems: "center", justifyContent: "space-between",
            }}>
              <div>
                <div style={{ fontSize: 22, fontWeight: 700, color: "#F1F5F9" }}>{layer.name}</div>
                <div style={{ fontSize: 14, color: "#64748B", marginTop: 2 }}>{layer.en}</div>
              </div>
              <div style={{
                opacity: protocolOpacity,
                background: layer.color + "22",
                border: `1px solid ${layer.color}44`,
                borderRadius: 8,
                padding: "6px 16px",
                fontSize: 14,
                fontFamily: "'SF Mono', 'Fira Code', monospace",
                color: layer.color,
                fontWeight: 600,
              }}>
                {layer.protocols}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
