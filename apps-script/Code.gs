/**
 * Sean Board — Google 스프레드시트 중앙 동기화용 Apps Script
 * ------------------------------------------------------------------
 * 사용법
 *  1) 구글 스프레드시트를 새로 만듭니다.
 *  2) 확장 프로그램 → Apps Script 를 열고 이 파일 내용을 통째로 붙여넣습니다.
 *  3) 아래 SYNC_KEY 를 원하는 비밀번호로 바꿉니다. (웹앱 ⚙️ 설정의 "동기화 키"와 같은 값)
 *  4) 배포 → 새 배포 → 유형: 웹 앱 / 실행: 나 / 액세스: 모든 사용자 로 배포합니다.
 *  5) 배포 후 나오는 웹 앱 URL(.../exec)을 웹앱 ⚙️ 설정에 넣습니다.
 *
 * 시트 구성 (처음 동기화할 때 자동 생성)
 *  - State : key | value | updated_at   (체크 항목별 원본 데이터)
 *  - Daily : 날짜별 오늘 루틴 요약
 *            날짜 | Epic 1권 | Epic 2권 | 한자 | 기탄국어 | 기탄수학 | 윤선생 영어 | 업데이트
 *
 * 개인정보(이름·전화번호·이메일 등)는 저장하지 않습니다.
 */

// ▼ 동기화 비밀번호(PIN)를 원하는 값으로 바꿔 주세요.
//   비워 두거나 이 예시 문구 그대로면 키 검사 없이 동작합니다.
const SYNC_KEY = "여기에_원하는_비밀번호_입력";

const SHEET_STATE = "State";
const SHEET_DAILY = "Daily";
const STATE_HEADER = ["key", "value", "updated_at"];

// Daily 시트의 사람이 읽는 요약 열 (웹앱 "오늘 루틴" task id와 1:1)
const DAILY_COLS = [
  { id: "epic1", label: "Epic 1권" },
  { id: "epic2", label: "Epic 2권" },
  { id: "hanja", label: "한자" },
  { id: "guk", label: "기탄국어" },
  { id: "math", label: "기탄수학" },
  { id: "eng", label: "윤선생 영어" }
];

/** GET <웹앱 URL>?action=load&key=<KEY> → { ok: true, state: { key: "1"|"0" } } */
function doGet(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
    const params = (e && e.parameter) || {};
    const action = params.action || "load";
    if (!checkKey_(params.key)) return json_({ ok: false, error: "unauthorized" });
    if (action === "load") {
      return json_({ ok: true, state: readState_() });
    }
    return json_({ ok: false, error: "unknown_action" });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (err) {}
  }
}

/** POST (text/plain JSON) { action: "set", key: "<KEY>", items: { "<k>": "<v>" } } → { ok: true, updated: n } */
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
    const body = parseBody_(e);
    const key = body.key !== undefined && body.key !== null
      ? body.key
      : ((e && e.parameter && e.parameter.key) || "");
    if (!checkKey_(key)) return json_({ ok: false, error: "unauthorized" });
    const action = body.action || "set";
    if (action === "set") {
      const items = body.items && typeof body.items === "object" ? body.items : {};
      const updated = writeItems_(items);
      return json_({ ok: true, updated: updated });
    }
    return json_({ ok: false, error: "unknown_action" });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (err) {}
  }
}

/** SYNC_KEY가 비어 있거나 예시 문구 그대로면 키 검사 없이 동작 */
function checkKey_(key) {
  if (!SYNC_KEY || SYNC_KEY === "여기에_원하는_비밀번호_입력") return true;
  return String(key || "") === String(SYNC_KEY);
}

