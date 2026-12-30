# 📚 독서통장 (v3.27 통합 · feat/reading-book + feat/cat-game)

`v3.27` 통합 배포(`main`)에 들어간 「독서통장」 기능 정리입니다. 🐱 고양이 키우기(`feat/cat-game`)와 한 번에 통합했고 **별도 「책고양이」 없이 1마리 고양이로 통합**했어요.
`오늘` 탭(상단 4탭 유지) 안의 **접이식 서랍 `#readingDrawer`** 로 들어가요. `Code.gs`·라이브 시트는 건드리지 않습니다.

## 책 목록 — `data/reading_books.json`
- 2026-12-29 새 대여 **18권** (1회차 · 반납일 미정)
  - 만화 8 (`comic`) · 동화 2 (`story`) · 그림책 8 (`picture`)
- `rounds: [{ id, name, rented, due }]` · `books: [{ id, round, type, title }]`
  - `id` = `rb01`~`rb18` · `type` = `picture | comic | story`
  - 회차·책을 추가하면 서랍과 엄마 페이지 요약(회차별 완독률)에 자동 반영

## 시트 동기화 키 (모두 접두사 `rd_` · `FLAG_PREFIXES` 등록 · `Code.gs` 무수정)
| 키 | 값 | 뜻 |
|---|---|---|
| `rd_<bookId>` | `"YYYY-MM-DD\|별점\|느낌칩"` | 「다 봤다」 1권 완독 기록 (별점 1~5, 느낌칩은 아래 5종 label) |
| `rd_seen_<YYYY-MM-DD>` | `"1"` | 「오늘 책 봤어요!」 하루 1회 체크 → **+5P · 🚶 산책권 +1** |
| `rd_other_<YYYYMMDD>_<n>` | `"YYYY-MM-DD\|책이름\|별점\|느낌칩"` (제목 필수 · 별점·칩 선택 · 옛 `날짜\|제목` 도 읽음) | 「📖 다른 책 봤어요!」 18권 밖 책 → 바로 +5P |
| `rd_today_<YYYY-MM-DD>` | `"1"` | v3.30 🚶 산책권 지급 기록 — 「오늘 책 봤어요!」 버튼으로만 하루 1장 (이전 `rd_seen_` 호환) |

- 날짜는 `normalizeDateStr` 로 정리 (`readingParseValue` / `readingFormatValue`).
- 느낌 칩 5종: `🔥 최고에요!` · `😂 꿀잼` · `🥹 따뜻해요` · `🥱 지루해요` · `😱 무서워요`
  - 어떤 느낌이든(솔직 평가 포함) **포인트·독서일 똑같이 인정**.

## 포인트 (`parent.html` 성취 탭 📚 독서통장 카드에서 조절)
| 설정 키 | 기본값 | 대상 |
|---|---|---|
| `cfg_rd_pts_seen` | 5P | 「오늘 책 봤어요!」 (하루 1회 · 🚶 산책권 +1 별도) |
| `cfg_rd_pts_pic` | 5P | 그림책 「다 봤다」 |
| `cfg_rd_pts_comic` | 5P | 만화 「다 봤다」 |
| `cfg_rd_pts_story` | 10P | 동화 「다 봤다」 |
| `cfg_rd_pts_other` | 5P | 📖 다른 책 봤어요! |
| `cfg_rd_cap` | 0 (무제한) | 하루 상한 — 날짜별 독서 포인트 합이 상한을 넘지 않음 |

- `calcPoints().reading` / `calcStudyXp()` 에 포함, `pointsLedger()` 에 `독서통장 · <책제목>` · `독서통장 · 오늘 책 봤어요!` · `독서통장 · 다른 책` 행으로 표시.
- `rd_seen_<날짜>` 는 `isPointTimestampKey`·`pointEventDateOfKey` 에 포함 (`ptts_rd_seen_<날짜>` 시각 기록).
- **4탭 올클리어(`isAllClearToday`) 필수 조건에는 미포함** (자율 활동).

## 🐱 고양이 키우기(고양이집 · `feat/cat-game` 통합 고양이 1마리) 연동 훅 — 공유 `[READING-START]` 블록 (`index.html` · `parent.html` 바이트 동일)
- `getReadingDaysCount(stateMap?)` — 독서한 서로 다른 날짜 수 (`rd_<bookId>` · `rd_seen_` · `rd_other_` 날짜 distinct)
- `hasReadToday(stateMap?)` — 오늘 독서 여부 (`rd_seen_<오늘>` 또는 오늘 날짜 `rd_*` 기록)
- `getWalkTicketFromReading(date, stateMap?)` — 그 날 「오늘 책 봤어요!」를 눌렀으면 `1` (🚶 산책권 +1), 아니면 `0`
- 인자 없이 부르면 이 기기 저장소(`readLocalFlags()` · `todayKey()`) 기준.
- 표시 배지: `📚 독서 N일째` (서랍 요약 `#rdDaysMini`, 서랍 본문 `#rdDaysBadge`, 엄마 페이지 요약)

