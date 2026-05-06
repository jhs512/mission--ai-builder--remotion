import { useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";

export interface TitleSceneProps {
  badge: string;
  title: string;
  titleHighlight: string;
  subtitle: string;
}

export const TitleScene: React.FC<TitleSceneProps> = ({ badge, title, titleHighlight, subtitle }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleY = interpolate(frame, [0, 1 * fps], [60, 0], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  const titleOpacity = interpolate(frame, [0, 1 * fps], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  const subtitleOpacity = interpolate(frame, [1 * fps, 2 * fps], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  const subtitleY = interpolate(frame, [1 * fps, 2 * fps], [30, 0], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  const lineWidth = interpolate(frame, [1.5 * fps, 2.5 * fps], [0, 260], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  const badgeOpacity = interpolate(frame, [2 * fps, 2.5 * fps], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  return (
    <div style={{
      width: "100%", height: "100%",
      background: "linear-gradient(135deg, #0f1117 0%, #1a1f35 100%)",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      fontFamily: "'SF Mono', 'Fira Code', monospace",
      position: "relative", overflow: "hidden",
      padding: "140px 60px",
    }}>
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "linear-gradient(rgba(59,130,246,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.05) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
      }} />

      <div style={{
        opacity: badgeOpacity,
        background: "rgba(59,130,246,0.15)",
        border: "1px solid rgba(59,130,246,0.4)",
        borderRadius: 8, padding: "6px 20px", marginBottom: 48,
        fontSize: 18, color: "#60A5FA", letterSpacing: 4, textTransform: "uppercase",
      }}>
        {badge}
      </div>

      <div style={{
        opacity: titleOpacity, transform: `translateY(${titleY}px)`,
        fontSize: 96, fontWeight: 800, color: "#F1F5F9", letterSpacing: -2,
        fontFamily: "'SF Pro Display', 'Helvetica Neue', sans-serif", textAlign: "center",
        marginBottom: 32,
      }}>
        {title}<span style={{ color: "#3B82F6" }}>{titleHighlight}</span>
      </div>

      <div style={{
        width: lineWidth, height: 3,
        background: "linear-gradient(90deg, #3B82F6, #8B5CF6)",
        borderRadius: 2, marginBottom: 32,
      }} />

      <div style={{
        opacity: subtitleOpacity, transform: `translateY(${subtitleY}px)`,
        fontSize: 30, color: "#94A3B8",
        fontFamily: "'SF Pro Display', 'Helvetica Neue', sans-serif",
        fontWeight: 400, textAlign: "center",
      }}>
        {subtitle}
      </div>
    </div>
  );
};
