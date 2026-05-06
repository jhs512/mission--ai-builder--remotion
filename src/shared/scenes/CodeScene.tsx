import { useCurrentFrame, useVideoConfig, interpolate, Easing, AbsoluteFill } from "remotion";

export interface CodeLine {
  text: string;
  color: string;
  indent: number;
}

export interface CodeSceneProps {
  title: string;
  titleHighlight: string;
  filename?: string;
  lines: CodeLine[];
  highlights?: Record<number, string>;
  keywords?: string[];
  typeKeywords?: string[];
}

function colorize(text: string, keywords: string[], typeKeywords: string[]): React.ReactNode {
  if (!text || text.startsWith("//")) return <span style={{ color: "#6B7280" }}>{text}</span>;

  const parts: React.ReactNode[] = [];
  let remaining = text;
  let key = 0;

  while (remaining.length > 0) {
    let matched = false;
    for (const kw of [...typeKeywords, ...keywords]) {
      if (remaining.startsWith(kw)) {
        parts.push(
          <span key={key++} style={{ color: typeKeywords.includes(kw) ? "#34D399" : "#60A5FA" }}>
            {kw}
          </span>
        );
        remaining = remaining.slice(kw.length);
        matched = true;
        break;
      }
    }
    if (!matched) {
      const strMatch = remaining.match(/^"[^"]*"/);
      if (strMatch) {
        parts.push(<span key={key++} style={{ color: "#FCD34D" }}>{strMatch[0]}</span>);
        remaining = remaining.slice(strMatch[0].length);
      } else {
        parts.push(<span key={key++} style={{ color: "#E2E8F0" }}>{remaining[0]}</span>);
        remaining = remaining.slice(1);
      }
    }
  }
  return parts;
}

export const CodeScene: React.FC<CodeSceneProps> = ({
  title, titleHighlight, filename, lines,
  highlights = {}, keywords = [], typeKeywords = [],
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [0, 0.5 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const titleY = interpolate(frame, [0, 0.5 * fps], [-30, 0], { easing: Easing.bezier(0.16, 1, 0.3, 1), extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{
      background: "linear-gradient(135deg, #0f1117 0%, #1a1f35 100%)",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      padding: "80px 60px",
      fontFamily: "'SF Pro Display', 'Helvetica Neue', sans-serif",
    }}>
      <div style={{ opacity: titleOpacity, transform: `translateY(${titleY}px)`, textAlign: "center", marginBottom: 36 }}>
        <div style={{ fontSize: 44, fontWeight: 700, color: "#F1F5F9" }}>
          {title} <span style={{ color: "#3B82F6" }}>{titleHighlight}</span>
        </div>
      </div>

      <div style={{
        background: "#1E2130", borderRadius: 16,
        border: "1px solid rgba(255,255,255,0.08)",
        padding: "28px 32px", width: "100%",
        boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
      }}>
        <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
          {["#EF4444", "#F59E0B", "#10B981"].map((c, i) => (
            <div key={i} style={{ width: 14, height: 14, borderRadius: "50%", background: c }} />
          ))}
          {filename && (
            <div style={{ marginLeft: 12, fontSize: 13, color: "#4B5563", fontFamily: "monospace" }}>
              {filename}
            </div>
          )}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {lines.map((line, i) => {
            const lineDelay = 0.6 + i * 0.22;
            const lineOpacity = interpolate(frame, [lineDelay * fps, (lineDelay + 0.3) * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            const lineX = interpolate(frame, [lineDelay * fps, (lineDelay + 0.3) * fps], [-20, 0], { easing: Easing.bezier(0.16, 1, 0.3, 1), extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            const highlight = highlights[i];

            return (
              <div key={i} style={{
                opacity: lineOpacity, transform: `translateX(${lineX}px)`,
                display: "flex", alignItems: "center", minHeight: 28,
                paddingLeft: line.indent * 24, borderRadius: 6,
                background: highlight ? highlight + "12" : "transparent",
                paddingRight: 12, paddingTop: 2, paddingBottom: 2,
              }}>
                <span style={{ width: 32, color: "#374151", fontSize: 13, fontFamily: "monospace", textAlign: "right", marginRight: 20, flexShrink: 0 }}>
                  {line.text ? i + 1 : ""}
                </span>
                <span style={{
                  fontSize: 17,
                  fontFamily: "'SF Mono', 'Fira Code', 'Consolas', monospace",
                  color: line.color || "transparent",
                  whiteSpace: "pre",
                  borderLeft: highlight ? `3px solid ${highlight}` : "3px solid transparent",
                  paddingLeft: 10,
                }}>
                  {colorize(line.text, keywords, typeKeywords)}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
