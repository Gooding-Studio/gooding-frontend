# Gooding 웹 UI/UX 리디자인 — 작업 메모리

> 이 파일은 Claude Code 세션 사이에 작업을 이어가기 위한 기록입니다.
> 최근 갱신: 2026-12-02 (2차 — 기록하기·마이 굳잉·검색 재설계 완료)

## 링크
- 디자인 캔버스: https://claude.ai/code/artifact/ccbeb817-2686-4908-babd-33121ff7c6e8
  (Design(canvas) 타입 아티팩트. 1차 세션 메모에 적힌 `claude.ai/artifact/SHQHkoMmvSihUZCmamGd3m` 는 열리지 않는 주소였음)
- 1차 클라우드 세션: https://claude.ai/code/session_016aFPC1pLqWSEdDYD3Hpynd

## 목표
- `gooding-android`(Jetpack Compose) 앱 디자인을 웹 UI/UX로 재설계해서 `gooding-frontend`(React + Vite + TS + styled-components + recoil + react-query + framer-motion)에 반영.
- 저장소: `gooding-studio/gooding-frontend`, `gooding-studio/gooding-android`, `gooding-studio/gooding-backend`
- 로컬 체크아웃은 세 저장소 모두 `master` 이고 `claude/android-to-web-ui-redesign-q1bg70` 브랜치는 로컬·origin 어디에도 없음. 커밋 시 브랜치를 새로 만들어야 함.

## 확정된 결정
1. **프레임워크: React + Vite 유지.** Next.js로 옮기지 않는다.
   - `src/router.tsx` 의 실제 페이지가 전부 `withAuth: true` → SSR/SEO 가치가 거의 없음.
   - `recoil@0.7.7`(2023년 이후 릴리스 없음) + `styled-components`(RSC 미지원) 조합으로는 App Router 이득을 못 가져오고 설정 비용만 든다.
   - 리디자인 자체가 레이아웃 전면 교체라 프레임워크 교체를 겹치면 원인 분리가 안 된다.
   - Next.js 재검토 시점: **비로그인 공개 공유 페이지**(기록 1건 공유, OG 카드, 검색 색인)를 열 때. 리디자인 완료 후 별도 작업으로.
2. **포인트 색: 초록 `#3CEFA3`.** `colors.ts` 의 보라(`pupple50 #6455FF`)는 토큰에 남겨두고 쓰지 않는다.
3. **다크 전용.** 토큰은 `theme.ts` 에 세분화해두고 `lightTheme` 은 타입 자리만 채움(검수 대상 아님). `isDarkAtom` 기본값 `true` 유지.
4. **피드: B안(Pinterest형 메이슨리) + C안 오른쪽 영역.**
   - 그리드: CSS columns(`column-width: 220px`), 1440px에서 3열. 카드 hover 시 장소 표시, 클릭 시 페이지 이동 없이 상세 팝업(좌 사진 / 우 본문 + 낭만 평가 1~5 + 저장).
   - 상단: 정렬 탭(최신/추천/인기) + 카테고리 칩, 검색바(⌘K) + 기록하기 버튼.
   - 오른쪽 레일(280~340px): 프로필·레벨·이번 달 기록 / 인기 검색어 TOP5 / 이달의 추천 3개. 좁은 화면에서는 그리드 아래로 내려감.
5. **마이 굳잉: 벤토 대시보드.**
6. 공통 웹 톤: 사이드바 200px(메뉴 14px·높이 36px), 모서리 8~12px, 배경 `#16171F`, 표면 `#1E1F28`, 테두리 `#22232C`/`#2C2D37`, 보조 텍스트 `#A4A6AA`, 포인트 초록은 선택 상태·주요 버튼에만.

## 2차에서 새로 그린 화면 (캔버스 02~04)
세 화면 모두 1차의 모바일 느낌을 버리고 피드 B안과 같은 크롬(사이드바 200px + 상단바)을 씀.

- **02 기록하기** — 3단계 위저드를 **한 화면 작성**으로 평탄화. 좌: 미디어(대표 1 + 추가, 최대 5·영상 15초) + 제목 + 내용(글자수). 우 레일: 날짜(달력 팝오버) / 카테고리 9개 다중선택 / 장소(최근 장소) / 낭만 평가 1~5 / 공개 범위 세그먼트. 완료는 모달.
- **03 마이 굳잉** — 상단 벤토 4열 그리드: 프로필·레벨(span2) / 이번 달 기록 / 평균 낭만 지수 / 누적 기록 추이 라인(span2) / 카테고리 분포 바(span2). 아래에 타임라인·저장함 탭 + 월 선택, 타임라인은 가로형 행 카드 + 우측에 월 달력·이 달 요약, 저장함은 메이슨리. 삭제 확인 모달 유지. 빈 상태는 `emptyState` tweak로 확인.
- **04 검색** — 큰 검색 입력(⌘K) + 정렬(관련도/최신/인기) + 카테고리 칩 + 결과 메이슨리(피드와 같은 카드). **최근·인기 검색어를 오른쪽 레일로 올려** 결과 화면에서도 계속 보이게 함. 결과 없음 / 검색어 없음(카테고리로 둘러보기) 상태 포함.

