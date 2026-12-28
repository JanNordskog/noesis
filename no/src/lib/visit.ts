// Counts pages opened by real people. A page counts once someone has had the site in view for
// 3 seconds and moved, tapped, typed or used the wheel; bots that pose as browsers rarely do both.
// Sends page and referring site, no identifier, and stores nothing on the device.
// Open a link with ?utm_source=test to keep your own visit out of the dashboard.
const OWN = /(^|\.)noesistest\.no$/;
const SIGNS = ['pointerdown', 'pointermove', 'keydown', 'wheel', 'touchstart'];
let human = false;
let started = false;
let lastPage = '';
let test = '';
const waiting: string[] = [];

function send(query: string) {
  if (human) fetch(`/t/${query}`, { method: 'POST', keepalive: true }).catch(() => {});
  else waiting.push(query);
}

// Where this visit came from, or null when it is a reload or a step within the site.
function source() {
  const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
  if (nav && (nav.type === 'reload' || nav.type === 'back_forward')) return null;
  let host = 'direct';
  try {
    host = new URL(document.referrer).hostname.replace(/^www\./, '');
  } catch {
    // no referring site
  }
  if (OWN.test(host)) return null;
  const tag = new URLSearchParams(window.location.search).get('utm_source');
  return tag && /^[\w.-]{1,40}$/.test(tag) ? tag.toLowerCase() : host;
}

function watch() {
  let seconds = 0;
  let acted = false;
  const act = (e: Event) => { if (e.isTrusted) acted = true; };
  SIGNS.forEach((s) => window.addEventListener(s, act, { passive: true }));
  const timer = setInterval(() => {
    if (document.visibilityState === 'visible') seconds += 1;
    if (!acted || seconds < 3) return;
    clearInterval(timer);
    SIGNS.forEach((s) => window.removeEventListener(s, act));
    human = true;
    waiting.splice(0).forEach(send);
  }, 1000);
}

/** Call when a page is shown, including in-app navigation. */
export function pageShown(path: string) {
  if (navigator.webdriver || path === lastPage) return;
  lastPage = path;
  const from = started ? null : source();
  if (!started) watch();
  started = true;
  if (from === 'test') test = '&from=test';
  send(from ? `visit?page=${path}&from=${from}` : `page?page=${path}${test}`);
}
