---
slug: dasfolio
name: Dasfolio
tagline: Apple Silicon macOS를 위한 로컬 우선 DAS 사진 · RAW · 동영상 아카이브 매니저
summary: 외장 DAS 스토리지의 수십만 장 RAW·사진·동영상을 클라우드 전송 없이 100% 로컬에서 색인·검색하고, CoreML 얼굴 Re-ID·선택형 반려동물(고양이·강아지) 개체 Re-ID·SigLIP 2 장면 검색·4단계 위치 복원·모바일 자동 백업까지 지원하는 오픈소스 아카이브 매니저입니다.
category: cross-platform
platforms:
  - macOS (Apple Silicon)
  - iOS
  - Android
status: live
statusLabel: 정식 출시 (macOS · App Store · ONE store)
accent: '#60A5FA'
icon: /images/dasfolio/icon.png
heroImage: /images/dasfolio/card_01_dashboard.jpg
featured: true
order: 2
priceLabel: 무료 · 오픈소스 (MIT)
applicationCategory: PhotographyApplication
updatedAt: 2027-01-02
privacyPath: /apps/dasfolio/privacy/
supportPath: /apps/dasfolio/support/
links:
  download: https://github.com/Emcalab/Dasfolio/releases/download/v1.2.1/Dasfolio-1.2.1-macos-arm64.dmg
  downloadLabel: macOS 다운로드 (.dmg · v1.2.1)
  checksum: https://github.com/Emcalab/Dasfolio/releases/download/v1.2.1/Dasfolio-1.2.1-macos-arm64.dmg.sha256
  appStore: https://apps.apple.com/app/dasfolio/id6852638968
  oneStore: https://m.onestore.co.kr/v2/ko-kr/app/0001016430
  github: https://github.com/Emcalab/Dasfolio
  releases: https://github.com/Emcalab/Dasfolio/releases
highlights:
  - title: 3계층 로컬 우선 DAS 스토리지
    description: 가벼운 SQLite(WAL+FTS5) DB와 썸네일은 Mac 로컬에, 대용량 RAW 원본·백업은 외장 DAS에 보관해 DAS를 분리해도 아카이브 검색이 가능합니다.
  - title: 포트 개방 없는 만료형 외부 링크 공유 (BYOC R2)
    description: 본인 Cloudflare 비공개 R2·Worker(무료 티어)를 연결해 Mac 포트를 열지 않고 원본 화질·EXIF 그대로 24시간~30일 자동 만료 링크와 PIN으로 안전하게 공유합니다.
  - title: 100% 온디바이스 Apple Silicon AI · 인물 & 선택형 반려동물 Re-ID
    description: CoreML(ANE) 얼굴 Re-ID(그룹 모드·ㄱㄴㄷ 정렬·작업 내역 원클릭 되돌리기), 선택형 고양이·강아지 개체 Re-ID(Apple Vision + DINOv2), Metal(MPS) SigLIP 2 한국어 장면 검색, 4단계 하이브리드 위치 복원을 로컬에서 실행합니다.
  - title: 가족·지인별 사용자 분리 백업 & 독립 개인 보관함
    description: Mac과 외장 DAS를 함께 쓰면서도 소유자와 초대된 가족·지인의 백업 폴더·DB·썸네일·인물(Re-ID)을 4계층으로 완전 격리합니다. 모바일에서 '공유 ↔ 내 사진 / 내 앨범 / 내 인물 (이름)'을 전환해 자동·선택 백업과 개인 앨범 정리를 독립적으로 수행합니다.
screenshots:
  - src: /images/dasfolio/card_01_dashboard.jpg
    alt: Dasfolio macOS 라이브러리 대시보드 화면
    caption: 라이브러리 대시보드 · 4단계 장소 태깅 현황
    orientation: landscape
  - src: /images/dasfolio/card_02_timeline.jpg
    alt: Dasfolio RAW 및 ProRAW 통합 사진 타임라인 화면
    caption: RAW + ProRAW(.DNG) 통합 타임라인 · 연/월 스크러버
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
  - src: /images/dasfolio/card_07_public_share.jpg
    alt: Dasfolio Cloudflare R2 기반 만료형 외부 링크 공유 화면
    caption: 포트 개방 없는 만료형 외부 링크 공유 (BYOC Cloudflare R2)
    orientation: landscape
  - src: /images/dasfolio/card_08_people_group_history.jpg
    alt: Dasfolio 인물 그룹 모드, 정렬 및 작업 내역 되돌리기 화면
    caption: 인물 그룹(여러 명) 모드 · ㄱㄴㄷ 정렬 · 작업 내역 되돌리기
    orientation: landscape
  - src: /images/dasfolio/card_09_self_diagnostic.jpg
    alt: Dasfolio 실시간 시스템 자가진단 및 사용자 확인 복구 화면
    caption: 실시간 시스템 자가진단 · 사용자 확인 기반 무중단 복구
    orientation: landscape
  - src: /images/dasfolio/card_10_pet_reid.jpg
    alt: Dasfolio 선택형 반려동물(고양이·강아지) 인식 및 개체별 Re-ID 화면
    caption: 선택형 반려동물(고양이·강아지) 인식 · Apple Vision + DINOv2 개체 Re-ID
    orientation: landscape
  - src: /images/dasfolio/mobile_01_timeline_backup.jpg
    alt: Dasfolio 모바일 타임라인 및 백업 배지 화면
    caption: 모바일 타임라인 · 백업 완료 배지
    orientation: portrait
  - src: /images/dasfolio/mobile_02_albums_folders.jpg
    alt: Dasfolio 모바일 폴더별 앨범 탐색 화면
    caption: 모바일 폴더별 앨범 · 4종 정렬
    orientation: portrait
  - src: /images/dasfolio/mobile_03_viewer_exif.jpg
    alt: Dasfolio 모바일 3-슬롯 뷰어 및 EXIF 화면
    caption: 모바일 3-슬롯 스와이프 뷰어 · EXIF
    orientation: portrait
  - src: /images/dasfolio/mobile_04_auto_backup.jpg
    alt: Dasfolio 모바일 SHA-256 중복 방지 자동 백업 화면
    caption: 모바일 SHA-256 선택 · 자동 백업
    orientation: portrait
  - src: /images/dasfolio/mobile_05_map_privacy.jpg
    alt: Dasfolio 모바일 여행 지도 및 보안 직결 화면
    caption: 모바일 여행 지도 · Tailscale E2E 직결
    orientation: portrait
