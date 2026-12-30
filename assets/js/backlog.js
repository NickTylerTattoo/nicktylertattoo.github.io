/* ===== Custom backlog, read live from the Full Session booking calendar =====
   Fills every element marked data-nt="custom-wait" with how far out the next
   open custom session is ("5 weeks out"), using the same public free-slots
   feed the GHL booking widget calls. Calendar feeds live in config.js
   (NT_CONFIG.customSlots). The markup keeps a fallback figure, so if the feed
   fails nothing breaks and no guessed number is ever shown. Open days are kept
   10 minutes per tab, so moving between pages does not ask the feed again.
   Elements marked data-nt="custom-next" get the date itself ("Mon, Nov 9").
   An element marked data-nt-cal gets a calendar page: the five weeks around that
   first opening, open days lit and the first one circled. */
(() => {
'use strict';
const NY = 'America/New_York';
const CK = 'nt_custom_days';
const DAY = 864e5;
const nyKey = d => new Intl.DateTimeFormat('en-CA', {timeZone: NY, year: 'numeric', month: '2-digit', day: '2-digit'}).format(d);
const keyToUTC = k => { const [y, m, d] = k.split('-').map(Number); return Date.UTC(y, m - 1, d); };

async function ask(api, start, end){        /* days with an open slot, or null if the feed fails */
  const url = `${api}?startDate=${start}&endDate=${end}&timezone=${encodeURIComponent(NY)}`;
  let r = await fetch(url, {credentials: 'omit'});
  if (r.status === 429){                   /* feed is busy: wait a moment, then one more try */
    await new Promise(ok => setTimeout(ok, 2500));
    r = await fetch(url, {credentials: 'omit'});
  }
  if (!r.ok) return null;
  const j = await r.json();
  return Object.keys(j).filter(k => /^\d{4}-\d{2}-\d{2}$/.test(k) && j[k] && (j[k].slots || []).length);
}

/* Reads forward from today until enough(days, to) is happy. GHL caps a request near 31 days,
   so it goes a month at a time and gives up after four empty ones. */
async function readDays(enough){
  const feeds = (window.NT_CONFIG && window.NT_CONFIG.customSlots) || [];
  let s = null;
  try { s = JSON.parse(sessionStorage.getItem(CK) || 'null'); } catch (e) {}
  if (!s || Date.now() - s.t > 6e5) s = {t: Date.now(), to: Date.now(), days: []};
  while (feeds.length && !enough(s.days, s.to) && (s.days.length || s.to < s.t + 120 * DAY)){
    const end = s.to + 30 * DAY;
    const got = (await Promise.all(feeds.map(f => ask(f, s.to + 1, end).catch(() => null)))).filter(Boolean);
    if (!got.length) break;
    s = {t: s.t, to: end, days: [...new Set([...s.days, ...got.flat()])].sort()};
    try { sessionStorage.setItem(CK, JSON.stringify(s)); } catch (e) {}
  }
  return s;
}

function waitLabel(key){
  const days = Math.round((keyToUTC(key) - keyToUTC(nyKey(new Date()))) / DAY);
  if (days <= 6) return 'this week';
  const weeks = Math.round(days / 7);
  return weeks === 1 ? '1 week out' : weeks + ' weeks out';
}
function dateLabel(key){
  return new Intl.DateTimeFormat('en-US', {timeZone: 'UTC', weekday: 'short', month: 'short', day: 'numeric'}).format(new Date(keyToUTC(key) + 12 * 36e5));
}

/* ----- the calendar page ----- */
const WEEKS = 5;
const sunday = t => t - new Date(t).getUTCDay() * DAY;
const say = (t, o) => new Intl.DateTimeFormat('en-US', {timeZone: 'UTC', ...o}).format(t);
const RING = '<svg viewBox="0 0 60 48" aria-hidden="true"><path pathLength="1" d="M42 5.5C28 1 9 5 5 20.500C1.500 35 15 44.500 31 44C47 43.500 57.500 34 55.500 21C53.500 9.500 40 3 24.500 5.500"/></svg>';

/* Starts on the week of the 1st. When the opening lands late in the month it starts two weeks
   before it, so there are always weeks to see after the ring. */
function calStart(key){
  const t = keyToUTC(key), d = new Date(t);
  return Math.max(sunday(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1)), sunday(t) - 14 * DAY);
}

/* whole weeks of the calendar that the days read so far cover (a New York day ends by 5:00 UTC) */
const calKnown = (key, to) => Math.min(WEEKS, Math.floor((to - 5 * 36e5 - calStart(key)) / (7 * DAY)));

function drawCal(el, key, days, weeks = WEEKS){   /* without a key it draws the empty page, which holds the space */
  const from = key ? calStart(key) : 0, open = new Set(days);
  const cells = Array.from({length: weeks * 7}, (_, i) => {
    if (!key) return '<i></i>';
    const t = from + i * DAY, k = new Date(t).toISOString().slice(0, 10), d = +k.slice(8);
    const turn = d === 1 && i > 6 ? `<small>${say(t, {month: 'short'})}</small>` : '';
    return `<i class="${open.has(k) ? 'is-open' : ''}${k === key ? ' is-first' : ''}">${turn}${d}${k === key ? RING : ''}</i>`;
  }).join('');
  el.innerHTML = `<div class="cal__h"><b>${key ? say(keyToUTC(key), {month: 'long'}) : '&nbsp;'}</b><span>Open</span></div>`
    + `<div class="cal__g">${[...'SMTWTFS'].map(d => `<u>${d}</u>`).join('')}${cells}</div>`;
  if (!key) return;
  const list = days.filter(k => keyToUTC(k) < from + weeks * 7 * DAY).map(k => say(keyToUTC(k), {month: 'long', day: 'numeric'}));
  el.setAttribute('role', 'img');
  el.setAttribute('aria-label', `Calendar. First opening ${say(keyToUTC(key), {weekday: 'long', month: 'long', day: 'numeric'})}. Open days: ${list.join(', ')}.`);
  if ('IntersectionObserver' in window) new IntersectionObserver((e, io) => {
    if (e[0].isIntersecting){ el.classList.add('is-seen'); io.disconnect(); }
  }, {threshold: .6}).observe(el);
}

function run(){
  const cals = document.querySelectorAll('[data-nt-cal]');
  if (!cals.length && !document.querySelector('[data-nt="custom-wait"],[data-nt="custom-next"]')) return;
  const noCal = () => cals.forEach(el => el.remove());
  readDays((days, to) => days.length && (!cals.length || calKnown(days[0], to) >= WEEKS)).then(({days, to}) => {
    const key = days[0];
    if (!key) return noCal();
    const wait = waitLabel(key), date = dateLabel(key), weeks = calKnown(key, to);
    document.querySelectorAll('[data-nt="custom-wait"]').forEach(el => { el.textContent = wait; });
    document.querySelectorAll('[data-nt="custom-next"]').forEach(el => { el.textContent = date; });
    document.querySelectorAll('[data-nt-wrap="custom-next"]').forEach(el => { el.hidden = false; });
    if (weeks < 3) return noCal();          /* the feed gave out early: no page is better than a wrong one */
    cals.forEach(el => drawCal(el, key, days, weeks));
  }).catch(noCal);
}
document.querySelectorAll('[data-nt-cal]').forEach(el => drawCal(el));
/* once the page has settled, so it never competes with the hero */
const go = () => ('requestIdleCallback' in window) ? requestIdleCallback(run, {timeout: 2500}) : setTimeout(run, 1200);
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
