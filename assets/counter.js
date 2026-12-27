/* ── VISIT COUNTER ──
   Sends each page view to a private Google Sheet. No cookies, no names, no IP addresses.
   Open the website once with ?mine at the end of its address to stop counting your own device (?notmine to undo).
*/
const COUNTER = 'https://script.google.com/macros/s/AKfycbyy-_Stt75nlYHRB6cP4ft6WAPQjW5POpt89gkFEWfD6dRv2693JhCpcdDC9cAg31Ai/exec';
(() => {
  const ask = new URLSearchParams(location.search);
  try { if (ask.has('mine')) { localStorage.setItem('dont-count', '1'); alert('Your visits from this device are no longer counted.'); } if (ask.has('notmine')) localStorage.removeItem('dont-count'); if (localStorage.getItem('dont-count')) return; } catch {}
  if (!COUNTER.startsWith('https://') || navigator.webdriver || navigator.globalPrivacyControl || /bot|crawl|spider|headless|preview/i.test(navigator.userAgent)) return;
  const send = d => { fetch(COUNTER, { method: 'POST', mode: 'no-cors', keepalive: true, credentials: 'omit', body: JSON.stringify(d) }).catch(() => {}); };
  const nav = performance.getEntriesByType('navigation')[0]?.type;
  let from = ask.get('from') || '';
  if (!from && document.referrer) { const h = new URL(document.referrer).hostname; from = h === location.hostname ? null : h; }
  let first = from !== null && nav !== 'reload' && nav !== 'back_forward';
  const device = innerWidth < 600 ? 'Phone' : innerWidth < 1100 && matchMedia('(hover:none)').matches ? 'Tablet' : 'Computer';
  const page = id => { send(first ? { page: id, from: from || 'Direct', device, zone: Intl.DateTimeFormat().resolvedOptions().timeZone } : { page: id }); first = false; };
  document.addEventListener('page', e => page(e.detail));
  if (current) page(current);
  document.addEventListener('click', e => {
    const h = e.target.closest?.('a[href]')?.href || '';
    const c = /\.pdf$/i.test(h) ? 'CV' : /linkedin\.com/.test(h) ? 'LinkedIn' : /^mailto:/.test(h) ? 'Email' : /doi\.org/.test(h) ? 'Paper' : '';
    if (c) send({ click: c });
  }, true);
})();
