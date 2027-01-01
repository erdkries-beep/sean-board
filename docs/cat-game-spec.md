# 🐱 대를 잇는 고양이 키우기 (sean-board v3.27 통합 최종 기획서)

확정일: 2026-12-29 · **v3.27 통합 배포(2026-12-30)**: `feat/cat-game`(270de23) + `feat/reading-book`(3a14be3) + 이름 짓기·독서 산책권 연동·`parent.html` `7일중 3일 / 30일중 3일` → `main`.
- **커밍순 팝업(`notice_cat_teaser_v1`)은 정식 오픈으로 비활성화** (`CAT_TEASER_ENABLED = false` · 함수·키는 기록용으로 남김)
- **🏷️ 이름 짓기**: 세대별 `cat_name_<gen>` (기본 이름 자동 생성 · 직접 입력 · 🎲 랜덤 추천 · 언제든 수정) — 고양이방 이름 태그·배지, 일기장 카드·우리 가족 앨범, 🌳 우리 가족 가계도에 표시
- **📚 독서통장 연동**: 「오늘 책 봤어요!」 = +5P · 🚶 산책권 +1 → 오늘 산책 뒤 산책권으로 한 번 더 산책 (`cat_wt_<YYYY-MM-DD>`)

> 이 문서는 `scratch/sean_board_cat_game_spec.md` 최신본 + 2026-12-29 스무듸 개발 반영본(성장 3/3/7 · 해금 10일째~ · 체형 5종 · 츄르 행운 버프)을 기준으로 동기화한 것입니다.

## 1. 진입 위치 & 화면 구성
- **진입 버튼**: 상단 헤더 `🏆` 도감 옆 **`🐾` 고양이집 아이콘** (`#catHouseBtn` · 하단 4탭 `오늘·영어·수학·국어·한자` 그대로 유지)
- **고양이방 (9:16 모바일 기준)**:
  - 왼쪽 위: **`📖 고양이 일기장`** 버튼
  - 가운데: 아늑한 햇살 방(창밖 하늘은 **실제 날씨·계절 연동**), 캣타워, 방석, 동글 치비 고양이 (이틀 동거 시 엄마/아빠 + 쪼꼬미 아기 나란히! · 임신 중이면 살짝 동그래진 배 + 하트)
  - 상단 배지: **`"N일째 함께해요! 💕 · 아기/어린이/어른 고양이"`** *(세로 성장 게이지 바 제거 — 방을 더 넓고 아늑하게!)*
  - 아래 5버튼 독: **`🍚 사료`** · **`🧶 장난감`** · **`✋ 쓰다듬기`** · **`🐟 츄르`** · **`🌿 산책`**
- **패드 가로 화면 (`min-width: 760px` / 가로 모드)**:
  - 왼쪽 (~65%): 넓고 아늑한 **고양이방** (상단 `"N일째 함께해요! · 단계"` 배지 + 실제 날씨 창문)
  - 오른쪽 (~35%): **오늘 상태 & 5버튼 패널** + **`📖 일기장` 최근 한 줄 미리보기 & 열기 버튼**
- **일러스트 스타일**: 외곽선 또렷하고 깔끔한 **플랫 벡터 동글 치비 스타일** (수채물감 ❌, `downloads/cat_room_mockup_v2.png`, `cat_growth_mockup_v2.png`, `cat_body_types_mockup_v2.png` 기준)
- **렌더링 방식**: 조합형 파츠 레이어(SVG) — `3단계 × 체형 5종 × 털색 12 × 무늬 15 × 귀 3 × 꼬리 3 × 눈색 4` 실시간 조합 + 배경·소품 일러스트
- **데모/시연 모드**: `index.html?preview=1&catdemo=<scene>` (`baby` · `adults` · `cohab` · `walk_sunny` · `walk_rain` · `walk_snow` · `walk_choice` · `diary` · `dex`) + `&catweather=sunny|cloudy|rain|snow`. PREVIEW 메모리 저장소만 사용하므로 실계정·Google Sheets(`padj_*`·`cpnp_*`·`cfg_*` 등)에 영향 없음. 콘솔에서도 `CatGame.seedDemo(scene)` 사용 가능.

## 2. 성장 · 세대 교체 규칙 (v3.36: 일생 = 일주일 7일)
- **출석 기반 성장 (`"N일째 함께해요!"`, 게이지 바 없음)**: 날짜가 지나도 자동으로 크지 않고 **출석한 날만 +1일**. 한 세대의 일생은 **7일** — 7일째 출석하면 그 고양이는 **졸업**하고 새 세대가 1일째로 시작한다 (`CAT_LIFE_DAYS = 7`, `CAT_GRADUATE_DAY = 7`).
  - `1~2일째`: **아기 고양이** (손바닥만한 쪼꼬미 뽀시래기 — 렌더 스케일 0.52)
  - `3~4일째`: **어린이 고양이** (공놀이·개구쟁이 — 렌더 스케일 0.76)
  - `5~6일째`: **어른 고양이** (늠름·포근한 성묘 — 렌더 스케일 1.0)
  - `7일째`: 출석하면 **졸업 일기(🎓)** + 새 세대 1일째 시작
  - **산책 랜덤 이벤트(짝 만나기 · 임신/아기 입양) 해금: `5일째~`** (`CAT_UNLOCK_DAY = 5`)
- **세대 교체 흐름 (7일 리듬)**:
  1. **`5일째~` 어른 고양이**가 **`🌿 산책`** 갈 때 **랜덤 이벤트**로 짝 만남
     - **발생 확률**: 1번째 산책 **`25%`** → 2번째 **`40%`** → 3번째 **`65%`** → 4번째 **`100%` 확정!** (실패할 때마다 산책 카운터 +1 · 성공 시 리셋)
     - **여아**: *"엄마 고양이가 아기 고양이를 임신했어요! 💛"* → **임신 기간 `출석 2일`** (`CAT_PREG_DAYS = 2`, 살짝 동그래진 배) → 7일째 출석에서 **출산 + 엄마 졸업·이사 + 새 세대 1일째**. (5일째 임신 → 6일째 배 · 7일째 출산 / 6일째 임신 → 7일째 바로 출산)
     - **남아**: *"아빠 고양이가 밖에서 작은 아기 고양이를 데려왔어요! 💛"* → **바로 동거 1일차** → 다음 출석(6일째) 동거 2일차 → 7일째 출석에서 **아빠 이사 + 새 세대 1일째**. (6일째 입양이면 7일째에 바로 새 세대)
  2. **동거 중**: 방 안에 **부모 + 아기** 나란히 표시 (아직 아기 일수 카운트 대기 · 동거 중 배지에는 부모의 일수가 이어짐 · 쌍둥이면 아기 2마리)
  3. **졸업·이사**: *"옆 동네 햇살 좋은 집으로 이사 갔어요! 가끔 엽서 보내 줄게요 💌"* + 졸업 일기
  4. **새 세대 1일째** 시작! (새 아이용 사료·장난감은 다시 구매 · `cat_gstart` 에 세대 시작 날짜 기록)
- **기존 저장 데이터 호환**: v3.35 이전 세션(`cat_gstart` 없음)은 출생 일기 날짜로 보정하거나 다음 출석에서 `오늘 − (cat_day − 1)` 로 `cat_gstart` 를 채워 그대로 이어 간다 (라이브 `콩이 1일째` → 2일째 계속).
- **성비**: **`50 : 50`**, 같은 성별 3연속 시 다음 세대는 반대 성별 보정 (`cat_sexhist` 최근 3회)

## 3. 경제 & 보상
- **새 고양이 맞이 시 (세대별 1회 구매 → 그 아이 평생 무료!)**:
  - **`🍚 사료 한 포대`**: **`10P`** → 포인트 내역에 `padj_<ts>_* = -10` 기록
  - **`🧶 장난감`**: **`10P`**
  - *(고양이가 바뀌면 새 아이용으로 다시 구매 — 보유 리셋)*
