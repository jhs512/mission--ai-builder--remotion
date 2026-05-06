import type { RowItem } from "../../../../shared/scenes/RowListScene";
import type { CardItem } from "../../../../shared/scenes/CardListScene";
import type { BulletItem } from "../../../../shared/scenes/OutroScene";

export const CONTENT = {
  meta: { id: "git-workflow-branch-strategy" },

  sceneOrder: ["title", "problem", "gitflow", "githubflow", "comparison", "outro"] as const,

  narration: {
    title:
      "깃 브랜치 전략. 코드를 안전하게 관리하는 협업의 기본 원칙.",
    problem:
      "브랜치 전략 없이 개발하면 어떻게 될까요. 미완성 기능이 운영 서버에 배포되고, 매일 충돌이 발생합니다. 긴급 버그를 고치려 해도 진행 중인 기능과 뒤섞여 손댈 수가 없습니다.",
    gitflow:
      "깃 플로우는 다섯 가지 브랜치로 구성됩니다. 메인은 배포 가능한 안정 버전, 디벨롭은 개발 통합 브랜치입니다. 피처 브랜치에서 기능을 개발하고, 릴리스 브랜치에서 배포를 준비합니다. 핫픽스는 운영 버그를 즉시 해결합니다.",
    githubflow:
      "깃허브 플로우는 훨씬 단순합니다. 메인 하나만 항상 배포 가능하게 유지하고, 모든 작업은 피처 브랜치에서 진행합니다. 작업이 끝나면 풀 리퀘스트로 코드 리뷰 후 메인에 바로 병합하고 배포합니다.",
    comparison:
      "언제 어떤 전략을 써야 할까요. 릴리스 주기가 길고 버전별 지원이 필요하면 깃 플로우를 선택하세요. 웹 서비스처럼 빠른 배포가 중요하다면 깃허브 플로우가 적합합니다. 소규모 팀에서 지속적 통합을 원한다면 트렁크 기반 개발을 고려하세요.",
    outro:
      "좋은 브랜치 전략은 팀의 속도와 안정성을 동시에 높입니다. 팀 규모와 배포 주기에 맞는 전략을 선택하세요.",
  },

  scenes: {
    title: {
      badge:          "Git",
      title:          "브랜치",
      titleHighlight: "전략",
      subtitle:       "코드를 안전하게 관리하는 협업의 기본 원칙",
    },
    problem: {
      title:          "왜",
      titleHighlight: "필요한가?",
      subtitle:       "브랜치 전략 없이 개발하면",
      items: [
        { icon: "💥", title: "배포 오염",      desc: "미완성 기능이 운영 서버에 올라가\n실제 사용자에게 장애 발생",                   delay: 0.8 },
        { icon: "⚔️", title: "충돌 지옥",      desc: "여러 팀원이 동시에 같은 파일을 수정해\n매번 충돌 해결에 시간 낭비",                 delay: 1.4 },
        { icon: "🔥", title: "긴급 대응 불가",  desc: "운영 버그를 고치려 해도\n진행 중인 기능과 뒤섞여 분리 불가능",                    delay: 2.0 },
      ] satisfies RowItem[],
    },
    comparison: {
      title:          "전략",
      titleHighlight: "선택 가이드",
      subtitle:       "팀과 프로젝트 상황에 맞게 선택한다",
      items: [
        { icon: "🌊", title: "Git Flow",    desc: "릴리스 주기가 길고\n버전별 지원이 필요한 경우\n(앱, SDK, 라이브러리)",      color: "#3B82F6", delay: 0.8 },
        { icon: "⚡", title: "GitHub Flow", desc: "빠른 배포, CI/CD 환경\n항상 배포 가능해야 하는 경우\n(웹 서비스)",            color: "#10B981", delay: 1.3 },
        { icon: "🌱", title: "Trunk-based", desc: "소규모 팀, 높은 테스트 커버리지\n지속적 통합이 중요한 경우\n(스타트업)",        color: "#8B5CF6", delay: 1.8 },
      ] satisfies CardItem[],
    },
    outro: {
      title:          "핵심",
      titleHighlight: "정리",
      bullets: [
        { text: "브랜치 전략은 팀의 협업 규칙이다",            delay: 0.5 },
        { text: "Git Flow — 버전 관리가 필요한 릴리스 중심",   delay: 0.9 },
        { text: "GitHub Flow — 빠른 배포가 중심인 웹 서비스", delay: 1.3 },
        { text: "팀 규모와 배포 주기에 맞게 선택하라",          delay: 1.7 },
      ] satisfies BulletItem[],
      badge: "Git Branch Strategy",
    },
  },
};
