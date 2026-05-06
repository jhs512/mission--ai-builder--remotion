import { useCurrentFrame, useVideoConfig, interpolate, Easing, AbsoluteFill } from "remotion";

export interface CardItem {
  icon: string;
  title: string;
  desc: string;
  code?: string;
  color: string;
  delay: number;
}

export interface CardListSceneProps {
  title: string;
  titleHighlight?: string;
  subtitle?: string;
  items: CardItem[];
}

export const CardListScene: React.FC<CardListSceneProps> = ({ title, titleHighlight, subtitle, items }) => {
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
      <div style={{ opacity: titleOpacity, transform: `translateY(${titleY}px)`, textAlign: "center", marginBottom: 56 }}>
        <div style={{ fontSize: 48, fontWeight: 700, color: "#F1F5F9" }}>
          {title}{titleHighlight && <> <span style={{ color: "#3B82F6" }}>{titleHighlight}</span></>}
        </div>
        {subtitle && <div style={{ fontSize: 26, color: "#64748B", marginTop: 12 }}>{subtitle}</div>}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 20, width: "100%" }}>
        {items.map((c) => {
          const opacity = interpolate(frame, [c.delay * fps, (c.delay + 0.5) * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          const y = interpolate(frame, [c.delay * fps, (c.delay + 0.5) * fps], [60, 0], { easing: Easing.bezier(0.16, 1, 0.3, 1), extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          const codeOpacity = interpolate(frame, [(c.delay + 0.6) * fps, (c.delay + 1) * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

          return (
            <div key={c.title} style={{
              opacity, transform: `translateY(${y}px)`,
              background: "rgba(30,33,48,0.9)",
              border: `1.5px solid ${c.color}55`,
              borderLeft: `4px solid ${c.color}`,
              borderRadius: 16,
              padding: "24px 28px",
              display: "flex", flexDirection: "row", gap: 16,
              alignItems: "center",
              boxShadow: `0 0 30px ${c.color}22`,
            }}>
              {/* Emoji icon */}
              <div style={{ fontSize: 48, width: 80, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                {c.icon}
              </div>

              {/* Divider */}
              <div style={{
                width: 3, height: 60, background: c.color,
                borderRadius: 2, flexShrink: 0,
              }} />

              {/* Content */}
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 28, fontWeight: 700, color: "#F1F5F9", marginBottom: 8 }}>{c.title}</div>
                <div style={{ fontSize: 22, color: "#94A3B8", lineHeight: 1.6, whiteSpace: "pre-line" }}>{c.desc}</div>
                {c.code && (
                  <div style={{
                    opacity: codeOpacity, marginTop: 12,
                    background: "#0F1117", border: `1px solid ${c.color}33`,
                    borderRadius: 8, padding: "12px 16px",
                    fontSize: 18, fontFamily: "'SF Mono', 'Fira Code', monospace",
                    color: c.color,
                  }}>
                    {c.code}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
