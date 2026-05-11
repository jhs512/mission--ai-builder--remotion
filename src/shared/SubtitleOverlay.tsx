import { useCurrentFrame, interpolate, AbsoluteFill } from "remotion";

export interface SubtitleEntry {
  from: number;
  duration: number;
  text: string;
}

export const SubtitleOverlay: React.FC<{ subtitles: SubtitleEntry[] }> = ({ subtitles }) => {
  const frame = useCurrentFrame();
  const active = subtitles.find((s) => frame >= s.from && frame < s.from + s.duration);

  if (!active) return null;

  const localFrame = frame - active.from;
  const opacity = interpolate(
    localFrame,
    [0, 8, active.duration - 8, active.duration],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{
        position: "absolute", bottom: 56, left: 0, right: 0,
        display: "flex", justifyContent: "center", padding: "0 60px",
      }}>
        <div style={{
          opacity,
          background: "rgba(0, 0, 0, 0.72)",
          borderRadius: 10,
          padding: "12px 32px",
          fontSize: 22,
          color: "#F1F5F9",
          fontFamily: "'SF Pro Display', 'Helvetica Neue', sans-serif",
          fontWeight: 500,
          textAlign: "center",
          border: "1px solid rgba(255, 255, 255, 0.1)",
        }}>
          {active.text}
        </div>
      </div>
    </AbsoluteFill>
  );
};
