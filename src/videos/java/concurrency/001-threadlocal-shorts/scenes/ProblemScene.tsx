import { useCurrentFrame, useVideoConfig, interpolate, Easing, AbsoluteFill } from "remotion";

const THREADS = [
  { label: "Thread-1", value: "alice", color: "#EF4444" },
  { label: "Thread-2", value: "bob",   color: "#F59E0B" },
  { label: "Thread-3", value: "carol", color: "#8B5CF6" },
];

export const ProblemScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ease = Easing.bezier(0.16, 1, 0.3, 1);
  const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

  const titleOpacity = interpolate(frame, [0, 0.5 * fps], [0, 1], clamp);
  const titleY       = interpolate(frame, [0, 0.5 * fps], [-40, 0], { easing: ease, ...clamp });

  const threadDelays = [0.6, 1.0, 1.4];
  const arrowOpacity = interpolate(frame, [1.8 * fps, 2.3 * fps], [0, 1], clamp);
  const sharedOpacity = interpolate(frame, [2.0 * fps, 2.5 * fps], [0, 1], clamp);
  const warnOpacity  = interpolate(frame, [3.0 * fps, 3.6 * fps], [0, 1], clamp);
  const blink = frame > 3.0 * fps ? (Math.floor(frame / 8) % 2 === 0 ? 1 : 0.3) : 0;

  return (
    <AbsoluteFill style={{
      background: "linear-gradient(135deg, #0f1117 0%, #1a1f35 100%)",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      padding: "80px 60px",
      fontFamily: "'SF Pro Display', 'Helvetica Neue', sans-serif",
      gap: 0,
    }}>
      {/* 타이틀 */}
      <div style={{ opacity: titleOpacity, transform: `translateY(${titleY}px)`, textAlign: "center", marginBottom: 56 }}>
        <div style={{ fontSize: 52, fontWeight: 800, color: "#F1F5F9", lineHeight: 1.15 }}>
          문제: <span style={{ color: "#EF4444" }}>공유 상태</span>의 위험
        </div>
        <div style={{ fontSize: 30, color: "#64748B", marginTop: 16 }}>
          여러 스레드가 같은 변수를 공유하면?
        </div>
      </div>

      {/* 스레드 박스들 */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16, width: "100%", marginBottom: 20 }}>
        {THREADS.map((t, i) => {
          const op  = interpolate(frame, [threadDelays[i] * fps, (threadDelays[i] + 0.45) * fps], [0, 1], clamp);
          const tx  = interpolate(frame, [threadDelays[i] * fps, (threadDelays[i] + 0.45) * fps], [-40, 0], { easing: ease, ...clamp });
          const vop = interpolate(frame, [(threadDelays[i] + 0.4) * fps, (threadDelays[i] + 0.8) * fps], [0, 1], clamp);

          return (
            <div key={t.label} style={{
              opacity: op, transform: `translateX(${tx}px)`,
              display: "flex", alignItems: "center", gap: 20,
              background: `${t.color}10`,
              border: `2px solid ${t.color}44`,
              borderLeft: `5px solid ${t.color}`,
              borderRadius: 16, padding: "22px 28px",
            }}>
              <div style={{
                width: 48, height: 48, borderRadius: 12,
                background: `${t.color}22`,
                border: `2px solid ${t.color}`,
                flexShrink: 0,
              }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 26, fontWeight: 700, color: t.color }}>{t.label}</div>
                <div style={{ opacity: vop, fontSize: 22, color: "#CBD5E1", fontFamily: "monospace", marginTop: 6 }}>
                  userId = <span style={{ color: "#FCD34D" }}>"{t.value}"</span>
                </div>
              </div>
              <div style={{ opacity: arrowOpacity, fontSize: 28, color: t.color }}>↓</div>
            </div>
          );
        })}
      </div>

      {/* 공유 변수 */}
      <div style={{ opacity: sharedOpacity, width: "100%", marginBottom: 32, position: "relative" }}>
        <div style={{
          background: "rgba(239,68,68,0.1)",
          border: "2.5px solid #EF4444",
          borderRadius: 18, padding: "24px 36px",
          textAlign: "center",
          boxShadow: "0 0 48px rgba(239,68,68,0.25)",
        }}>
          <div style={{ fontSize: 20, color: "#EF4444", fontWeight: 600, letterSpacing: 2, marginBottom: 10 }}>
            SHARED VARIABLE
          </div>
          <div style={{ fontSize: 34, fontWeight: 700, color: "#F1F5F9", fontFamily: "monospace" }}>
            static String userId
          </div>
          <div style={{
            opacity: warnOpacity * blink,
            position: "absolute", top: -14, right: -14,
            background: "#EF4444", borderRadius: "50%",
            width: 34, height: 34,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 18, fontWeight: 900, color: "white",
          }}>!</div>
        </div>
      </div>

      {/* 경고 */}
      <div style={{
        opacity: warnOpacity,
        background: "rgba(239,68,68,0.08)",
        border: "1.5px solid rgba(239,68,68,0.35)",
        borderRadius: 14, padding: "18px 32px",
        fontSize: 26, color: "#FCA5A5", textAlign: "center", width: "100%",
      }}>
        ⚠️ Race Condition — 어떤 스레드의 값이 남을지 알 수 없다
      </div>
    </AbsoluteFill>
  );
};
