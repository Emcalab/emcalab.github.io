---
slug: velo
name: Velo
tagline: Finder보다 빠른 macOS 네이티브 키보드 파일 탐색기
summary: AppKit과 SwiftUI로 제작된 Apple 공식 공증(Notarized) Universal macOS 파일 탐색기입니다. 1·2·4 분할 탭, 인라인 디스크 공간 트리맵(Space Map · ⌘⇧U), ⌘F 정규식 Grep, ⌘I 사진 EXIF 인스펙터, SSH/SFTP 원격 탐색 및 드래그 SCP를 마우스 없이 빠르게 처리합니다.
category: desktop
platforms:
  - macOS 14+ (Universal)
status: live
statusLabel: v1.1.0 정식 출시 · Apple 공증
accent: '#111111'
icon: /images/velo/icon.png
heroImage: /images/velo/card_07_space_map.jpg
featured: true
order: 3
priceLabel: 무료 · Apple 공증 Universal
applicationCategory: UtilitiesApplication
updatedAt: 2026-12-31
privacyPath: /apps/velo/privacy/
supportPath: /apps/velo/support/
links:
  download: /downloads/velo/Velo-1.1.0-universal.dmg
  downloadLabel: macOS 다운로드 (v1.1.0 .dmg · 4.1MB)
  checksum: /downloads/velo/SHA256SUMS.txt
highlights:
  - title: 인라인 디스크 공간 트리맵 (Space Map · ⌘⇧U)
    description: 포커스된 페인에서 APFS 실제 점유 용량을 병렬 분석하는 컬러 트리맵을 즉시 토글하고, .build·node_modules·DerivedData 등 Dev Cache를 원클릭 필터링해 정리합니다.
  - title: 페인별 독립 탭 & 1·2·4 분할 뷰
    description: 페인마다 독립된 탭(⌘T)을 유지하면서 ⌃⌘1·2·4로 최대 4개 폴더를 한 화면에 열고, Space + ↓/↑ 연속 Quick Look과 단일 클릭 경로 바로 고속 탐색합니다.
  - title: 즉시 미리보기 & 사진 EXIF 인스펙터 (⌘I)
    description: 이미지·코드·PDF를 우측 인스펙터에서 바로 확인하고, 카메라·렌즈·조리개·셔터·ISO·GPS 메타데이터를 팝업 없이 즉시 봅니다.
  - title: 직접 SSH/SFTP 탐색 & 플로팅 전송 진행 카드
    description: ~/.ssh/config(Include 포함)로 원격 폴더를 로컬처럼 탐색하고 드래그 SCP(⌥⌘U) 및 대용량 복사 시 우하단 플로팅 카드로 %·바이트·MB/s·ETA를 실시간 확인합니다.
screenshots:
  - src: /images/velo/card_07_space_map.jpg
    alt: Velo 인라인 디스크 공간 트리맵 Space Map 화면
    caption: v1.1.0 신규 · 인라인 APFS 디스크 공간 트리맵 (Space Map · ⌘⇧U) & Dev Cache 필터
    orientation: landscape
  - src: /images/velo/card_01_native_explorer.jpg
    alt: Velo 키보드 중심 네이티브 파일 탐색기 화면
    caption: Keyboard-First 네이티브 탐색기 · ⌘P 빠른 이동
    orientation: landscape
  - src: /images/velo/card_02_split_tabs.jpg
    alt: Velo 독립 탭 및 1 2 4 분할 화면
    caption: 페인별 독립 탭 & 1 / 2 / 4 분할 뷰
    orientation: landscape
  - src: /images/velo/card_03_photo_exif.jpg
    alt: Velo 즉시 미리보기 및 사진 EXIF 인스펙터 화면
    caption: 즉시 미리보기 & 사진 EXIF · GPS 메타데이터
    orientation: landscape
  - src: /images/velo/card_04_find_grep.jpg
    alt: Velo 파일명 검색 및 정규식 Grep 화면
    caption: 현재 폴더 기준 Names · Regex Grep (⌘F)
    orientation: landscape
  - src: /images/velo/card_05_ssh_scp.jpg
    alt: Velo SSH SFTP 원격 탐색 및 드래그 SCP 전송 화면
    caption: SSH / SFTP 원격 탐색 & 드래그 SCP 실시간 전송
    orientation: landscape
  - src: /images/velo/card_06_native_design.jpg
    alt: Velo macOS 라이트 다크 네이티브 디자인 화면
    caption: Apple 공식 공증 Universal Binary · 라이트/다크 모드
    orientation: landscape
keywords:
  - Velo
  - macOS 파일 탐색기
  - Finder 대체 앱
  - macOS 디스크 용량 트리맵
  - 키보드 파일 매니저
  - SFTP SCP macOS
  - EmcaLab
---

## Velo 소개

**Velo**는 Apple Silicon(`arm64`)과 Intel(`x86_64`)을 모두 지원하는 **Apple 공식 공증(Notarized) Universal macOS 네이티브 파일 탐색기**입니다.

- **단축키 중심 고속 작업**: `Enter`/`→` 열기, `Backspace`/`←` 상위 폴더(직전 항목 선택 복원), `⌘L` 또는 경로 바 클릭으로 전체 경로 복사/붙여넣기 이동, `Space` + `↓`/`↑` 연속 Quick Look, `⌘F` 한글 NFC 정규화 파일명·본문 Grep 검색을 지원합니다.
- **인라인 디스크 공간 트리맵 (`⌘⇧U`)**: 별도 디스크 분석 앱을 열지 않고도 현재 페인에서 APFS 실제 점유 용량을 컬러 트리맵으로 즉시 시각화하고, `Dev Cache` 원클릭 필터와 `⌘⌫` 휴지통 이동 시 재스캔 없이 실시간으로 용량을 재계산합니다.
- **로컬 · 네트워크 · SSH 통합**: `/Volumes` 외장 볼륨 마운트/추출, `⌘K`(`smb://`, `nfs://`, `afp://`) 서버 연결, `~/.ssh/config` 기반 SFTP 탐색과 드래그 `scp -r`(`⌥⌘U`) 전송을 비차단 플로팅 진행 카드로 처리합니다.
- **설치**: 상단 다운로드 버튼에서 Apple 공식 공증된 Universal 설치 파일([`Velo-1.1.0-universal.dmg`](/downloads/velo/Velo-1.1.0-universal.dmg) · [SHA-256 검증](/downloads/velo/SHA256SUMS.txt))을 내려받아 `응용 프로그램` 폴더로 옮겨 바로 실행할 수 있습니다.
