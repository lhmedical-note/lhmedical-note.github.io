# lhmedical-note.github.io

**LH MEDICAL · 정형외과 수술기구 스터디 노트** 정적 아카이브 사이트입니다.
골절 수술·관절경·인공관절 기구 세팅과 AO 원칙을 정리한 스터디 노트 **#1~#31**의 목차(디자인 틀)를 보여 줍니다.

- 라이브 주소(예정): https://lhmedical-note.github.io
- 원문 블로그: https://blog.naver.com/lhmedical_note

## 현재 상태 (2027-01-01 틀 단계)

| 구분 | 편수 | 내용 |
|---|---:|---|
| ✅ 발행 | 6편 | #1~#6 · 카드 클릭 시 네이버 블로그 안내 모달 |
| 🕒 공개 예정 | 25편 | #7~#31 · `YYYY-MM-DD 공개 예정` 표시 (본문 미포함) |

- **목차 카드에는 번호·추천 SEO 제목·카테고리·발행/예정일·상태 배지만** 들어 있습니다.
- 예약 대기 본문(#7~#31)은 아직 이 저장소에 올리지 않았습니다.

## 구성

```
index.html              메인 페이지 (31편 카드 정적 렌더링 + 검색/필터 스크립트)
assets/
  style.css             디자인 (딥 네이비 #0D253F · 틸 #0B5E6F/#0F766E · 앰버 #B45309)
  app.js                실시간 검색 · 카테고리 필터 · 카드 모달 · 맨 위로
  favicon.svg           파비콘
  apple-touch-icon.png  iOS 홈 화면 아이콘
  og-image.png          Open Graph 대표 이미지 (1200×630)
robots.txt              크롤링 허용 + sitemap
sitemap.xml             홈 1개 URL
.nojekyll               GitHub Pages Jekyll 처리 비활성화
```

## 기능

- 상단 헤더: `LH MEDICAL · 정형외과 수술기구 스터디 노트` + 한 줄 소개 + 네이버 블로그 버튼
- 요약 스탯 바: 전체 31편 · 발행 6편 · 공개 예정 25편 · 카테고리 5개 + 다음 공개 예정 안내
- 실시간 검색(제목·카테고리·번호) + 카테고리 필터 칩(5개) — 둘을 함께 적용, 검색어 하이라이트, 결과 없음 안내
- `#1~#31` 카드 그리드 (모바일 1열 / 태블릿 2열 / 데스크톱 3열)
- 카드 클릭 → 상세 모달
  - 발행 글: 발행일 + 네이버 블로그로 이동 버튼
  - 예정 글: `YYYY-MM-DD(요일) 08:30 공개 예정` 안내 (본문 없음)
- 키보드: `/` 검색창 이동, `Esc` 모달/검색어 닫기, 모달 내 Tab 순환
- SEO: `<meta name="description">`, Open Graph, Twitter 카드, JSON-LD(`CollectionPage` + 31편 `ItemList`), `robots.txt`, `sitemap.xml`

## 카테고리 (5개)

| 카테고리 | 편수 | 번호 |
|---|---:|---|
| 기초 용어 · 기구 정리 | 4 | #1, #2, #14, #15 |
| 인공관절 | 1 | #6 |
| 관절경 · 앵커 | 7 | #7 ~ #13 |
| 상지 골절 | 9 | #4, #16, #17, #18, #21, #22, #23, #27, #28 |
| 하지·족부 골절 | 10 | #3, #5, #19, #20, #24, #25, #26, #29, #30, #31 |

## GitHub Pages 배포

1. GitHub에서 `lhmedical-note` 계정으로 **`lhmedical-note.github.io`** 저장소를 만듭니다. (Public, README 추가 안 함)
2. 이 폴더의 내용을 `main` 브랜치에 푸시합니다.
3. 저장소 **Settings → Pages → Build and deployment**: Source `Deploy from a branch`, Branch `main` / `/ (root)` → Save.
4. 잠시 뒤 https://lhmedical-note.github.io 에서 확인합니다.

> 틀 단계에서는 `robots.txt`를 전체 허용으로 두었습니다. 향후 본문을 올릴 때도 그대로 색인을 허용하면 되고, 특정 경로를 막을 때만 `Disallow:`를 추가하면 됩니다.

## 발행이 끝난 글을 반영할 때

`index.html`에서 해당 번호 카드를 찾아 세 곳만 바꾸면 됩니다.

1. `data-status="scheduled"` → `data-status="published"`
2. 배지 `badge--soon` / `🕒 예정` → `badge--pub` / `✅ 발행` (문구 `예정` → `발행`)
3. 날짜 문구 `YYYY-MM-DD 공개 예정` → `YYYY-MM-DD 발행`
4. 상단 스탯의 `발행 N편` · `공개 예정 N편` 숫자와 `.chip__n` 카운트는 그대로(전체 카테고리 수는 변하지 않음)
5. `index.html`의 JSON-LD·`<title>` 등은 그대로 두어도 됩니다.

본문을 나중에 싣게 되면 `posts/` 폴더에 글별 HTML을 추가하고 카드 링크를 그 경로로 바꾸는 방식으로 확장할 수 있습니다.

---

© 2027 LH Medical Study Note