- **매일 돌봄 (하루 각 1회)**:
  - **`🍚 밥 주기`**: 무료 (사료 보유 시)
  - **`🧶 놀아주기`**: 무료 (장난감 보유 시)
  - **`✋ 쓰다듬기`**: 무료
- **`🐟 츄르` (간식)**: **출석할 때마다 `+1개` 지급** → 주면 **특별 애교 포즈 + 하트 반응 + 그날 산책 행운 버프(반짝이 `+2P` · 희귀 자연친구 등장 확률 UP!)** + 일기장 기록. **v3.47: 일일 횟수 제한 없음 — 가진 츄르(`> 0`)가 있는 만큼 계속 줄 수 있다**(0개일 때만 `츄르가 없어요! 출석하면 하나씩 생겨요 🐟` 안내). 하루 첫 1회만 일기·`catCareAdd("c")`, 이후에는 연출·소리·반응을 매번 재생(v3.35 무한 돌봄과 같은 방식)
  - 행운 버프: 그날 산책 이벤트/선택 결과에 **반짝이 +2P** 추가 지급 · 새 가족 만남 확률 **+15%p** · 스페셜(희귀 자연친구) 이벤트 확률 16% → 42%. 고양이방 `🌿 산책` 버튼은 기본 동작(하루 1회 산책) 그대로 두고 버프 아이콘(✨)만 표시.
- **`📚 독서통장`(v3.27 통합)**: 「오늘 책 봤어요!」(하루 1회) = **+5P · 🚶 산책권 +1** → 오늘 산책을 이미 다녀왔어도 산책권으로 한 번 더 산책! 「다 봤다」(완독+별점·느낌 칩) = 만화·그림책 `+5P` / 동화 `+10P` · 「📖 다른 책 봤어요!」 `+5P`. 4탭 올클리어 필수에는 넣지 않음
- **🏷️ 고양이 이름**: `cat_name_<gen>` — 기본 이름 자동 생성(`보리·모찌·호두·구름·별이·솜이…`), 직접 입력·🎲 랜덤 추천, 나중에 언제든 수정. 고양이방·일기장·우리 가족 가계도에 표시
- **`🎟️ 무료 뽑기권`**: 기존대로 **4탭 올클리어** 보상 유지 (역할 분리)
- **실제 날씨 연동 배경 (고양이방 창밖 + 산책길 공통)**: **`맑음 · 흐림 · 비 오는 배경 · 눈 오는 배경`** 자동 매칭
  - Open-Meteo 무료 API(서울 좌표 · 하루 1회 캐시 `sean_cat_weather_v1` · 미리보기/강제 지정 시 외부 요청 없음) → 실패 시 월별 계절 폴백(12~2월 눈 · 3~5월 맑음 · 6~8월 맑음 · 9~11월 흐림) · `?catweather=` 로 강제 가능
- **`🌿 산책`**: 하루 1회 무료, **실제 날씨·계절 API 연동**
  - **산책 연출**: **12종 동네/산책길 배경**(`햇살 골목길 · 푸른 공원 · 벚꽃 가로수길 · 해바라기 밭 · 강변 산책로 · 숲속 오솔길 · 은행나무 낙엽길 · 바닷가 데크 · 비 오는 우산 골목 · 눈 내린 마을길 · 노을 언덕길 · 별빛 밤산책길`) 위로 **우리 고양이(털색·무늬·체형·꼬리 반영)가 신나게 뛰어가는 뒷모습** 애니메이션 → 랜덤 이벤트 카드 등장!
- **방 꾸미기**: 넣지 않음 (무게/복잡도 방지)

## 4. 유전 · 털색 · 무늬 · 체형
- **유전 조합 `6,480가지`** = 털색 `12` × 무늬 `15` × 귀 `3` × 꼬리 `3` × 눈색 `4`
- **털색 (12종)**:
  - 기본 6종: `치즈 · 크림 · 회색 · 흰색 · 까망 · 초코`
  - 희귀 6종: `라일락(연보라) · 살구빛(핑크크림) · 민트 크림 · 실버 문 · 꿀카라멜 · 밤하늘(네이비 블랙)`
- **무늬 (15종)**:
  - 일반 13종: `단색 · 고등어 줄무늬 · 호랑이무늬 · 점박이 · 턱시도 · 삼색 · 샴(얼굴 포인트) · 표범 무늬(로제트) · 얼룩말 · 젖소 얼룩 · 구운 식빵 · 판다 포인트 · 여우/레서판다 꼬리`
  - 희귀 2종: `별·하트 반점 · 은하수 점박이`
- **디테일 (유전)**:
  - 귀 3종: `뾰족귀 · 접힌귀(폴드) · 동글귀`
  - 꼬리 3종: `긴 꼬리 · 복슬 꼬리 · 방울(짧은) 꼬리`
  - 눈 4종: `호박 · 하늘 · 초록 · 오드아이(레어)`
- **체형 5종 (유전 ❌, 매 세대 랜덤 개성 · 도감/조합 카운트 제외 · 텍스트 라벨 ❌)**:
  - `작고 아담함(어른이 돼도 어린이보다 조금만 큰 포켓 사이즈!) · 날씬(러시안블루처럼 늘씬·건강·우아!) · 통통 · 뚱뚱 · 덩치큼`
  - **화면·일기장 그림(비율·실루엣)으로만 표현**하고 `"뚱뚱"·"덩치큼"·"날씬"·"왜소"·"아담함"` 같은 단어 라벨은 UI·일기장에 절대 적지 않음. 내부 id 는 `pocket · slim · chubby · round · big`.
- **유전 밸런스 & 중복 방지**:
  - 여아 임신 출산: **70~75% 엄마 유전 + 25~30% 돌연변이(새 색·무늬·희귀)** — 유전자별 73% 엄마 유전 / 27% 돌연변이 (`CAT_INHERIT_P = 0.73`), 체형은 항상 랜덤
  - 남아 떠도는 아기: **완전 새로운 랜덤 혈통**
  - **중복 회피**: 이미 키웠던 **`털색 + 무늬` 쌍(`12 × 15 = 180쌍`)**은 피해서 **아직 안 키운 쌍에서 우선 배정** (랜덤은 안 키운 쌍 균등 선택 · 출산 시 중복 쌍이면 한쪽은 엄마를 닮고 다른 쪽만 새로인 안 키운 쌍 우선). 사용 기록은 `cat_pr1~8`(base36 청크 · 170자 이하 · 시트 동기화). **체형은 조합/도감 계산에서 제외!**
- **별명 조합 예시**: `백호냥이`(실버 문+호랑이), `판다냥이`(흰색+판다), `식빵냥이`(꿀카라멜+식빵), `은하수냥이`(밤하늘+은하수+오드아이), `딸기우유냥이`(살구빛+하트)

## 5. 이벤트 (100개+ · 구현 127종) & 통합 `📖 고양이 일기장`
- **자연 친구 이모지 총동원** (바퀴벌레 제외): `🐜 🦗 🐞 🦋 🐝 🪲 🐌 🐛 🐸 🐢 🦎 🦆 🦢 🐦 🕊️ 🦉 🐿️ 🦔 🐇 🦝 🦊 🌸 🌻 🍀 🍂 ❄️ 🌈 ☔ ⭐`
- **카테고리 (총 127종)**:
  - **산책 55종** — 날씨(맑음·흐림·비·눈)·계절 조건별 + 럭키 `+2~3P` · **일상 깜짝/허당 에피소드**(`"지나가는 사람 발소리에 깜짝!"`, `"자동차 경적소리에 깜짝!"`, `"옆집 강아지가 짖어서 놀랐어요"`, `"까치가 간식을 슬쩍 노려봤어요"` 등)
  - **산책 2지선다 상호작용 8종** — 선택에 따라 다른 일기장 기록·보너스(`+1~2P`): 까치 간식 `[숨기기]`/`[나눠주기]`, 옆집 강아지 `[살금살금 피하기]`/`[늠름하게 앉아있기]`, 소나기 `[처마 밑 쉬기]`/`[물웅덩이 점프]`, 동네 할머니 `[애교 부리기]`/`[배 보여주기]`, 풀숲 `[엿보기]`/`[뛰어들기]`, 옆집 고양이 `[코 인사]`/`[같이 낮잠]`, 갈림길 `[꽃길로 가기]`/`[개울가로 가기]`, 무지개 `[빨리 뛰어가기]`/`[한참 바라보기]`
  - **일상 돌봄 32종** (밥 8 · 장난감 8 · 쓰다듬기 8 · 츄르 8)
  - **성장·가족 20종** — 이사 간 엄마/아빠의 엽서 12 · 산책 중 재회 8
  - **스페셜 12종** — 계절·날씨 조건
