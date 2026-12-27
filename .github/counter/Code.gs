/**
 * WEBSITE COUNTER AND PRIVATE DASHBOARD, by and for Dr Anas Lila
 * doPost: the website sends each page view or click here, and it is added to this Sheet.
 * doGet:  shows the dashboard, but only when the signed-in Google user is you.
 * @OnlyCurrentDoc
 */
const PAGES = ["name", "academia", "research", "teaching", "practice", "bio", "research-overview", "research-climate-neighborhood", "research-earthen-3d", "research-msme-comfort", "teach", "teaching-design-studio", "teaching-design-research", "teaching-computational-masters", "teaching-pg-supervision", "teaching-physical-computing", "practice-overview", "el-max", "commercial", "smart-schools", "beirut", "elearning", "ramses-square", "king-faisal", "home"];
const CLICKS = ['CV', 'LinkedIn', 'Email', 'Paper'];
const HEAD = ['day', 'kind', 'page', 'source', 'place', 'device'];

// Run this once from the editor. It prepares the Sheet and asks for your permission.
function setUp() {
  if (visits().getLastRow() === 1) console.log('Ready. Owner: ' + Session.getEffectiveUser().getEmail());
}
function visits() {
  const file = SpreadsheetApp.getActive(); let s = file.getSheetByName('visits');
  if (!s) { s = file.insertSheet('visits', 0); s.getRange('A:F').setNumberFormat('@'); s.appendRow(HEAD); s.setFrozenRows(1); }
  return s;
}
function isOwner() {
  const me = Session.getActiveUser().getEmail(); return !!me && me === Session.getEffectiveUser().getEmail();
}

/* ── Receiving a visit: can only add lines, never shows anything ── */
function doPost(e) {
  try {
    const text = e.postData.contents; if (text.length > 400) return blank();
    const d = JSON.parse(text), day = Utilities.formatDate(new Date(), 'Europe/London', 'yyyy-MM-dd'), lines = [];
    if (CLICKS.includes(d.click)) lines.push([day, 'click', d.click, '', '', '']);
    else if (PAGES.includes(d.page)) {
      lines.push([day, 'view', d.page, '', '', '']);
      if (typeof d.from === 'string') lines.push([day, 'visit', d.page,
        /^[\w .-]{1,60}$/.test(d.from) ? d.from.toLowerCase().replace(/^www\./, '') : 'other',
        /^[\w\/+-]{1,40}$/.test(d.zone) ? d.zone : '', ['Phone', 'Tablet', 'Computer'].includes(d.device) ? d.device : '']);
    }
    if (lines.length) {
      const lock = LockService.getScriptLock(); lock.waitLock(15000);
      const s = visits();
      // The leading ' keeps every value as plain text, so nothing sent from outside can act as a formula.
      s.getRange(s.getLastRow() + 1, 1, lines.length, 6).setValues(lines.map(l => l.map(v => v ? "'" + v : '')));
      SpreadsheetApp.flush(); lock.releaseLock();
    }
  } catch (err) { console.log(err.message); }
  return blank();
}
function blank() { return ContentService.createTextOutput(''); }

/* ── The dashboard: only for you ── */
function doGet() {
  if (!isOwner()) return ContentService.createTextOutput('This page is private.');
  return HtmlService.createHtmlOutputFromFile('Page').setTitle('Website visits').addMetaTag('viewport', 'width=device-width,initial-scale=1');
}
function getNumbers(days) {
  if (!isOwner()) throw new Error('private');
  days = Math.min(3650, Math.max(1, Number(days) || 30));
  const day = n => Utilities.formatDate(new Date(Date.now() - n * 864e5), 'Europe/London', 'yyyy-MM-dd'), start = day(days * 2 - 1), sum = {};
  const s = visits(), n = s.getLastRow() - 1;
  if (n > 0) for (const r of s.getRange(2, 1, n, 6).getDisplayValues()) if (r[0] >= start) { const k = r.join('\t'); sum[k] = (sum[k] || 0) + 1; }
  return { today: day(0), days, rows: Object.keys(sum).map(k => { const r = k.split('\t'); return { day: r[0], kind: r[1], page: r[2], source: r[3], place: r[4], device: r[5], n: sum[k] }; }) };
}