### 🚶 산책권 사용 (고양이집 `index.html` CAT-GAME 블록)
- 오늘 산책(`cat_today` 의 `w`)을 이미 다녀왔어도, `getWalkTicketFromReading(오늘)` 이 `1` 이면 산책권으로 **한 번 더 산책**할 수 있어요 (하루 1장 · 날짜가 바뀌면 사라짐).
- 사용 기록은 `cat_wt_<YYYY-MM-DD>` (사용한 산책권 수 · `cat_` 접두사로 시트 동기화). 무료 산책을 아직 안 했으면 무료 산책을 먼저 쓰고 산책권은 남아요.
- 산책 버튼(`#catDock_walk`)은 아직 산책권이 남아 있으면 `산책권 N장`, 다 썼으면 `오늘 완료` 로 표시됩니다.

## UI 요약
- **아이 화면 (`index.html`)** — 오늘 탭 서랍 `#readingDrawer`
  - 완독 진행률 바 · 「오늘 책 봤어요!」 버튼(`#rdTodaySeenBtn`, +5P · 🚶 산책권 +1) · 「📖 다른 책 봤어요!」 버튼(`#rdOtherBtn`)
  - 회차별 완독률 + 책 목록: 안 읽은 책 `다 봤다 +5P`(+10P) 버튼 → 별점·느낌 칩 팝업 `#rdReadingModal`, 읽은 책은 느낌 칩 표시(눌러서 고치기·지우기)
  - 다른 책 팝업 `#rdOtherModal` (책 이름 선택 입력 → 바로 +5P)
- **엄마 페이지 (`parent.html`)** — 성취 탭 `#readingManageCard` + 맨 위 요약 `#quickReading`
  - 회차별 완독률 · 오늘 책 봤어요!/🚶 산책권 · 포인트 설정(`cfg_rd_pts_seen` 포함) · `😱 무서워요`·`🥱 지루해요` 모아 보기 · 📖 다른 책 목록

## v3.30 (2026-12-30) — 다 본 책 책장 · 오늘 책 봤어요! 상단 고정 · 다른 책 제목/별점

- **오늘 탭 순서 확정**: 오늘 할 일 → ❤️ 엄마 사랑해 · 💙 아빠 사랑해 → 📚 독서통장 → 이번 주 영어 리뷰 → 맨 아래 `영어 풀러 가기` · `연산도전! 풀러 가기`. 「줄글책 20분」·「만화책 20분」 버튼은 숨김(기존 적립 기록·포인트는 그대로).
- **접힌 상태에서도 「오늘 책 봤어요!」**: 서랍 헤더(`#readingDrawerSum`) 안 `#rdTodaySeenBtn` — 접힘/펼침과 무관하게 바로 누르고, 누르면 `rd_seen_<날짜>` + `rd_today_<날짜>` 를 함께 기록(취소하면 둘 다 삭제 → 산책권도 회수).
- **펼친 카드는 고정 높이 + 내부 스크롤**: `max-height: min(62vh, 560px)`(가로 `min(60vh, 460px)`), 헤더(제목·오늘 책 봤어요!·탭) 고정 / 본문(`#rdDrawerBody`)만 스크롤 → 아래 `완료한 과제 보기`·`오늘 전체 면제 요청`·`풀러가기` 와 겹침 0.
- **`📚 다 본 책 N권` 탭 = 🐱 고양이 책장**: `readingFinishedList()` = `rd_<bookId>` 완독 + `rd_other_*` 날짜순. 만화=주황 · 그림책=분홍 · 동화=민트 · 다른 책=보라 책등을 나무 선반에 꽂고, 맨 위 선반에 현재 고양이 스킨. 책등 탭 → 완독 날짜·제목·종류·별점·느낌 팝업. 🐱 고양이방 `📚 책장` 버튼도 같은 책장 오버레이.
- **다른 책 모달**: 제목 필수(비면 저장 안 됨) + 별점·느낌 칩 선택 → `rd_other_<YYYYMMDD>_<n> = "날짜|제목|별점|느낌"` · +5P 동일.
- **`parent.html`**: `📚 다 본 책 · 완독 날짜 (N권)` 목록 · 다른 책 목록에 제목·날짜·별점·느낌.

## v3.34 (2026-12-30) — 펼치기 버튼 · 다 본 책 맨 아래 정렬 · 스크롤 데드존 0 · 끝에서 본 창 체이닝

