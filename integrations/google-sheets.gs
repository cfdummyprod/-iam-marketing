/**
 * I am Marketing: contact form → Google Sheet
 *
 * Paste this whole file into the sheet's Apps Script editor
 * (Extensions → Apps Script), then Deploy → New deployment → Web app:
 *   Execute as: Me
 *   Who has access: Anyone
 * Copy the Web app URL (ends in /exec) into js/config.js → sheetsEndpoint.
 *
 * Every enquiry becomes one row. The header row and Sr. No. are added automatically.
 */

const SHEET_NAME = "";   // "" = first tab of the spreadsheet. Or put a tab name, e.g. "Leads".
const HEADERS = ["Sr. No.", "Date & time (IST)", "Name", "Company", "Email or phone", "Monthly budget", "What they want to achieve", "Page"];

function doPost(e) {
  const p = (e && e.parameter) || {};

  // Bot trap: real visitors never fill the hidden "website" field.
  if (p.website) return reply({ ok: true });

  const name = clean(p.name, 120), contact = clean(p.contact, 160), goal = clean(p.goal, 3000);
  if (!name || !contact || !goal) return reply({ ok: false, error: "missing fields" });

  const lock = LockService.getScriptLock();
  lock.waitLock(20000);  // two people submitting at once still get different Sr. No.
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = (SHEET_NAME && ss.getSheetByName(SHEET_NAME)) || ss.getSheets()[0];

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold").setBackground("#FFEB00");
      sheet.setFrozenRows(1);
    }

    const srNo = sheet.getLastRow();  // row 1 is the header, so the first enquiry is 1
    const when = Utilities.formatDate(new Date(), "Asia/Kolkata", "dd MMM yyyy, hh:mm a");

    sheet.appendRow([
      srNo, when, name,
      clean(p.company, 160),
      contact,
      clean(p.budget, 60),
      goal,
      clean(p.page, 300)
    ]);
    return reply({ ok: true, srNo: srNo });
  } finally {
    lock.releaseLock();
  }
}

// Opening the URL in a browser just confirms the script is live.
function doGet() { return reply({ ok: true, status: "I am Marketing form endpoint is live" }); }

function clean(v, max) {
  let s = String(v || "").trim().slice(0, max);
  // Stop text like "=HYPERLINK(...)" from running as a spreadsheet formula.
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
