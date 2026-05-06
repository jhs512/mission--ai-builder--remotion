import { useCurrentFrame, useVideoConfig, interpolate, Easing, AbsoluteFill } from "remotion";
import { CONTENT } from "../../001-threadlocal/content";

const { title, titleHighlight, subtitle, items } = CONTENT.scenes.usecases;

export const UsecasesScene: React.FC = () => {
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
          {title} <span style={{ color: "#3B82F6" }}>{titleHighlight}</span>
        </div>
        {subtitle && <div style={{ fontSize: 28, color: "#64748B", marginTop: 14 }}>{subtitle}</div>}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 24, width: "100%" }}>
        {items.map((c) => {
          const op = interpolate(frame, [c.delay * fps, (c.delay + 0.45) * fps], [0, 1], clamp);
          const ty = interpolate(frame, [c.delay * fps, (c.delay + 0.45) * fps], [50, 0], { easing: ease, ...clamp });

          return (
            <div key={c.title} style={{
              opacity: op, transform: `translateY(${ty}px)`,
              display: "flex", alignItems: "center", gap: 24,
              background: "rgba(30,33,48,0.9)",
              border: `1.5px solid ${c.color}44`,
              borderLeft: `5px solid ${c.color}`,
              borderRadius: 18, padding: "28px 32px",
              boxShadow: `0 0 32px ${c.color}18`,
            }}>
              <div style={{ fontSize: 52, flexShrink: 0 }}>{c.icon}</div>
              <div style={{
                width: 3, height: 64, flexShrink: 0,
                background: `linear-gradient(180deg, ${c.color}, ${c.color}44)`,
                borderRadius: 2,
              }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 28, fontWeight: 700, color: "#F1F5F9", marginBottom: 8 }}>{c.title}</div>
                <div style={{ fontSize: 24, color: "#94A3B8", lineHeight: 1.6, whiteSpace: "pre-line" }}>{c.desc}</div>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