- **중복 방지**: 최근 본 이벤트는 셔플 큐(`cat_seen`, 최근 24개)로 한동안 재등장 안 함
- **통합 `📖 고양이 일기장` (2탭)**:
  - **`일기·가족`**: **우리 가족 앨범**(세대별 미니 고양이 카드) + 날짜순 타임라인 + 성장(`아기가 어린이가 되었어요!`) / 탄생 / 이사 카드 안에 **그 모습 그대로의 가족 사진** 포함
  - **`무늬 도감`**: 발견한 털색·무늬·귀·꼬리·눈·희귀 특성 자동 체크 (`n / 37 발견!`, 희귀 `n / 8`) — **체형 제외**
- **일기 정리**: 최근 60개 유지 (`cat_d_<seq>` · `cat_dseq`)

## 6. 저장 키 (Google Sheets State 동기화 · `FLAG_PREFIXES` 에 `"cat_"` 등록)
- `cat_cur` = `fur.pat.ear.tail.eye.body.sex` (현재 고양이 · 동거 중이면 새 아기)
- `cat_day` · `cat_last` · `cat_gen` · `cat_sexhist` · `cat_wn`
- `cat_inv` = `사료|장난감|츄르개수` · `cat_today` = `YYYY-MM-DD|오늘 돌봄 문자(f,t,p,c,w)`
- `cat_cohab` = `부모유전자|동거일수(1~2)` · `cat_preg` = `0..2` (임신 중 출석 일수)
- `cat_dex_f` · `cat_dex_p` · `cat_dex_e` · `cat_dex_t` · `cat_dex_y` (도감)
- `cat_pr1`~`cat_pr8` (키운 털색+무늬 쌍 180 · base36 청크)
- `cat_d_<seq>` · `cat_dseq` (일기) · `cat_fam_<gen>` (가족 앨범) · `cat_seen` (최근 본 이벤트 셔플 큐)
- `cat_name_<gen>` (고양이 이름) · `cat_wt_<YYYY-MM-DD>` (독서 산책권 사용 수)
- 로컬 전용: `sean_cat_weather_v1` (오늘 날씨 캐시 · 동기화 제외)

## 7. 회귀 방지
- 기존 `오늘`/`영어`/`수학`/`국어·한자` 탭·헤더·출석·지폐·뽑기·쿠폰 로직 그대로 유지. COMING SOON 하루 1회 공지 팝업은 정식 오픈(v3.27)으로 **비활성화**(`CAT_TEASER_ENABLED = false`).
- 고양이집은 별도 전체 화면 레이어(`#catGameLayer`, z-index 95)로 기존 `render()` DOM 을 건드리지 않음. 출석 틱(`runDailyAttendanceFlow`)에서만 `catGameTick(day)` 호출(PREVIEW 제외).
- 라이브 Google Sheets 데이터(`padj_*`·`cpnp_*`·`cfg_*` 등)는 사용자가 실제로 고양이를 키울 때만 새 `padj_<ts>_*` / `cat_*` 키가 추가됨. 데모는 PREVIEW 메모리 저장소만 사용.

## v3.30 (2026-12-30) — 일일 지급 1회 보장 · 책장 · 희귀 15% · 도감 첫 만남 날짜 · 태블릿 가로

### 하루 1회 보장 (시트 동기화 게이트)
- **`catGameTick`**: `catSyncReady()`(= 시트 API 미설정 기기이거나 `sync.loaded` 성공) 전에는 **절대 `cat_day` 증가·츄르 지급 안 함**(`{deferred:true}`). 이후에도 날짜 잠금 `cat_att_<YYYY-MM-DD>="1"` + `cat_last` 이중 방어 → **모든 기기 통틀어 하루 +1**.
- **무료 산책**: `cat_walk_<YYYY-MM-DD>="1"` 로 하루 1회. **산책권**은 `rd_today_<날짜>`(=「오늘 책 봤어요!」 버튼)로만 하루 1장(`cat_wt_<날짜>` 사용 수 최대 1). 자동 지급 경로 없음.
- **츄르**: 돌봄 `c` 는 하루 1회(두 번째부터 안내 토스트). → **v3.47에서 일일 횟수 제한 해제**(보유 개수만큼 지급 · 0개일 때만 거부 · `catCareAdd("c")` 는 하루 첫 1회 아직 안 줬을 때만 해서 일기 중복 없음).
- **`mergeSyncState`**: 날짜 잠금 키(`cat_att_`·`cat_walk_`·`rd_today_`) OR 유지 · `cat_day`/`cat_gen`/`cat_wn`/`cat_wt_` 최신(큰 값) 유지 · 시트에 오늘 출석이 있는데 이 기기 대기값에 오늘 잠금이 없으면 출석 파생 대기값을 버리고 시트 값을 따름(어제 상태 기기가 오늘 값을 덮어쓰지 않음).

### 책장 · 희귀 · 도감 · 화면
- `📚 책장`(고양이방) = 독서통장 `다 본 책` 탭과 같은 책장. `readingFinishedList()` 기준.
- 희귀 확률: 털색·무늬 각각 일반 85 : 희귀 15 (미발견 희귀는 ×4) — `CAT_RARE_TIER_P = 0.15`, 화면에 확률 표기 없음.
- 도감 첫 만남 날짜 `cat_pdt_<무늬번호>` = `YYYY-MM-DD` (처음 한 번만 · 카드·털색 팝업 표시, 없으면 `—`).
- 태블릿 가로: `.cat-main` = 세로 꽉 + `aspect-ratio: 756/1344`, `.cat-panel` = `flex: 1 1 0; min-width: 0`. 고양이 크기·발 위치는 방 카드/배경 커버 스케일 px 비례(`catRoomStage`) → 러그 가운데 안착, 칩 3·버튼 5 잘림 0.
- 무늬 얼굴 보정: `CAT_FACE_GEO`(에셋 8종 눈·머즐·머리) 기준 — 점박이·표범·얼룩말은 얼굴 구역 자동 회피(+`catClearFaceZones`), 젖소·삼색은 몸통만, 샴은 배 중심+귀끝·얼굴·발끝·꼬리끝, 판다는 눈 패치, 여우는 머즐·가슴·꼬리끝. `cat_adult_chubby`·`cat_adult_big` 마스크 크림 비침 정리. 턱시도·별하트 기존 좌표 유지.

### 새 저장 키 (`cat_`·`rd_` 접두사 · 200자 이하)
| 키 | 값 | 뜻 |
|---|---|---|
| `cat_att_<YYYY-MM-DD>` | `"1"` | 그 날짜 출석(성장 +1·츄르 +1) 완료 잠금 |
| `cat_walk_<YYYY-MM-DD>` | `"1"` | 그 날짜 무료 산책 사용 잠금 |
| `cat_pdt_<무늬번호>` | `YYYY-MM-DD` | 무늬 첫 해금 날짜 |
| `rd_today_<YYYY-MM-DD>` | `"1"` | 「오늘 책 봤어요!」로 받은 🚶 산책권 지급 기록 |


## v3.32 (2026-12-30) — 생동감 포즈 · 방 안 자유 이동 · 일러스트 젖병 · 손+웨이브 쓰다듬기

