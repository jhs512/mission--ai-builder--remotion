import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Sequence,
  Audio,
  staticFile,
} from "remotion";

// ─── 공통 색상 팔레트 ───────────────────────────────────────────
const COLORS = {
  bg: "#0D1117",
  card: "#161B22",
  accent: "#58A6FF",
  green: "#3FB950",
  purple: "#BC8CFF",
  orange: "#FF7B54",
  text: "#E6EDF3",
  muted: "#8B949E",
  border: "#30363D",
};

// ─── 유틸 ───────────────────────────────────────────────────────
const fadeIn = (frame: number, from: number, duration = 15) =>
  interpolate(frame, [from, from + duration], [0, 1], { extrapolateRight: "clamp" });

const slideUp = (frame: number, from: number, fps: number, delay = 0) =>
  spring({ frame: frame - from - delay, fps, config: { damping: 15, stiffness: 120 }, durationInFrames: 30 });

// ─── Scene 1: 타이틀 ────────────────────────────────────────────
const TitleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({ frame, fps, config: { damping: 12, stiffness: 100 }, durationInFrames: 30 });
  const opacity = fadeIn(frame, 0, 20);

  return (
    <AbsoluteFill style={{ background: COLORS.bg, justifyContent: "center", alignItems: "center" }}>
      {/* 배경 그리드 */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: `linear-gradient(${COLORS.border} 1px, transparent 1px), linear-gradient(90deg, ${COLORS.border} 1px, transparent 1px)`,
        backgroundSize: "60px 60px",
        opacity: 0.3,
      }} />

      {/* 글로우 */}
      <div style={{
        position: "absolute", width: 500, height: 500, borderRadius: "50%",
        background: `radial-gradient(circle, ${COLORS.accent}22 0%, transparent 70%)`,
        transform: "translate(-50px, -80px)",
      }} />

      <div style={{ opacity, transform: `scale(${scale})`, textAlign: "center", zIndex: 1, padding: "0 60px" }}>
        <div style={{
          fontSize: 36, color: COLORS.accent, fontFamily: "monospace",
          letterSpacing: 6, marginBottom: 20,
          textShadow: `0 0 30px ${COLORS.accent}88`,
        }}>
          NETWORK
        </div>
        <div style={{
          fontSize: 110, fontWeight: 900, color: COLORS.text,
          fontFamily: "'Arial Black', sans-serif",
          lineHeight: 0.9, marginBottom: 30,
          textShadow: `0 0 60px ${COLORS.accent}44`,
        }}>
          TCP/IP
        </div>
        <div style={{
          fontSize: 38, color: COLORS.muted, fontFamily: "sans-serif",
          fontWeight: 300, letterSpacing: 2,
        }}>
          인터넷은 어떻게 동작할까?
        </div>

        {/* 구분선 */}
        <div style={{
          width: interpolate(frame, [20, 50], [0, 300], { extrapolateRight: "clamp" }),
          height: 3, background: `linear-gradient(90deg, ${COLORS.accent}, ${COLORS.purple})`,
          margin: "30px auto 0", borderRadius: 2,
        }} />
      </div>
    </AbsoluteFill>
  );
};

