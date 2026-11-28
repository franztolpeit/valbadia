/* Val Badia App – Programmlogik (PWA für Windows, iOS, Android) */
'use strict';

/* ------------------------------------------------------------------ Sprachen */
// Ladinische Texte (Badiot) sind ein Entwurf – bitte von Muttersprachlern prüfen lassen.
const T = {
  ld: {tal:'Val Badia', nav_events:'Manifestaziuns', nav_info:'Al dé', nav_freizeit:'Fora', nav_news:'Atualité', nav_mehr:'Deplü',
    sub:'La valada te na app', heute:'Incö', morgen:'Doman', wochenende:'Fin dl edema', woche:'7 dis', monat:'30 dis', alle:'Döt',
    suche:'Chirí …', gratis:'Debann', kosten:'Cun paiamënt', bis20:'Cina 20 €', preis:'Prisc', abgesagt:'Desdit', gemerkt:'Tigní a mënt',
    merken:'Tigní a mënt', kalender:'Tl calënder', erinnern:'Recordé', teilen:'Spartí', route:'Strada', webseite:'Plata web', mehr:'Deplü',
    keine:'Degöna manifestaziun', alle_orte:'Dütes les viles', kat_musik:'Müjiga', kat_sport:'Sport', kat_kirche:'Dlijia', kat_vereine:'Uniuns', kat_kulinarik:'Mangé', kat_kinder:'Mitans',
    wetter:'Tëmp', lawinen:'Lavines', paesse:'Jus', lifte:'Implanc y pistes', webcams:'Webcams', bus:'Bus', notdienst:'Sorvisc de emergënza', gemeinden:'Comuns',
    muell:'Calënder dl refüd', laden:'Carié y parché', mitteilungen:'Comunicaziuns', huetten:'Ütes y ostaries', touren:'Jì a pe', schlechtwetter:'Cun tëmp burt', familie:'Families',
    hoflaeden:'Botëghes di paurs', karte:'Carta', news:'Atualité', community:'Comunité', brett:'Tofla', jobs:'Lauri', vereine:'Uniuns', einreichen:'Notifiché', kultur:'Cultura y lingaz',
    einstellungen:'Impostaziuns', quellen:'Fontanes', sprache:'Lingaz', offline:'Offline – dac salvá', jetzt_offen:'Daurt sëgn', offen:'daurt', zu:'serré', grosse:'Gran manifestaziuns',
    noch:'ancora', tage:'dis', ab:'da', uhr:'', ganztag:'Döt le dé', laden_more:'Ciaré deplü', senden:'Mandé', danke:'Giulan! Ara vëgn controlada y publicada.', sagen:'Lijëndes', traditionen:'Tradiziuns', sprachkarten:'Cartes de lingaz', install:'Instalé l\'app'},
  de: {tal:'Gadertal', nav_events:'Veranstaltungen', nav_info:'Heute', nav_freizeit:'Freizeit', nav_news:'News', nav_mehr:'Mehr',
    sub:'Das Gadertal in einer App', heute:'Heute', morgen:'Morgen', wochenende:'Wochenende', woche:'7 Tage', monat:'30 Tage', alle:'Alle',
    suche:'Suchen … (z. B. Konzert, Markt, Corvara)', gratis:'Gratis', kosten:'Kostenpflichtig', bis20:'Bis 20 €', preis:'Preis', abgesagt:'Abgesagt', gemerkt:'Gemerkt',
    merken:'Merken', kalender:'Zum Kalender', erinnern:'Erinnern', teilen:'Teilen', route:'Route', webseite:'Webseite', mehr:'Mehr',
    keine:'Keine Veranstaltungen gefunden', alle_orte:'Alle Orte', kat_musik:'Musik', kat_sport:'Sport', kat_kirche:'Kirche', kat_vereine:'Vereine', kat_kulinarik:'Kulinarik', kat_kinder:'Kinder',
    wetter:'Wetter', lawinen:'Lawinenlage', paesse:'Pässe', lifte:'Lifte & Pisten', webcams:'Webcams', bus:'Bus – Abfahrten', notdienst:'Notdienste', gemeinden:'Gemeinden',
    muell:'Müllkalender', laden:'Parken & E-Laden', mitteilungen:'Gemeindemitteilungen', huetten:'Hütten & Restaurants', touren:'Wandern & Touren', schlechtwetter:'Bei Schlechtwetter', familie:'Familie & Kinder',
    hoflaeden:'Hofläden', karte:'Karte', news:'News aus dem Tal', community:'Community', brett:'Schwarzes Brett', jobs:'Saisonjobs', vereine:'Vereine', einreichen:'Eintragen',
    kultur:'Kultur & Sprache', einstellungen:'Einstellungen', quellen:'Datenquellen', sprache:'Sprache', offline:'Offline – gespeicherte Daten', jetzt_offen:'Jetzt geöffnet', offen:'offen', zu:'geschlossen', grosse:'Große Events',
    noch:'noch', tage:'Tage', ab:'ab', uhr:'Uhr', ganztag:'ganztägig', laden_more:'Mehr laden', senden:'Absenden', danke:'Danke! Dein Eintrag wird kurz geprüft und dann freigeschaltet.', sagen:'Sagen', traditionen:'Brauchtum', sprachkarten:'Ladinisch lernen', install:'App installieren'},
  it: {tal:'Val Badia', nav_events:'Eventi', nav_info:'Oggi', nav_freizeit:'Tempo libero', nav_news:'Notizie', nav_mehr:'Altro',
    sub:'La Val Badia in un\'app', heute:'Oggi', morgen:'Domani', wochenende:'Weekend', woche:'7 giorni', monat:'30 giorni', alle:'Tutti',
    suche:'Cerca … (es. concerto, mercato, Corvara)', gratis:'Gratis', kosten:'A pagamento', bis20:'Fino a 20 €', preis:'Prezzo', abgesagt:'Annullato', gemerkt:'Preferiti',
    merken:'Salva', kalender:'Nel calendario', erinnern:'Promemoria', teilen:'Condividi', route:'Percorso', webseite:'Sito web', mehr:'Altro',
    keine:'Nessun evento trovato', alle_orte:'Tutti i paesi', kat_musik:'Musica', kat_sport:'Sport', kat_kirche:'Chiesa', kat_vereine:'Associazioni', kat_kulinarik:'Gastronomia', kat_kinder:'Bambini',
    wetter:'Meteo', lawinen:'Valanghe', paesse:'Passi', lifte:'Impianti & piste', webcams:'Webcam', bus:'Bus – partenze', notdienst:'Servizi d\'emergenza', gemeinden:'Comuni',
    muell:'Calendario rifiuti', laden:'Parcheggi & ricarica', mitteilungen:'Avvisi dei comuni', huetten:'Rifugi & ristoranti', touren:'Escursioni & tour', schlechtwetter:'Con il maltempo', familie:'Famiglie',
    hoflaeden:'Negozi contadini', karte:'Mappa', news:'Notizie dalla valle', community:'Comunità', brett:'Bacheca', jobs:'Lavori stagionali', vereine:'Associazioni', einreichen:'Inserisci',
    kultur:'Cultura & lingua', einstellungen:'Impostazioni', quellen:'Fonti dati', sprache:'Lingua', offline:'Offline – dati salvati', jetzt_offen:'Aperto ora', offen:'aperto', zu:'chiuso', grosse:'Grandi eventi',
    noch:'ancora', tage:'giorni', ab:'da', uhr:'', ganztag:'tutto il giorno', laden_more:'Carica altri', senden:'Invia', danke:'Grazie! Verrà verificato e pubblicato a breve.', sagen:'Leggende', traditionen:'Tradizioni', sprachkarten:'Impara il ladino', install:'Installa l\'app'},
  en: {tal:'Gadertal · Val Badia', nav_events:'Events', nav_info:'Today', nav_freizeit:'Outdoors', nav_news:'News', nav_mehr:'More',
    sub:'The Gadertal in one app', heute:'Today', morgen:'Tomorrow', wochenende:'Weekend', woche:'7 days', monat:'30 days', alle:'All',
    suche:'Search … (e.g. concert, market, Corvara)', gratis:'Free', kosten:'Paid', bis20:'Up to €20', preis:'Price', abgesagt:'Cancelled', gemerkt:'Saved',
    merken:'Save', kalender:'Add to calendar', erinnern:'Remind me', teilen:'Share', route:'Directions', webseite:'Website', mehr:'More',
    keine:'No events found', alle_orte:'All villages', kat_musik:'Music', kat_sport:'Sport', kat_kirche:'Church', kat_vereine:'Clubs', kat_kulinarik:'Food', kat_kinder:'Kids',
    wetter:'Weather', lawinen:'Avalanche report', paesse:'Mountain passes', lifte:'Lifts & slopes', webcams:'Webcams', bus:'Bus departures', notdienst:'Emergency services', gemeinden:'Municipalities',
    muell:'Waste calendar', laden:'Parking & EV charging', mitteilungen:'Municipal notices', huetten:'Huts & restaurants', touren:'Hiking & tours', schlechtwetter:'Rainy-day ideas', familie:'Families',
    hoflaeden:'Farm shops', karte:'Map', news:'Valley news', community:'Community', brett:'Notice board', jobs:'Seasonal jobs', vereine:'Clubs', einreichen:'Submit',
    kultur:'Culture & language', einstellungen:'Settings', quellen:'Data sources', sprache:'Language', offline:'Offline – saved data', jetzt_offen:'Open now', offen:'open', zu:'closed', grosse:'Major events',
    noch:'in', tage:'days', ab:'from', uhr:'', ganztag:'all day', laden_more:'Load more', senden:'Submit', danke:'Thanks! Your entry will be reviewed and published shortly.', sagen:'Legends', traditions:'Traditions', traditionen:'Traditions', sprachkarten:'Learn Ladin', install:'Install app'},
};
const LANGS = ['ld', 'de', 'it', 'en'];
const LANG_NAMES = {ld: 'Ladin', de: 'Deutsch', it: 'Italiano', en: 'English'};

/* ------------------------------------------------------------------ Dörfer */
const DOERFER = [
  {k: 'corvara', ld: 'Corvara', de: 'Corvara', it: 'Corvara', a: ['corvara']},
  {k: 'calfosch', ld: 'Calfosch', de: 'Kolfuschg', it: 'Colfosco', a: ['calfosch', 'kolfuschg', 'colfosco']},
  {k: 'laila', ld: 'La Ila', de: 'Stern', it: 'La Villa', a: ['la ila', 'stern', 'la villa']},
  {k: 'sanciascian', ld: 'San Ciascian', de: 'St. Kassian', it: 'San Cassiano', a: ['san ciascian', 'st. kassian', 'st kassian', 'san cassiano', 'armentara']},
  {k: 'pedraces', ld: 'Pedraces', de: 'Pedratsches', it: 'Pedraces', a: ['pedraces', 'pedratsches']},
  {k: 'badia', ld: 'Badia', de: 'Abtei', it: 'Badia', a: ['san linert', 'st. leonhard', 'abtei', 'badia']},
  {k: 'laval', ld: 'La Val', de: 'Wengen', it: 'La Valle', a: ['la val', 'wengen', 'la valle']},
  {k: 'sanmartin', ld: 'San Martin de Tor', de: 'St. Martin in Thurn', it: 'San Martino in Badia', a: ['san martin', 'st. martin', 'san martino', 'piccolino', 'picolin', 'pikolein', 'ciastel de tor', 'antermeia', 'untermoi', 'antermoia']},
  {k: 'lungiaru', ld: 'Lungiarü', de: 'Campill', it: 'Longiarù', a: ['lungiaru', 'campill', 'longiaru']},
  {k: 'alplan', ld: 'Al Plan', de: 'St. Vigil', it: 'San Vigilio', a: ['al plan', 'st. vigil', 'st vigil', 'san vigilio']},
  {k: 'mareo', ld: 'Mareo', de: 'Enneberg', it: 'Marebbe', a: ['mareo', 'enneberg', 'marebbe', 'la pli', 'pieve di marebbe', 'rina', 'welschellen', 'pederoa', 'zwischenwasser', 'longega']},
];
const KATS = ['musik', 'sport', 'kirche', 'vereine', 'kulinarik', 'kinder'];
const KAT_ICON = {musik: '🎵', sport: '⛷️', kirche: '⛪', vereine: '🤝', kulinarik: '🍽️', kinder: '🧒'};

/* ------------------------------------------------------------------ Zustand */
const store = {
  get(k, d) { try { const v = localStorage.getItem('vb_' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('vb_' + k, JSON.stringify(v)); } catch (e) {} },
};
const STATISCH = !!window.VB_STATISCH;  // GitHub-Version ohne eigenen Server
const API = {daten: STATISCH ? 'api/daten.json' : 'api/daten', orte: STATISCH ? 'api/orte.json' : 'api/orte'};
const gpxUrl = u => STATISCH ? u : 'api/gpx?url=' + encodeURIComponent(u);
const S = {
  d: null, orte: null, lang: store.get('lang', null) || guessLang(),
  fav: new Set(store.get('fav', [])), limit: 60,
  f: {zeit: 'alle', dorf: '', kat: '', preis: '', q: '', fav: false, ohneAbgesagt: false},
  wxOrt: 0, freizeit: 'touren', tourTyp: '', community: 'brett', einreichen: 'termin', newsSrc: '',
  installEvt: null,
};
function guessLang() { const n = (navigator.language || 'de').slice(0, 2); return ['de', 'it', 'en'].includes(n) ? n : 'de'; }
const t = k => (T[S.lang] && T[S.lang][k]) || T.de[k] || k;
const L = obj => obj ? (obj[S.lang] || obj.de || obj.it || obj.en || obj.ld || Object.values(obj)[0] || '') : '';

/* ------------------------------------------------------------------ Hilfen */
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const norm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const safeUrl = u => /^https?:\/\//i.test(u || '') ? u : '';
function toast(msg) { const el = $('#toast'); el.textContent = msg; el.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => el.hidden = true, 3200); }
function go(h) { location.hash = h; }
const pad = n => String(n).padStart(2, '0');
const isoDay = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const LOC = () => ({ld: 'it-IT', de: 'de-DE', it: 'it-IT', en: 'en-GB'}[S.lang]);
const WD_LD = ['Domënia', 'Lönesc', 'Mertesc', 'Mercui', 'Jöbia', 'Vëndres', 'Sabeda'];
const MO_LD = ['jenà', 'forà', 'merz', 'aurì', 'mà', 'jügn', 'messè', 'agost', 'setëmber', 'otober', 'novëmber', 'dezëmber'];
function wd(d, long) { return S.lang === 'ld' ? (long ? WD_LD[d.getDay()] : WD_LD[d.getDay()].slice(0, 3)) : d.toLocaleDateString(LOC(), {weekday: long ? 'long' : 'short'}); }
function mon(d) { return S.lang === 'ld' ? MO_LD[d.getMonth()].slice(0, 3) : d.toLocaleDateString(LOC(), {month: 'short'}).replace('.', ''); }
function fmtDay(d) { return S.lang === 'ld' ? `${d.getDate()} de ${MO_LD[d.getMonth()]}` : d.toLocaleDateString(LOC(), {day: 'numeric', month: 'long'}); }
function hhmm(d) { return `${pad(d.getHours())}:${pad(d.getMinutes())}`; }
function dorfOf(v) {
  const n = ' ' + norm(v) + ' ';
  if (!n.trim() || /^ (alta|val) badia $/.test(n)) return null;
  for (const d of DOERFER) for (const a of d.a) if (n.includes(a)) return d;
  return null;
}
const dorfName = d => d ? (d[S.lang] || d.de) : '';
const WX = {0: ['Sereno', 'Clear'], 1: ['Prevalentemente sereno', 'Mostly clear'], 2: ['Parzialmente nuvoloso', 'Partly cloudy'], 3: ['Coperto', 'Overcast'], 45: ['Nebbia', 'Fog'], 48: ['Nebbia', 'Fog'],
  51: ['Pioviggine', 'Drizzle'], 53: ['Pioviggine', 'Drizzle'], 55: ['Pioviggine', 'Drizzle'], 56: ['Pioviggine gelata', 'Freezing drizzle'], 57: ['Pioviggine gelata', 'Freezing drizzle'],
  61: ['Pioggia debole', 'Light rain'], 63: ['Pioggia', 'Rain'], 65: ['Pioggia forte', 'Heavy rain'], 66: ['Pioggia gelata', 'Freezing rain'], 67: ['Pioggia gelata', 'Freezing rain'],
  71: ['Neve debole', 'Light snow'], 73: ['Neve', 'Snow'], 75: ['Neve forte', 'Heavy snow'], 77: ['Nevischio', 'Snow grains'], 80: ['Rovesci', 'Showers'], 81: ['Rovesci', 'Showers'], 82: ['Rovesci forti', 'Heavy showers'],
  85: ['Rovesci di neve', 'Snow showers'], 86: ['Forti rovesci di neve', 'Heavy snow showers'], 95: ['Temporale', 'Thunderstorm'], 96: ['Temporale con grandine', 'Thunderstorm with hail'], 99: ['Temporale con grandine', 'Thunderstorm with hail']};
const wxT = (code, de) => (S.lang === 'it' || S.lang === 'en') && WX[code] ? WX[code][S.lang === 'it' ? 0 : 1] : de;
const titel = e => (e.tl && e.tl[S.lang]) || e.t;

/* ------------------------------------------------------------------ Laden */
async function laden() {
  try {
    const r = await fetch(API.daten, {cache: 'no-cache'});
    if (!r.ok) throw new Error(r.status);
    S.d = await r.json();
    $('#offline-bar').hidden = true;
  } catch (e) {
    const r = await caches.match(API.daten).catch(() => null);
    if (r) { S.d = await r.json(); $('#offline-bar').hidden = false; }
    else S.d = S.d || {events: [], news: [], inhalte: {}, wetter: {}};
  }
  for (const e of S.d.events) { e._s = new Date(e.s); e._e = e.e ? new Date(e.e) : null; e._dorf = dorfOf(e.v); e._q = norm([e.t, ...Object.values(e.tl || {}), e.v, e.p, e.o, e.d.slice(0, 300)].join(' ')); }
  heroWetter();
}
async function orteLaden() {
  if (S.orte) return S.orte;
  try { const r = await fetch(API.orte); S.orte = await r.json(); }
  catch (e) { const r = await caches.match(API.orte).catch(() => null); S.orte = r ? await r.json() : []; }
  for (const p of S.orte) p._dorf = dorfOf(p.dorf);
  return S.orte;
}

/* ------------------------------------------------------------------ Hero */
function heroDeko() {
  let s = ''; let seed = 7;
  const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < 90; i++) s += `<circle cx="${(rnd() * 1440).toFixed(0)}" cy="${(rnd() * 190).toFixed(0)}" r="${(rnd() * 1.5 + .3).toFixed(1)}" fill="#fff" style="animation-delay:${(rnd() * 5).toFixed(2)}s;animation-duration:${(rnd() * 4 + 2.5).toFixed(1)}s"/>`;
  $('#stars').innerHTML = s;
  let f = '';
  for (let x = -10; x < 1460; x += 9 + rnd() * 14) {
    const h = 22 + rnd() * 38, y = 404 - rnd() * 14, w = h * .34;
    f += `<path d="M${x.toFixed(0)} ${(y - h).toFixed(0)} L${(x + w).toFixed(0)} ${y.toFixed(0)} L${(x - w).toFixed(0)} ${y.toFixed(0)}Z"/>`;
  }
  f += '<rect x="0" y="400" width="1440" height="20"/>';
  $('#forest').innerHTML = f;
}
function heroWetter() {
  const o = ((S.d.wetter || {}).orte || [])[0];
  $('#now-weather').innerHTML = o ? `<div class="t">${esc(o.icon)} ${Math.round(o.temp)}°</div><div class="s">${esc(o.name)} · ${esc(wxT(o.code, o.text))}</div>` : '';
  $('#brand-sub').textContent = L((S.d.inhalte.app || {}).untertitel) || t('sub');
}
const LANG_KURZ = {ld: 'LAD', de: 'DE', it: 'IT', en: 'EN'};
function sprachMenue(ev) {
  if (ev) ev.stopPropagation();
  const m = $('#lang-menu'); if (!m) return;
  if (!m.hidden) { m.hidden = true; return; }
  if (m.parentElement !== document.body) document.body.appendChild(m);
  const r = $('#lang-btn').getBoundingClientRect();
  m.style.top = (r.bottom + 8) + 'px'; m.style.right = Math.max(12, window.innerWidth - r.right) + 'px';
  m.innerHTML = LANGS.map(l => `<button class="${S.lang === l ? 'on' : ''}" onclick="setLang('${l}');$('#lang-menu').hidden=true"><span class="k">${LANG_KURZ[l]}</span>${LANG_NAMES[l]}${S.lang === l ? ' ✓' : ''}</button>`).join('');
  m.hidden = false;
}
document.addEventListener('click', e => { const m = $('#lang-menu'); if (m && !m.hidden && !m.contains(e.target)) m.hidden = true; });
function i18nStatic() {
  const lc = $('#lang-code'); if (lc) lc.textContent = LANG_KURZ[S.lang];
  document.documentElement.lang = S.lang === 'ld' ? 'lld' : S.lang;
  document.querySelectorAll('[data-i]').forEach(el => el.textContent = t(el.dataset.i));
}