### 새 에셋 (`assets/cat/`)
| 파일 | 내용 | 크기 |
|---|---|---|
| `bottle_baby.webp` | 파스텔 크림·하늘색 아기 젖병 일러스트(짙은 갈색 외곽선, 투명 · nipple 왼쪽) | 333×150 · 8KB |
| `pet_hand.webp` | 따뜻한 일러스트 손 + 양옆 웨이브 4줄(투명 WebP · 이모지 0) — v3.33에서 `pet_hand.svg` 교체 | 420×217 · 12KB |
| `cat_cushion.webp` + `_m` | 방석 위 동그랗게 말려 자는 모습(감은 눈 · 흰 털 베이스+마스크) | 450×320 · 22KB/7KB |
| `cat_window.webp` + `_m` | 창틀 짚고 일어서 밖 구경하는 뒷모습(뒷모습 기하 `back:true`) | 435×540 · 22KB/5KB |
| `cat_look.webp` + `_m` | 고개를 살짝 왼쪽으로 돌린 앉은 모습(성인 normal·petite 전용, 오른쪽은 `--flip:-1` 반전) | 405×540 · 29KB/9KB |
| `cat_scratch.webp` + `_m` | 뒷다리로 서서 앞발을 뻗어 기둥을 긁는 모습 | 415×540 · 32KB/7KB |

### 방 안 자유 이동 (`CAT_SPOT_DEF`)
- 러그 중앙(rug · x .50, y .856) · 책탑 근처(books · .66, .842) · 방석(cushion · .625, .422 · `cat_cushion` · k 0.61) · 창가(window · .17, .452 · `cat_window` · k 0.66 · 아기/어린이는 창틀 위 y .300) · 캣타워 기둥(tower · .748, .443 · `cat_scratch` · k 0.66).
- 4~13초 머문 뒤 `CAT_ROAM_NEXT` 가중치로 다음 스팟 선택 → `roam-walk`(통통 걸음) + left/bottom/width transition(1.1~2.4초) + 좌우 반전(`--flip`) → 도착 시 포즈 클래스(`pose-cushion`·`pose-window`·`pose-tower`)·에셋·스킨 교체.
- 하단 액션(사료·장난감·쓰다듬기·츄르·산책) 또는 방 터치 시 `catGoRugNow()` 로 즉시 러그 복귀. 점선 동선 없음.
- 캣타워: `.cat-scratch-fx`(배경 기둥 좌표 기준 · 작은 선 3줄 · 이모지 0) + `catSound("scratch")`(1.25초 간격).
- 검수 훅: `state.catForceSpot`('rug'|'cushion'|'window'|'tower'|'books') · `CatGame.forceSpot(id)` · `?catspot=` · `?catexpr=blink|happy`. 강제 스팟 중에는 자유 이동을 멈춘다.

### 정면 대기 생동감 · 표정 오버레이
- 숨쉬기 `catBreathe`(기본 img 애니메이션) · 2.5~5.5초마다 `catSetExpr("blink")` 130ms · 3.6~6.4초마다 `CAT_IDLE_KINDS = [lookL, lookR, tilt, stretch, doze, hop, tail]`.
- 표정 오버레이(`catDrawExprOverlay`): 완성된 스킨 위에 `CAT_EYE_BOX`(에셋별 실제 눈 타원) 주변 털색을 샘플링해 눈을 덮고, `blink`=나긋한 감은 눈 곡선 / `happy`=웃는 눈 `^ ^`. 스킨 캐시 키에 expr 포함. 포즈 에셋(`cushion`·`window`·`scratch`)은 자체 표정 사용(오버레이 0).
- 놀아주기 중 `catPlayLookStartIf`: 0.43초마다 `catApplyLook(l/r)` — `cat_look` 스킨 교체 + `--flip` 으로 장난감 방향을 따라 고개 회전. 다른 체형·단계는 `--tilt` ±6deg 로 대체.

### 쓰다듬기 (이모지 0)
- 떠다니던 하트·반짝이(`catSpawnHeartAt`, `.cat-pet-fx`, `.cp-pet-hearts`, 쓰다듬기 `cat-fx-hearts`) 제거. 츄르 등 다른 반응의 하트는 유지.
- 드래그: `.cat-pet-hand`(v3.33 `pet_hand.webp`)가 포인터를 따라 이동, `--pet-lean`(±4deg)으로 고양이가 손길 쪽으로 기움, `happy` 스킨, 골골 사운드.
- 하단 `쓰다듬기` 버튼(fx pet): 같은 손+웨이브를 머리 위에 띄우고 `is-stroke` 스트로크 모션. 말풍선은 이모지 없이 텍스트만(일기장 기록은 기존대로).

### 젖병 · 놀아주기
- `catFxPropHtml` 젖병 = `img.cat-bottle-img`(bottle_baby.webp) · 앵커는 입 오른쪽 옆(머즐 오른쪽 56%) · `transform-origin: 0% 52%` 회전(30deg)으로 nipple 이 입가에, `cpBottleSuck` 꼴깍꼴깍. 기존 `catBottleSvg` 제거.
- 놀아주기: 털실공 굴러가기(1.0초)·깃털 낚싯대(0.62초)·레이저·숨바꼭질 CSS 강화 + 고개 추적.

### 회귀
- 기존 에셋 8종의 스킨 렌더 경로·캐시 키(표정 없음) 불변 · 공유 블록·`parent.html`·`Code.gs`·`data/*.json` 변경 0 · `sync.loaded` 게이트·하루 1회 잠금 유지.


## v3.33 (2026-12-30) — 일러스트 손·책탑 소품 · CC0 실제 음원 · 가구 터치 이동 · N일째 보정

### 새 에셋 (`assets/cat/`)
| 파일 | 내용 | 크기 |
|---|---|---|
| `pet_hand.webp` | 따뜻한 일러스트 손 + 양옆 웨이브(투명 WebP · 손 안쪽 흰 소매 유지 · 손가락 사이 빈틈만 투명) — `pet_hand.svg` 제거 | 420×217 · 12KB |
| `book_tower_prop.webp` | 동화풍 책 4권 탑 소품(파스텔 민트·코랄·노랑·하늘 · 흰 페이지 유지 · 투명 WebP) | 360×301 · 20KB |
| `audio/meow.mp3` | **CC0 1.0** "Cat Purr And Meow" by skymary (sfxfree.com `fs-412016-cat-purr-and-meow`) 1.93~2.62초 야옹 구간 | 0.69초 · 6.1KB |
| `audio/purr.mp3` | 같은 음원 0.08~1.88초 골골 구간 | 1.8초 · 14.9KB |

- 출처: https://sfxfree.com/sound/fs-412016-cat-purr-and-meow — License: CC0 1.0 (Public Domain).
- 쓰다듬기 손: 포인터 드래그·하단 `쓰다듬기` 버튼에서 `catPetStroke` 좌우 살랑(rotate -10°~+5° · translateX ±9%), 고양이 `^ ^`·기울기 유지, 이모지 0.
- 책탑 소품: 방 오른쪽 아래 러그 옆 바닥(`#catBookshelfBtn`) · 탭하면 기존 `북적북적 책탑` 모달 · 완독 권수 `N권` 배지 유지.
- 소리: Web Audio 기계 합성음 제거 → `catPlaySound(name, opt)` 가 `Audio` 로 `meow.mp3`·`purr.mp3` 재생(`volume` 0.55~0.68, 아기 `meowBaby` `playbackRate 1.30`, 드래그 골골은 이어 재생). 기본 소리 켬 · 🔊/🔇 로컬 토글(`seanboard_cat_mute`) 유지. `hop`·`scratch` 비프음은 생략(시각 모션만).

