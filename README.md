# Sean Board

맑은 하늘색 교실 자석 보드 스타일의 **한 화면 공부판** 웹앱입니다.
피클 앱 없이 아이 폰 · 엄마 폰의 브라우저에서 똑같이 쓸 수 있고, Google 스프레드시트와 선택적으로 동기화됩니다.

> **v3.47 (2027-01-01)** — 🐟 츄르 일일 횟수 제한 해제(가진 츄르가 있는 만큼 계속 주기):
> - **`catActChuru`**: `catCareHas("c")` 하루 1회 차단(`오늘은 이미 츄르를 줬어요 🐟 (하루 1개)`) 제거. 보유 츄르 `st.inv.churu > 0` 인 동안 몇 번이든 지급하며 1개씩 차감(`churuCount: 5 → 0`), `0` 이면 기존 `츄르가 없어요! 출석하면 하나씩 생겨요 🐟` 안내로 거부.
> - **하루 첫 1회만 일기·`catCareAdd("c")`** (v3.35 무한 돌봄과 같은 방식 · 이후에는 `catPick` 반응만) — 산책 행운 버프(`catBuffActive`)는 그날 `c` 가 남아 있는 한 하루 종일 유지. 도크 버튼 보조 문구는 보유 개수 `N개`/`없음`, 상단 칩 `츄르 N개` 그대로(제한 문구 없음).
> - **유지**: 츄르 스틱 애니메이션·소리·특별 애교 포즈·`catGoRugNow()` 복귀·`cat_inv` 동기화·출석 츄르 `+1`·v3.39~v3.46 기능. `index.html`만 변경 · `parent.html` 공유 13블록 바이트 동일 · `Code.gs`·`data/*`·`#priceCard`·라이브 시트 데이터 무변경.

> **v3.38 (2026-12-31)** — 📅 주간 시간표(오늘 탭 상단 카드 + 주간 시간표 모달 + 엄마 페이지 편집) · 👵 이모님페이계산_2026 읽기 전용 연동 · 🐱 고양이방 새 자리 4곳 · 🚶 산책권 칩 · 흰 번쩍임 제거:
> - **`data/schedules.json` 시드 3기간**: ① `1월 첫째 주`(2027-01-04~01-08 · 돌봄 없음 · 이모님 월·수·목 ON) ② `겨울방학`(2027-01-11~02-23 · 돌봄교실·방과후 A반·이모님 월~금 ON) ③ `새학기`(2027-03-02~ · 초안 · 이모님 기본 OFF). 기간 안(`start<=today<=end`)이면 그 기간, 아니면 가장 가까운 다가오는 기간을 `"다음 일정 미리보기"`로 보여 준다(오늘 2026-12-31 → 1/4(월)).
> - **시트 저장 구조 `cfg_sched_*`**: 부모페이지 「💾 시트에 저장」 → 압축 JSON(약 5.7KB)을 190자 조각으로 잘라 `cfg_sched_v=1` · `cfg_sched_n` · `cfg_sched_0..N` 로 `State` 에 저장(Apps Script `writeItems_` 의 값 200자 제한 안전 · 서로게이트 쌍 경계 보존). 앱은 `cfg_sched_*` 조각이 온전하면 시드보다 우선 사용하고, 하나라도 비거나 깨지면 시드로 폴백.
> - **👵 이모님페이계산_2026 읽기 전용 연동**: `sean-board` 시트 `State!A675:C675` 에 키 `cg_hours` + 수식 `=TEXTJOIN(";",TRUE,ARRAYFORMULA(TEXT(IMPORTRANGE("1Ut3vc…","설정!E5:F9"),"HH:MM")))` 한 줄 추가(기존 State 673키·다른 데이터 무변경 · `이모님페이계산_2026` 에는 쓰기 0). `doGet` 은 `State` 를 그대로 읽으므로 **Code.gs 수정·재배포 없이** `cg_hours` 가 앱에 전달된다. 지금은 시트에서 IMPORTRANGE 최초 1회 **"연결 허용"** 클릭 전이라 `#REF!` → 앱은 `data/schedules.json` 기본값(월 15:45 · 화·목·금 15:10 · 수 15:40 ~ 18:00) + 배지 **「연동 대기 · 기본값 표시」**; 클릭 후에는 `"15:45;18:00;15:10;…"` 를 읽어 배지 **「연동됨 · 이모님페이계산_2026」** 로 실시간 반영(재배포 불필요). `cg_hours` 는 플래그 키가 아니라 앱이 시트로 되쓰지 않는다.
> - **아이 화면 `오늘` 탭**: 맨 위 `📅 오늘 일정 · M/D(요일)` 한 줄 칩 카드(이모님 점선 노란 칩 + 일정 칩 + 하단 메모 한 줄 + `주간 시간표 ▸`). 탭하면 주간 시간표 모달 — 기간 전환 탭 · 오늘 요일 파랑 강조(금요일 분홍) · 이모님 점선 구역(`.sch-imo-zone`, 고유 클래스) · 돌봄/학교 배경 띠 · 일정 블록(겹침 시 레인 나눔) · 하단 공사/영어/이모님 요약 + 연동 배지. `390×844`·`360×740`·`1024×768`·`1280×720` 가로 넘침·겹침 0px.
> - **엄마 페이지 `일일학습관리` 탭 맨 위 📅 주간 시간표 관리 카드**(`span-2`): 기간 선택 pill(`1월 첫째 주 (2027-01-04 ~ 01-08)`) · `+ 새 기간 추가` · `🗑 이 기간 삭제` · 기간 이름/적용 기간/상단 메모 · 요일별(월~금) `👵 이모님 출근` ON/OFF 토글(시간은 `이모님페이계산_2026` 원본 읽기 전용 표시 + 연동 배지 — `15:45 ~ 18:00 · 집 출근`, 끝 시각이 일치하는 일정 이름은 `홀릭아트`·`소담피아노` 로) · 일정 추가/수정/삭제 모달(제목·짧은 이름·시작·종료·종류·색상·이모지·비고) · `💾 시트에 저장`. 보류 건 `#priceCard` 무변경.
> - **🐱 고양이방**: 새 자리 4곳 — `cave` 캣타워 동굴(웅크린 낮잠) · `shelf` 캣타워 2층 플랫폼 · `sunny` 창가 햇살 바닥 · `box` 택배 상자(`toy_box.webp` 방 소품 + 상자 안 웅크린 낮잠). `.cat-hit` 히트영역 7곳(포즈 없는 자리도 톡 이동) · 자유 이동 로테이션 9곳 · 체류시간. 상단 칩에 `🚶 산책권 N개`(남은 산책권 · 획득/소진 즉시 갱신 · 0이면 흐림). `.cat-hit:active` 하얀 배경 플래시 제거 + 고양이방 버튼·스팟 `-webkit-tap-highlight-color: transparent`.
> - `index.html` · `parent.html`(공유 13블록 바이트 동일) · `data/schedules.json`(신규) · `README.md` · `docs/cat-game-spec.md` · `Code.gs` 무변경 · 시트 `State` 675행 `cg_hours` 1줄만 추가(백업·전후 673키 diff 0) · QuickJS 215/215 + v3.37 회귀 735/735 · Playwright 92/92.

> **v3.37 (2026-12-30)** — 🍽️ 음식 8종·츄르·장난감 6종 AI 일러스트 교체 · 🏷️ 도감 첫 만남 날짜 근본 수정 · ⌨️ 인앱 한글 키보드를 독서통장 「다른 책」 제목에도:
> - **먹이 일러스트 8종**(코드 SVG 전부 제거): 사료 그릇 · 참치 캔 · 연어 캔 · 우유 볼 · 생선 비스킷 · 촉촉 닭가슴살 · 새우 트릿볼 · 캣그라스 화분(`assets/cat/bowl_*.webp`). `CAT_FOOD_META` + `catBowlSvg()` 가 `<img class="cat-bowl-img">` 만 반환, `catActFeed` 는 8종 중 하나를 골라 그 아이템 대사를 말풍선으로 보여 준다.
> - **츄르 일러스트**: 옛 `churu_icon.svg` 삭제 → `churu_stick.webp` 하나로 방 소품·도크 버튼·보유 칩 통일. 뜯은 팁이 입 옆(`fp.mouth`)에 닿도록 `transform-origin 92.6% 16.7%` + `scaleX(-1)`.
> - **장난감 6종 일러스트**: 방울공(격자 구멍으로 러그가 비침 · 통통 굴러가기) · 캣닙 물고기(톡톡 튕기기) · 택배 상자(들썩·기웃) 추가 → 놀아주기 8종(`yarn`·`feather`·`mouse`·`bell`·`fish`·`box`+레이저·숨바꼭질).
> - **도감 「첫 만남 날짜」**: `catPatFirstDate` 가 `catNormDayKey` 로 시트 Date 문자열(`"Wed Dec 30 2026 …"`)을 `2026-12-30` 으로 복구하고, v3.30 이전에 이미 발견된 무늬는 `catDexRecord` 가 자동 백필(`cat_gstart` → `cat_d_1` → 오늘). 라이브 시트 `cat_pdt_7`(콩이)=2026-12-30 1건만 보정(백업·2회 재조회 동일·다른 키 변경 0).
> - **⌨️ 인앱 한글 두벌식 키보드 공용화**: `imeCtxFor('name'|'rd')` 컨텍스트로 분리 — 독서통장 「다른 책 봤어요!」 책 이름 입력도 `readonly` + `#rdKb` 터치 키보드(최대 40자 · 완료=저장 · PC 물리 키보드 · 별점/칩 눌러도 입력 유지).
> - `index.html` · `assets/cat/*.webp` 12종 · `README.md` · `docs/cat-game-spec.md` · `Code.gs`·`data/*.json`·`parent.html`(공유 13블록 바이트 동일) 무변경 · QuickJS 735/735 · Playwright 128/128(v3.36 회귀 85/85).

> **v3.36 (2026-12-30)** — 🐱 고양이 일생 = 일주일(7일) · 쌍둥이 아기 고양이(비공개 10%) · ⌨️ 인앱 한글 두벌식 키보드 · 📚 독서통장 3버튼 · 완독 산책권 +1:
> - **일생 = 7일**: 1~2일 아기 → 3~4일 어린이 → 5~6일 어른 → 7일째 졸업(🎓 일기)·새 세대 1일째. 5일째~ 어른 산책에서 짝 만나기(여아 임신 2일 → 7일째 출산, 남아 입양 → 6~7일째 동거), 7일째 출석에 부모 이사·졸업 + 새 세대 시작. 신규 키 `cat_gstart`(세대 시작일 · MERGE 새 세대 교체 시 함께 override) · 기존 라이브 고양이(콩이 1일째)는 `cat_gstart` 자동 보정으로 그대로 이어감.
> - **쌍둥이 아기 고양이 (비공개 10% · 화면에 확률 숫자 없음)**: 새 세대(첫 고양이·출산·입양)마다 10% 확률. 이란성인데 6개 형질(털색·무늬·귀·꼬리·눈색·체형) 중 4~5개 동일 + 1~2개만 다름. `cat_cur = "pack1+pack2"` · 둘째 이름 `cat_name_<gen>b` · 가족 `cat_fam_<gen>b` · 도감·고유 조합(`catUniqueComboSet` 둘 다 집계) 2마리 개별 등록. 방에 2마리 나란히(겹침 0 · 잘림 0 · 서로 다른 깜빡임·아이돌 타이밍), 사료·장난감·돌봄·츄르·산책·출석은 1세트 공유. 이름 변경 모달은 첫째/둘째 탭으로 각각 수정. 검수 장면 `?preview=1&catdemo=twin`.
> - **인앱 한글 두벌식 키보드**: 안드로이드 전체화면/WebView 에서 OS 키보드가 안 뜨는 문제 해결 — 이름 모달에 터치 키보드 내장(초성·중성·종성 조합, 겹받침·도깨비불 분해, Shift 쌍자음·ㅒ/ㅖ, 한/영, 스페이스, ←, 완료, 🎲 랜덤 추천 유지). `<input readonly inputmode="none">` + PC 물리 키보드 두벌식 입력도 지원.
> - **독서통장 접힌 상태 3버튼**: `오늘 책 봤어요!` · `📖 독서통장`(책 목록 탭으로 펼침) · `📚 다 본 책 N권`(책탑 탭으로 펼침) — 모두 52px 터치 타깃(`#rdQuickRow` 3열 그리드), PC 겹침 0 유지. 헤더 토글은 `#rdSumRow`(role=button, aria-expanded).
> - **완독 시 산책권 +1**: 「다 봤다」·「다른 책 봤어요!」 완독마다 기존 포인트에 더해 🚶 산책권 +1장(`readingWalkTicketsOn` = 오늘 책 봤어요 1장 + 오늘 완독한 책 수). 하루 총 산책 3회 상한(`cat_wt_<날짜> >= 3`) 유지.
> - `index.html` · `parent.html`(공유 `READING`·`TICKET`·`MERGE` 블록 바이트 동일 + 엄마 페이지 안내 문구) · `README.md` · `docs/cat-game-spec.md` · `docs/reading-book.md` · `Code.gs`·`data/*.json` 무변경 · QuickJS 661/661 · Playwright 85/85(v3.35 회귀 42/42).

> **v3.35 (2026-12-30)** — 🐱 사료·장난감 동기화 버그 근본 수정 + 무한 돌봄(밥·놀아주기·쓰다듬기) · 산책 하루 3회 상한 · `applyRollover` 동기화 전 실행 차단 · 동화풍 장난감 3종:
> - **`mergeSyncState` 사료·장난감 소멸 버그**: 시트에 오늘 출석(`cat_att_<오늘>="1"`)이 찍힌 뒤 새로 산 사료·장난감 `1` 이 시트의 옛 `0`(`cat_inv`)으로 덮여 10P만 나가던 문제. 같은 세대(`cat_gen` 동일) 안에서는 사료·장난감 소유를 **OR(`Math.max`)** 로 병합하고, 새 세대(`cat_gen` 증가)로 넘어가면 이전 세대 `1|1` 을 되살리지 않고 새 세대 `cat_inv` 를 따른다. 중복 출석 방어(`cat_day`·출석 츄르 `+1`)는 그대로 — 츄르는 양쪽 출석 주장 시 `max`, 시트 출석 완료 시 시트 값.
> - **`cat_today` 돌봄 합집합(union)**: 같은 날짜면 글자 집합을 합쳐(remote `f` + pending `t` → `ft`) 밥주기·놀아주기·쓰다듬기·츄르·산책 기록이 원격 빈 값에 덮이지 않는다. 날짜가 다르면 더 늦은 날짜, 새 세대면 새 세대 값.
> - **무한 돌봄**: 밥주기·놀아주기·쓰다듬기의 하루 1회 차단 제거(사료·장난감 보유 확인은 유지 · 하루 첫 1회만 일기·`catCareAdd`, 연출·소리·반응은 매번). 도크 버튼은 항상 활성(`밥 주기`·`놀아주기`·`무료`). 출석 성장 `+1일`·출석 츄르 `+1`·츄르 하루 1개·무료 산책·포인트 지급 한도는 유지.
> - **산책 하루 총 3회 상한**: `cat_wt_<날짜>` = 오늘 총 산책 횟수(무료 포함, `mergeSyncState` 큰 값 유지). `>= 3` 이면 `"오늘은 산책 3번을 다 다녀왔어요! 내일 또 나가자 🐾"` 토스트로 차단, 버튼 보조 문구는 `오늘 X/3회`. 무료 1회 뒤 산책권 사용 가능(총 3회 안).
> - **`applyRollover` 가드**: 시트 동기화 완료(`sync.loaded === true`) 전에는 자동 이월 차감(`cpn_auto_*`·`ad_*`)을 기록하지 않는다(미리보기·로컬 전용 기기는 예외). 시트 로드 전에 건너뛴 정산은 다음 동기화에서 재시도(`bootDone`).
> - **`padj_` `"0"` 안전 제외**: 동기화 삭제 표식 `"0"` 은 합산 0 + 포인트 내역(`pointsLedger`)에서 0P `포인트 조정` 행을 만들지 않는다.
> - **동화풍 장난감 3종**: `assets/cat/toy_yarn.webp`(털실공 · 통통 바운스) · `toy_wand.webp`(깃털 낚싯대 · 살랑 흔들기) · `toy_mouse.webp`(생쥐 인형 · 휙휙 달리기 · `fx-mouse`). 이모지 장난감 제거 · 레이저·숨바꼭질 유지.
> - `index.html` · `parent.html`(공유 `MERGE`·`POINTS` 블록만 바이트 동일하게 갱신) · `assets/cat/toy_*.webp` · `README.md` · `docs/cat-game-spec.md` · `Code.gs`·`data/*.json` 무변경 · QuickJS 445/445 · Playwright 통과.

> **v3.34 (2026-12-30)** — 📚 독서통장 펼치기 버튼 · 다 본 책 맨 아래 정렬 · 스크롤 데드존 0(끝에서 본 창 체이닝) + 🐱 츄르 입 위치 보정:
> - **펼치기 전에도 보이는 `📚 독서통장` 버튼**: 헤더 첫 줄(`#rdSumRow`)을 최소 높이 **44px** 의 누르기 쉬운 버튼(파란 테두리·그림자 · `3/18권` · `펼치기 ▾`/`접기 ▴` 칩 `#rdToggleChip`)으로 — 「오늘 책 봤어요!」 버튼과 나란히 보이고 헤더 전체가 넓은 터치 영역(`role=button`). 탭 이름은 그대로 `📖 독서통장` / `📚 다 본 책 N권`.
> - **다 본 책은 맨 아래로**: 회차 책 목록을 `rdRoundSortedBooks()` 로 **미완독 책 위 · 완독(`rd_<id>`) 책 아래**(완독 날짜 오래된 순 → 방금 「다 봤다」 한 책이 **맨 마지막 줄**). 저장하면 즉시 재렌더. 공유 `READING` 블록 무변경.
> - **스크롤 데드존 제거**: 원인은 헤더·탭이 `.rd-drawer-body` 스크롤 밖에 있고 `.rd-drawer` 가 `overflow:hidden` 이라 제목·탭·여백·가장자리 위에서 휠·터치를 시작하면 아무것도 안 움직이던 것. → 펼친 카드 전체(`.rd-drawer.open`, `max-height` 유지)가 하나의 스크롤 영역, 상단은 `position: sticky` `.rd-topbar` 로 고정. `overscroll-behavior: auto` · `touch-action: pan-y` — 내부 맨 끝에서 한 번 더 굴리면/밀면 본 창(`#todayBoard`)으로 이어 스크롤. 접힌 카드는 `overflow: clip`(스크롤 컨테이너 아님) → 위에서 밀어도 바깥 스크롤.
> - **츄르 입 위치**: `catFxPropHtml` 츄르 좌표를 젖병과 같은 체형별 머즐(`fp.mouth`) 기반으로, 0크기 기준점에 츄르 뜯는 **팁(42.1% 19.7%)** 이 닿도록 CSS 고정 + 팁을 축으로 살랑(`cpChuruWiggle`). `CAT_ASSET_ASPECT` 의 옛 파일 크기 보정(`cat_adult_petite` 440/330 · `cat_adult_slim` 540/438) — 아기·어린이·어른 체형 5종 모두 입 바로 옆.
> - `index.html` 만 변경 · `Code.gs`·`data/*.json`·`parent.html`·공유 블록 무변경 · PC 가로 `1280×720` 겹침 0px · `validate_html.py` · QuickJS 321 · Playwright 160 통과.

> **v3.33 (2026-12-30)** — 🐱 고양이방 일러스트 손·동화풍 책탑 소품 · CC0 실제 고양이 음원 · 가구 터치 이동 · N일째 버그 수정:
> - **쓰다듬기 손 교체**: `assets/cat/pet_hand.svg` 제거 → `assets/cat/pet_hand.webp`(420×217 · 투명 WebP · 손 안쪽 흰 소매 커프스 유지 · 손가락 사이 빈틈만 투명). 포인터 드래그·하단 `쓰다듬기` 버튼에서 손이 좌우로 살랑살랑(`catPetStroke` rotate -10°~+5° · translateX ±9%), 고양이 **웃는 눈(`^ ^`)**·기울기 유지, 이모지 0.
> - **책탑 소품 교체**: `assets/cat/book_tower_prop.webp`(360×301 · 투명 WebP · 책 옆면 흰 페이지 유지) — 방 오른쪽 아래 러그 옆 바닥, 탭하면 기존 `북적북적 책탑` 모달 + 완독 권수 `N권` 배지.
> - **진짜 고양이 음원 (CC0 1.0 Public Domain)**: `assets/cat/audio/meow.mp3`(0.69초 · 6.1KB) · `assets/cat/audio/purr.mp3`(1.8초 · 14.9KB) — 출처 `"Cat Purr And Meow" by skymary`, https://sfxfree.com/sound/fs-412016-cat-purr-and-meow (야옹 1.93~2.62초 · 골골 0.08~1.88초 구간을 길이·음량 정규화). Web Audio 기계 합성음 제거, `catPlaySound()` 가 `Audio` 로 재생(`volume` 0.55~0.68 · 아기 `meowBaby` 는 `playbackRate 1.30`), 기본 소리 켬 · 🔊/🔇 토글 그대로. `hop`·`scratch` 의 로봇 비프음은 생략하고 시각 모션만.
> - **가구 톡 이동**: 투명 히트영역 `.cat-hit` 3곳(베이지 방석 · 왼쪽 창가 · 오른쪽 캣타워 기둥 · `z-index:1` 로 책탑 z2·상단 버튼 z2/z4보다 아래 → 겹침 0). 톡 누르면 즉시 `roam-walk` 후 `pose-cushion`·`pose-window`·`pose-tower`. 자동 랜덤 이동 체류 시간은 **4~9초**(점선 동선 0 유지).
> - **N일째 함께해요! 버그 수정**: Google Sheets 가 날짜 셀을 Date 로 바꿔 `cat_last` 가 `"Wed Dec 30 2026 00:00:00 GMT+0900 (Korean Standard Time)"` 처럼 돌아오면 `st.last === d` 비교가 깨져 같은 날 여러 번 `+1` 되던 문제 → `catNormDayKey()` 로 `YYYY-MM-DD` 정규화 + `catDayCapToday()`(현재 세대 출생일 이후 달력 일수 상한)로 부풀려진 `cat_day` 보정. `catGameTick()` 이 오늘 중복 틱에서 `cat_last`·`cat_day`·`cat_att_<오늘>` 을 스스로 복구.
> - `index.html` + `assets/cat/*` 만 변경 · `Code.gs`·`data/*.json`·`parent.html`·공유 블록 무변경 · `validate_html.py` · QuickJS 293 · Playwright 37 통과.

