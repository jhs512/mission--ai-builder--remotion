import { useCurrentFrame, useVideoConfig, interpolate, Easing, AbsoluteFill } from "remotion";

const THREADS = [
  { label: "Thread-1", color: "#3B82F6", value: "alice" },
  { label: "Thread-2", color: "#10B981", value: "bob" },
  { label: "Thread-3", color: "#8B5CF6", value: "carol" },
];

const columnDelays = [0.8, 1.2, 1.6];

export const ConceptScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [0, 0.5 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const titleY = interpolate(frame, [0, 0.5 * fps], [-30, 0], { easing: Easing.bezier(0.16, 1, 0.3, 1), extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const descOpacity = interpolate(frame, [0.5 * fps, 1 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const kpOpacity = interpolate(frame, [3.5 * fps, 4 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const kpY = interpolate(frame, [3.5 * fps, 4 * fps], [20, 0], { easing: Easing.bezier(0.16, 1, 0.3, 1), extrapolateLeft: "clamp", extrapolateRight: "clamp" });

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
      <div style={{ opacity: titleOpacity, transform: `translateY(${titleY}px)`, textAlign: "center", marginBottom: 16 }}>
        <div style={{ fontSize: 44, fontWeight: 700, color: "#F1F5F9" }}>
          해결책: <span style={{ color: "#3B82F6" }}>ThreadLocal</span>
        </div>
      </div>

      <div style={{
        opacity: descOpacity,
        fontSize: 22,
        color: "#64748B",
        marginBottom: 40,
        textAlign: "center",
      }}>
        각 스레드가 <span style={{ color: "#60A5FA" }}>독립적인 복사본</span>을 가진다
      </div>

      {/* Thread rows - vertical stack */}
      <div style={{ display: "flex", flexDirection: "column", gap: 20, width: "100%" }}>
        {THREADS.map((t, i) => {
          const colOpacity = interpolate(frame, [columnDelays[i] * fps, (columnDelays[i] + 0.5) * fps], [0, 1], {
            extrapolateLeft: "clamp", extrapolateRight: "clamp",
          });
          const colY = interpolate(frame, [columnDelays[i] * fps, (columnDelays[i] + 0.5) * fps], [30, 0], {
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            extrapolateLeft: "clamp", extrapolateRight: "clamp",
          });
          const varOpacity = interpolate(frame, [(columnDelays[i] + 0.6) * fps, (columnDelays[i] + 1.1) * fps], [0, 1], {
            extrapolateLeft: "clamp", extrapolateRight: "clamp",
          });

          return (
            <div key={t.label} style={{
              opacity: colOpacity,
              transform: `translateY(${colY}px)`,
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              gap: 16,
            }}>
              {/* Thread box */}
              <div style={{
                background: "rgba(30,33,48,0.9)",
                border: `2px solid ${t.color}`,
                borderRadius: 12,
                padding: "12px 20px",
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: 12,
                width: 180,
                flexShrink: 0,
                boxShadow: `0 0 24px ${t.color}44`,
              }}>
                <div style={{ width: 32, height: 32, borderRadius: 6, background: t.color + "22", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <div style={{ width: 16, height: 16, borderRadius: 4, background: t.color }} />
                </div>
                <div style={{ fontSize: 13, color: t.color, fontWeight: 700, letterSpacing: 1 }}>
                  {t.label.toUpperCase()}
                </div>
              </div>

              {/* Arrow */}
              <div style={{ fontSize: 20, color: t.color, flexShrink: 0 }}>→</div>

              {/* Variable box */}
              <div style={{ opacity: varOpacity, flex: 1 }}>
                <div style={{
                  background: `${t.color}22`,
                  border: `1.5px solid ${t.color}88`,
                  borderRadius: 12,
                  padding: "16px 20px",
                }}>
                  <div style={{ fontSize: 12, color: t.color, fontWeight: 600, marginBottom: 6, letterSpacing: 1 }}>
                    ThreadLocal Copy
                  </div>
                  <div style={{ fontSize: 20, fontWeight: 700, color: "#F1F5F9", fontFamily: "monospace" }}>
                    "{t.value}"
                  </div>
                  <div style={{
                    marginTop: 6,
                    background: t.color + "22",
                    borderRadius: 6,
                    padding: "3px 10px",
                    fontSize: 12,
                    color: "#94A3B8",
                    fontFamily: "monospace",
                    display: "inline-block",
                  }}>
                    userId
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Key point */}
      <div style={{
        opacity: kpOpacity,
        transform: `translateY(${kpY}px)`,
        marginTop: 40,
        background: "rgba(59,130,246,0.1)",
        border: "1px solid rgba(59,130,246,0.35)",
        borderRadius: 12,
        padding: "16px 40px",
        fontSize: 20,
        color: "#93C5FD",
        textAlign: "center",
        width: "100%",
      }}>
        각 스레드는 서로의 값을 <strong style={{ color: "#60A5FA" }}>읽을 수도, 수정할 수도</strong> 없다
      </div>
    </AbsoluteFill>
  );
};
