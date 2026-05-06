import { useCurrentFrame, useVideoConfig, interpolate, Easing, AbsoluteFill } from "remotion";

const THREADS = [
  { label: "Thread-1", color: "#3B82F6", value: "alice" },
  { label: "Thread-2", color: "#10B981", value: "bob" },
  { label: "Thread-3", color: "#8B5CF6", value: "carol" },
];

export const ConceptScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ease = Easing.bezier(0.16, 1, 0.3, 1);
  const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

  const titleOpacity = interpolate(frame, [0, 0.5 * fps], [0, 1], clamp);
  const titleY       = interpolate(frame, [0, 0.5 * fps], [-40, 0], { easing: ease, ...clamp });
  const descOpacity  = interpolate(frame, [0.4 * fps, 0.9 * fps], [0, 1], clamp);
  const kpOpacity    = interpolate(frame, [3.2 * fps, 3.8 * fps], [0, 1], clamp);
  const kpY          = interpolate(frame, [3.2 * fps, 3.8 * fps], [24, 0], { easing: ease, ...clamp });

  const delays = [0.8, 1.3, 1.8];

  return (
    <AbsoluteFill style={{
      background: "linear-gradient(135deg, #0f1117 0%, #1a1f35 100%)",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      padding: "80px 60px",
      fontFamily: "'SF Pro Display', 'Helvetica Neue', sans-serif",
    }}>
      {/* 타이틀 */}
      <div style={{ opacity: titleOpacity, transform: `translateY(${titleY}px)`, textAlign: "center", marginBottom: 16 }}>
        <div style={{ fontSize: 52, fontWeight: 800, color: "#F1F5F9", lineHeight: 1.15 }}>
          해결책: <span style={{ color: "#3B82F6" }}>ThreadLocal</span>
        </div>
      </div>

      <div style={{ opacity: descOpacity, fontSize: 30, color: "#64748B", marginBottom: 52, textAlign: "center" }}>
        각 스레드가 <span style={{ color: "#60A5FA" }}>독립적인 복사본</span>을 가진다
      </div>

      {/* 스레드별 독립 변수 행들 */}
      <div style={{ display: "flex", flexDirection: "column", gap: 20, width: "100%", marginBottom: 48 }}>
        {THREADS.map((t, i) => {
          const op  = interpolate(frame, [delays[i] * fps, (delays[i] + 0.45) * fps], [0, 1], clamp);
          const ty  = interpolate(frame, [delays[i] * fps, (delays[i] + 0.45) * fps], [40, 0], { easing: ease, ...clamp });
          const vop = interpolate(frame, [(delays[i] + 0.4) * fps, (delays[i] + 0.85) * fps], [0, 1], clamp);

          return (
            <div key={t.label} style={{
              opacity: op, transform: `translateY(${ty}px)`,
              display: "flex", alignItems: "center", gap: 16,
            }}>
              {/* 스레드 박스 */}
              <div style={{
                display: "flex", alignItems: "center", gap: 14,
                background: "rgba(30,33,48,0.9)",
                border: `2px solid ${t.color}`,
                borderRadius: 14, padding: "16px 20px",
                width: 200, flexShrink: 0,
                boxShadow: `0 0 20px ${t.color}22`,
              }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 8,
                  background: `${t.color}22`,
                  border: `2px solid ${t.color}`,
                  flexShrink: 0,
                }} />
                <div style={{ fontSize: 22, fontWeight: 700, color: t.color }}>{t.label}</div>
              </div>

              {/* 화살표 */}
              <div style={{ fontSize: 24, color: t.color, fontWeight: 700 }}>→</div>

              {/* 독립 변수 박스 */}
              <div style={{
                opacity: vop,
                flex: 1,
                background: `linear-gradient(135deg, ${t.color}18, ${t.color}08)`,
                border: `1.5px solid ${t.color}55`,
                borderRadius: 14, padding: "16px 20px",
              }}>
                <div style={{ fontSize: 18, color: t.color, fontWeight: 600, letterSpacing: 1, marginBottom: 6 }}>
                  ThreadLocal Copy
                </div>
                <div style={{ fontSize: 28, fontWeight: 700, color: "#F1F5F9", fontFamily: "monospace" }}>
                  "{t.value}"
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 핵심 포인트 */}
      <div style={{
        opacity: kpOpacity, transform: `translateY(${kpY}px)`,
        background: "rgba(59,130,246,0.1)",
        border: "1.5px solid rgba(59,130,246,0.35)",
        borderRadius: 14, padding: "20px 36px",
        fontSize: 28, color: "#93C5FD", textAlign: "center",
        width: "100%",
      }}>
        각 스레드는 서로의 값을 <strong style={{ color: "#60A5FA" }}>읽을 수도, 수정할 수도</strong> 없다
      </div>
    </AbsoluteFill>
  );
};
