import { useCurrentFrame, useVideoConfig, interpolate, Easing, AbsoluteFill } from "remotion";

const LAYERS = [
  { num: 4, name: "응용 계층",       en: "Application",   icon: "🌐", color: "#3B82F6", examples: "HTTP, FTP, DNS, SMTP",       delay: 0.5 },
  { num: 3, name: "전송 계층",       en: "Transport",      icon: "🚚", color: "#10B981", examples: "TCP, UDP",                   delay: 0.9 },
  { num: 2, name: "인터넷 계층",     en: "Internet",       icon: "🗺️", color: "#8B5CF6", examples: "IP, ICMP, ARP",              delay: 1.3 },
  { num: 1, name: "네트워크 액세스", en: "Network Access", icon: "🔌", color: "#F59E0B", examples: "Ethernet, Wi-Fi, MAC",       delay: 1.7 },
];

export const LayersScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ease = Easing.bezier(0.16, 1, 0.3, 1);
  const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

  const titleOpacity = interpolate(frame, [0, 0.5 * fps], [0, 1], clamp);
  const titleY       = interpolate(frame, [0, 0.5 * fps], [-40, 0], { easing: ease, ...clamp });
  const arrowOpacity = interpolate(frame, [2.2 * fps, 2.7 * fps], [0, 1], clamp);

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
          TCP/IP <span style={{ color: "#3B82F6" }}>4계층 구조</span>
        </div>
        <div style={{ fontSize: 30, color: "#64748B", marginTop: 16 }}>
          각 계층은 독립적인 역할을 담당한다
        </div>
      </div>

      <div style={{ display: "flex", gap: 20, width: "100%", alignItems: "stretch" }}>
        {/* 레이어 스택 */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 12 }}>
          {LAYERS.map((l) => {
            const op = interpolate(frame, [l.delay * fps, (l.delay + 0.45) * fps], [0, 1], clamp);
            const tx = interpolate(frame, [l.delay * fps, (l.delay + 0.45) * fps], [-50, 0], { easing: ease, ...clamp });

            return (
              <div key={l.num} style={{
                opacity: op, transform: `translateX(${tx}px)`,
                display: "flex", alignItems: "center", gap: 16,
                background: `${l.color}0d`,
                border: `1.5px solid ${l.color}44`,
                borderLeft: `5px solid ${l.color}`,
                borderRadius: 16, padding: "20px 24px",
                boxShadow: `0 0 24px ${l.color}18`,
              }}>
                <div style={{ fontSize: 36, flexShrink: 0 }}>{l.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                    <div style={{
                      width: 26, height: 26, borderRadius: "50%",
                      background: l.color,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 14, fontWeight: 700, color: "white", flexShrink: 0,
                    }}>{l.num}</div>
                    <div style={{ fontSize: 24, fontWeight: 700, color: "#F1F5F9" }}>{l.name}</div>
                  </div>
                  <div style={{ fontSize: 18, color: "#64748B", fontFamily: "monospace" }}>{l.examples}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 양방향 화살표 */}
        <div style={{
          opacity: arrowOpacity,
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center", gap: 8,
          width: 80, flexShrink: 0,
        }}>
          <div style={{ fontSize: 18, color: "#3B82F6", fontWeight: 700 }}>송신</div>
          <div style={{ fontSize: 28, color: "#3B82F6" }}>↓</div>
          <div style={{
            width: 3, flex: 1,
            background: "linear-gradient(180deg, #3B82F6, #8B5CF6)",
            borderRadius: 2,
          }} />
          <div style={{ fontSize: 28, color: "#8B5CF6" }}>↑</div>
          <div style={{ fontSize: 18, color: "#8B5CF6", fontWeight: 700 }}>수신</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