/* ------------------------------------------------------------------ Router */
const ROUTES = [];
function route(re, fn, tab) { ROUTES.push({re, fn, tab}); }
async function router() {
  const h = location.hash.replace(/^#/, '') || '/';
  closeSheet(true);
  for (const r of ROUTES) {
    const m = h.match(r.re);
    if (m) {
      document.querySelectorAll('.tabs a').forEach(a => a.classList.toggle('on', a.dataset.tab === r.tab));
      await r.fn(...m.slice(1).map(decodeURIComponent));
      return;
    }
  }
  go('#/');
}
function view(html) { const v = $('#view'); v.innerHTML = html; v.classList.remove('fade'); void v.offsetWidth; v.classList.add('fade'); try { wegweiserFuellen(); } catch (e) {} }
let parallaxTick = false;
window.addEventListener('scroll', () => {
  if (parallaxTick || matchMedia('(prefers-reduced-motion: reduce)').matches) return; parallaxTick = true;
  requestAnimationFrame(() => {
    const y = Math.min(window.scrollY, 420); const m = document.querySelector('.mountains'), h = document.querySelector('.hero-inner'), hf = document.querySelector('.hero-foto');
    if (m) m.style.transform = `translateY(${y * 0.16}px)`; if (hf) hf.style.translate = `0 ${y * 0.3}px`; if (h) { h.style.transform = `translateY(${y * 0.32}px)`; h.style.opacity = String(Math.max(0, 1 - y / 300)); }
    parallaxTick = false;
  });
}, {passive: true});

/* ================================================================== VERANSTALTUNGEN */
function zeitFilter(e) {
  const z = S.f.zeit; if (z === 'alle') return true;
  const now = new Date(); const t0 = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const day = 864e5; const s = e._s, en = e._e || e._s;
  const ov = (a, b) => en >= a && s < b;
  if (z === 'heute') return ov(t0, new Date(+t0 + day));
  if (z === 'morgen') return ov(new Date(+t0 + day), new Date(+t0 + 2 * day));
  if (z === 'wochenende') { const dow = t0.getDay(); const sa = new Date(+t0 + ((6 - dow + 7) % 7) * day); const start = dow === 0 ? new Date(+t0 - day) : sa; return ov(start, new Date(+start + 2 * day)); }
  if (z === 'woche') return ov(t0, new Date(+t0 + 7 * day));
  if (z === 'monat') return ov(t0, new Date(+t0 + 30 * day));
  if (z.startsWith('d:')) { const d = new Date(z.slice(2) + 'T00:00'); return ov(d, new Date(+d + day)); }
  return true;
}
function gefiltert() {
  const f = S.f, q = norm(f.q).split(/\s+/).filter(Boolean);
  return S.d.events.filter(e =>
    zeitFilter(e) && (!f.dorf || (e._dorf && e._dorf.k === f.dorf)) && (!f.kat || (e.k || []).includes(f.kat)) &&
    (!f.preis || (f.preis === 'gratis' ? e.pr === 'gratis' : f.preis === 'bis20' ? (e.pr === 'gratis' || (e.pw != null && e.pw <= 20)) : e.pr === 'kosten')) &&
    (!f.fav || S.fav.has(e.id)) && (!f.ohneAbgesagt || !e.x) && q.every(w => e._q.includes(w)));
}
function grosseEvents(nurKommend) {
  const now = new Date();
  return (S.d.inhalte.grosse_events || []).filter(g => !nurKommend || new Date(g.bis + 'T23:59') >= now)
    .sort((a, b) => a.von.localeCompare(b.von));
}
function countdown(g) {
  const now = new Date(); const termine = (g.termine || [g.von]).map(x => new Date(x + 'T00:00'));
  const next = termine.find(d => d >= new Date(now.toDateString())) || new Date(g.von + 'T00:00');
  const days = Math.ceil((next - now) / 864e5);
  if (days <= 0 && new Date(g.bis + 'T23:59') >= now) return S.lang === 'en' ? 'Happening now' : S.lang === 'it' ? 'In corso' : S.lang === 'ld' ? 'Sëgn' : 'Jetzt';
  return `${fmtDay(next)} · ${t('noch')} ${days} ${t('tage')}`;
}
function bannerHtml() {
  const ms = (S.d.mitteilungen || []).slice(0, 2).map(m => `<div class="mitteilung ${m.art === 'warnung' ? 'warnung' : ''}"><b>${m.art === 'warnung' ? '⚠️' : '📢'} ${esc(m.titel)}</b>${esc(m.gemeinde ? m.gemeinde + ' · ' : '')}${esc(m.text.slice(0, 180))}</div>`).join('');
  const gs = grosseEvents(true).map(g => `<a class="banner" href="#/gross/${esc(g.id)}" style="--b:${esc(g.farbe || '#c0394f')}"><span class="sym">${esc(g.symbol || '★')}</span>
    <div class="k">${t('grosse')}</div><h3>${esc(L(g.name))}</h3><div class="cd">${esc(countdown(g))}</div><div class="small" style="opacity:.85">${esc(g.ort || '')}</div></a>`).join('');
  return ms + (gs ? `<div class="banner-row" style="margin-top:6px">${gs}</div>` : '');
}
function evCard(e) {
  const d = e._s; const fav = S.fav.has(e.id);
  const time = e.ad ? t('ganztag') : hhmm(d);
  const dorf = e._dorf ? dorfName(e._dorf) : e.v;
  const tags = [];
  if (e.hl) tags.push(`<span class="tag hl">★ Tipp</span>`);
  if (e.x) tags.push(`<span class="tag x">${t('abgesagt')}</span>`);
  if (e.pr === 'gratis') tags.push(`<span class="tag gratis">${t('gratis')}</span>`);
  else if (e.pw) tags.push(`<span class="tag">${t('ab')} ${esc(e.pw)} €</span>`);
  for (const k of e.k || []) tags.push(`<span class="tag">${KAT_ICON[k] || ''} ${t('kat_' + k)}</span>`);
  return `<article class="ev ${e.x ? 'cancelled' : ''}" style="--c:${esc(e.c)}" onclick="go('#/termin/${esc(e.id)}')">
    <div class="date"><div class="m">${esc(mon(d))}</div><div class="d">${d.getDate()}</div><div class="h">${esc(time)}</div></div>
    <div class="body"><h3>${esc(titel(e))}</h3><div class="meta">${esc([dorf, e.p].filter(Boolean).join(' · '))}</div><div class="tags">${tags.join('')}</div></div>
    ${safeUrl(e.img) ? `<img class="thumb" loading="lazy" src="${esc(e.img)}" alt="">` : ''}
    <button class="star ${fav ? 'on' : ''}" onclick="event.stopPropagation();toggleFav('${esc(e.id)}',this)" aria-label="${t('merken')}">${fav ? '★' : '☆'}</button>
  </article>`;
}
function toggleFav(id, btn) {
  if (S.fav.has(id)) S.fav.delete(id); else S.fav.add(id);
  store.set('fav', [...S.fav]);
  if (btn) { const on = S.fav.has(id); btn.classList.toggle('on', on); btn.textContent = on ? '★' : '☆'; }
  toast(S.fav.has(id) ? '★ ' + t('gemerkt') : '☆');
}
function setF(k, v) { S.f[k] = S.f[k] === v && k !== 'q' ? (k === 'zeit' ? 'alle' : '') : v; S.limit = 60; renderEventList(); renderFilter(); }
function renderFilter() {
  const f = S.f; const chip = (k, v, label, extra = '') => `<button class="chip ${f[k] === v ? 'on' : ''}" onclick="setF('${k}','${v}')">${extra}${esc(label)}</button>`;
  const z = ['heute', 'morgen', 'wochenende', 'woche', 'monat'].map(x => chip('zeit', x, t(x))).join('');
  const dorf = DOERFER.map(d => chip('dorf', d.k, dorfName(d))).join('');
  const kat = KATS.map(k => chip('kat', k, t('kat_' + k), KAT_ICON[k] + ' ')).join('');
  const preis = chip('preis', 'gratis', t('gratis')) + chip('preis', 'bis20', t('bis20')) + chip('preis', 'kosten', t('kosten'));
  $('#filter').innerHTML = `
    <div class="search"><input type="search" id="q" value="${esc(f.q)}" placeholder="${esc(t('suche'))}" oninput="S.f.q=this.value;S.limit=60;renderEventList()">
      <input type="date" class="inp" style="max-width:160px" value="${f.zeit.startsWith('d:') ? f.zeit.slice(2) : ''}" onchange="S.f.zeit=this.value?'d:'+this.value:'alle';renderEventList();renderFilter()"></div>
    <div class="chips">${z}<button class="chip ${f.fav ? 'on' : ''}" onclick="S.f.fav=!S.f.fav;renderEventList();renderFilter()">★ ${t('gemerkt')}</button>${preis}</div>
    <div class="chips">${kat}<button class="chip ${f.ohneAbgesagt ? 'on' : ''}" onclick="S.f.ohneAbgesagt=!S.f.ohneAbgesagt;renderEventList();renderFilter()">✕ ${t('abgesagt')}</button></div>
    <div class="chips">${dorf}</div>`;
}
function renderEventList() {
  const list = gefiltert(); const el = $('#evlist'); if (!el) return;
  if (!list.length) { el.innerHTML = `<div class="empty"><div class="big">🏔️</div>${t('keine')}</div>`; return; }
  let html = '', cur = '';
  for (const e of list.slice(0, S.limit)) {
    const day = isoDay(e._s);
    if (day !== cur) { cur = day; html += `<div class="day"><span class="wd">${esc(wd(e._s, true))}</span>${esc(fmtDay(e._s))}</div>`; }
    html += evCard(e);
  }
  if (list.length > S.limit) html += `<button class="btn more" onclick="S.limit+=80;renderEventList()">${t('laden_more')} (${list.length - S.limit})</button>`;
  el.innerHTML = `<div class="mute small" style="margin-top:6px">${list.length} ${S.lang === 'it' ? 'eventi' : S.lang === 'en' ? 'events' : S.lang === 'ld' ? 'manifestaziuns' : 'Termine'}</div>` + html;
}

/* ---- Startseite: Heute im Tal + Highlights */
const L3 = (de, it, en, ld) => S.lang === 'it' ? it : S.lang === 'en' ? en : S.lang === 'ld' && ld ? ld : de;
function wegweiserFuellen() {
  const el = $('#wegweiser'); if (!el || !S.d) return;
  const o = ((S.d.wetter || {}).orte || [])[0];
  const hs = ((S.d.schnee || {}).stationen || []).filter(x => x.HS != null).sort((a, b) => b.HS - a.HS)[0];
  const lw = (S.d.lawinen || {}).regionen || []; const lmax = lw.length ? Math.max(...lw.map(x => x.max || 0)) : 0;
  const jetzt = new Date(); const heute = (S.d.events || []).filter(e => e._s && (isoDay(e._s) === isoDay(jetzt) || (e._e && e._s <= jetzt && e._e >= jetzt))).length;
  const schild = (href, ziel, wert, extra) => `<a class="schild" href="${href}"><span class="ziel">${ziel}</span><span class="wert">${wert}</span>${extra || ''}</a>`;
  el.innerHTML = `<span class="pfahl"></span>
    ${schild('#/', L3('Heute im Tal', 'Oggi in valle', 'Today', 'Incö'), `${heute} ${L3(heute === 1 ? 'Termin' : 'Termine', heute === 1 ? 'evento' : 'eventi', heute === 1 ? 'event' : 'events', 'manif.')}`)}
    ${o ? schild('#/info', esc(o.name), `${esc(o.icon || '')} ${Math.round(o.temp)}°`) : ''}
    ${hs ? schild('#/schnee', L3('Schnee', 'Neve', 'Snow', 'Nëi'), `${Math.round(hs.HS)} cm`) : ''}
    ${lw.length ? schild('#/schnee', L3('Lawinen', 'Valanghe', 'Avalanches', 'Lavines'), `${L3('Stufe', 'grado', 'level', 'grad')} ${lmax}`, `<i class="lw-pkt s${lmax}"></i>`) : ''}`;
}
function heuteImTal() {
  const o = ((S.d.wetter || {}).orte || [])[0];
  const lw = (S.d.lawinen || {}).regionen || []; const lmax = lw.length ? Math.max(...lw.map(x => x.max || 0)) : 0;
  const hsTop = ((S.d.schnee || {}).stationen || []).filter(x => x.HS != null).sort((a, b) => b.HS - a.HS)[0];
  const pa = (S.d.paesse || {}).paesse || []; const gesperrt = pa.filter(x => x.status === 'gesperrt').length;
  const cams = (S.d.webcams || []); const ci = Math.max(0, cams.findIndex(c => camLive(c))); const cam = cams[ci];
  const heute = S.d.events.filter(e => isoDay(e._s) === isoDay(new Date()) || (e._e && e._s <= new Date() && e._e >= new Date())).length;
  const lnam = {1: L3('gering', 'debole', 'low'), 2: L3('mäßig', 'moderato', 'moderate'), 3: L3('erheblich', 'marcato', 'considerable'), 4: L3('groß', 'forte', 'high'), 5: L3('sehr groß', 'molto forte', 'very high')};
  return `<div class="ober">${L3('Heute im Tal', 'Oggi in valle', 'Today in the valley', 'Incö te valada')}</div>
  <div class="bento">
    ${o ? `<a class="tile t-wetter" href="#/info"><span class="ic">${esc(o.icon)}</span><span class="lab">${t('wetter')} · ${esc(o.name)}</span>
      <span class="big">${Math.round(o.temp)}°</span><span class="sub">${esc(wxT(o.code, o.text))}</span>
      <div class="tage">${(o.tage || []).slice(1, 4).map(d => `<span>${esc(wd(new Date(d.datum + 'T12:00')))} ${esc(d.icon)} ${Math.round(d.max)}°</span>`).join('')}</div></a>` : ''}
    ${cam ? `<a class="tile t-cam" href="#/webcams" onclick="setTimeout(()=>camGross(${ci}),300)"><img src="${esc(camBild(safeUrl(cam.bild)))}" alt="" onerror="this.style.opacity=.2">${camLive(cam) ? '<b class="live">● LIVE</b>' : ''}
      <div class="ov"><div class="lab" style="color:rgba(255,255,255,.8)">📷 Webcam</div><b>${esc(cam.name)}</b></div></a>` : ''}
    <a class="tile t-klein" href="#/"><span class="lab">${L3('Termine', 'Eventi', 'Events', 'Manif.')}</span><span class="big">${heute}</span><span class="sub">${L3('heute', 'oggi', 'today', 'incö')}</span></a>
    <a class="tile t-klein" href="#/info" id="t-lifte"><span class="lab">${L3('Lifte', 'Impianti', 'Lifts', 'Implanc')}</span><span class="big">…</span><span class="sub">${L3('offen', 'aperti', 'open', 'daurc')}</span></a>
    ${hsTop ? `<a class="tile t-klein" href="#/schnee"><span class="lab">❄️ ${L3('Schnee', 'Neve', 'Snow', 'Nëi')}</span><span class="big">${Math.round(hsTop.HS)}<small style="font-size:.45em">cm</small></span><span class="sub">${hsTop.d24 > 0.5 ? '+' + Math.round(hsTop.d24) + ' cm 24h' : esc(hsTop.name)}</span></a>` : ''}
    ${lw.length ? `<a class="tile t-klein" href="#/schnee"><span class="lab">${t('lawinen')}</span><span class="big"><span class="stufe s${lmax}" style="display:inline-grid;place-items:center;width:46px;height:46px;border-radius:14px;color:#fff;font-size:28px">${lmax}</span></span><span class="sub">${esc(lnam[lmax] || '')}</span></a>`
      : `<a class="tile t-klein" href="#/info"><span class="lab">${t('paesse')}</span><span class="big">${pa.length - gesperrt}/${pa.length}</span><span class="sub">${L3('ohne Sperre', 'senza chiusura', 'no closure')}</span></a>`}
    <a class="tile t-ki" href="#/chat"><span style="font-size:30px">💬</span><div style="flex:1"><div class="lab">${L3('Frag Val Badia', 'Chiedi a Val Badia', 'Ask Val Badia', 'Dumanda a Val Badia')}</div>
      <div class="frage">${L3('„Was ist am Wochenende los?“', '«Cosa c’è nel weekend?»', '“What’s on this weekend?”')}</div></div></a>
  </div>`;
}
function highlights() {
  const jetzt = new Date(); const bis = new Date(+jetzt + 21 * 864e5);
  const l = S.d.events.filter(e => !e.x && e._s >= new Date(jetzt.toDateString()) && e._s <= bis)
    .sort((a, b) => (b.hl - a.hl) || (!!b.img - !!a.img) || (a._s - b._s)).slice(0, 10).sort((a, b) => a._s - b._s);
  if (l.length < 3) return '';
  return `<div class="ober">${L3('Nicht verpassen', 'Da non perdere', 'Don’t miss', 'Da no perde')}</div><h2 class="sec">✨ Highlights</h2>
  <div class="hlrow">${l.map(e => `<a class="hlc" href="#/termin/${esc(e.id)}" style="--c:${esc(e.c)}">${safeUrl(e.img) ? `<img loading="lazy" src="${esc(e.img)}" alt="">` : `<span class="muster">${KAT_ICON[(e.k || [])[0]] || '🏔️'}</span>`}
    <div class="dt"><small>${esc(mon(e._s))}</small><b>${e._s.getDate()}</b></div>
    <div class="ov"><div class="small" style="opacity:.85">${esc(wd(e._s))} ${e.ad ? '' : hhmm(e._s)} · ${esc(e._dorf ? dorfName(e._dorf) : e.v)}</div><h3>${esc(titel(e))}</h3></div></a>`).join('')}</div>`;
}

route(/^\/$/, () => {
  const erst = !S.d.stand ? `<div class="card" style="display:flex;gap:14px;align-items:center"><div style="font-size:34px">⏳</div><div><b>${S.lang === 'it' ? 'Primo avvio: raccolgo i dati' : S.lang === 'en' ? 'First start: collecting data' : 'Erster Start: Die App sammelt gerade alle Daten'}</b><div class="small mute">${S.lang === 'it' ? 'Ci vogliono 2–5 minuti, la pagina si aggiorna da sola.' : S.lang === 'en' ? 'This takes 2–5 minutes, the page updates itself.' : 'Das dauert 2–5 Minuten, die Seite aktualisiert sich von selbst.'}</div></div></div>` : '';
  if (!S.d.stand) setTimeout(() => laden().then(() => { if ((location.hash || '#/') === '#/') router(); }), 20000);
  view(`${erst}${heuteImTal()}${bannerHtml()}${highlights()}<div class="row" style="margin-top:14px"><h2 class="sec" style="margin:8px 0">${t('nav_events')}</h2><span class="spacer"></span>
    ${STATISCH ? '' : `<a class="btn klein" href="#/einreichen/termin">＋ ${t('einreichen')}</a>`}</div>
    <div class="filterbar" id="filter"></div><div id="evlist"></div>${foot()}`);
  renderFilter(); renderEventList();
  orteLaden().then(o => { const t2 = $('#t-lifte'); const l = (o || []).filter(p => p.k.includes('lift')); if (t2 && l.length) t2.querySelector('.big').textContent = `${l.filter(p => p.offen).length}/${l.length}`; else if (t2) t2.querySelector('.big').textContent = '–'; });
}, 'events');

/* ---- Detail */
function icsFuer(e, alarmMin) {
  const f = d => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
  const fd = d => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
  const x = s => String(s || '').replace(/\\/g, '\\\\').replace(/([;,])/g, '\\$1').replace(/\n/g, '\\n');
  const end = e._e && e._e > e._s ? e._e : new Date(+e._s + 36e5);
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Val Badia App//DE', 'BEGIN:VEVENT', `UID:${e.id}@valbadia-app`,
    e.ad ? `DTSTART;VALUE=DATE:${fd(e._s)}` : `DTSTART;TZID=Europe/Rome:${f(e._s)}`,
    e.ad ? `DTEND;VALUE=DATE:${fd(new Date(+(e._e || e._s) + 864e5))}` : `DTEND;TZID=Europe/Rome:${f(end)}`,
    `SUMMARY:${x(e.t)}`, `LOCATION:${x([e.p, e.v].filter(Boolean).join(', '))}`, `DESCRIPTION:${x(e.d.slice(0, 1000))}`];
  if (safeUrl(e.u)) lines.push(`URL:${e.u}`);
  if (alarmMin) lines.push('BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${x(e.t)}`, `TRIGGER:-PT${alarmMin}M`, 'END:VALARM');
  lines.push('END:VEVENT', 'END:VCALENDAR');
  return lines.join('\r\n');
}
const icsUrl = id => STATISCH ? `ics/${id}.ics` : `api/ics/${id}.ics`;
function kalenderLinks(e) {
  const f = d => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
  const ft = d => `${f(d)}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
  const end = e._e && e._e > e._s ? e._e : new Date(+e._s + 36e5);
  const ort = [e.p, e.v].filter(Boolean).join(', ');
  const det = (e.d || '').slice(0, 800) + (safeUrl(e.u) ? '\n\n' + e.u : '');
  const google = 'https://calendar.google.com/calendar/render?' + new URLSearchParams({action: 'TEMPLATE', text: e.t,
    dates: e.ad ? `${f(e._s)}/${f(new Date(+(e._e || e._s) + 864e5))}` : `${ft(e._s)}/${ft(end)}`, ctz: 'Europe/Rome', details: det, location: ort});
  const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}:00`;
  const outlook = 'https://outlook.live.com/calendar/0/action/compose?' + new URLSearchParams({subject: e.t, startdt: iso(e._s), enddt: iso(end),
    allday: e.ad ? 'true' : 'false', location: ort, body: det});
  const L3 = (de, it, en) => S.lang === 'it' ? it : S.lang === 'en' ? en : de;
  return `<div class="small mute" style="margin-bottom:8px">${L3('In welchen Kalender?', 'In quale calendario?', 'Which calendar?')}</div>
    <div class="row">
      <a class="btn" href="${esc(icsUrl(e.id))}" target="_blank" rel="noopener">🍎 ${L3('iPhone / Apple / Outlook', 'iPhone / Apple / Outlook', 'iPhone / Apple / Outlook')}</a>
      <a class="btn" href="${esc(google)}" target="_blank" rel="noopener">🟦 Google</a>
      <a class="btn" href="${esc(outlook)}" target="_blank" rel="noopener">📧 Outlook.com</a>
      <button class="btn klein" onclick="zumKalender('${esc(e.id)}')">⬇️ .ics</button></div>
    <div class="small mute" style="margin-top:8px">${L3('iPhone: im geöffneten Fenster auf „Hinzufügen“ tippen. Erinnerung 1 Std. vorher ist schon eingestellt.', 'iPhone: tocca „Aggiungi“. Promemoria 1 ora prima già impostato.', 'iPhone: tap "Add". A reminder 1 hour before is included.')}</div>`;
}
async function alleGemerktenKalender() {
  const l = S.d.events.filter(e => S.fav.has(e.id)); if (!l.length) return toast('☆ —');
  const teile = l.map(e => icsFuer(e, e.ad ? 12 * 60 : 60).split('\r\n')).map(z => z.slice(z.indexOf('BEGIN:VEVENT'), z.indexOf('END:VEVENT') + 1).join('\r\n'));
  const txt = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Val Badia App//DE', 'X-WR-CALNAME:Val Badia – gemerkt', ...teile, 'END:VCALENDAR'].join('\r\n');
  const file = new File([txt], 'val-badia-gemerkt.ics', {type: 'text/calendar'});
  if (navigator.canShare && navigator.canShare({files: [file]})) { try { await navigator.share({files: [file], title: 'Val Badia'}); return; } catch (x) {} }
  const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = file.name; document.body.appendChild(a); a.click(); a.remove();
  toast(`📅 ${l.length} ✓`);
}
function zumKalender(id) {
  const e = S.d.events.find(x => x.id === id); if (!e) return;
  const blob = new Blob([icsFuer(e, e.ad ? 12 * 60 : 60)], {type: 'text/calendar'});
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = (e.t.replace(/[^\w\-äöüÄÖÜ ]/g, '').slice(0, 40) || 'termin') + '.ics';
  document.body.appendChild(a); a.click(); a.remove();
}
async function teilen(id) {
  const e = S.d.events.find(x => x.id === id); const url = location.href.split('#')[0] + '#/termin/' + id;
  const text = `${e.t} – ${fmtDay(e._s)}${e.ad ? '' : ' ' + hhmm(e._s)}${e.v ? ', ' + e.v : ''}`;
  if (navigator.share) { try { await navigator.share({title: e.t, text, url}); } catch (x) {} }
  else { await navigator.clipboard.writeText(text + '\n' + url).catch(() => {}); toast('🔗 Link kopiert'); }
}
async function erinnern(id) {
  const e = S.d.events.find(x => x.id === id); if (!e) return;
  const wann = new Date(+e._s - (e.ad ? 12 * 36e5 : 36e5));
  if (wann < new Date()) { toast('⏰ —'); return; }
  if (!S.fav.has(id)) toggleFav(id);
  if ('Notification' in window && Notification.permission !== 'granted') { try { await Notification.requestPermission(); } catch (x) {} }
  const sub = await pushSub().catch(() => null);
  if (sub) {
    await fetch('api/push/erinnerung', {method: 'POST', headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({sub, id, titel: e.t, text: `${fmtDay(e._s)} ${e.ad ? '' : hhmm(e._s)} · ${e.v}`, zeit: wann.toISOString()})});
    toast('⏰ ' + (S.lang === 'it' ? 'Promemoria impostato' : S.lang === 'en' ? 'Reminder set' : 'Erinnerung gespeichert'));
  } else {
    const r = store.get('erinnerungen', []); r.push({id, titel: e.t, zeit: +wann}); store.set('erinnerungen', r);
    toast('⏰ ' + (S.lang === 'en' ? 'Reminder set – tip: also add it to your calendar' : 'Erinnerung gesetzt – sicherer: zusätzlich „Zum Kalender“'));
  }
}
function lokaleErinnerungen() {
  const r = store.get('erinnerungen', []); const now = Date.now(); const rest = [];
  for (const x of r) {
    if (x.zeit <= now) {
      if ('Notification' in window && Notification.permission === 'granted' && navigator.serviceWorker)
        navigator.serviceWorker.ready.then(reg => reg.showNotification('⏰ ' + x.titel, {body: 'Val Badia', icon: 'icons/icon-192.png', data: {url: './#/termin/' + x.id}}));
      else toast('⏰ ' + x.titel);
    } else rest.push(x);
  }
  store.set('erinnerungen', rest);
}
function openSheet(html) { $('#sheet').innerHTML = `<div class="top"><button class="x" onclick="history.back()" aria-label="Schließen">✕</button></div>` + html; $('#sheet').hidden = false; $('#sheet-bg').hidden = false; $('#sheet').scrollTop = 0; }
function closeSheet(silent) { $('#sheet').hidden = true; $('#sheet-bg').hidden = true; if (!silent && /^#\/(termin\/|ort\/|design)/.test(location.hash)) history.back(); }
route(/^\/termin\/(.+)$/, id => {
  if (!$('#evlist')) ROUTES[0].fn();
  const e = S.d.events.find(x => x.id === id);
  if (!e) { toast('—'); return; }
  const dorf = e._dorf ? dorfName(e._dorf) : e.v;
  const zeit = e.ad ? t('ganztag') : hhmm(e._s) + (e._e && isoDay(e._e) === isoDay(e._s) ? '–' + hhmm(e._e) : '');
  const bis = e._e && isoDay(e._e) !== isoDay(e._s) ? ' – ' + fmtDay(e._e) : '';
  const maps = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent([e.p, e.v, 'Südtirol'].filter(Boolean).join(', '));
  const g = grosseEvents(false).find(g => (g.stichworte || []).some(w => norm(e.t).includes(norm(w))));
  const verein = (S.d.vereine || []).find(v => e.o && norm(e.o).includes(norm(v.f.name)));
  openSheet(`${safeUrl(e.img) ? `<img class="hero-img" src="${esc(e.img)}" alt="">` : ''}<div class="pad">
    <div class="tags" style="display:flex;gap:6px;flex-wrap:wrap">${e.x ? `<span class="tag x">${t('abgesagt')}</span>` : ''}${(e.k || []).map(k => `<span class="tag">${KAT_ICON[k]} ${t('kat_' + k)}</span>`).join('')}${e.pr === 'gratis' ? `<span class="tag gratis">${t('gratis')}</span>` : ''}</div>
    <h2>${esc(titel(e))}</h2>${titel(e) !== e.t ? `<div class="small mute" style="margin-top:-4px">${esc(e.t)}</div>` : ''}
    <div class="kv"><span>📅</span><b>${esc(wd(e._s, true))}, ${esc(fmtDay(e._s))} ${e._s.getFullYear()}${esc(bis)}</b>
      <span>🕒</span><span>${esc(zeit)}</span>
      ${dorf || e.p ? `<span>📍</span><span>${esc([e.p, dorf].filter(Boolean).join(', '))}</span>` : ''}
      ${e.o ? `<span>👥</span><span>${verein ? `<a href="#/verein/${esc(verein.id)}">${esc(e.o)}</a>` : esc(e.o)}</span>` : ''}
      ${e.pw ? `<span>💶</span><span>${t('ab')} ${esc(e.pw)} €</span>` : ''}</div>
    <div class="actions">
      <button class="btn prim" onclick="toggleFav('${esc(e.id)}');this.innerHTML=S.fav.has('${esc(e.id)}')?'★ ${t('gemerkt')}':'☆ ${t('merken')}'">${S.fav.has(e.id) ? '★ ' + t('gemerkt') : '☆ ' + t('merken')}</button>
      <button class="btn" onclick="const k=document.getElementById('kalwahl');k.hidden=!k.hidden">📅 ${t('kalender')}</button>
      <button class="btn" onclick="erinnern('${esc(e.id)}')">⏰ ${t('erinnern')}</button>
      <button class="btn" onclick="teilen('${esc(e.id)}')">↗ ${t('teilen')}</button>
      <a class="btn" target="_blank" rel="noopener" href="${esc(maps)}">🧭 ${t('route')}</a>
      ${safeUrl(e.u) ? `<a class="btn" target="_blank" rel="noopener" href="${esc(e.u)}">🌐 ${t('webseite')}</a>` : ''}
    </div>
    <div id="kalwahl" class="card" hidden style="margin:-4px 0 14px">${kalenderLinks(e)}</div>
    ${g ? `<a class="banner" href="#/gross/${esc(g.id)}" style="--b:${esc(g.farbe)};min-height:0;margin:8px 0"><div class="k">${t('grosse')}</div><b>${esc(L(g.name))} →</b></a>` : ''}
    <div class="desc">${esc(e.d)}</div>
    <p class="mute small">${esc((e.src || []).join(' · '))}</p></div>`);
}, 'events');

/* ---- Große Events */
route(/^\/gross\/(.+)$/, id => {
  const g = (S.d.inhalte.grosse_events || []).find(x => x.id === id); if (!g) return go('#/');
  const evs = S.d.events.filter(e => (g.stichworte || []).some(w => norm(e.t + ' ' + e.d.slice(0, 200)).includes(norm(w))));
  view(`<a class="banner" style="--b:${esc(g.farbe)};min-height:190px"><span class="sym" style="font-size:120px">${esc(g.symbol || '★')}</span>
      <div class="k">${t('grosse')}</div><h3 style="font-size:34px">${esc(L(g.name))}</h3><div class="cd">${esc(countdown(g))}</div><div>${esc(g.ort)}</div></a>
    <div class="card" style="margin-top:14px"><p class="sage" style="margin-top:0">${esc(L(g.text))}</p>
      ${g.hinweis_verkehr ? `<div class="mitteilung warnung"><b>🚧 ${S.lang === 'it' ? 'Traffico' : S.lang === 'en' ? 'Traffic' : 'Verkehr'}</b>${esc(g.hinweis_verkehr)}</div>` : ''}
      ${(g.programm || []).length ? `<h3 style="margin-top:14px">Programm</h3><ul class="list">${g.programm.map(p => `<li><b style="min-width:110px">${esc(fmtDay(new Date(p.datum + 'T00:00')))}</b>${esc(p.text)}</li>`).join('')}</ul>` : ''}
      <div class="actions" style="display:flex;gap:8px;margin-top:12px">${safeUrl(g.link) ? `<a class="btn prim" href="${esc(g.link)}" target="_blank" rel="noopener">🌐 ${t('webseite')}</a>` : ''}
      <button class="btn" onclick="history.back()">← ${t('nav_events')}</button></div></div>
    ${evs.length ? `<h2 class="sec">${t('nav_events')}</h2>${evs.slice(0, 40).map(evCard).join('')}` : ''}${foot()}`);
}, 'events');

/* ================================================================== HEUTE / PRAKTISCH */
function schneeKurz() {
  const st = ((S.d.schnee || {}).stationen || []).filter(x => x.HS != null).sort((a, b) => b.HS - a.HS)[0];
  const v = ((S.d.schnee || {}).vorschau || [])[0];
  if (!st && !v) return '';
  return `<div class="schnee-kurz">${st ? `<span>📏 <b>${Math.round(st.HS)} cm</b> <small>${esc(st.name)}</small></span>${st.d24 != null ? `<span>🆕 <b>${Math.max(0, Math.round(st.d24))} cm</b> <small>24 h</small></span>` : ''}` : ''}${v ? `<span>🌨️ <b>${v.summe7} cm</b> <small>${L3('nächste 7 Tage', 'prossimi 7 gg', 'next 7 days')}</small></span>` : ''}</div>`;
}
function lawinenKarte() {
  const lw = S.d.lawinen || {}; const regs = lw.regionen || [];
  if (!regs.length) return `<p class="mute">${S.lang === 'it' ? 'Nessun bollettino disponibile.' : S.lang === 'en' ? 'No bulletin available.' : 'Aktuell kein Lawinenbericht für die Region (außerhalb der Saison).'}</p>`;
  const max = Math.max(...regs.map(r => r.max || 0));
  const namen = {1: ['gering', 'debole', 'low'], 2: ['mäßig', 'moderato', 'moderate'], 3: ['erheblich', 'marcato', 'considerable'], 4: ['groß', 'forte', 'high'], 5: ['sehr groß', 'molto forte', 'very high']};
  const nm = s => (namen[s] || ['–', '–', '–'])[S.lang === 'it' ? 1 : S.lang === 'en' ? 2 : 0];
  return `<div class="lw"><div class="stufe s${max}">${max || '–'}</div><div><b>${esc(nm(max))}</b><div class="small mute">${esc(regs.map(r => r.name).join(', '))}</div></div></div>
    ${regs.slice(0, 3).map(r => `<p class="small" style="margin:8px 0 0">${(r.stufen || []).map(s => `<span class="pill s${s.stufe}" style="color:#fff">${s.stufe}</span> ${s.ueber ? '> ' + esc(s.ueber) + ' m' : s.unter ? '< ' + esc(s.unter) + ' m' : ''}`).join(' &nbsp; ')}<br>${esc((r.text || {})[S.lang === 'it' ? 'it' : 'de'] || (r.text || {}).de || '')}</p>`).join('')}
    <a class="btn klein" style="margin-top:10px" href="https://avalanche.report" target="_blank" rel="noopener">avalanche.report ↗</a>`;
}
function wetterKarte() {
  const w = S.d.wetter || {}; const orte = w.orte || []; const o = orte[S.wxOrt] || orte[0];
  const land = w.land;
  return `${o ? `<div class="chips ort-tabs">${orte.map((x, i) => `<button class="chip ${i === S.wxOrt ? 'on' : ''}" onclick="S.wxOrt=${i};renderInfo()">${esc(x.name)}</button>`).join('')}</div>
    <div class="wx-now"><div class="t">${esc(o.icon)} ${Math.round(o.temp)}°</div><div><b>${esc(wxT(o.code, o.text))}</b><div class="small mute">${S.lang === 'en' ? 'feels like' : S.lang === 'it' ? 'percepita' : 'gefühlt'} ${Math.round(o.gefuehlt)}° · 💨 ${Math.round(o.wind)} km/h${o.hoehe ? ' · ' + Math.round(o.hoehe) + ' m' : ''}</div></div></div>
    <div class="wx-days">${(o.tage || []).map(d => { const dd = new Date(d.datum + 'T12:00'); return `<div class="wx-day"><div class="small mute">${esc(wd(dd))}</div><div class="i">${esc(d.icon)}</div><b>${Math.round(d.max)}°</b><span class="mute">${Math.round(d.min)}°</span>${d.schnee > 0 ? `<div class="small">❄ ${d.schnee}cm</div>` : d.regen > 0.4 ? `<div class="small">💧${Math.round(d.regen)}mm</div>` : ''}</div>`; }).join('')}</div>` : ''}
    ${land ? `<div style="margin-top:14px"><b>${esc(land.titel)}</b><p class="small" style="margin:4px 0">${esc(land.text)} ${esc(land.temperaturen)}</p><p class="small mute" style="margin:0">${esc(land.entwicklung || '')}</p><p class="small mute">Landeswetterdienst Südtirol${land.zuverlaessigkeit ? ' · ' + esc(land.zuverlaessigkeit) + ' %' : ''}</p></div>` : ''}`;
}
function paesseKarte() {
  const p = S.d.paesse || {}; const lbl = {frei: S.lang === 'it' ? 'nessuna chiusura' : S.lang === 'en' ? 'no closure reported' : 'keine Sperre gemeldet', gesperrt: S.lang === 'it' ? 'chiuso' : S.lang === 'en' ? 'closed' : 'gesperrt', hinweis: S.lang === 'it' ? 'avviso' : S.lang === 'en' ? 'notice' : 'Hinweis'};
  return `<ul class="list">${(p.paesse || []).map(x => `<li><span style="flex:1"><b>${esc(x.name.split(' / ')[0])}</b><span class="small mute"> ${esc(x.name.split(' / ').slice(1).join(' / '))}</span>${(x.meldungen || []).map(m => `<div class="small mute">${esc(m)}</div>`).join('')}</span><span class="pill ${esc(x.status)}">${esc(lbl[x.status] || x.status)}</span></li>`).join('')}</ul>
    ${(p.meldungen || []).length ? `<details style="margin-top:8px"><summary class="small">${(p.meldungen || []).length} ${S.lang === 'it' ? 'altri avvisi' : 'weitere Meldungen'}</summary>${p.meldungen.map(m => `<p class="small">${esc(m)}</p>`).join('')}</details>` : ''}
    <a class="btn klein" style="margin-top:8px" href="${esc(safeUrl(p.link) || 'https://verkehr.provinz.bz.it/')}" target="_blank" rel="noopener">Verkehrsmeldungen ↗</a>`;
}
function liftKarte() {
  if (!S.orte) return `<p class="mute small">…</p>`;
  const l = S.orte.filter(p => p.k.includes('lift')); const pi = S.orte.filter(p => p.k.includes('piste'));
  const offen = a => a.filter(p => p.offen === true).length;
  const zeile = p => `<li><span style="flex:1">${esc(L(p.t))}<span class="small mute"> ${esc(p._dorf ? dorfName(p._dorf) : p.dorf)}</span></span><span class="pill ${p.offen ? 'offen' : 'zu'}">${p.offen ? t('offen') : t('zu')}</span></li>`;
  return `<div class="row"><div><div class="t" style="font-family:var(--serif);font-size:30px;font-weight:800">${offen(l)}/${l.length}</div><div class="small mute">${S.lang === 'it' ? 'Impianti aperti' : S.lang === 'en' ? 'Lifts open' : 'Lifte offen'}</div></div>
    <div style="margin-left:24px"><div style="font-family:var(--serif);font-size:30px;font-weight:800">${offen(pi)}/${pi.length}</div><div class="small mute">${S.lang === 'it' ? 'Piste aperte' : S.lang === 'en' ? 'Slopes open' : 'Pisten offen'}</div></div></div>
    <details style="margin-top:8px"><summary class="small">${S.lang === 'it' ? 'Impianti' : 'Lifte'}</summary><ul class="list">${l.sort((a, b) => (b.offen ? 1 : 0) - (a.offen ? 1 : 0)).map(zeile).join('')}</ul></details>
    <details><summary class="small">${S.lang === 'it' ? 'Piste' : 'Pisten'}</summary><ul class="list">${pi.sort((a, b) => (b.offen ? 1 : 0) - (a.offen ? 1 : 0)).map(zeile).join('')}</ul></details>`;
}
function muellKarte() {
  const z = ((S.d.inhalte.muellkalender || {}).zonen || []);
  if (!z.length) return `<p class="mute small">${S.lang === 'it' ? 'Il comune non ha ancora inserito il calendario.' : 'Die Gemeinde hat den Müllkalender noch nicht eingetragen.'}</p>`;
  const sel = store.get('muellzone', z[0].name); const zone = z.find(x => x.name === sel) || z[0];
  const heute = new Date(new Date().toDateString()); const out = [];
  for (let i = 0; i < 21; i++) {
    const d = new Date(+heute + i * 864e5); const ds = isoDay(d); const wdx = (d.getDay() + 6) % 7;
    for (const r of zone.regeln || []) {
      if (r.wochentag !== wdx) continue;
      if (r.alle > 1 && r.ab) { const w = Math.round((d - new Date(r.ab + 'T00:00')) / (7 * 864e5)); if (w % r.alle) continue; }
      out.push({d, art: r.art});
    }
    for (const x of zone.termine || []) if (x.datum === ds) out.push({d, art: x.art});
  }
  return `<select class="inp" onchange="store.set('muellzone',this.value);renderInfo()">${z.map(x => `<option ${x.name === zone.name ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select>
    <ul class="list">${out.slice(0, 8).map(x => `<li><b style="min-width:120px">${esc(wd(x.d))}, ${esc(fmtDay(x.d))}</b>${esc(x.art)}</li>`).join('') || '<li class="mute">—</li>'}</ul>`;
}
function gemeindenKarte() {
  const g = S.d.inhalte.gemeinden || [];
  const filled = g.filter(x => (x.amt && (x.amt.zeiten || x.amt.tel)) || (x.recyclinghof && x.recyclinghof.zeiten));
  if (!filled.length) return `<p class="mute small">${S.lang === 'it' ? 'Orari non ancora inseriti.' : 'Öffnungszeiten noch nicht eingetragen (Verwaltung → Inhalte).'}</p>`;
  return filled.map(x => `<div style="margin:8px 0"><b>${esc(x.name)}</b>
    ${x.amt && x.amt.zeiten ? `<div class="small">🏛️ ${esc(x.amt.zeiten)} ${x.amt.tel ? `· <a href="tel:${esc(x.amt.tel)}">${esc(x.amt.tel)}</a>` : ''}</div>` : ''}
    ${x.recyclinghof && x.recyclinghof.zeiten ? `<div class="small">♻️ ${esc(x.recyclinghof.zeiten)} ${esc(x.recyclinghof.adresse || '')}</div>` : ''}</div>`).join('');
}
function notdienstKarte() {
  const n = S.d.notdienst || {}; const nr = S.d.inhalte.notrufnummern || [];
  return `<div class="row">${nr.map(x => `<a class="btn ${x.nummer === '112' ? 'prim' : ''}" href="tel:${esc(x.nummer)}">📞 ${esc(x.nummer)} <span class="small" style="font-weight:500">${esc(L(x.name))}</span></a>`).join('')}</div>
    ${(n.text || []).length ? `<div style="margin-top:12px"><b>${S.lang === 'it' ? 'Medici e farmacie di turno' : 'Diensthabende Ärzte & Apotheken'}</b>${n.text.map(l => `<div class="small">${esc(l)}</div>`).join('')}
    <div class="small mute">La Usc di Ladins${n.datum ? ' · ' + esc(n.datum) : ''} ${safeUrl(n.quelle) ? `· <a href="${esc(n.quelle)}" target="_blank" rel="noopener">Quelle ↗</a>` : ''}</div></div>` : ''}`;
}
function ladenKarte() {
  const l = S.d.laden || []; const park = (S.orte || []).filter(p => p.k.includes('parken')).concat((S.d.inhalte.parkplaetze || []).map(p => ({t: {de: p.name}, dorf: p.dorf, gps: p.gps})));
  const map = g => g && g[0] ? `https://www.google.com/maps/search/?api=1&query=${g[0]},${g[1]}` : '';
  return `<b>🔌 ${l.length} ${S.lang === 'it' ? 'stazioni di ricarica' : 'Ladestationen'}</b><ul class="list">${l.map(s => `<li><span style="flex:1">${esc(s.adr || s.name)}<span class="small mute"> ${esc(s.ort)} · ${esc(s.anbieter)}${s.plaetze ? ' · ' + esc(s.plaetze) + ' ⚡' : ''}</span></span>${s.aktiv ? '' : '<span class="pill zu">✕</span>'}${map(s.gps) ? `<a class="btn klein" href="${esc(map(s.gps))}" target="_blank" rel="noopener">🧭</a>` : ''}</li>`).join('')}</ul>
    ${park.length ? `<b style="display:block;margin-top:10px">🅿️ ${S.lang === 'it' ? 'Parcheggi' : 'Parkplätze'}</b><ul class="list">${park.slice(0, 40).map(p => `<li><span style="flex:1">${esc(L(p.t))}<span class="small mute"> ${esc(p.dorf || '')}</span></span>${map(p.gps) ? `<a class="btn klein" href="${esc(map(p.gps))}" target="_blank" rel="noopener">🧭</a>` : ''}</li>`).join('')}</ul>` : ''}`;
}
async function busLaden() {
  if (STATISCH) { const el = $('#busliste'); if (el) el.innerHTML = `<li class="mute">${S.lang === 'it' ? 'Orari in tempo reale su südtirolmobil:' : 'Live-Abfahrten direkt bei südtirolmobil:'}</li>`; return; }
  const halt = store.get('bushalt', (S.d.bus_halte || [])[0]); const el = $('#busliste'); if (!el || !halt) return;
  el.innerHTML = '<li class="mute">…</li>';
  try {
    const r = await fetch('api/bus?halt=' + encodeURIComponent(halt)); const deps = await r.json();
    if (!r.ok) throw new Error(deps.fehler);
    el.innerHTML = deps.length ? deps.slice(0, 10).map(d => `<li><span class="lin">${esc(d.linie)}</span><span style="flex:1">${esc(d.richtung)}<span class="small mute">${d.steig ? ' · ' + esc(d.steig) : ''}</span></span><span class="zeit">${esc(d.zeit)}${d.echtzeit ? ' <span class="rt">● live</span>' : ''}</span></li>`).join('')
      : `<li class="mute">${S.lang === 'it' ? 'Nessuna partenza nelle prossime ore.' : 'Keine Abfahrten in nächster Zeit.'}</li>`;
  } catch (e) { el.innerHTML = `<li class="mute">${navigator.onLine ? 'Fahrplan gerade nicht erreichbar.' : t('offline')}</li>`; }
}
function renderInfo() {
  const halte = S.d.bus_halte || []; const halt = store.get('bushalt', halte[0]);
  const ms = (S.d.mitteilungen || []);
  const cams = (S.d.webcams || []);
  view(`${ms.length ? `<h2 class="sec">${t('mitteilungen')}</h2>${ms.slice(0, 6).map(m => `<div class="mitteilung ${m.art === 'warnung' ? 'warnung' : ''}"><b>${m.art === 'warnung' ? '⚠️' : '📢'} ${esc(m.titel)}</b><span class="small mute">${esc(m.gemeinde || '')} · ${esc((m.am || '').slice(0, 10))}</span><div>${esc(m.text)}</div></div>`).join('')}` : ''}
  <div class="grid" style="margin-top:14px;grid-template-columns:repeat(auto-fill,minmax(320px,1fr))">
    <div class="card" style="grid-column:1/-1"><h3>⛅ ${t('wetter')}</h3>${wetterKarte()}</div>
    <div class="card"><h3>🏔️ ${t('lawinen')} & ❄️ ${L3('Schnee', 'Neve', 'Snow', 'Nëi')}</h3>${schneeKurz()}${lawinenKarte()}<a class="btn prim klein" style="margin:10px 0 0 6px" href="#/schnee">${L3('Alle Schnee-Infos', 'Tutto sulla neve', 'All snow info', 'Dut sun la nëi')} →</a></div>
    <div class="card"><h3>🛣️ ${t('paesse')}</h3>${paesseKarte()}</div>
    <div class="card"><h3>🚡 ${t('lifte')}</h3><div id="liftkarte">${liftKarte()}</div></div>
    <div class="card bus"><div class="row"><h3>🚌 ${t('bus')}</h3><span class="spacer"></span><button class="btn klein" onclick="busLaden()">↻</button></div>
      <select class="inp" style="margin:8px 0;${STATISCH ? 'display:none' : ''}" onchange="store.set('bushalt',this.value);busLaden()">${halte.map(h => `<option ${h === halt ? 'selected' : ''}>${esc(h)}</option>`).join('')}</select>
      <ul class="list" id="busliste"></ul><a class="small" href="https://www.suedtirolmobil.info" target="_blank" rel="noopener">südtirolmobil – Fahrplan ↗</a></div>
    <div class="card"><h3>⚕️ ${t('notdienst')}</h3>${notdienstKarte()}</div>
    <div class="card"><h3>🗑️ ${t('muell')}</h3>${muellKarte()}</div>
    <div class="card"><h3>🏛️ ${t('gemeinden')}</h3>${gemeindenKarte()}</div>
    <div class="card"><h3>🅿️ ${t('laden')}</h3><div id="ladenkarte">${ladenKarte()}</div></div>
  </div>
  ${cams.length ? `<div class="row"><h2 class="sec">📷 ${t('webcams')} <small>${cams.length}</small></h2><span class="spacer"></span><a class="btn klein" href="#/webcams">${S.lang === 'it' ? 'Tutte' : S.lang === 'en' ? 'All' : 'Alle'} →</a></div><div class="cams">${cams.slice(0, 6).map((c, i) => camKachel(c, i)).join('')}</div>` : ''}
  ${foot()}`);
  busLaden();
  if (!S.orte) orteLaden().then(() => { const a = $('#liftkarte'); if (a) a.innerHTML = liftKarte(); const b = $('#ladenkarte'); if (b) b.innerHTML = ladenKarte(); });
}
route(/^\/info$/, renderInfo, 'info');
// ---------------------------------------------------------------- SCHNEE & LAWINEN
const LW_NAMEN = {0: ['–', '–', '–', '–'], 1: ['gering', 'debole', 'low', 'debl'], 2: ['mäßig', 'moderato', 'moderate', 'moderé'], 3: ['erheblich', 'marcato', 'considerable', 'marcé'], 4: ['groß', 'forte', 'high', 'grand'], 5: ['sehr groß', 'molto forte', 'very high', 'dër grand']};
const lwName = s => { const n = LW_NAMEN[s] || LW_NAMEN[0]; return L3(n[0], n[1], n[2], n[3]); };
const PROBLEM = {
  new_snow: ['❄️', 'Neuschnee', 'Neve fresca', 'New snow'], wind_slab: ['🌬️', 'Triebschnee', 'Neve ventata', 'Wind slab'],
  persistent_weak_layers: ['⚠️', 'Altschnee', 'Strati deboli persistenti', 'Persistent weak layers'], wet_snow: ['💧', 'Nassschnee', 'Neve bagnata', 'Wet snow'],
  gliding_snow: ['🧊', 'Gleitschnee', 'Valanghe di slittamento', 'Gliding snow'], favourable_situation: ['🙂', 'Günstige Situation', 'Situazione favorevole', 'Favourable situation']};
const probName = p => { const x = PROBLEM[p] || ['•', p, p, p]; return x[0] + ' ' + L3(x[1], x[2], x[3]); };
const hoeheTxt = v => v == null || v === '' ? '' : v === 'treeline' ? L3('Waldgrenze', 'limite del bosco', 'treeline') : v + ' m';
const cm = v => v == null ? '–' : (Math.round(v) + ' cm');
function kompass(aspekte) {
  const R = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW']; const an = new Set((aspekte || []).map(a => String(a).toUpperCase()));
  const seg = R.map((r, i) => { const a0 = (i * 45 - 22.5 - 90) * Math.PI / 180, a1 = (i * 45 + 22.5 - 90) * Math.PI / 180;
    const p = (a, rr) => `${(30 + rr * Math.cos(a)).toFixed(1)},${(30 + rr * Math.sin(a)).toFixed(1)}`;
    return `<path d="M${p(a0, 8)} L${p(a0, 27)} A27 27 0 0 1 ${p(a1, 27)} L${p(a1, 8)} A8 8 0 0 0 ${p(a0, 8)}Z" class="${an.has(r) ? 'an' : ''}"/>`; }).join('');
  return `<svg class="kompass" viewBox="0 0 60 60" aria-label="${esc([...an].join(', '))}">${seg}<text x="30" y="5.5">N</text></svg>`;
}
function hoehenStufen(stufen) {
  if (!stufen || !stufen.length) return '';
  const am = (stufen.filter(s => !s.zeit || s.zeit === 'all_day' || s.zeit === 'earlier').length ? stufen.filter(s => !s.zeit || s.zeit === 'all_day' || s.zeit === 'earlier') : stufen);
  const oben = am.find(s => s.ueber) || am[0]; const unten = am.find(s => s.unter) || am[am.length - 1];
  const grenze = oben.ueber || unten.unter || '';
  return `<div class="berg"><svg viewBox="0 0 160 90"><path d="M0 90 L60 18 L80 30 L100 8 L160 90Z" class="b-unten s${unten.stufe}"/>
    <path d="M38 44 L60 18 L80 30 L100 8 L128 46Z" class="b-oben s${oben.stufe}"/><line x1="20" x2="145" y1="45" y2="45" stroke="#fff" stroke-dasharray="3 3" opacity=".8"/></svg>
    <div class="b-lab o"><span class="stufe s${oben.stufe}">${oben.stufe}</span>${grenze ? '> ' + esc(hoeheTxt(grenze)) : esc(lwName(oben.stufe))}</div>
    <div class="b-lab u"><span class="stufe s${unten.stufe}">${unten.stufe}</span>${grenze && oben !== unten ? '< ' + esc(hoeheTxt(grenze)) : esc(lwName(unten.stufe))}</div></div>`;
}
function schneeBalken(tage, key, einheit) {
  const max = Math.max(1, ...tage.map(d => d[key] || 0));
  return `<div class="sbalken">${tage.map(d => { const v = d[key] || 0; const dd = new Date(d.datum + 'T12:00');
    return `<div class="sb"><span class="w">${v >= 0.5 ? Math.round(v) : ''}</span><i style="height:${Math.max(2, v / max * 100)}%"></i><span class="d">${esc(wd(dd))}</span><span class="ic">${esc(d.icon || '')}</span>${d.sgrenze != null ? `<span class="sg">${(d.sgrenze / 1000).toFixed(1)}k</span>` : ''}</div>`; }).join('')}</div>
    <div class="small mute" style="margin-top:4px">${einheit}</div>`;
}
function schneeLinie(verlauf) {
  if (!verlauf || verlauf.length < 3) return '';
  const W = 320, H = 90, max = Math.max(10, ...verlauf.map(x => x[1]));
  const pts = verlauf.map((x, i) => [i / (verlauf.length - 1) * W, H - x[1] / max * (H - 12)]);
  const d = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
  return `<div class="slinie-w"><span class="sl-max">${Math.round(max)} cm</span><svg class="slinie" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><path d="${d} L${W} ${H} L0 ${H}Z" class="fl"/><path d="${d}" class="ln"/></svg>
    <div class="sl-x"><span>${esc(verlauf[0][0].slice(8, 10) + '.' + verlauf[0][0].slice(5, 7))}</span><span>${L3('heute', 'oggi', 'today', 'incö')}</span></div></div>`;
}
function renderSchnee() {
  const lw = S.d.lawinen || {}; const regs = lw.regionen || []; const sn = S.d.schnee || {};
  const st = (sn.stationen || []).filter(x => x.HS != null); const vs = sn.vorschau || [];
  const lg = S.lang === 'it' ? 'it' : S.lang === 'en' ? 'en' : 'de';
  S.svOrt = Math.min(S.svOrt || 0, Math.max(0, vs.length - 1)); const v = vs[S.svOrt];
  const ref = st.slice().sort((a, b) => (b.HS || 0) - (a.HS || 0))[0];
  const neu = k => { const w = st.map(x => x[k]).filter(x => x != null); return w.length ? Math.max(0, Math.max(...w)) : null; };
  const max = regs.length ? Math.max(...regs.map(r => r.max || 0)) : 0;
  const regAkt = regs[S.lwReg || 0] || regs[0];
  const tx = regAkt ? ((regAkt.texte || {})[lg] || (regAkt.texte || {}).de || {}) : {};
  const tend = {increasing: ['↗', 'Gefahr steigt', 'pericolo in aumento', 'increasing'], steady: ['→', 'gleichbleibend', 'stabile', 'steady'], decreasing: ['↘', 'Gefahr nimmt ab', 'pericolo in diminuzione', 'decreasing']}[regAkt && regAkt.tendenz_typ];
  const fmtZeit = s => { const d = new Date(s); return isNaN(d) ? '' : d.toLocaleString(S.lang === 'en' ? 'en-GB' : S.lang === 'it' ? 'it-IT' : 'de-DE', {weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit'}); };
  view(`<div class="ober">${L3('Schnee & Lawinen', 'Neve & valanghe', 'Snow & avalanches', 'Nëi y lavines')}</div>
  <h2 class="sec">❄️ ${L3('Schneelage im Gadertal', 'Situazione neve in Val Badia', 'Snow in Val Badia', 'Nëi te Val Badia')}</h2>
  <div class="snow-kpi">
    <div class="tile k-hs"><span class="lab">${L3('Schneehöhe', 'Altezza neve', 'Snow depth', 'Altëza dla nëi')}${ref ? ' · ' + esc(ref.name) : ''}</span><span class="big">${ref ? Math.round(ref.HS) : '–'}<small>cm</small></span><span class="sub">${ref ? esc(ref.hoehe + ' m · ' + L3('gemessen', 'misurata', 'measured', 'mesurada')) : ''}</span></div>
    <div class="tile"><span class="lab">${L3('Neuschnee 24 h', 'Neve fresca 24 h', 'New snow 24 h', 'Nëi nöia 24 h')}</span><span class="big">${neu('d24') == null ? '–' : Math.round(neu('d24'))}<small>cm</small></span></div>
    <div class="tile"><span class="lab">48 h / 72 h</span><span class="big sm">${neu('d48') == null ? '–' : Math.round(neu('d48'))} / ${neu('d72') == null ? '–' : Math.round(neu('d72'))}<small>cm</small></span></div>
    <div class="tile"><span class="lab">${L3('7 Tage', '7 giorni', '7 days', '7 dis')}</span><span class="big sm">${neu('d7') == null ? '–' : Math.round(neu('d7'))}<small>cm</small></span></div>
    <div class="tile k-saison"><span class="lab">${L3('Neuschnee Saison', 'Neve fresca stagione', 'Season snowfall', 'Nëi dla sajun')}</span><span class="big">${ref && ref.saison_neu != null ? ref.saison_neu : (v ? v.saison_modell : '–')}<small>cm</small></span><span class="sub">${L3('seit', 'dal', 'since', 'dal')} ${esc((sn.saisonstart || '').split('-').reverse().join('.'))}${ref && ref.saison_max ? ' · max ' + Math.round(ref.saison_max) + ' cm' : ''}</span></div>
    <div class="tile"><span class="lab">${L3('Letzter Schneefall', 'Ultima nevicata', 'Last snowfall', 'Ultima nevada')}</span><span class="big sm">${ref && ref.letzter_schnee ? esc(new Date(ref.letzter_schnee + 'T12:00').toLocaleDateString(S.lang === 'en' ? 'en-GB' : S.lang === 'it' ? 'it-IT' : 'de-DE', {day: 'numeric', month: 'short'})) : '–'}</span></div>
  </div>

  <div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(320px,1fr));margin-top:14px">
    <div class="card" style="grid-column:1/-1"><div class="row"><h3>🌨️ ${L3('Schneevorschau 7 Tage', 'Previsione neve 7 giorni', '7-day snow forecast', 'Previjiun dla nëi 7 dis')}</h3><span class="spacer"></span>${v ? `<b class="pill" style="background:var(--akz1);color:#fff">Σ ${v.summe7} cm</b>` : ''}</div>
      ${vs.length ? `<div class="chips">${vs.map((x, i) => `<button class="chip ${i === S.svOrt ? 'on' : ''}" onclick="S.svOrt=${i};renderSchnee()">${esc(x.name)}</button>`).join('')}</div>
      ${schneeBalken(v.tage || [], 'schnee', L3('Neuschnee in cm pro Tag · unten: Schneefallgrenze (k = 1000 m)', 'Neve fresca in cm al giorno · sotto: limite delle nevicate (k = 1000 m)', 'New snow in cm per day · below: snow line (k = 1000 m)'))}
      <table class="stab"><tr><th></th>${(v.tage || []).map(d => `<th>${esc(wd(new Date(d.datum + 'T12:00')))}</th>`).join('')}</tr>
        <tr><td>🌡️</td>${(v.tage || []).map(d => `<td>${d.max != null ? Math.round(d.max) : '–'}° / ${d.min != null ? Math.round(d.min) : '–'}°</td>`).join('')}</tr>
        <tr><td>0°C</td>${(v.tage || []).map(d => `<td>${d.fgrenze_min != null ? Math.round(d.fgrenze_min / 100) * 100 : '–'}–${d.fgrenze_max != null ? Math.round(d.fgrenze_max / 100) * 100 : '–'} m</td>`).join('')}</tr>
        <tr><td>💧</td>${(v.tage || []).map(d => `<td>${d.regen != null ? Math.round(d.regen) : '–'} mm</td>`).join('')}</tr></table>
      <p class="small mute">${L3('Modellwerte (Open-Meteo) für', 'Valori di modello (Open-Meteo) per', 'Model values (Open-Meteo) for')} ${esc(v.hoehe)} m · ${L3('Saison laut Modell', 'Stagione da modello', 'Season (model)')}: ${v.saison_modell} cm</p>`
      : `<p class="mute">${L3('Noch keine Vorschau – wird beim nächsten Sammeln geladen.', 'Nessuna previsione ancora.', 'No forecast yet.')}</p>`}</div>

    <div class="card" style="grid-column:1/-1"><div class="row"><h3>🏔️ ${t('lawinen')}</h3><span class="spacer"></span>${regAkt && regAkt.gueltig ? `<span class="small mute">${L3('gültig bis', 'valido fino', 'valid until')} ${esc(fmtZeit(regAkt.gueltig))}</span>` : ''}</div>
      ${!regs.length ? `<p class="mute">${L3('Aktuell kein Lawinenbericht für die Region (außerhalb der Saison).', 'Nessun bollettino disponibile.', 'No bulletin available.')}</p>` : `
      ${regs.length > 1 ? `<div class="chips">${regs.map((r, i) => `<button class="chip ${r === regAkt ? 'on' : ''}" onclick="S.lwReg=${i};renderSchnee()"><span class="pill s${r.max}" style="color:#fff;padding:0 6px">${r.max}</span> ${esc(r.name)}</button>`).join('')}</div>` : ''}
      <div class="lw-kopf">${hoehenStufen(regAkt.stufen)}<div style="flex:1;min-width:200px">
        <div class="lw"><div class="stufe s${regAkt.max}">${regAkt.max || '–'}</div><div><b>${esc(lwName(regAkt.max))}</b><div class="small mute">${esc(regAkt.name)}</div>${tend ? `<div class="small">${tend[0]} ${L3('Tendenz', 'Tendenza', 'Trend')}: ${esc(L3(tend[1], tend[2], tend[3]))}</div>` : ''}</div></div>
        ${tx.titel ? `<p style="margin:10px 0 0"><b>${esc(tx.titel)}</b></p>` : ''}</div></div>
      ${(regAkt.probleme || []).length ? `<h4>${L3('Lawinenprobleme', 'Problemi valanghivi', 'Avalanche problems', 'Problems de lavines')}</h4><div class="probs">${regAkt.probleme.map(p => `<div class="prob">${kompass(p.aspekte)}<div><b>${esc(probName(p.typ))}</b>
        <div class="small mute">${p.ueber ? '> ' + esc(hoeheTxt(p.ueber)) : ''}${p.unter ? ' < ' + esc(hoeheTxt(p.unter)) : ''}${!p.ueber && !p.unter ? L3('alle Höhen', 'tutte le quote', 'all elevations') : ''}${p.zeit && p.zeit !== 'all_day' ? ' · ' + esc(p.zeit === 'later' ? L3('Nachmittag', 'pomeriggio', 'afternoon') : L3('Vormittag', 'mattina', 'morning')) : ''}</div>
        ${p.aspekte && p.aspekte.length ? `<div class="small">${esc(p.aspekte.join(' · '))}</div>` : ''}</div></div>`).join('')}</div>` : ''}
      ${tx.gefahr ? `<h4>${L3('Gefahrenbeurteilung', 'Valutazione del pericolo', 'Danger assessment')}</h4><p class="small">${esc(tx.gefahr)}</p>` : ''}
      ${tx.schneedecke ? `<h4>${L3('Schneedecke', 'Manto nevoso', 'Snowpack', 'Manto de nëi')}</h4><p class="small">${esc(tx.schneedecke)}</p>` : ''}
      ${tx.tendenz ? `<h4>${L3('Tendenz', 'Tendenza', 'Tendency')}</h4><p class="small">${esc(tx.tendenz)}</p>` : ''}
      <p class="small mute">${L3('Herausgegeben', 'Pubblicato', 'Published')} ${esc(fmtZeit(regAkt.veroeffentlicht || lw.stand))} · Lawinenwarndienst Euregio</p>`}
      <a class="btn klein" href="https://avalanche.report" target="_blank" rel="noopener">avalanche.report ↗</a></div>

    ${st.length ? `<div class="card" style="grid-column:1/-1"><h3>📏 ${L3('Messstationen', 'Stazioni di misura', 'Measuring stations', 'Stazions de mesuraziun')}</h3>
      ${ref && ref.verlauf ? `<div class="small mute">${L3('Schneehöhe seit Saisonbeginn', 'Altezza neve da inizio stagione', 'Snow depth since season start')} · ${esc(ref.name)}</div>${schneeLinie(ref.verlauf)}` : ''}
      <table class="stab st"><tr><th>${L3('Station', 'Stazione', 'Station')}</th><th>${L3('Höhe', 'Quota', 'Alt.')}</th><th>${L3('Schnee', 'Neve', 'Snow')}</th><th>24h</th><th>72h</th><th>7d</th><th>🌡️</th><th>💨</th></tr>
      ${(sn.stationen || []).map(x => `<tr><td><b>${esc(x.name)}</b></td><td>${esc(x.hoehe)} m</td><td><b>${cm(x.HS)}</b></td><td>${x.d24 != null ? (x.d24 > 0 ? '+' : '') + Math.round(x.d24) : '–'}</td><td>${x.d72 != null ? (x.d72 > 0 ? '+' : '') + Math.round(x.d72) : '–'}</td><td>${x.d7 != null ? (x.d7 > 0 ? '+' : '') + Math.round(x.d7) : '–'}</td><td>${x.LT != null ? Math.round(x.LT * 10) / 10 + '°' : '–'}</td><td>${x.WG != null ? Math.round(x.WG * 3.6) + ' km/h' : '–'}</td></tr>`).join('')}</table>
      <p class="small mute">${L3('Messwerte: Wetterdienst Südtirol', 'Misure: Meteo Alto Adige', 'Measurements: South Tyrol weather service')} · ${esc(fmtZeit(sn.stand))} · <a href="https://meteo.provincia.bz.it" target="_blank" rel="noopener">meteo.provincia.bz.it ↗</a></p></div>` : ''}
  </div>${foot()}`);
}
route(/^\/schnee$/, renderSchnee, 'info');



/* ================================================================== WEBCAMS */
const camBild = u => u + (u.includes('?') ? '&' : '?') + '_vb=' + Math.floor(Date.now() / 300000);
const WC_TABS = ['Corvara', 'Colfosco', 'La Villa', 'San Cassiano', 'Badia', 'La Val', 'Betriebe', 'Weitere'];
const camLive = c => /^https:\/\/(webtv\.feratel\.com\/webtv\/|www\.whatsupcams\.com\/wgt\/|www\.foto-webcam\.eu\/webcam\/)/.test(c.stream || '');
function camKachel(c, i) {
  return `<button class="cam" style="border:0;padding:0" onclick="camGross(${i})"><img loading="lazy" src="${esc(camBild(safeUrl(c.bild)))}" alt="" onerror="this.style.opacity=.15">${camLive(c) ? '<b class="live">● LIVE</b>' : ''}<span>${esc(c.name)}</span></button>`;
}
function camListe() { return (S.d.webcams || []).map((c, i) => Object.assign({_i: i}, c)); }
function camPlayer(i) {
  const c = (S.d.webcams || [])[i]; const box = $('#campl'); if (!c || !box) return;
  box.innerHTML = `<iframe src="${esc(c.stream)}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`;
  const b = $('#camlivebtn'); if (b) b.hidden = true;
}
function camGross(i) {
  const c = (S.d.webcams || [])[i]; if (!c) return;
  const L3 = (de, it, en) => S.lang === 'it' ? it : S.lang === 'en' ? en : de;
  const live = camLive(c);
  openSheet(`<div class="pad"><h2>📷 ${esc(c.name)}</h2>${c.text ? `<p class="mute small">${esc(c.text)}</p>` : ''}
    <div id="campl" class="campl"><img id="camgross" src="${esc(camBild(safeUrl(c.bild)))}" alt="">${live ? `<button id="camlivebtn" class="campl-play" onclick="camPlayer(${i})">▶<small>LIVE</small></button>` : ''}</div>
    <div class="actions">${live ? `<button class="btn prim" onclick="camPlayer(${i})">▶ ${L3('Live ansehen', 'Guarda live', 'Watch live')}</button>` : ''}
    ${safeUrl(c.stream) ? `<a class="btn" href="${esc(c.stream)}" target="_blank" rel="noopener">↗ ${live ? L3('Im Browser', 'Nel browser', 'In browser') : L3('Live beim Anbieter', 'Live sul sito', 'Live on provider site')}</a>` : ''}
    <button class="btn" onclick="camGross(${i})">↻</button></div>
    <p class="small mute">${esc(c.quelle || 'Open Data Hub')} · ${esc(c.dorf || '')}${live ? ' · ' + L3('Live-Bild, Zeitraffer und Archiv im Player', 'live, timelapse e archivio nel player', 'live, timelapse and archive in the player') : ''}</p></div>`);
}
route(/^\/webcams$/, () => {
  const alle = camListe(); const tab = store.get('camTab', 'Alle');
  const gruppe = c => c.gruppe === 'Alta Badia' ? c.dorf : (c.gruppe || 'Weitere');
  const tabs = ['Alle', ...WC_TABS.filter(x => alle.some(c => gruppe(c) === x))];
  const liste = alle.filter(c => tab === 'Alle' || gruppe(c) === tab);
  view(`<div class="row"><h2 class="sec">📷 ${t('webcams')} <small>${alle.length}</small></h2><span class="spacer"></span><button class="btn klein" onclick="router()">↻</button></div>
    <div class="chips">${tabs.map(x => `<button class="chip ${tab === x ? 'on' : ''}" onclick="store.set('camTab','${x}');router()">${esc(x)}</button>`).join('')}</div>
    <div class="cams">${liste.map(c => camKachel(c, c._i)).join('') || '<p class="mute">—</p>'}</div>
    <p class="small mute">${S.lang === 'it' ? 'Le immagini si aggiornano ogni 5 minuti.' : 'Bilder aktualisieren sich alle 5 Minuten · Quelle: altabadia.org, Open Data Hub'}</p>${foot()}`);
  clearInterval(S.camTimer); S.camTimer = setInterval(() => { if (location.hash === '#/webcams') router(); else clearInterval(S.camTimer); }, 300000);
}, 'info');

/* ================================================================== FREIZEIT */
function poiOffenJetzt(p) {
  if (!p.zeiten || !p.zeiten.length) return p.offen === true ? 'offen' : p.offen === false ? 'zu' : null;
  const now = new Date(); const md = (now.getMonth() + 1) * 100 + now.getDate(); const wdx = (now.getDay() + 6) % 7; const hm = hhmm(now);
  for (const s of p.zeiten) {
    if (!s.von || !s.bis) continue;
    const a = new Date(s.von + 'T00:00'), b = new Date(s.bis + 'T23:59');
    let inSeason;
    if (a.getFullYear() < 2015 || b.getFullYear() < 2015) { const ma = (a.getMonth() + 1) * 100 + a.getDate(), mb = (b.getMonth() + 1) * 100 + b.getDate(); inSeason = ma <= mb ? md >= ma && md <= mb : md >= ma || md <= mb; }
    else inSeason = now >= a && now <= b;
    if (!inSeason) continue;
    if (!s.zeiten.length) return 'saison';
    for (const z of s.zeiten) if ((!z.tage.length || z.tage.includes(wdx)) && (!z.von || (z.von <= hm && (!z.bis || z.bis === '00:00' || hm <= z.bis)))) return 'offen';
    return 'zu';
  }
  return 'zu';
}
const POI_SEG = [['touren', '🥾'], ['huetten', '🏠'], ['schlechtwetter', '🌧️'], ['familie', '🧒'], ['hoflaeden', '🧀'], ['karte', '🗺️']];
const TOUR_TYPEN = [['wandern', '🥾', 'Wandern'], ['winterwandern', '❄️', 'Winterwandern'], ['skitour', '🎿', 'Skitour/Schneeschuh'], ['rodel', '🛷', 'Rodeln'], ['mtb', '🚵', 'Bike'], ['klettersteig', '🧗', 'Klettersteig'], ['loipe', '⛷️', 'Langlauf']];
function poiCard(p) {
  const st = poiOffenJetzt(p);
  const meta = [p._dorf ? dorfName(p._dorf) : p.dorf, p.km ? (+p.km > 200 ? (p.km / 1000).toFixed(1) : (+p.km).toFixed(1)) + ' km' : '', p.h ? (+p.h).toFixed(1).replace('.0', '') + ' h' : '', p.hm ? '↑ ' + Math.round(p.hm) + ' m' : ''].filter(Boolean).join(' · ');
  return `<div class="card poi" onclick="go('#/ort/${esc(p.id)}')">${safeUrl(p.img) ? `<img loading="lazy" src="${esc(p.img)}" alt="">` : ''}
    <div style="min-width:0"><h3>${esc(L(p.t))}</h3><div class="k">${esc(meta)}</div>
    ${p.stufe ? `<span class="pill" style="margin-top:6px;background:${STUFE_FARBE[p.stufe]}22;color:${STUFE_FARBE[p.stufe]}">${esc(stufeTxt(p.stufe))}</span>` : ''}
    ${st && !TOUR_TYPEN.some(([x]) => p.k.includes(x)) ? `<span class="pill ${st === 'zu' ? 'zu' : 'offen'}" style="margin-top:6px">${st === 'saison' ? 'Saison' : t(st)}</span>` : ''} ${p.gpx ? '<span class="tag">GPX</span>' : ''} ${p.tipp ? '<span class="tag hl">★ Tipp</span>' : ''}</div></div>`;
}
async function renderFreizeit(sub) {
  if (sub) S.freizeit = sub;
  view(`<div class="seg" style="margin-top:8px">${POI_SEG.map(([k, i]) => `<button class="${S.freizeit === k ? 'on' : ''}" onclick="go('#/freizeit/${k}')">${i} ${t(k)}</button>`).join('')}</div><div id="fz"><p class="mute">…</p></div>${foot()}`);
  const orte = await orteLaden(); const el = $('#fz'); const k = S.freizeit;
  const by = kat => orte.filter(p => p.k.includes(kat));
  if (k === 'huetten') {
    const only = store.get('nurOffen', false);
    const list = orte.filter(p => p.k.includes('huette') || p.k.includes('gastro')).filter(p => !only || ['offen', 'saison'].includes(poiOffenJetzt(p)));
    el.innerHTML = `<div class="chips" style="margin-top:12px"><button class="chip ${only ? 'on' : ''}" onclick="store.set('nurOffen',${!only});renderFreizeit()">🟢 ${t('jetzt_offen')}</button></div>
      <div class="grid">${list.map(poiCard).join('') || `<div class="empty">—</div>`}</div>`;
  } else if (k === 'touren') {
    renderWandern(el, orte);
  } else if (k === 'schlechtwetter') {
    const fix = (S.d.inhalte.schlechtwetter_fix || []);
    el.innerHTML = `<div class="grid" style="margin-top:12px">${fix.map(x => `<div class="card"><h3>${esc(x.name)}</h3><div class="small mute">${esc(x.dorf)}</div><p class="small">${esc(L(x.text))}</p>${safeUrl(x.web) ? `<a class="btn klein" href="${esc(x.web)}" target="_blank" rel="noopener">🌐 ${t('webseite')}</a>` : ''}</div>`).join('')}${by('schlechtwetter').map(poiCard).join('')}</div>`;
  } else if (k === 'familie') {
    const kev = S.d.events.filter(e => (e.k || []).includes('kinder') && e._s < new Date(Date.now() + 14 * 864e5)).slice(0, 12);
    el.innerHTML = `${kev.length ? `<h2 class="sec">🧒 ${t('nav_events')}</h2>${kev.map(evCard).join('')}` : ''}<h2 class="sec">${t('familie')}</h2><div class="grid">${by('familie').map(poiCard).join('')}</div>`;
  } else if (k === 'hoflaeden') {
    const fix = S.d.inhalte.hoflaeden || [];
    el.innerHTML = `<div class="grid" style="margin-top:12px">${fix.map(x => `<div class="card"><h3>${esc(x.name)}</h3><div class="small mute">${esc(x.dorf || '')}</div><p class="small">${esc(x.text || '')}</p>${x.zeiten ? `<div class="small">🕒 ${esc(x.zeiten)}</div>` : ''}</div>`).join('')}${by('hofladen').map(poiCard).join('') || (fix.length ? '' : `<p class="mute">${S.lang === 'it' ? 'Ancora nessun negozio inserito.' : 'Noch keine Hofläden eingetragen – Betriebe können sich über „Eintragen“ melden.'}</p>`)}</div>`;
  } else if (k === 'karte') {
    el.innerHTML = `<div class="chips" style="margin-top:12px">${['huette', 'lift', 'wandern', 'rodel', 'schlechtwetter', 'parken'].map(x => `<button class="chip ${store.get('kartenKat', 'huette') === x ? 'on' : ''}" onclick="store.set('kartenKat','${x}');renderFreizeit()">${esc(x)}</button>`).join('')}</div><div id="map" style="height:62vh"></div>`;
    const kat = store.get('kartenKat', 'huette');
    karte($('#map'), orte.filter(p => p.k.includes(kat) && p.gps));
  }
}
route(/^\/freizeit(?:\/(\w+))?$/, renderFreizeit, 'freizeit');


/* ---- Wandern: Empfehlungen, Filter, Karte */
S.wf = store.get('wf', {typ: '', stufe: '', dauer: '', dorf: '', gpx: false, saison: ''});
S.wansicht = 'liste';
const STUFE_FARBE = {leicht: '#2b9a77', mittel: '#e7a32b', schwer: '#c8364f'};
const STUFE_TXT = {leicht: ['leicht', 'facile', 'easy'], mittel: ['mittel', 'media', 'medium'], schwer: ['schwer', 'difficile', 'difficult']};
const stufeTxt = st => (STUFE_TXT[st] || ['', '', ''])[S.lang === 'it' ? 1 : S.lang === 'en' ? 2 : 0];
const istWinter = () => { const m = new Date().getMonth(); return m >= 10 || m <= 3; };
function dauerOk(h, d) { if (!h) return false; h = +h; return d === 'kurz' ? h < 2 : d === 'mittel' ? h >= 2 && h <= 4 : h > 4; }
function tourenFilter(orte) {
  const f = S.wf;
  return orte.filter(p => TOUR_TYPEN.some(([x]) => p.k.includes(x)))
    .filter(p => !f.typ || p.k.includes(f.typ)).filter(p => !f.stufe || p.stufe === f.stufe)
    .filter(p => !f.dauer || dauerOk(p.h, f.dauer)).filter(p => !f.dorf || (p._dorf && p._dorf.k === f.dorf))
    .filter(p => !f.gpx || p.gpx).filter(p => !f.saison || !(p.saison || []).length || p.saison.includes(f.saison))
    .sort((a, b) => (b.tipp - a.tipp) || (!!b.gpx - !!a.gpx) || (!!b.img - !!a.img));
}
function setWF(k, v) { S.wf[k] = S.wf[k] === v ? (typeof v === 'boolean' ? false : '') : v; store.set('wf', S.wf); renderFreizeit(); }
function tippTour(tp, orte) { return orte.find(p => (tp.stichworte || []).some(w => norm(L(p.t)).includes(norm(w)))); }
function wanderTippKarte(tp, orte) {
  const tour = tippTour(tp, orte); const i = (S.d.inhalte.wander_tipps || []).indexOf(tp);
  return `<div class="card poi" onclick="${tour ? `go('#/ort/${esc(tour.id)}')` : `wanderTipp(${i})`}" style="border-left:5px solid ${STUFE_FARBE[tp.stufe] || '#888'}">
    <div style="min-width:0"><h3>${esc(tp.name)}</h3><div class="k">📍 ${esc(tp.dorf)} · ${(tp.saison || []).map(x => x === 'winter' ? '❄️' : '☀️').join('')} ${tp.familie ? '· 🧒' : ''}</div>
    <span class="pill" style="background:${STUFE_FARBE[tp.stufe]}22;color:${STUFE_FARBE[tp.stufe]};margin-top:6px">${esc(stufeTxt(tp.stufe))}</span>
    <p class="small" style="margin:6px 0 0">${esc(L(tp.text).slice(0, 150))}…</p></div></div>`;
}
function wanderTipp(i) {
  const tp = (S.d.inhalte.wander_tipps || [])[i]; if (!tp) return;
  const passend = (S.orte || []).filter(p => (tp.stichworte || []).some(w => norm(L(p.t) + ' ' + L(p.tx)).includes(norm(w)))).slice(0, 6);
  openSheet(`<div class="pad"><h2>🥾 ${esc(tp.name)}</h2><div class="row"><span class="pill" style="background:${STUFE_FARBE[tp.stufe]}22;color:${STUFE_FARBE[tp.stufe]}">${esc(stufeTxt(tp.stufe))}</span><span class="mute small">📍 ${esc(tp.dorf)}</span></div>
    <p class="sage">${esc(L(tp.text))}</p>
    <a class="btn" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(tp.name + ', ' + tp.dorf + ', Südtirol')}">🗺️ ${S.lang === 'it' ? 'Mappa' : 'Auf der Karte'}</a>
    ${passend.length ? `<h3 style="margin-top:14px">${S.lang === 'it' ? 'Percorsi con mappa e GPX' : 'Passende Touren mit Karte & GPX'}</h3>${passend.map(poiCard).join('')}` : ''}</div>`);
}
function renderWandern(el, orte) {
  const f = S.wf; const tipps = S.d.inhalte.wander_tipps || [];
  const o = ((S.d.wetter || {}).orte || [])[0]; const heute = o && (o.tage || [])[0];
  const schlecht = heute && (heute.code >= 51 || (heute.wahrsch || 0) >= 70);
  const saison = istWinter() ? 'winter' : 'sommer';
  let empf = tipps.filter(tp => (tp.saison || []).includes(saison));
  if (schlecht) empf = empf.filter(tp => tp.stufe === 'leicht');
  const L3 = (de, it, en) => S.lang === 'it' ? it : S.lang === 'en' ? en : de;
  const empfText = !heute ? '' : schlecht
    ? L3(`Heute ${heute.icon} ${heute.text}: lieber kurze, leichte Wege im Tal – oder etwas für drinnen.`, `Oggi ${heute.icon} ${heute.text}: meglio percorsi brevi e facili.`, `Today ${heute.icon}: better short, easy walks – or something indoors.`)
    : L3(`Heute ${heute.icon} ${heute.text}, ${Math.round(heute.max)}° in Corvara – gutes Wanderwetter.`, `Oggi ${heute.icon} ${heute.text}, ${Math.round(heute.max)}° a Corvara – buon tempo per camminare.`, `Today ${heute.icon} ${heute.text}, ${Math.round(heute.max)}° – good hiking weather.`);
  const liste = tourenFilter(orte);
  const chip = (k, v, label) => `<button class="chip ${S.wf[k] === v ? 'on' : ''}" onclick="setWF('${k}',${typeof v === 'boolean' ? v : `'${v}'`})">${label}</button>`;
  el.innerHTML = `
    <div class="card" style="margin-top:12px;background:linear-gradient(135deg,color-mix(in srgb,var(--akz1) 14%,var(--karte)),var(--karte))">
      <div class="small" style="letter-spacing:.12em;text-transform:uppercase;font-weight:700;color:var(--akz1)">${L3('Empfehlung heute', 'Consiglio di oggi', 'Today’s tip')}</div>
      <p style="margin:6px 0 0">${esc(empfText)} ${schlecht ? `<a href="#/freizeit/schlechtwetter">🌧️ ${t('schlechtwetter')} →</a>` : ''}</p></div>
    ${empf.length ? `<h2 class="sec">⭐ ${L3('Klassiker im Tal', 'Classici della valle', 'Valley classics')} <small>${saison === 'winter' ? '❄️ Winter' : '☀️ ' + L3('Sommer', 'Estate', 'Summer')}</small></h2><div class="grid">${empf.map(tp => wanderTippKarte(tp, orte)).join('')}</div>` : ''}
    <h2 class="sec">🗺️ ${L3('Alle Touren', 'Tutti i percorsi', 'All tours')} <small>${liste.length}</small></h2>
    <div class="chips">${TOUR_TYPEN.map(([x, i, n]) => chip('typ', x, `${i} ${n}`)).join('')}</div>
    <div class="chips">${['leicht', 'mittel', 'schwer'].map(x => chip('stufe', x, `<span class="dot" style="background:${STUFE_FARBE[x]}"></span>${esc(stufeTxt(x))}`)).join('')}
      ${chip('dauer', 'kurz', '⏱️ < 2 h')}${chip('dauer', 'mittel', '⏱️ 2–4 h')}${chip('dauer', 'lang', '⏱️ > 4 h')}${chip('saison', 'sommer', '☀️')}${chip('saison', 'winter', '❄️')}${chip('gpx', true, '📍 GPX')}</div>
    <div class="chips">${DOERFER.map(d => chip('dorf', d.k, esc(dorfName(d)))).join('')}</div>
    <div class="seg" style="max-width:280px;margin:6px 0 12px"><button class="${S.wansicht === 'liste' ? 'on' : ''}" onclick="S.wansicht='liste';renderFreizeit()">☰ ${L3('Liste', 'Lista', 'List')}</button><button class="${S.wansicht === 'karte' ? 'on' : ''}" onclick="S.wansicht='karte';renderFreizeit()">🗺️ ${t('karte')}</button></div>
    ${S.wansicht === 'karte' ? '<div id="map" style="height:60vh"></div>' : `<div class="grid">${liste.slice(0, 150).map(poiCard).join('') || `<div class="empty"><div class="big">🥾</div>—</div>`}</div>`}
    ${S.d.inhalte.wander_tipps_pruefen ? `<p class="small mute">${L3('Hinweis: Am Berg gelten eigene Verantwortung, Wetterbericht und Hüttenzeiten prüfen.', 'In montagna: verificare meteo e orari dei rifugi.', 'In the mountains: check weather and hut hours.')}</p>` : ''}`;
  if (S.wansicht === 'karte') karte($('#map'), liste.filter(p => p.gps));
}
function hoehenprofil(tr) {
  const pts = tr.filter(p => p.length > 2 && !isNaN(p[2])); if (pts.length < 5) return '';
  const R = 6371, rad = x => x * Math.PI / 180; let dist = 0; const xs = [0];
  for (let i = 1; i < pts.length; i++) { const [a, b] = [pts[i - 1], pts[i]]; const dLa = rad(b[0] - a[0]), dLo = rad(b[1] - a[1]);
    const h = Math.sin(dLa / 2) ** 2 + Math.cos(rad(a[0])) * Math.cos(rad(b[0])) * Math.sin(dLo / 2) ** 2; dist += 2 * R * Math.asin(Math.sqrt(h)); xs.push(dist); }
  const es = pts.map(p => p[2]); const lo = Math.min(...es), hi = Math.max(...es); let auf = 0;
  for (let i = 1; i < es.length; i++) if (es[i] > es[i - 1]) auf += es[i] - es[i - 1];
  const W = 640, H = 150, P = 28; const x = d => P + d / (dist || 1) * (W - P - 8), y = e => H - 18 - (e - lo) / ((hi - lo) || 1) * (H - 36);
  const line = pts.map((p, i) => `${x(xs[i]).toFixed(1)},${y(p[2]).toFixed(1)}`).join(' ');
  return `<h3 style="margin-top:12px">⛰️ ${S.lang === 'it' ? 'Profilo altimetrico' : S.lang === 'en' ? 'Elevation profile' : 'Höhenprofil'}</h3>
    <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;background:var(--fels2);border-radius:14px">
      <defs><linearGradient id="hp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--akz1)" stop-opacity=".45"/><stop offset="1" stop-color="var(--akz1)" stop-opacity="0"/></linearGradient></defs>
      <polygon points="${x(0)},${H - 18} ${line} ${x(dist)},${H - 18}" fill="url(#hp)"/><polyline points="${line}" fill="none" stroke="var(--akz1)" stroke-width="2.5" stroke-linejoin="round"/>
      <text x="${P}" y="14" font-size="12" fill="currentColor" opacity=".7">${Math.round(hi)} m</text><text x="${P}" y="${H - 4}" font-size="12" fill="currentColor" opacity=".7">${Math.round(lo)} m</text>
      <text x="${W - 8}" y="${H - 4}" font-size="12" text-anchor="end" fill="currentColor" opacity=".7">${dist.toFixed(1)} km · ↑ ${Math.round(auf)} m</text></svg>`;
}

/* ---- Karte (Leaflet, nur bei Bedarf geladen) */
let leafletP = null;
function leaflet() {
  if (window.L && window.L.map) return Promise.resolve(window.L);
  if (leafletP) return leafletP;
  leafletP = new Promise((res, rej) => {
    const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css'; document.head.appendChild(css);
    const s = document.createElement('script'); s.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'; s.onload = () => res(window.L); s.onerror = rej; document.head.appendChild(s);
  });
  return leafletP;
}
async function karte(el, punkte, track) {
  try {
    const Lf = await leaflet();
    const m = Lf.map(el, {scrollWheelZoom: false}).setView([46.62, 11.91], 11);
    Lf.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {maxZoom: 18, attribution: '© OpenStreetMap'}).addTo(m);
    const b = [];
    for (const p of punkte.slice(0, 400)) { Lf.marker(p.gps).addTo(m).bindPopup(`<a href="#/ort/${esc(p.id)}">${esc(L(p.t))}</a>`); b.push(p.gps); }
    if (track && track.length) { const pl = Lf.polyline(track, {color: '#d65f7c', weight: 4}).addTo(m); m.fitBounds(pl.getBounds(), {padding: [20, 20]}); }
    else if (b.length > 1) m.fitBounds(b, {padding: [20, 20]}); else if (b.length) m.setView(b[0], 14);
  } catch (e) {
    if (track && track.length) el.outerHTML = trackSvg(track);
    else el.innerHTML = `<p class="mute" style="padding:20px">${t('offline')}</p>`;
  }
}
function trackSvg(tr) {
  const la = tr.map(p => p[0]), lo = tr.map(p => p[1]);
  const [a, b, c, d] = [Math.min(...la), Math.max(...la), Math.min(...lo), Math.max(...lo)];
  const sx = 600 / ((d - c) || 1), sy = 220 / ((b - a) || 1), s = Math.min(sx, sy) * .9;
  const pts = tr.map(p => `${((p[1] - c) * s + 20).toFixed(1)},${(220 - (p[0] - a) * s - 10).toFixed(1)}`).join(' ');
  return `<svg class="track-svg" viewBox="0 0 640 230"><polyline points="${pts}" fill="none" stroke="#d65f7c" stroke-width="4" stroke-linejoin="round"/></svg>`;
}
async function gpxPunkte(url) {
  const r = await fetch(gpxUrl(url)); if (!r.ok) throw new Error();
  const x = new DOMParser().parseFromString(await r.text(), 'application/xml');
  return [...x.querySelectorAll('trkpt,rtept')].map(p => { const e = p.querySelector('ele'); return e ? [+p.getAttribute('lat'), +p.getAttribute('lon'), +e.textContent] : [+p.getAttribute('lat'), +p.getAttribute('lon')]; });
}
async function gpxOffline(url, btn) {
  try { const c = await caches.open('vb-gpx'); const u = gpxUrl(url); const r = await fetch(u); if (!r.ok) throw 0; await c.put(u, r); btn.textContent = '✓ Offline'; toast('✓ Offline gespeichert'); }
  catch (e) { toast('—'); }
}
route(/^\/ort\/(.+)$/, async id => {
  const orte = await orteLaden(); const p = orte.find(x => x.id === id); if (!p) return;
  if (!$('#fz')) await renderFreizeit();
  const st = poiOffenJetzt(p);
  const WD = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
  const zeiten = (p.zeiten || []).map(s => `<li>${esc(s.von ? fmtDay(new Date(s.von + 'T00:00')) : '')} – ${esc(s.bis ? fmtDay(new Date(s.bis + 'T00:00')) : '')}${s.zeiten.map(z => `<span class="small mute"> · ${esc(z.tage.map(i => WD[i]).join(','))} ${esc(z.von)}–${esc(z.bis)}</span>`).join('')}</li>`).join('');
  const maps = p.gps ? `https://www.google.com/maps/search/?api=1&query=${p.gps[0]},${p.gps[1]}` : '';
  openSheet(`${safeUrl(p.img) ? `<img class="hero-img" src="${esc(p.img)}" alt="">` : ''}<div class="pad">
    <h2>${esc(L(p.t))}</h2><div class="row">${p.stufe ? `<span class="pill" style="background:${STUFE_FARBE[p.stufe]}22;color:${STUFE_FARBE[p.stufe]}">${esc(stufeTxt(p.stufe))}</span>` : ''}${(p.saison || []).map(x => x === 'winter' ? '❄️' : '☀️').join('')}${st ? `<span class="pill ${st === 'zu' ? 'zu' : 'offen'}">${st === 'saison' ? 'Saison' : t(st)}</span>` : ''}<span class="mute small">${esc(p._dorf ? dorfName(p._dorf) : p.dorf)}</span></div>
    <div class="kv">${p.km ? `<span>📏</span><span>${esc(+p.km > 200 ? (p.km / 1000).toFixed(1) : (+p.km).toFixed(1))} km</span>` : ''}${p.h ? `<span>⏱️</span><span>${esc(p.h)} h</span>` : ''}${p.hm ? `<span>⛰️</span><span>${Math.round(p.hm)} Hm</span>` : ''}${p.schwierig && !p.stufe ? `<span>🎚️</span><span>${esc(p.schwierig)}</span>` : ''}${p.adr ? `<span>📍</span><span>${esc(p.adr)}</span>` : ''}${p.tel ? `<span>📞</span><a href="tel:${esc(p.tel)}">${esc(p.tel)}</a>` : ''}</div>
    <div class="actions">${maps ? `<a class="btn" href="${esc(maps)}" target="_blank" rel="noopener">🧭 ${t('route')}</a>` : ''}${safeUrl(p.web) ? `<a class="btn" href="${esc(p.web)}" target="_blank" rel="noopener">🌐 ${t('webseite')}</a>` : ''}
      ${safeUrl(p.gpx) ? `<a class="btn" href="${esc(gpxUrl(p.gpx))}" download="tour.gpx">⬇️ GPX</a><button class="btn" onclick="gpxOffline('${esc(p.gpx)}',this)">📥 Offline</button>` : ''}</div>
    ${p.gps || p.gpx ? '<div id="map"></div><div id="profil"></div>' : ''}
    ${zeiten ? `<h3>🕒</h3><ul class="list">${zeiten}</ul>` : ''}
    <p class="desc">${esc(L(p.tx))}</p></div>`);
  const m = $('#map');
  if (m) { let tr = null; if (p.gpx) tr = await gpxPunkte(p.gpx).catch(() => null); karte(m, p.gps ? [p] : [], tr); if (tr) { const pf = $('#profil'); if (pf) pf.innerHTML = hoehenprofil(tr); } }
}, 'freizeit');

/* ================================================================== NEWS */
route(/^\/news$/, () => {
  const ms = S.d.mitteilungen || []; const n = S.d.news || [];
  const quellen = [...new Set(n.map(x => x.src).filter(Boolean))].slice(0, 12);
  const liste = n.filter(x => !S.newsSrc || x.src === S.newsSrc);
  const dt = d => { if (!d) return ''; const x = new Date(d); return isNaN(x) ? '' : x.toLocaleDateString(LOC(), {day: 'numeric', month: 'short'}); };
  view(`${ms.length ? `<h2 class="sec">${t('mitteilungen')}</h2>${ms.map(m => `<div class="mitteilung ${m.art === 'warnung' ? 'warnung' : ''}"><b>${m.art === 'warnung' ? '⚠️' : '📢'} ${esc(m.titel)}</b><span class="small mute">${esc(m.gemeinde || '')} · ${esc((m.am || '').slice(0, 10))}</span><div>${esc(m.text)}</div></div>`).join('')}` : ''}
    <h2 class="sec">${t('news')}</h2><div class="chips">${quellen.map(q => `<button class="chip ${S.newsSrc === q ? 'on' : ''}" onclick="S.newsSrc=S.newsSrc==='${esc(q).replace(/'/g, '')}'?'':'${esc(q).replace(/'/g, '')}';router()">${esc(q)}</button>`).join('')}</div>
    <div class="card" style="padding:4px 16px">${liste.map(x => `<a class="news" href="${esc(safeUrl(x.u))}" target="_blank" rel="noopener">${safeUrl(x.img) ? `<img loading="lazy" src="${esc(x.img)}" alt="">` : ''}<div><div class="src">${esc(x.src)} <span class="mute" style="font-weight:500">${esc(dt(x.d))}</span>${x.l === 'ladin' ? ' · Ladin' : ''}</div><h3>${esc(x.t)}</h3>${x.sn ? `<div class="small mute">${esc(x.sn.slice(0, 160))}</div>` : ''}</div></a>`).join('') || '<p class="mute">—</p>'}</div>${foot()}`);
}, 'news');

/* ================================================================== MEHR */
route(/^\/mehr$/, () => {
  const item = (h, ic, l, sub) => `<a href="${h}"><span class="ic">${ic}</span><span>${esc(l)}<span class="sub">${esc(sub || '')}</span></span></a>`;
  view(`<h2 class="sec">${t('community')}</h2><div class="card menu" style="padding:0 6px">
      ${item('#/community/brett', '📌', t('brett'), S.lang === 'it' ? 'Cerco/offro, passaggi, oggetti smarriti' : 'Suche/Biete, Mitfahrgelegenheiten, Fundsachen')}
      ${item('#/community/jobs', '💼', t('jobs'), S.lang === 'it' ? 'Lavoro in hotel e ristoranti' : 'Hotellerie & Gastronomie')}
      ${item('#/community/vereine', '🤝', t('vereine'), S.lang === 'it' ? 'Associazioni con i loro eventi' : 'Vereinsseiten mit eigenen Terminen')}
      ${STATISCH ? '' : item('#/einreichen/termin', '＋', t('einreichen'), S.lang === 'it' ? 'Evento, annuncio, lavoro, associazione' : 'Termin, Anzeige, Job, Verein – wird geprüft')}</div>
    <h2 class="sec">${t('tal')}</h2><div class="card menu" style="padding:0 6px">
      ${item('#/chat', '💬', S.lang === 'it' ? 'Chiedi a Val Badia' : S.lang === 'en' ? 'Ask Val Badia' : 'Frag Val Badia', S.lang === 'it' ? 'Assistente IA con ricerca' : 'KI-Assistent, sucht für dich')}
      ${item('#/schnee', '❄️', L3('Schnee & Lawinen', 'Neve & valanghe', 'Snow & avalanches', 'Nëi y lavines'), L3('Schneehöhe, Neuschnee, Vorschau, Lawinenbericht', 'Altezza neve, neve fresca, previsioni, bollettino', 'Depth, new snow, forecast, avalanche report'))}
      ${item('#/webcams', '📷', t('webcams'), 'Corvara · Colfosco · La Villa · San Cassiano · Badia · La Val')}
      ${item('#/freizeit/touren', '🥾', S.lang === 'it' ? 'Escursioni' : S.lang === 'en' ? 'Hiking' : 'Wandern', S.lang === 'it' ? 'Consigli, mappe, GPX' : 'Empfehlungen, Karten, GPX')}
      ${item('#/grosse', '🏆', t('grosse'), grosseEvents(true).map(g => L(g.name)).join(' · '))}
      ${item('#/kultur', '📜', t('kultur'), `${t('sagen')} · ${t('traditionen')} · ${t('sprachkarten')}`)}
      ${item('#/gemerkt', '★', t('gemerkt'), S.fav.size + '')}</div>
    <h2 class="sec">${t('einstellungen')}</h2><div class="card menu" style="padding:0 6px">
      ${item('#/einstellungen', '⚙️', t('einstellungen'), `${t('sprache')}, Push, ${t('install')}, ${t('kalender')}`)}
      ${item('#/quellen', '🛰️', t('quellen'), (S.d.stand || '').replace('T', ' '))}</div>${foot()}`);
}, 'mehr');
route(/^\/grosse$/, () => view(`<h2 class="sec">${t('grosse')}</h2><div class="grid">${grosseEvents(false).map(g => `<a class="banner" href="#/gross/${esc(g.id)}" style="--b:${esc(g.farbe)}"><span class="sym">${esc(g.symbol)}</span><div class="k">${esc(g.ort)}</div><h3>${esc(L(g.name))}</h3><div class="cd">${esc(countdown(g))}</div></a>`).join('')}</div>${foot()}`), 'mehr');
route(/^\/gemerkt$/, () => { const l = S.d.events.filter(e => S.fav.has(e.id)); view(`<div class="row"><h2 class="sec">★ ${t('gemerkt')}</h2><span class="spacer"></span>${l.length ? `<button class="btn prim klein" onclick="alleGemerktenKalender()">📅 ${S.lang === 'it' ? 'Tutti nel calendario' : S.lang === 'en' ? 'All to calendar' : 'Alle in den Kalender'}</button>` : ''}</div>${l.map(evCard).join('') || `<div class="empty"><div class="big">☆</div>—</div>`}${foot()}`); }, 'mehr');

/* ---- Community */
const BRETT_ARTEN = {suche: '🔎 Suche', biete: '🎁 Biete', mitfahrt: '🚗 Mitfahrt', fundsache: '🧤 Fundsache'};
route(/^\/community\/(\w+)$/, sub => {
  S.community = sub; const d = S.d;
  const seg = `<div class="seg" style="margin-top:8px">${[['brett', '📌'], ['jobs', '💼'], ['vereine', '🤝']].map(([k, i]) => `<button class="${sub === k ? 'on' : ''}" onclick="go('#/community/${k}')">${i} ${t(k)}</button>`).join('')}</div>`;
  const kontakt = f => f.kontakt ? `<div class="small">✉️ ${/^[^@\s]+@[^@\s]+$/.test(f.kontakt) ? `<a href="mailto:${esc(f.kontakt)}">${esc(f.kontakt)}</a>` : /^[+\d\s/-]{6,}$/.test(f.kontakt) ? `<a href="tel:${esc(f.kontakt)}">${esc(f.kontakt)}</a>` : esc(f.kontakt)}</div>` : '';
  let body = '';
  if (sub === 'brett') body = `<div class="grid" style="margin-top:12px">${(d.brett || []).map(e => `<div class="card"><span class="tag">${esc(BRETT_ARTEN[e.f.art] || e.f.art)}</span> ${e.hl ? '<span class="tag hl">★</span>' : ''}<h3 style="margin-top:6px">${esc(e.f.titel)}</h3><div class="small mute">${esc(e.f.dorf || '')} · ${esc(e.am.slice(0, 10))}</div><p class="small">${esc(e.f.text)}</p>${kontakt(e.f)}</div>`).join('') || '<p class="mute">—</p>'}</div>`;
  if (sub === 'jobs') body = `<div class="grid" style="margin-top:12px">${(d.jobs || []).map(e => `<div class="card">${e.hl ? '<span class="tag hl">★ Top</span>' : ''}<h3>${esc(e.f.titel)}</h3><div class="small"><b>${esc(e.f.betrieb)}</b> · ${esc(e.f.dorf || '')}</div><div class="small mute">${esc([e.f.art, e.f.zeitraum].filter(Boolean).join(' · '))}</div><p class="small">${esc(e.f.text)}</p>${kontakt(e.f)}${safeUrl(e.f.link) ? `<a class="btn klein" href="${esc(e.f.link)}" target="_blank" rel="noopener">🌐</a>` : ''}</div>`).join('') || '<p class="mute">—</p>'}</div>`;
  if (sub === 'vereine') body = `<div class="grid" style="margin-top:12px">${(d.vereine || []).map(e => `<a class="card" style="text-decoration:none" href="#/verein/${esc(e.id)}"><h3>${esc(e.f.name)}</h3><div class="small mute">${esc(e.f.dorf || '')}</div><p class="small">${esc(e.f.beschreibung.slice(0, 160))}</p></a>`).join('') || '<p class="mute">—</p>'}</div>`;
  view(`${seg}<div class="row" style="margin-top:12px${STATISCH ? ';display:none' : ''}"><span class="spacer"></span><a class="btn prim klein" href="#/einreichen/${sub === 'jobs' ? 'job' : sub === 'vereine' ? 'verein' : 'brett'}">＋ ${t('einreichen')}</a></div>${body}${foot()}`);
}, 'mehr');
route(/^\/verein\/(.+)$/, id => {
  const v = (S.d.vereine || []).find(x => x.id === id); if (!v) return go('#/community/vereine');
  const evs = S.d.events.filter(e => norm(e.o + ' ' + e.t).includes(norm(v.f.name)));
  view(`<div class="card" style="margin-top:12px"><h2 class="sec" style="margin-top:0">${esc(v.f.name)}</h2><div class="mute">${esc(v.f.dorf || '')}</div><p>${esc(v.f.beschreibung)}</p>
    ${safeUrl(v.f.web) ? `<a class="btn" href="${esc(v.f.web)}" target="_blank" rel="noopener">🌐 ${t('webseite')}</a>` : ''} ${v.f.kontakt ? `<span class="small">✉️ ${esc(v.f.kontakt)}</span>` : ''}</div>
    <h2 class="sec">${t('nav_events')}</h2>${evs.map(evCard).join('') || '<p class="mute">—</p>'}${foot()}`);
}, 'mehr');

/* ---- Einreichen */
const FORM = {
  termin: [['titel', 'Titel *'], ['datum', 'Datum *', 'date'], ['zeit', 'Beginn', 'time'], ['ende', 'Ende', 'time'], ['dorf', 'Ort/Dorf *', 'dorf'], ['veranstaltungsort', 'Veranstaltungsort (z. B. Vereinshaus)'],
    ['kategorie', 'Kategorie', 'kat'], ['preis', 'Preis (€, leer = unbekannt)'], ['gratis', 'Eintritt frei', 'check'], ['beschreibung', 'Beschreibung', 'area'], ['link', 'Link (Webseite)'], ['verein', 'Verein / Veranstalter'], ['kontakt', 'Kontakt für Rückfragen (wird nicht veröffentlicht)']],
  brett: [['art', 'Art *', 'brettart'], ['titel', 'Titel *'], ['text', 'Text *', 'area'], ['dorf', 'Ort/Dorf', 'dorf'], ['kontakt', 'Kontakt (E-Mail/Telefon) * – wird veröffentlicht'], ['kontakt_oeffentlich', '', 'hidden1']],
  job: [['titel', 'Stelle *'], ['betrieb', 'Betrieb *'], ['dorf', 'Ort/Dorf', 'dorf'], ['art', 'Art (Saison/Jahresstelle)'], ['zeitraum', 'Zeitraum (z. B. Dez–April)'], ['text', 'Beschreibung *', 'area'], ['kontakt', 'Kontakt * – wird veröffentlicht'], ['link', 'Link'], ['kontakt_oeffentlich', '', 'hidden1']],
  verein: [['name', 'Name des Vereins *'], ['dorf', 'Ort/Dorf', 'dorf'], ['beschreibung', 'Beschreibung *', 'area'], ['web', 'Webseite'], ['kontakt', 'Kontakt (öffentlich)'], ['kontakt_oeffentlich', '', 'hidden1']],
};
route(/^\/einreichen(?:\/(\w+))?$/, typ => {
  if (STATISCH) { view(`<div class="card empty" style="margin-top:20px"><div class="big">📝</div>${S.lang === 'it' ? 'Gli inserimenti sono possibili solo nella versione con server.' : 'Eintragen geht nur in der Version mit eigenem Server (PC-Installation). Vereine tragen Termine am besten auf manif.it ein.'}</div>${foot()}`); return; }
  S.einreichen = typ || 'termin';
  const feld = ([k, l, ty]) => {
    if (ty === 'hidden1') return `<input type="hidden" name="${k}" value="1">`;
    if (ty === 'area') return `<label>${esc(l)}<textarea name="${k}" maxlength="3000"></textarea></label>`;
    if (ty === 'check') return `<label style="display:flex;gap:8px;align-items:center"><input type="checkbox" name="${k}"> ${esc(l)}</label>`;
    if (ty === 'dorf') return `<label>${esc(l)}<select name="${k}"><option value=""></option>${DOERFER.map(d => `<option>${esc(dorfName(d))}</option>`).join('')}</select></label>`;
    if (ty === 'kat') return `<label>${esc(l)}<select name="${k}"><option value=""></option>${KATS.map(x => `<option value="${x}">${KAT_ICON[x]} ${t('kat_' + x)}</option>`).join('')}</select></label>`;
    if (ty === 'brettart') return `<label>${esc(l)}<select name="${k}">${Object.entries(BRETT_ARTEN).map(([a, b]) => `<option value="${a}">${b}</option>`).join('')}</select></label>`;
    return `<label>${esc(l)}<input class="inp" name="${k}" type="${ty || 'text'}" maxlength="300"></label>`;
  };
  view(`<h2 class="sec">${t('einreichen')}</h2><div class="seg">${[['termin', '📅 Termin'], ['brett', '📌 ' + t('brett')], ['job', '💼 Job'], ['verein', '🤝 Verein']].map(([k, l]) => `<button class="${S.einreichen === k ? 'on' : ''}" onclick="go('#/einreichen/${k}')">${l}</button>`).join('')}</div>
    <form class="card form" style="margin-top:12px;position:relative" onsubmit="return absenden(event)">${FORM[S.einreichen].map(feld).join('')}
      <input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
      <p class="small mute">${S.lang === 'it' ? 'Ogni inserimento viene controllato prima della pubblicazione.' : 'Jeder Eintrag wird vor der Freischaltung kurz geprüft. Annunci/Jobs laufen nach 30/60 Tagen ab.'}</p>
      <button class="btn prim" type="submit">${t('senden')}</button></form>${foot()}`);
}, 'mehr');
async function absenden(ev) {
  ev.preventDefault(); const f = ev.target; const btn = f.querySelector('button[type=submit]'); btn.disabled = true;
  const data = {typ: S.einreichen};
  for (const el of f.elements) if (el.name) data[el.name] = el.type === 'checkbox' ? el.checked : el.name === 'kontakt_oeffentlich' ? true : el.value;
  try {
    const r = await fetch('api/einreichen', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(data)});
    const j = await r.json(); if (!r.ok) throw new Error(j.fehler);
    f.outerHTML = `<div class="card empty"><div class="big">🙏</div>${t('danke')}</div>`;
  } catch (e) { toast('⚠️ ' + (e.message || 'Fehler')); btn.disabled = false; }
  return false;
}

/* ---- Kultur */
route(/^\/kultur$/, () => {
  const k = S.d.inhalte.kultur || {};
  view(`<h2 class="sec">📜 ${t('sagen')}</h2>${(k.sagen || []).map(s => `<div class="card" style="margin:10px 0"><h3 style="font-family:var(--serif);font-size:22px">${esc(L(s.titel))}</h3><div class="small mute">${esc(s.ort || '')}</div><p class="sage">${esc(L(s.text))}</p></div>`).join('')}
    <h2 class="sec">🎎 ${t('traditionen')}</h2><div class="grid">${(k.traditionen || []).map(s => `<div class="card"><h3>${esc(L(s.titel))}</h3><div class="small mute">${esc(s.wann || '')} · ${esc(s.ort || '')}</div><p class="small">${esc(L(s.text))}</p></div>`).join('')}</div>
    <h2 class="sec">🗣️ ${t('sprachkarten')} <small>${S.lang === 'ld' ? '' : 'tippen zum Umdrehen'}</small></h2>
    <div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(180px,1fr))">${(k.sprachkarten || []).map(c => `<div class="flip" onclick="this.classList.toggle('on')"><div class="in"><div class="f">${esc(c.ld)}</div><div class="b"><div><b>${esc(c[S.lang === 'ld' ? 'de' : S.lang] || c.de)}</b><div class="small">${esc(S.lang === 'it' ? c.de : c.it)}</div></div></div></div></div>`).join('')}</div>
    ${k.sprachkarten_pruefen ? '<p class="small mute">Ladinische Inhalte: Entwurf – Korrekturen gern über „Eintragen“ oder an die Gemeinde.</p>' : ''}${foot()}`);
}, 'mehr');

/* ---- Einstellungen */
async function pushSub() {
  if (!S.d.push || !('serviceWorker' in navigator) || !('PushManager' in window)) return null;
  const reg = await navigator.serviceWorker.ready;
  let sub = await reg.pushManager.getSubscription();
  if (!sub) {
    if (Notification.permission !== 'granted' && (await Notification.requestPermission()) !== 'granted') return null;
    const k = S.d.push.replace(/-/g, '+').replace(/_/g, '/'); const raw = atob(k + '='.repeat((4 - k.length % 4) % 4));
    sub = await reg.pushManager.subscribe({userVisibleOnly: true, applicationServerKey: Uint8Array.from(raw, c => c.charCodeAt(0))});
  }
  return sub.toJSON();
}
async function pushAbo() {
  const gem = [...document.querySelectorAll('input[name=pg]:checked')].map(x => x.value);
  try {
    const sub = await pushSub(); if (!sub) throw new Error(S.d.push ? 'Keine Erlaubnis' : 'Push am Server nicht aktiv');
    const r = await fetch('api/push/abo', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({sub, gemeinden: gem})});
    if (!r.ok) throw new Error(); store.set('pushGem', gem); toast('🔔 ✓');
  } catch (e) { toast('⚠️ ' + (e.message || 'Push nicht möglich')); }
}
route(/^\/einstellungen$/, () => {
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent); const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  const host = location.host; const gem = store.get('pushGem', []);
  view(`<h2 class="sec">⚙️ ${t('einstellungen')}</h2><div class="grid">
    <div class="card"><h3>🌐 ${t('sprache')}</h3><div class="seg" style="margin-top:8px">${LANGS.map(l => `<button class="${S.lang === l ? 'on' : ''}" onclick="setLang('${l}')">${LANG_NAMES[l]}</button>`).join('')}</div>${S.lang === 'ld' ? '<p class="small mute">Ladin: verjiun de proa</p>' : ''}</div>
    <div class="card"><h3>🎨 Design</h3><p class="small">${esc(L((DESIGNS.find(d => d.k === store.get('design', 'auto')) || DESIGNS[0]).n))}</p><button class="btn prim" onclick="designWahl()">🎨 ${S.lang === 'it' ? 'Cambia design' : S.lang === 'en' ? 'Change design' : S.lang === 'ld' ? 'Mudé design' : 'Design ändern'}</button></div>
    <div class="card"><h3>🤖 ${S.lang === 'it' ? 'Assistente IA' : S.lang === 'en' ? 'AI assistant' : 'KI-Assistent'}</h3>${S.d.ki && !STATISCH ? `<p class="small">✓ ${S.lang === 'it' ? 'Attivo sul server.' : 'Am Server eingerichtet.'}</p>` : `<p class="small">${S.lang === 'it' ? 'Per risposte IA con ricerca web serve una chiave API di Anthropic (costi a consumo). Resta solo su questo dispositivo.' : 'Für KI-Antworten mit Websuche brauchst du einen API-Schlüssel von Anthropic (console.anthropic.com, Kosten nach Verbrauch, meist wenige Cent pro Frage). Er wird nur auf diesem Gerät gespeichert.'}</p>
      <input class="inp" id="kikey" type="password" autocomplete="off" placeholder="sk-ant-…" value="${esc(store.get('kikey', ''))}">
      <div class="row" style="margin-top:8px"><button class="btn prim klein" onclick="kiSchluesselSpeichern()">💾 ${S.lang === 'it' ? 'Salva' : 'Speichern'}</button>${store.get('kikey', '') ? `<button class="btn klein" onclick="document.getElementById('kikey').value='';kiSchluesselSpeichern()">🗑</button>` : ''}<a class="btn klein" href="#/chat">💬 Chat</a></div>`}</div>
    <div class="card"><h3>📲 ${t('install')}</h3>${standalone ? '<p>✓ Installiert</p>' : ios ? `<p class="small">iPhone/iPad: in Safari auf <b>Teilen ⬆︎</b> tippen → <b>„Zum Home-Bildschirm“</b>.</p>` : S.installEvt ? `<button class="btn prim" onclick="S.installEvt.prompt()">⬇️ ${t('install')}</button>` : `<p class="small">Android/Windows: im Browsermenü <b>„App installieren“</b> bzw. <b>„Zum Startbildschirm hinzufügen“</b>.</p>`}</div>
    <div class="card"><h3>🔔 Push</h3>${S.d.push ? `<p class="small">${t('mitteilungen')} (${S.lang === 'it' ? 'chiusure strade, acqua …' : 'Straßensperren, Wasserabschaltungen …'}) & ${t('erinnern')}</p>
      ${(S.d.inhalte.gemeinden || []).map(g => `<label class="small" style="display:block"><input type="checkbox" name="pg" value="${esc(g.name)}" ${gem.includes(g.name) || !gem.length ? 'checked' : ''}> ${esc(g.name)}</label>`).join('')}
      <button class="btn prim" style="margin-top:8px" onclick="pushAbo()">🔔 Aktivieren</button>${ios && !standalone ? '<p class="small mute">iPhone: Push funktioniert nur in der installierten App (ab iOS 16.4).</p>' : ''}`
      : `<p class="small mute">${STATISCH ? 'In dieser Version ohne eigenen Server gibt es keine Push-Nachrichten. Erinnerungen: „Zum Kalender“ beim Termin – der Kalender des iPhones erinnert dich.' : 'Push ist am Server noch nicht eingeschaltet (pywebpush). Erinnerungen funktionieren über „Zum Kalender“.'}</p>`}</div>
    <div class="card" style="grid-column:1/-1"><h3>📅 ${S.lang === 'it' ? 'Abbonare il calendario' : 'Kalender abonnieren'}</h3><p class="small">${S.lang === 'it' ? 'Gli eventi arrivano da soli nel tuo calendario e restano aggiornati.' : 'Die Termine landen automatisch in deinem Kalender und bleiben aktuell – alle, nur ein Dorf oder nur eine Kategorie.'}</p>
      <div class="row"><select class="inp" id="aboWahl" style="max-width:320px" onchange="aboAnzeigen()"><option value="">${t('alle')}</option>
        <optgroup label="${esc(t('alle_orte'))}">${DOERFER.map(d => `<option value="d:${d.k}">📍 ${esc(dorfName(d))}</option>`).join('')}</optgroup>
        <optgroup label="Kategorie">${KATS.map(k => `<option value="k:${k}">${KAT_ICON[k]} ${esc(t('kat_' + k))}</option>`).join('')}</optgroup></select></div>
      <div id="aboLinks" style="margin-top:10px"></div>
      <details style="margin-top:8px"><summary class="small">${S.lang === 'it' ? 'Come funziona?' : 'So geht’s'}</summary><ul class="small">
        <li><b>iPhone:</b> „Abonnieren“ tippen → „Abonnieren“ bestätigen. Oder: Einstellungen → Kalender → Accounts → Account hinzufügen → Andere → Kalenderabo hinzufügen → Link einfügen.</li>
        <li><b>Google Kalender (PC):</b> links „Weitere Kalender +“ → „Per URL“ → Link einfügen.</li>
        <li><b>Outlook:</b> Kalender hinzufügen → „Aus dem Internet abonnieren“ → Link einfügen.</li></ul></details></div>
    <div class="card"><h3>💾 Offline</h3><p class="small">${S.lang === 'it' ? 'L\'app funziona anche senza rete con gli ultimi dati.' : 'Die App funktioniert am Berg auch ohne Empfang mit den zuletzt geladenen Daten. Touren mit „📥 Offline“ speichern.'}</p>
      <button class="btn" onclick="offlineVorbereiten(this)">📥 ${S.lang === 'it' ? 'Prepara offline' : 'Jetzt alles offline speichern'}</button></div>
  </div>${foot()}`);
  aboAnzeigen();
}, 'mehr');
function aboUrl() {
  const v = ($('#aboWahl') || {}).value || ''; const basis = location.href.split('#')[0].replace(/[^/]*$/, '');
  if (!v) return basis + 'kalender.ics';
  const [typ, k] = v.split(':');
  return basis + (typ === 'd' ? `kalender-${k}.ics` : `kalender-kat-${k}.ics`);
}
function aboAnzeigen() {
  const u = aboUrl(); const el = $('#aboLinks'); if (!el) return;
  el.innerHTML = `<div class="row"><a class="btn prim" href="${esc(u.replace(/^https?:/, 'webcal:'))}">📅 ${S.lang === 'it' ? 'Abbonati' : S.lang === 'en' ? 'Subscribe' : 'Abonnieren'}</a>
    <button class="btn" onclick="navigator.clipboard.writeText('${esc(u)}').then(()=>toast('🔗 ✓'))">🔗 ${S.lang === 'it' ? 'Copia link' : S.lang === 'en' ? 'Copy link' : 'Link kopieren'}</button>
    <a class="btn klein" href="${esc(u)}" download>.ics</a></div><div class="small mute" style="margin-top:6px;word-break:break-all">${esc(u)}</div>`;
}
function setLang(l) { S.lang = l; store.set('lang', l); i18nStatic(); heroWetter(); router(); }
async function offlineVorbereiten(btn) {
  btn.disabled = true; await Promise.all([API.daten, API.orte].map(u => fetch(u).catch(() => 0))); btn.textContent = '✓'; toast('✓ Offline bereit');
}
route(/^\/quellen$/, () => {
  const st = S.d.stats || {}; const z = S.d.zeit || {};
  const row = (name, v) => `<li><span style="flex:1">${esc(name)}</span><span class="pill ${String(v).includes('Fehler') ? 'zu' : 'offen'}">${esc(typeof v === 'object' ? JSON.stringify(v).replace(/[{}"]/g, '').replace(/,/g, ', ') : v)}</span></li>`;
  view(`<h2 class="sec">🛰️ ${t('quellen')}</h2><p class="small mute">Stand: ${esc((S.d.stand || '').replace('T', ' '))} · ${S.lang === 'it' ? 'ricerca fonti' : 'Quellensuche'}: ${esc((S.d.quellensuche || '–').replace('T', ' '))}</p>
    <div class="grid">${Object.entries(st).map(([k, v]) => `<div class="card"><h3>${esc(k)}</h3><div class="small mute">${esc((z[k] || '').replace('T', ' '))}</div><ul class="list">${typeof v === 'object' ? Object.entries(v).map(([a, b]) => row(a, b)).join('') : row(k, v)}</ul></div>`).join('')}</div>
    <h2 class="sec">★ ${S.lang === 'it' ? 'Nuove fonti trovate' : 'Automatisch gefundene Quellen'}</h2><div class="card"><ul class="list">${(S.d.gefunden || []).map(g => `<li><span style="flex:1">${esc(g.name)} <span class="small mute">${esc(g.type)} · ${esc(g.art)} · ${esc(g.gefunden_am)}</span></span><span class="pill ${g.aktiv ? 'offen' : 'hinweis'}">${g.aktiv ? 'aktiv' : 'zur Prüfung'}</span></li>`).join('') || '<li class="mute">—</li>'}</ul></div>${foot()}`);
}, 'mehr');



/* ================================================================== KI-ASSISTENT */
S.chat = store.get('chat', []);
const STOP = new Set('und oder der die das ein eine ist sind was wie wo wann gibt es heute morgen fuer für mit von im in am an auf zu den dem des bei nach ich mir mich wir uns kann koennen können bitte gerne the and for what where when is are a an to of on at il la le di e che per un una dove quando cosa ci sono'.split(' '));
const TAGE_WORT = [['sonntag', 'domenica', 'sunday', 'domenia'], ['montag', 'lunedi', 'monday', 'lunesc'], ['dienstag', 'martedi', 'tuesday', 'mertesc'], ['mittwoch', 'mercoledi', 'wednesday', 'mercui'], ['donnerstag', 'giovedi', 'thursday', 'jobia'], ['freitag', 'venerdi', 'friday', 'vendres'], ['samstag', 'sabato', 'saturday', 'sabeda']];
function frageZeitraum(q) {
  const t0 = new Date(new Date().toDateString()); const day = 864e5;
  if (/\b(heute|oggi|today|inco|stasera|heute abend|tonight)\b/.test(q)) return [t0, new Date(+t0 + day)];
  if (/\b(morgen|domani|tomorrow|doman)\b/.test(q)) return [new Date(+t0 + day), new Date(+t0 + 2 * day)];
  if (/(wochenende|weekend|fine settimana|fin dl edema)/.test(q)) { const dow = t0.getDay(); const sa = new Date(+t0 + ((6 - dow + 7) % 7) * day); const st = dow === 0 ? new Date(+t0 - day) : sa; return [st, new Date(+st + 2 * day)]; }
  for (let i = 0; i < 7; i++) if (TAGE_WORT[i].some(w => q.includes(w))) { const d = (i - t0.getDay() + 7) % 7; const st = new Date(+t0 + d * day); return [st, new Date(+st + day)]; }
  if (/(diese woche|questa settimana|this week|7 tage)/.test(q)) return [t0, new Date(+t0 + 7 * day)];
  return null;
}
function suchen(frage) {
  const q = norm(frage); const worte = q.split(/[^a-z0-9]+/).filter(w => w.length > 2 && !STOP.has(w));
  const zr = frageZeitraum(q);
  const dorf = DOERFER.find(d => d.a.some(a => q.includes(a)) || [d.ld, d.de, d.it].some(n => q.includes(norm(n))));
  const katHits = KATS.filter(k => q.includes(k) || q.includes(norm(t('kat_' + k))) || (k === 'musik' && /(konzert|concert|conzert|musica|music)/.test(q)) || (k === 'kinder' && /(kind|bambin|famil|kid|mitans)/.test(q)) || (k === 'kirche' && /(messe|messa|kirche|chiesa|church)/.test(q)) || (k === 'kulinarik' && /(essen|mangiare|food|markt|mercat|degust)/.test(q)) || (k === 'sport' && /(sport|ski|rennen|gara|race)/.test(q)));
  const score = (txt) => worte.reduce((n, w) => n + (txt.includes(w) ? 1 : 0), 0);
  let evs = S.d.events.filter(e => !zr || ((e._e || e._s) >= zr[0] && e._s < zr[1]))
    .filter(e => !dorf || (e._dorf && e._dorf.k === dorf.k)).filter(e => !katHits.length || katHits.some(k => (e.k || []).includes(k)));
  const evScore = evs.map(e => [score(e._q), e]);
  const passend = evScore.filter(([n]) => n > 0).map(([, e]) => e);
  evs = (passend.length && !zr && !katHits.length ? passend : evs).slice(0, zr || dorf || katHits.length ? 40 : 25);
  const orte = (S.orte || []).map(p => [score(norm(L(p.t) + ' ' + L(p.tx).slice(0, 300) + ' ' + p.dorf + ' ' + p.k.join(' ') + ' ' + (p.stufe || ''))) + (dorf && p._dorf && p._dorf.k === dorf.k ? 1 : 0), p]).filter(([n]) => n > 0).sort((a, b) => b[0] - a[0]).slice(0, 12).map(([, p]) => p);
  const tipps = (S.d.inhalte.wander_tipps || []).filter(tp => score(norm(tp.name + ' ' + L(tp.text) + ' ' + tp.dorf)) > 0).slice(0, 4);
  const news = (S.d.news || []).map(n => [score(norm(n.t + ' ' + n.sn)), n]).filter(([n]) => n > 0).slice(0, 6).map(([, n]) => n);
  return {evs, orte, tipps, news, zr, dorf, katHits, q};
}
function kiKontext(frage) {
  const r = suchen(frage); const d = S.d; const z = [];
  const f = e => `- ${isoDay(e._s)} ${e.ad ? 'ganztägig' : hhmm(e._s)}${e._e && isoDay(e._e) !== isoDay(e._s) ? ' bis ' + isoDay(e._e) : ''} | ${e.t} | ${e.v}${e.p ? ', ' + e.p : ''}${e.o ? ' | Veranstalter: ' + e.o : ''}${e.pr === 'gratis' ? ' | gratis' : e.pw ? ' | ab ' + e.pw + ' €' : ''}${e.x ? ' | ABGESAGT' : ''}${e.u ? ' | ' + e.u : ''}`;
  z.push(`VERANSTALTUNGEN (${r.zr ? 'im gefragten Zeitraum' : 'Auswahl'}; insgesamt ${d.events.length} in der App):`, ...r.evs.map(f));
  const w = d.wetter || {}; const o = (w.orte || [])[0];
  if (w.land) z.push(`WETTER Südtirol: ${w.land.titel}. ${w.land.text} ${w.land.temperaturen}. Entwicklung: ${w.land.entwicklung || ''}`);
  for (const x of (w.orte || []).slice(0, 7)) z.push(`WETTER ${x.name}: jetzt ${Math.round(x.temp)}°, ${x.text}; ` + (x.tage || []).slice(0, 4).map(t2 => `${t2.datum}: ${t2.text} ${Math.round(t2.min)}/${Math.round(t2.max)}°${t2.schnee ? ', Schnee ' + t2.schnee + ' cm' : ''}`).join('; '));
  const lw = (d.lawinen || {}).regionen || []; if (lw.length) z.push(`LAWINEN (Euregio, nächstgelegene Regionen): ` + lw.map(r2 => `${r2.name}: Stufe ${r2.max}`).join(', ') + '. ' + ((lw[0].text || {}).de || ''));
  const pa = (d.paesse || {}).paesse || []; if (pa.length) z.push('PÄSSE: ' + pa.map(x => `${x.name.split(' / ')[0]}: ${x.status === 'frei' ? 'keine Sperre gemeldet' : x.status}${(x.meldungen || []).length ? ' (' + x.meldungen[0] + ')' : ''}`).join('; '));
  if (S.orte) { const l = S.orte.filter(p => p.k.includes('lift')); if (l.length) z.push(`LIFTE: ${l.filter(p => p.offen).length} von ${l.length} offen.`); }
  if (r.orte.length) z.push('ORTE/TOUREN/HÜTTEN:', ...r.orte.map(p => `- ${L(p.t)} | ${p.k.join(',')} | ${p.dorf}${p.stufe ? ' | ' + p.stufe : ''}${p.km ? ' | ' + p.km + ' km' : ''}${p.h ? ' | ' + p.h + ' h' : ''}${p.offen != null ? ' | ' + (p.offen ? 'offen' : 'geschlossen') : ''}${p.tel ? ' | Tel ' + p.tel : ''}`));
  if (r.tipps.length) z.push('WANDER-TIPPS:', ...r.tipps.map(tp => `- ${tp.name} (${tp.dorf}, ${tp.stufe}): ${L(tp.text)}`));
  if (r.news.length) z.push('NEWS:', ...r.news.map(n => `- ${n.t} (${n.src}) ${n.u}`));
  const nd = d.notdienst || {}; if ((nd.text || []).length) z.push('NOTDIENST Val Badia: ' + nd.text.join(' / '));
  return z.join('\n').slice(0, 28000);
}
function kiSystem(frage) {
  const jetzt = new Date();
  return `Du bist „Val Badia“, der freundliche Assistent einer App fürs Gadertal / Val Badia in Südtirol (Dörfer: Corvara, Calfosch/Kolfuschg, La Ila/Stern, San Ciascian/St. Kassian, Pedraces, Badia/Abtei, La Val/Wengen, San Martin de Tor, Lungiarü, Mareo/Enneberg, Al Plan/St. Vigil).
Heute ist ${jetzt.toLocaleDateString('de-DE', {weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'})}, ${hhmm(jetzt)} Uhr.
Antworte kurz, freundlich und konkret in der Sprache der Frage (Ladinisch, Deutsch, Italienisch oder Englisch). Nutze Aufzählungen für mehrere Termine.
Nutze zuerst die APP-DATEN unten. Wenn sie nicht reichen oder etwas fehlt (z. B. Öffnungszeiten, Telefonnummern, Hintergründe), nutze die Websuche und nenne die Quellen.
Bei Terminen immer Datum, Uhrzeit und Ort nennen. Erfinde nichts – wenn du etwas nicht sicher weißt, sag es. Bei Bergtouren, Lawinen und Wetter auf Sicherheit und offizielle Stellen hinweisen; Notruf 112.

APP-DATEN:
${kiKontext(frage)}`;
}
function md(txt) {
  let h = esc(txt);
  h = h.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
    .replace(/\[([^\]]+)\]\((#\/[\w\/-]+)\)/g, '<a href="$2">$1</a>');
  h = h.replace(/(^|[\s(])(https?:\/\/[^\s<)]+)/g, '$1<a href="$2" target="_blank" rel="noopener">$2</a>');
  h = h.replace(/^#{1,4} (.+)$/gm, '<b>$1</b>').replace(/^[-*•] (.+)$/gm, '<li>$1</li>').replace(/(<li>.*<\/li>\n?)+/g, m => `<ul>${m}</ul>`);
  return h.replace(/\n/g, '<br>').replace(/<\/li><br>/g, '</li>').replace(/<ul><br>/g, '<ul>');
}
async function kiDirekt(key, messages, system) {
  const call = async tools => {
    const body = {model: store.get('kimodell', 'claude-sonnet-5-5'), max_tokens: 1400, system, messages};
    if (tools) body.tools = [{type: 'web_search_20250305', name: 'web_search', max_uses: 4, user_location: {type: 'approximate', city: 'Corvara', region: 'Südtirol', country: 'IT', timezone: 'Europe/Rome'}}];
    return fetch('https://api.anthropic.com/v1/messages', {method: 'POST', headers: {'x-api-key': key, 'anthropic-version': '2023-06-01', 'content-type': 'application/json', 'anthropic-dangerous-direct-browser-access': 'true'}, body: JSON.stringify(body)});
  };
  let r = await call(true); if (r.status === 400) r = await call(false);
  const j = await r.json(); if (!r.ok) throw new Error((j.error && j.error.message) || r.status);
  const text = (j.content || []).filter(b => b.type === 'text').map(b => b.text).join('').trim();
  const quellen = []; for (const b of j.content || []) for (const c of b.citations || []) if (c.url && !quellen.some(q => q.url === c.url)) quellen.push({url: c.url, titel: c.title || c.url});
  return {text, quellen: quellen.slice(0, 8)};
}
function lokaleAntwort(frage) {
  const r = suchen(frage); const q = r.q; const teile = []; const L3 = (de, it, en) => S.lang === 'it' ? it : S.lang === 'en' ? en : de;
  if (/(wetter|meteo|weather|tëmp|temp|regen|schnee|neve|snow)/.test(q)) { const o = ((S.d.wetter || {}).orte || [])[0]; if (o) teile.push(`**${t('wetter')}:** ${o.icon} ${Math.round(o.temp)}° ${o.text} (${o.name}). ` + (o.tage || []).slice(1, 3).map(d => `${wd(new Date(d.datum + 'T12:00'))}: ${d.icon} ${Math.round(d.min)}/${Math.round(d.max)}°`).join(', ')); }
  if (/(pass|joch|passo|jëuf|ju de)/.test(q)) teile.push(`**${t('paesse')}:** ` + ((S.d.paesse || {}).paesse || []).map(x => `${x.name.split(' / ')[0]}: ${x.status === 'frei' ? L3('keine Sperre gemeldet', 'nessuna chiusura', 'no closure') : x.status}`).join('; '));
  if (/(lawin|valang|avalanch)/.test(q)) { const lw = (S.d.lawinen || {}).regionen || []; if (lw.length) teile.push(`**${t('lawinen')}:** ${L3('Stufe', 'grado', 'level')} ${Math.max(...lw.map(x => x.max))} – avalanche.report`); }
  if (r.evs.length && (r.zr || r.dorf || r.katHits.length || /(event|veranstalt|manifest|termin|konzert|fest|was ist los|cosa c|what.?s on|theater|teater|markt)/.test(q) || !teile.length))
    teile.push(`**${t('nav_events')}:**\n` + r.evs.slice(0, 10).map(e => `- ${fmtDay(e._s)} ${e.ad ? '' : hhmm(e._s)} – [${e.t}](#/termin/${e.id}) (${e._dorf ? dorfName(e._dorf) : e.v})`).join('\n'));
  if (r.tipps.length) teile.push(`**${L3('Wander-Tipps', 'Consigli', 'Hiking tips')}:**\n` + r.tipps.map(tp => `- ${tp.name} (${tp.dorf}, ${stufeTxt(tp.stufe)})`).join('\n'));
  if (r.orte.length) teile.push(`**${L3('Orte & Touren', 'Luoghi e percorsi', 'Places & tours')}:**\n` + r.orte.slice(0, 6).map(p => `- [${L(p.t)}](#/ort/${p.id}) (${p.dorf})`).join('\n'));
  if (r.news.length) teile.push(`**News:**\n` + r.news.slice(0, 4).map(n => `- [${n.t}](${n.u})`).join('\n'));
  return {text: teile.join('\n\n') || L3('Dazu habe ich in der App nichts gefunden. Versuch es mit anderen Wörtern, z. B. „Konzert Samstag Corvara“.', 'Non ho trovato nulla nell’app.', 'Nothing found in the app.'), quellen: [], lokal: true};
}
async function chatFrage(frage) {
  frage = (frage || '').trim(); if (!frage) return;
  S.chat.push({role: 'user', content: frage}); renderChat(true);
  let antwort;
  const verlauf = S.chat.filter(m => !m.lokal).slice(-10).map(m => ({role: m.role, content: m.content}));
  try {
    if (!S.orte) await orteLaden();
    const system = kiSystem(frage); const key = store.get('kikey', '');
    if (S.d.ki && !STATISCH) {
      const r = await fetch('api/chat', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({messages: verlauf, system})});
      const j = await r.json(); if (!r.ok) throw new Error(j.fehler || r.status); antwort = j;
    } else if (key) antwort = await kiDirekt(key, verlauf, system);
    else antwort = lokaleAntwort(frage);
  } catch (e) {
    antwort = lokaleAntwort(frage); antwort.text = `⚠️ ${S.lang === 'it' ? 'IA non raggiungibile' : 'KI gerade nicht erreichbar'} (${esc(String(e.message || e).slice(0, 80))}).\n\n` + antwort.text;
  }
  S.chat.push({role: 'assistant', content: antwort.text, quellen: antwort.quellen, lokal: !!antwort.lokal});
  S.chat = S.chat.slice(-30); store.set('chat', S.chat); renderChat();
}
function renderChat(denkt) {
  const el = $('#chatlog'); if (!el) return;
  const L3 = (de, it, en) => S.lang === 'it' ? it : S.lang === 'en' ? en : de;
  el.innerHTML = (S.chat.length ? '' : `<div class="empty" style="padding:20px 0"><div class="big">🏔️💬</div>${L3('Frag mich alles übers Tal – Termine, Wetter, Touren, Hütten …', 'Chiedimi tutto sulla valle – eventi, meteo, escursioni …', 'Ask me anything about the valley – events, weather, hikes …')}</div>`) +
    S.chat.map(m => `<div class="msg ${m.role}">${m.role === 'user' ? esc(m.content) : md(m.content)}${(m.quellen || []).length ? `<div class="qu">${m.quellen.map(q => `<a href="${esc(safeUrl(q.url))}" target="_blank" rel="noopener">${esc(q.titel.slice(0, 50))}</a>`).join('')}</div>` : ''}${m.lokal ? `<div class="small mute" style="margin-top:6px">🔎 ${L3('Suche in der App', 'Ricerca nell’app', 'App search')}</div>` : ''}</div>`).join('') +
    (denkt ? `<div class="msg assistant denkt"><span></span><span></span><span></span></div>` : '');
  el.scrollTop = el.scrollHeight; window.scrollTo(0, document.body.scrollHeight);
}
route(/^\/chat$/, () => {
  const L3 = (de, it, en) => S.lang === 'it' ? it : S.lang === 'en' ? en : de;
  const ki = (S.d.ki && !STATISCH) || store.get('kikey', '');
  const vorschlaege = [L3('Was ist heute los?', 'Cosa c’è oggi?', 'What’s on today?'), L3('Konzerte am Wochenende', 'Concerti nel weekend', 'Concerts this weekend'), L3('Leichte Wanderung mit Kindern', 'Escursione facile con bambini', 'Easy hike with kids'), L3('Ist das Grödner Joch offen?', 'Il Passo Gardena è aperto?', 'Is the Gardena Pass open?'), L3('Wie wird das Wetter morgen?', 'Che tempo fa domani?', 'Weather tomorrow?'), L3('Hütte mit Rodelbahn', 'Rifugio con slittino', 'Hut with toboggan run')];
  view(`<div class="row"><h2 class="sec">💬 ${L3('Frag Val Badia', 'Chiedi a Val Badia', 'Ask Val Badia')}</h2><span class="spacer"></span>${S.chat.length ? `<button class="btn klein" onclick="S.chat=[];store.set('chat',[]);renderChat()">🗑</button>` : ''}</div>
    <p class="small mute" style="margin-top:-6px">${ki ? '🤖 ' + L3('KI mit Websuche', 'IA con ricerca web', 'AI with web search') : `🔎 ${L3('Einfache Suche – für KI-Antworten in den', 'Ricerca semplice – per l’IA vai alle', 'Simple search – for AI answers see')} <a href="#/einstellungen">${t('einstellungen')}</a>`}</p>
    <div id="chatlog" class="chatlog"></div>
    <div class="chips" style="margin-top:8px">${vorschlaege.map(v => `<button class="chip" onclick="chatFrage(this.textContent)">${esc(v)}</button>`).join('')}</div>
    <form class="chatform" onsubmit="event.preventDefault();const i=this.q;chatFrage(i.value);i.value=''"><input class="inp" name="q" autocomplete="off" placeholder="${esc(L3('Frage eingeben …', 'Scrivi una domanda …', 'Type a question …'))}"><button class="btn prim" type="submit">➤</button></form>`);
  renderChat();
}, 'mehr');
function kiSchluesselSpeichern() { const v = ($('#kikey') || {}).value || ''; store.set('kikey', v.trim()); toast(v.trim() ? '🤖 ✓' : '🗑 ✓'); router(); }

/* ================================================================== DESIGN 🎨 */
const DESIGNS = [
  {k: 'auto', n: {ld: 'Automatich', de: 'Automatisch', it: 'Automatico', en: 'Automatic'}, s: {ld: 'Do l\'ora dl dé', de: 'je nach Tageszeit', it: 'in base all\'ora', en: 'by time of day'}, sky: ['#2f7fd0', '#c9708a', '#0f1530'], r: '#ee8f86'},
  {k: 'enrosadira', n: {ld: 'Enrosadira', de: 'Enrosadira', it: 'Enrosadira', en: 'Alpenglow'}, s: {ld: 'Le ros dla sëra', de: 'Alpenglühen', it: 'Alpenglühen', en: 'pink dusk'}, sky: ['#252a58', '#c9708a', '#ffd29a'], r: '#ee8f86'},
  {k: 'tag', n: {ld: 'Dé', de: 'Tag', it: 'Giorno', en: 'Day'}, s: {ld: 'Ciel cetrin', de: 'blauer Himmel', it: 'cielo azzurro', en: 'blue sky'}, sky: ['#2f7fd0', '#7fb8ea', '#dcebf7'], r: '#ece3d6'},
  {k: 'winter', n: {ld: 'Invern', de: 'Winter', it: 'Inverno', en: 'Winter'}, s: {ld: 'Nëi', de: 'verschneit', it: 'innevato', en: 'snowy'}, sky: ['#7ea3cc', '#bdd2e8', '#f6f9fc'], r: '#ffffff'},
  {k: 'nacht', n: {ld: 'Nöt', de: 'Nacht', it: 'Notte', en: 'Night'}, s: {ld: 'Löm dla löna', de: 'Mondlicht', it: 'luce lunare', en: 'moonlight'}, sky: ['#03050c', '#0f1734', '#2a3868'], r: '#99a5c8'},
];
function designAktiv() {
  let t = store.get('design', 'auto');
  if (t === 'auto') { const h = new Date().getHours(), m = new Date().getMonth(); t = (h >= 20 || h < 6) ? 'nacht' : (h >= 16 || h < 8) ? 'enrosadira' : (m <= 2 || m === 11) ? 'winter' : 'tag'; }
  return t;
}
function designAnwenden() {
  const t = designAktiv(), u = store.get('ui', 'system'), stil = store.get('stil', 'lum');
  const dunkel = stil === 'neon' || u === 'dunkel' || (u === 'system' && ((t === 'nacht' && store.get('hero', 'lacrusc') === 'illu') || matchMedia('(prefers-color-scheme: dark)').matches));
  document.documentElement.dataset.theme = t; document.documentElement.dataset.ui = dunkel ? 'dark' : 'light'; document.documentElement.dataset.stil = stil;
  heroFoto();
  const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = getComputedStyle(document.documentElement).getPropertyValue('--sky2').trim() || '#1b2340';
}
function designVorschau(d) {
  return `<div class="pv" style="background:linear-gradient(180deg,${d.sky.join(',')})"><svg viewBox="0 0 120 50" preserveAspectRatio="none"><path d="M0 50 L10 42 L22 30 L30 16 L36 12 L70 10 L76 14 L82 6 L90 8 L100 24 L120 40 L120 50Z" fill="${d.r}"/><path d="M0 50 C30 42 70 44 120 42 L120 50Z" fill="rgba(0,0,0,.35)"/></svg></div>`;
}
const WM = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/';
const FOTOS = [
  {k: 'lacrusc', d: 'c/ce/La_Crusc.jpg', n: {ld: 'La Crusc', de: 'La Crusc', it: 'La Crusc', en: 'La Crusc'}, s: {ld: 'Dlijia y parëi', de: 'Kirchlein vor der Wand', it: 'santuario e parete', en: 'chapel & wall'}, pos: 'center 40%', by: 'Karin Valentini', lic: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:La_Crusc.jpg'},
  {k: 'invern', d: '7/74/Sas_Dla_Crusc_%28144622689%29.jpeg', n: {ld: 'D\'invern', de: 'Im Winter', it: 'D\'inverno', en: 'In winter'}, s: {ld: 'Nëi y ciel cetrin', de: 'Schnee & Tiefblau', it: 'neve e blu', en: 'snow & deep blue'}, pos: 'center 42%', by: 'Wrobell', lic: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Sas_Dla_Crusc_(144622689).jpeg'},
  {k: 'parei', d: '0/06/Sas_dla_Crusc.jpg', n: {ld: 'La parëi', de: 'Die Wand', it: 'La parete', en: 'The wall'}, s: {ld: 'Dal bosch', de: 'über dem Wald', it: 'sopra il bosco', en: 'above the forest'}, pos: 'center 35%', by: 'Tiia Monto', lic: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Sas_dla_Crusc.jpg'},
  {k: 'pra', d: '0/09/Sasso_Santa_Croce.jpg', n: {ld: 'D\'isté', de: 'Im Sommer', it: 'D\'estate', en: 'In summer'}, s: {ld: 'Pra vërc', de: 'grüne Wiesen', it: 'prati verdi', en: 'green meadows'}, pos: 'center 30%', by: 'Bbruno', lic: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Sasso_Santa_Croce.jpg'},
];
const fotoUrl = (f, w) => WM + f.d + '/' + w + 'px-' + f.d.split('/').pop();
const STILE = [
  {k: 'lum', n: {ld: 'Lüm', de: 'Lüm', it: 'Lüm', en: 'Lüm'}, s: {ld: 'Modern y fin', de: 'modern & fein', it: 'moderno e delicato', en: 'modern & delicate'}, c: ['#F4F4F7', '#ffffff', '#E9C6C4', '#C9D6E6', '#2E3140'], r: 20},
  {k: 'segn', n: {ld: 'Sëgn', de: 'Sëgn', it: 'Sëgn', en: 'Sëgn'}, s: {ld: 'Tabelles dl troi', de: 'Wegweiser & Zirbe', it: 'segnavia e cirmolo', en: 'trail signs & pine'}, c: ['#E8ECEA', '#ffffff', '#C8102E', '#C8102E', '#16302A'], r: 3},
  {k: 'dolomiti', n: {ld: 'Dolomites', de: 'Dolomiten', it: 'Dolomiti', en: 'Dolomites'}, s: {ld: 'L classich', de: 'der Klassiker', it: 'il classico', en: 'the classic'}, c: ['#f5f0e8', '#ffffff', '#e2768a', '#f29a7b', '#1d2333'], r: 14},
  {k: 'ladin', n: {ld: 'Ladin', de: 'Ladinisch', it: 'Ladino', en: 'Ladin'}, s: {ld: 'Cotan y tradiziun', de: 'Tracht & Tradition', it: 'costume e tradizione', en: 'costume & tradition'}, c: ['#f3ead8', '#fffaf0', '#a4232f', '#1f6047', '#2a1b12'], r: 8, f: 'serif'},
  {k: 'minimal', n: {ld: 'Alpin pür', de: 'Alpin pur', it: 'Alpino puro', en: 'Pure alpine'}, s: {ld: 'Blanch, nër, cöce', de: 'weiß, schwarz, rot', it: 'bianco, nero, rosso', en: 'white, black, red'}, c: ['#ffffff', '#ffffff', '#111111', '#e30613', '#111111'], r: 4},
  {k: 'neon', n: {ld: 'Gran Risa', de: 'Gran Risa Nacht', it: 'Gran Risa notte', en: 'Gran Risa night'}, s: {ld: 'Löms neon', de: 'Neon & Flutlicht', it: 'neon e riflettori', en: 'neon floodlights'}, c: ['#07080d', '#12141f', '#00e5ff', '#ff2bd6', '#f2f4ff'], r: 16},
  {k: 'laric', n: {ld: 'Laresc', de: 'Lärchengold', it: 'Larice d\'oro', en: 'Larch gold'}, s: {ld: 'Altonn', de: 'Herbst im Tal', it: 'autunno in valle', en: 'autumn'}, c: ['#f8f0e1', '#fffcf6', '#e08a16', '#b3471b', '#2d2213'], r: 18},
  {k: 'glatsch', n: {ld: 'Dlacia', de: 'Gletscher', it: 'Ghiacciaio', en: 'Glacier'}, s: {ld: 'Vere y lüm', de: 'Glas & Licht', it: 'vetro e luce', en: 'glass & light'}, c: ['#e6f0f8', 'rgba(255,255,255,.7)', '#2b7de9', '#36c5d8', '#0f2a44'], r: 22},
];
const VORSCHLAEGE = [
  {k: 'lum', n: {ld: 'Lüm', de: 'Lüm', it: 'Lüm', en: 'Lüm'}, s: {ld: 'Modern, colurs fines', de: 'modern, feine Farben', it: 'moderno, colori tenui', en: 'modern, soft colours'}, stil: 'lum', hero: 'lacrusc', ui: 'system'},
  {k: 'segn', n: {ld: 'Sëgn', de: 'Sëgn', it: 'Sëgn', en: 'Sëgn'}, s: {ld: 'Tabelles dl troi', de: 'Wegweiser & Zirbe', it: 'segnavia e cirmolo', en: 'trail signs & pine'}, stil: 'segn', hero: 'lacrusc', ui: 'system'},
  {k: 'postkarte', n: {ld: 'Cartolina', de: 'Postkarte', it: 'Cartolina', en: 'Postcard'}, s: {ld: 'Foto La Crusc', de: 'Foto La Crusc, warm', it: 'foto La Crusc', en: 'La Crusc photo'}, stil: 'dolomiti', hero: 'lacrusc', ui: 'hell'},
  {k: 'grannacht', n: {ld: 'Nöt dla Gran Risa', de: 'Gran-Risa-Nacht', it: 'Notte Gran Risa', en: 'Gran Risa night'}, s: {ld: 'Neon sön la nëi', de: 'Neon über Schnee', it: 'neon sulla neve', en: 'neon on snow'}, stil: 'neon', hero: 'invern', ui: 'dunkel'},
  {k: 'tradiziun', n: {ld: 'Tradiziun', de: 'Tradition', it: 'Tradizione', en: 'Tradition'}, s: {ld: 'Ladin y enrosadira', de: 'Ladinisch & Alpenglühen', it: 'ladino ed enrosadira', en: 'Ladin & alpenglow'}, stil: 'ladin', hero: 'illu', himmel: 'enrosadira', ui: 'hell'},
  {k: 'galeria', n: {ld: 'Galeria', de: 'Galerie', it: 'Galleria', en: 'Gallery'}, s: {ld: 'Pür y nët', de: 'klar & reduziert', it: 'chiaro e pulito', en: 'clean & calm'}, stil: 'minimal', hero: 'parei', ui: 'hell'},
  {k: 'altonn', n: {ld: 'Altonn', de: 'Goldener Herbst', it: 'Autunno dorato', en: 'Golden autumn'}, s: {ld: 'Lareschs d\'or', de: 'Lärchen & Sommerwiese', it: 'larici e prati', en: 'larches & meadows'}, stil: 'laric', hero: 'pra', ui: 'hell'},
  {k: 'dlacia', n: {ld: 'Dlacia', de: 'Eiskristall', it: 'Cristallo', en: 'Ice crystal'}, s: {ld: 'Invern de vere', de: 'Winter in Glas', it: 'inverno di vetro', en: 'winter in glass'}, stil: 'glatsch', hero: 'invern', ui: 'hell'},
  {k: 'stersc', n: {ld: 'Nöt de stëres', de: 'Sternennacht', it: 'Notte stellata', en: 'Starry night'}, s: {ld: 'Illustraziun', de: 'Illustration, dunkel', it: 'illustrazione, scuro', en: 'illustration, dark'}, stil: 'dolomiti', hero: 'illu', himmel: 'nacht', ui: 'dunkel'},
];
function heroFoto() {
  const h = store.get('hero', 'lacrusc'), el = $('#hero-foto'), cr = $('#foto-credit'); if (!el) return;
  document.documentElement.dataset.hero = h === 'illu' ? 'illu' : 'foto';
  if (h === 'illu') { el.style.backgroundImage = ''; return; }
  if (h === 'eigen') {
    let src = ''; try { src = localStorage.getItem('vb_eigenfoto') || ''; } catch (e) {}
    el.style.backgroundImage = src ? `url("${src}")` : ''; el.style.backgroundPosition = 'center 40%';
    if (cr) { cr.textContent = L3('Eigenes Foto', 'Foto tua', 'Your photo', 'Foto tia'); cr.removeAttribute('href'); }
    return;
  }
  const f = FOTOS.find(x => x.k === h) || FOTOS[0];
  const w = (window.innerWidth * (window.devicePixelRatio || 1)) > 1100 ? 1920 : 960;
  el.style.backgroundImage = `url("${fotoUrl(f, w)}")`; el.style.backgroundPosition = f.pos;
  if (cr) { cr.textContent = `📷 ${f.by} · ${f.lic}`; cr.href = f.page; }
}
function vorschlagAktiv() {
  const st = store.get('stil', 'lum'), h = store.get('hero', 'lacrusc');
  return (VORSCHLAEGE.find(v => v.stil === st && v.hero === h && (!v.himmel || v.himmel === store.get('design', 'auto'))) || {}).k;
}
function vorschlagSetzen(k) {
  const v = VORSCHLAEGE.find(x => x.k === k); if (!v) return;
  store.set('stil', v.stil); store.set('hero', v.hero); store.set('ui', v.ui || 'system'); if (v.himmel) store.set('design', v.himmel);
  designAnwenden(); designWahl();
}
function stilVorschau(st, foto) {
  const [bg, karte, a1, a2, ink] = st.c;
  return `<div class="pv sv" style="background:${foto ? `url('${foto}') center/cover` : bg}">${foto ? `<i class="sv-fade" style="background:linear-gradient(transparent 30%,${bg})"></i>` : ''}
    <div class="sv-card" style="background:${karte};border-radius:${Math.min(st.r, 10)}px;color:${ink}"><i style="background:${ink};opacity:.75"></i><i style="background:${ink};opacity:.3;width:60%"></i>
    <b style="background:linear-gradient(135deg,${a1},${a2});border-radius:${Math.min(st.r, 8)}px"></b></div></div>`;
}
function eigenesFoto(inp) {
  const file = inp.files && inp.files[0]; if (!file) return;
  const img = new Image(); img.onload = () => {
    const sc = Math.min(1, 1920 / img.width); const c = document.createElement('canvas');
    c.width = Math.round(img.width * sc); c.height = Math.round(img.height * sc); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    let q = 0.82, data = c.toDataURL('image/jpeg', q); while (data.length > 1.8e6 && q > 0.4) { q -= 0.12; data = c.toDataURL('image/jpeg', q); }
    try { localStorage.setItem('vb_eigenfoto', data); store.set('hero', 'eigen'); designAnwenden(); designWahl(); }
    catch (e) { alert(L3('Das Foto ist zu groß für den Speicher des Geräts.', 'La foto è troppo grande.', 'The photo is too large to store.')); }
    URL.revokeObjectURL(img.src);
  };
  img.src = URL.createObjectURL(file);
}
function designWahl() {
  const cur = store.get('design', 'auto'), ui = store.get('ui', 'system'), stil = store.get('stil', 'lum'), hero = store.get('hero', 'lacrusc'), vk = vorschlagAktiv();
  const uiL = {system: {ld: 'Sistem', de: 'System', it: 'Sistema', en: 'System'}, hell: {ld: 'Cler', de: 'Hell', it: 'Chiaro', en: 'Light'}, dunkel: {ld: 'Scür', de: 'Dunkel', it: 'Scuro', en: 'Dark'}};
  let eigen = ''; try { eigen = localStorage.getItem('vb_eigenfoto') || ''; } catch (e) {}
  const h3 = (de, it, en, ld) => `<h3 style="margin:18px 0 2px">${L3(de, it, en, ld)}</h3>`;
  openSheet(`<div class="pad"><h2>🎨 Design</h2>
    ${h3('Vorschläge', 'Proposte', 'Suggestions', 'Proposć')}<p class="small mute" style="margin:0">${L3('Ein Tipp – alles passt zusammen.', 'Un tocco – tutto abbinato.', 'One tap – everything matches.', 'N tocch – dut va adöm.')}</p>
    <div class="designs vorschlaege">${VORSCHLAEGE.map(v => { const st = STILE.find(x => x.k === v.stil); const f = FOTOS.find(x => x.k === v.hero);
      return `<button class="design ${vk === v.k ? 'on' : ''}" onclick="vorschlagSetzen('${v.k}')">${f ? stilVorschau(st, fotoUrl(f, 960)) : designVorschau(DESIGNS.find(d => d.k === v.himmel) || DESIGNS[0])}<b>${esc(L(v.n))}</b><span>${esc(L(v.s))}</span></button>`; }).join('')}</div>
    ${h3('Stil', 'Stile', 'Style', 'Stil')}
    <div class="designs">${STILE.map(st => `<button class="design ${stil === st.k ? 'on' : ''}" onclick="store.set('stil','${st.k}');designAnwenden();designWahl()">${stilVorschau(st)}<b>${esc(L(st.n))}</b><span>${esc(L(st.s))}</span></button>`).join('')}</div>
    ${h3('Titelbild', 'Immagine di testata', 'Header picture', 'Fotografia de tit')}
    <div class="designs">
      <button class="design ${hero === 'illu' ? 'on' : ''}" onclick="store.set('hero','illu');designAnwenden();designWahl()">${designVorschau(DESIGNS.find(d => d.k === designAktiv()) || DESIGNS[0])}<b>${L3('Illustration', 'Illustrazione', 'Illustration', 'Illustraziun')}</b><span>${L3('mit Tageszeit-Himmel', 'cielo che cambia', 'changing sky', 'cun ciel dl dé')}</span></button>
      ${FOTOS.map(f => `<button class="design ${hero === f.k ? 'on' : ''}" onclick="store.set('hero','${f.k}');designAnwenden();designWahl()"><div class="pv" style="background:#cdd url('${fotoUrl(f, 960)}') ${f.pos}/cover"></div><b>${esc(L(f.n))}</b><span>${esc(L(f.s))}</span></button>`).join('')}
      <label class="design ${hero === 'eigen' ? 'on' : ''}" style="cursor:pointer"><div class="pv" style="${eigen ? `background:url('${eigen}') center/cover` : 'display:grid;place-items:center;font-size:30px;background:var(--fels)'}">${eigen ? '' : '＋'}</div>
        <b>${L3('Eigenes Foto', 'Foto tua', 'Your photo', 'Foto tia')}</b><span>${L3('aus der Galerie', 'dalla galleria', 'from your gallery', 'dala galeria')}</span>
        <input type="file" accept="image/*" hidden onchange="eigenesFoto(this)"></label>
      ${eigen && hero !== 'eigen' ? '' : ''}
    </div>
    ${hero === 'illu' ? `${h3('Himmel', 'Cielo', 'Sky', 'Ciel')}<div class="designs">${DESIGNS.map(d => `<button class="design ${cur === d.k ? 'on' : ''}" onclick="store.set('design','${d.k}');designAnwenden();designWahl()">${designVorschau(d)}<b>${esc(L(d.n))}</b><span>${esc(L(d.s))}</span></button>`).join('')}</div>` : ''}
    ${h3('Darstellung', 'Aspetto', 'Appearance', 'Aspet')}
    ${stil === 'neon' ? `<p class="small mute">${L3('Gran Risa Nacht ist immer dunkel.', 'Gran Risa notte è sempre scuro.', 'Gran Risa night is always dark.', 'Gran Risa é dagnora scür.')}</p>` : `<div class="seg">${['system', 'hell', 'dunkel'].map(k => `<button class="${ui === k ? 'on' : ''}" onclick="store.set('ui','${k}');designAnwenden();designWahl()">${k === 'hell' ? '☀️' : k === 'dunkel' ? '🌙' : '🖥️'} ${esc(L(uiL[k]))}</button>`).join('')}</div>`}
    <p class="small mute" style="margin-top:18px">${L3('Fotos: Wikimedia Commons', 'Foto: Wikimedia Commons', 'Photos: Wikimedia Commons', 'Fotografies: Wikimedia Commons')} – ${FOTOS.map(f => `<a href="${f.page}" target="_blank" rel="noopener">${esc(f.by)}</a> (${f.lic})`).join(', ')}</p>
  </div>`);
  if (!/#\/design$/.test(location.hash)) history.pushState(null, '', '#/design');
}
route(/^\/design$/, () => { if (!$('#view').innerHTML) ROUTES[0].fn(); designWahl(); }, 'mehr');
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', designAnwenden);
setInterval(() => { if (store.get('design', 'auto') === 'auto') designAnwenden(); }, 10 * 60000);

function foot() {
  return `<div class="foot">Daten: Open Data Hub Südtirol (IDM/LTS) · Landeswetterdienst · Open-Meteo · Euregio avalanche.report · STA südtirolmobil · La Usc di Ladins · altabadia.org · Museum Ladin · Google News · Karten © OpenStreetMap<br>Val Badia App · ${esc((S.d && S.d.stand || '').replace('T', ' '))}</div>`;
}

/* ------------------------------------------------------------------ Start */
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); S.installEvt = e; });
window.addEventListener('hashchange', router);
window.addEventListener('online', () => { $('#offline-bar').hidden = true; laden().then(router); });
window.addEventListener('offline', () => $('#offline-bar').hidden = false);
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#sheet').hidden) history.back(); });
document.addEventListener('visibilitychange', () => { if (!document.hidden) lokaleErinnerungen(); });
(async function start() {
  designAnwenden(); heroDeko(); i18nStatic();
  const fab = document.createElement('a'); fab.href = '#/chat'; fab.className = 'chat-fab'; fab.setAttribute('aria-label', 'Chat'); fab.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 12a8 8 0 0 1-11.6 7.1L3.5 20.5l1.4-4.6A8 8 0 1 1 20.5 12z"/><path d="M8.5 12h.01M12 12h.01M15.5 12h.01" stroke-width="2.6"/></svg>'; document.body.appendChild(fab);
  const fabZeigen = () => { fab.hidden = location.hash === '#/chat'; }; fabZeigen(); window.addEventListener('hashchange', fabZeigen);
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
  await laden(); i18nStatic(); await router(); lokaleErinnerungen();
  setInterval(lokaleErinnerungen, 60000);
  setInterval(() => laden().then(() => { if (/^#\/?$|^#\/info|^#\/news/.test(location.hash || '#/')) router(); }), 15 * 60000);
})();
