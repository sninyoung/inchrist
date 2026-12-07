/**
 * 새내기 초청잔치 응답 수집용 Google Apps Script
 * 1) 빈 Google 스프레드시트에서 확장 프로그램 > Apps Script 열기
 * 2) 이 코드를 붙여넣고 저장
 * 3) 배포 > 새 배포 > 웹 앱
 *    - 다음 사용자 인증: 나
 *    - 액세스 권한: 모든 사용자
 * 4) 배포된 웹 앱 URL을 초대장 HTML의 GOOGLE_SCRIPT_URL에 입력
 */
const SHEET_NAME = "초대 응답";

function doPost(e) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow([
      "제출일시", "초대받은이름", "참석여부", "연락처",
      "이름", "출생연도", "청년부포지션", "장기자랑", "한마디"
    ]);
    sheet.setFrozenRows(1);
  }

  const p = (e && e.parameter) ? e.parameter : {};
  sheet.appendRow([
    new Date(),
    p["초대받은이름"] || "",
    p["참석여부"] || "",
    p["연락처"] || "",
    p["이름"] || "",
    p["출생연도"] || "",
    p["청년부포지션"] || "",
    p["장기자랑"] || "",
    p["한마디"] || ""
  ]);

  return HtmlService.createHtmlOutput(
    "<!doctype html><html><body>OK</body></html>"
  );
}