### 가구 터치 이동
- `.cat-hit-layer` 위 투명 `.cat-hit` 3곳 — 베이지 방석(cushion) · 왼쪽 창가(window) · 오른쪽 캣타워 기둥(tower), 방 배경 좌표(756×1200) → 커버 크롭 비율로 % 변환.
- `z-index:1` (책탑·이름표·날씨 칩 z2 · 음소거 z4보다 아래) 라 겹쳐도 버튼을 가리지 않는다. 러그와는 겹치지 않는다.
- 톡 누르면 `catFurnitureGo(spot)` → `catRoamWalkTo(spot)` 즉시 `roam-walk` → 도착 시 `pose-cushion`·`pose-window`·`pose-tower`. 같은 가구에 이미 있으면 기존 러그 복귀·쓰다듬기 흐름 유지.
- 자동 랜덤 이동 체류 `catSpotStayMs`: 방석 5.5~9 · 창가 4.2~7 · 캣타워 4~6.6 · 책탑 4~6.2 · 러그 4.5~9초(전체 4~9초). 바닥 점선 동선 0 유지.

### N일째 함께해요! 보정 (v3.30 이전 중복 출석)
- 원인: Google Sheets 가 `cat_last` 셀을 날짜(Date)로 저장해 `Code.gs` 의 `String(value)` 가 `"Wed Dec 30 2026 00:00:00 GMT+0900 (Korean Standard Time)"` 를 돌려주면 `catGameTick()` 의 `st.last === d` 가 항상 false → v3.30 날짜 잠금(`cat_att_<날짜>`) 이전에 앱을 열 때마다 `cat_day` 가 +1.
- 수정: `catNormDayKey()` 가 `"YYYY-MM-DD"` · Date 문자열 · ISO(KST +9) 를 모두 `YYYY-MM-DD` 로 정규화하고, `catDayCapToday()` 가 가장 최근 `birth` 일기 날짜부터 오늘까지의 달력 일수(같은 날 최대 1)로 `cat_day` 상한을 둔다. `catState()` 는 보정된 `day`·`last`를 읽고, `catGameTick()` 은 오늘 중복 틱에서 `cat_last`·`cat_day`·`cat_att_<오늘>` 을 저장소에 복구한다.


## v3.34 (2026-12-30) — 츄르 입 위치 보정 (아기·어린이·어른 체형 5종)

- **원인**: 츄르 좌표가 `actorCx + 4%` · `oldMouthY(이미지 높이 60%)` 라는 일괄 공식이었고, `CAT_ASSET_ASPECT` 의 `cat_adult_petite`(440/405 → 실제 330×440) · `cat_adult_slim`(540/405 → 실제 438×540) 가 옛 파일 크기라 머즐 y 계산이 어긋났다.
- **수정**: `catFxPropHtml` 츄르 = 젖병과 같은 `fp.mouth`(체형별 `CAT_FACE_GEO.muzzle`) 기준 `mouth.x + (mouthRx - mouth.x) * 0.28` · `mouth.y - 0.4%`. `.cp-churu` 는 0×0 기준점(`left: var(--cp-x); bottom: var(--cp-y)`)이고 `.cp-churu img` 가 츄르 뜯는 팁(`42.1% 19.7%`, `translate(-42.1%, -19.7%) rotate(-48deg)`)을 기준점에 맞추므로 어느 체형이든 팁이 입 바로 옆에 닿는다. `cpChuruIn`/`cpChuruWiggle` 은 `transform` 으로만 움직여 팁(입)을 축으로 살랑인다. `CAT_ASSET_ASPECT.cat_adult_petite = 440/330`, `cat_adult_slim = 540/438` 로 보정(젖병·손 높이 계산도 함께 정확해짐).
- 검증: `baby` · `kid` · `adult_petite` · `adult_slim` · `adult_normal` · `adult_chubby` · `adult_big` 7종 스크린샷 눈 검수 + Playwright(팁 위치 dx 0.023~0.026 · dy 0.004~0.011 of actor ≈ 입 바로 오른쪽).


## v3.35 (2026-12-30) — 사료·장난감 동기화 OR 병합 · cat_today union · 무한 돌봄 · 산책 3회 상한 · 장난감 3종

### mergeSyncState (공유 [MERGE] 블록 — index.html · parent.html 바이트 동일)
- **버그**: 시트에 오늘 출석(`cat_att_<오늘>="1"`)이 있는 상태에서 이 기기의 대기열에 출석 키가 없으면 `cat_inv`·`cat_today` 를 통째로 시트 값으로 덮어 → 새로 산 사료·장난감 `1`(10P 차감 후)이 즉시 `0` 으로 소멸, 오늘 돌봄(`f`/`t`/`p`/`c`/`w`)도 나갔다 오면 초기화.
- **cat_inv**: 같은 세대(`cat_gen` 동일) 안에서는 사료·장난감을 `Math.max`(OR) 로 병합, 츄르는 양쪽 출석 주장 시 `max` · 시트 출석 완료 시 시트 값 · 기본은 대기값 우선. `cat_gen` 이 더 큰 쪽(새 세대)이 있으면 그 세대의 `cat_inv` 를 그대로 따른다(이전 세대 `1|1` 부활 금지). 한쪽에 `cat_gen` 이 없으면 상대 세대와 같은 세대로 본다.
- **cat_today**: `"YYYY-MM-DD|글자"` — 같은 날짜면 글자 합집합(union), 다르면 더 늦은 날짜, 새 세대면 새 세대 값.
- 중복 출석 방어는 유지: 시트 출석 완료 + 대기열에 오늘 출석 키 없음 → `cat_day`·`cat_last`·`cat_wn`·`cat_cur`·`cat_sexhist` 등은 시트 값, `cat_wn ≤ 0` 등 기존 규칙 그대로.

### 무한 돌봄 (v3.35)
- `catActFeed` · `catActToy` · `catActPet`: 하루 1회 차단 제거. 사료/장난감 보유 확인(`!st.inv.food` → 구매 확인)은 유지. 하루 첫 1회만 `catCareAdd` + `catDiaryAdd`(일기 1건), 이후엔 연출·소리·반응만 매번 재생.
- 도크: `밥 주기` · `놀아주기` · `무료`(완료 `done` 클래스·`오늘 줬어요` 등 없음). 츄르 하루 1개·출석 성장 `+1일`·출석 츄르 `+1`·무료 산책 1회·포인트 지급 한도는 유지.

### 산책 하루 3회 상한
- `CAT_WALK_MAX_DAY = 3`. `cat_wt_<날짜>` = 오늘 총 산책 횟수(무료 포함, `mergeSyncState` `Math.max` 유지).
- `catWalkFreeDone` · `catWalkTotalToday` · `catWalkTicketUsed(= 총 − 무료 1)` · `catWalkTicketLeft(= 산책권 수 − 사용)`.
- `catStartWalk`: 총 횟수 `>= 3` → `"오늘은 산책 3번을 다 다녀왔어요! 내일 또 나가자 🐾"` 차단. 무료 산책 = `cat_wt_=1`, 산책권 산책 = `cat_wt_+1`. 도크 보조 문구 `오늘 X/3회`.

### applyRollover 가드
- `!PREVIEW && cfgApi() && !sync.loaded` 이면 `applyRollover` 가 `{skipped:true}` 를 돌려주고 `cpn_auto_*`·`ad_*` 를 기록하지 않는다. `ensureDefaultsAndRollover` 는 `bootDone = !(rollRes && rollRes.skipped)` 로 다음 동기화에서 재시도.
- `pointsLedger` (공유 [POINTS] 블록): `padj_` 값이 `"0"`/빈 값이면 행을 만들지 않는다.

### 동화풍 장난감 3종 (`assets/cat/`)
| 파일 | 내용 | 크기 |
|---|---|---|
| `toy_yarn.webp` | 파스텔 베리핑크 털실공 + 풀린 실 — `cp-yarn` 좌우 통통 바운스 | 338×340 · 25KB |
| `toy_wand.webp` | 나무 깃털 낚싯대(깃털 2개·방울) — `cp-wand` 살랑 흔들기 | 323×340 · 14KB |
| `toy_mouse.webp` | 민트그레이 펠트 생쥐 인형 — `cp-mouse` 휙휙 좌우 달리기(방향 반전) + `fx-mouse` | 340×239 · 14KB |

- `catActToy` 놀아주기 5종: `yarn` · `feather` · `mouse` · `laser` · `hide`(기존 레이저·숨바꼭질 유지). 흰 배경 제거 투명 WebP(가장자리 디컨태미네이션).


