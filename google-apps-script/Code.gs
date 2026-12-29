/**
 * T&T Motion — Contact Form Google Sheet Backend
 *
 * Setup:
 * 1. Create a Google Sheet.
 * 2. Click Extensions -> Apps Script.
 * 3. Replace the editor code with this file and click Save.
 * 4. Click Deploy -> New deployment -> Web app:
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Copy the Web app URL (ends with /exec) and set it as
 *    NEXT_PUBLIC_CONTACT_SHEET_URL in Cloudflare build env vars (or .env.local).
 */

const SHEET_NAME = "Submissions";
const HEADERS = [
  "Timestamp",
  "Name",
  "Contact",
  "Product",
  "Videos",
  "Photo Link",
  "Message",
];

function sanitizeCell(value) {
  const str = String(value || "").trim();
  if (!str) return "";
  // Prevent formula injection inside Google Sheets (=, +, -, @)
  if (/^[=+\-@\t\r]/.test(str)) {
    return "'" + str;
  }
  return str;
}

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
  }
  return sheet;
}

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) || "{}";
    const data = JSON.parse(raw);

    // Honeypot check: bots fill the hidden "website" field
    if (data.website) {
      return jsonResponse({ ok: true });
    }

    const name = sanitizeCell(data.name).slice(0, 100);
    const contact = sanitizeCell(data.contact).slice(0, 200);
    const product = sanitizeCell(data.product).slice(0, 120);
    const videos = sanitizeCell(data.videos).slice(0, 80);
    const photoLink = sanitizeCell(data.photoLink).slice(0, 300);
    const message = sanitizeCell(data.message).slice(0, 1000);

    if (!name || !contact || !product || !videos) {
      return jsonResponse({ ok: false, error: "Missing required fields." });
    }

    const sheet = getOrCreateSheet();
    sheet.appendRow([
      new Date().toISOString(),
      name,
      contact,
      product,
      videos,
      photoLink,
      message,
    ]);

    return jsonResponse({ ok: true });
  } catch (err) {
    return jsonResponse({ ok: false, error: "Could not save submission." });
  }
}

function doGet() {
  return jsonResponse({ ok: true, service: "T&T Motion Contact Form" });
}
