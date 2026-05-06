import { useCurrentFrame, useVideoConfig, interpolate, Easing, AbsoluteFill } from "remotion";
import { CONTENT } from "../../001-threadlocal/content";

const { title, titleHighlight, subtitle, items } = CONTENT.scenes.warning;

export const WarningScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ease = Easing.bezier(0.16, 1, 0.3, 1);
  const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

  const titleOpacity = interpolate(frame, [0, 0.5 * fps], [0, 1], clamp);
  const titleY       = interpolate(frame, [0, 0.5 * fps], [-30, 0], { easing: ease, ...clamp });

  return (
    <AbsoluteFill style={{
      background: "linear-gradient(135deg, #0f1117 0%, #1a1f35 100%)",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      padding: "80px 60px",
      fontFamily: "'SF Pro Display', 'Helvetica Neue', sans-serif",
    }}>
      <div style={{ opacity: titleOpacity, transform: `translateY(${titleY}px)`, textAlign: "center", marginBottom: 52 }}>
        <div style={{ fontSize: 50, fontWeight: 700, color: "#F1F5F9" }}>
          {title} <span style={{ color: "#F59E0B" }}>{titleHighlight}</span>
        </div>
        {subtitle && <div style={{ fontSize: 28, color: "#64748B", marginTop: 14 }}>{subtitle}</div>}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 20, width: "100%" }}>
        {items.map((p) => {
          const isGood = p.icon === "✅";
          const accentColor = isGood ? "#10B981" : "#F59E0B";
          const op = interpolate(frame, [p.delay * fps, (p.delay + 0.45) * fps], [0, 1], clamp);
          const tx = interpolate(frame, [p.delay * fps, (p.delay + 0.45) * fps], [-40, 0], { easing: ease, ...clamp });

          return (
            <div key={p.title} style={{
              opacity: op, transform: `translateX(${tx}px)`,
              display: "flex", alignItems: "flex-start", gap: 20,
              background: isGood ? "rgba(16,185,129,0.08)" : "rgba(245,158,11,0.08)",
              border: `1.5px solid ${accentColor}44`,
              borderLeft: `5px solid ${accentColor}`,
              borderRadius: 16, padding: "24px 28px",
            }}>
              <div style={{ fontSize: 36, flexShrink: 0, marginTop: 2 }}>{p.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 28, fontWeight: 700, color: "#F1F5F9", marginBottom: 10 }}>{p.title}</div>
                {p.isCode ? (
                  <pre style={{
                    fontSize: 20, fontFamily: "'SF Mono', 'Fira Code', monospace",
                    color: "#34D399", background: "#0F1117",
                    borderRadius: 10, padding: "14px 18px", margin: 0,
                    border: "1px solid rgba(16,185,129,0.2)", lineHeight: 1.7,
                    whiteSpace: "pre-wrap" as const,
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