## v3.36 (2026-12-30) — 일생 7일 · 쌍둥이 아기 고양이(비공개 10%) · 인앱 한글 두벌식 키보드

### 일생 = 일주일 (7일) · `cat_gstart`
- `CAT_STAGES`: `baby` 1~2일(max 2) · `child` 3~4일(3~4) · `adult` 5~6일(5~6). `CAT_LIFE_DAYS = 7` · `CAT_GRADUATE_DAY = 7` · `CAT_UNLOCK_DAY = 5` · `CAT_PREG_DAYS = 2`.
- 7일째 출석(`nextDay >= 7`) → 옛 고양이 **졸업 일기**(type `graduate` · 🎓) + 새 세대(`cat_gen + 1`, `cat_day = 1`, `cat_gstart = 오늘`, 사료·장난감 보유 리셋) + 새 세대 탄생 일기.
- 세대 시작 날짜 키 `cat_gstart`(신규 `cat_` 키 · 200자 이하 · 동기화): `catDayCapToday` 가 이 날짜부터의 달력 일수로 상한을 잡는다. 없으면 출생 일기 날짜 폴백 → 다음 출석에서 `오늘 − (cat_day − 1)` 로 채움. 공유 `[MERGE]` 의 새 세대 override·drop-pending 목록에 `cat_gstart` 포함.
- 짝 만나기 흐름: 5일째~ 어른 산책(1번째 25% → 40% → 65% → 100%) → 여아 임신(`cat_preg 0→1`) → 7일째 출석에서 출산·졸업·새 세대 / 남아 입양 → `cat_cohab = 부모|1`, 다음 출석 동거 2일차, 7일째(또는 `days >= 2`) 새 세대.

### 쌍둥이 아기 고양이 (비공개 10% · 화면 문구에 절대 표시 안 함)
- `CAT_TWIN_P = 0.10`. `catWithPossibleTwin(first, rnd)` → 10% 확률로 `[first, catTwinOf(first, rnd)]`, 아니면 `[first]`. 첫 고양이·출산·입양 등 모든 새 세대 생성에 적용.
- `catTwinOf(base, rnd)`: 6개 형질(털색·무늬·귀·꼬리·눈색·체형) 중 **4개 동일(1개 다름) 또는 5개 동일(2개 다름)** 50:50, 성별 동일. `catTraitSameCount(a, b)` 로 검증.
- 저장: `cat_cur = "pack1+pack2"` · `catUnpack` 은 첫째 · `catUnpackList` 는 둘 다. 둘째 이름 `cat_name_<gen>b` · 가족 `cat_fam_<gen>b`(slot 2) · 도감·`catUniqueComboSet` 은 `+` 를 나눠 두 조합 모두 집계. `catFamilyAll()` 은 `{gen, slot, snap, role}` 정렬 · `catFamilyHasTwin(gen)`.
- 방 배치(`catRoomActors`): 쌍둥이면 `catCanRoam()` false → 러그 위 2마리 나란히(폭 0.80배 + 합산 폭 클램프, 좌우 2% 여백 보장, 겹침 0). 동거+쌍둥이는 부모 + 아기 2마리 3배치(폭 자동 축소). 액터 `data-twin="1|2"` · `data-catkey="cur|twin|parent"` · 클래스 `cat-twin tw1/tw2`(CSS 애니메이션 딜레이 다름).
- 둘째 독자 타이머: `catTwinBlinkSchedule`(2.1~4.8초 · 110~200ms) · `catTwinIdleSchedule`(3.3~6.5초 · idle-tilt/tail/hop/stretch) · `catTwinRefreshSkin`. 첫째는 기존 `catBlinkSchedule`/`catIdleSchedule` 그대로.
- 공유 1세트: 사료·장난감·돌봄·츄르·산책·출석 모두 기존 1마리 로직 그대로(중복 차감 없음). 이름 변경 모달은 쌍둥이면 `#catNameTab1/2` 첫째·둘째 탭으로 각각 수정, 저장 시 두 슬롯 모두 반영.
- 시연 장면: `?preview=1&catdemo=twin`(보리·모찌 · 5/6형질 동일) · `&catname=1` 로 이름 키보드 모달까지 열어 검수.

### 인앱 한글 두벌식 키보드 (이름 짓기 모달)
- 안드로이드 전체화면/WebView 에서 OS 키보드가 안 뜨는 문제 해결: `<input readonly inputmode="none" autocomplete="off" ...>` + 모달 안 터치 키보드 `#catNameKb`(4줄: 10/9/9/3 · 키 최소 44px · `data-kb="char|shift|lang|space|back|done"`).
- 순수 조합기: `HANGUL_CHO`·`HANGUL_JUNG`·`HANGUL_JONG` · `HANGUL_JUNG_COMBINE/DECOMP`(ㅘㅙㅚㅝㅞㅟㅢ) · `HANGUL_JONG_COMBINE/SPLIT`(ㄳㄵㄶㄺㄻㄼㄽㄾㄿㅀㅄ) · `hangulType` · `hangulBackspace` · `hangulComposeStr` · `hangulFlush` · `hangulDisplay`. 도깨비불(값+ㅏ→갑사 · 닭+ㅏ→달가 · 각+ㅏ→가가), 겹받침 결합(박사), Shift 쌍자음·ㅒ/ㅖ, 한/영(qwerty), 스페이스, 지우기(←), 완료.
- 상태: `state.catNameOpen` · `catNameSlot(1|2)` · `catNameDrafts{1,2}` · `catNameIme{text, comp:{cho,jung,jong}}` · `catNameMode("ko"|"en")` · `catNameShift`. `CAT_NAME_MAX`(10) 초과 시 스냅샷 복원.
- PC 물리 키보드: `document` keydown 캡처(모달 열림 시만) — 두벌식 자리(`CAT_KO_KEYMAP`: KeyR=ㄱ · KeyK=ㅏ · KeyA=ㅁ … · Shift 쌍자음), Esc 취소 · Enter 저장 · Backspace · Space.
- 기존 🎲 랜덤 이름 추천 버튼 유지(쌍둥이는 다른 슬롯 이름과 겹치지 않게).

### 회귀·검증
- v3.35 이하 회귀: 출석 하루 1회 `cat_att_` 가드 · 출석 츄르 +1 · 산책 3회 상한 · 무한 돌봄 · 사료·장난감 OR 병합.
- QuickJS 661/661 · Playwright 85/85 (`390×844` · `1024×768` · `1280×720` · 콘솔 에러 0) · v3.35 Playwright 42/42 · 검수 캡처 `downloads/seanboard_v336_*.png` 5종.

## v3.37 (2026-12-30) — 음식 8종·츄르·장난감 6종 일러스트 · 도감 첫 만남 날짜 근본 수정 · 인앱 키보드 공용화

### 먹이 일러스트 8종 (코드 SVG 제거)
| 파일 | 내용 | 표시 폭 |
|---|---|---|
| `bowl_kibble.webp` | 파란 밥그릇 사료 | 86px |
| `bowl_tuna.webp` | 참치 캔(뚜껑 열림) | 66px |
| `bowl_salmon.webp` | 연어 캔(뚜껑 열림) | 66px |
| `bowl_milk.webp` | 우유 볼 | 88px |
| `bowl_biscuit.webp` | 생선 모양 비스킷 접시 | 86px |
| `bowl_chicken.webp` | 촉촉 닭가슴살 볼 | 88px |
| `bowl_treats.webp` | 고양이 얼굴 그릇 + 동결건조 새우 트릿 | 78px |
| `bowl_grass.webp` | 캣그라스 화분(발바닥 각인) | 62px |