- **펼치기 전에도 보이는 `📚 독서통장` 버튼**: 헤더 첫 줄 `#rdSumRow` 를 최소 높이 44px · 파란 테두리/그림자 버튼 모양으로 만들고 오른쪽에 `#rdToggleChip`(접힘 `펼치기 ▾` · 펼침 `접기 ▴` 인디고/민트 칩). 「오늘 책 봤어요!」(`#rdTodaySeenBtn`, 44px) 와 나란히 보인다. 헤더 `#readingDrawerSum` 전체(`role=button`, `aria-expanded`, `aria-label="독서통장 펼치기/접기"`)가 넓은 터치 영역. 폭 400px 미만에서는 헤더 줄의 `📚 독서 N일째` 미니 배지를 숨겨 버튼이 겹치지 않게 함(본문 `#rdDaysBadge` 는 그대로). 탭 라벨 `📖 독서통장` / `📚 다 본 책 N권` 유지.
- **다 본 책 맨 아래 정렬 (`rdRoundSortedBooks(list, st)`)**: 회차 목록을 `미완독(원래 순서) → 완독(완독 날짜 오래된 순, 같으면 책 순서)` 로 정렬. `rd_<bookId>` 기록이 있는 책은 맨 아래로 내려가고, 방금 「다 봤다」 한 책(오늘 날짜)이 **맨 마지막 줄**이 된다. `saveReadingRecord()` → `render()` 즉시 재렌더. 공유 `READING` 블록은 바꾸지 않고 `index.html` 렌더 함수에서만 정렬.
- **스크롤 데드존 제거**: 이전에는 `.rd-drawer.open` 이 flex 컬럼이고 `.rd-drawer-body` 만 `overflow-y:auto`(overscroll-behavior:contain) · 헤더/탭은 그 밖 + `.rd-drawer` 가 `overflow:hidden` 이라 헤더·탭·여백·가장자리 위에서 휠/터치를 시작하면 아무것도 스크롤되지 않았다. → 펼친 카드 전체 `.rd-drawer.open` 이 유일한 스크롤 영역(`max-height: min(62vh,560px)` · 가로 `min(60vh,460px)` 유지), 상단 `head + tabs` 는 `.rd-topbar { position: sticky; top:0 }` 로 고정(불투명 배경). `overflow-y:auto` · `overscroll-behavior:auto` · `touch-action: pan-y` · `-webkit-overflow-scrolling: touch`.
- **끝에서 본 창으로 체이닝**: 내부 맨 끝(위/아래)에서 한 번 더 굴리거나 밀면 `#todayBoard`(본 창 스크롤)가 이어서 움직인다. 접힌 카드는 `overflow: clip`(스크롤 컨테이너 아님) → 접힌 독서통장 위를 밀어도 `#todayBoard` 가 그대로 스크롤.
- **재렌더 시 스크롤 위치 유지**: `render()` 가 같은 화면에서 `#readingDrawer.open` 의 `scrollTop` 을 보존.
- 검증: `390×844` · `1024×768` · `1280×720` 겹침 0px · `grid-auto-rows: max-content` 유지, 휠/터치 지점별 `scrollTop` 증가, 체이닝 확인 · `validate_html.py` · QuickJS 321 · Playwright 160 통과.


## v3.36 (2026-12-30) — 접힌 독서통장 3버튼 · 완독 산책권 +1

- **접힌 상태 3버튼(`#rdQuickRow`)**: `#rdTodaySeenBtn`(「오늘 책 봤어요!」 · +5P · 🚶 산책권 +1) + `#rdOpenListBtn`(「📖 독서통장 / 책 목록」 → `openReadingDrawerAt("list")`) + `#rdOpenShelfBtn`(「📚 다 본 책 / N권」 → `openReadingDrawerAt("shelf")`). 3열 그리드(`1.45fr 1fr 1fr`) · 버튼 최소 52px(44px+) · `390×844` · `1024×768` · `1280×720` 겹침 0 · 가로 넘침 0.
- **헤더 토글 분리**: `#rdSumRow` 가 `role=button` · `aria-expanded` · 클릭 토글(기존 `#readingDrawerSum` 은 버튼들을 감싸는 div). 펼친 상태에서는 `#rdOpenBar` 안 「오늘 책 봤어요!」 전체 폭(`rd-sum-cta`) + 기존 탭(`#rdTabList` / `#rdTabShelf`) 유지.
- **완독 산책권 +1 (공유 [READING] 블록)**: `readingWalkTicketsOn(stateMap, date)` = 「오늘 책 봤어요!」 1장(`rd_today_<날짜>`/`rd_seen_<날짜>`) + 그날 완독한 책 수(`rd_<bookId>` 날짜가 date) + 그날 다른 책 수(`rd_other_<YYYYMMDD>_*`). `getWalkTicketFromReading(date)` 가 이 수를 돌려준다.
  - 「다 봤다」 완독: 기존 포인트(만화·그림책 5P · 동화 10P) + 🚶 산책권 +1장. 「다른 책 봤어요!」: +5P + 🚶 산책권 +1장. 모달 안내·토스트에 `🚶 산책권 +1`.
  - 하루 총 산책 3회 상한(`cat_wt_<날짜> >= 3` 차단)은 그대로 유지 — 산책권이 3장이어도 무료 1회 포함 총 3회까지만 산책.
- `parent.html` 엄마 페이지 독서통장 안내 문구에도 완독 산책권 +1 반영(공유 `READING`·`TICKET` 블록 바이트 동일).