function parseBody_(e) {
  const raw = (e && e.postData && e.postData.contents) || "";
  if (raw) {
    try {
      const obj = JSON.parse(raw);
      if (obj && typeof obj === "object") return obj;
    } catch (err) {}
  }
  // form-urlencoded 로 들어온 경우의 보조 처리
  const p = (e && e.parameter) || {};
  const out = { action: p.action, key: p.key };
  if (p.items) {
    try { out.items = JSON.parse(p.items); } catch (err) {}
  }
  return out;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function spreadsheet_() {
  return SpreadsheetApp.getActiveSpreadsheet();
}

function ensureStateSheet_() {
  const ss = spreadsheet_();
  let sh = ss.getSheetByName(SHEET_STATE);
  if (!sh) {
    const sheets = ss.getSheets();
    // 새 스프레드시트의 빈 기본 시트(Sheet1/시트1)가 하나뿐이면 이름만 바꿔 재사용
    if (sheets.length === 1 && sheets[0].getLastRow() === 0 && /^(Sheet1|시트1)$/.test(sheets[0].getName())) {
      sh = sheets[0].setName(SHEET_STATE);
    } else {
      sh = ss.insertSheet(SHEET_STATE);
    }
  }
  if (sh.getLastRow() === 0) {
    sh.getRange(1, 1, 1, STATE_HEADER.length).setValues([STATE_HEADER]).setFontWeight("bold");
    sh.setFrozenRows(1);
  }
  return sh;
}

/** State 시트 전체를 { key: value } 객체로 읽어옴 */
function readState_() {
  const sh = ensureStateSheet_();
  const last = sh.getLastRow();
  const state = {};
  if (last < 2) return state;
  const values = sh.getRange(2, 1, last - 1, 2).getValues();
  for (let i = 0; i < values.length; i++) {
    const k = String(values[i][0] === null || values[i][0] === undefined ? "" : values[i][0]).trim();
    if (!k) continue;
    state[k] = String(values[i][1] === null || values[i][1] === undefined ? "" : values[i][1]);
  }
  return state;
}

/** key/value upsert. daily_* 키가 바뀌면 Daily 요약 시트도 갱신 */
function writeItems_(items) {
  const sh = ensureStateSheet_();
  const keys = Object.keys(items || {});
  if (!keys.length) return 0;

  const last = sh.getLastRow();
  const data = last >= 2 ? sh.getRange(2, 1, last - 1, 1).getValues() : [];
  const rowOf = {};
  for (let i = 0; i < data.length; i++) {
    const k = String(data[i][0]).trim();
    if (k && !(k in rowOf)) rowOf[k] = i + 2;
  }

  const tz = Session.getScriptTimeZone();
  const stamp = Utilities.formatDate(new Date(), tz, "yyyy-MM-dd HH:mm:ss");
  const appends = [];
  let count = 0;

  keys.forEach(function (rawKey) {
    const k = String(rawKey).trim();
    if (!k || k.length > 80 || !/^[A-Za-z0-9_.\-]+$/.test(k)) return;
    const v = items[rawKey] === null || items[rawKey] === undefined ? "" : String(items[rawKey]).slice(0, 200);
    if (rowOf[k]) {
      sh.getRange(rowOf[k], 2, 1, 2).setValues([[v, stamp]]);
    } else {
      appends.push([k, v, stamp]);
    }
    count++;
  });

  if (appends.length) {
    sh.getRange(sh.getLastRow() + 1, 1, appends.length, STATE_HEADER.length).setValues(appends);
  }

  let touchedDaily = false;
  keys.forEach(function (k) {
    if (String(k).indexOf("daily_") === 0) touchedDaily = true;
  });
  if (touchedDaily) refreshDaily_();
  return count;
}

/** State의 daily_YYYY-MM-DD_<task> 값을 날짜별 한 줄 요약으로 Daily 시트에 반영 */
function refreshDaily_() {
  const ss = spreadsheet_();
  const state = readState_();
  const byDate = {};
  Object.keys(state).forEach(function (k) {
    if (k.indexOf("daily_") !== 0) return;
    const m = k.slice(6).match(/^(\d{4}-\d{2}-\d{2})_(.+)$/);
    if (!m) return;
    const date = m[1];
    const task = m[2];
    if (!byDate[date]) byDate[date] = {};
    byDate[date][task] = state[k] === "1";
  });

  let sh = ss.getSheetByName(SHEET_DAILY);
  if (!sh) sh = ss.insertSheet(SHEET_DAILY);

  const header = ["날짜"].concat(DAILY_COLS.map(function (c) { return c.label; })).concat(["업데이트"]);
  sh.getRange(1, 1, 1, header.length).setValues([header]).setFontWeight("bold");
  sh.setFrozenRows(1);
  if (sh.getFrozenColumns() < 1) sh.setFrozenColumns(1);

  const dates = Object.keys(byDate).sort();
  const tz = Session.getScriptTimeZone();
  const stamp = Utilities.formatDate(new Date(), tz, "yyyy-MM-dd HH:mm:ss");
  const rows = dates.map(function (date) {
    const day = byDate[date];
    return [date].concat(DAILY_COLS.map(function (c) { return day[c.id] ? "완료" : ""; })).concat([stamp]);
  });

  const lastRow = sh.getLastRow();
  if (lastRow > 1) sh.getRange(2, 1, lastRow - 1, header.length).clearContent();
  if (rows.length) sh.getRange(2, 1, rows.length, header.length).setValues(rows);

  sh.setColumnWidth(1, 110);
  sh.setColumnWidth(header.length, 150);
}

/** (선택) 편집기에서 한 번 실행해 State / Daily 시트를 미리 만들고 싶을 때 */
function setup() {
  ensureStateSheet_();
  refreshDaily_();
}
