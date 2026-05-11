import { useCurrentFrame, useVideoConfig, interpolate, Easing, AbsoluteFill } from "remotion";

export interface BulletItem {
  text: string;
  delay: number;
}

export interface OutroSceneProps {
  title: string;
  titleHighlight?: string;
  bullets: BulletItem[];
  badge?: string;
}

export const OutroScene: React.FC<OutroSceneProps> = ({ title, titleHighlight, bullets, badge }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [0, 0.6 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const titleScale = interpolate(frame, [0, 0.6 * fps], [0.8, 1], {
    easing: Easing.bezier(0.34, 1.56, 0.64, 1),
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  const badgeOpacity = interpolate(frame, [2.5 * fps, 3 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{
      background: "linear-gradient(135deg, #0f1117 0%, #1a1f35 100%)",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      padding: "80px 60px",
      fontFamily: "'SF Pro Display', 'Helvetica Neue', sans-serif",
      position: "relative", overflow: "hidden",
    }}>
      <div style={{
        position: "absolute", top: "50%", left: "50%",
        width: 600, height: 600, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%)",
        transform: "translate(-50%, -50%)", pointerEvents: "none",
      }} />

      <div style={{
        opacity: titleOpacity, transform: `scale(${titleScale})`,
        textAlign: "center", marginBottom: 48,
      }}>
        <div style={{ fontSize: 56, fontWeight: 800, color: "#F1F5F9" }}>
          {title}{titleHighlight && <> <span style={{ color: "#3B82F6" }}>{titleHighlight}</span></>}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 20, width: "100%" }}>
        {bullets.map((s, i) => {
          const opacity = interpolate(frame, [s.delay * fps, (s.delay + 0.4) * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          const x = interpolate(frame, [s.delay * fps, (s.delay + 0.4) * fps], [40, 0], { easing: Easing.bezier(0.16, 1, 0.3, 1), extrapolateLeft: "clamp", extrapolateRight: "clamp" });

          return (
            <div key={i} style={{
              opacity, transform: `translateX(${x}px)`,
              display: "flex", alignItems: "center", gap: 16,
              background: "rgba(30,33,48,0.7)",
              border: "1px solid rgba(59,130,246,0.2)",
              borderRadius: 12, padding: "20px 28px",
            }}>
              <div style={{
                width: 32, height: 32, borderRadius: "50%",
                background: "linear-gradient(135deg, #3B82F6, #8B5CF6)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 15, fontWeight: 700, color: "white", flexShrink: 0,
              }}>
                {i + 1}
              </div>
              <div style={{ fontSize: 26, color: "#E2E8F0", fontWeight: 500 }}>{s.text}</div>
            </div>
          );
        })}
      </div>

      {badge && (
        <div style={{
          opacity: badgeOpacity, marginTop: 48,
          fontSize: 30, fontWeight: 700, color: "#3B82F6",
          fontFamily: "'SF Mono', 'Fira Code', monospace",
        }}>
          {badge}
        </div>
      )}
    </AbsoluteFill>
  );
};