### 캔버스 데이터 일관성 기준
모든 타일·차트·달력이 같은 숫자를 쓴다: **총 기록 12개 / 12월 4개 / 11월 2개 / 평균 낭만 3.8 / LV1 → LV2까지 3개 남음**.
카테고리 분포 여행4·미식3·문화2·독서1·스포츠1·취미1(=12). 누적 기록 `[0,0,1,1,2,2,3,3,4,6,8,12]`.
12월 기록일 2·6·10·19일(2026년 12월 1일 = 화요일).

### 색 검증에서 나온 중요한 사실
낭만 20단계 램프(`#FE5FD3` → `#3CEFA3`)는 **명도가 거의 같고(L ≈ 0.835) 색상만 변한다.** 인접 단계 ΔE 5.6(정상 시력 기준 15 미달), 색각이상에서는 0.7까지 떨어짐.
→ 이 색만으로 낭만 정도를 전달하면 안 되고 **항상 점수나 문구를 함께** 표시한다. 차트의 크기·길이 인코딩에는 명도가 단계적으로 변하는 **초록 단색**을 쓴다.

## 코드 작업 상태 (gooding-frontend)

`npx tsc --noEmit` 통과, `npm run build` 성공(2026-12-02). `npm run dev` → http://localhost:5173

> `npm install` 은 `~/.npm/_cacache` 권한 오류(EACCES)로 실패한다.
> `npm install --cache <쓰기 가능한 경로>` 로 우회했음. 영구 해결은 `sudo chown -R $(whoami) ~/.npm`.

### 셸 · 토큰
- `index.html` — Pretendard(jsDelivr) + Poppins(로고) 로드, `lang="ko"`, `theme-color`.
- `src/App.tsx` — 전역 스타일 교체. `max-width: 500px` / `.general-layout*` 제거, 다크 스크롤바, `:focus-visible`. `.non-logged-in-body`(로그인·홈)는 유지.
- `src/_shared/colors/colors.ts` — 웹 다크 톤 토큰 + `romanceScale`(20) · `romanceStepColors`(5) · `romanceStepLabels`(5).
- `src/theme.ts` · `src/styled.ts` — surface/border/text/accent 토큰 확장.
- `src/_shared/layout/layout.ts` — 사이드바 200px, 상단바 69px, 레일 280~340px, 메이슨리 220/16px, breakpoint 768·1024.
- `src/_shared/icons/line.tsx` — stroke=currentColor 라인 아이콘 14종.
- `src/_shared/level/level.ts` — 레벨 규칙(**기록 수 기준 잠정값. 기획 확정 필요**).
- `src/_shared/date/month.ts` — 달력 칸 생성 + 한국어 날짜 포맷.

### 레이아웃 · 라우팅
- `src/components/Sidebar` — 세로 사이드바(200px). 메뉴는 라우터에서, 카테고리 9개는 `CATEGORIES` 에서. 768px 미만 숨김.
- `src/components/TopBar` (신규) — 검색 입력(⌘K/Ctrl+K 포커스, Enter → `/search?q=`), 기록하기, 아바타. 모바일에서는 로고 + 검색 아이콘.
- `src/components/BottomTab` (신규) — 768px 미만 하단 탭 4개.
- `src/layout/GeneralLayout.tsx` — 사이드바 + 상단바 + 본문 + 하단 탭 조립. `withSidebar: false` 는 가운데 정렬.
- `src/router.tsx` — `/search`, `/my/saved` 추가. `/feed/recommend` 자식 라우트 제거(정렬 탭으로 대체).
  `RouterElement` 에 `inMenu` 추가 — `withSidebar`(크롬 적용)와 사이드바 노출을 분리.

### 공통 컴포넌트 (신규)
`components/ui`(PageBody·Card·버튼·입력·EmptyState 등), `Chip`, `Segmented`, `Modal`(ESC·배경 클릭·스크롤 락), `MasonryGrid`, `MonthCalendar`, `RomanceRating`, `FeedCard`.

