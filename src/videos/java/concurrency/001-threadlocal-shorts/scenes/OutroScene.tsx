import { useCurrentFrame, useVideoConfig, interpolate, Easing, AbsoluteFill } from "remotion";
import { CONTENT } from "../../001-threadlocal/content";

const { title, titleHighlight, bullets, badge } = CONTENT.scenes.outro;

export const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ease = Easing.bezier(0.16, 1, 0.3, 1);
  const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

  const titleOpacity = interpolate(frame, [0, 0.6 * fps], [0, 1], clamp);
  const titleScale   = interpolate(frame, [0, 0.6 * fps], [0.8, 1], { easing: Easing.bezier(0.34, 1.56, 0.64, 1), ...clamp });
  const badgeOpacity = interpolate(frame, [2.8 * fps, 3.4 * fps], [0, 1], clamp);

  return (
    <AbsoluteFill style={{
      background: "linear-gradient(135deg, #0f1117 0%, #1a1f35 100%)",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      padding: "80px 60px",
      fontFamily: "'SF Pro Display', 'Helvetica Neue', sans-serif",
      position: "relative", overflow: "hidden",
    }}>
      {/* 배경 글로우 */}
      <div style={{
        position: "absolute",
        width: 700, height: 700, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{
        opacity: titleOpacity, transform: `scale(${titleScale})`,
        textAlign: "center", marginBottom: 56,
      }}>
        <div style={{ fontSize: 60, fontWeight: 800, color: "#F1F5F9" }}>
          {title} <span style={{ color: "#3B82F6" }}>{titleHighlight}</span>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 20, width: "100%", marginBottom: 56 }}>
        {bullets.map((b, i) => {
          const op = interpolate(frame, [b.delay * fps, (b.delay + 0.4) * fps], [0, 1], clamp);
          const bx = interpolate(frame, [b.delay * fps, (b.delay + 0.4) * fps], [40, 0], { easing: ease, ...clamp });

          return (
            <div key={i} style={{
              opacity: op, transform: `translateX(${bx}px)`,
              display: "flex", alignItems: "center", gap: 20,
              background: "rgba(30,33,48,0.8)",
              border: "1px solid rgba(59,130,246,0.22)",
              borderRadius: 16, padding: "22px 28px",
            }}>
              <div style={{
                width: 40, height: 40, borderRadius: "50%", flexShrink: 0,
                background: "linear-gradient(135deg, #3B82F6, #8B5CF6)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 18, fontWeight: 700, color: "white",
              }}>
                {i + 1}
              </div>
              <div style={{ fontSize: 26, color: "#E2E8F0", fontWeight: 500 }}>{b.text}</div>
            </div>
          );
        })}
      </div>

      {badge && (
        <div style={{
          opacity: badgeOpacity,
          fontSize: 30, fontWeight: 700, color: "#3B82F6",
          fontFamily: "'SF Mono', 'Fira Code', monospace",
          textAlign: "center",
        }}>
          {badge}
        </div>
      )}
    </AbsoluteFill>
  );
};