> **v3.32 (2026-12-30)** — 🐱 고양이방 생동감 포즈 · 방 안 자유 이동 · 일러스트 젖병 · 손+웨이브 쓰다듬기(이모지 0):
> - **정면 대기 생동감**: 숨쉬기(scaleY 호흡) · 2.5~5.5초마다 **눈 깜빡임**(감은 눈 오버레이 스킨) · **고개 살짝 좌/우 돌리기**(`cat_look` 포즈 에셋 · 성인 normal/petite, 나머지 체형·단계는 CSS 기울임) · 갸웃·기지개·폴짝·꼬리(3.6~6.4초 랜덤).
> - **방 안 자유 이동 (점선 동선 없음)**: 러그 중앙 ↔ **베이지 방석**(동그랗게 말려 낮잠 `cat_cushion` + zZ) ↔ **왼쪽 창가**(창틀 짚고 밖 구경 뒷모습 `cat_window` · 아기·어린이는 창틀 위에서) ↔ **오른쪽 캣타워 기둥**(앞발로 박박 스크래칭 `cat_scratch` + 작은 선 스크래치 3줄 · 박박 소리) ↔ **책탑 근처**. 좌우 반전 + 통통 걸음(`roam-walk`) + 1.1~2.4초 transition, 4~13초 머문 뒤 랜덤 이동. 하단 액션(사료·장난감·쓰다듬기·츄르·산책)이나 화면 터치 시 즉시 러그 복귀. 검수 훅 `state.catForceSpot` · `CatGame.forceSpot(id)` · `?catspot=`/`?catexpr=`.
> - **새 포즈 에셋 4종 (흰 털 베이스 + 마스크 · 실시간 털·무늬·눈 리컬러 유지)**: `cat_look` · `cat_cushion` · `cat_window` · `cat_scratch`(+`_m`) — `CAT_TABBY_GEO`·`CAT_TUXEDO_GEO`·`CAT_FACE_GEO`·`CAT_STARHEART_SPOTS` 개별 좌표 등록.
> - **아기 젖병 일러스트 교체**: clunky SVG 제거 → `assets/cat/bottle_baby.webp`(파스텔 크림·하늘색 · 짙은 갈색 외곽선 · 8KB) — 입 오른쪽 옆에 비스듬히 꽂혀 꼴깍꼴깍(`cpBottleSuck`), 눈·볼·표정 가리지 않음.
> - **쓰다듬기 (이모지 0)**: 떠다니는 하트·반짝이 이펙트 제거 → `assets/cat/pet_hand.svg`(따뜻한 손 + 양옆 웨이브 4줄)가 포인터를 따라 움직이고, 고양이는 **웃는 눈(`^ ^`)** 오버레이 + 포인터 쪽으로 기우는 lean + 골골. 하단 `쓰다듬기` 버튼도 같은 손+웨이브 스트로크. 말풍선도 이모지 없이 텍스트만(일기장 기록은 그대로).
> - **놀아주기 4종 역동화**: 털실공 굴리기 · 깃털 낚싯대 흔들기 · 레이저 포인트 · 숨바꼭질 + 고양이가 장난감 방향을 따라 **고개 좌우 회전**(`cat_look` 0.43초 간격으로 전환) · 폴짝/갸웃 모션.
> - `index.html` + `assets/cat/*` 만 변경 · `Code.gs`·`data/*.json`·공유 블록·`parent.html` 무변경 · `validate_html.py` · QuickJS 258 · Playwright 209 통과.

> **v3.30 (2026-12-30)** — 📚 오늘 탭 정리(줄글책·만화책 숨김 · 순서 확정 · 접힌 독서통장에서도 「오늘 책 봤어요!」) + 🐱 고양이 책장(다 본 책) · 🚶 산책권/츄르/성장 하루 1회 보장 + 태블릿 가로 레이아웃 · 무늬 8종 얼굴 보정 · 희귀 15% + 도감 첫 만남 날짜:
> - **오늘 탭 정리**: 「📖 줄글책 20분」·「📚 만화책 20분」 버튼 숨김(이미 적립된 `bonus_<날짜>_book/comic` 기록·포인트 계산은 그대로 보존 · UI 에서만 숨김) · 섹션 순서 **오늘 할 일 → ❤️ 엄마 사랑해·💙 아빠 사랑해 → 📚 독서통장 → 이번 주 영어 리뷰 → (맨 아래) 영어 풀러 가기·연산도전! 풀러 가기**.
> - **접힌 독서통장에서도 「오늘 책 봤어요!」 바로 노출**: 서랍 헤더 안에 `+5P · 🚶 산책권 +1` 버튼(`#rdTodaySeenBtn`)을 두고, 접힘/펼침과 무관하게 바로 누를 수 있어요(버튼 클릭은 접기/펼치기와 분리).
> - **펼친 독서통장 = 고정 높이 + 내부 스크롤 (겹침 0)**: `<details>` 대신 div 카드 — `max-height: min(62vh, 560px)`(가로 `min(60vh, 460px)`) 안에서 **헤더(제목·오늘 책 봤어요!·탭) 고정 + 본문만 스크롤**. PC `1280×720`·모바일 `390×844`·태블릿 `1024×768` 에서 `완료한 과제 보기`·`오늘 전체 면제 요청`·`사랑해`·`풀러가기` 와 **겹침 0px** (Playwright 바운딩박스 검사) · 가로모드 `#todayBoard` 그리드에 `grid-auto-rows: min-content` 를 더해 dense 배치가 아래 섹션을 파고들던 v3.27~29 문제도 함께 수정.
> - **📚 다 본 책 = 🐱 고양이 책장**: 18권 중 「다 봤다」 완료분 + 「📖 다른 책 봤어요!」 입력분을 **읽은 날짜순 컬러 책등**(만화 주황 · 그림책 분홍 · 동화 민트 · 다른 책 보라)으로 나무 선반에 꽂고, **맨 위 선반에 현재 키우는 우리 고양이(실제 스킨)** 가 올라앉아요. 책등을 탭하면 완독 날짜·전체 제목·종류·별점·느낌 칩 팝업(`#bsPopCard`). 진입 경로 2곳 — ① 독서통장 「📚 다 본 책 N권」 탭 ② 🐱 고양이방 안 **📚 책장** 버튼(같은 책장 오버레이 `#catBookModal`).
> - **📖 다른 책 봤어요!**: 책 이름(제목) **입력 필수** + 별점·느낌 칩 **선택** 모달 → 저장하면 `rd_other_<YYYYMMDD>_<n> = "YYYY-MM-DD|제목|별점|느낌"` (옛 값 `날짜|제목` 도 그대로 읽음 · 포인트는 +5P 동일).
> - **일일 지급 1회 보장 (긴급 수정)**: 성장 `+1일`·출석 츄르 `+1` 은 **시트 동기화(`sync.loaded`) 뒤에만** 그리고 **모든 기기 통틀어 하루 1회**(`cat_att_<YYYY-MM-DD>` + `cat_last` 이중 방어) · 무료 산책도 `cat_walk_<YYYY-MM-DD>` 로 하루 1회 · **산책권은 「오늘 책 봤어요!」 버튼으로만 하루 1장**(`rd_today_<YYYY-MM-DD>` · 이전 `rd_seen_` 호환 · 자동 지급 경로 제거) · 츄르 간식도 하루 1개 · 시트 미설정(로컬 전용) 기기는 기존처럼 이 기기 기준으로 동작 · `mergeSyncState` 가 날짜 잠금 키(OR)·`cat_day`/`cat_gen`/`cat_wn`(최신 큰 값)·`cat_wt_`(최신) 를 존중하고, 시트에 오늘 출석이 이미 있으면 이 기기의 옛 대기값(어제 상태)을 버려 **두 기기에서 열어도 하루 +1만**.
> - **태블릿 가로 레이아웃**: 왼쪽 고양이방은 **세로 꽉 + 원본 비율(756:1344)** 유지(`aspect-ratio`) · 오른쪽 `오늘의 돌봄`+일기장 패널이 **남은 가로 폭을 채움**(`flex: 1 1 0; min-width: 0`) · 고양이 크기·발 위치를 방 카드/배경 커버 스케일에 **px 비례 계산**해 러그 가운데 안착(몸통·다리 잘림 0), 상태 칩 3개·액션 버튼 5개 우측 잘림 0 — `1024×768`·`960×600`·`1280×800`·`1024×552` 검사.
> - **무늬(패턴) 얼굴 보정**: 에셋 8종별 눈 위치(`CAT_FACE_GEO`)를 기준으로 **점박이·표범·얼룩말**은 얼굴 구역(눈·코·입·수염 볼) 밖에만 자동 배치, **젖소·삼색**은 몸통에만 얼룩, **샴**은 몸통 배 중심 + 귀끝·얼굴 마스크·발끝·꼬리끝 포인트, **판다**는 실제 눈을 감싸는 패치, **여우**는 머즐·가슴·꼬리끝. `cat_adult_chubby`·`cat_adult_big` 마스크의 크림빛 비침(턱 아래·가슴 빕·발 접힘)도 정리. **v3.29 턱시도(`CAT_TUXEDO_GEO`)·v3.27 별·하트(`270de23`)는 그대로 유지**, 체형 단어 라벨 금지 유지.
> - **희귀 확률 가중치(비공개)**: 털색·무늬 각각 **일반 85 : 희귀 15**(이전엔 안 키운 180쌍 균등 → 털색 절반이 희귀) · 미발견 희귀 털색·무늬는 가중치 ×4 · 화면에 확률 숫자 표기 없음.
> - **도감 첫 만남 날짜**: 무늬가 처음 해금된 날을 `cat_pdt_<무늬번호>` = `"YYYY-MM-DD"` 로 저장(처음 한 번만) → 무늬 카드(`첫 만남 2026-12-30`)와 털색 팝업에 표시, 날짜가 없는 기존 발견분은 `—` 로 안전 표시.
> - **`parent.html`**: 독서통장 카드에 **📚 다 본 책 · 완독 날짜(N권)** 목록(날짜·제목·종류·별점·느낌) · 다른 책 목록에 제목·날짜·별점 표시.
> - 공유 블록 13종(`READING`·`MERGE` 포함) index == parent 바이트 동일 · `Code.gs`·`data/*.json` 변경 0 · 라이브 시트 쓰기 0 · Python `validate_html.py` · QuickJS 131 · Playwright 93 통과.