### 페이지
- `pages/Feed` — 메이슨리 + 상세 모달(`FeedDetail`) + 우측 레일(`FeedRail`). 정렬 최신/추천/인기는 클라이언트에서 실제 동작.
- `pages/Record` — 한 화면 작성. 미디어 최대 5개(**영상 15초 초과는 브라우저에서 거부**), 제목·내용(글자수), 날짜 팝오버, 카테고리 다중선택, 장소 검색(디바운스 300ms → `getRecordPlace`), 낭만 평가, 공개 범위, 완료 모달.
- `pages/MyRecord` — 벤토(프로필·레벨 / 이번 달 / 평균 낭만 / 누적 추이 / 카테고리) + 타임라인·저장함 탭 + 월 선택 + 삭제 확인. 누적 추이는 `CumulativeChart`(단색 라인, 점마다 `<title>`).
- `pages/Search` (신규) — 큰 검색 입력, 정렬·카테고리, 결과 메이슨리, 결과 없음 / 둘러보기 상태, 최근·인기 검색어 레일.

### API 공백을 메운 방식 (서버 생기면 해당 훅만 교체)
| 기능 | 현재 구현 | 필요한 API |
| --- | --- | --- |
| 저장함 | `useSavedRecords` — localStorage | 북마크 등록/해제/목록 |
| 남의 기록에 낭만 평가 | `useRomanceVotes` — localStorage | `POST /record/{no}/score` 류 |
| 최근 검색어 | `useRecentSearches` — localStorage | (서버 보관 필요 시) |
| 검색 | `getFeeds()` 결과를 클라이언트에서 필터 | 검색 엔드포인트 |
| 인기 검색어 | 고정 목록(코드 상단 상수) | 집계 API |
| 피드 카테고리 필터 | `IFeed.interests?` 가 있으면 필터, 없으면 건너뛰고 안내 | 피드 응답에 `interests` 추가 |
| 평균 낭만 지수 · 카테고리 분포 타일 | `IRecord.recordScore?` / `interests?` 있을 때만 타일 표시 | 내 기록 응답에 두 필드 추가 |

### 개발용 목 데이터
`src/mocks/handlers.ts` — 피드 7건, 내 기록 12건(2026년 월별 분산), 장소 검색, 기록 생성·삭제. 이미지는 `public/images` 샘플.
`src/main.tsx` 의 dev 블록에서 더미 `accessToken` 을 심어 로그인 없이 화면 확인 가능.

### 기존 타입 오류 수정 (리디자인과 무관하게 빌드를 막고 있던 것들)
`components/Tab/Tab.tsx`(null 가드), `components/TimeLineCard/TimeLineCard.stories.tsx`(`IImage.type` 누락),
`components/Video/Controllbar.tsx`·`ProgressBar.tsx`(미사용 변수), `hooks/useDomHeight.ts`(export 누락),
`pages/Record/Score/Score.tsx`(`(File|null)[]` → 타입 가드).

### 남은 일
1. 브라우저에서 실제 렌더 확인 (타입·빌드만 검증된 상태).
2. 고아 파일 정리 — `pages/Record/{Calendar,Category,File,Place,Score}`, `pages/MyTimeLine`, `pages/BookMark`, `pages/Feed/Recommend` 는 새 화면에서 더 이상 쓰지 않는다. 삭제 전 확인 필요.
3. 로그인 · 온보딩 · 세팅 화면은 아직 옛 모바일 폭(`.non-logged-in-body`) → 웹 톤으로 재설계 필요.
4. 레벨 기준·인기 검색어·낭만 평가 공유 여부 기획 확정.
5. 코드 스플리팅 — 번들 694KB(gzip 217KB), `react-router` lazy 적용 여지.

## 앱에서 가져온 디자인 자료
- 배경 블루그레이: `#1C1D27`, `#282932`, `#3E4049`, `#575860`, `#75777B`, `#A4A6AA`
- 강조: 초록 `#3CEFA3`, 핑크 `#FF59D0`, 에러 `#FF5A6E`
- 낭만 문구 5단계: 낭만이긴 했어요 / 소소한 낭만이었어요 / 나름 낭만있었어요 / 낭만 그 자체였어요 / 잊지못할 낭만이었어요
- 카테고리 9개: 쇼핑, 여행, 미식, 독서, 요리, 문화, 스포츠, 취미, 학업
- 글꼴: Pretendard(본문), Poppins SemiBold(로고). 캔버스 시안은 Noto Sans KR 로 대체(Google Fonts 제약).
- 앱 화면 구성: 피드(Now/추천, 낭만 바), 기록하기(미디어 최대 5개·영상 15초, 제목, 내용, 날짜, 카테고리, 장소, 공개 여부 → 낭만 점수 → 완료), 마이 굳잉(레벨 "LV1.초보 낭만러", 타임라인/저장 탭, 월 선택, 삭제 확인), 검색(최근/인기 검색어, 결과 없음)
