import { useCurrentFrame, useVideoConfig, interpolate, Easing, AbsoluteFill } from "remotion";
import { CONTENT } from "../../001-threadlocal/content";

const { lines, highlights = {}, keywords = [], typeKeywords = [], title, titleHighlight, filename } =
  CONTENT.scenes.code;

function colorize(text: string, kws: string[], typeKws: string[]): React.ReactNode {
  if (!text || text.startsWith("//")) return <span style={{ color: "#6B7280" }}>{text}</span>;
  const parts: React.ReactNode[] = [];
  let rem = text;
  let k = 0;
  while (rem.length > 0) {
    let matched = false;
    for (const kw of [...typeKws, ...kws]) {
      if (rem.startsWith(kw)) {
        parts.push(<span key={k++} style={{ color: typeKws.includes(kw) ? "#34D399" : "#60A5FA" }}>{kw}</span>);
        rem = rem.slice(kw.length);
        matched = true;
        break;
      }
    }
    if (!matched) {
      const strMatch = rem.match(/^"[^"]*"/);
      if (strMatch) {
        parts.push(<span key={k++} style={{ color: "#FCD34D" }}>{strMatch[0]}</span>);
        rem = rem.slice(strMatch[0].length);
      } else {
        parts.push(<span key={k++} style={{ color: "#E2E8F0" }}>{rem[0]}</span>);
        rem = rem.slice(1);
      }
    }
  }
  return parts;
}

export const CodeScene: React.FC = () => {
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
      <div style={{ opacity: titleOpacity, transform: `translateY(${titleY}px)`, textAlign: "center", marginBottom: 40 }}>
        <div style={{ fontSize: 50, fontWeight: 700, color: "#F1F5F9" }}>
          {title} <span style={{ color: "#3B82F6" }}>{titleHighlight}</span>
        </div>
      </div>

      <div style={{
        background: "#1E2130", borderRadius: 20,
        border: "1px solid rgba(255,255,255,0.08)",
        padding: "32px 36px", width: "100%",
        boxShadow: "0 24px 64px rgba(0,0,0,0.5)",
      }}>
        {/* 맥 스타일 상단 */}
        <div style={{ display: "flex", gap: 8, marginBottom: 24, alignItems: "center" }}>
          {["#EF4444", "#F59E0B", "#10B981"].map((c, i) => (
            <div key={i} style={{ width: 14, height: 14, borderRadius: "50%", background: c }} />
          ))}
          {filename && (
            <div style={{ marginLeft: 12, fontSize: 14, color: "#4B5563", fontFamily: "monospace" }}>
              {filename}
            </div>
          )}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {lines.map((line, i) => {
            const delay = 0.6 + i * 0.2;
            const op = interpolate(frame, [delay * fps, (delay + 0.3) * fps], [0, 1], clamp);
            const lx = interpolate(frame, [delay * fps, (delay + 0.3) * fps], [-16, 0], { easing: ease, ...clamp });
            const hl = highlights[i];

            return (
              <div key={i} style={{
                opacity: op, transform: `translateX(${lx}px)`,
                display: "flex", alignItems: "center", minHeight: 32,
                paddingLeft: line.indent * 20, borderRadius: 6,
                background: hl ? hl + "12" : "transparent",
                paddingRight: 8, paddingTop: 2, paddingBottom: 2,
              }}>
                <span style={{
                  width: 28, color: "#374151", fontSize: 13,
                  fontFamily: "monospace", textAlign: "right",
                  marginRight: 16, flexShrink: 0,
                }}>
                  {line.text ? i + 1 : ""}
                </span>
                <span style={{
                  fontSize: 20,
                  fontFamily: "'SF Mono', 'Fira Code', monospace",
                  color: line.color || "transparent",
                  whiteSpace: "pre" as const,
                  borderLeft: hl ? `3px solid ${hl}` : "3px solid transparent",
                  paddingLeft: 10,
                }}>
                  {colorize(line.text, keywords as string[], typeKeywords as string[])}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