> **v3.7.9 (2026-12-26)** — 🎊 배지 획득 / 티어 업 즉시 축하 이펙트 + 🎯 배지 기준점(`cfg_badge_base` · 지금부터 0/13 새로 카운트) + 🛠 `parent.html` 진학 선택 버튼 토글·즉시 동기화 수정:
> - **🎊 배지 획득 / 티어 업 즉시 축하 이펙트 (아이 화면)**: `render()` 맨 앞 `checkNewBadges()` 가 `computeBadges` 결과를 이전 스냅샷과 비교해 ① 1회성 배지 신규 획득(`prev < 1 && earned`) ② 티어 배지 첫 달성(`prev === 0`) ③ 티어 업(`curr.tier > prev`, 예 `30 → 40`)을 감지하면 `celebrateBadges(list)` 가 바로 축하 팝업(`#badgeCelebrateModal`) + 꽃가루(`confettiBurst(40~45)` 재사용)를 띄워요.
> - **로컬 스냅샷만 — 시트 키 0개**: `seanboard_badge_seen_v1` = `{ badgeId: tierOrOne }` (1회성 획득=`1`, 티어 배지=`tier` 숫자, `0`=미보유) · `seanboard_badge_new_v1` = 도감을 열기 전까지 대기하는 배지 ID 배열(`openBadgeModal()` 에서 비움) · 둘 다 `FLAG_PREFIXES` 밖 로컬 전용(동기화 X · `seanboard_*` 로컬 키) · `?preview=1` 에서는 메모리 저장소(`MEM_STORE`)만 사용.
> - **첫 로드 폭탄 방지**: `seanboard_badge_seen_v1` 가 없을 때(최초 실행)는 지금 이미 달성한 배지들을 조용히 스냅샷만 저장하고 팝업·꽃가루 **0회** · `books.json` · `hanja.json` · `badges` 로드가 모두 끝나기 전(또는 시트 첫 로드 완료 전)에는 비교/저장 자체를 하지 않아요(`badgeSnapshotReady()`).
> - **축하 팝업/카드(`#badgeCelebrateModal`, z-index 220 최상단 · 탭하거나 `닫기` 클릭 시 닫힘)**: 신규 1개 = `🎉 새 배지 획득!` + 크게 튀어오르는 이모지 + 배지 이름 + 한 줄 축하(`desc`) · 티어 업 1개 = `⬆️ 배지 티어 업!` + 이모지 + 우측 하단 숫자 `이전 → 새 숫자`(`30 → 40`) + 배지 이름 · 2개 이상 동시 = `🎉 새 배지 N개 달성!` + 컴팩트 리스트(한 줄에 이모지 · 이름 · `NEW` / `tier N` / `30 → 40` 태그) · 버튼 `닫기` · `🏆 도감 보기`(바로 `openBadgeModal()` 오픈).
> - **상단 `🏆` 성배 아이콘 NEW 표시**: 미확인 새 배지가 있으면 `#badgeDexBtn` 에 `.has-new` 클래스 → `@keyframes trophyShake` 흔들림 2회 + 초미니 빨간 `N` 점(`#badgeDexNewDot`, `.badge-new-dot`) + `#badgeDexCount` 코랄 레드 강조 · 도감(`openBadgeModal()`)을 열면 대기열을 비우고 `.has-new` 해제, 새로 딴 배지 카드에만 `.is-new` 반짝 테두리 + `NEW` 태그(이번 모달 열람 동안만 · 닫으면 해제).
> - **`prefers-reduced-motion: reduce` 존중**: 흔들림 · 팝업 튀어오름 · 꽃가루(`confettiBurst` 호출 자체를 건너뜀) 애니메이션을 끄고 팝업 텍스트만 깔끔히 표시.
> - **🎯 배지 기준점 `cfg_badge_base` (지금부터 0/13 새로 카운트 · 신정님 요청 "배지는 모두 초기화 해주고 지금부터를 새로 카운트")**: 실제 공부 기록(`em_*` · `mgc_*` · `padj_att_*` · `draw_*` · `chk_eng_*` · 포인트 · 레벨)은 **삭제/변경 0** — 대신 기준점 시점의 배지별 raw 지표 스냅샷을 기존 `cfg_` prefix 키 **`cfg_badge_base`** 에 저장해 시트로 동기화해요. 값은 시트 안전 문자열(콜론 없음) `v1|YYYY-MM-DD|first_master=raw|first_allclear=raw|…` (13종 전부) · `computeBadges` 가 `count = Math.max(0, raw − baseRaw)` 로 계산(`badgeBaseParse` · `badgeRawValues` · `badgeBaseString` 공용 헬퍼) → 기준 직후 **13종 전부 0/13 잠김** · 기준점이 없으면 기존과 100% 동일(0 기준 전체 누적) · 로그인 연속(`login_streak_max`)도 같은 delta 방식 · `📚 윤선생 책 클리어` 목록도 기준점 이후 클리어한 책만(`baseVals.eng_books` 이후) 표시.
> - **기준점 변경과 축하 연동**: `cfg_badge_base` 로 배지가 줄어들면 `seanboard_badge_seen_v1` 스냅샷을 **조용히 동기화(팝업·꽃가루 0회)** → 그 뒤 1개라도 새로 달성하면 즉시 `🎊` 축하 팝업 + 꽃가루 + 🏆 NEW.
> - **`parent.html` 설정 탭 `🏅 배지 도감 카운트` 카드 (`#badgeResetCard`)**: **`🔄 배지 카운트 새로 시작`**(`#badgeResetBtn`) → 확인창 `"실제 공부 기록·포인트·레벨은 그대로 두고, 배지 도감만 지금부터 0/13으로 새로 셀까요?"` → 확인 시 `cfg_badge_base` 저장 + `syncNow(false)` + `render()` + 토스트 **`"배지 도감을 0/13으로 새로 시작했어요!"`** · 기준점이 있으면 **`기준일: YYYY-MM-DD`**(`#badgeBaseDateLine`) 표시 + **`기준점 해제 (전체 누적 보기)`**(`#badgeResetClearBtn`) 보조 버튼 · 요약 배지 줄(`#parentBadgeLine`)에도 `· 🔄 YYYY-MM-DD부터 새로 카운트` 표시.
> - **🛠 `parent.html` 진학 선택(`levelChoiceBtn`) 버그 수정**: 이미 선택된 버튼을 다시 누르면 해제(`""` 미선택 → `선택을 해제했어요! (미선택)` 토스트), 다른 버튼을 누르면 새 값 저장(`선택을 바꿨어요!`) + `syncNow(false)` 로 시트에 즉시 동기화(`lv_hs` · `lv_uni` · `lv_daycare` · `lv_kinder` · `lv_job` · `lv_tr`).
> - **📱 패드 가로모드 2컬럼 반응형 (순수 CSS `@media (min-width: 900px) and (orientation: landscape)` · 폰/세로 `<= 899px` 100% 무변경 · JS DOM 재배치 0)**: `index.html` — `.shell { max-width: 1120px }` · `오늘` 탭 `#todayBoard` 2컬럼 그리드(일일 체크리스트 왼쪽 · 보너스 칩 오른쪽 · 배너·영어 리뷰·하단 버튼은 `grid-column: 1 / -1` 전체폭) · 수학(연산·문장제·무한모드) `.board-card.gen-card` 그리드(문제·입력 왼쪽 · `.gen-canvas-wrap` 연습장 오른쪽 `min-height: min(72dvh, 560px)` 시원하게) · 도감·상점 모달 `max-width: 720px` (도감 카드 4열) · `parent.html` — `.wrap { max-width: 1120px }` · 탭 내부 카드 목록 `repeat(2, minmax(0, 1fr))` 2열 그리드(헤더·탭·`#parentQuickSummary` 는 전체폭).
> - 공유 블록 11종 바이트 동일(`TICKET` 에 v3.7.9 `cfg_badge_base` delta 포함 · index == parent) · `Code.gs` · `manifest.json` · `quotes.js` · `data/*.json` 변경 0 · `FLAG_PREFIXES` 변경 0 · light-mode only · 개인정보 추가 0.
>
> **v3.7.8 (2026-12-26)** — 🎟️ 4탭 올클리어 무료 뽑기권 (다음 뽑기 0P!) + 🏅 비밀 도감(클리어 배지) — 신정님 확정: "4탭완료시에 무료뽑기권 한장씩 주는거야. 다음 뽑기 기회에 30포 차감없이." / "어떤 배지? / 책 몇권 클리어?":: 오늘 · 영어 · 수학 · 한자 4탭을 모두 끝내면(`isAllClearToday(s, day)`) 그날 1회만 자동 지급 — `draw_ft_earn_<YYYY-MM-DD> = "1"` (하루 1회 · 같은 날 재호출 중복 0 · 과거 날짜 소급 없음). 이미 4탭 완료 상태로 앱을 열었어도 오늘 키가 없으면 1회 자동 지급하고 `🎉 4탭 올클리어! 🎟️ 무료 뽑기권 +1장!` 토스트가 떠요. `render()` 맨 앞 `ensureFreeDrawTicket()` 이 마지막 체크·정답·보너스 저장 직후마다 확인해요.
> - **🎟️ 4탭 올클리어 → 무료 뽑기권 1장 자동 지급**: 오늘 · 영어 · 수학 · 한자 4탭을 모두 끝내면(`isAllClearToday(s, day)`) 그날 1회만 자동 지급 — `draw_ft_earn_<YYYY-MM-DD> = "1"` (하루 1회 · 같은 날 재호출 중복 0 · 과거 날짜 소급 없음). 이미 4탭 완료 상태로 앱을 열었어도 오늘 키가 없으면 1회 자동 지급하고 `🎉 4탭 올클리어! 🎟️ 무료 뽑기권 +1장!` 토스트가 떠요. `render()` 맨 앞 `ensureFreeDrawTicket()` 이 마지막 체크·정답·보너스 저장 직후마다 확인해요.
> - **보유 수 = `max(0, earned − used)`** (`freeDrawTicketStats` · `freeDrawTickets` · `draw_ft_earn_*` 개수 − `draw_ft_use_*` 개수) — 동기화만으로 완벽 계산 · 새 prefix 없이 기존 안전 prefix `draw_` 그대로 사용(`FLAG_PREFIXES` 변경 0) · `parseDrawValue` 는 `draw_<날짜>` 만 읽어 `draw_ft_*` 와 충돌 0.
> - **뽑기 사용 — 보유 티켓 >= 1 이면 자동으로 무료(0P)**: `drawStatusV378` · `drawExecuteV378` · `drawApplyV378` (DRAW 공유 블록은 그대로 · 새 `[TICKET-START]` 공유 블록). 티켓 1장 소진 시 `-30P` `padj_drawcost_` 기록을 쓰지 않고 `draw_ft_use_<YYYY-MM-DD>_<n> = "1"` 만 기록 → 잔액 0P 여도 뽑기 가능 · 하루 1번 제한(`draw_<날짜>`)은 그대로 유지(오늘 이미 뽑았으면 내일 무료 1회!) · 당첨 확률은 기존 초달콤 그대로(`drawSpin` · `drawProbabilities` 재사용) · `+10P/+20P/+30P` · 상품 쿠폰(`cpn_`) 지급 동일.
> - **아이 화면 UI**: 상점 뽑기 카드(`#shopDrawCard`)에 보유 티켓 >= 1 이면 **`🎟️ 무료 뽑기권 N장 보유 · 다음 뽑기 0P!`** 배지(`#shopDrawTicketBadge`) + 버튼 **`무료로 뽑기! (🎟️ 1장 사용)`**, 확인창도 무료 전용 문구 · 스핀 모달 `🎟️ 무료 뽑기권 1장 사용!` · 결과 팝업 잔액 줄에 남은 티켓 표시. 오늘 탭 4탭 안내: 미완료면 기존 `#bonusHint` 옆에 **`🎟️ 4탭 올클리어하면 무료 뽑기권 +1장!`** (`#ticketBonusHint`), 완료면 **`✅ 4탭 올클리어! 🎟️ 무료 뽑기권 지급 완료`** 배너(`#allClearTicketBanner`).
> - **포인트 내역 통합 리스트**: `ledgerWithFreeDrawTickets` 가 `pointsLedger` 결과에 **`🎟️ 무료 뽑기권 +1장 (4탭 올클리어)`** · **`🎟️ 무료 뽑기권 사용 (0P)`** (amount 0) 행을 같은 시간순으로 합쳐요(상점 통합 내역 · 엄마 페이지 포인트 내역).
> - **🏅 비밀 도감 (클리어 배지 · 13종)**: 저장 키 0개 — 기존 상태 키(`em_*` · `chk_eng_*` · `mgc_*` · `padj_att_*` · `draw_*` · `draw_ft_*` · `BOOKS` · `HANJA_ITEMS`)만으로 실시간 자동 판정하는 순수 함수 `computeBadges(stateMap, ctx)` + `badgeContext(stateMap)`. 배지 정의·티어는 **`data/badges.json`** 하나로 관리(`applyBadgesData` → `BADGE_DEFS` · `BADGE_TIERS` · `BADGE_STEP_AFTER`)(이름·아이콘·힌트·설명·metric·kind 만 고치면 HTML 재배포 없이 반영 — 새 책·한자·리뷰 JSON 과 같은 방식). **1회성 배지 4종**(`🌟 첫 발걸음` · `🔥 올클리어 정복자` · `🎲 뽑기 도전자` · `🍡 럭키 당첨자`) + **누적 티어 배지 9종**(`📚 윤선생 책 클리어` · `⚔️ 영어 마스터` · `🔢 수학 연산 수행` · `🈶 한자 마스터` · `🔥 연속 출석 최대` · `📅 누적 출석` · `🎰 뽑기 누적` · `🍀 뽑기 이득` · `😅 뽑기 손해`).
> - **`data/badges.json` (신규 · 신정님 요청 — "이 배지같은것도 json으로 하면 어때? 매번 업데이트 귀찮..")**: `{ version, tiers: [1,3,5,…,500], stepAfter: 100, badges: [{ id, kind: "once"|"tier", metric, icon, name, hint, desc }] }` · 로더는 `books.json`·`hanja.json`·`reviews.json` 과 같은 패턴 — `applyBadgesData(obj)` (QuickJS 테스트도 JSON 그대로 주입) · `loadBadgesData(cb)` = `fetch('./data/badges.json?v=…', {cache:'no-cache'})` → 성공 시 `localStorage` 캐시 **`sean_cache_badges_v1`** → 실패 시 캐시 유지 · 캐시도 없으면 내장 **`BADGE_FALLBACK`**(같은 13종) → `index.html`·`parent.html` 둘 다 부팅 때 `loadBadgesData(cb)` 로드 · metric 은 `BADGE_METRICS`(master_any · allclear_once · draw_once · lucky_item · eng_books_cleared · eng_mastered · math_solved · hanja_mastered · login_streak_max · login_total · draw_total · draw_gain · draw_loss) 이름으로 지정. `tiers`·`stepAfter`·`name`·`icon` 을 JSON 에서 바꾸면 티어 시퀀스·배지 이름이 바로 바뀌어요(테스트로 `applyBadgesData` 오버라이드 검증).
> - **`data/levels.json` · `data/draw.json` 추가 분리 (신정님 요청 — "지금 말한거 빼면좋을것을 json으로 빼자")**: `books.json`·`hanja.json`·`reviews.json` 과 완전히 같은 로더 패턴 — `fetch` + `localStorage` 캐시(**`sean_cache_levels_v1`** · **`sean_cache_draw_v1`**) + 주입 함수(**`applyLevelsData`** · **`applyDrawData`**) + 내장 fallback(블록 안 초기값 그대로). `loadLevelsData(cb)` · `loadDrawData(cb)` 를 `index.html`·`parent.html` 둘 다 부팅 때 로드.
>   - **`data/levels.json`**: 성장 레벨 `tiers` 19단계(`LEVEL_TIERS` — 아기 → … → 은하 전설) + `choices`(`hs` 3 · `uni` 7 · `daycare` 3 · `kinder` 2 · `job` 11 — `LEVEL_HS_CHOICES` · `LEVEL_UNI_CHOICES` · `LEVEL_DAYCARE_CHOICES` · `LEVEL_KINDER_CHOICES` · `LEVEL_JOB_CHOICES`) 를 코드에서 무손실 추출 · `applyLevelsData` 가 `LEVEL_TIERS`(배열 in-place splice) · `LEVEL_*_CHOICES`(객체 in-place 교체)에 반영 → **LEVEL 공유 블록은 바이트 그대로(변경 0)**.
>   - **`data/draw.json`**: 초달콤 뽑기 확률표 `defaults`(`DRAW_DEFAULTS` — price 30 · max 1 · rich 250 · itemPct 20) · `base`(`DRAW_BASE` rich/mid/low miss 0 등) · `ptAmounts`(`DRAW_PT_AMOUNTS`) · `tierLabels`(`DRAW_TIER_LABELS`) · `ptFaces`(`DRAW_PT_FACES`) 를 무손실 추출 · `applyDrawData` 가 in-place 교체 → **DRAW 공유 블록은 바이트 그대로(변경 0)**.
>   - `data/books.json` · `data/hanja.json` · `data/reviews.json` 변경 0 · `data/badges.json` · `data/levels.json` · `data/draw.json` 3개만 신규 추가.
> - **누적 티어 `badgeTier(count)`**: 단계 `[1, 3, 5, 10, 15, 20, 30, 40, 50, 75, 100, 125, 150, 175, 200, 250, 300, 350, 400, 450, 500]` · 500 이후는 100단위 무한(600, 700, …) → `{ unlocked, tier, next, count }`. 배지 카드 **우측 하단 숫자 오버레이**(`tier`)로 현재 단계 표시 · 툴팁/클릭 상세에 **`현재 N · 다음 목표 M`**. 미달성(`count < 1`)은 `???` 실루엣 + 짧은 힌트만.
> - **`📚 윤선생 책 클리어` 클릭/탭 가능**: 배지 카드를 누르면 모달 안 상세 영역(`#badgeDetail`)에 100% 마스터 완료한 책 제목 리스트(`📚 책 이름 · done/total 마스터` · `#badgeBookList`)를 표시 — 클리어한 책이 0권이면 `아직 클리어한 책이 없어요! 첫 책에 도전해 봐요` + 가장 가까운 책 진행률 한 줄(`가장 가까운 책: … (N%)`). 책 제목·항목 수는 `BOOKS` 동적 기준(하드코딩 0).
> - **뽑기 이득/손해 판정 (`drawDayOutcomes`)**: 라운드별 실제 기록(`padj_drawcost_` · `padj_draw_` · `draw_ft_use_` · 상품 `cpn_`)이 있으면 per-round 정확 집계 · 단일 레거시 `draw_<날짜>` 만 있으면 그 `code` 와 기본 가격(`drawCfg.price`, 기본 30P)으로 1회 판정 · **이득 = 상품 당첨 또는 `pt > cost`** · **손해 = 상품 아님 && `pt < cost`** · 본전(`pt === cost`, 무료 티켓 miss `0=0`)은 둘 다 제외 · `draw_ft_*` 키는 `draw_<날짜>` 파서에서 제외(충돌 0).
> - **🏆 비밀 도감 진입 버튼 = 상단 헤더 `💌` 쪽지 아이콘 바로 오른쪽 성배 버튼(`#badgeDexBtn`)**: 아이콘 `🏆` + 획득 배지 수 초미니 숫자 배지(`#badgeDexCount`, 0개면 숫자 숨김) · 클릭하면 라이트 모드 모달(`#badgeModal` · 2열 그리드 `#badgeGrid` · 360px 가로 오버플로 0). `parent.html` 요약 카드에 **`🏅 획득 배지 N/13`** 한 줄(`#parentBadgeLine`) + **`🎟️ 보유 무료 뽑기권 N장`** 한 줄(`#parentFreeTicketLine`).
> - 공유 블록 11종(`POINTS·TASKS·ENGLISH·HANJA·GITAN·DIAMOND·ACHIEVE·MERGE·LEVEL·DRAW` + v3.7.8 `TICKET`) 바이트 동일 · 기존 공유 블록 10종은 v3.7.7 과 바이트 그대로(변경 0) · `Code.gs` · `manifest.json` · `quotes.js` 변경 0 · `data/books.json` · `data/hanja.json` · `data/reviews.json` 변경 0 · **신규 `data/badges.json` · `data/levels.json` · `data/draw.json` 3개 추가** · `FLAG_PREFIXES` 변경 0 · `calcPoints` 보존 · light-mode only · 개인정보 추가 0.
>
> **v3.7.7 (2026-12-26)** — 🧹 영어 리뷰 정리(진행 중만 펼침 · 완료는 접힘 · 기한 지난 완료 숨김) + 🈶 한자 Instant Mixed 같은 한자 연속 버그 수정:
> - **`오늘` 탭 영어 리뷰 목록 — 진행 중만 펼침 · 완료는 `✅ 완료된 리뷰 N개 보기 ▾` 접힘 보관**: `#engReviewList` 에는 미완료 항목만 바로 보이고(새 `C4` 4개 `~1/2까지`), 완료 항목은 `#engReviewDoneFold` (`<details>` · 기본 닫힘 · `state.engDoneFoldOpen` 유지) 안에서 다시 확인/해제 가능. 접힘에 보일 항목이 0개면 `#engReviewDoneFold` 자체를 렌더링하지 않아요. 진행 중 항목이 0개(전체 완료)면 기존처럼 카테고리 전체가 맨 아래 `✅ 완료한 과제 보기` 접힘으로 이동.
> - **완료 + 기한 지남(`done && due < today`)은 화면에서 자동 숨김 — `chk_eng_*` 키와 포인트(`calcPoints` · `engReviewDoneCount`)는 절대 삭제/변경하지 않아 포인트는 그대로 유지!** 미완료는 기한이 지나도 상단 진행 중 목록에 계속 표시(빨간 경고 유지). 화면 숨김은 표시 규칙일 뿐이라 `chk_eng_*` 시트 동기화·포인트 합산은 그대로예요.
> - **상단 배지**: `진행 중 4개 · 8/12 완료` (전체 완료면 `12/12 완료 ✓`) — 새 4개 남았고 지난 8개는 끝났다가 한눈에 보여요.
> - **`parent.html` 하드코딩 `ENG_REVIEW_TOTAL`(=8) 버그 수정**: 요약 줄이 `engReviewTotalCount()` 기준 `완료 8/12 · 남은 4개`로 정확히 표시되고, 기한 지난 완료가 숨겨져 있을 때만 `· 지난 완료 H개 숨김(포인트 유지)` 를 덧붙여요. 이번 주 영어 책 카드의 마감일 배지·진행 칩도 `진행 중 N개 · 완료 K/M` + 숨김 칩으로 통일.
> - **`parent.html` 영어 책 목록 — 100% 마스터 완료한 책 자동 접기**: 이번 주 책(`isWeek`) 또는 미완료 책만 위에 펼쳐 두고, 100% 마스터 완료한 책(이번 주 책 아님)은 `✅ 마스터 완료한 책 N권 보기 ▾` (`#parentBooksDoneFold` · `<details>` · 기본 닫힘 · `state.booksDoneOpen` 유지) 안으로 이동 — 펼쳐서 언제든 재확인·`이번 주 책으로 지정` 가능(`em_` 기록 100% 보존 · 완료한 책 0권이면 fold 미렌더링).
> - **영어 리뷰 마감일(`getEngReviewDue`) 우선순위**: `data/reviews.json` 미완료 항목에 개별 `due` 가 있으면 그중 가장 빠른 날짜를 우선 사용하고, 없을 때만 시트 `cfg_eng_due` → 기본값(`20270101`) 순서로 fallback (시트에 옛 `cfg_eng_due=20270101` 이 남아 있어도 8개 완료 + C4 4개 미완료 상태면 `D-7 · 1/2까지`로 정확히 표시). `parent.html` 설명 문구도 `영어 리뷰 마감일 (미완료 리뷰에 개별 due가 있으면 그 날짜 우선 · 없으면 여기 날짜)` 로 갱신.
> - **🈶 한자 Instant Mixed 버그 수정**: `buildHanjaMixedQueue()` 가 세 모드(`card` · `read` · `pick`)에 같은 `base` 배열을 공유해 같은 한자가 3번 연속(`犬 카드 → 犬 훈·음 → 犬 찾기`) 나오던 문제 → 모드별 독립 셔플(`shuffle(base.slice())`) + 직전 한자(`lastCharId`)와 같은 `id` 가 연달아 나오지 않게 스왑해 연속 동일 `id` 0건 보장.
> - **🈶 한자 카드 앞면 스포일러 제거 (`hanjaCardView` · 일반·무한모드 `hj_card` 공통)**: 앞면에는 급수/출처(`B-2집 5호`) + 큰 한자 + `눌러서 훈·음 보기`만, 예시 한자어(`예: 차도, 자전거, 자동차, 기차, 인력거`)·기억 힘트(`tip`)는 뒤집은 뒷면(`#hjCardBack`)에만 표시.
> - **한자 메뉴 상단 `← 섞어 풀기` 버튼 (`#hjMenuBackMixedBtn`)**: `한자 카드 ▾`로 메뉴에 들어가면 바로 돌아갈 수 있도록 메뉴 맨 위에 `← 섞어 풀기` 추가 (`hjClearAutoTimer()` + `startHanjaMixed()`).
> - **`parent.html` 맨 위 3줄 요약 미니 대시보드 (`#parentQuickSummary`)**: 헤더·탭 바로 아래 작은 카드에 ① 영어 리뷰: `진행 중 N개 (~M/D까지)` (모두 끝났으면 `✅ 완료!`) ② 한자: `마스터 done/total · 오늘 hjp/cap P` ③ 수학 숙제: `gt_done/gt_goal쪽 (~M/D까지)` (완료 시 `✅ 완주!`, 목표 없으면 `목표 없음`).
> - **🔥 무한모드(올클리어 열공 보너스) = 4탭(`오늘` · `영어` · `수학` · `한자`) 모두 완료 시 오픈**: `isAllClearToday(stateMap, today)` 에 `hanjaRemainingToday(s, day) === 0` 추가 (`cfg_hj_cap === 0`이면 자연 통과). 안내 문구도 `오늘 4탭(오늘 · 영어 · 수학 · 한자)을 모두 완료하면 🔥 무한모드가 열려요!` / `4탭 모두 완료하면 🔥 무한 보너스 타임!` 로 갱신(`3탭` 잔존 0).
> - **`parent.html` 밸런스 설정에 `한자 일일 상한(P)` 입력 칸 추가 (`cfg_hj_cap`, 기본 10)**: `cfg_e_cap` 바로 아래에 배치 · `saveBalanceSettings` 가 `cfg_hj_cap` 도 저장 → `hanjaDailyCap(st)` 에 바로 반영(예: `5` 로 바꾸면 하루 한자 상한 5P). `cfg_hj_cap`·`cfg_m_cap`·`cfg_e_cap`·`cfg_wp_max` 기본값(10/30/30/4)은 그대로 유지.
> - `apps-script/Code.gs` · `manifest.json` · `quotes.js` · `data/*.json` 변경 0 · 공유 블록 10종(`POINTS·TASKS·ENGLISH·HANJA·GITAN·DIAMOND·ACHIEVE·MERGE·LEVEL·DRAW`) 바이트 동일 · `FLAG_PREFIXES` 변경 0 · `calcPoints` 보존 · light-mode only · 개인정보 추가 0.
>
> **v3.7.6 (2026-12-26)** — 🈶 **한자 탭 = 영어 쌍둥이 (Instant Mixed · 한자 카드 2장당 +1P 콤보 · 정답 후 2300ms 자동 전환)** (사용자 요청: "한자 출제도 섞어서 영어처럼 해주고 / 읽기는 2개에 1포줘 / 영어랑 비슷하게해줘 / 영어랑 똑같이해줘 맞춘 후 자동넘어가는것도 구현해주고"):
> - **한자 탭 기본 진입 = Instant Mixed (`state.hjView = "mixed"`)**: `한자` 탭을 누르면 메뉴 없이 바로 **한자 카드 · 훈·음 맞추기 · 한자 찾기** 3종이 10자씩 골고루 섞여 시작(`buildHanjaMixedQueue` — 30문제: 카드 10 · 훈음 10 · 찾기 10 · 미마스터→복습 `hanjaTabPool` · 라운드 로빈 · 시작 모드는 랜덤).
> - **영어 `renderMixedTop` 쌍둥이 상단 바 `renderHanjaMixedTop`** — 같은 CSS(`mix-top` · `mix-top-left` · `mix-master` · `book-mode-pill` · `mix-mode-badge` · `mix-menu-btn` · `mix-combo`) 그대로 재사용: **`한자 마스터 N/10`** · **`⚡ 1회 통과` / `🔍 N회`** · 모드 배지 **`한자 카드 +1P(2개당)` / `훈·음 맞추기 +1P` / `한자 찾기 +1P`** · 오른쪽 위 **`한자 카드 ▾`**(`#hjMenuBtn`) → 기존 한자 메뉴(4모드 + 📦 한자 보따리 + 예정 士·己) · **`mix-combo` 배지 `+1P 콤보 0/2` / `1/2` / `2/2 팡! +1P!`**.
> - **한자 카드 읽기 = 2장당 +1P 콤보** — `hj_combo_2` · `hj_combo_2_day` · `hj_done_<날짜>_card_<id>` 로컬 전용 키(`FLAG_PREFIXES` 밖 · 시트 동기화 0 · 다음 날 자동 정리) · `hjp_<날짜>` 와 하루 상한 `cfg_hj_cap`(기본 10P) 공유 · **1.5초 보기 가드**(`state.hjCardShownAt`) + 연타 중복 채점 방지(`ackLocked`) · 카드 버튼 **`알겠어요! 다음 →`**(영어 단어 카드와 동일, 수동 진행) · 한자 메뉴 `🃏 한자 카드` 버튼에도 **`+1P(2개당)`** 배지. `훈·음 맞추기` · `한자 찾기` 퀴즈는 정답 1개 **+1P** 유지 · 무한모드 `hj_card` 는 기존 `bp_<날짜>` +1P(1.5초 가드) 유지.
> - **정답 후 `2300ms` 자동 다음 문제 (전 모드)**: `read` · `pick` · `mix` · `mixed` · 무한모드(`hj_read` · `hj_pick`)에서 **정답(`ok`)일 때만** 2.3초 뒤 자동 전환 · 버튼 **`다음 문제 → (잠시 후 자동)`** · 오답·패스는 자동 없음 · 수동 클릭 · 탭 이동 · 뷰 이동 · `← 나가기` 시 `hjClearAutoTimer()` 즉시 취소 · 문제 토큰 `hjQuestionToken()` 에 `hjSeq` 포함.
> - **10자 모두 마스터 복습 모드**: `🎉 10자 모두 마스터! 지금은 복습 모드로 계속 나와요`(`#hjMixReviewNote` · 메뉴 `#hanjaReviewNote`) + 한자 보따리(육서 4 - 형성) 원리 카드가 3자마다 1장 섞임(읽기 전용 · 점수/차감 없음 · 30자 + 보따리 10장).
> - `parent.html` · `apps-script/Code.gs` · `manifest.json` · `quotes.js` · `data/*.json` 변경 0 · 공유 블록 10종 바이트 동일 · `FLAG_PREFIXES` 변경 0 · light-mode only · 개인정보 추가 0.
>
> **v3.7.5 (2026-12-26)** — 📚 `Reading Trek C 4` 추가 · 🍬 뽑기 기계 **초달콤** · 🈶 **한자 탭(4탭)** + 한자 보따리 · 🗂 문제 데이터 JSON 분리 · ⭐ 포인트 내역 시간순 통합:
> - **📚 `Reading Trek C 4` (`rtc4` · Unit 7 · Mom Needs Help)**: 단어 16개(New Words) · 문장 9개(Sentence Fun 5 + Dictation 4) · 문법 7개(`needs to` · `need to` · `says` · `There is` · `is full of` · `put ... away` · `help`). `BOOK_IDS` 는 7권(`lsa1, lsa2, rtc1, rtc2, rtc3, rtc4, wt1`) · `DEFAULT_ENG_BOOK` 은 기존 `lsa2` 그대로(사용자 선택: 지금처럼 무한모드·전체에 자동 포함) · 엄마 `parent.html` 이번 주 영어 책 목록에서 선택 가능. 하드코딩 `6권` 문구는 `BOOKS.length + "권"`(7권)으로 정리.
> - **🍬 뽑기 기계 초달콤 (꽝 없음! 최소 +10P · 상품 기본 20%)**: `DRAW_DEFAULTS.itemPct` 7 → **20** · `DRAW_BASE` `rich: {miss:0, pt10:25, pt20:25, pt30:36, item:14}` / `mid: {miss:0, pt10:15, pt20:25, pt30:40, item:20}` / `low: {miss:0, pt10:10, pt20:20, pt30:40, item:30}` → rich/mid/low 모두 `꽝 0%` · 합계 `100.0%` · `pool.length === 0` 이면 상품 몫은 꽝에 흡수(fallback 유지). `drawSpinFaces` 는 `base.miss <= 0 && pool.length > 0` 일 때 스핀 페이스에서 `꽝` 을 빼고, 아이 화면 확률표는 0% 꽝 줄을 숨겨요. 시트에 `cfg_draw_item_pct` 저장값이 없어 코드 기본값만으로 라이브 적용(시트 쓰기 0).
> - **🈶 한자 탭 — 상단 4탭 `오늘 · 영어 · 수학 · 한자`** (`.nav-tabs` `repeat(4, minmax(0,1fr))` · 기존 `연산도전!` 탭 라벨은 `수학` 으로 짧게 → 360px + 120% 글자 가로 넘침 0).
>   - 데이터 `data/hanja.json` — 진도 완료 10자 (`犬·牛·羊·父·母·子·生·心·身·車`) · 이번 주 예정 2자(`士·己`, 퀴즈 제외 · 메뉴 하단 안내) · 📦 `HANJA_NOTES` 한자 보따리(`육서 4 - 형성(形聲)` + 예시 `江·河·住·聞` — 읽기 전용, 퀴즈/마스터 분모 10자에 미포함).
>   - 메뉴: **`한자 마스터 N / 10`** · **`오늘 한자 포인트 X / 10P`**(`cfg_hj_cap` 기본 10P) · 🃏 한자 카드(큰 한자 + 훈·음 + 예시 + 팁 · 1.5초 보기 가드 +1P) · ❓ 훈·음 맞추기 · 👀 한자 찾기 · 🔀 섞어 풀기 + **📦 한자 보따리** 버튼.
>   - 마스터는 영어와 같은 **`em_hj_<id>` · `cfg_em_goal`(1~5회 공통)** — `bumpMastery` · `dropMasteryOnce` · `pickLowestMasteryPool` 그대로 재사용. 정답 `+1P` → `hjp_<YYYY-MM-DD>`(FLAG_PREFIXES `"hjp_"` · `calcPoints` 포함 · `pointsLedger` "한자 퀴즈") · 정답 후 `2300ms` 자동 전환("(잠시 후 자동)") · 오답/패스 시 `-1점` · 미마스터 우선 → **10자 모두 마스터하면 `🎉 10자 모두 마스터! 지금은 복습 모드로 계속 나와요`** + 전체 10자 복습(낮은 점수 우선).
>   - **📦 한자 보따리**는 한자 카드 한 바퀴 끝에 1장 · 10자 모두 마스터한 복습 모드(cards·섞어 풀기)에서는 `3자마다 1장` 섞여 나와요 — 점수·마스터 차감 없는 알려 주는 카드.
>   - **🔥 무한모드 확장**: 7종 → **10종**(`hj_read` · `hj_pick` · `hj_card` 추가 · 같은 종류 2연속·같은 과목 3연속 금지 · 정답 시 `em_hj_` 마스터 +1 · 오답/패스 시 -1 · 보상은 기존 `bp_<날짜>` +1P).
> - **🗂 문제 데이터 JSON 분리 (`data/`)**: `data/books.json`(7권 — rtc4 포함, `defaultBook`) · `data/hanja.json`(items 10 · upcoming 2 · notes) · `data/reviews.json`(영어 리뷰 12 = 기존 8 + `chk_eng_rtc4_*` 4). `index.html`·`parent.html` 은 공유 로더(`applyBooksData` · `applyHanjaData` · `applyReviewsData` · `loadStudyData`)로 `fetch('./data/*.json?v=...', { cache: 'no-cache' })` → 성공 시 localStorage 캐시(`sean_cache_books_v1` · `sean_cache_hanja_v1` · `sean_cache_reviews_v1`) → 실패 시 캐시 사용 · 캐시도 없으면 `"문제 데이터를 다시 불러오고 있어요"` 재시도 버튼.
>   - **앞으로 새 책·유닛·한자·리뷰 추가는 `data/books.json` · `data/hanja.json` · `data/reviews.json` 만 수정하면 돼요 (HTML 재배포 · Apps Script 수정 불필요).**
>   - **영어 리뷰 마감 규칙**: 새 영어 리뷰를 추가할 때 **`added` = 추가일, `due` = 추가일 + 7일**로 항상 설정해요 (기존 8개 `added 2026-12-25 · due 2027-01-01` → 완료 8/12 유지 · 새 rtc4 4개 `added 2026-12-26 · due 2027-01-02`). 시트 `cfg_eng_due` 값이 없으면 미완료 리뷰의 가장 빠른 `due` 를 fallback 마감일로 쓰고, 미완료 항목 서브에 `~MM/DD까지` 를 표시해요.
> - **⭐ 포인트 내역 시간순 통합(사용·적립 한 리스트 + 더 보기)**: 아이 쿠폰 상점의 `"내 쿠폰 · 미루기 · 자동 차감"` · `"포인트 내역 (읽기 전용)"` 두 덩어리를 **`⭐ 포인트 내역 (사용 · 적립 시간순)`** 하나로 합쳤어요 — `pointsLedger` 정렬은 **날짜 내림차순 → 같은 날 `ts` 내림차순** · 쿠폰 행에 상태 배지(`요청됨 · 엄마 확인 대기` / `사용 완료` / `취소/환불`) · 엄마 확인 대기(`req`) 쿠폰이 있을 때만 상단 1줄 알림 · 처음엔 최신 **30건** + **`이전 내역 더 보기 (남은 N건)`** 버튼. `parent.html` 도 최신 200건 + `이전 내역 더 보기`.
> - `apps-script/Code.gs` · `manifest.json` · `quotes.js` 변경 0 · 공유 블록 10종(`POINTS·TASKS·ENGLISH·HANJA·GITAN·DIAMOND·ACHIEVE·MERGE·LEVEL·DRAW`) 바이트 동일 · light-mode only · 개인정보 추가 0.
>
> **v3.7.4 (2026-12-25)** — 🎓 무한모드 영어 정답 → `em_` 마스터 연결 + 오답/패스 마스터 -1 + 마스터 진도 반영 출제 (사용자 요청: "아 연결하자ㅜ 너무 자주 업데이트하네" · "무한모드도 진도랑 맞춰주고" · "다 마스터 하면 전체풀에서 나오게 해줘 틀린문제 있으면 마스터 1점 깎아서 낮은 점수 문제 위주로 내주고"):
> - **무한모드 정답 = `em_` 마스터 +1**: `if (inf)` 정답(`ok`) 4종(뜻 `quiz` · 스펠링 `spell` · 문장 순서 `sentence` · 문법 `gram`)에서 `bumpMastery(id)` 로 `em_<id>` +1 (일반 영어 탭과 동일 · 최대 5). 점수는 그대로 `bp_<날짜>` 만 +1P · `egp_`/`mgp_`/`wgp_`/`mgc_`/`wgc_`/`star_`/`eg_done_`/`wp_done_` 는 미터치 (별 스티커 `star_` 없음) · `card`/`wrong`/`pass`/`showAnswer` 는 마스터 +0.
> - **오답/패스 = `dropMastery(id)` 마스터 -1**: 영어 퀴즈 4종(`gram`·`quiz`·`spell`·`sent`)의 오답(`bad`)과 `패스`에서 `em_<id>` 를 1점 깎아요 (0 밑으로는 안 내려감 · `em=0` 이면 키 생성 X). 같은 문제 인스턴스에서는 여러 번 틀려도 딱 1번만 (`state.emDropped` · `dropMasteryOnce` · `prepareSpell/Quiz/Sentence/Grammar` 에서 리셋). 단어카드 `패스` 는 마스터 -1 없음. 영어 탭(일반·혼합)과 무한모드 모두 적용.
> - **마스터 진도 반영 출제 `pickLowestMasteryPool(arr)`**: 미마스터(`em_ < goal`) 먼저 → 전부 마스터되면 **전체 풀(복습)** 로 폴백 → 그 안에서 `em_` 가장 낮은 티어만 우선 출제 (`sortByMasteryAsc` · `infFilterPool` · `englishTabPool`). 무한모드 `pickNextInfiniteItem()` 의 `card`·`quiz`·`spell`·`sent`·`gram` 풀과 영어 탭 `startQuiz`·`startSpell`·`startSentence`·`startGrammar`·`startMixed`(`buildMixedQuestionsV374`) 모두 적용 · 바로 전과 같은 항목 반복 금지 가드 유지(풀이 1개면 그 항목 반복).
> - **영어 탭 dead-end 제거**: 6권(단어·문장·문법)을 전부 마스터해도 `영어` 탭 `startMixed`·`startQuiz`·`startSpell`·`startSentence`·`startGrammar` 이 막히지 않고 전체 풀 복습으로 계속 출제 (영어 30P · 올클리어 → 무한모드 가능). 전부 마스터한 상태에서는 메뉴 `#engReviewNote` · 혼합 상단 바 `#mixReviewNote` 에 **`🎉 6권 모두 마스터! 지금은 복습 모드로 계속 나와요`** 안내 표시 (단어/문장/문법 중 일부만 마스터면 그 항목만 안내).
> - `parent.html` · `apps-script/Code.gs` · `manifest.json` · `quotes.js` 변경 0 · 공유 블록 9종 바이트 동일 · `FLAG_PREFIXES` 변경 0 · light-mode only.
>
> **v3.7.3 (2026-12-25)** — ⏱ 수학(식 연산 · 문장제) 정답 후 자동 다음 문제 (사용자 요청: "수학문제도 정답 후 자동 전환돼야겠다..ㅋ" → "수학도 동일하게"):
> - 영어 자동 전환과 **똑같이 `2300ms`**: 정답(`ok`)을 맞히면 `state.mathAutoTimer` 타이머 하나만 유지(`clearMathAutoTimer()` · `scheduleMathAutoNext()`)하고 2.3초 뒤 다음 문제로 넘어가요 — 일반 `연산도전!` 탭 `식 연산` 정답 → `genNext()`, `문장제` 정답 → `wpNext()`, `무한모드`(`state.tab === "inf"`) `math`/`word` 정답 → `infNext()` (7종류 가방의 다음 섞인 문제로).
> - **정답(`ok`)일 때만**: 오답(`bad`) · `정답 보기`(`shown`) 는 타이머를 예약하지 않아요. 문제 토큰 `mathQuestionToken()`(탭 · `infSeq` · 종류 · 문제 key/text)과 `ok` 상태를 콜백에서 다시 확인해 문제가 바뀌었으면 조용히 취소.
> - **취소(이중 스킵 0)**: 수동 `다음 문제 →`(`genNext` · `wpNext` · `infNext`) · `← 나가기`(`infExit`) · 무한모드 시작(`startInfinite`) · 탭 이동(`renderTabs`) · 모드(`식 연산 | 문장제`) · 타입 · 난이도 전환 · 새 문제 열기 · 정답 보기 에서 `clearMathAutoTimer()` + 탭 이동에서는 `clearEngAutoTimer()` 도 함께 취소.
> - **안내 문구**: 정답 후 다음 버튼이 영어와 같은 **`다음 문제 → (잠시 후 자동)`** 로 표시되고, 바로 눌러도 즉시 다음 문제로 넘어가요.
> - `parent.html` · `apps-script/Code.gs` · `manifest.json` · `quotes.js` 변경 0 · 공유 블록 9종 바이트 동일 · `FLAG_PREFIXES` 변경 0 · light-mode only.
>
> **v3.7.2 (2026-12-25)** — 🔥 무한모드: 영어 + 수학 섞어 무한 출제 (사용자 요청: "영어랑 수학이랑 섞어서 막 나오라고 / 메인에서 바로 무한모드로 들어갈 수 있게 / 무한모드는 과목선택없이"):
> - **메인에서 바로 시작**: `오늘` 탭의 `#bonusTodayBar`(탭 바로 아래 · 스크롤 없이 보임)에 **`🔥 무한모드 시작 →`**(`startInfiniteBtn`) · 하루 1번 `🔥 올클리어! 열공 보너스 타임 OPEN!` 팝업에 **`🔥 무한모드 바로 시작!`**(`bonusOpenStartBtn`) · `영어`·`연산도전!` 탭의 `#bonusChip` 은 무한모드 진입 버튼 **`🔥 무한모드 · 오늘 +NP →`**.
> - **과목 선택 없음**: 누르면 중간 메뉴 없이 바로 첫 문제 — `#infiniteCard` 상단 바 컨트롤은 **`← 나가기` · 타입 배지(`🔥 무한모드 · 🔢 식 연산` 등) · `오늘 +NP`** 뿐 (`식 연산 | 문장제` 모드 스위처 · `+/−/×/÷` 타입 버튼 · `쉬움/보통/도전` 난이도 버튼 없음).
> - **7종류 가방 믹서 `pickNextInfiniteItem()`**: `card`(단어카드) · `quiz`(뜻) · `spell`(스펠링) · `sent`(문장 순서) · `gram`(문법) · `math`(식 연산) · `word`(문장제) — `INF_TYPES` 7종류 가방을 섞되 같은 종류 2연속·같은 과목(영어/수학) 3연속을 막아 영어와 수학이 자연스럽게 섞여 나와요. 바로 전 카드와 같은 단어 id 는 다시 안 나옴. `math` 는 종류(덧/뺄/곱/나눗셈/빈칸)·난이도(쉬움/보통/도전)를 매번 무작위로, normal 탭의 `mathType`/`mathLevel`/`mathMode` 설정은 그대로. `math`·`word` 모두 `#infiniteCard .gen-canvas-wrap` 연습장 `min-height: 300px`(`max-height: 700px` 에서 `280px`) · `#infiniteCard` 세로 스크롤.
> - **점수 = 1개마다 +1P · `bp_<날짜>` 만**: `recordBonusAll` · `tryBonusCard` · `recordEnglishBonusOnce` 를 그대로 재사용 (새 동기화 키 0) — 무한모드에서는 `egp_`/`mgp_`/`wgp_`/`mgc_`/`wgc_`/`em_`/`star_`/`eg_done_`/`wp_done_` 를 건드리지 않고 `bp_<YYYY-MM-DD>` 에만 +1P. 어뷰징 가드 유지: `isAllClearToday` 밖이면 0P(+ 가드 화면 `← 오늘로`) · 카드 1.5초 가드(빠르면 토스트 `천천히 1.5초 이상 보고 눌러요!` · 카드에 머무름) · 같은 카드 연속 0P · `wrong`/`pass`/`showAnswer` 0P · 문제 인스턴스당 1회. 영어 정답 후 2.3초 자동 다음은 무한모드 토큰(`engQuestionToken` `inf|...`)으로 동작하고 수동 `다음 문제 →` · `← 나가기` 시 즉시 취소.
> - 올클리어 전에는 `startInfiniteBtn` 숨김 + 기존 힌트 `3탭 모두 완료하면 🔥 무한 보너스 타임!` 유지 · `영어`·`연산도전!` 탭 정상 동작 그대로 · `parent.html` · `apps-script/Code.gs` · `manifest.json` 변경 0 · 공유 블록 9종 바이트 동일 · light-mode only.
>
> **v3.7.1 (2026-12-25)** — 🔥 열공 보너스 1문제당 1P + 📝 문장제 연습장 확대 (사용자 요청: "무한모드에서 1문제당 1포 주고 / 문장제에서 아래 연습장이 너무 작아"):
> - **🔥 올클리어 열공 보너스 타임 = 1개(1문제)마다 +1P**: `BONUS_ALL_EVERY` 를 `3` → **`1`** — 단어카드 1장(1.5초 이상 · 바로 전 보너스 카드와 다른 단어) · 영어 퀴즈 1문제(정답 `ok` · 문제 인스턴스당 1회) · 연산/문장제 1문제(정답 `ok` · 문제당 1회)를 마치면 **그 자리에서 바로 `bp_<날짜>` +1P** + `🔥 열공 보너스` 팝 + `bonusFlash = "pop"` (진행 카운터 `seanboard_bc_<날짜>` 는 `"0"` 유지 · 로컬 전용). 어뷰징 가드(`isAllClearToday` · 1.5초 · 같은 카드 연속 금지 · `wrong`/`pass`/`showAnswer` 0P)는 그대로.
> - **문구**: OPEN 팝업 `단어카드 · 영어 · 연산 1개마다 +1P 계속 벌 수 있어요!` · `오늘` 탭 슬림 바 `오늘 +NP · 1개마다 +1P` · `영어` · `연산도전!` 탭 칩 `🔥 보너스 +1P (오늘 +NP)` (받는 순간 `🔥 보너스 팡! +1P!`).
> - **📝 문장제 도전! 아래 연습장 확대**: `#wordMathCard` 에 `overflow-y: auto` (카드 안 세로 스크롤 · 캔버스는 `touch-action: none` 유지) · `#wordMathCard .gen-canvas-wrap` 을 `flex: 1 0 clamp(300px, 50dvh, 440px); min-height: 300px` 로 — `@media (max-height: 700px)` 에서도 `280px` 이상 유지(기존 `min-height: 0` 으로 찌그러지던 문제 수정) · `.wp-story` 패딩·줄간격을 살짝 조여 연습장에 공간 최대화 · 캔버스 DPR/좌표 스케일(`ResizeObserver` → `sizeGenCanvas`) 그대로 · `식 연산` 카드 변화 0.
> - `parent.html` · `apps-script/Code.gs` · `manifest.json` 변경 0 · 공유 블록 9종 바이트 동일 · 새 동기화 키 0 (`bp_` 그대로).
>
> **v3.7 (2026-12-25)** — 🌱 어린이집 · 유치원 · 사회인 직업 선택 (인생 성장 RPG 선택 확장):
> - **어린이집 선택 (`Lv.11~25`, `lv_daycare`)**: `🧸 혜림 어린이집`(hyerim) · `🧸 등촌 어린이집`(deungchon) · `🧸 행복한나무 어린이집`(haengbok) — 모달 **`어느 어린이집에 갈까?`** (그 구간에 있고 아직 안 골랐으면 자동으로). 표기 `Lv.11 · 🧸 혜림 어린이집 1단계`.
> - **유치원 선택 (`Lv.26~40`, `lv_kinder`)**: `🎒 인혜 유치원`(inhye) · `🔤 영어유치원`(english) — 모달 **`어느 유치원에 갈까?`**. 표기 `Lv.26 · 🎒 인혜 유치원 1단계` / `Lv.26 · 🔤 영어유치원 1단계`.
> - **사회인 직업 선택 (`Lv.351~430`, `lv_job`)** — 11개: `📸 사진가` · `🧑‍🏫 선생님` · `🎨 화가` · `🚓 경찰` · `🪖 군인` · `⚽ 축구선수` · `💊 약사` · `🩺 의사` · `🔬 과학자` · `💻 컴퓨터공학자` · `🚗 자동차개발자` — 모달 **`커서 어떤 직업을 가질까?`** (2열 그리드 `repeat(2, minmax(0, 1fr))` · `word-break: keep-all` · 모달 스크롤). 표기 `Lv.351 · ⚽ 축구선수 1단계` ~ `Lv.430 · … 80단계` → `Lv.431` 은 그대로 `🏆 사장님 1단계`!
> - **고르기 전엔 일반 티어명**: `🧸 어린이집 1단계` · `🎨 유치원 1단계` · `💼 사회인 1단계` (단계 표시 유지).
> - **스포일러 방지 100% 유지**: 성장 지도 모달은 이전과 똑같이 `🔒 다음 단계는 비밀! 레벨업하면 공개돼요!` — 도달 전에는 어린이집 이름·유치원 이름·직업 이름·선택지가 하나도 안 보임.
> - **선택 모달 재사용**: 기존 선택 모달(`levelChoiceModal`) UI 그대로 + `chooseLevelOption` 이 `lv_daycare`/`lv_kinder`/`lv_job` 저장. ✕ 로 닫으면 XP 바의 **`🧸 어린이집 선택하기` / `🎒 유치원 선택하기` / `💼 직업 선택하기`** 미니 버튼으로 다시 열기. `preview=1` 은 메모리에서만(저장 0).
> - **티어 경계 배너**: `🧸 어린이집 선택!` · `🎒 유치원 선택!` · `💼 직업 선택!`.
> - **`parent.html` → 🎮 인생 성장 레벨**: 선택 요약 `어린이집: … · 유치원: … · 직업: … · 고등학교: …`, `✏️ 진학 선택 바꾸기` 에 어린이집·유치원·직업 버튼 추가(엄마가 언제든 변경).
> - 동기화 키는 `lv_daycare` · `lv_kinder` · `lv_job` 뿐 (전부 영숫자 · `FLAG_PREFIXES` 의 `"lv_"` 그대로 → **`FLAG_PREFIXES` 변경 0 · `apps-script/Code.gs` 변경 0 · `manifest.json` 변경 0**) · 공유 블록 9종 바이트 동일.
>
> **v3.6 (2026-12-25)** — ⏭ 다음 과제 미리하기 (Next-Day Pre-Completion):
> - **열림 조건**: `오늘` 탭의 오늘 남은 과제 포인트가 0P (`todayRemainingPoints(s, today) === 0`) 일 때만 오늘 탭 아래에 접이식 **`⏭ 다음 과제 미리하기 · 12/28(월) (0/5)`** (다 끝내면 `(완료 ✓)`)이 나타나요. (자율 보너스 4종·영어 주간 리뷰·연산/영어 퀴즈 상한은 조건 아님)
> - **대상 날짜 `findNextTaskDay(s, today)`**: 오늘+1 ~ 오늘+7 중 '체크 과제(epic·hanja·guk·eng·커스텀 — 수학 제외)'가 일정에 있는 첫 날. 토·일처럼 수학 숙제만 있는 날은 건너뛰고(금요일 12/25 → 월요일 12/28), 수학 숙제 목표(`gt_goal`)의 마감일이면 그 날을 고릅니다.
> - **체크 항목 = 그 날 일정 그대로**: epic·hanja·guk·eng·커스텀 + **수학 숙제(`math`)는 `gt_goal` 이 살아 있고 남은 쪽이 있을 때만**. 미루기·면제·휴강 버튼 없음(체크만!).
> - **저장 키 = 새 키 0개**: 그 날짜의 기존 키 **`daily_<다음날>_<과제> = "1"`** 을 그대로 써요(`apps-script/Code.gs` 변경 0 · `FLAG_PREFIXES` 변경 0). 포인트·XP는 체크 즉시 1회만 지급되고, 그 날이 오면 이미 `완료 ✓`라 **이중 지급 0** — 해제하면 대칭으로 `-NP` 회수.
> - **수학 숙제 연결**: `math` 를 체크하면 `applyMathCheckOn(s, 다음날)` → `gt_done` + `gt_auto_<다음날>` 스냅샷(해제 시 `applyMathCheckOff` 로 대칭 복구). 오늘 목표·오늘 상자는 건드리지 않아요.
> - **미리하더라도 오늘 것은 그대로**: `todayRemainingPoints` · `isAllClearToday` · `🔥 열공 보너스 타임` · `box_<오늘>` 영향 0. `box_<다음날>` 은 미리 열리지 않음(오늘 날짜 상자만 `render()` 에서 굴려요).
> - **주간 다이아 공정성**: `weekQualifiedDays(s, ws, cutoffDay)` 의 오늘 cutoff 로 `calcDiamonds` · `reconcileDiamonds` 가 **오늘 이후 날짜의 미리 완료를 세지 않아요** — 같은 주의 다음 날을 미리 해도 그 날이 되어야 주간 N/5일에 잡히고, 다음 주 다이아도 미리 지급되지 않음.
> - **UI**: 접이식(기본 닫힘 · `state.preloadOpen`) · 파란-청록 틴트 + `⏭ 미리하기` 배지 · 각 줄 체크박스 + 제목 + `+NP` 칩 · 완료 줄 `미리 완료 ✓` · 체크 팝 `+NP! 미리하기 완료` · 부제 `체크하면 당일에 자동으로 완료돼요! (미리한 포인트 즉시 지급)`.
> - **`parent.html` → 요약/성취**: 오늘 이후 날짜에 미리 체크된 과제가 있으면 **`⏭ 미리 완료: N건`** 칩 표시 (`preloadFutureDoneCount(st, today)`).
> - `preview=1` 은 메모리에서만(저장·동기화 0) · 공유 블록 9종 바이트 동일 · `apps-script/Code.gs` · `manifest.json` 변경 0.
>
> **v3.5 (2026-12-25)** — 🔥 올클리어 열공 보너스 타임 (Infinite Bonus Point Mode):
> - **트리거 `isAllClearToday(stateMap, today)`**: 상단 3탭이 모두 `완료 ✓`(`0P 남음`)가 되면 — `todayRemainingPoints(s, today) === 0` · `englishRemainingToday(s, today) === 0` · `mathRemainingToday(s, today) === 0` (오늘 과제 전부 완료/면제/미룸/휴강 · 영어 상한 달성 · 식 연산+문장제 상한 달성 — 자율 보너스 4종·영어 리뷰는 조건 아님).
> - **하루 1번 OPEN 축하 팝업**: `🔥 올클리어! 열공 보너스 타임 OPEN!` · `단어카드 · 영어 · 연산 3개마다 +1P 계속 벌 수 있어요!` (`localStorage["seanboard_bonus_open_<날짜>"]` 로 하루 1번만 · 미리보기에서는 메모리 1회만).
> - **보너스 규칙 (무한 · 하루 상한 없음)**: 단어카드 + 영어 퀴즈(뜻/스펠링/문장/문법) + 연산(식/문장제) **유효한 완료 3개마다 +1P** *(v3.7.1부터 1개(1문제)마다 +1P)* — 공용 카운터 · 진행 mod 3 은 `localStorage["seanboard_bc_<날짜>"]` 로컬 저장(시트 쓰기 0).
>   - 동기화 키 **`bp_<YYYY-MM-DD>`** (정수 문자열, 예 `"5"`) · `FLAG_PREFIXES` 에 `"bp_"` 등록(index · parent) · `calcPoints()` `bonusAll` · `pointsLedger()` (`🔥 열공 보너스`, kind `bonus_all`) · `calcStudyXp()` 에 포함(순수 공부 노력 → 레벨 XP) · `apps-script/Code.gs` 변경 0.
>   - **어뷰징 가드**: `isAllClearToday` 가 true 인 동안에만 진행(올클리어 밖은 0) · 단어카드는 **1.5초 이상 본 카드**만(`state.cardShownAt`, 빠르면 토스트 `천천히 1.5초 이상 보고 눌러요!` · 0 진행) + **바로 전 보너스 카드와 같은 단어 금지**(`lastBonusCardId`) · 보너스 타임엔 이미 본 오늘 단어도 OK(보통 모드 `eg_done_` 중복 차단은 그대로) · 영어 퀴즈는 정답(`ok`)만·문제 인스턴스당 1회 · 연산/문장제는 정답(`ok`)만·`genCounted`/`wpCounted` 로 문제당 1회 · `wrong`/`pass`/`showAnswer` 는 0.
> - **UI**: `오늘` 탭 탭 아래 슬림 바 **`🔥 올클리어! 열공 보너스 타임`** (`오늘 +NP · 1개마다 +1P` — v3.7.1 이전에는 `오늘 +NP · 진행 Y/3`) · `영어` · `연산도전!` 탭 슬림 칩 **`🔥 보너스 +1P (오늘 +NP)`** (각오 1번 → `🔥 보너스 팡! +1P!` — v3.7.1 이전에는 `🔥 보너스 Y/3 (+1P)`) · 상단 탭은 그대로 **`완료 ✓`** (툴팁에 보너스 타임 진행 중 안내) · 올클리어 전엔 `오늘` 탭에 작은 안내 한 줄 `3탭 모두 완료하면 🔥 무한 보너스 타임!`.
> - **`parent.html` → 요약/성취**: `🔥 열공 보너스: +NP` 칩 (`bp_ > 0` 일 때) · `포인트 내역` 에 `🔥 열공 보너스 +NP` 자동 표시 · 공유 블록 9종 바이트 동일 유지.
>
> **v3.4.2 (2026-12-25)** — 🔢 연산 탭 잔여 포인트 표시 (엄마 요청: "근데 연산문제 안에는 여전히 총포인트ㅠㅠ / 잔여포인트 보여줘야할텐데.."):
> - 연산도전! 모드 버튼이 정적 `(30P)` / `(20P)` 대신 **오늘 남은 포인트** — `식 연산 (30P 남음)` → `식 연산 (28P 남음)` → `식 연산 (완료 ✓)` · `문장제 도전! (20P 남음)` → `문장제 도전! (15P 남음)` → `문장제 도전! (완료 ✓)` (`mgp_<날짜>` · `wgp_<날짜>` 기준 · 상한은 `mathDailyCap` / `wordProblemDailyCap` · 상한 초과 저장값도 0 아래로 안 내려감).
> - 카드 안 배지도 잔여 포인트로 통일 — 식 연산 `보통 · 정답 +2P (30P 남음)` (상한 도달 시 `완료 ✓`) · 문장제 `문장제 · 정답 +5P (20P 남음)` (상한 도달 시 `완료 ✓`).
> - `parent.html` · `apps-script/Code.gs` · `manifest.json` 변경 0 · 공유 블록 9종 바이트 동일 유지 · 연산/영어 퀴즈 뷰에 정적 `(30P)/(20P)/(50P)` 라벨 잔여 0.
>
> **v3.4.1 (2026-12-25)** — 🔒 아이 상점 뽑기 카드에서 구간명 숨기기 (엄마 요청: "많음 구간 보여주지 않아..."):
> - `index.html` 상점 뽑기 카드에서 **`많음/보통/적음` 구간명 · `구간` · `250P 이상`** 문구를 모두 숨김 — 확률 안내는 **`지금 적용되는 뽑기 확률이에요 (합계 100%)`**, 잔액은 **`지금 XXP`** 로만 표시 (`#shopDrawCard` 의 `data-draw-tier` 속성도 제거).
> - 실제 확률 계산 `drawProbabilities(st, ds.balance)` 과 **% 확률 표(합계 100%)** 는 그대로 정직하게 유지 · `parent.html` 3구간 표 · `250P` 기준 설정 · 공유 블록 · `apps-script/Code.gs` 변경 0.
>
> **v3.4 (2026-12-25)** — 🎰 하루 1번 동적 뽑기 기계 (가챠 쿠폰) + 표시 모드는 `standalone` 유지 (v3.4가 최우선):
> - **🎰 하루 1번 뽑기! (30P)** — `⭐ 쿠폰 상점` 모달의 `.shop-grid` 바로 위 아케이드 카드 (`.shop-grid`·`전체면제` 카드 위치는 그대로, 전체면제는 맨 아래):
>   - 가격 `cfg_draw_price`(기본 **30P**) · 하루 횟수 `cfg_draw_max`(기본 **1회**) · ON/OFF `cfg_draw_on` · 뽑기 직전 보유 포인트(`balanceBefore`) 기준 **3구간 자동 밸런스** (많음 기준 `cfg_draw_rich` 기본 250P):
>     * **많음 (`≥ 250P`)**: 💨 꽝 **45%** · 🍬 +10P 28% · ⭐ +20P 16% · ✨ +30P 7% · 🎁 상품 **4%**
>     * **보통 (`100~249P`)**: 💨 꽝 **35%** · +10P 28% · +20P 20% · +30P 10% · 🎁 상품 **7%** (`cfg_draw_item_pct` 로 수정 가능, 많음 = `itemPct×4/7` · 적음 = `itemPct×12/7`, 각 100% 상한 · 비상품은 비율 그대로 `100−상품%` 로 스케일)
>     * **적음 (`< 100P`)**: 💨 꽝 **20%** · +10P 25% · +20P 25% · +30P 18% · 🎁 상품 **12%**
>   - **상품 풀 자동 연동**: `COUPONS` 보상 쿠폰(`yt30` 80P · `game30` 100P) + ON 커스텀 쿠폰(`cfg_cc_*`, 예: 🍡 말랑꾹 10분 25P) 중 `price > 0` 전부 · 가중치 **`1 / (price × price)`** (비쌀수록 아주 드묾 — 말랑꾹 > 유튜브 > 게임) · ON 상품이 0개면 상품 몫을 꽝에 흡수.
>   - 접이식 **`📊 지금 뽑기 확률 보기`** = 지금 내 포인트에 실제 적용되는 확률 그대로(소수 1자리 최대잔여법 → 합계 정확히 100.0%) · 큰 **`🎰 뽑기 도전! (30P)`** 버튼 → 확인 → **2.2초 슬롯 스핀** → 결과 공개 팝업(꽝은 통통 튀는 `💨 아쉽다! 꽝! 내일 다시 도전!` · 당첨은 `🎉 +20P 당첨!` · 상품은 금·하늘 별 폭발 `👑 대박 당첨! 🍡 말랑꾹 10분 무료 쿠폰 1장!`).
>   - **기록(Sheets 안전 · `Code.gs` 변경 0 · `FLAG_PREFIXES` 에 `"draw_"` 등록)**: `draw_<YYYY-MM-DD> = "<count>|<code>|<label>"` (예: `1|miss|꽝` · `1|pt20|+20P` · `1|cc_mallang|말랑꾹 10분`, `:` 없음) · 참가비는 기존 `padj_` 로 `padj_drawcost_<YYYY-MM-DD>_<n> = "-30:<date>:하루 1번 뽑기 참여"` · 포인트 당첨은 `padj_draw_<YYYY-MM-DD>_<n> = "+20:<date>:하루 1번 뽑기 당첨"` (둘 다 `calcStudyXp()` 에서 자동 제외 → XP·레벨 영향 없음) · 상품 당첨은 **0P 요청 쿠폰** `cpn_<ts>_<rand> = "<id>:0:<date>:req"` 로 저장돼 `내 쿠폰` · 엄마 승인 대기 · 5분 쿠폰 요청 알림에 그대로 잡혀요.
>   - `preview=1` 미리보기에서는 메모리에서만 돌고 저장·동기화 0.
> - **`parent.html` → 설정 → `🎰 하루 1번 뽑기 설정` 카드**: ON/OFF 토글 · 가격 · 하루 횟수 · 포인트 많음 기준 · 보통 구간 상품 총확률(%) + 입력 즉시 갱신되는 **3구간 확률 표** (활성 쿠폰별 `많음 / 보통 / 적음` + 상품 합계 + 합계 100%).
> - **`parent.html` → 요약/성취**: 오늘 뽑기를 했으면 `🎰 오늘 뽑기: 1/1회 참여 · 결과 …` 한 줄 표시.
> - **📱 표시 모드 `standalone` 유지(엄마 요청)**: `manifest.json` `display` 를 `fullscreen` → **`standalone`** 으로 되돌림 — 주소줄만 숨기고 **안드로이드 시계/상태바는 그대로 보임** (Chrome 전체화면 API 는 시계바까지 숨겨서 사용하지 않아요).
> - 공유 블록 9종 바이트 동일 (`[DRAW-START]…[DRAW-END]` 추가) · `apps-script/Code.gs` 변경 0.
>
> **v3.3.2 (2026-12-25)** — 풀스크린 + 오늘 탭은 '과제만' + 영어 리뷰 +8P 버그 수정 (v3.3.2가 이전 버전):
> - **📱 풀스크린 웹앱**: `manifest.json` 의 `display` 를 `standalone` → **`fullscreen`** 으로 변경 — 안드로이드 Chrome 에서 웹앱을 **다시 설치**하면 상태표시줄·주소줄 없이 진짜 풀스크린으로 열려요.
> - **🔢 `오늘` 탭 남은 포인트 = 오늘 과제만**: `todayRemainingPoints()` 는 이제 **오늘 아직 안 한 과제(`daily`) 포인트만** 합산(완료·면제·미룸 `def_`·휴강 `eng_off_` 제외). 보너스 4종(줄글책·만화책·엄마/아빠 사랑해)과 영어 주간 리뷰 `+8P` 는 탭 숫자에서 빠졌어요(모든 과제를 끝내면 리뷰를 안 봤어도 **`완료 ✓`** · 보너스·리뷰 포인트 지급과 `오늘 최대` 표시·XP 계산은 그대로) · 탭 툴팁 `오늘 남은 과제 포인트 (보너스·영어 리뷰 별도)`.
> - 공유 블록 변경 0(바이트 동일 유지) · `parent.html` 변경 0 · `apps-script/Code.gs` 변경 0.
>
> **v3.3.1 (2026-12-25)** — P0 hotfix: 단어 카드 무한 포인트 수정 + 스펠링 힌트 감점 + 상단 탭 남은 포인트:
> - **🐛 단어 카드 무한 포인트 익스플로잇 수정 (P0)**: `awardEasy()` 가 당일 중복 방지 키 `eg_done_<날짜>_<mode>_<id>` 를 `readLocalFlags()` 에서 읽지 못하던 버그(`eg_done_` 는 시트 비동기화 로컬 키라 `FLAG_PREFIXES` 밖) → `st[engDoneKey(mode, itemId)] = storeGet(engDoneKey(mode, itemId))` 로 직접 읽어 `applyEasyCombo()` 에 전달. 이제 같은 날 같은 단어 카드·뜻 퀴즈는 **첫 1회만** 콤보 인정 (같은 카드 연타해도 `egp_` 0P · 새 단어 2개마다 정확히 +1P · `cfg_e_cap` 상한 유지). `FLAG_PREFIXES` 변경 0(시트 깨끗).
> - **🐛 `알겠어요! 다음 →` 가 실제로 다음 카드로 넘어가게 수정 (P0)**: `renderMixedCard()` 의 `ack()` 이 `render()` 대신 `mixedNext()` 호출 · 연타 가드(`ackLocked` + 현재 카드 확인)로 한 장은 한 번만 처리 · 콤보 +1P 면 `comboFlash = "pop"` 팡! 배지를 다음 카드에서 1.3초 잠깐 유지.
> - **혼합 뜻 퀴즈 콤보 표시**: `awardEasy()` 반환에 `easy` 플래그 추가 → `awardModePoint()` 가 혼합 퀴즈의 콤보 포인트(`engAward.pts` → 팡! 배지)와 이미 받음 안내를 정확히 표시.
> - **🎤 스펠링 힌트 감점 (엄마 공정 규칙)**: `state.spellHintCount` 를 `prepareSpell()` 에서 새 단어마다 0으로 초기화(**`다시 놓기` 는 유지** — 힌트 보고 다시 놓아도 복구 안 됨) · `힌트 1글자` 로 실제 드러난 글자만큼 증가 · 결과: **힌트 0개 `+cfg_e_spell`(기본 2P) · 반절 미만 힌트 `-1P` · 반절 이상 힌트 `-2P`** (`Math.max(0, base - penalty)`, 예: 5글자 1·2개 → +1P, 3개 → 0P · 4글자 1개 → +1P, 2개 → 0P). 감점으로 0P 가 되어도 `eg_done_` 기록(재도전 0P) · 피드백 `(힌트 2개 · -2P → 0P)` · 버튼 라벨 `힌트 1글자 (-1P)` → `힌트 1글자 (1개 · -1P)` / `(2개 · -2P)` 실시간 표시 · `spell` 정답 마스터리(`em_`)는 기존대로 유지.
> - **🔢 상단 탭 '남은 포인트'**: `오늘`/`영어`/`연산도전!` 탭의 정적 최대(`XXP`) 대신 **`XXP 남음`** (예: `35P 남음` · 0 이면 **`완료 ✓`**) 표시 — `todayRemainingPoints()` (루틴 체크·면제·미룸(`def_`)·휴강(`eng_off_`)·보너스 한도·영어 리뷰 반영) · `englishRemainingToday()` (`cfg_e_cap - egp_`) · `mathRemainingToday()` (`mathTabTotalPts - (mgp_ + wgp_)`).
> - **🔴 오늘 탭 바로가기 색 구분 + 바로 문제 풀기**: `영어 풀러 가기 →` 를 진한 빨강(`#C83232` · 흰 글씨 · `.btn-eng-red`)으로 → `연산도전! 풀러 가기 →`(민트)와 뚜렷이 구분. 누르면 모드 선택 화면이 아니라 **바로 혼합 영어**(`state.tab = "eng"; startMixed(false);` → `state.engView === "mixed"`)로 진입.
> - **🧮 수학 숙제 완주 팝업**: 제목 `이번 주 수학 숙제 완주!` → **`수학 숙제 완주!`** · `isWeekendMathGoal(gt)` 로 **목~월 주말 구간**(기간 2일 이상 · 시작 목/금/토/일 · 마감 토/일/월) 목표일 때만 팝업, 평일 1일 목표(월→화 등)는 소리·진행바만.
> - **⏱ 영어 정답 후 2.3초 자동 다음 문제**: 뜻 퀴즈·스펠링·문장 순서·문법 퀴즈(혼합/단독 모두)에서 **정답(`ok`)일 때만** 2300ms 뒤 자동으로 다음 문제(`mixedNext()` / `idx++`) · 버튼에 `다음 문제 → (잠시 후 자동)` 표시(눌러서 바로 넘길 수도 있음) · 오답(`bad`)·패스(`pass`)는 자동 넘김 없음. `state.engAutoTimer` 하나만 유지하고 수동 다음·패스·다시 놓기·탭 전환·뷰 전환·새 문제 로드에서 `clearEngAutoTimer()` + 문제 토큰 가드로 중복 스킵 방지.
> - **📌 영어 퀴즈 버튼 항상 보이게**: 긴 해설이 나와도 `다음 문제 →` 버튼 줄이 가려지지 않게 영어 퀴즈 카드(단어 카드·뜻 퀴즈·스펠링·문장·문법)에 `.eng-quiz-card` — 카드 본문은 스크롤, `.action-row` 는 **하단 고정(sticky)** + 카드 배경·구분선.
> - 공유 블록 변경 0(바이트 동일 유지) · `apps-script/Code.gs` 변경 0.
>
> **v3.3 (2026-12-25)** — 인생 성장 RPG 무한 레벨업 + K-입시 진학 선택 (v3.3이 최우선):
> - **XP = 순수 공부 노력**: 루틴(`daily_*`) · 독서(줄글책·만화책 보너스만) · 연산(`mgp_*`) · 문장제(`wgp_*`) · 영어 퀴즈(`egp_*`) · 영어 리뷰(`chk_eng_*`) · 행운 상자 활성(`box_*`, `|hold` 제외) + **주간 다이아 보너스 `dia_w_*` 1개당 +300 XP**. `padj_start`(시작 300P) · `padj_att_*`(출석) · 엄마/아빠 사랑해 · 쿠폰 사용(`cpn_*`)은 **XP에서 제외** → 쿠폰을 써도 레벨은 절대 내려가지 않아요. (새 동기화 키 0개 추가, `calcStudyXp(stateMap)` → `{ xp, studyPts, diaBonusXp, diaCount }`)
> - **레벨 곡선**: `step(lv) = 70 + (lv-1)×11` → `xpForLevel(lv) = 70·n + 11·n(n-1)/2` (n = lv-1). Lv.1 = 0 XP · Lv.10 = 1,026 XP (≈4일!) · Lv.70 = 30,636 · Lv.121 = 86,940 (≈1년!) · Lv.171 = 169,915 · Lv.1501 = 12,471,750 XP (수십 년!). `levelFromXp(xp)` 는 O(1) 이차방정식 역함수 — `xp = 50,000,000` 도 즉시(→ Lv.3010).
> - **19단계 누적 사다리** (`LEVEL_TIERS`, 표기 **`Lv.${lv} · ${emoji} ${tierName} ${stage}단계`**): `👶 아기`(1~10) → `🧸 어린이집`(11~25) → `🎨 유치원`(26~40) → `🏫 초등학교`(41~55) → **`🌟 영재초등학교`(56~70 · "🎊 영재초등학교로 전학 갔습니다!")** → `📚 중학교`(71~120) → **`고등학교 진학 선택`(121~170 · `lv_hs` = gifted 🔬 영재고 / sci 🧪 과학고 / lang 🌍 외고 · 미선택 표기 `🎓 고등학교 (선택 대기!)`)** → **`대학교 진학 선택 & 이스터에그`(171~205 · `lv_uni`)**: `🦅 서울대`(snu) = **삼수 당첨!** 171~178 `📚 재수생`("😅 아깝다! 1점 차 재수 당첨!") → 179~186 `📚 삼수생`("😅 아깝다! 한 번 더! 삼수 도전!") → 187~205 `🦅 서울대`("🎊 삼수 성공! 서울대 합격!"), `💙 연세대`(yonsei)·`🐯 고려대`(korea) = **재수 당첨!** 171~178 재수생 → 179~205 합격("🎊 재수 성공! 합격!"), `🐉 중앙대`(cau)·`🔴 서강대`(sogang)·`🦁 경희대`(khu)·`🌿 성균관대`(skku) = **🎉 현역 바로 합격!** → **`편입 도전`(206~240 · `lv_tr`)**: 서울대 미재학 시 서울대 편입 = `📚 편입 재수생`(206~213) → `🦅 서울대`(214~240 · "🎊 재수 끝에 서울대 편입 성공!"), 연세대/고려대 편입 = 🎉 바로 편입 성공!(또는 연고대는 `그대로 다니기` `stay`), `lv_uni==="snu"` 는 서울대 그대로 → `🎓 하버드 석사과정`(241~290 · "🎉 하버드 석사과정 입학!") → `👨‍🔬 하버드 박사과정`(291~350 · "🏅 하버드 박사과정 진입!") → `💼 사회인`(351~430) → `🏆 사장님`(431~530) → `👑 회장님`(531~650 · "🎊 그룹 회장님 취임!") → `🌏 세계 영웅`(651~800) → `🛸 우주 영웅`(801~980) → `🚀 우주 개척자`(981~1200) → `🌠 은하 영웅`(1201~1500) → **`🌌 은하 전설`(1501~∞ · 끝 없음!)**.
> - **오늘 탭 슬림 XP 바 (`#xpBarBtn`)**: `💎` 칩 바 바로 위(상단 헤더 아님!)에 `Lv.X · 👶 아기 X단계` + 골드·스카이블루 미니 진행 바 + `다음까지 N XP`. 누르면 **완전 비밀 성장 지도** 모달: `✓ 졸업 완료` 티어 + `📍 지금 여기! · N/M단계` 현재 티어 + **단 하나의 비밀 줄 `🔒 다음 단계는 비밀! 레벨업하면 공개돼요!`** — 앞으로 올 단계(바로 다음 티어까지!)는 이름·이모지·레벨 범위 전부 공개하지 않아요 (`어린이집`·`유치원`·`초등학교`·`영재초등학교`·`서울대`·`하버드`·`회장님`·`은하 전설` 모두 도달하기 전에는 절대 안 보임!) + `공부 적립 N XP + 다이아 보너스 N XP`. 엄마용 `parent.html` 미리보기에서만 전체 로드맵을 미리 볼 수 있어요.
> - **🎉 LEVEL UP! 팝업 + 별 폭죽**: `localStorage["seanboard_last_lv"]` 로 레벨 상승을 감지(첫 방문에는 조용히 기록만 → 기존 상태 팝업 스팸 없음 · 미리보기 제외) → 골드·스카이블루 별 48개 폭죽 + `🎉 LEVEL UP!` 팝업(티어 경계 배너: 영재초등학교 전학 · 하버드 석사/박사 · 회장님 취임 · 삼수/재수/편입 성공 등).
> - **진학 선택 모달**: `Lv.121`(`고등학교 어디로 진학할까?` 3버튼) · `Lv.171`(`어느 대학교에 가고 싶어?` 7버튼) · `Lv.206`(`편입 어디로 갈까?`) — 엄마 확인 대기 없이 바로 `lv_hs`/`lv_uni`/`lv_tr` 저장(동기화). ✕ 로 닫아도 XP 바 안 **`🎓 진학 선택하기`** 미니 버튼으로 다시 열 수 있어요.
> - **`parent.html` 📊 성취도 관리 → 🎮 인생 성장 레벨 카드**: 현재 `Lv.${lv} · ${emoji} ${tierName} ${stage}단계`, 선택한 고등학교/대학교/편입, `총 ${xp} XP`(공부 적립 + 다이아 보너스), 다음 레벨까지 진행 바 · 엄마만 보는 `🔮 다음 단계 미리보기` · `✏️ 진학 선택 바꾸기`(언제든 변경).
> - **동기화 키**: `lv_hs` · `lv_uni` · `lv_tr` 뿐(전부 영숫자 · Sheets 안전 · `FLAG_PREFIXES` 에 `"lv_"` 등록) · 공유 `LEVEL` 블록은 `index.html` · `parent.html` 바이트 동일 · `apps-script/Code.gs` 변경 0.
>
> **v3.2.1 (2026-12-25)** — 실기기 피드백 + 커스텀 쿠폰 (v3.2.1이 최우선):
> - **P0 hotfix**: `pointsLedger()` 에서 `lp`/`dp` 누락으로 `bonus_<날짜>_love`·`bonus_<날짜>_dad` 가 있는 순간 `ReferenceError` 로 엄마 페이지·상점 모달이 멈추던 문제 수정.
> - **보너스 4종 버튼 삐짐 수정**: `.bonus-row`/`.bonus-grid-4` 를 `repeat(2, minmax(0, 1fr))` 로, `.bonus-pill` 을 `min-width:0; width:100%; white-space:normal; text-align:center; word-break:keep-all; overflow-wrap:anywhere; line-height:1.22; padding:5px 6px; font-size:clamp(11.5px, 3.2vw, 13px)` 로 바꿔 좁은 안드로이드·큰 글씨에서도 카드 밖으로 넘치지 않아요. 완료 문구는 `오늘 완료!` → **`✓`**. 모든 `repeat(N, 1fr)` 그리드를 `minmax(0, 1fr)` 로 전수 점검.
> - **`⏭ 미루기` / `🎫 면제` / `😴 오늘은 없어요` 가 과제 카드 안쪽으로**: 체크박스·제목·`+XP` 는 `.chk-top`, 알약은 같은 둥근 카드 테두리 안 하단 점선(`border-top:1px dashed rgba(27,79,156,0.14)`) 줄에 배치. 알약 클릭은 `stopPropagation()` 으로 완료 체크를 건드리지 않아요.
> - **오늘 탭 바로가기 2열**: `[영어 풀러 가기 →]` · `[연산도전! 풀러 가기 →]` 나란히 배치.
> - **`✅ 완료한 과제 보기 (N)` 접이식**: 전체가 끝난 카테고리(`오늘 할 일` 전부 완료/면제/미룸/휴강 · `이번 주 영어 리뷰` 8/8 · `수학 숙제` 완주)는 맨 아래 접이식으로 자동 이동(기본 접힘 · `state.doneCatsOpen` 으로 열림 유지 · 펼치면 체크 해제 가능).
> - **`수학 숙제` 진행바 옆 `-` / `+` 초미니 버튼(24×24px)**: `gtStep(±1)` 로 1쪽 빼기·더하기 · `수학 숙제` 체크 ↔ `gt_done` 자동 연동(`gt_auto_<날짜>`)은 그대로 · 완주 시 🎉 팝업.
> - **커스텀 쿠폰 + 보상 쿠폰 규칙 (`parent.html` 설정 → 🎁 쿠폰 규칙 · 커스텀 쿠폰 관리)**: `cfg_cc_<id> = "<on|off>|<이모지>|<이름>|<가격>|<하루한도 0=무제한>|<연속 허용 0/1>|<해금 %>"` · `cfg_crule_<id> = "<하루한도>|<연속 허용 0/1>|<해금 %>"` (`yt30` 기본 `3|0|0`, `game30` 기본 `2|1|50`) · `couponGate()` 로 연속 요청 차단(`ytgate_<날짜>` · `ccgate_<날짜>_<id>`)과 과제 N% 해금(`need = Math.ceil(activeTotal × pct / 100)` · `all_skip` 승인일 예외)을 계산 · 잠금 문구 `과제 1개 더 하면 열려요!` / `과제 N% (X/Y) 하면 열려요!` · 커스텀 쿠폰 구매는 `cpn_<ts>_<rand> = "cc_<id>:<가격>:<날짜>:req"` 로 저장되어 엄마 승인/사용완료/취소·환불·원장·요청 알림이 그대로 동작.
> - **기본 커스텀 쿠폰 `🍡 말랑꾹 10분 · 25P`**: `cfg_cc_mallang = "on|🍡|말랑꾹 10분|25|0|1|0"` (하루 무제한 · 연속 요청 허용 · 언제든) 이 ⭐ 쿠폰 상점에 함께 보여요. 엄마가 편집/삭제해도 덮지 않으며, 삭제 시 `cfg_cc_mallang = "del"` 센티널로 남아 다시 생기지 않아요.
>
> **v3.2 (2026-12-25)** — v3.1 위에 올라간 밸런스·문장제·반짝이쪽지·게임쿠폰·UX 업데이트 (v3.2가 최우선):
> - **2배 추천 밸런스 (엄마 확인!)** — `cpnp_hanja_skip 60` · `cpnp_epic_skip 60`(1권) · `cpnp_eng_skip 200` → **미루기 30 / 30 / 100P · 면제 60 / 60 / 200P**. 저장된 `cpnp_*` 값은 **절대 덮지 않고**, 엄마 `설정`의 가격 칸에 `v3.2 추천: 60P (미루기 30P)` 배지 + 저장값이 다르면 배너·**1탭 `추천 밸런스 적용 (60·60·200)`** 버튼만 띄워요.
> - **Epic! 한 번에 1권씩 (순차 표시)** — 오늘 남은 Epic 칸 중 **첫 번째 미완료 칸만** `Epic! 영어책 1권 읽기 (1/3)` 로 위에 표시(내부 ID `epic1..epicN`·포인트·면제·이월 100% 유지). 체크/면제하면 아래 완료칸으로 내려가고 바로 `(2/3)`이 새로 등장! **에픽 미루기는 과목 자체 미루기 = 남은 권수와 무관하게 평탄(flat) `30P` 1회**(2권 남아도 30P · 1권 남아도 30P · 다 읽거나 면제되면 0P · 자정 자동 차감도 같은 30P). `epic_skip` 면제권은 60P 1권씩(하루 = 에픽 권수).
> - **`⏭ 미루기` / `🎫 면제` 초슬림 1줄 미니 알약** (`font-size:11px · min-height:24px · border-radius:999px · nowrap`) — 줄바꿈 없이 한 화면에 쏙.
> - **🎲 문장제 도전! 무한생성기 (연산도전! 탭 내부)** — 상단 `식 연산 (30P) | 문장제 도전! (20P)` 2버튼 전환 · 상단 탭 라벨 동적 **`연산도전! (50P)`** (`cfg_m_cap + cfg_wp_pts × cfg_wp_max`). 교재 원문 복사 0건 — 초등 2~3학년 **새 스토리 5템플릿**(곱셈 묶음 · 똑같이 나누기 · 두 단계 덧·뺄셈 · 거꾸로 계산 `□` · 돈 거스름돈/길이 비교) 무한 생성, 정답은 항상 정수 ≥ 0. `💡 식 힌트 보기`(0P · 식만, 답은 안 알려줌) · 정답 확인 · 큰 모눈 연습장 공유. `cfg_wp_pts 5` × `cfg_wp_max 4` = 하루 20P · `wgp_<날짜>`(누적 포인트, 원장 `문장제 도전!`) · `wgc_<날짜>` = `"s<푼수>c<맞힘>"`(Sheets 안전, `:` 없음) · `wp_done_<날짜>` 로 같은 문제 중복 채점 방지 · 상한 후 0P 자유 연습 · 엄마 성취도에 `문장제 도전! (최근 7일)` 정답률.
> - **행운 상자 확률 50 / 30 / 15 / 5** — `10P 50% · 20P 30% · 30P 15% · 50P 5%`(평균 18.0P) · 상점 문구 `10~50P` 표시.
> - **🎮 게임하기 30분 · 100P (`game30`)** — `cpnp_game30 100` · **하루 2회** · **오늘 할 일 절반 이상 실제 완료해야 열림**(`need = Math.ceil(activeTotal/2)`, 면제/미루기 제외, 전체 면제 승인일 예외). 미달 시 버튼 비활성 `할 일 절반(N개) 하면 열려요! (X/N)` · 카드에 `하루 2회 · 할 일 절반 이상 하면 열려요`.
> - **상점 정리** — `⭐ 쿠폰 상점`의 `.shop-grid`에는 보상 쿠폰 **`📺 유튜브 30분` · `🎮 게임하기 30분`** 만! 면제(`hanja_skip`/`epic_skip`/`eng_skip`)와 `내일로 미루기` 섹션은 상점에서 숨김(오늘 탭 과제 옆 알약으로 이동) · **`🌴 오늘 전체 면제` 카드는 상점 맨 아래(상점 그리드 아래·내 쿠폰 내역 위)**, 그리고 **오늘 탭 맨 아래**로 이동.
> - **💌 엄마 쪽지 반짝이 대박** — 안 읽은 쪽지/선물이 있으면 `💌 쪽지` 알약이 **골드–스카이블루 쉬머 + 살살 흔들림 + `✨ 새 쪽지 N!` 배지**로 빛나요. 새 쪽지/선물 팝업에서는 **봉투 팡! + 골드·스카이블루·흰색 별 + 살짝 핑크 하트 44개 컨페티** (`prefers-reduced-motion` 대응).
> - **`parent.html` 5탭 겹침 버그 수정** — sticky 탭 바를 **불투명 카드 배경(`#EAF3FF`) + `z-index:40`** 으로 바꿔 노란 미리보기 안내 박스 위에 겹쳐 보이던 문제 해결(좁은 모바일·넓은 데스크톱 모두 확인).
> - **수학 숙제 마감일 칩 선택기** — 아이 화면·엄마 화면 모두 `내일 (12/26 토)` · `모레 (12/27 일)` · `이번주/다음주 <요일>요일`(오늘 기준 +1~+7일) 7개 칩, 스마트 기본값(`smartGitanDue`)이 미리 선택됨 · `gt_goal` 형식 불변 · 엄마 화면에는 7일 이후용 `직접 날짜` details 폴백.
> - **수학 숙제 체크 ↔ 진행 자동 연동** — 아이 화면에서 오늘 `수학 숙제`를 체크하면 오늘 목표만큼 `gt_done` 이 자동으로 오르고(`gt_auto_<날짜>` 스냅샷), 해제하면 정확히 그만큼 되돌아가요. 마지막 쪽까지 채우면 🎉 축하 팝업, 해제 시 안전하게 롤백. **아이 화면 진행 카드의 `＋1쪽`/`−1` 버튼은 삭제**(진행바·`오늘 목표 M쪽`·`목표 바꾸기`만), 수동 ±1은 엄마 `진도관리`에만 유지. **여러 날에 걸친 숙제(주말 숙제 등 2일 이상)** 는 오늘 탭 `수학 숙제` 행 부제 아래에 **얇은 인라인 진행바(6px · `X/N쪽`)** 로 표시(하루짜리 내일 마감은 깔끔하게 생략).
> - **😴 윤선생 `오늘은 없어요` (`eng_off_<날짜> = "1"`, 동기화)** — 오늘 탭 윤선생 행에 `미루기`·`면제` 옆 슬림 알약 추가. 누르면 맨 아래 완료 섹션에 조용한 **`윤선생 패드수업 · 오늘은 수업 없음`** 줄 + `↩ 되돌리기` 로 표시되며 **0P** · 오늘 N/N · 올클리어/행운 상자 · 주간 다이아 · 자정 자동 차감 · 이월 · game30 해금 분모에서 모두 제외(휴강 처리). 엄마 페이지 최근 7일 표에는 **`휴강`** 으로 표시.
> - **행운 상자 회수/복구 (`box_<날짜> = "20" | "20|hold"`)** — 다 채워서 연 상자는 체크 하나라도 풀리면 `"20|hold"` 로 회수(포인트 −20P · 원장에서도 제외), 다시 다 채우면 **같은 금액 그대로 복구**(리롤 없음! `🎁 다시 다 채웠어요! 아까 뽑은 +20P 복구!` · `완료가 풀려서 행운 상자 +20P가 회수됐어요`). 과거 날짜의 기존 `"20"` 값은 그대로 +20P.
> - **💌 상단 헤더 편지함 버튼 (`headerMailBtn`)** — 모든 탭에서 엄마 쪽지함 열기. 안 읽은 쪽지/선물이 있으면 골드·스카이블루 쉬머 + 살살 흔들림 + 빨간 개수 배지. 오늘 탭의 중복 `💌 쪽지` 버튼은 제거. 하루 첫 접속 팝업은 `att_greet_<날짜>` 로 **하루 한 번만**, 쪽지가 없으면 **사자성어·좋은말만** 깔끔하게(쪽지함 버튼 없음), 있을 때만 봉투 팡 + `💌 엄마 쪽지 보기 · 새 쪽지 N!` · 미리보기에서는 안 뜸.
> - **출석 랜덤 포인트 `rollAttendancePts`** — 5P 25% · 10P 50%(중앙값) · 15P 15% · 20P 10% (평균 10.5P · 5~20P) · 첫 접속 팝업 `오늘 출석 행운 +NP! (5~20P)` · 기존 `padj_att_<날짜>` 가 있으면 그대로 두고 중복 지급 없음.
> - **휴대폰 글자 잘림 수정** — `.chk-title`/`.chk-sub`/`.shop-row-name`/`.ledger-name`/`.dia-chip`/`.bonus-pill` 의 `white-space: nowrap · text-overflow: ellipsis` 제거 → 좁은 360px 안드로이드에서도 뒷문장이 잘리지 않고 줄바꿈.
>
> **v3.1 (2026-12-25)** — 아래 v3 위에 올라간 통합 업데이트 (v3.1이 우선):
> - **과제 편집 (`parent.html` 진도관리 → `📋 과제 종류·수량·요일 편집`)**: 에픽 권수 `cfg_epic_count`(1/2/3, 기본 2) · 내장 과제 ON/OFF·이름 수정·요일 칩 `cfg_t_<id>` · 커스텀 과제 `+ 과제 추가` `cfg_ct_<id>`(on|제목|P|요일7|순서) · 꺼진 과제·쉬는 요일은 오늘 목록·N/N·이월·자정 자동 차감에서 제외.
> - **기본 요일**: Epic·한자·국어·윤선생 = **월~금만**, 수학 숙제(`math`) = **매일** → 주말엔 **이월된(미룬) 과제만** 풀면 돼요(주말 이월 행 자동 표시).
> - **기탄 제거 → `수학 숙제`**: 이름 통일(내부 키 `math`·`gt_goal`·`gt_done` 유지) · `7~10회`/`H-1`/`chk_math_*` 4칸 완전 삭제 · 스마트 기본 마감일(월·화·수→내일, 목→다음 월, 금 +3·토 +2·일 +1→다가오는 월) · 카드 위치 스마트(목표 없음/완료 → 맨 위 입력 카드, 진행 중 → 오늘 할 일 아래) · 수학 행 부제 `오늘 목표 M쪽 (X/N쪽 · 마감 MM/DD)`.
> - **주간 다이아 단순화**: 별도의 `wk_gitan_*` 주간 체크 삭제 — **그날 과제를 다 한 날 5일 이상(월~일)** → 💎 1개 (수학 숙제도 매일 과제에 포함). `4일 → 0`, `5일 → 1`, 같은 주 중복 지급 없음.
> - **과제 알약**: 오늘 탭의 미완료 한자·에픽·윤선생 행마다 `⏭ 미루기 NP` + `🎫 면제 NP` 알약 상시 표시(포인트 부족 시 비활성·안내, 면제 한도 소진 시 `오늘 사용함`).
> - **완료 과제 하단 자동 정렬**: 오늘 할 일·이번 주 영어 리뷰 모두 미완료가 위, 완료/면제/미룸이 아래(원래 순서 유지).
> - **🔊 영어 발음 TTS**: `speakEn()`(`window.speechSynthesis`, `en-US`, `rate 0.85`) — 단어 카드(앞·뒤), 뜻 퀴즈, 스펠링 블록(`🔊 듣기`), 문장 순서(조립 중·정답 후), 문법 퀴즈(정답/오답/패스 시 완성 문장 자동 재생). 미지원 기기에서는 버튼 숨김.
> - **영어 리뷰 마감 `cfg_eng_due`(기본 `20270101`, `"YYYYMMDD"` 숫자만)**: 8개 다 하면 `완료 ✓` / 5일 이상 남음 `D-7 · 1/1까지` / **D-4·D-3 주황 bold `⚠️ D-4 · 1/1까지`** / **D-2·D-1·D-0 빨강 `🔴 D-2 · 1/1까지`·`🔴 오늘 마감!`** / 지나면 진한 빨강 `🚨 D+N 지남!` — 제목과 미체크 항목 글자색까지 단계별 변경. 엄마 페이지에서 날짜 수정.
> - **매일 첫 접속 출석 `+cfg_att`(기본 10P) + 오늘의 한마디 365(`quotes.js`)**: `padj_att_<YYYY-MM-DD>` = `"+10:오늘 출석"` 하루 1회(기존 `padj_att_2026-12-25` 있으면 중복 지급 없음) · 첫 방문 팝업 `오늘도 힘내! 💪` / `출석 포인트 +10P` / 사자성어 120 · 속담 120 · 격언 125 = **365개**(중복 0, 사자성어 4자 한자 검증) · `att_greet_<날짜>` 로 하루 한 번만 · 오늘 탭 `💬 오늘의 한마디` 칩으로 언제든 다시 보기 · `PREVIEW`에서는 지급·팝업 없음.
> - **스크롤 위치 유지**: 체크/상태 갱신 시 `.board-card`·창 스크롤 유지, 탭 전환 시에만 맨 위로.
> - **영어 탭 아이 화면 정리**: 책 알약 선택줄 삭제 → 항상 전체 6권 `전체 마스터 X/Y` + `⚡ 1회 통과`/`🔍 N회 마스터` + 5모드 카드 · 영어 탭을 누르면 **바로 혼합 퀴즈**(card·quiz·spell·sent·gram, 책별 셔플 후 라운드 로빈으로 6권·5유형 고르게) · 단어 카드/뜻 퀴즈는 **콤보 2개에 +1P**(중복 단어 제외, `cfg_e_cap` 상한). 엄마 페이지 `📚 이번 주 영어 책` 카드는 6권 진행 그대로 유지.
> - **⭐ 아이콘 통일 (별 = 포인트)**: 상단 `🪙 → ⭐ 310`(탭하면 쿠폰 상점), 단어 카드 `별 찍기` 버튼·상단 단어 별 스티커 배지 제거(마스터 `em_*`가 기준, `star_*` 키는 보존) · **💎 = 주간 다이아** 2통화 체계.
> - **엄마 페이지 5서브탭**: `요약/성취`(📊 성취도 관리: 연속 달성, 올클리어 7/30일, 과목별 완료율 7/30일·요일 일정 반영, 영어 6권/유형별 마스터율, 연산 정답률, 다이아) · `진도관리`(수학 숙제 목표 입력·과제 편집·영어 책/마감일·영어 마스터) · `보상/쿠폰`(쿠폰 승인, 💌 응원 쪽지(포인트 0), 다이아/무한쇼핑권 실사용 지갑 `dia_sp_`, 보너스 4종, 포인트 조정, 원장) · `설정`(밸런스·한도·한자 시작) · `미리보기`.
> - **보너스 4종**: 📖 줄글책(기본 5회) · 📚 만화책(기본 1회) · ❤️ 엄마 사랑해(5P·2회) · 💙 아빠 사랑해(5P·2회) — 하루 최대 횟수 설정 가능.
> - **무한쇼핑권 지갑 `dia_sp_`**: 엄마가 실사용 금액·날짜·메모 기록(`"금액|YYYYMMDD|메모"`, 취소 `|cancel`) → `총 적립 · 사용 · 남은 잔액` 표시(아이 상점 모달에도 읽기 전용 내역). 예전 5개=1만원 교환은 `<details>`로 보관.
> - **🌴 오늘 전체 면제 (여행·아플 때, 기본 50P·하루 1회, 0P 가능)**: 아이가 요청 → 엄마 승인 시 오늘 모든 과제 면제 + 주간 다이아 인정 · 문구 `아플 때나 여행 갈 때 등 꼭 필요할 때만 누르세요` · 요청 중에는 자정 자동 차감 보류.
> - **유튜브 30분 게이트**: 1회 자유 → 이후 요청 사이에 과제 1개를 더 해야 열림(`ytgate_<날짜>` 스냅샷, 면제 과제 제외, 올클리어 시 3회 모두 가능).
> - **엄마 선물 팝업 / 💌 쪽지**: 포인트 (+)조정·다이아 (+)조정·쪽지(`note_<ts>_<rand>`, `"YYYYMMDD|메시지"`, ≤160자, 0P)가 아이 화면 첫 접속 팝업(`💌 엄마의 선물!`/`💌 엄마의 쪽지가 왔어요!`)과 `💌 쪽지`함에 표시(하루 첫 팝업은 `오늘도 힘내! 💪` 아래 → 선물 순서), 본 것은 `seen_gift_<key>` 로컬 기록.
> - **마이너스 포인트 경고/상계**: `cfg_neg_dia_step`(기본 500, 100 이상) — 잔여가 `-stepP` 이하가 되면 아이 화면 경고 칩(`⚠️ -500P 도달 시 💎 1개가 차감될 수 있어요`) · 엄마 페이지 `⚠️ 포인트 -500P 도달! (기준 -500P)` + `💎 1개 차감 & +500P 상계` 버튼(`dia_adj_` -1 + `padj_` +500 이중 기록). 자동 차감 아님.
> - **행운 상자 문구 동적**: `오늘 루틴 N/N 완료 · 탭해서 닫기` (과제 수·주말에 맞춰 자동).
>
> *(아래 v3 이하 설명은 역사 기록이며, v3.1에서 바뀐 부분은 위 v3.1 섹션을 우선합니다.)*