// ─── Scene 2: TCP/IP 4계층 ──────────────────────────────────────
const LayersScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const layers = [
    { name: "응용 계층", en: "Application", desc: "HTTP, FTP, DNS", color: COLORS.purple, icon: "🌐" },
    { name: "전송 계층", en: "Transport", desc: "TCP, UDP", color: COLORS.accent, icon: "📦" },
    { name: "인터넷 계층", en: "Internet", desc: "IP, ICMP", color: COLORS.green, icon: "🔀" },
    { name: "네트워크 접근", en: "Network Access", desc: "Ethernet, WiFi", color: COLORS.orange, icon: "🔌" },
  ];

  const titleOpacity = fadeIn(frame, 0, 15);

  return (
    <AbsoluteFill style={{ background: COLORS.bg, padding: "80px 50px" }}>
      <div style={{ opacity: titleOpacity, textAlign: "center", marginBottom: 60 }}>
        <div style={{ fontSize: 34, color: COLORS.accent, fontFamily: "monospace", letterSpacing: 4 }}>STRUCTURE</div>
        <div style={{ fontSize: 72, fontWeight: 800, color: COLORS.text, fontFamily: "sans-serif", lineHeight: 1.1 }}>
          4계층 구조
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        {layers.map((layer, i) => {
          const progress = slideUp(frame, 0, fps, i * 8);
          const opacity = fadeIn(frame, i * 8, 15);
          return (
            <div key={i} style={{
              opacity,
              transform: `translateY(${interpolate(progress, [0, 1], [40, 0])}px)`,
              background: COLORS.card,
              borderRadius: 20,
              border: `2px solid ${layer.color}44`,
              padding: "28px 36px",
              display: "flex",
              alignItems: "center",
              gap: 28,
              boxShadow: `0 4px 30px ${layer.color}22`,
            }}>
              <div style={{ fontSize: 52 }}>{layer.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{
                  fontSize: 40, fontWeight: 700, color: layer.color,
                  fontFamily: "sans-serif", lineHeight: 1,
                }}>
                  {layer.name}
                </div>
                <div style={{ fontSize: 28, color: COLORS.muted, fontFamily: "monospace", marginTop: 6 }}>
                  {layer.desc}
                </div>
              </div>
              <div style={{
                fontSize: 26, color: COLORS.border, fontFamily: "monospace",
                background: `${layer.color}22`, padding: "8px 18px", borderRadius: 10,
              }}>
                L{4 - i}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ─── Scene 3: 3-Way Handshake ───────────────────────────────────
const HandshakeScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = fadeIn(frame, 0, 15);

  const steps = [
    { label: "SYN", from: "클라이언트", to: "서버", color: COLORS.accent, frame: 20 },
    { label: "SYN-ACK", from: "서버", to: "클라이언트", color: COLORS.green, frame: 45 },
    { label: "ACK", from: "클라이언트", to: "서버", color: COLORS.purple, frame: 70 },
  ];

  return (
    <AbsoluteFill style={{ background: COLORS.bg, padding: "80px 50px" }}>
      <div style={{ opacity: titleOpacity, textAlign: "center", marginBottom: 50 }}>
        <div style={{ fontSize: 32, color: COLORS.green, fontFamily: "monospace", letterSpacing: 4 }}>TCP</div>
        <div style={{ fontSize: 66, fontWeight: 800, color: COLORS.text, fontFamily: "sans-serif", lineHeight: 1.1 }}>
          3-Way Handshake
        </div>
        <div style={{ fontSize: 30, color: COLORS.muted, marginTop: 8 }}>연결 수립 과정</div>
      </div>

      {/* 클라이언트 & 서버 */}
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 40 }}>
        {["💻 클라이언트", "🖥️ 서버"].map((label, i) => (
          <div key={i} style={{
            background: COLORS.card, borderRadius: 16,
            border: `2px solid ${COLORS.border}`,
            padding: "20px 32px", fontSize: 34, color: COLORS.text,
            fontFamily: "sans-serif",
          }}>
            {label}
          </div>
        ))}
      </div>

      {/* 화살표 스텝 */}
      <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        {steps.map((step, i) => {
          const isLeft = i % 2 === 0;
          const arrowProgress = interpolate(frame, [step.frame, step.frame + 20], [0, 1], { extrapolateRight: "clamp" });
          const opacity = fadeIn(frame, step.frame, 15);

          return (
            <div key={i} style={{ opacity, display: "flex", alignItems: "center", gap: 16 }}>
              {/* 화살표 */}
              <div style={{ flex: 1, display: "flex", alignItems: "center", flexDirection: isLeft ? "row" : "row-reverse" }}>
                <div style={{
                  height: 4, borderRadius: 2,
                  background: step.color,
                  width: `${arrowProgress * 100}%`,
                  boxShadow: `0 0 12px ${step.color}`,
                  transition: "width 0.1s",
                }} />
                <div style={{ fontSize: 28, color: step.color }}>{isLeft ? "→" : "←"}</div>
              </div>

              {/* 레이블 */}
              <div style={{
                background: `${step.color}22`, border: `2px solid ${step.color}`,
                borderRadius: 12, padding: "10px 22px",
                fontSize: 34, fontWeight: 700, color: step.color,
                fontFamily: "monospace", minWidth: 160, textAlign: "center",
              }}>
                {step.label}
              </div>
            </div>
          );
        })}
      </div>

      {/* 연결 완료 */}
      <div style={{
        opacity: fadeIn(frame, 95, 15),
        marginTop: 40, textAlign: "center",
        background: `${COLORS.green}22`,
        border: `2px solid ${COLORS.green}`,
        borderRadius: 16, padding: "20px",
        fontSize: 36, color: COLORS.green, fontWeight: 700,
      }}>
        ✅ 연결 수립 완료!
      </div>
    </AbsoluteFill>
  );
};

// ─── Scene 4: IP 주소 & 패킷 ────────────────────────────────────
const PacketScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = fadeIn(frame, 0, 15);

  const packetParts = [
    { label: "출발지 IP", value: "192.168.1.10", color: COLORS.accent },
    { label: "목적지 IP", value: "93.184.216.34", color: COLORS.orange },
    { label: "프로토콜", value: "TCP", color: COLORS.purple },
    { label: "데이터", value: "Hello, World!", color: COLORS.green },
  ];

  // 패킷 이동 애니메이션
  const packetX = interpolate(frame, [40, 100], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ background: COLORS.bg, padding: "80px 50px" }}>
      <div style={{ opacity: titleOpacity, textAlign: "center", marginBottom: 50 }}>
        <div style={{ fontSize: 32, color: COLORS.orange, fontFamily: "monospace", letterSpacing: 4 }}>IP</div>
        <div style={{ fontSize: 66, fontWeight: 800, color: COLORS.text, fontFamily: "sans-serif", lineHeight: 1.1 }}>
          패킷 구조
        </div>
      </div>

      {/* 패킷 카드 */}
      <div style={{
        background: COLORS.card, borderRadius: 24,
        border: `2px solid ${COLORS.border}`,
        padding: "32px",
        boxShadow: `0 8px 40px #00000088`,
        marginBottom: 50,
      }}>
        <div style={{ fontSize: 28, color: COLORS.muted, marginBottom: 20, fontFamily: "monospace" }}>📦 IP Packet Header</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {packetParts.map((part, i) => (
            <div key={i} style={{
              opacity: fadeIn(frame, i * 10, 12),
              display: "flex", justifyContent: "space-between", alignItems: "center",
              background: `${part.color}11`, borderRadius: 12,
              padding: "14px 24px",
              border: `1px solid ${part.color}44`,
            }}>
              <span style={{ fontSize: 30, color: COLORS.muted, fontFamily: "sans-serif" }}>{part.label}</span>
              <span style={{ fontSize: 32, color: part.color, fontFamily: "monospace", fontWeight: 700 }}>{part.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 이동하는 패킷 */}
      <div style={{ position: "relative", height: 80 }}>
        <div style={{
          position: "absolute", left: 0, right: 0, top: "50%",
          height: 3, background: `linear-gradient(90deg, ${COLORS.accent}, ${COLORS.purple})`,
          transform: "translateY(-50%)",
        }} />
        <div style={{
          position: "absolute",
          left: `${packetX * 85}%`,
          top: "50%", transform: "translate(-50%, -50%)",
          fontSize: 44,
          filter: `drop-shadow(0 0 12px ${COLORS.accent})`,
        }}>
          📦
        </div>
        <div style={{ position: "absolute", left: 0, top: "50%", transform: "translateY(-50%)", fontSize: 30 }}>💻</div>
        <div style={{ position: "absolute", right: 0, top: "50%", transform: "translateY(-50%)", fontSize: 30 }}>🖥️</div>
      </div>
    </AbsoluteFill>
  );
};

// ─── Scene 5: UDP vs TCP ─────────────────────────────────────────
const UdpTcpScene: React.FC = () => {
  const frame = useCurrentFrame();

  const items = [
    {
      title: "TCP", emoji: "🔒",
      color: COLORS.accent,
      pros: ["신뢰성 보장", "순서 보장", "오류 재전송"],
      use: "웹, 이메일, 파일전송",
    },
    {
      title: "UDP", emoji: "⚡",
      color: COLORS.orange,
      pros: ["초고속 전송", "낮은 지연", "경량 헤더"],
      use: "게임, 영상통화, DNS",
    },
  ];

  return (
    <AbsoluteFill style={{ background: COLORS.bg, padding: "80px 50px" }}>
      <div style={{ opacity: fadeIn(frame, 0, 15), textAlign: "center", marginBottom: 50 }}>
        <div style={{ fontSize: 32, color: COLORS.purple, fontFamily: "monospace", letterSpacing: 4 }}>TRANSPORT</div>
        <div style={{ fontSize: 66, fontWeight: 800, color: COLORS.text, fontFamily: "sans-serif" }}>
          TCP vs UDP
        </div>
      </div>

      <div style={{ display: "flex", gap: 30 }}>
        {items.map((item, i) => (
          <div key={i} style={{
            flex: 1,
            opacity: fadeIn(frame, i * 15 + 10, 15),
            transform: `translateY(${interpolate(frame, [i * 15 + 10, i * 15 + 30], [30, 0], { extrapolateRight: "clamp" })}px)`,
            background: COLORS.card,
            borderRadius: 24, border: `2px solid ${item.color}66`,
            padding: "36px 28px",
            boxShadow: `0 8px 40px ${item.color}22`,
          }}>
            <div style={{ textAlign: "center", marginBottom: 28 }}>
              <div style={{ fontSize: 60 }}>{item.emoji}</div>
              <div style={{ fontSize: 56, fontWeight: 900, color: item.color, fontFamily: "monospace" }}>{item.title}</div>
            </div>
            {item.pros.map((pro, j) => (
              <div key={j} style={{
                opacity: fadeIn(frame, i * 15 + j * 8 + 20, 12),
                display: "flex", alignItems: "center", gap: 12,
                marginBottom: 16,
              }}>
                <span style={{ color: item.color, fontSize: 26 }}>✓</span>
                <span style={{ color: COLORS.text, fontSize: 30, fontFamily: "sans-serif" }}>{pro}</span>
              </div>
            ))}
            <div style={{
              marginTop: 28, padding: "14px 20px",
              background: `${item.color}22`, borderRadius: 12,
              fontSize: 26, color: COLORS.muted, fontFamily: "sans-serif",
            }}>
              📌 {item.use}
            </div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ─── Scene 6: 마무리 ─────────────────────────────────────────────
const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({ frame, fps, config: { damping: 14, stiffness: 100 }, durationInFrames: 30 });

  const summaries = [
    { icon: "📚", text: "4계층 구조로 동작" },
    { icon: "🤝", text: "TCP: 3-Way Handshake로 연결" },
    { icon: "📦", text: "IP: 패킷 단위로 전송" },
    { icon: "⚡", text: "UDP: 빠른 속도 우선" },
  ];

  return (
    <AbsoluteFill style={{ background: COLORS.bg, justifyContent: "center", alignItems: "center", padding: "80px 50px" }}>
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: `linear-gradient(${COLORS.border} 1px, transparent 1px), linear-gradient(90deg, ${COLORS.border} 1px, transparent 1px)`,
        backgroundSize: "60px 60px", opacity: 0.2,
      }} />

      <div style={{ zIndex: 1, width: "100%", transform: `scale(${scale})`, opacity: fadeIn(frame, 0, 20) }}>
        <div style={{ textAlign: "center", marginBottom: 50 }}>
          <div style={{ fontSize: 70, marginBottom: 10 }}>🎓</div>
          <div style={{ fontSize: 68, fontWeight: 900, color: COLORS.text, fontFamily: "sans-serif", lineHeight: 1 }}>
            TCP/IP 핵심 정리
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {summaries.map((item, i) => (
            <div key={i} style={{
              opacity: fadeIn(frame, i * 8 + 15, 12),
              transform: `translateX(${interpolate(frame, [i * 8 + 15, i * 8 + 30], [-30, 0], { extrapolateRight: "clamp" })}px)`,
              display: "flex", alignItems: "center", gap: 24,
              background: COLORS.card, borderRadius: 16,
              border: `1px solid ${COLORS.border}`,
              padding: "22px 32px",
            }}>
              <span style={{ fontSize: 44 }}>{item.icon}</span>
              <span style={{ fontSize: 34, color: COLORS.text, fontFamily: "sans-serif" }}>{item.text}</span>
            </div>
          ))}
        </div>

        <div style={{
          opacity: fadeIn(frame, 50, 20),
          marginTop: 50, textAlign: "center",
          fontSize: 32, color: COLORS.accent,
          fontFamily: "sans-serif",
        }}>
          👍 좋아요 & 구독 부탁드려요!
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ─── 메인 컴포지션 ───────────────────────────────────────────────
export const TcpIpShorts: React.FC = () => {
  // 각 씬 길이를 TTS 음성 길이에 맞춰 설정 (30fps 기준)
  const SCENE = {
    TITLE:     { start: 0,    dur: 174 }, // 5.77초
    LAYERS:    { start: 174,  dur: 269 }, // 8.96초
    HANDSHAKE: { start: 443,  dur: 305 }, // 10.15초
    PACKET:    { start: 748,  dur: 248 }, // 8.26초
    UDPTCP:    { start: 996,  dur: 300 }, // 10.00초
    OUTRO:     { start: 1296, dur: 193 }, // 6.44초
  };

  return (
    <AbsoluteFill>
      <Sequence from={SCENE.TITLE.start} durationInFrames={SCENE.TITLE.dur}>
        <TitleScene />
        <Audio src={staticFile("audio/01_title.m4a")} />
      </Sequence>
      <Sequence from={SCENE.LAYERS.start} durationInFrames={SCENE.LAYERS.dur}>
        <LayersScene />
        <Audio src={staticFile("audio/02_layers.m4a")} />
      </Sequence>
      <Sequence from={SCENE.HANDSHAKE.start} durationInFrames={SCENE.HANDSHAKE.dur}>
        <HandshakeScene />
        <Audio src={staticFile("audio/03_handshake.m4a")} />
      </Sequence>
      <Sequence from={SCENE.PACKET.start} durationInFrames={SCENE.PACKET.dur}>
        <PacketScene />
        <Audio src={staticFile("audio/04_packet.m4a")} />
      </Sequence>
      <Sequence from={SCENE.UDPTCP.start} durationInFrames={SCENE.UDPTCP.dur}>
        <UdpTcpScene />
        <Audio src={staticFile("audio/05_udptcp.m4a")} />
      </Sequence>
      <Sequence from={SCENE.OUTRO.start} durationInFrames={SCENE.OUTRO.dur}>
        <OutroScene />
        <Audio src={staticFile("audio/06_outro.m4a")} />
      </Sequence>
    </AbsoluteFill>
  );
};
