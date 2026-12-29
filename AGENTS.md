# EmcaLab Official Website (`emcalab.github.io`) — Agent Guide

이 저장소는 **EmcaLab**의 앱·소프트웨어 독립 소개 페이지, 최신 버전 릴리즈 노트, 통합 배포 공지 센터, 스토어 필수 법적 문서(`/privacy`, `/support`, `/app-ads.txt`)를 관리하는 Astro 정적 사이트(SSG)입니다.

## Folder Tree Structure

```text
emcalab.github.io/
├── public/
│   ├── app-ads.txt                          # AdMob 인증 파일
│   ├── robots.txt                           # 검색엔진 크롤링 & Sitemap 경로
│   ├── brand/                               # EmcaLab 공용 브랜드 아이콘 · OG 배너
│   └── images/<app>/                        # 앱별 아이콘 및 쇼케이스 스크린샷
└── src/
    ├── content/
    │   ├── apps/
    │   │   └── <app>/
    │   │       ├── index.md                 # 앱 독립 소개 페이지 (/apps/<app>/)
    │   │       └── releases/
    │   │           └── vX.Y.Z.md            # 버전별 릴리즈 노트 (최신 버전 자동 감지)
    │   └── notices/
    │       └── YYYY-MM-DD-<slug>.md         # EmcaLab 스튜디오 전체 공지
    └── pages/
        ├── apps/<app>/privacy.astro         # 스토어 심사용 개인정보처리방침
        └── apps/<app>/support.astro         # 고객지원 · FAQ
```

## Standard Maintenance Workflows

### 1. 앱 새 버전 배포 시 (릴리즈 노트 추가)
1. `src/content/apps/<app>/releases/vX.Y.Z.md` 파일을 추가합니다.
   - 추가 즉시 해당 앱의 독립 소개 페이지(`/apps/<app>/`) 상단 **"최신 버전 소개"** 카드, `/apps/<app>/releases/` 히스토리, `/notices/` 통합 피드, `/rss.xml`, `/sitemap-index.xml`이 모두 자동 갱신됩니다.
2. 앱 상태·스토어 링크·기능 설명이 바뀌었다면 `src/content/apps/<app>/index.md`의 `updatedAt`, `statusLabel`, `links`, `highlights`, `screenshots`를 함께 업데이트합니다.

### 2. 신규 앱·소프트웨어 추가 시 (예: `subvault`, `agentbaro`)
1. `public/images/<slug>/`에 `icon.png`와 쇼케이스 스크린샷 복사
2. `src/content/apps/<slug>/index.md` 작성 (`slug`, `order`, `accent` 지정)
3. `src/content/apps/<slug>/releases/vX.Y.Z.md` 최초 릴리즈 노트 작성
4. `src/pages/apps/<slug>/privacy.astro` 및 `support.astro` 추가
5. `npm run build && npm test` 통과 후 커밋

## Safety Rules
- **Zero PII**: 실명, 개인 이메일, 전화번호, 자택 주소, 로컬 사용자명 절대 경로(`/Users/<user>/`)를 절대 커밋하지 않습니다.
- **Public Repo Hygiene**: 사용자 명시 요청 없이 `main` 직접 push나 GitHub Release를 생성하지 않습니다.