> **v3 (2026-12-25)** — 윤선생 완료 교재 **6권**을 모두 담았습니다: `lsa1` Listening & Speaking Trek A 1 (Unit 1~2) · **`lsa2` Listening & Speaking Trek A 2 (Unit 3~4, 기본 이번 주 책)** · `rtc1` Reading Trek C 1 (Unit 1~2) · `rtc2` Reading Trek C 2 (Unit 3~4) · `rtc3` Reading Trek C 3 (Unit 5~6) · `wt1` Writing Trek 1 (Unit 1~4). 「1주 1권」 주간 책 전환(`eng_book`) · 책별 마스터 진행 · **문법 퀴즈(틀리면 친절 설명 💡)** · `cfg_em_goal`(기본 1회 = ⚡ 빠른 복습 / 3회 = 🔍 꼼꼼 모드) · **에픽 1권씩 면제(`epic_skip` 30P · 하루 2회 · 1권 미루기 15P)** · 수학 숙제 완주 시 `wk_gitan` 자동 완료.

- **오늘 탭** — 서브탭 없이 **스크롤되는 한 장의 보드**에 3개 섹션을 위에서 아래로: ① 오늘 할 일 6가지(매일 자정 새로 시작) + 자율 독서 보너스 ② 이번 주 영어 리뷰 8개(개당 +1P, 주간 안에 천천히) ③ 수학 숙제 1장씩 체크(7~10회 4장). 상단 헤더와 메인 탭 3개(`오늘 | 영어 | 연산도전!`)는 고정이고 페이지 전체는 여전히 100dvh 스크롤 없음(보드 안만 스크롤).
  - 루틴마다 **다음 목표**가 자동으로 표시됩니다:
    - 수학 숙제(루틴 `math`, 라벨 `수학 숙제 · 1페이지씩`): `다음 목표: 7회 (남은 4장: 7회·8회·9회·10회)` → 다 끝나면 `7~10회 4장 모두 완료!` · 하단 `수학 숙제 (1장씩 체크)` 4칸은 진도 기록(`chk_math_*`, 포인트 없음 → 루틴 완료 포인트와 이중 지급 없음)
    - 윤선생 패드수업(루틴 `eng`): `다음 목표: p.2 (남은 8곳)` → 다 끝나면 `Unit 3~4 체크 모두 완료!`
    - 한자(기탄한자 B2집 5호 · 49a~60a): `다음 목표: B2-50a/b · 까치와 선비 (50~60a)` → 하루 1장 완료할 때마다 다음 장으로 넘어가고, 다 끝나면 `B2 5호 (49a-60a) 완료!` (시작 번호는 ⚙️의 `한자 시작 번호`에서 49~60 사이로 조절, 기본 50)
    - 기탄국어: **F-1 시작 · 하루 2장 목표** (세부 페이지 확인 전)
  - **수학 숙제 목표 자동 배분**: 목표가 없거나 완료되면 `오늘 수학 숙제는 몇 쪽이야?` + `언제까지야?`(기본 이번 주 일요일) → `배분하기`. `gt_goal="t<총쪽>d<마감YYYYMMDD>s<시작YYYYMMDD>"`·`gt_done="<정수>"`(`-`·`:` 없음 → 시트 형변환 안전). 목표가 있으면 `총 12쪽 · 12/27까지 · 3일 남음 → 오늘 목표 4쪽!` + 진행 `4/12쪽` + `＋1쪽 완료`/`−1`/`목표 다시 정하기`, 완주 시 🎉 `이번 주 수학 숙제 완주!` 축하 팝업. `parent.html`의 `📘 수학 숙제 목표` 카드에서 진행 확인·`＋1쪽`/`−1쪽`/`초기화`.
  - **자율 독서 보너스 (하루 다중 횟수)**: `📖 줄글책 20분 0/5 (+20P)` · `📚 만화책 20분 0/3 (+5P)` — 알약을 누를 때마다 +1회·포인트 팝업, 최대 도달 시 비활성(`오늘 완료!`). `bonus_YYYY-MM-DD_book`은 0~5, `bonus_YYYY-MM-DD_comic`은 0~3 (기존 `"1"` 값도 1회로 그대로 집계). 실수로 눌렀으면 엄마 페이지 `📖 오늘 독서 보너스 횟수`에서 −1/+1 (필수 6개와 분리 — 이월·자동 차감 없음)
  - **루틴 6개 개별 포인트**: 각 루틴 행 오른쪽에 작은 `+XXP` 배지가 보이고, 체크하면 그 과목의 정확한 `+XXP` 팝업이 떠요.
    ×5 기본값 — `Epic! 영어책 1권` `cfg_r_epic1=5` · `Epic! 영어책 2권` `cfg_r_epic2=5` · `기탄한자 B2 5호 · 1장` `cfg_r_hanja=5` · `기탄국어 F-1 · 2장` `cfg_r_guk=10` · `수학 숙제 · 1페이지씩` `cfg_r_math=10` · `윤선생 패드수업` `cfg_r_eng=25`
  - **누적 이월 · 내일로 미루기**: 한자·에픽·윤선생 3과목은 면제권의 1/2 가격(완료 포인트 ×3)으로 `미루기` 가능.
    자정(12시) 전까지 못 하면 면제값 1/2이 자동 차감되고 다음 날로 누적 이월(내일은 오늘 분 + 미룬 분 = 2개!).
    이월된 과목은 행 오른쪽 `이월 N` 버튼으로 완료 체크(그 과목 루틴 포인트와 같은 금액; 에픽 이월은 `cfg_r_epic2` → 없으면 `cfg_r_epic1`).
  - **오늘 6/6 올클리어 — 행운 상자 자동 지급**: 루틴 6개를 다 채우는 순간 `box_YYYY-MM-DD`가 자동으로 뽑혀(10/20/30/50P 랜덤, 하루 1회) 별도로 누르지 않아도 자동 지급돼요.
    화면 중앙~상단에 `🎁 올클리어! 행운 상자 +XXP!` 큰 축하 배너(약 2.8초 후 사라짐 · 탭하면 즉시 닫힘) + 양옆에서 터지는 대형 컨페티·별 폭죽 48개 + 상단 `⭐` 배지 강조 바운스.
    아래에는 `💎 X개 · 쇼핑권 XX,000원 · 이번 주 X/5일` 미니 칩이 한 줄로 보이고, 누르면 쿠폰 상점이 열려요.
