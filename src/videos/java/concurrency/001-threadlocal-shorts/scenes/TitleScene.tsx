import { useCurrentFrame, useVideoConfig, interpolate, Easing, AbsoluteFill } from "remotion";

interface Props {
  badge: string;
  title: string;
  titleHighlight: string;
  subtitle: string;
}

export const TitleScene: React.FC<Props> = ({ badge, title, titleHighlight, subtitle }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ease = Easing.bezier(0.16, 1, 0.3, 1);
  const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

  const badgeOpacity  = interpolate(frame, [0.2 * fps, 0.7 * fps], [0, 1], clamp);
  const titleOpacity  = interpolate(frame, [0.5 * fps, 1.1 * fps], [0, 1], clamp);
  const titleY        = interpolate(frame, [0.5 * fps, 1.1 * fps], [60, 0], { easing: ease, ...clamp });
  const lineWidth     = interpolate(frame, [1.0 * fps, 1.8 * fps], [0, 300], { easing: ease, ...clamp });
  const subtitleOpacity = interpolate(frame, [1.4 * fps, 2.0 * fps], [0, 1], clamp);
  const subtitleY     = interpolate(frame, [1.4 * fps, 2.0 * fps], [30, 0], { easing: ease, ...clamp });

  return (
    <AbsoluteFill style={{
      background: "linear-gradient(135deg, #0f1117 0%, #1a1f35 100%)",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      fontFamily: "'SF Pro Display', 'Helvetica Neue', sans-serif",
      position: "relative", overflow: "hidden",
    }}>
      {/* 그리드 배경 */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "linear-gradient(rgba(59,130,246,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.06) 1px, transparent 1px)",
        backgroundSize: "80px 80px",
      }} />

      {/* 중앙 글로우 */}
      <div style={{
        position: "absolute",
        width: 600, height: 600, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      {/* 배지 */}
      <div style={{
        opacity: badgeOpacity,
        background: "rgba(59,130,246,0.15)",
        border: "1px solid rgba(59,130,246,0.45)",
        borderRadius: 10, padding: "8px 28px", marginBottom: 48,
        fontSize: 22, color: "#60A5FA",
        letterSpacing: 4, textTransform: "uppercase" as const,
        fontFamily: "'SF Mono', monospace",
      }}>
        {badge}
      </div>

      {/* 타이틀 */}
      <div style={{
        opacity: titleOpacity, transform: `translateY(${titleY}px)`,
        fontSize: 108, fontWeight: 800, letterSpacing: -3, lineHeight: 1,
        textAlign: "center", marginBottom: 32,
      }}>
        <span style={{ color: "#F1F5F9" }}>{title}</span>
        <span style={{ color: "#3B82F6" }}>{titleHighlight}</span>
      </div>

      {/* 구분선 */}
      <div style={{
        width: lineWidth, height: 4,
        background: "linear-gradient(90deg, #3B82F6, #8B5CF6)",
        borderRadius: 2, marginBottom: 40,
      }} />

      {/* 서브타이틀 */}
      <div style={{
        opacity: subtitleOpacity, transform: `translateY(${subtitleY}px)`,
        fontSize: 32, color: "#94A3B8", fontWeight: 400,
        textAlign: "center", lineHeight: 1.5,
        padding: "0 40px",
      }}>
        {subtitle}
      </div>
    </AbsoluteFill>
  );
};
