---
slug: baywatch
name: BayWatch
tagline: 내장 NVMe SSD · 외장 멀티 베이 DAS 건강도·온도·배드섹터 전조를 한눈에 보는 macOS 메뉴바 앱
summary: macOS 기본 디스크 유틸리티가 Verified로만 표시하는 초기 배드섹터 전조(보류·재할당·복구불가 섹터, SSD 마모도, NVMe 미디어 에러)와 온도 추이를 랙(Rack) 카드 UI로 시각화하고, 한 줄 행동 가이드·네이티브 알림·안전 추출을 제공하는 순수 네이티브 macOS 메뉴바 앱입니다.
category: desktop
platforms:
  - macOS 14+ (Universal)
status: live
statusLabel: v0.1.0 정식 출시 (Apple 공증 · MIT)
accent: '#0F172A'
icon: /images/baywatch/icon.png
heroImage: /images/baywatch/dashboard-dark.png
featured: true
order: 5
priceLabel: 무료 · 오픈소스 (MIT)
applicationCategory: UtilitiesApplication
updatedAt: 2027-01-02
privacyPath: /apps/baywatch/privacy/
supportPath: /apps/baywatch/support/
links:
  download: https://github.com/Emcalab/BayWatch/releases/download/v0.1.0/BayWatch-0.1.0-macOS.dmg
  downloadLabel: macOS 다운로드 (.dmg · 3.4MB · Apple 공증)
  github: https://github.com/Emcalab/BayWatch
  releases: https://github.com/Emcalab/BayWatch/releases
highlights:
  - title: 3종 매체별 S.M.A.R.T. 초기 전조 진단 & 한 줄 가이드
    description: NVMe SSD, SATA SSD, SATA HDD를 구분 판정해 보류 섹터(Pending), 재할당 섹터, 복구불가 섹터, 플래시 마모도, NVMe 미디어 에러를 조기에 포착하고 지금 해야 할 행동을 한 줄로 안내합니다.
  - title: IOKit 1:1 물리 매핑 & HDD 절전 친화 폴링
    description: 외부 의존성 0개 순수 Swift + IOKit 메모리 조회로 멀티 베이 DAS의 동일 모델 디스크도 정확히 매핑하며, I/O 변화가 없는 유휴 HDD는 SMART 조회를 생략해 불필요한 스핀업을 방지합니다.
  - title: Fail-closed 안전 추출 & ATA 빠른 자가진단
    description: 추출 직전 물리 식별자와 APFS/RAID 토폴로지를 재검증해 부팅·RAID 멤버 오추출을 차단하고, 개별 디스크 및 인클로저 전체 추출과 ATA 빠른 자가진단 상태머신을 제공합니다.
  - title: 로컬 프라이버시(0600 HMAC) · 4개 국어 · Apple 공증
    description: 시리얼 번호를 설치별 비밀키 HMAC-SHA256으로 가명화해 소유자 전용(0600) 파일에만 저장합니다. English, 한국어, 日本語, 中文 4개 국어와 Apple 공증 Universal(arm64 + x86_64) DMG를 제공합니다.
screenshots:
  - src: /images/baywatch/dashboard-dark.png
    alt: BayWatch 다크 모드 드라이브 랙 대시보드 화면
    caption: 멀티 베이 랙 대시보드 (다크 모드) — 내장 NVMe · 외장 DAS · 절전 친화 스킵 · USB 브릿지 분류
    orientation: portrait
  - src: /images/baywatch/alerts-dark.png
    alt: BayWatch 경고 및 위험 진단과 자가진단 화면
    caption: 초기 배드섹터 전조 경고(Pending=1) · 자가진단 진행 · 위험 행동 가이드
    orientation: portrait
  - src: /images/baywatch/onboarding-light.png
    alt: BayWatch 라이트 모드 smartmontools 설치 가이드 및 RAID/잠금 볼륨 화면
    caption: 라이트 모드 · smartmontools 원클릭 설치 가이드 · RAID 멤버 및 잠긴 볼륨 표시
    orientation: portrait
keywords:
  - BayWatch
  - macOS S.M.A.R.T. 모니터
  - 외장하드 배드섹터 확인
  - DAS 온도 모니터링
  - Apple Silicon SSD 수명
  - smartmontools GUI macOS
  - macOS 메뉴바 앱
  - EmcaLab
---

## BayWatch 소개

**BayWatch**는 Apple Silicon 내장 NVMe SSD와 외장 멀티 베이 DAS(HDD/SSD)를 함께 운영하는 macOS 사용자를 위해 제작된 경량 네이티브 메뉴바 앱입니다.

- **GPLv2 준수 & 안전한 서브프로세스 구조**: `smartmontools`를 앱에 정적 링크하지 않고 사용자가 Homebrew(`brew install smartmontools`)로 설치한 신뢰 경로의 `smartctl`만 서브프로세스로 호출합니다. 미설치 상태에서도 `diskutil` / `IOKit` 기반으로 드라이브 용량·볼륨·안전 추출은 정상 동작합니다.
- **macOS 실측 기반의 정직한 표시**: 기본 macOS USB 드라이버에서 S.M.A.R.T. 패스스루가 지원되지 않는 외장 장치는 에러 대신 `USB SMART 미지원`으로 깔끔히 구분해 용량과 안전 추출을 제공합니다.
- **깔끔한 설치 & 제거**: Apple Developer ID 서명 및 Apple 공증(Notarization)을 완료한 Universal `.dmg`로 제공되며, 상시 `launchd` 데몬 없이 `/Applications/BayWatch.app` 하나로 동작합니다.
- **지원 환경**: macOS 14.0+ (Apple Silicon & Intel Universal) · MIT 오픈소스 라이선스