- **이번 주 영어 리뷰 섹션 (`오늘` 탭 안)** — 섹션 제목에 **`이번 주 영어 리뷰 · Listening & Speaking Trek A 2`** 처럼 이번 주 책(`eng_book`) 전체 이름이 보이고, 옆의 작은 칩 `📚 X/Y`를 누르면 영어 탭의 이번 주 책이 바로 열려요. 교재 복습 8개(`chk_eng_*`)를 주중 아무 때나 체크 · **항목당 +1P(`cfg_eng_chk`)** · 체크 해제 시 자동 차감 · 체크하면 `+1P! 영어 리뷰` 팝업 + 반짝이 · 오늘 기한·이월·차감 없음
- **영어 탭 (v3 — 1주 1권)** — 맨 위 가로 스크롤 책 알약 6권 + `전체`: `L&S A1 · L&S A2(이번 주) · Reading C1 · Reading C2 · Reading C3 · Writing 1` 각각 `마스터 X/Y`와 **`이번 주`** 배지. 아래에 이번 주 책 진행 바(`마스터 X / Y · 단어 · 문장 · 문법`)와 기준 표시(`⚡ 1회 통과` / `🔍 3회 마스터`), 모드 카드 5개:
  - `단어 카드`(뒤집기 · `마스터 X/Y` 배지 · 별 스티커) · `뜻 퀴즈 +1P` · `스펠링 블록 +2P` · `문장 순서 +2P` · **`문법 퀴즈 +2P`(`cfg_e_gram`)** — 6권 합계 문법 53문항, 책마다 8~10문항 (단수·복수 `-s`, `a/an`, 소유격 `'s`, 큰따옴표 `" "`, 대문자 규칙 4가지, `Who's/What's`, `can't/doesn't`, `has/have`, 명령문 등 교재의 실제 문법 포인트에서 뽑음)
  - 4개 퀴즈 모드 모두 **`모르겠어요 · 패스 →`** 버튼: 모르면 정답을 가볍게 알려 주고 다음 문제로 넘어가요(0P · `em_` 미증가)
  - **문법 퀴즈 오답/패스 설명**: 틀리면 아래에 `💡 괜찮아요! 이렇게 기억해요` 주황 설명 카드(정답 보기로 초록 강조) + `다음 문제 →` 버튼으로 천천히 읽고 넘어가요. 맞히면 초록 `🎉 정답!` + 한 줄 확인 설명 + `+cfg_e_gram`P.
  - **마스터 기준 `cfg_em_goal` (1~5, 기본 `1`)**: `getMasteryGoal()` — 기본 **1회 = ⚡ 빠른 복습**(밀린 책 빨리 털기, 1번 맞히면 통과) · 엄마가 **3회 = 🔍 꼼꼼 모드**로 바꾸면 3번 맞혀야 마스터. `em_<id>` 는 `0→1→2→3→4→5`로 계속 쌓여서 1→3으로 바꿔도 진행이 이어져요. 기준 이상이면 그 모드 출제 풀에서 자동 제외(단어 카드에서는 `마스터 X/Y` 배지로 계속 볼 수 있음). 책을 다 마스터하면 `🎉 모두 마스터했어요!` 카드. `parent.html`의 `🎓 영어 마스터` 카드에서 책별 목록과 `다시 출제`(0으로 초기화) 가능.
  - 정답 시 영어 퀴즈 포인트: 뜻 퀴즈 `+1P`(`cfg_e_quiz`) · 스펠링 블록 `+2P`(`cfg_e_spell`) · 문장 순서 `+2P`(`cfg_e_sent`) · 문법 퀴즈 `+2P`(`cfg_e_gram`) — 메뉴 카드에도 `+NP` 표시(설정값 연동)
  - 하루 같은 문항은 한 번만 적립(`eg_done_<날짜>_<mode>_<itemId>` 로컬 전용 키, 문법은 `eg_done_<날짜>_gram_<id>`). 이미 맞힌 단어·문장은 별·축하만 뜨고 `오늘 이미 포인트 받음` 이 작게 표시돼요. 적립 시 `egp_YYYY-MM-DD` 에 일일 누적 저장·동기화.
  - **일일 상한 `cfg_e_cap`(기본 30P)**: 남은 한도만큼만 지급, 상한 후에도 퀴즈·별 스티커는 계속 가능 (`오늘 영어 포인트 30/30P 완료!`). `0`이면 그날 적립 0P.
