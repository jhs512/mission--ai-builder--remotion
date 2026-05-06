import type { CardItem } from "../../../../shared/scenes/CardListScene";
import type { RowItem } from "../../../../shared/scenes/RowListScene";
import type { BulletItem } from "../../../../shared/scenes/OutroScene";
import type { CodeLine } from "../../../../shared/scenes/CodeScene";

export const CONTENT = {
  meta: {
    id: "java-concurrency-threadlocal",
  },

  sceneOrder: ["title", "problem", "concept", "code", "usecases", "warning", "outro"] as const,

  // generate-audio.ts가 TTS API로 전송하는 텍스트
  narration: {
    title:    "자바 쓰레드로컬. 스레드마다 독립적인 변수 저장소를 제공합니다.",
    problem:  "여러 스레드가 하나의 변수를 공유하면, 레이스 컨디션이 발생합니다. 어떤 스레드의 값이 남을지 알 수 없습니다.",
    concept:  "쓰레드로컬은 이 문제를 해결합니다. 각 스레드가 독립적인 복사본을 가지기 때문에, 서로의 값을 침범할 수 없습니다.",
    code:     "쓰레드로컬을 선언한 뒤, set으로 값을 저장합니다. get으로 현재 스레드의 값을 읽고, 끝나면 반드시 remove를 호출해야 합니다.",
    usecases: "활용 사례는 세 가지입니다. 사용자 인증 정보, 데이터베이스 트랜잭션, 그리고 쓰레드 세이프하지 않은 포맷터 분리에 사용됩니다.",
    warning:  "스레드 풀에서는 이전 요청의 값이 남아있을 수 있습니다. 반드시 파이널리 블록에서 remove를 호출하세요.",
    outro:    "각 스레드는 독립, 공유 없이 안전하게. 쓰레드로컬의 핵심은 remove입니다.",
  },

  // sync-timing.ts가 from/duration을 계산해 generated.ts에 기록함
  // 여기서는 화면에 표시될 자막 텍스트만 정의
  subtitleText: {
    title:    ["ThreadLocal — 스레드마다 독립적인 변수 저장소"],
    problem:  ["문제: 여러 스레드가 같은 변수를 공유하면?", "Race Condition — 어떤 스레드의 값이 남을지 알 수 없습니다"],
    concept:  ["해결책: ThreadLocal", "각 스레드가 독립적인 복사본 — 서로의 값을 읽거나 수정할 수 없습니다"],
    code:     ["코드로 보는 ThreadLocal", "ThreadLocal<String>을 선언합니다", "set()으로 스레드별 독립 저장", "get()으로 현재 스레드의 값 읽기", "사용 후 반드시 remove()! — 메모리 누수 방지"],
    usecases: ["실무에서 자주 쓰이는 활용 사례", "① 사용자 인증 정보 — 로그인 유저를 스레드에 안전하게 저장", "② DB 트랜잭션 — 스레드별 Connection을 독립적으로 유지", "③ SimpleDateFormat — 스레드별로 분리하여 사용"],
    warning:  ["주의: 잘못 쓰면 독이 됩니다", "스레드 풀 재사용 시 이전 요청의 값이 남아있을 수 있습니다", "remove() 없이는 메모리 누수 발생", "try-finally에서 반드시 remove()를 호출하세요"],
    outro:    ["핵심 정리", "독립 변수 사본 · 스레드 안전 · remove() 필수 · 스레드 풀 주의"],
  },

  // 씬별 시각 데이터 — 각 공유 씬 컴포넌트의 props와 1:1 대응
  scenes: {
    title: {
      badge:          "Java Concurrency",
      title:          "Thread",
      titleHighlight: "Local",
      subtitle:       "스레드마다 독립적인 변수 저장소",
    },
    code: {
      title:          "코드로 보는",
      titleHighlight: "ThreadLocal",
      filename:       "UserService.java",
      lines: [
        { text: "// 1. ThreadLocal 선언",                                          color: "#6B7280", indent: 0 },
        { text: "ThreadLocal<String> userCtx = new ThreadLocal<>();",               color: "#E2E8F0", indent: 0 },
        { text: "",                                                                  color: "",        indent: 0 },
        { text: "// 2. 각 스레드에서 독립적으로 값 저장",                           color: "#6B7280", indent: 0 },
        { text: 'userCtx.set("alice");  // Thread-1',                               color: "#E2E8F0", indent: 0 },
        { text: 'userCtx.set("bob");    // Thread-2',                               color: "#E2E8F0", indent: 0 },
        { text: "",                                                                  color: "",        indent: 0 },
        { text: "// 3. 현재 스레드의 값 읽기",                                      color: "#6B7280", indent: 0 },
        { text: 'String user = userCtx.get();  // → "alice" (Thread-1 기준)',       color: "#E2E8F0", indent: 0 },
        { text: "",                                                                  color: "",        indent: 0 },
        { text: "// 4. 반드시 제거! (메모리 누수 방지)",                             color: "#F59E0B", indent: 0 },
        { text: "userCtx.remove();",                                                color: "#FCA5A5", indent: 0 },
      ] satisfies CodeLine[],
      highlights:     { 1: "#3B82F6", 4: "#10B981", 5: "#10B981", 8: "#8B5CF6", 11: "#F59E0B" } as Record<number, string>,
      keywords:       ["new", "set", "get", "remove"],
      typeKeywords:   ["ThreadLocal", "String"],
    },
    usecases: {
      title:          "대표",
      titleHighlight: "활용 사례",
      subtitle:       "실무에서 자주 쓰이는 패턴",
      items: [
        { icon: "👤", title: "사용자 인증 정보", desc: "요청마다 로그인된 유저 정보를\n스레드에 안전하게 저장",           code: "userCtx.set(currentUser);",              color: "#3B82F6", delay: 0.8 },
        { icon: "🗄️", title: "DB 트랜잭션",     desc: "스레드별 Connection 객체를\n독립적으로 유지",                    code: "connCtx.set(conn);",                    color: "#10B981", delay: 1.3 },
        { icon: "📅", title: "SimpleDateFormat", desc: "thread-safe하지 않은 포맷터를\n스레드별로 분리하여 사용",         code: "fmtCtx.set(new SimpleDateFormat());",   color: "#8B5CF6", delay: 1.8 },
      ] satisfies CardItem[],
    },
    warning: {
      title:          "⚠️",
      titleHighlight: "주의사항",
      subtitle:       "잘못 쓰면 독이 된다",
      items: [
        { icon: "♻️", title: "스레드 풀에서의 재사용", desc: "ThreadPoolExecutor는 스레드를 재사용한다.\n이전 요청의 값이 다음 요청에 남아있을 수 있다.",                    delay: 1.0 },
        { icon: "💾", title: "메모리 누수",            desc: "remove()를 호출하지 않으면\n스레드가 살아있는 동안 값이 GC되지 않는다.",                                      delay: 1.6 },
        { icon: "✅", title: "올바른 패턴",            desc: "try { userCtx.set(user); doWork(); }\nfinally { userCtx.remove(); }", isCode: true,                         delay: 2.2 },
      ] satisfies RowItem[],
    },
    outro: {
      title:          "핵심",
      titleHighlight: "정리",
      bullets: [
        { text: "각 스레드는 독립적인 변수 사본을 가진다", delay: 0.5 },
        { text: "공유 상태 없이 스레드 안전성 확보",       delay: 0.9 },
        { text: "사용 후 반드시 remove() 호출",            delay: 1.3 },
        { text: "스레드 풀 환경에서 특히 주의",            delay: 1.7 },
      ] satisfies BulletItem[],
      badge: "ThreadLocal — Java Concurrency",
    },
  },
};