- `CAT_FOOD_META`(밥 종류별 `img`·`w`·`label`·`lines` 대사 2줄) · `CAT_BOWL_KINDS` 8종. `catBowlSvg(kind)` 는 이름만 유지하고 `<img class="cat-bowl-img" src="assets/cat/bowl_<k>.webp">` 만 돌려준다(알 수 없는 종류는 사료로 폴백) — **코드 SVG 0**.
- `catActFeed`: 어른·어린이는 8종 중 하나가 뿅(아기 20% 섞기·아기 80% 젖병 그대로), 말풍선은 그 아이템의 대사(예: "캣그라스 새싹을 조심조심 뜯어 먹어요"). 일기·돌봄 기록은 기존 하루 1건 규칙 유지, `state.catForceBowl` 로 검수용 강제 지정.

### 츄르 일러스트 (`churu_stick.webp` 268×360)
- 옛 `churu_icon.svg` 파일 삭제 — 방 안 츄르 먹이기 소품 · 도크 `츄르` 버튼 · 보유 칩 아이콘이 모두 같은 일러스트.
- 뜯은 팁(92.6% 16.7%)을 0×0 기준점(`--cp-x`/`--cp-y` = `fp.mouth` 기반 입 옆)에 맞추고 `scaleX(-1)` 로 좌우 반전 → 봉지 몸통이 입 오른쪽 아래로. `cpChuruIn`/`cpChuruWiggle` 은 기존대로 팁을 축으로 살랑.

### 장난감 6종 일러스트 (`assets/cat/`)
| 파일 | 내용 | 애니메이션 |
|---|---|---|
| `toy_bell.webp` 359×360 | 노랑·민트 격자 방울공(구멍으로 러그가 비침 · 내부 방울) | `cpBellRoll` 좌우 굴러가기 + `cpBellSpin` 회전 |
| `toy_fish.webp` 360×176 | 캣닙 물고기 인형(민트블루) | `cpFishSway` 좌우 + `cpFishHop` 톡톡 튕기기 |
| `toy_box.webp` 360×272 | 택배 상자(발바닥 각인) | `cpBoxBounce` 들썩 + `cpBoxTilt` 기웃 |
| `toy_yarn.webp` · `toy_wand.webp` · `toy_mouse.webp` | v3.35 그대로 | 털실공·깃털 낚싯대·생쥐 |

- `catActToy` 놀아주기 8종: `yarn` · `feather` · `mouse` · `bell` · `fish` · `box`(일러스트 6) + `laser` · `hide`. 아이템별 대사 1줄, `state.catForcePlay` 로 검수용 강제 지정.
- 이미지 처리: 순백 배경만 외곽 flood-fill 투명화(내부 흰 우유·흰 물고기·크림 츄르·금속 하이라이트 보존), 방울공만 테두리와 닿지 않은 밝은 순백(격자 구멍)을 추가로 투명화하고 옅은 색 번짐을 어두운 외곽선까지 확장. 최대 360px · premultiplied 리샘플(흰 테두리 번짐 0) · 모서리 알파 0.

### 도감 「첫 만남 날짜」 근본 수정 (`cat_pdt_<i>`)
- `catPatFirstDate(i)` 가 `catNormDayKey()` 를 거치게 수정 — Google Sheets 가 날짜 셀을 `"Wed Dec 30 2026 00:00:00 GMT+0900 (...)"` 로 돌려줘도 `"2026-12-30"` 으로 복구(ISO 문자열도 한국 날짜).
- `catDexRecord`: v3.30 이전에 이미 발견된 무늬(`cat_dex_p` 에는 있는데 `cat_pdt_<i>` 없음)도 **자동 백필** — `catPatBackfillDate(i)` 우선순위 `cat_gstart`(세대 시작일) → `cat_d_1`(첫 일기 날짜) → 오늘. 이미 정상 날짜가 있으면 절대 덮어쓰지 않고, 잘못된 값만 교정.
- 라이브 시트 보정: `cat_pdt_7`(콩이) = 2026-12-30 1건만 기록(백업 후, 2회 재조회 동일 · 다른 키 변경 0). 시트가 날짜 셀을 Date 로 저장해 다시 Date 문자열로 돌려주지만 앱이 정규화해 `첫 만남 2026-12-30` 으로 표시.

### 인앱 한글 두벌식 키보드 공용화 (독서통장 「다른 책 봤어요!」)
- v3.36 키보드를 `imeCtxFor(kind)` 컨텍스트(`name` | `rd`)로 일반화: `imeObj` · `imeFlush` · `imeSyncInput` · `imeTypeJamo` · `imeTypeLetter` · `imeBackspace` · `imeKbSync` · `imeKbRows` · `imeKbHtml` · `imeKbPress`. 기존 `catName*` 함수는 그대로 이름만 유지한 래퍼(기존 id `#catNameKb*` 보존).
- 다른 책 모달: `#rdOtherTitleInput` `<input readonly inputmode="none">` + `#rdKb`(4줄 10/9/9/3 · 키 44px) · 최대 40자(`RD_OTHER_TITLE_MAX`, 기존 maxlength 유지) · 완료 버튼 = 저장 · Esc/취소 · Enter = 저장. PC 물리 키보드 두벌식도 같은 캡처 핸들러가 활성 모달(`catNameOpen` → `rdOtherOpen`)에 연결.
- 별점·느낌 칩을 눌러 모달을 다시 그려도 입력이 유지(조합 중 글자는 확정 후 재구성), 열림 상태 `state.rdOtherOpen` · `rdOtherIme` · `rdOtherShift` · `rdOtherMode`.

### 회귀·검증 (v3.37)
- QuickJS 735/735 · Playwright 128/128(`390×844` · `1024×768` · `1280×720` · 콘솔 에러 0) + v3.36 Playwright 회귀 85/85(제목 입력 readonly 1건만 키보드 입력으로 적응).
- 캡처: `downloads/seanboard_v337_kibble_390.png` · `_tuna_` · `_salmon_` · `_milk_` · `_churu_` · `_dex_date_` · `_treats_` · `_toy_bell_` · `_toy_box_` · `_book_kb_390.png`.


## v3.38 (2026-12-31) — 새 자리 4곳 · 🚶 산책권 칩 · 흰 번쩍임 제거
### 새 자리 4곳 (`CAT_SPOT_DEF` 9곳 · `.cat-hit` 7곳 · 로테이션 9곳)
| id | 자리 | 좌표 (배경 756×1200 기준) | 포즈 | 체류 |
|---|---|---|---|---|
| `cave` | 캣타워 동굴 안 | x 0.915 · y 0.289 · k 0.27 | `cushion` (웅크린 낮잠 · zZ) | 6.0~9.5초 |
| `shelf` | 캣타워 2층 플랫폼 | x 0.775 · y 0.272 · k 0.30 | 없음(서서 앉아 있기 · 포즈 에셋 없는 자리도 `.cat-hit` 톡 이동 허용) | 4.2~6.8초 |
| `sunny` | 창가 햇살 바닥 | x 0.215 · y 0.520 · k 0.74 | 없음 | 5.0~8.2초 |
| `box` | 택배 상자 안 | x 0.140 · y 0.930 · k 0.36 | `cushion` | 6.0~9.5초 |

- `catBoxPropHtml(dim)`: `assets/cat/toy_box.webp` 를 방 배경 좌표(0.030~0.250 · y 0.858)에 맞춰 `<img class="cat-box-prop">` 로 그린다(코드 SVG 0 · `pointer-events:none`). 좌표가 배경 기준이라 어떤 화면 비율에서도 상자와 고양이 자리가 함께 맞는다.
- `catFurnitureGo` 는 `CAT_SPOT_DEF[target]` 이기만 하면 이동(포즈 필수 조건 제거), `pointerdown` 의 `.cat-hit` 분기도 같은 조건. 로테이션 `CAT_ROAM_NEXT` 는 9곳 모두 서로를 목적지로 가진다.

### 🚶 산책권 칩
- `.cat-status-row` 네 번째 칩 `#catChipWalk` = `🚶 산책권 N개`(남은 산책권 `catWalkTicketLeft()` = 오늘 받은 산책권 − 산책권 사용분). 0이면 `is-off`(흐림).
- `catWalkChipText()` · `catWalkChipUpdate()` — `catUIRefresh` 마다 새로 그리고, `syncNow` 로 시트 값이 바뀌면 칩만 즉시 갱신.

