import { useCurrentFrame, useVideoConfig, interpolate, Easing, AbsoluteFill } from "remotion";

export interface RowItem {
  icon: string;
  title: string;
  desc: string;
  isCode?: boolean;
  delay: number;
}

export interface RowListSceneProps {
  title: string;
  titleHighlight?: string;
  accentColor?: string;
  subtitle?: string;
  items: RowItem[];
}

export const RowListScene: React.FC<RowListSceneProps> = ({
  title, titleHighlight, accentColor = "#F59E0B", subtitle, items,
}) => {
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
      <div style={{ opacity: titleOpacity, transform: `translateY(${titleY}px)`, textAlign: "center", marginBottom: 48 }}>
        <div style={{ fontSize: 48, fontWeight: 700, color: "#F1F5F9" }}>
          {title}{titleHighlight && <> <span style={{ color: accentColor }}>{titleHighlight}</span></>}
        </div>
        {subtitle && <div style={{ fontSize: 28, color: "#64748B", marginTop: 12 }}>{subtitle}</div>}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 20, width: "100%" }}>
        {items.map((p) => {
          const opacity = interpolate(frame, [p.delay * fps, (p.delay + 0.5) * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          const x = interpolate(frame, [p.delay * fps, (p.delay + 0.5) * fps], [-40, 0], { easing: Easing.bezier(0.16, 1, 0.3, 1), extrapolateLeft: "clamp", extrapolateRight: "clamp" });

          const isGood = p.icon === "✅";
          const borderColor = isGood ? "#10B981" : accentColor;
          const bgColor = isGood ? "rgba(16,185,129,0.08)" : `${accentColor}14`;

          return (
            <div key={p.title} style={{
              opacity, transform: `translateX(${x}px)`,
              background: bgColor, border: `1.5px solid ${borderColor}44`,
              borderRadius: 14, padding: "20px 28px",
              display: "flex", alignItems: "flex-start", gap: 20,
              borderLeft: `4px solid ${borderColor}`,
            }}>
              <div style={{ fontSize: 42, flexShrink: 0, marginTop: 2 }}>{p.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 28, fontWeight: 700, color: "#F1F5F9", marginBottom: 8 }}>{p.title}</div>
                {p.isCode ? (
                  <pre style={{
                    fontSize: 20, fontFamily: "'SF Mono', 'Fira Code', monospace",
                    color: "#34D399", background: "#0F1117",
                    borderRadius: 8, padding: "12px 16px", margin: 0,
                    border: "1px solid rgba(16,185,129,0.2)", lineHeight: 1.6,
                  }}>
                    {p.desc}
                  </pre>
                ) : (
                  <div style={{ fontSize: 24, color: "#94A3B8", lineHeight: 1.7, whiteSpace: "pre-line" }}>{p.desc}</div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