- **연산도전! 탭** — 초등 2~3학년 **연산 무한생성기** + 모눈 **연습장**
  - 유형: `전체`(랜덤) / `덧셈` / `뺄셈` / `곱셈` / `나눗셈` / `빈칸`
  - 난이도: `쉬움(2학년) +1P` / `보통(2~3학년) +2P` / `도전(3학년+) +3P` (기본 보통)
  - 답 입력칸(`inputmode="numeric"`) → `정답 확인` → 맞으면 칭찬 + 포인트, 틀리면 한 줄 풀이 힌트 + `정답 보기`(0P) → `다음 문제`
  - 연습장: 손가락/스타일러스/마우스로 세로셈 필기, 펜(검정)·펜(파랑)·지우개·되돌리기·전체 지우기, 문제마다 새 종이(오답 시 그림 유지)
  - 정답 1문제 = 난이도별 `쉬움 +1P · 보통 +2P · 도전 +3P` (중복 적립 없음, 정답 보기는 0P)
  - **일일 상한 `cfg_m_cap`(기본 30P)**: 하루 적립이 상한에 닿으면 남은 한도만큼만 지급되고 이후 정답은 0P — 문제 생성·연습장·채점은 그대로 계속 (`오늘 연산 포인트 30/30P 완료! 연습은 계속 가능`). `0`이면 그날 적립 0P.