### 흰 번쩍임 제거
- `.cat-hit:active { background: rgba(255,255,255,0.18); }` 삭제 → `.cat-hit:active { background: transparent; }`.
- 고양이방 모든 버튼·스팟·칩·소품·오버레이 버튼에 `-webkit-tap-highlight-color: transparent` (+ `-webkit-touch-callout: none`).

## v3.47 (2027-01-01) — 🐟 츄르 일일 횟수 제한 해제
- **`catActChuru`**: `if (catCareHas("c")) { showToast("오늘은 이미 츄르를 줬어요 🐟 (하루 1개)"); return; }` 차단 제거. **보유 츄르(`st.inv.churu > 0`)가 남아 있는 만큼 하루에 몇 번이든 지급** — 한 번 줄 때마다 `churu -= 1`(`cat_inv` 3번째 값), 0개가 되면 기존 `츄르가 없어요! 출석하면 하나씩 생겨요 🐟` 토스트로 거부.
- **일기·돌봄 기록은 하루 첫 1회만**: `!catCareHas("c")` 일 때만 `catCareAdd("c")` + `catPickUnseen(CAT_CARE_EVENTS.churu)` + `catDiaryAdd(... "✨오늘 산책 행운 버프!")`, 두 번째부터는 `catPick(...)` 반응만(일기 중복 없음). 산책 행운 버프(`catBuffActive`)는 `c` 문자가 그날 남아 있는 한 하루 종일 유지.
- **그대로 유지**: 츄르 스틱 소품·하트 애니메이션(`catFxPlay({kind:"churu"}, 3200)`) · 소리(`catSound("churu")`) · 특별 애교 포즈(`cute: true`) · `catGoRugNow()` 러그 복귀 · 도크 버튼 보조 문구(`N개` / `없음`)·상단 칩 `츄르 N개` · `cat_today` 합집합 · `cat_inv` 동기화 병합 · `parent.html` 공유 13블록 바이트 동일.
- **검증**: QuickJS 단위테스트(5개 → 5번 지급 0개, 6번째 거부, 일기 1건, 버프 유지, 무한 돌봄·산책·출석 회귀) · Playwright 390×844 연속 탭 · GitHub Pages 라이브 SHA-256 일치.

## 2027-01-01 — 🪶 깃털 낚싯대 좌표 수정 (장난감 막대기가 캣타워가 아니라 고양이 앞)
- **원인**: `.cp-wand` 가 `right: 8%; top: 16%; left: auto` 로 방 오른쪽 위(캣타워) 고정 좌표에 떠 있었다 — 놀아주기(`catActToy`)가 고양이를 러그 중앙으로 불러도 막대기만 캣타워 위에서 흔들렸다.
- **수정**: `.cp-wand` 를 0크기 앵커(손잡이 매듭, `--cp-x/--cp-y` 백분율)로 바꾸고 `catFxPropHtml("feather")` 가 고양이 기하(`fp` — actorCx · widthPx · feet · hFrac)에서 고양이 오른쪽 볼·가슴 앞에 깃털이 늘어지도록 매듭 위치를 계산한다. 이미지는 좌우 반전(`translate(68%, -6%) scaleX(-1)`)해 손잡이는 오른쪽 아래로, `cpWandSway` 는 매듭을 축으로 회전(−5°~+4°). 체형·단계(아기·어린이·성인 5체형·쌍둥이) 비례이고 방 밖으로 잘리지 않게 클램프.
- **부수 수정**: `CAT_ASSET_ASPECT.cat_look` 이 실물(405×540)과 반대로 `405/540` 이라 고개를 돌릴 때(`cat_look`) `fp.hFrac` 이 0.56배로 작아져 소품이 아래로 튀었다 → `540/405`. (놀이 2초 뒤 말풍선이 사라지며 재렌더될 때 막대기가 내려앉던 원인)
- **유지**: `shelf_ball_play`(캣타워 2층 공놀이 · 방울공 `toy_bell.webp`) 그대로 · 다른 놀잇감 7종(털실공·생쥐·방울공·물고기·상자·레이저·숨바꼭질) 그대로 · `index.html` 만 변경 · `parent.html`·`Code.gs`·`data/*`·공유 블록 무변경.

## v3.49 (2027-01-01) — 어린이 고양이 앉은 모습(`cat_kid_sit`) — 가만히 있을 땐 앉고, 이동·우다다·점프·공놀이는 뛴다

### 새 에셋 (`assets/cat/`)
| 파일 | 내용 | 크기 |
|---|---|---|
| `cat_kid_sit.webp` + `_m` | 어린이 고양이 **앉은 모습**(정면 · 입 벌리고 웃는 얼굴 · 왼쪽에 세운 꼬리 · 540×480 투명 WebP · 흰 털 베이스 + 마스크 R=털/G=홍채) | 43KB / 8KB |

- 입력: `downloads/cat_kid_sit_draft.png`(라이킷님 승인 2027-01-01 09:04, 흰 배경 544×483). 바깥과 이어진 순백 배경만 플러드필로 분리하고, 외곽선 안티앨리어스 경계는 잉크색 역혼합(unmix: alpha + 잉크 RGB)으로 프린지 0 · 내부 흰 부분(눈 하이라이트·치아 등)은 보존. 잘린 콘텐츠를 472px 높이로 `cat_kid.webp` 와 같은 540×480 캔버스·상하 4px 여백·비율(480/540)·스케일 0.76 에 맞췄다(콘텐츠 451×472, 좌우 여백 44/45px — 앉은 자세가 좁아서).
- 마스크 `cat_kid_sit_m.webp`(RGB · lossless WebP): R = 털 영역(분홍 귀 안쪽·볼터치·코·혀, 눈·외곽선 제외 · 눈 속 하이라이트 컴포넌트 제외), G = 홍채의 황금 영역. 기존 마스크와 같은 R=털/G=홍채 규칙.

### 표시 전환 (`catArtAsset` · `catActorAssetFor` · `catSyncKidActorAsset`)
- `stageId === "child"` 기본 에셋 = `cat_kid_sit`(앉은 모습): 기본 대기 · 자리(rug·books·sunny·shelf) · 쓰다듬기(happy) · 깜빡임(blink) · 사료/츄르/놀아주기 소품 · 일기·가족 앨범·도감·책탑 미니 아바타까지 모두 앉은 모습.
- **뛰는 모습(`cat_kid`)으로 전환**: `roam-walk`(걸어 이동) · `mo-zoomies` / `mo-zoom-hop`(우다다·폴짝 점프) · `mo-shelf-ball`(캣타워 공놀이). `catSyncKidActorAsset` 이 모션 시작·종료(`catMotionStart`·`catMotionFinish`·`catMotionStop`)와 `catRoamWalkTo` 에서 `img.src` 만 교체한다.
- 그대로 유지: `cushion`·`window`·`tower` 자리 포즈 에셋(cave·box = `cat_cushion` 포함) · 발라당(`mo-belly-roll`)·기지개(`mo-stretch-yawn`)·쓰다듬기 녹아내리기(`mo-pet-melt`)는 앉은 모습 위에서 CSS 모션만 · 아기·어른 5체형 · `cat_look` · 산책(`cat_walk_back`).
- 좌표 테이블 추가: `CAT_ART_SCALE.cat_kid_sit` = 0.76 · `CAT_ASSET_ASPECT.cat_kid_sit` = 480/540 · `CAT_FACE_GEO`(눈 0.523·0.738 / 머즐 0.648 / 머리 0.595) · `CAT_EYE_BOX` · `CAT_TUXEDO_GEO` · `CAT_TABBY_GEO` · `CAT_STARHEART_SPOTS`.
- 미리 로드 목록(고양이방 열기·데모 시드)에 `cat_kid`·`cat_kid_sit` 추가 → 전환 시 첫 로딩 깜빡임 없음.
- 공유 블록 13개 바이트 동일 유지 · `parent.html`·`Code.gs`·`data/*` 무변경.