keywords:
  - Dasfolio
  - macOS 사진 아카이브
  - 외장하드 DAS RAW 관리
  - 로컬 AI 사진 검색
  - Apple Silicon CoreML
  - 반려동물 사진 인식 Re-ID
  - 셀프호스팅 사진 백업
  - EmcaLab
---

## Dasfolio 소개

**Dasfolio**는 NAS나 월 구독형 클라우드 없이 **외장 DAS 스토리지**에 수십만 장의 RAW·사진·동영상을 보관하는 사진가를 위해 만든 Apple Silicon macOS 전용 로컬 우선 아카이브 매니저입니다.

- **지원 포맷**: `CR2`, `CR3`, `NEF`, `ARW`, `RAF`, `ORF`, `RW2`, `DNG`, `HEIC`, `JPG`, `PNG`, `MOV`, `MP4` 및 `RAW+JPG` 자동 페어링
- **만료형 외부 링크 공유 (BYOC Cloudflare R2)**: Mac 포트를 열지 않고 본인 Cloudflare 비공개 R2·Worker(무료 티어)로 원본 화질·EXIF 보존 웹 링크(24시간~30일 자동 영구 삭제 · PIN 보호 · 즉시 폐기 · QR 코드)를 공유합니다.
- **인물 AI 강화**: `그룹(여러 명)` 모드, 사진순/이름순(ㄱㄴㄷ) 정렬, 대표 얼굴 제안 실시간 자동완성·위치 고정, 하단 바 실시간 Re-ID 진행률 및 원클릭 되돌리기(`작업 내역`)를 제공합니다.
- **선택형 반려동물(고양이·강아지) 개체 Re-ID**: 기본 OFF의 옵트인 방식으로 `🐱 고양이`·`🐶 강아지`를 개별 선택해 감지하고(원거리 길고양이/배경 자동 제외 필터 포함), Apple Vision(ANE) + DINOv2(Apache 2.0)로 사람·종별 DB 및 임베딩을 완전히 격리해 관리하며 기존 v1.2.0 모바일 앱과도 하위호환됩니다.
- **앨범 관리 & 전체 DB 백업/복원**: 4종 정렬, 인라인 이름 변경, 수동 대표사진(베스트샷) 지정, 정규식(`.*`) 앨범 검색 피커와 Mac 포맷·신규 설치 후에도 바로 복원 가능한 원클릭 `.db` 백업/복원을 지원합니다.
- **안전한 외장하드 운용 & 자가진단**: 중단·재개 인덱싱, 무결성 감사(`audit`), 원클릭 `안전 분리`, 멀티 탭 단일 SSE 연결 공유, 실시간 `시스템 자가진단(Self-Diagnostic)` 및 사용자 확인 기반 무중단 복구를 지원합니다.
- **가족·지인별 사용자 분리 백업 (독립 개인 보관함)**: Mac 한 대와 외장 DAS를 가족·지인과 공유하면서도 소유자의 사진·인덱싱·Re-ID와 100% 격리된 개인별 백업 폴더·DB·썸네일을 제공합니다. 각 사용자는 모바일 앱에서 **`공유 ↔ 내 사진 / 내 앨범 / 내 인물 (이름)`**을 전환해 본인만의 백업·앨범·인물을 독립적으로 관리할 수 있습니다.
- **모바일 컴패니언(iOS App Store · Android ONE store)**: Tailscale E2E 암호화로 본인 Mac DAS에 직결하여 보관함(4종 정렬·2/3/4열 그리드)과 연/월 타임라인 스크러버로 탐색하고, SHA-256 중복 방지 자동 백업 및 선택 사진 백업, 무손실 원본 회전, 외부 전송 없는 로컬 오류 리포트를 지원합니다. ([서버 설정 · 가족 초대 A to Z 가이드](https://github.com/Emcalab/Dasfolio/blob/main/docs/MOBILE_SETUP_GUIDE.md))
- **지원 환경**: macOS 13.0 (Ventura) 이상 · Apple Silicon (`arm64`) 전용 · MIT 오픈소스 라이선스