- **⭐ 쿠폰 상점 (상단 코인 버튼)** — 맨 위에 **`💎 다이아 & 무한쇼핑권` 카드**(현재 `💎 X개`, `누적 쇼핑권 XX,000원`, `이번 주: 과제 X/5일 · 수학 숙제 대기/완료`, `5개마다 +1만원 누적!`),
  사용 가능 포인트, 행운 상자 안내(`오늘 6/6 올클리어! 행운 상자 +XXP 자동 지급 완료` 또는 `오늘 6/6 채우면 자동으로 팡! 열려요` — 수동 열기 버튼 없음),
  쿠폰 4종(유튜브 30분 80P · 오늘 한자 면제 30P · **오늘 에픽 1권 면제 30P** · 오늘 윤선생 면제 150P — ×5 기본값, 엄마 페이지에서 수정) — **유튜브 30분(yt30)은 하루 최대 3회**(`오늘 X/3회` 배지 → `오늘 3번 다 썼어요!`), **에픽 1권 면제(`epic_skip`)는 하루 최대 2회**(`오늘 X/2회` — 1권씩 두 번), **한자·윤선생 면제는 각 하루 최대 1회**(`오늘 X/1` → `오늘 사용함`) — 한도 도달 시 버튼 비활성, 엄마 페이지 취소/환불 시 다시 구매 가능,
  내일로 미루기(면제권의 1/2 = 완료×3 → 한자 15P / **에픽 1권 15P** / 윤선생 75P), 내 쿠폰 상태, 읽기 전용 포인트 내역
  - **에픽 1권씩 면제 규칙**: 오늘 `epic_skip`(req/used) `1장`이면 **한 권**만 건너뜀 — 이미 `epic1`을 읽었으면 `epic2`, 아니면 `epic2`(두 번째 책)부터 면제(`epic1`+면제 1장 = 두 칸 모두 완료 → 6/6 · 주간 다이아 인정!). `2장`이면 두 권 모두 면제. 미루기는 **남은 권수 × 15P**(0장 면제+2권 남음 30P · 1장 면제+1권 남음 15P · 1장 면제+1권 읽음 0P · 2장 면제 0P)
