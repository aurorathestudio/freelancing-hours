// Hours → Google Sheet connector
//
// Paste this into a Google Sheet under Extensions → Apps Script, save, then
// Deploy → New deployment → Web app (Execute as: Me, Who has access: Anyone).
// Copy the Web app URL into Hours under "Google Sheet" and press Connect.
// Every session you log then appears as a row on the "Time log" tab.

// Optional: type a password between the quotes, and the same one in Hours under "Key".
// Then only Hours, with that key, can write to this sheet.
const KEY = "";

const SHEET_NAME = "Time log";
const HEADERS = ["Date", "Client", "Rate / package", "Start", "End", "Hours", "Billable hours",
  "Billable days", "Amount", "Currency", "Note", "ID (don't edit)"];

function doPost(e) {
  let out;
  try {
    const body = JSON.parse(e.postData.contents);
    if (KEY && body.key !== KEY) throw new Error("Wrong key. Check the key in Hours matches the one in the script.");
    const lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try {
      const sh = getSheet_();
      if (body.action === "ping") {
        const ss = SpreadsheetApp.getActive();
        out = { ok: true, name: ss.getName(), url: ss.getUrl() };
      } else if (body.action === "upsert") {
        upsertRows_(sh, body.rows || []);
        out = { ok: true };
      } else if (body.action === "delete") {
        deleteRows_(sh, body.ids || []);
        out = { ok: true };
      } else {
        throw new Error("Unknown action");
      }
    } finally {
      lock.releaseLock();
    }
  } catch (err) {
    out = { ok: false, error: String((err && err.message) || err) };
  }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return ContentService.createTextOutput("The Hours connector is running. Paste this page's address into Hours under Google Sheet.");
}

function getSheet_() {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) sh = ss.insertSheet(SHEET_NAME, 0);
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
  }
  return sh;
}

// Row number for each session ID, read from the last column.
function idIndex_(sh) {
  const map = {};
  const n = sh.getLastRow() - 1;
  if (n > 0) {
    sh.getRange(2, HEADERS.length, n, 1).getValues().forEach(function (r, i) {
      if (r[0]) map[r[0]] = i + 2;
    });
  }
  return map;
}

// Each row arrives in HEADERS order, with the session ID last.
// A session already in the sheet is updated in place; new ones are added at the bottom.
function upsertRows_(sh, rows) {
  if (!rows.length) return;
  const map = idIndex_(sh);
  const fresh = [];
  rows.forEach(function (r) {
    const id = r[HEADERS.length - 1];
    if (map[id]) sh.getRange(map[id], 1, 1, HEADERS.length).setValues([r]);
    else fresh.push(r);
  });
  if (fresh.length) sh.getRange(sh.getLastRow() + 1, 1, fresh.length, HEADERS.length).setValues(fresh);
  // Keep the log in date and time order.
  const last = sh.getLastRow();
  if (last > 2) sh.getRange(2, 1, last - 1, HEADERS.length).sort([{ column: 1, ascending: true }, { column: 4, ascending: true }]);
}

function deleteRows_(sh, ids) {
  if (!ids.length) return;
  const map = idIndex_(sh);
  ids.map(function (id) { return map[id]; })
    .filter(Boolean)
    .sort(function (a, b) { return b - a; })
    .forEach(function (row) { sh.deleteRow(row); });
}
