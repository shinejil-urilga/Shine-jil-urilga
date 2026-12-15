/**
 * Шинэ жилийн урилгын RSVP бүртгэл
 * Google Sheet > Extensions > Apps Script хэсэгт энэ кодыг оруулна.
 */
function doPost(e) {
  const SHEET_NAME = 'RSVP';
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(['Илгээсэн огноо', 'Нэр', 'Утас', 'Хариулт', 'Арга хэмжээ']);
    sheet.setFrozenRows(1);
  }
  const p = (e && e.parameter) ? e.parameter : {};
  const name = String(p.name || '').trim().slice(0, 100);
  const phone = String(p.phone || '').trim().slice(0, 30);
  const attendance = String(p.attendance || '').trim().slice(0, 30);
  const eventName = String(p.event || '2026-12-28 19:00').slice(0, 150);
  if (!name || !['Оролцоно', 'Оролцохгүй'].includes(attendance)) {
    return ContentService.createTextOutput('Invalid submission');
  }
  sheet.appendRow([new Date(), name, phone, attendance, eventName]);
  return ContentService.createTextOutput('OK');
}