- **엄마 관리 페이지 (`parent.html`)** — 오늘/최근 7일 현황, **`📚 이번 주 영어 책 (1주 1권)`**(6권 책별 `마스터 X/Y · 단어 · 문장 · 문법` 진행 바 + **`이번 주 책으로 지정`** 버튼으로 매주 다음 책으로 넘기기 + **`⚡ 빠른 복습 (1회)` / `🔍 꼼꼼 모드 (3회)`** 기준 토글 = `cfg_em_goal`), **`🎓 영어 마스터 (단어·문장·문법 전부)`**(책별 묶음 목록 + `다시 출제`), **`💎 주간 다이아 관리`**(이번 주 과제 X/5일 · 수학 숙제 완료 체크 · 보유 다이아 · 누적 무한쇼핑권 · 1만원권/2만원권… 사용 · 💎 ±조정 · 내역 취소/환불), 쿠폰 요청 승인·취소/환불, 포인트 직접 주기/빼기,
  쿠폰 가격·밸런스 설정(루틴 6개 개별 + 영어 퀴즈 4개: 뜻·스펠링·문장·**문법** 포함), 누적 이월 시작일(rstart), 동기화·링크 공유, 전체 포인트 내역,
  **아이 화면 미리보기(저장 안 됨)**
  - **수학 숙제 완주 자동 완료**: 아이가 `＋1쪽 완료`로 목표 쪽수를 다 채우면 그 주 `wk_gitan_<주시작>`이 자동으로 `1`이 되고, 조건이 되면 💎 다이아도 바로 지급돼요. 엄마 페이지의 버튼은 이제 **취소(해제)만** 할 수 있어요.
- **미리보기 모드 (`index.html?preview=1`)** — 실제 localStorage·시트에 전혀 쓰지 않는 메모리 샌드박스 (상단에 `👀 미리보기` 안내 바)
- 상단 헤더: `Sean Board` · 별 스티커 `⭐ X/Y`(6권 영어 단어 193개 기준) · 포인트 `⭐ XXP` · 동기화 `🔄` · 설정 `⚙️`
- 포인트를 얻으면 화면 아래에 `+NP!` 팝업 배지와 반짝이 이펙트가 뜨고 코인 배지가 통통 튀어요.
- 설정·인터넷 없이도 이 기기(브라우저)에 바로 저장되고 오프라인에서도 동작합니다.
- 검색엔진에 노출되지 않도록 `noindex, nofollow`가 걸려 있고, 이름·전화번호 같은 개인정보는 들어 있지 않습니다.

## 포인트 규칙 (요약)

| 항목 | 포인트 | 비고 |
|---|---|---|
| 오늘 루틴 과목별 완료 (`daily_*`) | 과목별 `cfg_r_*` (×5 기본: epic1 5 · epic2 5 · hanja 5 · guk 10 · math 10 · eng 25) | 이월 완료(`daily_*_carry_<과목>`)도 그 과목 단가(에픽은 `cfg_r_epic2`→`cfg_r_epic1`). `cfg_r_*`가 없으면 기존 `cfg_routine` → 없으면 ×5 기본값 |
| 영어 마스터 (`em_<itemId>`) | 포인트 없음 · `cfg_em_goal`회 정답 시 출제 제외 | **기본 1회(⚡ 빠른 복습)**, 엄마가 3회(🔍 꼼꼼 모드)로 변경 · `0`~`5` 숫자 문자열 (`em_desk`, `em_s1`, `em_rtc1_g1` …) · 계속 쌓여서 기준 변경에도 진행 유지 · 패스는 미증가 · `parent.html`에서 0으로 초기화 |
| 이번 주 영어 리뷰 완료 (`chk_eng_*`) | 항목당 +1P (`cfg_eng_chk`) | 주간 리뷰 8개 · `calcPoints().engReview` · 체크 해제 시 자동 −1P · 원장 `영어 리뷰 ×N` |
| 영어 뜻 퀴즈 정답 | +1P (`cfg_e_quiz`) | `egp_YYYY-MM-DD`에 누적 · 같은 날 같은 문항 1회만 · **하루 상한 `cfg_e_cap`(기본 30P)** |
| 영어 스펠링 블록 정답 | +2P (`cfg_e_spell`) | 위와 같음 |
| 영어 문장 순서 정답 | +2P (`cfg_e_sent`) | 위와 같음 |
| 영어 문법 퀴즈 정답 | +2P (`cfg_e_gram`) | 위와 같음 · 하루 같은 문항 1회(`eg_done_<날짜>_gram_<id>`) · 틀리면 설명 카드(`💡 괜찮아요! 이렇게 기억해요`) |
| 책 전환 (`eng_book`) | 포인트 없음 | `lsa1` / `lsa2`(기본) / `rtc1` / `rtc2` / `rtc3` / `wt1` · 영문+숫자만(시트 형변환 안전) · 엄마 페이지 `이번 주 책으로 지정`으로 변경 |
| 줄글책 20분 (`bonus_*_book`) | 1회 +20P (`cfg_book`) × 하루 최대 5회 | `bonus_YYYY-MM-DD_book` = 횟수 `0`~`5` (기존 `"1"` 하위 호환) · 이월 없음 |
| 만화책 20분 (`bonus_*_comic`) | 1회 +5P (`cfg_comic`) × 하루 최대 3회 | `bonus_YYYY-MM-DD_comic` = 횟수 `0`~`3` (기존 `"1"` 하위 호환) · 이월 없음 |
| 유튜브 30분 쿠폰 (`cpn_*` id `yt30`) | 하루 최대 3회 구매/요청 | 오늘 날짜의 `req`/`used`만 집계(`cancel` 제외) · 4회차 차단 · 취소/환불 시 재구매 가능 |
| 면제권 3종 (`hanja_skip`/`epic_skip`/`eng_skip`) | `epic_skip`(1권) **하루 = 에픽 권수** · `hanja_skip`/`eng_skip` 하루 1회 구매/요청 | v3.2 추천 **60 / 60 / 200P** (미루기 30 / 30 / 100P) · 오늘 `req`/`used` 한도면 차단 · `cancel` 시 재구매 가능 · 저장된 옛 가격은 그대로 유지, 엄마 `설정`의 `추천 밸런스 적용 (60·60·200)` 1탭 버튼으로 변경 |
| 수학 숙제 목표 (`gt_goal`/`gt_done`) | 포인트 없음 (진행 관리) | `t12d20261227s20261225` · `gt_done` 정수 · 오늘 목표 = `Math.ceil(남은 쪽 / 남은 날(오늘 포함, 최소 1))` · **완주(`gt_done >= total`) 시 `wk_gitan_<주시작>` 자동 `1`** |
| 연산도전! 정답 | 쉬움 +1P / 보통 +2P / 도전 +3P (`cfg_m_*`) | `mgp_YYYY-MM-DD`에 누적 · **하루 상한 `cfg_m_cap`(기본 30P)** — 남은 한도만큼만 지급, 상한 후에도 문제·연습장·채점은 계속 (`오늘 연산 포인트 30/30P 완료! 연습은 계속 가능`) |
| 오늘 6/6 행운 보물상자 (`box_YYYY-MM-DD`) | 10/20/30/50P (**50/30/15/5%**, 평균 18.0P) | 하루 1회 · 6/6 달성 순간 **자동 지급** · 상점 문구 `10~50P` |
| 문장제 도전! 정답 (`wgp_YYYY-MM-DD` / `wgc_YYYY-MM-DD`) | 문제당 +5P (`cfg_wp_pts`) × 하루 4문제 (`cfg_wp_max`) = **20P** | `wgc_` = `"s<푼수>c<맞힘>"` (Sheets 안전) · `wp_done_<날짜>` 중복 채점 방지 · 상한 후 0P 연습 · 연산도전! 탭 합계 `30+20=50P` |
| 게임하기 30분 쿠폰 (`cpn_*` id `game30`) | 100P (`cpnp_game30`) · **하루 2회** | 오늘 활성 할 일의 절반 이상 실제 완료해야 열림(`need=Math.ceil(activeTotal/2)`, 면제/미루기 제외, `all_skip` used 예외) · 미달 시 `할 일 절반(N개) 하면 열려요! (X/N)` |
| 시작 기본 포인트 (`padj_start`) | +300P | 최초 1회 자동 지급 |
| 오늘 출석 포인트 (`padj_att_2026-12-25`) | +10P | 2026-12-25 1회 한정 |
| 엄마 직접 조정 (`padj_<ts>_<rand4>`) | ±N P | 사유 메모 |
| 쿠폰 구매·요청 (`cpn_*`) | 가격만큼 차감 | `req`/`used`는 차감 유지, `cancel` 시 전액 환불 |
| 내일로 미루기 (`def_<subj>:cost:date:used`) | 면제권 가격의 1/2 (`Math.round(price/2)`) | 그날 루틴 포인트 없음, 다음 날 이월 · v3.2 기본 **한자 30P · 에픽 30P(과목 자체 미루기 — 남은 권수와 무관하게 평탄 1회, 다 읽거나 면제되면 0P) · 윤선생 100P** |
| 자정 자동 이월 차감 (`cpn_auto_<date>_<subj>`) | 면제권 가격의 1/2 (에픽도 과목 자체 평탄 1회 = 30P) | 미완료일마다 1회 고정 키로 차감, 잔액 마이너스 허용 |
| 주간 다이아 (`dia_w_<주시작YYYYMMDD>`) | 💎 +1 (한 주에 최대 1개) | 그 주(월~일) 과제 6/6(면제 포함) 5일 이상 + `wk_gitan_<주>` 완료 시 자동 지급 |
| 다이아 조정 (`dia_adj_<ts>_<rand4>`) | 💎 ±N | 값 `"<±정수>:<날짜>:<메모>"` · 취소/환불 시 `:cancel` |
| 무한쇼핑권 사용 (`dia_use_<ts>_<rand4>`) | 💎 −N (N은 5의 배수) | 값 `"<N>:<날짜>:<금액원>"` · 5개=1만원, 10개=2만원, 15개=3만원… |

- 사용 가능 포인트 = (루틴 + 독서 + 연산 + 영어 퀴즈 + 상자 + 조정) − (req/used 쿠폰·미루기·자동 차감 합계). 항상 다시 계산하므로 기기 간 충돌이 없습니다.
- **💎 주간 다이아**: 총 보유 다이아 = 획득(`dia_w_*` + `dia_adj_*`) − 사용(`dia_use_*`, 취소분 제외). 누적 무한쇼핑권 금액 = `Math.floor(Math.max(0, 보유 다이아) / 5) × 10,000원` — 쓰지 않으면 2만원·3만원으로 계속 누적! 다음 1만원까지 남은 다이아 = `5 − (보유 다이아 % 5)`개.
- 주차 키는 월요일 시작 날짜 `YYYYMMDD` (예: `20261221` = 2026-12-21(월)~12-27(일)). `wk_gitan_<주>` 완료 체크 + 그 주 5일 이상 달성 시 `dia_w_<주>="1"` 고정 키로 1회만 자동 지급(중복 없음, 이미 획득한 뒤 체크를 해제해도 유지).
- 누적 이월은 `rstart`(처음 켠 날)부터 오늘 전날까지 하루씩 결정론적으로 계산합니다. `rstart` 이전 날짜는 차감하지 않고, 오늘은 아직 차감하지 않습니다.
- **Google Sheets 자동 형변환 방어**: 시트가 `rstart`를 `"Fri Dec 25 2026 00:00:00 GMT+0900 (Korean Standard Time)"` 같은 Date 문자열로 돌려줘도 `normalizeDateStr()`가 `"YYYY-MM-DD"`로 복구해 이월 엔진·표시가 깨지지 않아요. `mgc_YYYY-MM-DD`(연산 오늘 통계)는 `:`가 들어가면 시트가 1899년 시간으로 바꿔 버려서 **`"s<맞힌 수>c<푼 수>"`(예: `s19c14`)** 형식으로 저장하고, 읽을 때는 새 형식과 기존 `"19:14"`를 모두 읽되 1899 Date 문자열은 무시해 0으로 안전 표시합니다.
- 면제권(`*_skip`의 req/used)을 쓴 날은 면제 처리(이월 0개 · 자동 차감 없음). 엄마가 자동 차감을 취소/환불하면 복구되고 다시 차감하지 않습니다.

## 1. 웹앱 접속 주소

**https://erdkries-beep.github.io/sean-board/** (아이 화면)

**https://erdkries-beep.github.io/sean-board/parent.html** (엄마 관리 페이지)

## 2. Google 스프레드시트 + Apps Script 3분 설정

1. <https://sheets.new> 에서 새 스프레드시트를 만듭니다. (이름은 아무거나, 예: `sean-board`)
2. 메뉴에서 **확장 프로그램 → Apps Script** 를 클릭합니다.
3. 열린 편집기의 기본 코드를 모두 지우고, 이 저장소의 [`apps-script/Code.gs`](apps-script/Code.gs) 내용을 통째로 붙여넣습니다.
   - 맨 위 `const SYNC_KEY = "여기에_원하는_비밀번호_입력";` 을 원하는 비밀번호(예: `sweet-home-1234`)로 바꿔 주세요. (비워 두면 키 검사 없이 동작)
   - **저장(💾)** 을 누릅니다.
4. 오른쪽 위 **배포 → 새 배포** →
   - 유형 선택: **웹 앱**
   - 실행: **나**
   - 액세스 권한이 있는 사용자: **모든 사용자**
   - **배포** 클릭 → 권한 승인(내 계정 → 고급 → 이동 → 허용)
5. 나오는 **웹 앱 URL**(`https://script.google.com/macros/s/.../exec`)을 복사합니다.

> `State`(항목별 원본: key · value · updated_at)와 `Daily`(날짜별 요약: 날짜 · Epic 1권 · Epic 2권 · 한자 · 기탄국어 · 수학 · 윤선생 영어 · 업데이트) 시트는 처음 동기화할 때 자동으로 만들어집니다.
> 포인트·쿠폰·이월 기록도 모두 기존 `State` 시트의 `key`/`value` 문자열로 저장되므로 **Code.gs는 그대로 쓰면 됩니다(재배포 불필요).**

## 3. 한 번에 연결하기 (`?api=...&key=...`)

웹앱 상단 **⚙️** → *Apps Script 웹 앱 URL* 과 *동기화 키 (PIN)* 를 넣고 **저장 후 동기화** 를 누르면 끝입니다.
그다음 **연결된 공유 링크 복사** 를 누르면 아래처럼 생긴 링크가 복사됩니다.

```
https://erdkries-beep.github.io/sean-board/?api=https%3A%2F%2Fscript.google.com%2Fmacros%2Fs%2F...%2Fexec&key=내_비밀번호
```

이 링크를 아이 폰에 카카오톡 등으로 보내서 **한 번만 열면**, 아무것도 입력하지 않아도 자동으로 연결되어 바로 시트와 동기화됩니다.
(연결 후에는 주소창에서 파라미터가 깔끔하게 지워지고, 설정은 그 브라우저에 저장됩니다.)

`parent.html` 에서는 **아이용 공유 링크 복사** · **엄마용 링크 복사** 를 제공하며, 같은 `?api=...&key=...` 로 자동 연결됩니다.
같은 브라우저(같은 도메인)에서는 아이 화면과 엄마 관리 페이지가 같은 `localStorage` 설정을 함께 씁니다.

### 동기화 규칙

- 체크하는 즉시 이 기기에 저장 → 잠시 뒤 시트에 저장(POST, `text/plain` JSON으로 CORS preflight 없이 전송).
- 앱을 열 때 · 다른 탭에 갔다 올 때 · 45초마다 · 🔄 버튼을 누를 때 시트에서 불러와 반영(GET `?action=load&key=...`).
- 병합 방식: 시트 값이 기본 → 이 기기에서 아직 못 보낸 변경이 우선 → 시트에 없는 이 기기의 값은 새로 올림.
- `"1"`/`"0"` 불리언 키와 `cpn_*`·`padj_*`·`cfg_*` 같은 **문자열 값 키**를 모두 그대로 보존합니다.
- 🔄 옆 점 색: 🟢 초록 = 동기화됨 · 🟠 주황 = 저장/동기화 중 · 🔴 빨강 = 오류(눌러서 다시 시도) · ⚪ 회색 = 이 기기에만 저장.
- ⚙️ → **초기화** 는 이 기기의 동기화 설정만 지우고 체크 기록은 남겨 둡니다.
- 항목 키: `daily_*`, `chk_eng_*`, `chk_math_*`, `star_*`, `bonus_*`, `box_*`, `mgp_*`, `mgc_*`, `wgp_*`, `wgc_*`, `egp_*`, `cpn_*`, `cpnp_*`, `padj_*`, `cfg_*`, `def_*`, `ad_*`, `cd_*`, `wk_gitan_*`, `dia_w_*`, `dia_adj_*`, `dia_use_*`, `gt_goal`, `gt_done`, `gt_auto_*`, `em_*`, `draw_*`, `rstart`
- 로컬 전용(동기화 안 함): `math_gen_YYYY-MM-DD_streak`(연속 정답), `math_gen_last_key`(중복 방지), `wp_done_<날짜>`(문장제 같은 문제 중복 채점 방지), `wp_last_key`, `eg_done_<날짜>_<mode>_<itemId>`(영어 퀴즈 하루 중복 적립 방지), `seanboard_*`(동기화 설정)

## 4. 아이 폰 · 엄마 폰 홈 화면에 추가

- **iPhone (Safari)**: 공유(⬆️) → **홈 화면에 추가** → 이름 `Sean Board` 확인 → 추가
- **Android (Chrome)**: 오른쪽 위 ⋮ 메뉴 → **홈 화면에 추가**(또는 앱 설치) → 추가

홈 화면 아이콘으로 열면 주소창 없는 전체 화면(standalone)으로 실행됩니다.

## 5. 엄마 관리 페이지 (`parent.html`)

- 상단 `관리` / `미리보기 (저장 안 됨)` 탭.
- `관리`: 요약(사용 가능 포인트·적립 구성·오늘 연산·영어 퀴즈·독서 보너스), **💎 주간 다이아 관리**, 오늘 누적 이월 현황, 최근 7일 루틴 표(`O` 완료 · `△` 일부 · `→` 미룸/자동 차감 · `이월 N`), 쿠폰·미루기·자동 차감 관리(`사용 완료` / `취소/환불`), 포인트 직접 주기/빼기, 쿠폰 가격, 밸런스 설정(루틴 6개 개별 + 영어 퀴즈 3개 + 독서·연산 + 일일 상한 `연산 일일 상한(P)` `cfg_m_cap` · `영어 일일 상한(P)` `cfg_e_cap`), 누적 이월 시작일(rstart), 동기화 & 링크, 전체 포인트 내역.
- `미리보기`: `index.html?preview=1` 을 iframe으로 열어 아이 화면을 그대로 체험 (기록·포인트·시트에 저장되지 않음, `새로 시작` 버튼으로 초기화).

## 6. 문제 해결

- `키가 맞지 않아요` → Code.gs의 `SYNC_KEY`와 ⚙️에 입력한 동기화 키가 같은지 확인(대소문자·공백 주의).
- `시트에 연결하지 못했어요` / `시트에 저장하지 못했어요` → 배포 설정이 **실행: 나 / 액세스: 모든 사용자** 인지 확인. 코드를 고쳤다면 **배포 → 배포 관리 → 수정(연필) → 새 버전** 으로 다시 배포.
- 동기화를 쓰지 않아도 웹앱은 그대로 동작합니다.

## 파일 구성

- `index.html` — 아이 화면 (단일 파일, 외부 의존: Google Fonts `Jua`, jsDelivr `Pretendard`)
- `parent.html` — 엄마 관리 페이지 (같은 스타일·같은 포인트 계산 로직 공유)
- `manifest.json`, `icon.svg`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` — 홈 화면 아이콘 / PWA
- `apps-script/Code.gs` — Google 스프레드시트 Apps Script 동기화 서버 (변경 없이 그대로 사용)
- `.nojekyll` — GitHub Pages가 파일을 그대로 제공하도록 함
