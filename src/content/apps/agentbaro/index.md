---
slug: agentbaro
name: AgentBaro
tagline: AI 코딩 CLI 사용량 · 리셋 타이머를 한눈에 보는 macOS 네이티브 메뉴바 앱
summary: Claude, Codex, Antigravity CLI의 현재 사용량, 리셋 카운트다운, 무료 리셋 쿠폰/크레딧을 별도 데몬 없이 가볍게 모니터링하는 외부 의존성 0개 순수 Swift macOS 메뉴바 앱입니다.
category: desktop
platforms:
  - macOS 14+ (Universal)
status: live
statusLabel: v1.0.2 정식 출시 (MIT)
accent: '#111111'
icon: /images/agentbaro/icon.png
heroImage: /images/agentbaro/dashboard-dark.png
featured: true
order: 4
priceLabel: 무료 · 오픈소스 (MIT)
applicationCategory: DeveloperApplication
updatedAt: 2027-01-02
privacyPath: /apps/agentbaro/privacy/
supportPath: /apps/agentbaro/support/
links:
  download: https://github.com/Emcalab/AgentBaro/releases/download/v0.1.0/AgentBaro-0.1.0-macOS.dmg
  downloadLabel: macOS 다운로드 (.dmg · 3.0MB · Apple 공증)
  github: https://github.com/Emcalab/AgentBaro
  releases: https://github.com/Emcalab/AgentBaro/releases
highlights:
  - title: Claude · Codex · Antigravity 통합 모니터링
    description: 메뉴바 클릭 한 번으로 각 AI 코딩 CLI의 5시간/주간 사용량, 리셋 카운트다운, 무료 리셋 쿠폰 및 로그인 상태를 한눈에 확인합니다.
  - title: 상시 데몬 없는 가벼운 네이티브 앱
    description: 외부 패키지 의존성 0개의 순수 Swift(AppKit + SwiftUI)로 제작되었으며, 별도 cron이나 launchd 데몬을 남기지 않고 앱 내 타이머(10/30/60분/수동)로 동작합니다.
  - title: 로컬 CLI 세션 우선 & 보안 설계
    description: 비밀번호나 브라우저 쿠키를 저장하지 않고 기존 로컬 CLI 로그인 세션을 그대로 사용하며, 로컬 캐시는 소유자 전용(0600) 권한으로 보호합니다.
  - title: 4개 국어 지원 & 자유로운 팝오버 리사이즈
    description: English, 한국어, 日本語, 中文 4개 국어와 드래그 창 크기 조절(자동 저장), 로그인 시 자동 실행(SMAppService), ⌘R 즉시 갱신을 지원합니다.
screenshots:
  - src: /images/agentbaro/dashboard-dark.png
    alt: AgentBaro 다크 모드 대시보드 화면
    caption: 연결된 대시보드 (다크 모드) — 사용량 · 리셋 카운트다운
    orientation: portrait
  - src: /images/agentbaro/dashboard-onboarding.png
    alt: AgentBaro 라이트 모드 로그인 및 설치 가이드 화면
    caption: 라이트 모드 · CLI 설치 및 로그인 원클릭 가이드
    orientation: portrait
keywords:
  - AgentBaro
  - Claude Code 사용량 모니터
  - Codex CLI 사용량
  - Antigravity CLI 모니터
  - macOS 메뉴바 앱
  - AI CLI 쿼터 확인
  - EmcaLab
---

## AgentBaro 소개

**AgentBaro**는 터미널에서 여러 AI 코딩 CLI(`claude`, `codex`, `agy`)를 함께 사용하는 개발자가 각 도구의 남은 한도와 리셋 시각을 메뉴바에서 즉시 확인할 수 있도록 만든 macOS 네이티브 앱입니다.

- **안전한 CLI 연동**: Claude Code는 전용 빈 작업 폴더(`~/Library/Application Support/AgentBaro/ClaudeWorkspace`)에서 실행하며 폴더 신뢰 프롬프트를 자동 승인하지 않습니다. Codex는 `codex app-server` JSON-RPC(`account/rateLimits/read`)로 실시간 한도와 무료 리셋 크레딧을 조회하고, Antigravity는 공식 `agy usage --json`을 사용합니다.
- **깔끔한 설치 & 제거**: `/Applications/AgentBaro.app` 하나로 독립 실행되며, 앱을 종료하고 휴지통으로 옮기면 백그라운드에 아무것도 남지 않습니다.
- **지원 환경**: macOS 14.0+ (Apple Silicon & Intel Universal) · MIT 오픈소스 라이선스
