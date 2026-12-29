---
slug: dasfolio
name: Dasfolio
tagline: Apple Silicon macOS를 위한 로컬 우선 DAS 사진 · RAW · 동영상 아카이브 매니저
summary: 외장 DAS 스토리지의 수십만 장 RAW·사진·동영상을 클라우드 전송 없이 100% 로컬에서 색인·검색하고, CoreML 얼굴 Re-ID·SigLIP 2 장면 검색·4단계 위치 복원·모바일 자동 백업까지 지원하는 오픈소스 아카이브 매니저입니다.
category: cross-platform
platforms:
  - macOS (Apple Silicon)
  - iOS
  - Android
status: open-source
statusLabel: 오픈소스 공개 (MIT) · 모바일 준비 중
accent: '#60A5FA'
icon: /images/dasfolio/icon.png
heroImage: /images/dasfolio/card_01_dashboard.jpg
featured: true
order: 2
priceLabel: 무료 · 오픈소스 (MIT)
applicationCategory: PhotographyApplication
updatedAt: 2026-12-29
privacyPath: /apps/dasfolio/privacy/
supportPath: /apps/dasfolio/support/
links:
  download: https://github.com/Emcalab/Dasfolio/releases/download/v0.1.1/Dasfolio-0.1.1-macos-arm64.dmg
  downloadLabel: macOS 다운로드 (.dmg · 1.9MB)
  checksum: https://github.com/Emcalab/Dasfolio/releases/download/v0.1.1/Dasfolio-0.1.1-macos-arm64.dmg.sha256
  github: https://github.com/Emcalab/Dasfolio
  releases: https://github.com/Emcalab/Dasfolio/releases
highlights:
  - title: 3계층 로컬 우선 DAS 스토리지
    description: 가벼운 SQLite(WAL+FTS5) DB와 썸네일은 Mac 로컬에, 대용량 RAW 원본·백업은 외장 DAS에 보관해 DAS를 분리해도 아카이브 검색이 가능합니다.
  - title: 4단계 하이브리드 위치 자동 복원
    description: EXIF GPS → ±2시간 시간 보간 → 폴더 GPS 합의/지명 사전 → 로컬 GeoCLIP AI 추정 순으로 필름 스캔·구형 카메라 사진의 촬영지를 자동 복원합니다.
  - title: 100% 온디바이스 Apple Silicon AI 3종
    description: CoreML(ANE) 기반 InsightFace 얼굴 Re-ID, Metal(MPS) 기반 SigLIP 2 한국어 장면 검색, GeoCLIP 위치 추정을 외부 전송 없이 로컬에서 실행합니다.
  - title: 원본 읽기 전용 & 모바일 자동 백업
    description: 원본은 기본 읽기 전용으로 안전하게 보호하며, iOS·Android 컴패니언 앱에서 SHA-256 중복 방지 Wi-Fi 자동 백업과 Tailscale E2E 직결 열람을 지원합니다.
screenshots:
  - src: /images/dasfolio/card_01_dashboard.jpg
    alt: Dasfolio macOS 라이브러리 대시보드 화면
    caption: 라이브러리 대시보드 · 4단계 장소 태깅 현황
    orientation: landscape
  - src: /images/dasfolio/card_02_timeline.jpg
    alt: Dasfolio RAW 및 ProRAW 통합 사진 타임라인 화면
    caption: RAW + ProRAW(.DNG) 통합 타임라인
    orientation: landscape
  - src: /images/dasfolio/card_03_album_folder_view.jpg
    alt: Dasfolio 폴더별 앨범 보기 및 스마트 필터 화면
    caption: 외장하드 폴더 구조 그대로 앨범 · 스마트 필터
    orientation: landscape
  - src: /images/dasfolio/card_04_detail_exif.jpg
    alt: Dasfolio 상세 뷰어 및 EXIF 메타데이터 화면
    caption: 500% 라이트박스 줌 · EXIF · 고속 선별
    orientation: landscape
  - src: /images/dasfolio/card_05_map_travel.jpg
    alt: Dasfolio 촬영지 지도 및 3D 지구본 화면
    caption: 촬영지 지도 · 3D 지구본 탐색
    orientation: landscape
  - src: /images/dasfolio/card_06_people_ai_reid.jpg
    alt: Dasfolio 로컬 AI 인물 인식 및 Re-ID 화면
    caption: Apple Silicon 로컬 AI 인물 인식 · Re-ID
    orientation: landscape
  - src: /images/dasfolio/mobile_01_timeline_backup.jpg
    alt: Dasfolio 모바일 타임라인 및 백업 배지 화면
    caption: 모바일 타임라인 · 백업 완료 배지
    orientation: portrait
  - src: /images/dasfolio/mobile_04_auto_backup.jpg
    alt: Dasfolio 모바일 SHA-256 중복 방지 자동 백업 화면
    caption: 모바일 SHA-256 중복 방지 자동 백업
    orientation: portrait
keywords:
  - Dasfolio
  - macOS 사진 아카이브
  - 외장하드 DAS RAW 관리
  - 로컬 AI 사진 검색
  - Apple Silicon CoreML
  - 셀프호스팅 사진 백업
  - EmcaLab
---

## Dasfolio 소개

**Dasfolio**는 NAS나 월 구독형 클라우드 없이 **외장 DAS 스토리지**에 수십만 장의 RAW·사진·동영상을 보관하는 사진가를 위해 만든 Apple Silicon macOS 전용 로컬 우선 아카이브 매니저입니다.

- **지원 포맷**: `CR2`, `CR3`, `NEF`, `ARW`, `RAF`, `ORF`, `RW2`, `DNG`, `HEIC`, `JPG`, `PNG`, `MOV`, `MP4` 및 `RAW+JPG` 자동 페어링
- **안전한 외장하드 운용**: 중단·재개 인덱싱, 무결성 감사(`audit`), 원클릭 `안전 분리`(작업 정지 → DB 체크포인트·백업 → macOS `diskutil eject`)
- **모바일 컴패니언(iOS · Android)**: Tailscale E2E 암호화로 본인 Mac DAS에 직결하여 전체 아카이브를 열람하고 새 사진만 중복 없이 자동 백업합니다.
- **지원 환경**: macOS 13.0 (Ventura) 이상 · Apple Silicon (`arm64`) 전용 · MIT 오픈소스 라이선스
