# EmcaLab Official Website (`https://emcalab.github.io`)

**EmcaLab**의 모바일 앱(`PeakShot`)과 macOS 소프트웨어(`Dasfolio`, `Velo`, `AgentBaro`) 공식 소개 페이지, 최신 버전 하이라이트, 버전별 릴리즈 노트, 통합 배포 공지 및 스토어 지원 문서를 운영하는 **Astro 정적 사이트(SSG)** 입니다.

## 폴더 트리 구조

```text
emcalab.github.io/
├── .github/workflows/deploy.yml             # GitHub Pages 자동 빌드 · 검증 · 배포
├── public/
│   ├── app-ads.txt                          # AdMob 루트 인증 파일
│   ├── robots.txt                           # 검색엔진 허용 + Sitemap 안내
│   ├── brand/                               # EmcaLab 아이콘 & OG 배너
│   └── images/
│       ├── peakshot/                        # PeakShot 아이콘 · 스크린샷
│       └── dasfolio/                        # Dasfolio 아이콘 · 스크린샷
└── src/
    ├── content/
    │   ├── apps/
    │   │   ├── peakshot/
    │   │   │   ├── index.md                 # PeakShot 독립 소개 페이지
    │   │   │   └── releases/                # PeakShot 버전별 릴리즈 노트
    │   │   └── dasfolio/
    │   │       ├── index.md                 # Dasfolio 독립 소개 페이지
    │   │       └── releases/                # Dasfolio 버전별 릴리즈 노트
    │   └── notices/                         # EmcaLab 스튜디오 전체 공지
    └── pages/
        ├── index.astro                      # EmcaLab 공식 홈
        ├── apps/                            # 앱 목록 · 독립 소개 · 릴리즈 · 개인정보/지원
        ├── notices/                         # 통합 배포 공지 & 릴리즈 피드
        └── rss.xml.ts                       # RSS 2.0 피드 (네이버 서치어드바이저 지원)
```

## 로컬 실행 및 검증

```bash
npm install
npm run dev      # 로컬 개발 서버 (http://localhost:4321)
npm run build    # 타입 검사(astro check) + 정적 HTML 빌드(./dist)
npm test         # 필수 페이지 · SEO 파일(sitemap/rss/robots/app-ads) · Zero PII 자동 검증
```

## GitHub Pages 배포 및 검색엔진(Google · 네이버) 등록 방법

1. **GitHub 저장소 생성**: GitHub `Emcalab` 계정에 **`emcalab.github.io`** Public 저장소를 만들고 푸시합니다.
2. **GitHub Pages 활성화**: 저장소 `Settings → Pages → Build and deployment → Source`를 **`GitHub Actions`** 로 선택합니다.
3. **Google Search Console 등록**:
   - [Google Search Console](https://search.google.com/search-console)에 `https://emcalab.github.io/` 속성 추가
   - 발급된 `google-site-verification` 값을 GitHub 저장소 `Settings → Secrets and variables → Actions → Variables`에 `PUBLIC_GOOGLE_SITE_VERIFICATION`으로 저장 후 재배포
   - `Sitemaps` 메뉴에 `https://emcalab.github.io/sitemap-index.xml` 제출
4. **네이버 서치어드바이저 등록**:
   - [네이버 서치어드바이저](https://searchadvisor.naver.com/)에 `https://emcalab.github.io` 등록
   - 발급된 `naver-site-verification` 값을 저장소 Variables에 `PUBLIC_NAVER_SITE_VERIFICATION`으로 저장 후 재배포
   - `요청 → 사이트맵 제출`에 `https://emcalab.github.io/sitemap-index.xml`, `RSS 제출`에 `https://emcalab.github.io/rss.xml` 등록
