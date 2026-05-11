import type { CardItem } from "../../../../shared/scenes/CardListScene";
import type { BulletItem } from "../../../../shared/scenes/OutroScene";

export const CONTENT = {
  meta: {
    id: "network-tcp-ip-overview",
  },

  sceneOrder: ["title", "problem", "layers", "handshake", "features", "compare", "outro"] as const,

  narration: {
    title:     "TCP/IP. 인터넷 통신의 기반이 되는 프로토콜 스택입니다.",
    problem:   "데이터가 인터넷을 통해 목적지까지 도달하려면, 수많은 네트워크 장비를 거쳐야 합니다. 이 과정에서 패킷 손실, 순서 뒤바뀜, 중복 수신 등 다양한 문제가 발생할 수 있습니다.",
    layers:    "TCP/IP는 네 개의 계층으로 구성됩니다. 네트워크 액세스 계층, 인터넷 계층, 전송 계층, 응용 계층입니다. 각 계층은 독립적인 역할을 담당합니다.",
    handshake: "TCP는 데이터 전송 전 반드시 연결을 수립합니다. 클라이언트가 연결 요청을 보내면, 서버가 요청을 수락하고, 클라이언트가 확인 완료로 응답합니다. 이 세 단계를 쓰리 웨이 핸드쉐이크라 합니다.",
    features:  "TCP는 세 가지 핵심 특성을 가집니다. 패킷 손실 시 재전송하는 신뢰성, 패킷 번호로 순서를 보장하는 순서 보장, 그리고 수신 측 버퍼에 맞춰 속도를 조절하는 흐름 제어입니다.",
    compare:   "TCP와 UDP는 모두 전송 계층 프로토콜입니다. TCP는 신뢰성이 필요한 파일 전송과 웹 통신에, UDP는 빠른 속도가 필요한 스트리밍과 게임에 사용됩니다.",
    outro:     "TCP/IP는 인터넷의 근간입니다. 4계층 구조, 쓰리 웨이 핸드쉐이크, 신뢰성 보장. 이 세 가지가 핵심입니다.",
  },

  subtitleText: {
    title:     ["TCP/IP — 인터넷 통신의 기반 프로토콜 스택"],
    problem:   ["인터넷에서 데이터는 수많은 장비를 거쳐 전달된다", "패킷 손실 · 순서 뒤바뀜 · 중복 수신 문제가 발생"],
    layers:    ["TCP/IP 4계층 모델", "네트워크 액세스 → 인터넷 → 전송 → 응용", "각 계층은 독립적인 역할을 담당한다"],
    handshake: ["TCP 연결 수립: 3-way Handshake", "SYN → SYN-ACK → ACK 세 단계로 연결 확립"],
    features:  ["TCP 핵심 특징 세 가지", "① 신뢰성 — 손실 패킷 자동 재전송", "② 순서 보장 — 패킷 번호로 재조합", "③ 흐름 제어 — 수신 버퍼에 맞춰 속도 조절"],
    compare:   ["TCP vs UDP", "TCP: 신뢰성 · 순서 보장 → 파일 전송, HTTP", "UDP: 빠른 전송 · 손실 허용 → 스트리밍, 게임"],
    outro:     ["핵심 정리", "4계층 구조 · 3-way Handshake · 신뢰성 보장 · TCP vs UDP"],
  },

  scenes: {
    title: {
      badge:          "Computer Network",
      title:          "TCP/",
      titleHighlight: "IP",
      subtitle:       "인터넷 통신의 기반 프로토콜 스택",
    },
    features: {
      title:          "TCP의",
      titleHighlight: "핵심 특징",
      subtitle:       "신뢰할 수 있는 전송을 보장하는 세 가지 메커니즘",
      items: [
        { icon: "🔁", title: "신뢰성",    desc: "패킷이 손실되면 자동으로\n재전송을 요청한다",             code: "ACK / Retransmission",   color: "#3B82F6", delay: 0.8 },
        { icon: "🔢", title: "순서 보장", desc: "각 패킷에 번호를 부여해\n도착 순서와 관계없이 재조합한다", code: "Sequence Number",        color: "#10B981", delay: 1.3 },
        { icon: "🚦", title: "흐름 제어", desc: "수신 측 버퍼 용량에 맞춰\n송신 속도를 자동으로 조절한다",  code: "Sliding Window",         color: "#8B5CF6", delay: 1.8 },
      ] satisfies CardItem[],
    },
    compare: {
      title:          "TCP",
      titleHighlight: "vs UDP",
      subtitle:       "용도에 따라 선택하는 전송 계층 프로토콜",
      items: [
        { icon: "🔗", title: "TCP", desc: "연결 지향 · 신뢰성 보장\n순서 보장 · 흐름 제어\n(오버헤드 있음)", code: "HTTP, FTP, SMTP, SSH", color: "#3B82F6", delay: 0.8 },
        { icon: "⚡", title: "UDP", desc: "비연결 · 빠른 전송\n손실 허용 · 오버헤드 최소\n(신뢰성 없음)",    code: "DNS, 스트리밍, 온라인 게임", color: "#F59E0B", delay: 1.3 },
      ] satisfies CardItem[],
    },
    outro: {
      title:          "핵심",
      titleHighlight: "정리",
      bullets: [
        { text: "TCP/IP는 4계층 구조로 인터넷 통신을 추상화한다", delay: 0.5 },
        { text: "3-way Handshake로 신뢰할 수 있는 연결을 수립한다",  delay: 0.9 },
        { text: "TCP는 신뢰성 · 순서 · 흐름 제어를 보장한다",        delay: 1.3 },
        { text: "빠른 전송이 필요하면 UDP를 선택한다",               delay: 1.7 },
      ] satisfies BulletItem[],
      badge: "TCP/IP — Computer Network",
    },
  },
};
