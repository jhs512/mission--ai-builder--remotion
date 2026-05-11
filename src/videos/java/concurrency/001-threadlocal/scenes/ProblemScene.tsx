import { useCurrentFrame, useVideoConfig, interpolate, Easing, AbsoluteFill } from "remotion";

const THREADS = [
  { label: "Thread-1", color: "#EF4444" },
  { label: "Thread-2", color: "#F59E0B" },
  { label: "Thread-3", color: "#8B5CF6" },
];

export const ProblemScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [0, 0.5 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const titleY = interpolate(frame, [0, 0.5 * fps], [-30, 0], { easing: Easing.bezier(0.16, 1, 0.3, 1), extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const thread1Opacity = interpolate(frame, [0.5 * fps, 1 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const thread2Opacity = interpolate(frame, [0.8 * fps, 1.3 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const thread3Opacity = interpolate(frame, [1.1 * fps, 1.6 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const thread1Y = interpolate(frame, [0.5 * fps, 1 * fps], [-20, 0], { easing: Easing.bezier(0.16, 1, 0.3, 1), extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const thread2Y = interpolate(frame, [0.8 * fps, 1.3 * fps], [-20, 0], { easing: Easing.bezier(0.16, 1, 0.3, 1), extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const thread3Y = interpolate(frame, [1.1 * fps, 1.6 * fps], [-20, 0], { easing: Easing.bezier(0.16, 1, 0.3, 1), extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const sharedBoxOpacity = interpolate(frame, [1.5 * fps, 2 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const arrowOpacity = interpolate(frame, [2 * fps, 2.5 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const warningOpacity = interpolate(frame, [3 * fps, 3.5 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // Blinking conflict effect
  const blink = Math.floor(frame / 8) % 2 === 0 ? 1 : 0.3;
  const conflictOpacity = frame > 3 * fps ? interpolate(frame, [3 * fps, 3.5 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) * blink : 0;

  const threadOpacities = [thread1Opacity, thread2Opacity, thread3Opacity];
  const threadYs = [thread1Y, thread2Y, thread3Y];

  return (
    <AbsoluteFill style={{
      background: "linear-gradient(135deg, #0f1117 0%, #1a1f35 100%)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "80px 60px",
      fontFamily: "'SF Pro Display', 'Helvetica Neue', sans-serif",
    }}>
      {/* Title */}
      <div style={{ opacity: titleOpacity, transform: `translateY(${titleY}px)`, textAlign: "center", marginBottom: 40 }}>
        <div style={{ fontSize: 44, fontWeight: 700, color: "#F1F5F9" }}>
          문제: <span style={{ color: "#EF4444" }}>공유 상태의 위험</span>
        </div>
        <div style={{ fontSize: 20, color: "#64748B", marginTop: 12 }}>
          여러 스레드가 같은 변수를 공유하면?
        </div>
      </div>

      {/* Thread boxes - vertical stack */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16, width: "100%", marginBottom: 24 }}>
        {THREADS.map((t, i) => (
          <div key={t.label} style={{
            opacity: threadOpacities[i],
            transform: `translateY(${threadYs[i]}px)`,
            background: "rgba(30,33,48,0.9)",
            border: `2px solid ${t.color}`,
            borderRadius: 12,
            padding: "20px 28px",
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            gap: 16,
            width: "100%",
            boxShadow: `0 0 20px ${t.color}33`,
          }}>
            <div style={{ fontSize: 14, color: t.color, fontWeight: 700, letterSpacing: 1, width: 100, flexShrink: 0 }}>{t.label}</div>
            <div style={{ width: 36, height: 36, borderRadius: 8, background: t.color + "33", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <div style={{ width: 18, height: 18, borderRadius: 4, background: t.color }} />
            </div>
            <div style={{ opacity: arrowOpacity, fontSize: 13, color: "#CBD5E1", fontFamily: "monospace", flex: 1 }}>
              userId = <span style={{ color: "#FCD34D" }}>"{i === 0 ? "alice" : i === 1 ? "bob" : "carol"}"</span>
            </div>
          </div>
        ))}
      </div>

      {/* Arrows down - 3 side by side */}
      <div style={{ opacity: arrowOpacity, display: "flex", gap: 40, justifyContent: "center", marginBottom: 8 }}>
        {THREADS.map((t) => (
          <svg key={t.label} width="20" height="36">
            <defs>
              <marker id={`arrow-${t.label}`} markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
                <path d="M0,0 L8,4 L0,8 Z" fill={t.color} />
              </marker>
            </defs>
            <line x1="10" y1="0" x2="10" y2="30" stroke={t.color} strokeWidth="2" markerEnd={`url(#arrow-${t.label})`} />
          </svg>
        ))}
      </div>

      {/* Shared variable box */}
      <div style={{ opacity: sharedBoxOpacity, width: "100%" }}>
        <div style={{
          background: "rgba(239,68,68,0.1)",
          border: "2px solid #EF4444",
          borderRadius: 16,
          padding: "20px 60px",
          textAlign: "center",
          boxShadow: "0 0 40px rgba(239,68,68,0.3)",
          position: "relative",
        }}>
          <div style={{ fontSize: 15, color: "#EF4444", fontWeight: 600, letterSpacing: 2, marginBottom: 8 }}>SHARED VARIABLE</div>
          <div style={{ fontSize: 28, fontWeight: 700, color: "#F1F5F9", fontFamily: "monospace" }}>
            static String userId
          </div>
          {/* Conflict flash */}
          <div style={{
            opacity: conflictOpacity,
            position: "absolute",
            top: -12, right: -12,
            background: "#EF4444",
            borderRadius: "50%",
            width: 28, height: 28,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 16, fontWeight: 900, color: "white",
          }}>!</div>
        </div>
      </div>

      {/* Warning text */}
      <div style={{
        opacity: warningOpacity,
        marginTop: 32,
        background: "rgba(239,68,68,0.08)",
        border: "1px solid rgba(239,68,68,0.3)",
        borderRadius: 10,
        padding: "14px 32px",
        fontSize: 18,
        color: "#FCA5A5",
        textAlign: "center",
        width: "100%",
      }}>
        ⚠️ Race Condition — 어떤 스레드의 값이 남을지 알 수 없다!
      </div>
    </AbsoluteFill>
  );
};
