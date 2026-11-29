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
    wetter:'Tëmp', lawinen:'Luvines', paesse:'Jus', lifte:'Implanc y pistes', webcams:'Webcams', bus:'Bus', notdienst:'Sorvisc de emergënza', gemeinden:'Comuns',
    muell:'Calënder dl refüd', laden:'Carié y parché', mitteilungen:'Comunicaziuns', huetten:'Üties y ostaries', touren:'Jì a pe', schlechtwetter:'Cun tëmp burt', familie:'Families',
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
function guessLang() { return 'en'; }  // Standardsprache: Englisch (jeder kann oben umstellen)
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
      document.querySelectorAll('.dock [data-tab]').forEach(a => a.classList.toggle('on', a.dataset.tab === r.tab));
      await r.fn(...m.slice(1).map(decodeURIComponent));
      return;
    }
  }
  go('#/');
}
const EMOJI_RE = /(?:\p{Extended_Pictographic}|\p{Regional_Indicator})(?:\uFE0F|\u20E3|\u200D(?:\p{Extended_Pictographic}))*\s?/gu;
function ruhig(root) {
  // Stil „klar“: Emojis aus Überschriften, Beschriftungen, Knöpfen und Schlagworten entfernen – Inhalte (z. B. Wettersymbole) bleiben.
  if (!root || !['klar', 'modern'].includes(document.documentElement.dataset.stil)) return;
  root.querySelectorAll('h2, h3, h4, .lab, .chip, .tag, .btn, summary, .k, .day, .seg button, .ober, .menu .ic, .pill, .lw b, .item-t, label.small').forEach(el => {
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) { if (n.parentElement && n.parentElement.closest('.wx, .wx-ic, .stufe')) continue; const t = n.nodeValue.replace(EMOJI_RE, ''); if (t !== n.nodeValue) n.nodeValue = t.replace(/^\s+/, n.previousSibling ? ' ' : ''); }
  });
}
let ruhigT = 0;
/* Lange Listen eingeklappt mit Klappsymbol */
const KLAPP_AB = 5;
function klappListen(root) {
  if (!root) return;
  root.querySelectorAll('ul.list, ul.amt').forEach(ul => {
    if (ul.dataset.klapp || ul.closest('details.klapp') || ul.closest('#menue,#ki-panel,.lang-menu') || ul.id === 'busliste' || ul.classList.contains('lizenzen') || ul.classList.contains('nie-klappen')) return;
    const n = ul.querySelectorAll(':scope > li').length; ul.dataset.klapp = '1';
    const prev = ul.previousElementSibling; let titel = '';
    if (n < 3 || (n <= KLAPP_AB && !(prev && prev.tagName === 'B'))) return;
    if (prev && prev.tagName === 'B') { titel = prev.innerHTML.replace(/(^|\s)\d+\s+(?=\S)/, '$1'); prev.remove(); }
    const d = document.createElement('details'); d.className = 'klapp';
    d.innerHTML = `<summary><span class="klapp-t">${titel || L3('Liste', 'Elenco', 'List', 'Lista')}</span><span class="klapp-n">${n}</span><span class="klapp-pfeil" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></span></summary>`;
    ul.parentNode.insertBefore(d, ul); d.appendChild(ul);
  });
}
/* Karussells: am PC mit Mausrad, Ziehen und Pfeilen scrollbar */
const SCHIEB = '.mx-stapel, .mx-chips, .chips, .banner-row, .hlrow, .wx-days';
const mausGeraet = matchMedia('(hover:hover) and (pointer:fine)');
function schiebAktiv(root) {
  if (!root || !mausGeraet.matches) return;
  root.querySelectorAll(SCHIEB).forEach(el => {
    if (el.dataset.schieb) return; el.dataset.schieb = '1';
    el.addEventListener('wheel', e => {
      if (el.scrollWidth <= el.clientWidth + 2 || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      const vor = el.scrollLeft; el.scrollLeft += e.deltaY; if (el.scrollLeft !== vor) e.preventDefault();
    }, {passive: false});
    let x0 = 0, s0 = 0, zieht = false, bewegt = false;
    el.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.button !== 0) return; zieht = true; bewegt = false; x0 = e.clientX; s0 = el.scrollLeft; });
    window.addEventListener('pointermove', e => { if (!zieht) return; const dx = e.clientX - x0; if (Math.abs(dx) > 5) { bewegt = true; el.classList.add('zieht'); } if (bewegt) el.scrollLeft = s0 - dx; });
    window.addEventListener('pointerup', () => { if (!zieht) return; zieht = false; setTimeout(() => el.classList.remove('zieht'), 0); });
    el.addEventListener('click', e => { if (bewegt) { e.preventDefault(); e.stopPropagation(); bewegt = false; } }, true);
    el.addEventListener('dragstart', e => e.preventDefault());
    if (el.matches('.mx-stapel, .banner-row, .hlrow')) {
      const w = document.createElement('div'); w.className = 'schieb-wrap'; el.parentNode.insertBefore(w, el); w.appendChild(el);
      const pf = (r, d) => `<button class="schieb-pfeil ${r}" aria-label="${r === 'li' ? L3('Zurück', 'Indietro', 'Back', 'Indô') : L3('Weiter', 'Avanti', 'Next', 'Inant')}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg></button>`;
      w.insertAdjacentHTML('beforeend', pf('li', 'M15 6l-6 6 6 6') + pf('re', 'M9 6l6 6-6 6'));
      const [li, re] = w.querySelectorAll('.schieb-pfeil');
      const stand = () => { li.hidden = el.scrollLeft < 8; re.hidden = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8; };
      li.onclick = () => el.scrollBy({left: -el.clientWidth * .8, behavior: 'smooth'}); re.onclick = () => el.scrollBy({left: el.clientWidth * .8, behavior: 'smooth'});
      el.addEventListener('scroll', stand, {passive: true}); setTimeout(stand, 50); window.addEventListener('resize', stand);
    }
  });
}
let klappT = 0;
new MutationObserver(() => { if (klappT) return; klappT = requestAnimationFrame(() => { klappT = 0; klappListen($('#view')); klappListen($('#sheet')); schiebAktiv(document.body); }); }).observe(document.body, {childList: true, subtree: true});
new MutationObserver(() => { if (!['klar', 'modern'].includes(document.documentElement.dataset.stil) || ruhigT) return; ruhigT = requestAnimationFrame(() => { ruhigT = 0; ruhig($('#view')); }); })
  .observe(document.getElementById('view'), {childList: true, subtree: true});
function view(html) { const v = $('#view'); v.innerHTML = html; v.classList.remove('fade'); void v.offsetWidth; v.classList.add('fade'); try { wegweiserFuellen(); } catch (e) {} ruhig(v); }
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
    ${(b => b ? `<img class="thumb" loading="lazy" src="${esc(b.url)}" alt="">` : '')(terminBild(e))}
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
    ${schild('#/termine', L3('Heute im Tal', 'Oggi in valle', 'Today', 'Incö'), `${heute} ${L3(heute === 1 ? 'Termin' : 'Termine', heute === 1 ? 'evento' : 'eventi', heute === 1 ? 'event' : 'events', 'manif.')}`)}
    ${o ? schild('#/info', esc(o.name), `${esc(o.icon || '')} ${Math.round(o.temp)}°`) : ''}
    ${hs ? schild('#/schnee', L3('Schnee', 'Neve', 'Snow', 'Nëi'), `${Math.round(hs.HS)} cm`) : ''}
    ${lw.length ? schild('#/schnee', L3('Lawinen', 'Valanghe', 'Avalanches', 'Luvines'), `${L3('Stufe', 'grado', 'level', 'grad')} ${lmax}`, `<i class="lw-pkt s${lmax}"></i>`) : ''}`;
}

/* ================================================================== SYMBOLE (Linien, 24px) */
const IC = {
  kalender: '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  stern: '<path d="M12 3.5l2.6 5.3 5.9.9-4.2 4.1 1 5.8-5.3-2.8-5.3 2.8 1-5.8-4.2-4.1 5.9-.9z"/>',
  herz: '<path d="M12 20s-7.5-4.4-7.5-10A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 3c0 5.6-7.5 10-7.5 10z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', abo: '<path d="M4 6h11M4 12h8M4 18h6"/><path d="M17 13v8M13 17h8"/>',
  wetter: '<circle cx="9" cy="9" r="3.2"/><path d="M9 2.5v1.6M3.6 4.4l1.1 1.1M2.5 9h1.6"/><path d="M8.5 19.5h9a3.5 3.5 0 0 0 0-7 5 5 0 0 0-9.4 1.5A2.8 2.8 0 0 0 8.5 19.5z"/>',
  schnee: '<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/><path d="M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5"/>',
  kamera: '<rect x="3" y="7" width="18" height="13" rx="3"/><circle cx="12" cy="13.5" r="3.5"/><path d="M8.5 7l1.5-2.5h4L15.5 7"/>',
  strasse: '<path d="M8 3L5 21M16 3l3 18M12 4v3M12 10.5v3M12 17v3"/>', lift: '<path d="M3 5l18-2"/><path d="M12 4v5"/><rect x="7" y="9" width="10" height="9" rx="2.5"/><path d="M7 13h10"/>',
  bus: '<rect x="4.5" y="3.5" width="15" height="14" rx="3"/><path d="M4.5 11h15M8 20.5v-3M16 20.5v-3"/><circle cx="8.5" cy="14.3" r=".6"/><circle cx="15.5" cy="14.3" r=".6"/>',
  kreuz: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><path d="M12 8v8M8 12h8"/>',
  wandern: '<path d="M2.5 19.5L8.5 9l3.5 5 2.5-3.5 7 9z"/><circle cx="17.5" cy="5.5" r="2"/>', huette: '<path d="M3 11l9-7 9 7"/><path d="M5.5 9.5V20h13V9.5"/><path d="M10 20v-5.5h4V20"/>',
  regen: '<path d="M7 15.5h10a4 4 0 0 0 0-8 5.5 5.5 0 0 0-10.4 1.8A3.2 3.2 0 0 0 7 15.5z"/><path d="M8 18.5l-1 2M12 18.5l-1 2M16 18.5l-1 2"/>',
  kind: '<circle cx="12" cy="6" r="2.5"/><path d="M12 9v6M8 11.5l4-1.5 4 1.5M9.5 20.5L12 15l2.5 5.5"/>', kaese: '<path d="M3 15l11-9 7 5v8H3z"/><path d="M3 15h18"/><circle cx="9" cy="17.3" r="1"/><circle cx="15" cy="16.8" r="1.2"/>',
  karte: '<path d="M9 4L3.5 6v14L9 18l6 2 5.5-2V4L15 6z"/><path d="M9 4v14M15 6v14"/>', zeitung: '<rect x="3.5" y="4.5" width="13" height="15" rx="2"/><path d="M16.5 8.5h2.5a1.5 1.5 0 0 1 1.5 1.5v8a1.5 1.5 0 0 1-3 0M7 8.5h6M7 12h6M7 15.5h4"/>',
  pin: '<path d="M12 21s6.5-6.2 6.5-11.2a6.5 6.5 0 0 0-13 0C5.5 14.8 12 21 12 21z"/><circle cx="12" cy="9.8" r="2.3"/>', job: '<rect x="3.5" y="7" width="17" height="12.5" rx="2.5"/><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3.5 12.5h17"/>',
  gruppe: '<circle cx="9" cy="8.5" r="3"/><path d="M3.5 19.5a5.5 5.5 0 0 1 11 0"/><circle cx="17" cy="9.5" r="2.3"/><path d="M15.5 14.3a4.5 4.5 0 0 1 5 4.2"/>',
  muell: '<path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13M10 11v5.5M14 11v5.5"/>', gemeinde: '<path d="M3.5 20.5h17M5 20.5V10M19 20.5V10M3.5 10L12 4l8.5 6z"/><path d="M9 20.5v-6h6v6"/>',
  laden: '<rect x="5.5" y="3.5" width="9" height="17" rx="2"/><path d="M10.5 8l-2 4h3l-2 4M14.5 9h2.5a1.5 1.5 0 0 1 1.5 1.5V17a1.5 1.5 0 0 0 3 0v-7l-2-2"/>',
  buch: '<path d="M4 5.5A2 2 0 0 1 6 3.5h13.5v15H6a2 2 0 0 0-2 2z"/><path d="M4 20.5a2 2 0 0 1 2-2h13.5"/>', concierge: '<path d="M4 17.5h16M5.5 17.5a6.5 6.5 0 0 1 13 0M12 8.5v2.5M10 8.5h4M3 20.5h18"/>',
  zahnrad: '<circle cx="12" cy="12" r="3"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7"/>',
  pinsel: '<path d="M14.5 4.5l5 5-8 8-5-5z"/><path d="M6.5 12.5c-2 1-2.5 4.5-3 7 2.5-.5 6-1 7-3"/>', sprache: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.6 2.5 14.4 0 17M12 3.5c-2.5 2.6-2.5 14.4 0 17"/>',
  info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5M12 7.8v.2"/>', schild: '<path d="M12 3l7.5 3v5.5c0 4.5-3.2 8-7.5 9.5-4.3-1.5-7.5-5-7.5-9.5V6z"/><path d="M9 12l2.2 2.2L15.5 10"/>',
  paragraph: '<path d="M15 4.5H9.5a3 3 0 0 0 0 6H15M13 4.5v15M16.5 4.5v15"/>', pfeil: '<path d="M5 12h14M13 6l6 6-6 6"/>', zurueck: '<path d="M15 5l-7 7 7 7"/>', suche: '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.3-4.3"/>',
  regler: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>', bau: '<path d="M3 20.5h18M5 20.5V9l7-5 7 5v11.5"/><path d="M9.5 20.5V14h5v6.5"/><path d="M15.5 3.5l3 2"/>',
  beschluss: '<path d="M6 3.5h9l4 4v13H6z"/><path d="M15 3.5v4h4M9 12h7M9 15.5h7M9 8.5h3"/>', glocke: '<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
};
const ico = (k, cls = '') => `<svg class="ico ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k] || IC.info}</svg>`;
const istModern = () => document.documentElement.dataset.stil === 'modern';

/* ---- Startseite im Stil „Modern“: Begrüßung, Suche, große Bildkarten */
function gruss() {
  const h = new Date().getHours();
  return h < 11 ? L3('Guten Morgen', 'Buongiorno', 'Good morning', 'Bun dé') : h < 17 ? L3('Hallo', 'Ciao', 'Hello', 'Bun dé') : L3('Guten Abend', 'Buonasera', 'Good evening', 'Bona sëra');
}
function modernKopf() {
  const o = ((S.d.wetter || {}).orte || [])[0]; const heute = new Date();
  const hs = ((S.d.schnee || {}).stationen || []).filter(x => x.HS != null).sort((a, b) => b.HS - a.HS)[0];
  const lw = (S.d.lawinen || {}).regionen || []; const lmax = lw.length ? Math.max(...lw.map(x => x.max || 0)) : 0;
  const nHeute = (S.d.events || []).filter(e => isoDay(e._s) === isoDay(heute)).length;
  const foto = fotoErlaubt() ? fotoUrl(FOTOS.find(f => f.k === store.get('hero', 'lacrusc')) || FOTOS[0], 960) : '';
  const hl = (S.d.events || []).filter(e => !e.x && e._s >= new Date(heute.toDateString()) && e._s <= new Date(+heute + 21 * 864e5))
    .sort((a, b) => (b.hl - a.hl) || (!!b.img - !!a.img) || (a._s - b._s)).slice(0, 8).sort((a, b) => a._s - b._s);
  const schnell = [['heute', t('heute')], ['wochenende', t('wochenende')], ['k:musik', t('kat_musik')], ['k:sport', t('kat_sport')], ['k:kinder', t('kat_kinder')], ['k:kulinarik', t('kat_kulinarik')]];
  const karte = e => { const bild = terminBild(e);
    return `<article class="mx-karte" style="--c:${esc(e.c)}">${bild ? `<img loading="lazy" src="${esc(bild.url)}" alt="">${bild.symbol ? `<span class="symbol-tag">${L3('Symbolbild', 'Immagine simbolica', 'Illustrative', 'Simbolica')}</span>` : ''}` : `<div class="mx-muster">${ico(KAT_IC[(e.k || [])[0]] || 'kalender')}</div>`}
      <button class="mx-rund mx-herz ${S.fav.has(e.id) ? 'on' : ''}" aria-label="${esc(t('merken'))}" onclick="event.stopPropagation();toggleFav('${esc(e.id)}');this.classList.toggle('on')">${ico('herz')}</button>
      <a class="mx-unten" href="#/termin/${esc(e.id)}"><span class="mx-klein">${esc(wd(e._s))} ${e._s.getDate()}. ${esc(mon(e._s))}${e.ad ? '' : ' · ' + hhmm(e._s)}</span><b>${esc(titel(e))}</b>
        <span class="mx-ort">${ico('pin')}${esc(e._dorf ? dorfName(e._dorf) : e.v)}</span>
        <span class="mx-pille"><span>${L3('Details', 'Dettagli', 'Details', 'Detais')}</span><i>${ico('pfeil')}</i></span></a></article>`; };
  return `<section class="mx-kopf"><div><h1 lang="lld">Bëgnodü tla Val Badia</h1><p>${gruss()} · ${esc(wd(heute, true))}, ${heute.getDate()}. ${esc(mon(heute))}</p></div>
      ${o ? `<a class="mx-wetter" href="#/info/wetter" aria-label="${esc(t('wetter'))}"><span>${esc(o.icon || '')}</span>${Math.round(o.temp)}°</a>` : ''}</section>
    <form class="mx-suche" onsubmit="event.preventDefault();const v=this.q.value.trim();if(!v)return;if(/\?$|^(wie|was|wo|wann|wer|gibt|ist|sind|cosa|come|dove|quando|what|where|when|how|is|are)\b/i.test(v)){chatOeffnen(v);return;}S.f.q=v;S.limit=60;go('#/termine')">
      ${ico('suche')}<input name="q" type="search" placeholder="${esc(L3('Termine, Orte, Hütten suchen', 'Cerca eventi, luoghi, rifugi', 'Search events, places, huts', 'Chirí manifestaziuns, lerc'))}" value="${esc(S.f.q)}">
      <button type="button" class="mx-filterknopf" aria-label="Filter" onclick="go('#/termine')">${ico('regler')}</button></form>
    <h2 class="mx-h">${L3('Was möchtest du erleben?', 'Cosa vuoi fare?', 'What would you like to do?', 'Ci ôste pa fà?')}</h2>
    <div class="mx-chips">${schnell.map(([k, l]) => `<button class="${(k.startsWith('k:') ? S.f.kat === k.slice(2) : S.f.zeit === k) ? 'on' : ''}" onclick="mxSchnell('${k}')">${esc(l)}</button>`).join('')}</div>
    <div class="mx-stapel">
      <article class="mx-karte mx-tal">${foto ? `<img src="${esc(foto)}" alt="Sas dla Crusc" style="object-position:${(FOTOS.find(f => f.k === store.get('hero', 'lacrusc')) || FOTOS[0]).pos}">${(f => f ? `<a class="foto-credit" href="${esc(f.page)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">© ${esc(f.by)} · ${esc(f.lic)}</a>` : '')(FOTOS.find(f => f.k === store.get('hero', 'lacrusc')))}` : `<div class="mx-berg">${BERG_SVG}</div>`}
        <a class="mx-unten" href="#/info"><span class="mx-klein">Val Badia · ${L3('heute', 'oggi', 'today', 'incö')}</span><b>${L3('Heute im Tal', 'Oggi in valle', 'Today in the valley', 'Incö te val')}</b>
          <span class="mx-werte">${o ? `<span>${esc(o.icon || '')} ${Math.round(o.temp)}°</span>` : ''}${hs ? `<span>${ico('schnee')} ${Math.round(hs.HS)} cm</span>` : ''}${lw.length ? `<span><i class="stufe s${lmax}">${lmax}</i> ${L3('Lawinen', 'Valanghe', 'Avalanches', 'Luvines')}</span>` : ''}<span>${ico('kalender')} ${nHeute}</span></span>
          <span class="mx-pille"><span>${L3('Mehr sehen', 'Vedi di più', 'See more', 'Odëi de plü')}</span><i>${ico('pfeil')}</i></span></a></article>
      ${hl.map(karte).join('')}</div>`;
}
const BERG_SVG = `<svg viewBox="0 0 400 520" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <path d="M0 520V300l40-22 34-40 22-62 30-30 46-8 60-4 52 6 30 18 22 48 30 40 34 26v248z" fill="#E7D3C4"/>
  <path d="M96 176l30-30 46-8 60-4 52 6 30 18 22 48-34-10-30-26-40 8-30-14-44 10-34 20-26 38-24 4z" fill="#F6E8DC" opacity=".9"/>
  <path d="M126 146l8 120M172 138l-4 150M232 134l6 140M284 140l-6 120M314 158l10 96" stroke="#C9AE9C" stroke-width="3" opacity=".6"/>
  <path d="M0 380c60-30 120-36 200-20s150 10 200-10v170H0z" fill="#7E9A86"/>
  <path d="M0 430c80-24 150-20 230-6s120 4 170-8v104H0z" fill="#4F6B5A"/>
  <g fill="#F7F4EE"><rect x="236" y="352" width="34" height="22" rx="2"/><path d="M232 354l21-14 21 14z" fill="#B9776B"/><rect x="262" y="330" width="10" height="44"/><path d="M260 332l7-14 7 14z" fill="#B9776B"/></g>
  <path d="M20 520l14-56 14 56zM56 520l12-44 12 44zM330 520l14-60 14 60zM362 520l12-46 12 46z" fill="#2F4638"/></svg>`;
const KAT_IC = {musik: 'gruppe', sport: 'wandern', kirche: 'huette', vereine: 'gruppe', kulinarik: 'kaese', kinder: 'kind', kultur: 'buch', markt: 'kaese', theater: 'buch'};
function mxSchnell(k) {
  if (k.startsWith('k:')) { S.f.kat = S.f.kat === k.slice(2) ? '' : k.slice(2); } else { S.f.zeit = S.f.zeit === k ? 'alle' : k; }
  S.limit = 60; go('#/termine');
}

function bereicheRaster() {
  const B = [['#/termine', 'kalender', L3('Termine', 'Eventi', 'Events', 'Manifestaziuns')], ['#/info/wetter', 'wetter', t('wetter')], ['#/schnee', 'schnee', L3('Schnee & Lawinen', 'Neve & valanghe', 'Snow & avalanches', 'Nëi y luvines')],
    ['#/webcams', 'kamera', t('webcams')], ['#/info/paesse', 'strasse', t('paesse')], ['#/info/lifte', 'lift', t('lifte')], ['#/freizeit/touren', 'wandern', L3('Wandern', 'Escursioni', 'Hiking', 'Jí a pe')],
    ['#/freizeit/huetten', 'huette', L3('Hütten', 'Rifugi', 'Huts', 'Üties')], ['#/gemeinde', 'gemeinde', L3('Gemeinde', 'Comune', 'Municipality', 'Comun')], ['#/news', 'zeitung', t('news')],
    ['#/info/bus', 'bus', 'Bus'], ['#/info/notdienst', 'kreuz', L3('Notdienst', 'Farmacie', 'Pharmacy', 'Farmazies')], ['#/grosse', 'stern', t('grosse')], ['#/freizeit/familie', 'kind', L3('Familie', 'Famiglia', 'Family', 'Familia')],
    ['#/kultur', 'buch', t('kultur')], ['#/mehr', 'regler', L3('Mehr', 'Altro', 'More', 'De plü')]];
  return `<div class="bereiche">${B.map(([h, i, l]) => `<a href="${h}" class="bereich"><span class="b-ic">${ico(i)}</span><span>${esc(l)}</span></a>`).join('')}</div>`;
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
    ${cam && cam.bild ? `<a class="tile t-cam" href="#/webcams" onclick="setTimeout(()=>camGross(${ci}),300)"><img src="${esc(camBild(safeUrl(cam.bild)))}" alt="" onerror="this.style.opacity=.2">${camLive(cam) ? '<b class="live">● LIVE</b>' : ''}
      <div class="ov"><div class="lab" style="color:rgba(255,255,255,.8)">📷 Webcam</div><b>${esc(cam.name)}</b></div></a>` : ''}
    <a class="tile t-klein" href="#/termine"><span class="lab">${L3('Termine', 'Eventi', 'Events', 'Manif.')}</span><span class="big">${heute}</span><span class="sub">${L3('heute', 'oggi', 'today', 'incö')}</span></a>
    <a class="tile t-klein" href="#/info" id="t-lifte"><span class="lab">${L3('Lifte', 'Impianti', 'Lifts', 'Implanc')}</span><span class="big">…</span><span class="sub">${L3('offen', 'aperti', 'open', 'daurc')}</span></a>
    ${hsTop ? `<a class="tile t-klein" href="#/schnee"><span class="lab">❄️ ${L3('Schnee', 'Neve', 'Snow', 'Nëi')}</span><span class="big">${Math.round(hsTop.HS)}<small style="font-size:.45em">cm</small></span><span class="sub">${hsTop.d24 > 0.5 ? '+' + Math.round(hsTop.d24) + ' cm 24h' : esc(hsTop.name)}</span></a>` : ''}
    ${lw.length ? `<a class="tile t-klein" href="#/schnee"><span class="lab">${t('lawinen')}</span><span class="big"><span class="stufe s${lmax}" style="display:inline-grid;place-items:center;width:46px;height:46px;border-radius:14px;color:#fff;font-size:28px">${lmax}</span></span><span class="sub">${esc(lnam[lmax] || '')}</span></a>`
      : `<a class="tile t-klein" href="#/info"><span class="lab">${t('paesse')}</span><span class="big">${pa.length - gesperrt}/${pa.length}</span><span class="sub">${L3('ohne Sperre', 'senza chiusura', 'no closure')}</span></a>`}
  </div>`;
}
function highlights() {
  const jetzt = new Date(); const bis = new Date(+jetzt + 21 * 864e5);
  const l = S.d.events.filter(e => !e.x && e._s >= new Date(jetzt.toDateString()) && e._s <= bis)
    .sort((a, b) => (b.hl - a.hl) || (!!b.img - !!a.img) || (a._s - b._s)).slice(0, 10).sort((a, b) => a._s - b._s);
  if (l.length < 3) return '';
  return `<div class="ober">${L3('Nicht verpassen', 'Da non perdere', 'Don’t miss', 'Da no perde')}</div><h2 class="sec">✨ Highlights</h2>
  <div class="hlrow">${l.map(e => `<a class="hlc" href="#/termin/${esc(e.id)}" style="--c:${esc(e.c)}">${(b => b ? `<img loading="lazy" src="${esc(b.url)}" alt="">` : '')(terminBild(e)) || `<span class="muster">${KAT_ICON[(e.k || [])[0]] || '🏔️'}</span>`}
    <div class="dt"><small>${esc(mon(e._s))}</small><b>${e._s.getDate()}</b></div>
    <div class="ov"><div class="small" style="opacity:.85">${esc(wd(e._s))} ${e.ad ? '' : hhmm(e._s)} · ${esc(e._dorf ? dorfName(e._dorf) : e.v)}</div><h3>${esc(titel(e))}</h3></div></a>`).join('')}</div>`;
}

route(/^\/$/, () => {
  const erst = !S.d.stand ? `<div class="card" style="display:flex;gap:14px;align-items:center"><div style="font-size:34px">⏳</div><div><b>${S.lang === 'it' ? 'Primo avvio: raccolgo i dati' : S.lang === 'en' ? 'First start: collecting data' : 'Erster Start: Die App sammelt gerade alle Daten'}</b><div class="small mute">${S.lang === 'it' ? 'Ci vogliono 2–5 minuti, la pagina si aggiorna da sola.' : S.lang === 'en' ? 'This takes 2–5 minutes, the page updates itself.' : 'Das dauert 2–5 Minuten, die Seite aktualisiert sich von selbst.'}</div></div></div>` : '';
  if (!S.d.stand) setTimeout(() => laden().then(() => { if ((location.hash || '#/') === '#/') router(); }), 20000);
  const jetzt = new Date(); const naechste = S.d.events.filter(e => !e.x && (e._e || e._s) >= jetzt).slice(0, 4);
  view(`${erst}${istModern() ? modernKopf() : ''}${heuteImTal()}
    <h2 class="sec">${L3('Alle Bereiche', 'Tutte le sezioni', 'Everything', 'Dötes les seziuns')}</h2>${bereicheRaster()}
    ${bannerHtml()}${istModern() ? '' : highlights()}
    <div class="row" style="margin-top:14px"><h2 class="sec" style="margin:8px 0">${L3('Als Nächstes', 'Prossimamente', 'Coming up', 'Sún ala orela')}</h2><span class="spacer"></span><a class="btn klein" href="#/termine">${L3('Alle Termine', 'Tutti gli eventi', 'All events', 'Dötes')}</a></div>
    <div>${naechste.map(evCard).join('')}</div>${foot()}`);
  orteLaden().then(o => { const t2 = $('#t-lifte'); const l = (o || []).filter(p => p.k.includes('lift')); if (t2 && l.length) t2.querySelector('.big').textContent = `${l.filter(p => p.offen).length}/${l.length}`; else if (t2) t2.querySelector('.big').textContent = '–'; });
}, 'home');
route(/^\/termine$/, () => {
  view(`<div class="row seiten-kopf"><h2 class="sec" style="margin:8px 0">${t('nav_events')}</h2><span class="spacer"></span>
    ${STATISCH ? '' : `<a class="btn klein" href="#/einreichen/termin">＋ ${t('einreichen')}</a>`}</div>
    <div class="filterbar voll offen" id="filter"></div><div id="evlist"></div>
    <h2 class="sec">${L3('Weitere Veranstaltungskalender', 'Altri calendari', 'More event calendars', 'D’atri calëndri')}</h2>${linkListe(LINKS_KALENDER)}${foot()}`);
  renderFilter(); renderEventList();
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
function openSheet(html) { $('#sheet').classList.remove('mit-bild'); $('#sheet').innerHTML = `<div class="griff"></div><div class="top"><button class="x" onclick="history.back()" aria-label="Schließen">${ico('zurueck')}</button></div>` + html; $('#sheet').hidden = false; $('#sheet-bg').hidden = false; $('#sheet').scrollTop = 0; ruhig($('#sheet')); }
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
  const tb = terminBild(e);
  openSheet(`${tb ? `<img class="hero-img" src="${esc(tb.url)}" alt="">` : ''}<div class="pad">${bildNachweis(tb)}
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
      ${meldenLink(L3('Termin', 'Evento', 'Event'), e.id)}
    </div>
    <div id="kalwahl" class="card" hidden style="margin:-4px 0 14px">${kalenderLinks(e)}</div>
    ${g ? `<a class="banner" href="#/gross/${esc(g.id)}" style="--b:${esc(g.farbe)};min-height:0;margin:8px 0"><div class="k">${t('grosse')}</div><b>${esc(L(g.name))} →</b></a>` : ''}
    <div class="desc">${esc(e.d)}</div>
    <p class="mute small">${esc((e.src || []).join(' · '))}</p></div>
    <div class="cta-leiste"><button class="mx-rund ${S.fav.has(e.id) ? 'on' : ''}" aria-label="${esc(t('merken'))}" onclick="toggleFav('${esc(e.id)}');this.classList.toggle('on')">${ico('herz')}</button>
      <button class="btn prim cta" onclick="const k=document.getElementById('kalwahl');k.hidden=false;k.scrollIntoView({behavior:'smooth',block:'center'})">${L3('In den Kalender', 'Aggiungi al calendario', 'Add to calendar', 'Al calënder')}</button></div>`);
  $('#sheet').classList.toggle('mit-bild', !!tb);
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
const MIX_IC = {sonne: '☀️', heiter: '🌤️', wolkig: '⛅', bedeckt: '☁️', nebel: '🌫️', regen: '🌧️', schnee: '🌨️', gewitter: '⛈️'};
const mixText = k => ({sonne: L3('Sonnig', 'Soleggiato', 'Sunny', 'Soredl'), heiter: L3('Heiter', 'Poco nuvoloso', 'Mostly sunny', 'Sorëdl y ntgü'), wolkig: L3('Wolkig', 'Nuvoloso', 'Cloudy', 'Nüroles'),
  bedeckt: L3('Bedeckt', 'Coperto', 'Overcast', 'Dut curí'), nebel: L3('Nebel', 'Nebbia', 'Fog', 'Fumata'), regen: L3('Regen', 'Pioggia', 'Rain', 'Ploia'),
  schnee: L3('Schneefall', 'Neve', 'Snow', 'Nëi'), gewitter: L3('Gewitter', 'Temporale', 'Thunderstorm', 'Tonn')}[k] || k);
function wetterMixKarte() {
  const m = (S.d.wetter || {}).mix; if (!m || !(m.tage || []).length) return '';
  const qn = Object.fromEntries((m.quellen || []).map(q => [q.k, q.name]));
  const punkte = s2 => `<span class="mix-sicher s-${s2}" title="${L3('Sicherheit', 'Affidabilità', 'Confidence', 'Segurëza')}: ${s2}"><i></i><i></i><i></i></span>`;
  return `<div class="mix"><div class="mix-kopf"><div><b>${L3('Wetter-Mix', 'Meteo mix', 'Weather blend', 'Tëmp mix')}</b><span class="small mute">${esc(m.punkt)} · ${L3('aus', 'da', 'from', 'da')} ${(m.quellen || []).length} ${L3('Quellen selbst berechnet', 'fonti, calcolato dall’app', 'sources, calculated by the app', 'fontanes')}</span></div></div>
    <div class="mix-tage">${m.tage.map((d, i) => { const dd = new Date(d.datum + 'T12:00');
      return `<details class="mix-tag"${i === 0 ? ' open' : ''}><summary><span class="mix-d">${i === 0 ? L3('Heute', 'Oggi', 'Today', 'Incö') : esc(wd(dd))}<small>${dd.getDate()}.${dd.getMonth() + 1}.</small></span>
        <span class="mix-ic wx">${MIX_IC[d.kat] || ''}</span><span class="mix-t"><b>${d.max}°</b> ${d.min}°</span>
        <span class="mix-ns">${d.ns_wahrsch}%${d.schnee_cm >= 1 ? ` · ${Math.round(d.schnee_cm)} cm` : d.ns_mm >= 1 ? ` · ${d.ns_mm} mm` : ''}</span>${punkte(d.sicherheit)}</summary>
        <div class="mix-detail"><div class="small"><b>${mixText(d.kat)}</b> · ${L3('Niederschlag', 'Precipitazioni', 'Precipitation', 'Plovëta')} ${d.ns_wahrsch}% · ${L3('Sicherheit', 'Affidabilità', 'Confidence', 'Segurëza')}: ${esc({hoch: L3('hoch', 'alta', 'high', 'alta'), mittel: L3('mittel', 'media', 'medium', 'mesana'), gering: L3('gering', 'bassa', 'low', 'basa')}[d.sicherheit])}</div>
          <table class="mix-q"><tr><th>${L3('Quelle', 'Fonte', 'Source', 'Fontana')}</th><th></th><th>max</th><th>min</th><th>mm</th></tr>${Object.entries(d.quellen).map(([k, q]) => `<tr><td>${esc(qn[k] || k)}</td><td class="wx">${MIX_IC[q.kat] || ''}</td><td>${q.max}°</td><td>${q.min}°</td><td>${q.ns}</td></tr>`).join('')}</table></div></details>`; }).join('')}</div>
    <p class="small mute mix-fuss">${L3('So rechnet die App: Durchschnitt der Temperaturen (Landeswetterdienst doppelt gewichtet), Niederschlags-Wahrscheinlichkeit = Anteil der Quellen mit Niederschlag, Wetterlage nach Mehrheit. Die Punkte zeigen, wie einig sich die Quellen sind.', 'Media delle temperature (Ufficio meteo provinciale con peso doppio), probabilità = quota di fonti con precipitazioni, tempo a maggioranza.', 'Average of temperatures (provincial service weighted double), probability = share of sources with precipitation, conditions by majority.')}<br>
      ${L3('Quellen', 'Fonti', 'Sources', 'Fontanes')}: ${(m.quellen || []).map(q => `<a href="${esc(q.url)}" target="_blank" rel="noopener">${esc(q.name)}</a> (${esc(q.lizenz)})`).join(', ')}.<br>
      ${L3('Zum Vergleich', 'A confronto', 'Compare with', 'A confrunt')}: ${(m.vergleich || []).map(v => `<a href="${esc(v.url)}" target="_blank" rel="noopener">${esc(v.name)} ↗</a>`).join(' · ')}</p></div>`;
}
function wetterKarte() {
  const w = S.d.wetter || {}; const orte = w.orte || []; const o = orte[S.wxOrt] || orte[0];
  const land = w.land;
  return `${o ? `<div class="chips ort-tabs">${orte.map((x, i) => `<button class="chip ${i === S.wxOrt ? 'on' : ''}" onclick="S.wxOrt=${i};renderInfo()">${esc(x.name)}</button>`).join('')}</div>
    <div class="wx-now"><div class="t">${esc(o.icon)} ${Math.round(o.temp)}°</div><div><b>${esc(wxT(o.code, o.text))}</b><div class="small mute">${S.lang === 'en' ? 'feels like' : S.lang === 'it' ? 'percepita' : S.lang === 'en' ? 'feels like' : 'gefühlt'} ${Math.round(o.gefuehlt)}° · 💨 ${Math.round(o.wind)} km/h${o.hoehe ? ' · ' + Math.round(o.hoehe) + ' m' : ''}</div></div></div>
    <div class="wx-days">${(o.tage || []).map(d => { const dd = new Date(d.datum + 'T12:00'); return `<div class="wx-day"><div class="small mute">${esc(wd(dd))}</div><div class="i">${esc(d.icon)}</div><b>${Math.round(d.max)}°</b><span class="mute">${Math.round(d.min)}°</span>${d.schnee > 0 ? `<div class="small">❄ ${d.schnee}cm</div>` : d.regen > 0.4 ? `<div class="small">💧${Math.round(d.regen)}mm</div>` : ''}</div>`; }).join('')}</div>` : ''}
    ${land ? `<div style="margin-top:14px"><b>${esc(land.titel)}</b><p class="small" style="margin:4px 0">${esc(land.text)} ${esc(land.temperaturen)}</p><p class="small mute" style="margin:0">${esc(land.entwicklung || '')}</p><p class="small mute">Landeswetterdienst Südtirol${land.zuverlaessigkeit ? ' · ' + esc(land.zuverlaessigkeit) + ' %' : ''}</p></div>` : ''}`;
}
function paesseKarte() {
  const p = S.d.paesse || {}; const lbl = {frei: S.lang === 'it' ? 'nessuna chiusura' : S.lang === 'en' ? 'no closure reported' : 'keine Sperre gemeldet', gesperrt: S.lang === 'it' ? 'chiuso' : S.lang === 'en' ? 'closed' : 'gesperrt', hinweis: S.lang === 'it' ? 'avviso' : S.lang === 'en' ? 'notice' : 'Hinweis'};
  return `<ul class="list">${(p.paesse || []).map(x => `<li><span style="flex:1"><b>${esc(x.name.split(' / ')[0])}</b><span class="small mute"> ${esc(x.name.split(' / ').slice(1).join(' / '))}</span>${(x.meldungen || []).map(m => `<div class="small mute">${esc(m)}</div>`).join('')}</span><span class="pill ${esc(x.status)}">${esc(lbl[x.status] || x.status)}</span></li>`).join('')}</ul>
    ${(p.meldungen || []).length ? `<details style="margin-top:8px"><summary class="small">${(p.meldungen || []).length} ${S.lang === 'it' ? 'altri avvisi' : S.lang === 'en' ? 'more notices' : 'weitere Meldungen'}</summary>${p.meldungen.map(m => `<p class="small">${esc(m)}</p>`).join('')}</details>` : ''}
    <a class="btn klein" style="margin-top:8px" href="${esc(safeUrl(p.link) || 'https://verkehr.provinz.bz.it/')}" target="_blank" rel="noopener">Verkehrsmeldungen ↗</a>`;
}
function liftKarte() {
  if (!S.orte) return `<p class="mute small">…</p>`;
  const l = S.orte.filter(p => p.k.includes('lift')); const pi = S.orte.filter(p => p.k.includes('piste'));
  const offen = a => a.filter(p => p.offen === true).length;
  const zeile = p => `<li><span style="flex:1">${esc(L(p.t))}<span class="small mute"> ${esc(p._dorf ? dorfName(p._dorf) : p.dorf)}</span></span><span class="pill ${p.offen ? 'offen' : 'zu'}">${p.offen ? t('offen') : t('zu')}</span></li>`;
  return `<div class="row"><div><div class="t" style="font-family:var(--serif);font-size:30px;font-weight:800">${offen(l)}/${l.length}</div><div class="small mute">${S.lang === 'it' ? 'Impianti aperti' : S.lang === 'en' ? 'Lifts open' : 'Lifte offen'}</div></div>
    <div style="margin-left:24px"><div style="font-family:var(--serif);font-size:30px;font-weight:800">${offen(pi)}/${pi.length}</div><div class="small mute">${S.lang === 'it' ? 'Piste aperte' : S.lang === 'en' ? 'Slopes open' : 'Pisten offen'}</div></div></div>
    <details style="margin-top:8px"><summary class="small">${S.lang === 'it' ? 'Impianti' : S.lang === 'en' ? 'Lifts' : 'Lifte'}</summary><ul class="list">${l.sort((a, b) => (b.offen ? 1 : 0) - (a.offen ? 1 : 0)).map(zeile).join('')}</ul></details>
    <details><summary class="small">${S.lang === 'it' ? 'Piste' : S.lang === 'en' ? 'Slopes' : 'Pisten'}</summary><ul class="list">${pi.sort((a, b) => (b.offen ? 1 : 0) - (a.offen ? 1 : 0)).map(zeile).join('')}</ul></details>`;
}
function muellKarte() {
  const z = ((S.d.inhalte.muellkalender || {}).zonen || []);
  if (!z.length) return `<p class="mute small">${S.lang === 'it' ? 'Il comune non ha ancora inserito il calendario.' : S.lang === 'en' ? 'The municipality has not entered its waste calendar yet.' : 'Die Gemeinde hat den Müllkalender noch nicht eingetragen.'}</p>`;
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
  if (!filled.length) return `<p class="mute small">${S.lang === 'it' ? 'Orari non ancora inseriti.' : S.lang === 'en' ? 'Opening hours not entered yet (admin → content).' : 'Öffnungszeiten noch nicht eingetragen (Verwaltung → Inhalte).'}</p>`;
  return filled.map(x => `<div style="margin:8px 0"><b>${esc(x.name)}</b>
    ${x.amt && x.amt.zeiten ? `<div class="small">🏛️ ${esc(x.amt.zeiten)} ${x.amt.tel ? `· <a href="tel:${esc(x.amt.tel)}">${esc(x.amt.tel)}</a>` : ''}</div>` : ''}
    ${x.recyclinghof && x.recyclinghof.zeiten ? `<div class="small">♻️ ${esc(x.recyclinghof.zeiten)} ${esc(x.recyclinghof.adresse || '')}</div>` : ''}</div>`).join('');
}
function notdienstKarte() {
  const n = S.d.notdienst || {}; const nr = S.d.inhalte.notrufnummern || [];
  return `<div class="row">${nr.map(x => `<a class="btn ${x.nummer === '112' ? 'prim' : ''}" href="tel:${esc(x.nummer)}">📞 ${esc(x.nummer)} <span class="small" style="font-weight:500">${esc(L(x.name))}</span></a>`).join('')}</div>
    ${(n.text || []).length ? `<div style="margin-top:12px"><b>${S.lang === 'it' ? 'Medici e farmacie di turno' : S.lang === 'en' ? 'Doctors & pharmacies on duty' : 'Diensthabende Ärzte & Apotheken'}</b>${n.text.map(l => `<div class="small">${esc(l)}</div>`).join('')}
    <div class="small mute">La Usc di Ladins${n.datum ? ' · ' + esc(n.datum) : ''} ${safeUrl(n.quelle) ? `· <a href="${esc(n.quelle)}" target="_blank" rel="noopener">Quelle ↗</a>` : ''}</div></div>` : `<p class="small" style="margin-top:12px">${L3('Diensthabende Ärzte und Apotheken im Gadertal:', 'Medici e farmacie di turno in Val Badia:', 'Doctors and pharmacies on duty in Val Badia:', 'Dotri y apotmarkes de turn:')} <a href="https://www.lausc.it/manifestazions-y-evenc" target="_blank" rel="noopener">La Usc di Ladins ↗</a></p>`}`;
}
function ladenKarte() {
  const l = S.d.laden || []; const park = (S.orte || []).filter(p => p.k.includes('parken')).concat((S.d.inhalte.parkplaetze || []).map(p => ({t: {de: p.name}, dorf: p.dorf, gps: p.gps})));
  const map = g => g && g[0] ? `https://www.google.com/maps/search/?api=1&query=${g[0]},${g[1]}` : '';
  return `<b>🔌 ${l.length} ${S.lang === 'it' ? 'stazioni di ricarica' : S.lang === 'en' ? 'charging stations' : 'Ladestationen'}</b><ul class="list">${l.map(s => `<li><span style="flex:1">${esc(s.adr || s.name)}<span class="small mute"> ${esc(s.ort)} · ${esc(s.anbieter)}${s.plaetze ? ' · ' + esc(s.plaetze) + ' ⚡' : ''}</span></span>${s.aktiv ? '' : '<span class="pill zu">✕</span>'}${map(s.gps) ? `<a class="btn klein" href="${esc(map(s.gps))}" target="_blank" rel="noopener" aria-label="${L3('Navigation starten', 'Avvia navigazione', 'Start navigation', 'Navigaziun')}">${ico('pin')}</a>` : ''}</li>`).join('')}</ul>
    ${park.length ? `<b style="display:block;margin-top:10px">🅿️ ${S.lang === 'it' ? 'Parcheggi' : S.lang === 'en' ? 'Parking' : 'Parkplätze'}</b><ul class="list">${park.slice(0, 40).map(p => `<li><span style="flex:1">${esc(L(p.t))}<span class="small mute"> ${esc(p.dorf || '')}</span></span>${map(p.gps) ? `<a class="btn klein" href="${esc(map(p.gps))}" target="_blank" rel="noopener" aria-label="${L3('Navigation starten', 'Avvia navigazione', 'Start navigation', 'Navigaziun')}">${ico('pin')}</a>` : ''}</li>`).join('')}</ul>` : ''}`;
}
async function busLaden() {
  if (STATISCH) { const el = $('#busliste'); if (el) el.innerHTML = `<li class="mute">${S.lang === 'it' ? 'Orari in tempo reale su südtirolmobil:' : S.lang === 'en' ? 'Live departures directly at südtirolmobil:' : 'Live-Abfahrten direkt bei südtirolmobil:'}</li>`; return; }
  const halt = store.get('bushalt', (S.d.bus_halte || [])[0]); const el = $('#busliste'); if (!el || !halt) return;
  el.innerHTML = '<li class="mute">…</li>';
  try {
    const r = await fetch('api/bus?halt=' + encodeURIComponent(halt)); const deps = await r.json();
    if (!r.ok) throw new Error(deps.fehler);
    el.innerHTML = deps.length ? deps.slice(0, 10).map(d => `<li><span class="lin">${esc(d.linie)}</span><span style="flex:1">${esc(d.richtung)}<span class="small mute">${d.steig ? ' · ' + esc(d.steig) : ''}</span></span><span class="zeit">${esc(d.zeit)}${d.echtzeit ? ' <span class="rt">● live</span>' : ''}</span></li>`).join('')
      : `<li class="mute">${S.lang === 'it' ? 'Nessuna partenza nelle prossime ore.' : S.lang === 'en' ? 'No departures soon.' : 'Keine Abfahrten in nächster Zeit.'}</li>`;
  } catch (e) { el.innerHTML = `<li class="mute">${navigator.onLine ? 'Fahrplan gerade nicht erreichbar.' : t('offline')}</li>`; }
}
function renderInfo() {
  const halte = S.d.bus_halte || []; const halt = store.get('bushalt', halte[0]);
  const ms = (S.d.mitteilungen || []);
  const cams = (S.d.webcams || []);
  view(`${ms.length ? `<h2 class="sec">${t('mitteilungen')}</h2>${ms.slice(0, 6).map(m => `<div class="mitteilung ${m.art === 'warnung' ? 'warnung' : ''}"><b>${m.art === 'warnung' ? '⚠️' : '📢'} ${esc(m.titel)}</b><span class="small mute">${esc(m.gemeinde || '')} · ${esc((m.am || '').slice(0, 10))}</span><div>${esc(m.text)}</div></div>`).join('')}` : ''}
  <div class="grid" style="margin-top:14px;grid-template-columns:repeat(auto-fill,minmax(320px,1fr))">
    <div class="card" style="grid-column:1/-1"><h3>⛅ ${t('wetter')}</h3>${wetterMixKarte()}${wetterKarte()}</div>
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
const INFO_TEILE = ['wetter', 'lawinen', 'paesse', 'lifte', 'bus', 'notdienst', 'muell', 'gemeinden', 'laden'];
route(/^\/info(?:\/(\w+))?$/, teil => {
  renderInfo();
  const i = INFO_TEILE.indexOf(teil); if (i < 0) return;
  const k = document.querySelectorAll('#view .grid > .card')[i]; if (!k) return;
  k.classList.add('ziel'); setTimeout(() => k.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start'}), 60);
}, 'info');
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
  const fmtZeit = s => { const d = new Date(s); return isNaN(d) ? '' : d.toLocaleString(S.lang === 'en' ? 'en-GB' : S.lang === 'it' ? 'it-IT' : S.lang === 'en' ? 'en-GB' : 'de-DE', {weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit'}); };
  view(`<div class="ober">${L3('Schnee & Lawinen', 'Neve & valanghe', 'Snow & avalanches', 'Nëi y luvines')}</div>
  <h2 class="sec">❄️ ${L3('Schneelage im Gadertal', 'Situazione neve in Val Badia', 'Snow in Val Badia', 'Nëi te Val Badia')}</h2>
  <div class="snow-kpi">
    <div class="tile k-hs"><span class="lab">${L3('Schneehöhe', 'Altezza neve', 'Snow depth', 'Altëza dla nëi')}${ref ? ' · ' + esc(ref.name) : ''}</span><span class="big">${ref ? Math.round(ref.HS) : '–'}<small>cm</small></span><span class="sub">${ref ? esc(ref.hoehe + ' m · ' + L3('gemessen', 'misurata', 'measured', 'mesurada')) : ''}</span></div>
    <div class="tile"><span class="lab">${L3('Neuschnee 24 h', 'Neve fresca 24 h', 'New snow 24 h', 'Nëi nöia 24 h')}</span><span class="big">${neu('d24') == null ? '–' : Math.round(neu('d24'))}<small>cm</small></span></div>
    <div class="tile"><span class="lab">48 h / 72 h</span><span class="big sm">${neu('d48') == null ? '–' : Math.round(neu('d48'))} / ${neu('d72') == null ? '–' : Math.round(neu('d72'))}<small>cm</small></span></div>
    <div class="tile"><span class="lab">${L3('7 Tage', '7 giorni', '7 days', '7 dis')}</span><span class="big sm">${neu('d7') == null ? '–' : Math.round(neu('d7'))}<small>cm</small></span></div>
    <div class="tile k-saison"><span class="lab">${L3('Neuschnee Saison', 'Neve fresca stagione', 'Season snowfall', 'Nëi dla sajun')}</span><span class="big">${ref && ref.saison_neu != null ? ref.saison_neu : (v ? v.saison_modell : '–')}<small>cm</small></span><span class="sub">${L3('seit', 'dal', 'since', 'dal')} ${esc((sn.saisonstart || '').split('-').reverse().join('.'))}${ref && ref.saison_max ? ' · max ' + Math.round(ref.saison_max) + ' cm' : ''}</span></div>
    <div class="tile"><span class="lab">${L3('Letzter Schneefall', 'Ultima nevicata', 'Last snowfall', 'Ultima nevada')}</span><span class="big sm">${ref && ref.letzter_schnee ? esc(new Date(ref.letzter_schnee + 'T12:00').toLocaleDateString(S.lang === 'en' ? 'en-GB' : S.lang === 'it' ? 'it-IT' : S.lang === 'en' ? 'en-GB' : 'de-DE', {day: 'numeric', month: 'short'})) : '–'}</span></div>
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
      ${(regAkt.probleme || []).length ? `<h4>${L3('Lawinenprobleme', 'Problemi valanghivi', 'Avalanche problems', 'Problems de luvines')}</h4><div class="probs">${regAkt.probleme.map(p => `<div class="prob">${kompass(p.aspekte)}<div><b>${esc(probName(p.typ))}</b>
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
const camBild = u => !u || !erlaubt('extern') ? '' : u + (u.includes('?') ? '&' : '?') + '_vb=' + Math.floor(Date.now() / 300000);
const WC_TABS = ['Corvara', 'Colfosco', 'La Villa', 'San Cassiano', 'Badia', 'La Val', 'Betriebe', 'Weitere'];
const camLive = c => /^https:\/\/(webtv\.feratel\.com\/webtv\/|www\.whatsupcams\.com\/wgt\/|www\.foto-webcam\.eu\/webcam\/)/.test(c.stream || '');
function camKachel(c, i) {
  if (!c.bild) return `<a class="cam-link" href="${esc(safeUrl(c.link || c.stream))}" target="_blank" rel="noopener"><span class="m-ic">${ico('kamera')}</span><span><b>${esc(c.name)}</b><small>${esc(c.dorf || c.gruppe || '')} · ${L3('beim Betreiber öffnen', 'apri dal gestore', 'open at operator', 'davrí')} ↗</small></span></a>`;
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
  if ((S.d.webcams || []).every(c => !c.bild)) {
    const alle = S.d.webcams || [];
    view(`<h2 class="sec">${t('webcams')}</h2><p class="small mute">${L3('Die Webcam-Bilder gehören den Betreibern. Die App zeigt sie deshalb nicht selbst, sondern verlinkt direkt dorthin.', 'Le immagini appartengono ai gestori: l’app rimanda direttamente a loro.', 'Webcam images belong to their operators, so the app links to them instead of showing them.', 'Les imajes é di gestus.')}</p>
      ${linkListe([['Alta Badia – Webcams', 'https://www.altabadia.org/de/webcams-alta-badia-livecam', 'Corvara, Colfosch, La Ila, San Ciascian, Badia, La Val'], ['foto-webcam.eu', 'https://www.foto-webcam.eu', L3('Archiv und Zeitraffer', 'archivio e timelapse', 'archive and timelapse')]])}
      ${alle.length ? `<h2 class="sec">${L3('Weitere Webcams (Open Data Hub)', 'Altre webcam (Open Data Hub)', 'More webcams (Open Data Hub)')}</h2><div class="cams-links">${alle.map((c, i) => camKachel(c, i)).join('')}</div>` : ''}${foot()}`); return; }
  if (!erlaubt('extern')) { view(`<h2 class="sec">${t('webcams')}</h2>${externHinweis(L3('Die Webcam-Bilder kommen direkt von den Betreibern (z. B. feratel, Foto-Webcam).', 'Le immagini arrivano dai gestori delle webcam.', 'Webcam images come directly from their operators.'))}${foot()}`); return; }
  const alle = camListe(); const tab = store.get('camTab', 'Alle');
  const gruppe = c => c.gruppe === 'Alta Badia' ? c.dorf : (c.gruppe || 'Weitere');
  const tabs = ['Alle', ...WC_TABS.filter(x => alle.some(c => gruppe(c) === x))];
  const liste = alle.filter(c => tab === 'Alle' || gruppe(c) === tab);
  view(`<div class="row"><h2 class="sec">📷 ${t('webcams')} <small>${alle.length}</small></h2><span class="spacer"></span><button class="btn klein" onclick="router()">↻</button></div>
    <div class="chips">${tabs.map(x => `<button class="chip ${tab === x ? 'on' : ''}" onclick="store.set('camTab','${x}');router()">${esc(x)}</button>`).join('')}</div>
    <div class="cams">${liste.map(c => camKachel(c, c._i)).join('') || '<p class="mute">—</p>'}</div>
    <p class="small mute">${S.lang === 'it' ? 'Le immagini si aggiornano ogni 5 minuti.' : S.lang === 'en' ? 'Images refresh every 5 minutes · Source: altabadia.org, Open Data Hub' : 'Bilder aktualisieren sich alle 5 Minuten · Quelle: altabadia.org, Open Data Hub'}</p>${foot()}`);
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
  return `<div class="card poi" onclick="go('#/ort/${esc(p.id)}')">${extUrl(p.img) ? `<img loading="lazy" src="${esc(p.img)}" alt="">` : ''}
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
    el.innerHTML = `<div class="grid" style="margin-top:12px">${fix.map(x => `<div class="card"><h3>${esc(x.name)}</h3><div class="small mute">${esc(x.dorf || '')}</div><p class="small">${esc(x.text || '')}</p>${x.zeiten ? `<div class="small">🕒 ${esc(x.zeiten)}</div>` : ''}</div>`).join('')}${by('hofladen').map(poiCard).join('') || (fix.length ? '' : `<p class="mute">${S.lang === 'it' ? 'Ancora nessun negozio inserito.' : S.lang === 'en' ? 'No farm shops listed yet – businesses can apply via “Submit”.' : 'Noch keine Hofläden eingetragen – Betriebe können sich über „Eintragen“ melden.'}</p>`)}</div>`;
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
    <a class="btn" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(tp.name + ', ' + tp.dorf + ', Südtirol')}">🗺️ ${S.lang === 'it' ? 'Mappa' : S.lang === 'en' ? 'On the map' : 'Auf der Karte'}</a>
    ${passend.length ? `<h3 style="margin-top:14px">${S.lang === 'it' ? 'Percorsi con mappa e GPX' : S.lang === 'en' ? 'Matching tours with map & GPX' : 'Passende Touren mit Karte & GPX'}</h3>${passend.map(poiCard).join('')}` : ''}</div>`);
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
  if (!erlaubt('extern')) { el.innerHTML = externHinweis(L3('Die Karte kommt von OpenStreetMap.', 'La mappa proviene da OpenStreetMap.', 'The map comes from OpenStreetMap.')); return; }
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
  openSheet(`${extUrl(p.img) ? `<img class="hero-img" src="${esc(p.img)}" alt="">` : ''}<div class="pad">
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
  if (!n.length) { view(`${ms.length ? `<h2 class="sec">${t('mitteilungen')}</h2>${ms.map(m => `<div class="mitteilung ${m.art === 'warnung' ? 'warnung' : ''}"><b>${esc(m.titel)}</b><span class="small mute">${esc(m.gemeinde || '')} · ${esc((m.am || '').slice(0, 10))}</span><div>${esc(m.text)}</div></div>`).join('')}` : ''}
    <h2 class="sec">${t('news')}</h2><p class="small mute">${L3('Nachrichten aus dem Tal liest du direkt bei den Redaktionen:', 'Le notizie dalla valle direttamente dalle redazioni:', 'Read valley news directly at the newsrooms:', 'Les novitês dla val dales redaziuns:')}</p>
    ${linkListe(LINKS_NEWS)}<h2 class="sec">${L3('Gemeinden', 'Comuni', 'Municipalities', 'Comuns')}</h2>${linkListe(((S.d.gemeindeseiten || {}).gemeinden || []).map(g => [S.lang === 'de' || S.lang === 'en' ? g.name_de : g.name, g.news_url || g.web]))}${foot()}`); return; }
  const quellen = [...new Set(n.map(x => x.src).filter(Boolean))].slice(0, 12);
  const liste = n.filter(x => !S.newsSrc || x.src === S.newsSrc);
  const dt = d => { if (!d) return ''; const x = new Date(d); return isNaN(x) ? '' : x.toLocaleDateString(LOC(), {day: 'numeric', month: 'short'}); };
  view(`${ms.length ? `<h2 class="sec">${t('mitteilungen')}</h2>${ms.map(m => `<div class="mitteilung ${m.art === 'warnung' ? 'warnung' : ''}"><b>${m.art === 'warnung' ? '⚠️' : '📢'} ${esc(m.titel)}</b><span class="small mute">${esc(m.gemeinde || '')} · ${esc((m.am || '').slice(0, 10))}</span><div>${esc(m.text)}</div></div>`).join('')}` : ''}
    <h2 class="sec">${t('news')}</h2><div class="chips">${quellen.map(q => `<button class="chip ${S.newsSrc === q ? 'on' : ''}" onclick="S.newsSrc=S.newsSrc==='${esc(q).replace(/'/g, '')}'?'':'${esc(q).replace(/'/g, '')}';router()">${esc(q)}</button>`).join('')}</div>
    <div class="card" style="padding:4px 16px">${liste.map(x => `<a class="news" href="${esc(safeUrl(x.u))}" target="_blank" rel="noopener">${extUrl(x.img) ? `<img loading="lazy" src="${esc(x.img)}" alt="">` : ''}<div><div class="src">${esc(x.src)} <span class="mute" style="font-weight:500">${esc(dt(x.d))}</span>${x.l === 'ladin' ? ' · Ladin' : ''}</div><h3>${esc(x.t)}</h3>${x.sn ? `<div class="small mute">${esc(x.sn.slice(0, 160))}</div>` : ''}</div></a>`).join('') || '<p class="mute">—</p>'}</div>${foot()}`);
}, 'news');

/* ================================================================== GEMEINDE & AMTSTAFEL */
const RUBRIKEN = [['bau', 'bau', L3 => L3('Baugenehmigungen', 'Permessi di costruire', 'Building permits', 'Permisc de fabrica')], ['raumplanung', 'karte', L3 => L3('Raumplanung', 'Pianificazione', 'Planning', 'Planificaziun')],
  ['beschluesse', 'beschluss', L3 => L3('Beschlüsse', 'Delibere', 'Decisions', 'Deliberaziuns')], ['anordnungen', 'glocke', L3 => L3('Anordnungen', 'Ordinanze', 'Orders', 'Ordinanzes')],
  ['dekrete', 'beschluss', L3 => L3('Dekrete', 'Decreti', 'Decrees', 'Decrec')], ['entscheide', 'beschluss', L3 => L3('Entscheide', 'Determinazioni', 'Determinations', 'Determinaziuns')],
  ['stellen', 'job', L3 => L3('Freie Stellen', 'Concorsi', 'Vacancies', 'Posć liberi')], ['andere', 'zeitung', L3 => L3('Kundmachungen', 'Avvisi', 'Notices', 'Avisc')]];
route(/^\/gemeinde(?:\/(\d+))?(?:\/(\w+))?$/, (gi, rub) => {
  if (gi === 'undefined') gi = ''; if (!rub || rub === 'undefined') rub = '';
  const G = (S.d.gemeindeseiten || {}).gemeinden || [];
  if ((S.d.gemeindeseiten || {}).nur_links || G.every(g => !(g.amtstafel || []).length && !(g.news || []).length)) {
    const GL = G.length ? G : [];
    view(`<h2 class="sec">${L3('Gemeinde & Amtstafel', 'Comune e albo pretorio', 'Municipality & notice board', 'Comun y tofla ofiziala')}</h2>
      <p class="small mute">${L3('Amtstafel, Baukonzessionen, Beschlüsse und Mitteilungen findest du direkt auf den offiziellen Seiten der Gemeinden. Die App übernimmt diese Inhalte bewusst nicht, weil sie personenbezogene Daten enthalten können.', 'Albo pretorio, permessi, delibere e avvisi si trovano direttamente sui siti ufficiali dei Comuni. L’app non li riprende perché possono contenere dati personali.', 'Notice boards, building permits, decisions and announcements are on the official municipal websites. The app deliberately does not copy them because they may contain personal data.', 'La tofla ofiziala y les novitês é sön i sic ofizai di Comuns.')}</p>
      <div class="gem-links">${GL.map(g => `<div class="card"><h3>${esc(S.lang === 'de' || S.lang === 'en' ? g.name_de : g.name)}</h3>${linkListe([[L3('Amtstafel', 'Albo pretorio', 'Notice board', 'Tofla ofiziala'), g.amtstafel_url || g.web, L3('Baukonzessionen, Beschlüsse, Kundmachungen', 'permessi, delibere, avvisi', 'permits, decisions, notices')], ...(g.news_url && g.news_url !== g.web ? [[L3('Neuigkeiten', 'Notizie', 'News', 'Novitês'), g.news_url]] : []), [L3('Gemeinde-Webseite', 'Sito del Comune', 'Website', 'Sit dl Comun'), g.web]])}</div>`).join('')}</div>${foot()}`);
    return;
  }
  if (!G.length) { view(`<h2 class="sec">${L3('Gemeinde & Amtstafel', 'Comune e albo', 'Municipality & notices', 'Comun y tofla')}</h2><div class="empty">${L3('Die Amtstafeln werden beim nächsten Sammeln geladen.', 'Gli albi verranno caricati alla prossima raccolta.', 'Notice boards will load with the next update.')}</div>${foot()}`); return; }
  const i = Math.min(+(gi || store.get('gemeindeWahl', 0)) || 0, G.length - 1); store.set('gemeindeWahl', i); const g = G[i];
  const neu = x => (Date.now() - new Date(x.von + 'T00:00')) < 4 * 864e5;
  const alle = g.amtstafel || []; const liste = rub ? alle.filter(x => x.rubrik === rub) : alle;
  const zahl = k => alle.filter(x => x.rubrik === k).length;
  const fmt = d => d ? new Date(d + 'T12:00').toLocaleDateString(LOC(), {day: 'numeric', month: 'short'}) : '';
  const eintrag = x => { const r = RUBRIKEN.find(r => r[0] === x.rubrik) || RUBRIKEN[7];
    return `<a class="amt" href="${esc(safeUrl(x.url))}" target="_blank" rel="noopener"><span class="amt-ic r-${esc(x.rubrik)}">${ico(r[1])}</span><span class="amt-t"><span class="amt-meta">${esc(r[2](L3))}${x.nr && !/^0\//.test(x.nr) ? ' · Nr. ' + esc(x.nr) : ''}${x.gremium ? ' · ' + esc(x.gremium) : ''}${neu(x) ? `<em>${L3('neu', 'nuovo', 'new', 'nü')}</em>` : ''}</span>
      <b>${esc(x.titel)}</b><span class="amt-meta">${L3('veröffentlicht', 'pubblicato', 'published', 'publiché')} ${esc(fmt(x.von))}${x.bis ? ' · ' + L3('bis', 'fino al', 'until', 'cina') + ' ' + esc(fmt(x.bis)) : ''}</span></span>${ico('pfeil', 'amt-pf')}</a>`; };
  const bau = alle.filter(x => x.rubrik === 'bau');
  view(`<h2 class="sec">${L3('Gemeinde & Amtstafel', 'Comune e albo pretorio', 'Municipality & notice board', 'Comun y tofla ofiziala')}</h2>
    <div class="mx-chips seg-gem">${G.map((x, k) => `<button class="${k === i ? 'on' : ''}" onclick="go('#/gemeinde/${k}')">${esc(S.lang === 'de' || S.lang === 'en' ? x.name_de : x.name)}</button>`).join('')}</div>
    <div class="gem-kopf"><div><span class="mx-klein">${L3('Gemeinde', 'Comune', 'Municipality', 'Comun')}</span><h3>${esc(S.lang === 'de' ? g.name_de : g.name)}</h3></div>
      <div class="gem-zahlen"><span><b>${alle.length}</b>${L3('Aushänge', 'atti', 'notices', 'ac')}</span><span><b>${alle.filter(neu).length}</b>${L3('neu', 'nuovi', 'new', 'nü')}</span><span><b>${bau.length}</b>${L3('Bau', 'Edilizia', 'Building', 'Fabrica')}</span></div>
      <a class="mx-pille dunkel" href="${esc(g.web)}" target="_blank" rel="noopener"><span>${L3('Gemeinde-Webseite', 'Sito del Comune', 'Website', 'Sit dl Comun')}</span><i>${ico('pfeil')}</i></a></div>
    <div class="mx-chips">${[['', L3('Alle', 'Tutti', 'All', 'Dötes')], ...RUBRIKEN.filter(r => zahl(r[0])).map(r => [r[0], r[2](L3) + ' ' + zahl(r[0])])].map(([k, l]) => `<button class="${(rub || '') === k ? 'on' : ''}" onclick="go('#/gemeinde/${i}${k ? '/' + k : ''}')">${esc(l)}</button>`).join('')}</div>
    ${g.fehler ? `<p class="hinweis">${L3('Die Amtstafel dieser Gemeinde war beim letzten Sammeln nicht erreichbar.', 'Albo non raggiungibile all’ultimo aggiornamento.', 'Notice board was unreachable at the last update.')}</p>` : ''}
    <div class="amt-liste">${liste.length ? liste.map(eintrag).join('') : `<div class="empty">${L3('Zurzeit keine Aushänge in dieser Rubrik.', 'Nessun atto in questa sezione.', 'No notices in this section right now.')}</div>`}</div>
    ${(g.news || []).length && !rub ? `<h2 class="sec">${L3('Neuigkeiten der Gemeinde', 'Notizie del Comune', 'Municipal news', 'Novitês dl Comun')}</h2><div class="amt-liste">${g.news.map(n => `<a class="amt" href="${esc(safeUrl(n.url))}" target="_blank" rel="noopener"><span class="amt-ic">${ico('zeitung')}</span><span class="amt-t"><span class="amt-meta">${esc(fmt(n.datum))}</span><b>${esc(n.titel)}</b>${n.text ? `<span class="amt-meta">${esc(n.text)}</span>` : ''}</span>${ico('pfeil', 'amt-pf')}</a>`).join('')}</div>` : ''}
    <p class="small mute" style="margin-top:16px">${L3('Quelle: digitale Amtstafel der Gemeinde (Gem2Go Südtirol / Südtiroler Gemeindenverband). Die App zeigt nur Titel, Datum und den Link zum amtlichen Dokument und nur während der Veröffentlichungsfrist. Rechtlich gilt ausschließlich das Dokument auf der Amtstafel.', 'Fonte: albo pretorio digitale del Comune. Fa fede solo il documento pubblicato all’albo.', 'Source: the municipality’s digital notice board. Only the official document is legally binding.')}</p>${foot()}`);
}, 'mehr');

/* ================================================================== EINWILLIGUNG & RECHTLICHES */
const ZUST_V = 1;
const zust = () => { const z = store.get('zustimmung', null); return z && z.v === ZUST_V ? z : null; };
const erlaubt = k => !(window.VB_VORSCHAU && k === 'extern') && !!(zust() || {})[k];   // Vorschau: keine externen Inhalte möglich
const fotoErlaubt = () => erlaubt('extern');
const extUrl = u => erlaubt('extern') ? safeUrl(u) : '';
function externHinweis(was) {
  return `<div class="extern-hinweis">${ico('schild')}<div><b>${L3('Externer Inhalt', 'Contenuto esterno', 'External content', 'Cuntignü ester')}</b><p>${esc(was)} ${L3('Beim Laden wird deine IP-Adresse an den Anbieter übertragen.', 'Caricandolo, il tuo indirizzo IP viene trasmesso al fornitore.', 'Loading it sends your IP address to the provider.')}</p>
    <button class="btn prim" onclick="zustimmungSetzen(Object.assign({}, zust() || {}, {extern: true}))">${L3('Externe Inhalte erlauben', 'Consenti contenuti esterni', 'Allow external content', 'Lascé ite cuntignüs esterns')}</button></div></div>`;
}
function zustimmungSetzen(z) {
  const alt = zust() || {};
  store.set('zustimmung', {v: ZUST_V, extern: !!z.extern, ki: !!z.ki, push: !!z.push, am: new Date().toISOString()});
  if (alt.ki && !z.ki) { store.set('groqkey', ''); store.set('claudekey', ''); store.set('kianbieter', 'gratis'); }
  const d = $('#zust'); if (d) d.remove(); document.documentElement.classList.remove('zust-offen');
  designAnwenden(); router();
}
function zustimmungZeigen() {
  const z = zust() || {extern: false, ki: false, push: false};
  let d = $('#zust'); if (!d) { d = document.createElement('div'); d.id = 'zust'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-labelledby', 'zust-t'); document.body.appendChild(d); }
  const zeile = (k, titel, text, fest) => `<label class="schalter"><span><b>${titel}</b><span class="small mute">${text}</span></span><input type="checkbox" name="${k}" ${fest ? 'checked disabled' : z[k] ? 'checked' : ''}><i></i></label>`;
  d.innerHTML = `<div class="zust-box"><h2 id="zust-t">${L3('Deine Privatsphäre', 'La tua privacy', 'Your privacy', 'Tia privacy')}</h2>
    <p>${L3('Diese App setzt keine Cookies und hat kein Tracking. Einstellungen und gemerkte Termine bleiben nur auf deinem Gerät. Manche Funktionen laden Inhalte von anderen Anbietern – dabei wird deine IP-Adresse übertragen. Du entscheidest selbst:', 'Questa app non usa cookie né tracciamento. Alcune funzioni caricano contenuti da altri fornitori: decidi tu.', 'This app uses no cookies and no tracking. Some features load content from other providers – you decide:')}</p>
    <form onsubmit="event.preventDefault();zustimmungSetzen({extern:this.extern.checked,ki:this.ki.checked,push:this.push.checked})">
      ${zeile('notwendig', L3('Notwendig', 'Necessario', 'Necessary', 'Necessar'), L3('Lokale Speicherung von Sprache, Design und gemerkten Terminen', 'Lingua, design e preferiti salvati sul dispositivo', 'Language, design and saved events on this device'), true)}
      ${zeile('extern', L3('Externe Inhalte', 'Contenuti esterni', 'External content', 'Cuntignüs esterns'), L3('Fotos, Webcams, Karten (OpenStreetMap), Bilder der Veranstalter, Wikipedia für den Assistenten', 'Foto, webcam, mappe, immagini, Wikipedia', 'Photos, webcams, maps, images, Wikipedia'))}
      ${zeile('ki', L3('Gratis-KI (optional)', 'IA gratuita (opzionale)', 'Free AI (optional)', 'IA de bant (opzionala)'), L3('Nur wenn du einen Groq-Schlüssel einträgst: Fragen gehen an Groq (USA). Ohne Schlüssel arbeitet der Assistent nur mit den App-Daten.', 'Solo con una chiave Groq: le domande vanno a Groq (USA).', 'Only with a Groq key: questions go to Groq (USA).'))}
      ${zeile('push', L3('Benachrichtigungen', 'Notifiche', 'Notifications', 'Notifiches'), L3('„Mein Tag“ und Pässe-Warnung über den Push-Dienst von Apple/Google', 'tramite il servizio push di Apple/Google', 'via Apple/Google push services'))}
      <div class="zust-knoepfe"><button type="button" class="btn" onclick="zustimmungSetzen({extern:false,ki:false,push:false})">${L3('Nur notwendige', 'Solo necessari', 'Necessary only', 'Ma necessars')}</button>
        <button type="submit" class="btn">${L3('Auswahl speichern', 'Salva selezione', 'Save selection', 'Salvé la tlernüda')}</button>
        <button type="button" class="btn prim" onclick="zustimmungSetzen({extern:true,ki:true,push:true})">${L3('Alle erlauben', 'Consenti tutti', 'Allow all', 'Lascé ite dut')}</button></div></form>
    <p class="small mute"><a href="#/datenschutz" onclick="$('#zust').classList.add('zu')">${L3('Datenschutzerklärung', 'Informativa privacy', 'Privacy policy', 'Informativa privacy')}</a> · <a href="#/impressum" onclick="$('#zust').classList.add('zu')">${L3('Impressum', 'Note legali', 'Legal notice', 'Notes legales')}</a> · ${L3('Jederzeit änderbar im Menü unter „Datenschutz-Einstellungen“.', 'Modificabile in ogni momento dal menu.', 'Change any time in the menu.')}</p></div>`;
  d.classList.remove('zu'); document.documentElement.classList.add('zust-offen');
  setTimeout(() => { const b = d.querySelector('.btn.prim'); if (b) b.focus(); }, 50);
}
window.addEventListener('hashchange', () => { const d = $('#zust'); if (d && d.classList.contains('zu') && !/^#\/(datenschutz|impressum|nutzung)/.test(location.hash)) d.classList.remove('zu'); });

/* Rechtssicher: Inhalte Dritter nur verlinken; Meldeweg für Nutzerbeiträge (Art. 16 DSA) */
function meldenLink(was, id) {
  const b = (S.d.inhalte || {}).betreiber || {}; const mail = /@/.test(b.email || '') && !/eintragen/.test(b.email) ? b.email : '';
  const betreff = encodeURIComponent('Inhalt melden – ' + was + (id ? ' (' + id + ')' : ''));
  const text = encodeURIComponent(L3('Bitte beschreibe, warum der Inhalt rechtswidrig oder falsch ist:\n\n', 'Descrivi perché il contenuto è illecito o errato:\n\n', 'Please describe why this content is illegal or wrong:\n\n') + location.href);
  return mail ? `<a class="btn klein melden" href="mailto:${esc(mail)}?subject=${betreff}&body=${text}">⚑ ${L3('Inhalt melden', 'Segnala contenuto', 'Report content', 'Segnalé')}</a>` : '';
}
const LINKS_KALENDER = [['manif.it', 'https://www.manif.it'], ['La Usc di Ladins', 'https://www.lausc.it/manifestazions-y-evenc'], ['Museum Ladin', 'https://www.museumladin.it'], ['Alta Badia', 'https://www.altabadia.org']];
const LINKS_NEWS = [['La Usc di Ladins', 'https://www.lausc.it'], ['salto.bz', 'https://salto.bz'], ['Südtirol News', 'https://www.suedtirolnews.it'], ['stol.it', 'https://www.stol.it'], ['Alto Adige', 'https://www.altoadige.it']];
const linkListe = l => `<div class="amt-liste">${l.map(([n, u, sub]) => `<a class="amt" href="${esc(u)}" target="_blank" rel="noopener"><span class="amt-t"><b>${esc(n)}</b>${sub ? `<span class="amt-meta">${esc(sub)}</span>` : `<span class="amt-meta">${esc(u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''))}</span>`}</span>${ico('pfeil', 'amt-pf')}</a>`).join('')}</div>`;
function betreiber() {
  const b = (S.d.inhalte || {}).betreiber || {};
  const fehlt = v => !v || /eintragen|\[/.test(v);
  const f = (v, platz) => fehlt(v) ? `<mark>${esc(platz)}</mark>` : esc(v);
  return {name: f(b.name, L3('[Name eintragen]', '[inserire nome]', '[enter name]')), adresse: f(b.adresse, L3('[Adresse eintragen]', '[inserire indirizzo]', '[enter address]')),
    email: f(b.email, L3('[E-Mail eintragen]', '[inserire e-mail]', '[enter e-mail]')), roh: b, unvollstaendig: fehlt(b.name) || fehlt(b.adresse) || fehlt(b.email)};
}
function rechtSeite(titel, inhalt) {
  view(`<article class="recht"><h2 class="sec">${titel}</h2>${betreiber().unvollstaendig ? `<p class="hinweis">${L3('Hinweis für den Betreiber: Bitte Name, Adresse und E-Mail in vorlagen/inhalte.json unter „betreiber“ eintragen.', 'Nota per il gestore: inserire i dati in vorlagen/inhalte.json.', 'Note for the operator: fill in your details in vorlagen/inhalte.json.')}</p>` : ''}${inhalt}
    <p class="small mute">${L3('Stand', 'Aggiornato al', 'Last updated', 'Stat')}: 29.11.2026</p></article>${foot()}`);
}
route(/^\/datenschutz$/, () => {
  const b = betreiber(); const st = STATISCH;
  rechtSeite(L3('Datenschutzerklärung', 'Informativa sulla privacy', 'Privacy policy', 'Informativa sön la privacy'), S.lang === 'it' || S.lang === 'en' ? `
    <p>${S.lang === 'it' ? 'Informativa ai sensi degli artt. 13–14 del Regolamento (UE) 2016/679 (GDPR). Il testo completo è disponibile in tedesco qui sotto.' : 'Information under Articles 13–14 GDPR. The full text is available in German below.'}</p>
    <h3>${S.lang === 'it' ? 'Titolare' : 'Controller'}</h3><p>${b.name}<br>${b.adresse}<br>${b.email}</p>
    <h3>${S.lang === 'it' ? 'In breve' : 'In short'}</h3><ul><li>${S.lang === 'it' ? 'Nessun cookie, nessun tracciamento, nessun account.' : 'No cookies, no tracking, no accounts.'}</li><li>${S.lang === 'it' ? 'Le impostazioni restano sul tuo dispositivo.' : 'Settings stay on your device.'}</li><li>${S.lang === 'it' ? 'Contenuti esterni, assistente IA e notifiche solo con il tuo consenso (art. 6(1)(a) GDPR), revocabile in ogni momento.' : 'External content, AI assistant and notifications only with your consent (Art. 6(1)(a) GDPR), revocable at any time.'}</li><li>${S.lang === 'it' ? 'Reclamo: Garante per la protezione dei dati personali, www.garanteprivacy.it' : 'Complaints: Italian Data Protection Authority, www.garanteprivacy.it'}</li></ul>
    <button class="btn" onclick="zustimmungZeigen()">${S.lang === 'it' ? 'Impostazioni privacy' : 'Privacy settings'}</button><hr>${datenschutzDE(b, st)}` : datenschutzDE(b, st));
}, 'mehr');
function datenschutzDE(b, st) {
  return `
    <h3>1. Verantwortlicher</h3><p>${b.name}<br>${b.adresse}<br>E-Mail: ${b.email}</p>
    <h3>2. Das Wichtigste in Kürze</h3><ul><li>Die App setzt <b>keine Cookies</b>, nutzt <b>kein Tracking</b> und keine Werbung. Es gibt keine Benutzerkonten.</li>
      <li>Sprache, Design, gemerkte Termine, Einwilligungen und – falls du ihn einträgst – dein Groq- bzw. Claude-Schlüssel und der Gesprächsverlauf des Assistenten werden nur im Speicher deines Browsers/Geräts abgelegt (Local Storage). Du kannst sie jederzeit über die Browser-Einstellungen oder in der App löschen.</li>
      <li>Externe Inhalte, die optionale Gratis-KI und Benachrichtigungen werden nur mit deiner Einwilligung genutzt (Art. 6 Abs. 1 lit. a DSGVO). Du kannst sie jederzeit im Menü unter „Datenschutz-Einstellungen“ widerrufen; die Rechtmäßigkeit der bis dahin erfolgten Verarbeitung bleibt unberührt.</li></ul>
    <h3>3. Bereitstellung der App (Hosting)</h3><p>${st ? 'Die App wird über <b>GitHub Pages</b> (GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA) ausgeliefert. Beim Aufruf verarbeitet GitHub technisch notwendige Daten (u. a. IP-Adresse, Zeitpunkt, aufgerufene Datei, Browserangaben) in Server-Protokollen, um die Seite sicher bereitzustellen (berechtigtes Interesse, Art. 6 Abs. 1 lit. f DSGVO). Übermittlungen in die USA stützen sich auf das EU-US Data Privacy Framework bzw. Standardvertragsklauseln. Details: docs.github.com/site-policy/privacy-policies' : 'Die App wird auf einem eigenen Rechner des Betreibers betrieben. Dabei werden technisch notwendige Zugriffsdaten (IP-Adresse, Zeitpunkt, aufgerufene Seite) kurzzeitig im Server-Protokoll verarbeitet (Art. 6 Abs. 1 lit. f DSGVO) und nach spätestens 14 Tagen gelöscht.'}</p>
    <h3>4. Inhalte der App</h3><p>Die App zeigt nur Daten, die unter einer offenen Lizenz veröffentlicht sind (Open Data Hub Südtirol, Landeswetterdienst, Euregio-Lawinenreport, Open-Meteo, OpenStreetMap, Wikimedia Commons – siehe „Quellen & Lizenzen“). Amtstafeln und Mitteilungen der Gemeinden, Nachrichten, Webcam-Bilder und Inhalte anderer Webseiten übernimmt die App nicht; sie verlinkt nur auf die Originalseiten. Personenbezogene Daten Dritter werden von der App daher nicht gesammelt oder veröffentlicht – mit Ausnahme der Angaben, die Nutzer selbst für einen Eintrag (z. B. Schwarzes Brett) freiwillig angeben.</p>
    <h3>5. Externe Inhalte (nur mit Einwilligung)</h3><p>Wenn du sie erlaubst, lädt die App Inhalte direkt von diesen Anbietern; dabei werden deine IP-Adresse und Browserangaben an den jeweiligen Anbieter übertragen:</p>
      <ul><li>Fotos: Wikimedia Foundation (Wikimedia Commons), USA</li><li>Karten: OpenStreetMap Foundation (Kartenkacheln), Großbritannien; Kartenbibliothek über unpkg.com (Cloudflare)</li><li>Webcams: die jeweiligen Betreiber (u. a. feratel media technologies, Foto-Webcam.eu, whatsupcams)</li><li>Bilder von Veranstaltern und Orten: Open Data Hub Südtirol (NOI Techpark) und die Veranstalter</li><li>Wissensfragen an den Assistenten: Wikipedia (Wikimedia Foundation, USA) – übertragen wird nur der Suchbegriff</li></ul>
      <p>Ohne Einwilligung zeigt die App an diesen Stellen nur einen Platzhalter.</p>
    <h3>6. Assistent</h3><p>Der Assistent ist kostenlos und arbeitet <b>direkt auf deinem Gerät</b>: Er beantwortet Fragen aus den Daten der App. Der Gesprächsverlauf bleibt nur auf deinem Gerät und lässt sich mit „Neuer Chat“ löschen. Bei allgemeinen Wissensfragen sucht er – wenn du externe Inhalte erlaubt hast – in Wikipedia; dabei wird nur der Suchbegriff an die Wikimedia Foundation übertragen.</p>
    <p><b>Optionale Gratis-KI (nur mit Einwilligung):</b> Wenn du selbst einen kostenlosen Schlüssel von Groq einträgst, werden deine Fragen zusammen mit einem Auszug der App-Daten an <b>Groq, Inc.</b> (USA) gesendet und von einem offenen Sprachmodell beantwortet. Der Schlüssel bleibt nur auf deinem Gerät. Groq verarbeitet die Daten nach den eigenen Bedingungen (groq.com/privacy-policy). Bitte gib keine sensiblen persönlichen Daten ein. Du kannst die KI jederzeit im Assistenten unter Einstellungen ausschalten.</p>
    <p><b>Optionale Claude-KI mit eigenem Schlüssel (kostenpflichtig, nur mit Einwilligung):</b> Wenn du selbst einen Schlüssel von Anthropic einträgst, gehen deine Fragen, der Gesprächsverlauf und ein Auszug der App-Daten an <b>Anthropic PBC</b> (USA; Übermittlung auf Grundlage der EU-Standardvertragsklauseln laut Anthropic). Claude kann dafür im Internet suchen. Die Kosten rechnet Anthropic direkt mit dir ab; der Betreiber der App erhält weder Geld noch deinen Schlüssel noch deine Zahlungsdaten. Es gelten die Bedingungen und die Datenschutzerklärung von Anthropic (anthropic.com/legal/privacy). Der Schlüssel bleibt nur auf deinem Gerät und wird beim Widerruf der KI-Einwilligung gelöscht.</p>
    <h3>7. Benachrichtigungen – nur mit Einwilligung</h3><p>Für „Mein Tag“ und die Pässe-Warnung erzeugt dein Gerät ein Push-Abonnement beim Push-Dienst deines Browsers (Apple, Google oder Mozilla). ${st ? 'Dieses Abonnement hinterlegst du selbst als geheimen Eintrag (Secret) in deinem GitHub-Repository; GitHub Actions sendet damit die Nachrichten.' : 'Das Abonnement wird auf dem Server des Betreibers gespeichert, bis du die Benachrichtigungen ausschaltest.'} Du kannst Benachrichtigungen jederzeit in den Einstellungen deines Geräts abschalten.</p>
    ${st ? '' : '<h3>8. Einreichen von Terminen und Anzeigen</h3><p>Wenn du einen Termin, eine Anzeige oder einen Job einreichst, werden die eingegebenen Angaben (ggf. Name und Kontakt) auf dem Server gespeichert, vom Betreiber geprüft und nach Freigabe veröffentlicht (Art. 6 Abs. 1 lit. a DSGVO). Abgelehnte Einreichungen werden gelöscht, veröffentlichte nach Ablauf entfernt.</p>'}
    <h3>${st ? 8 : 9}. Deine Rechte</h3><p>Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch (Art. 15–21 DSGVO) sowie auf Widerruf erteilter Einwilligungen. Schreib dazu an ${b.email}. Du kannst dich außerdem bei einer Aufsichtsbehörde beschweren, in Italien beim <b>Garante per la protezione dei dati personali</b> (www.garanteprivacy.it).</p>
    <button class="btn prim" onclick="zustimmungZeigen()">${L3('Datenschutz-Einstellungen öffnen', 'Apri impostazioni privacy', 'Open privacy settings')}</button>`;
}
route(/^\/impressum$/, () => {
  const b = betreiber();
  rechtSeite(L3('Impressum & rechtliche Hinweise', 'Note legali', 'Legal notice', 'Notes legales'), `
    <h3>${L3('Betreiber', 'Gestore', 'Operator', 'Gestur')}</h3><p>${b.name}<br>${b.adresse}<br>E-Mail: ${b.email}</p>
    <p>${L3('Private, nicht-kommerzielle Informations-App ohne Gewinnabsicht. Keine offizielle App der Gemeinden, des Tourismusvereins oder des Landes.', 'App informativa privata e non commerciale. Non è un’app ufficiale.', 'Private, non-commercial information app. Not an official app.')}</p>
    <h3>${L3('Haftung für Inhalte', 'Responsabilità', 'Liability', 'Responsabilité')}</h3><p>${L3('Die Inhalte werden automatisch aus öffentlichen Quellen zusammengestellt und können unvollständig, veraltet oder fehlerhaft sein. Es gelten immer die Angaben der jeweiligen Quelle: bei Veranstaltungen die des Veranstalters, bei Lawinen der offizielle Lawinenreport, bei Straßen die Verkehrsmeldungen des Landes, bei der Amtstafel das amtliche Dokument der Gemeinde. Die Nutzung erfolgt auf eigene Verantwortung; im Notfall 112. Die App ist ein privates, inoffizielles Angebot und mit den Gemeinden, dem Tourismusverein Alta Badia, IDM Südtirol oder den genannten Datenquellen nicht verbunden. Genannte Marken und Namen gehören ihren Inhabern. Verlinkte Seiten liegen in der Verantwortung ihrer Betreiber. Rechtswidrige Inhalte bitte über „Inhalt melden“ oder per E-Mail an den Betreiber melden; sie werden umgehend geprüft und entfernt.', 'I contenuti sono raccolti automaticamente da fonti pubbliche e possono essere incompleti o errati. Valgono sempre le fonti ufficiali. Emergenze: 112.', 'Content is compiled automatically from public sources and may be incomplete or wrong. Official sources always prevail. Emergency: 112.')}</p>
    <h3>${L3('Haftung für Links', 'Link esterni', 'External links', 'Links esterns')}</h3><p>${L3('Für die Inhalte verlinkter Seiten sind ausschließlich deren Betreiber verantwortlich.', 'I gestori dei siti collegati sono responsabili dei loro contenuti.', 'Linked sites are the responsibility of their operators.')}</p>
    <h3>${L3('Urheberrecht', 'Diritto d’autore', 'Copyright', 'Dert d’autur')}</h3><p>${L3('Texte und Bilder gehören ihren Urhebern. Von fremden Webseiten zeigt die App nur Eckdaten und Links; Lizenzen und Fotonachweise unter „Quellen & Lizenzen“.', 'Testi e immagini appartengono ai loro autori; licenze in „Fonti e licenze“.', 'Texts and images belong to their authors; see “Sources & licences”.')}</p>
    <p><a class="btn" href="#/nutzung">${L3('Nutzungsbedingungen', 'Condizioni d’uso', 'Terms of use', 'Condiziuns d’adoranza')}</a> <a class="btn" href="#/quellen">${L3('Quellen & Lizenzen', 'Fonti e licenze', 'Sources & licences', 'Fontanes y licenzes')}</a></p>`);
}, 'mehr');
route(/^\/nutzung$/, () => rechtSeite(L3('Nutzungsbedingungen', 'Condizioni d’uso', 'Terms of use', 'Condiziuns d’adoranza'), `
  <ol class="schritte"><li>${L3('Die App ist kostenlos und ohne Gewähr. Es besteht kein Anspruch auf Verfügbarkeit oder Vollständigkeit.', 'L’app è gratuita e senza garanzia.', 'The app is free and provided without warranty.')}</li>
  <li>${L3('Lawinen-, Schnee-, Wetter- und Straßeninformationen ersetzen nicht die eigene Beurteilung vor Ort und die offiziellen Berichte. Bergtouren auf eigene Gefahr; Notruf 112.', 'Le informazioni su valanghe, neve, meteo e strade non sostituiscono la propria valutazione e i bollettini ufficiali.', 'Avalanche, snow, weather and road information does not replace your own judgement and official reports.')}</li>
  <li>${L3('Antworten des Assistenten werden automatisch erzeugt und können unvollständig oder falsch sein. Wichtige Angaben (Öffnungszeiten, Preise, Sperren) bitte bei der Quelle prüfen.', 'Le risposte dell’assistente sono generate automaticamente e possono essere errate.', 'Assistant answers are generated automatically and may be wrong.')}</li>
  <li>${L3('Der Assistent ist kostenlos. Wer die optionale Gratis-KI von Groq oder Claude mit eigenem, kostenpflichtigem Schlüssel nutzt, schließt den Vertrag direkt mit diesem Anbieter, trägt dessen Kosten selbst und hält dessen Bedingungen ein. KI-Antworten können Fehler enthalten.', 'L’assistente è gratuito. Chi usa l’IA gratuita di Groq ne rispetta le condizioni.', 'The assistant is free. If you use Groq’s free AI, its terms and daily limits apply.')}</li>
  ${STATISCH ? '' : `<li>${L3('Eingereichte Inhalte dürfen keine Rechte Dritter verletzen; der Betreiber darf sie ohne Angabe von Gründen ablehnen oder entfernen.', 'I contenuti inviati non devono violare diritti di terzi.', 'Submitted content must not infringe third-party rights.')}</li>`}</ol>`), 'mehr');

/* ================================================================== MENÜ (☰) */
function menueGruppen() {
  const G = (de, it, en, ld) => L3(de, it, en, ld);
  return [
    {t: G('Veranstaltungen', 'Eventi', 'Events', 'Manifestaziuns'), e: [
      ['#/termine', G('Alle Termine', 'Tutti gli eventi', 'All events', 'Dötes les manifestaziuns'), G('Kalender aller Dörfer mit Filtern', 'calendario di tutti i paesi', 'calendar of all villages')],
      ['#/grosse', t('grosse'), grosseEvents(true).map(g => L(g.name)).slice(0, 3).join(', ')],
      ['#/gemerkt', t('gemerkt'), S.fav.size ? S.fav.size + ' ' + G('gemerkt', 'salvati', 'saved', 'salvades') : G('Termine mit Stern', 'eventi con stella', 'starred events')],
      ...(STATISCH ? [] : [['#/einreichen/termin', t('einreichen'), G('wird vor dem Veröffentlichen geprüft', 'verificato prima della pubblicazione', 'reviewed before publishing')]]),
      ['#/einstellungen', G('Kalender abonnieren', 'Abbonare il calendario', 'Subscribe to calendar', 'Abonamënt dl calënder'), G('für iPhone, Google, Outlook', 'per iPhone, Google, Outlook', 'for iPhone, Google, Outlook')]]},
    {t: G('Heute im Tal', 'Oggi in valle', 'Today in the valley', 'Incö te val'), e: [
      ['#/info/wetter', t('wetter'), G('jetzt und 7 Tage, alle Dörfer', 'ora e 7 giorni', 'now and 7 days')],
      ['#/schnee', G('Schnee & Lawinen', 'Neve & valanghe', 'Snow & avalanches', 'Nëi y luvines'), G('Schneehöhe, Neuschnee, Vorschau, Lawinenbericht', 'altezza, neve fresca, previsione, bollettino', 'depth, new snow, forecast, bulletin')],
      ['#/webcams', t('webcams'), G('live aus Corvara, La Villa, San Ciascian …', 'live da Corvara, La Villa …', 'live from Corvara, La Villa …')],
      ['#/info/paesse', t('paesse'), G('Gardena, Campolongo, Valparola, Würzjoch', 'Gardena, Campolongo, Valparola, Erbe', 'Gardena, Campolongo, Valparola, Erbe')],
      ['#/info/lifte', t('lifte'), G('was gerade läuft', 'impianti aperti', 'which lifts are open')],
      ['#/info/bus', t('bus'), G('nächste Abfahrten', 'prossime partenze', 'next departures')],
      ['#/info/notdienst', t('notdienst'), G('Arzt, Apotheke, Notruf 112', 'medico, farmacia, 112', 'doctor, pharmacy, 112')]]},
    {t: G('Draußen', 'All’aperto', 'Outdoors', 'Fora'), e: [
      ['#/freizeit/touren', G('Wandern & Touren', 'Escursioni', 'Hiking & tours', 'Jí a pe'), G('Empfehlungen, Karten, Höhenprofil, GPX', 'consigli, mappe, GPX', 'tips, maps, GPX')],
      ['#/freizeit/huetten', G('Hütten & Restaurants', 'Rifugi e ristoranti', 'Huts & restaurants', 'Üties y restoranc'), G('mit Öffnungszeiten', 'con orari', 'with opening hours')],
      ['#/freizeit/schlechtwetter', G('Bei Schlechtwetter', 'Con il brutto tempo', 'Bad weather', 'Cun tëmp burt'), G('Museen, Hallenbad, Kultur', 'musei, piscina, cultura', 'museums, pool, culture')],
      ['#/freizeit/familie', G('Mit Kindern', 'Con bambini', 'With kids', 'Cun i mituns'), G('Spielplätze, leichte Wege', 'parchi giochi, sentieri facili', 'playgrounds, easy trails')],
      ['#/freizeit/hoflaeden', G('Hofläden', 'Negozi contadini', 'Farm shops', 'Botëghes di paures'), G('Käse, Speck, Honig vom Hof', 'formaggio, speck, miele', 'cheese, speck, honey')],
      ['#/freizeit/karte', G('Karte', 'Mappa', 'Map', 'Cherta'), G('alles auf einen Blick', 'tutto in un colpo d’occhio', 'everything at a glance')]]},
    {t: G('Neuigkeiten & Gemeinschaft', 'Notizie e comunità', 'News & community', 'Novitês y comunité'), e: [
      ['#/gemeinde', G('Gemeinde & Amtstafel', 'Comune e albo', 'Municipality & notices', 'Comun y tofla'), G('Baugenehmigungen, Beschlüsse, Neuigkeiten', 'permessi di costruire, delibere, notizie', 'building permits, decisions, news')],
      ['#/news', t('news'), G('La Usc di Ladins und mehr', 'La Usc di Ladins e altro', 'La Usc di Ladins and more')],
      ['#/community/brett', t('brett'), G('Suche/Biete, Mitfahren, Fundsachen', 'cerco/offro, passaggi', 'wanted/offered, lifts')],
      ['#/community/jobs', t('jobs'), G('Hotellerie & Gastronomie', 'alberghi e ristoranti', 'hotels & restaurants')],
      ['#/community/vereine', t('vereine'), G('mit eigenen Terminen', 'con i loro eventi', 'with their events')],
      ['#/info/muell', t('muell'), G('Abholtage je Zone', 'giorni di raccolta', 'collection days')],
      ['#/info/gemeinden', t('gemeinden'), G('Öffnungszeiten der Ämter', 'orari degli uffici', 'office hours')],
      ['#/info/laden', t('laden'), G('Parken & E-Laden', 'parcheggi e ricarica', 'parking & EV charging')]]},
    {t: G('Kultur & Sprache', 'Cultura e lingua', 'Culture & language', 'Cultura y lingaz'), e: [
      ['#/kultur', t('kultur'), `${t('sagen')}, ${t('traditionen')}, ${t('sprachkarten')}`]]},
    {t: G('App', 'App', 'App', 'App'), e: [
      ['ki', G('Assistent', 'Assistente', 'Assistant', 'Assistënt'), G('frag alles übers Tal – gratis', 'chiedi tutto sulla valle – gratis', 'ask anything – free', 'domanda dut – de bant')],
      ['#/einstellungen', t('einstellungen'), G('Benachrichtigungen, Installieren, Offline', 'notifiche, installazione, offline', 'notifications, install, offline')],
      ['design', G('Farben & Nachtmodus', 'Colori e modalità notte', 'Colours & night mode', 'Corús y modalité nöt'), G('Hintergrundfarbe, hell/dunkel, Stil, Titelbild', 'sfondo, chiaro/scuro, stile', 'background, light/dark, style')],
      ['sprache', t('sprache'), LANG_NAMES[S.lang]]]},
    {t: G('Rechtliches', 'Note legali', 'Legal', 'Dert'), e: [
      ['zust', G('Datenschutz-Einstellungen', 'Impostazioni privacy', 'Privacy settings', 'Impostaziuns privacy'), G('Einwilligungen ändern', 'modifica consensi', 'change consents')],
      ['#/datenschutz', G('Datenschutzerklärung', 'Informativa privacy', 'Privacy policy', 'Informativa privacy'), G('welche Daten wohin gehen', 'quali dati e dove', 'which data goes where')],
      ['#/impressum', G('Impressum', 'Note legali', 'Legal notice', 'Notes legales'), G('Betreiber und Haftung', 'gestore e responsabilità', 'operator and liability')],
      ['#/nutzung', G('Nutzungsbedingungen', 'Condizioni d’uso', 'Terms of use', 'Condiziuns'), G('ohne Gewähr, Sicherheit', 'senza garanzia', 'no warranty')],
      ['#/quellen', G('Quellen & Lizenzen', 'Fonti e licenze', 'Sources & licences', 'Fontanes y licenzes'), G('woher die Daten kommen', 'da dove vengono i dati', 'where the data comes from')]]},
  ];
}
function menueAktion(z) {
  menueSchliessen();
  if (z === 'ki') return chatOeffnen();
  if (z === 'design') return designWahl();
  if (z === 'zust') return zustimmungZeigen();
  if (z === 'sprache') return setTimeout(() => sprachMenue({currentTarget: $('#lang-btn'), stopPropagation() {}}), 50);
  if (location.hash === z) router(); else location.hash = z;
}
const MENUE_IC = {'#/termine': 'kalender', '#/': 'huette', '#/grosse': 'stern', '#/gemerkt': 'herz', '#/einreichen/termin': 'plus', '#/einstellungen': 'zahnrad', '#/info/wetter': 'wetter', '#/schnee': 'schnee',
  '#/webcams': 'kamera', '#/info/paesse': 'strasse', '#/info/lifte': 'lift', '#/info/bus': 'bus', '#/info/notdienst': 'kreuz', '#/freizeit/touren': 'wandern', '#/freizeit/huetten': 'huette',
  '#/freizeit/schlechtwetter': 'regen', '#/freizeit/familie': 'kind', '#/freizeit/hoflaeden': 'kaese', '#/freizeit/karte': 'karte', '#/gemeinde': 'gemeinde', '#/news': 'zeitung',
  '#/community/brett': 'pin', '#/community/jobs': 'job', '#/community/vereine': 'gruppe', '#/info/muell': 'muell', '#/info/gemeinden': 'gemeinde', '#/info/laden': 'laden', '#/kultur': 'buch',
  ki: 'concierge', design: 'pinsel', sprache: 'sprache', zust: 'schild', '#/datenschutz': 'schild', '#/impressum': 'paragraph', '#/nutzung': 'info', '#/quellen': 'info'};
function menueListe() {
  return menueGruppen().map((g, gi) => `<section class="m-gruppe"><h4>${esc(g.t)}</h4><div class="m-raster">${g.e.map(([z, t1, sub], i) => {
    const ziel = z === '#/einstellungen' && i > 0 && gi === 0 ? 'abo' : z;
    return `<button class="m-kachel${gi === 0 && i === 0 ? ' gross' : ''}" onclick="menueAktion('${z}')"><span class="m-ic">${ico(MENUE_IC[z] || (ziel === 'abo' ? 'abo' : 'info'))}</span><b>${esc(t1)}</b><small>${esc(sub || '')}</small></button>`; }).join('')}</div></section>`).join('');
}
function menueOeffnen() {
  let m = $('#menue');
  if (!m) { m = document.createElement('aside'); m.id = 'menue'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-label', 'Menü'); document.body.appendChild(m);
    const bg = document.createElement('div'); bg.id = 'menue-bg'; bg.onclick = menueSchliessen; document.body.appendChild(bg); }
  m.innerHTML = `<header><b>${L3('Menü', 'Menu', 'Menu', 'Menü')}</b><span class="spacer"></span><button class="m-concierge" onclick="menueAktion('ki')">${ico('concierge')} ${L3('Assistent', 'Assistente', 'Assistant', 'Assistënt')}</button><button class="ki-ic" onclick="menueSchliessen()" aria-label="${L3('Schließen', 'Chiudi', 'Close')}"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></header><div class="m-inhalt">${menueListe()}</div>`;
  document.documentElement.classList.add('menue-offen'); m.scrollTop = 0;
}
function menueSchliessen() { document.documentElement.classList.remove('menue-offen'); }
document.addEventListener('keydown', e => { if (e.key === 'Escape') { menueSchliessen(); chatSchliessen(); } });

/* ================================================================== MEHR */
route(/^\/mehr$/, () => { view(`<h2 class="sec">${L3('Alles im Überblick', 'Tutto in breve', 'Everything', 'Dut tl ögle')}</h2><div class="m-seite">${menueListe()}</div>${foot()}`); }, 'mehr');
route(/^\/grosse$/, () => view(`<h2 class="sec">${t('grosse')}</h2><div class="grid">${grosseEvents(false).map(g => `<a class="banner" href="#/gross/${esc(g.id)}" style="--b:${esc(g.farbe)}"><span class="sym">${esc(g.symbol)}</span><div class="k">${esc(g.ort)}</div><h3>${esc(L(g.name))}</h3><div class="cd">${esc(countdown(g))}</div></a>`).join('')}</div>${foot()}`), 'mehr');
route(/^\/gemerkt$/, () => { const l = S.d.events.filter(e => S.fav.has(e.id)); view(`<div class="row"><h2 class="sec">★ ${t('gemerkt')}</h2><span class="spacer"></span>${l.length ? `<button class="btn prim klein" onclick="alleGemerktenKalender()">📅 ${S.lang === 'it' ? 'Tutti nel calendario' : S.lang === 'en' ? 'All to calendar' : 'Alle in den Kalender'}</button>` : ''}</div>${l.map(evCard).join('') || `<div class="empty"><div class="big">☆</div>—</div>`}${foot()}`); }, 'mehr');

/* ---- Community */
const BRETT_ARTEN = {suche: '🔎 Suche', biete: '🎁 Biete', mitfahrt: '🚗 Mitfahrt', fundsache: '🧤 Fundsache'};
route(/^\/community\/(\w+)$/, sub => {
  S.community = sub; const d = S.d;
  const seg = `<div class="seg" style="margin-top:8px">${[['brett', '📌'], ['jobs', '💼'], ['vereine', '🤝']].map(([k, i]) => `<button class="${sub === k ? 'on' : ''}" onclick="go('#/community/${k}')">${i} ${t(k)}</button>`).join('')}</div>`;
  const kontakt = f => f.kontakt ? `<div class="small">✉️ ${/^[^@\s]+@[^@\s]+$/.test(f.kontakt) ? `<a href="mailto:${esc(f.kontakt)}">${esc(f.kontakt)}</a>` : /^[+\d\s/-]{6,}$/.test(f.kontakt) ? `<a href="tel:${esc(f.kontakt)}">${esc(f.kontakt)}</a>` : esc(f.kontakt)}</div>` : '';
  let body = '';
  if (sub === 'brett') body = `<div class="grid" style="margin-top:12px">${(d.brett || []).map(e => `<div class="card"><span class="tag">${esc(BRETT_ARTEN[e.f.art] || e.f.art)}</span> ${e.hl ? '<span class="tag hl">★</span>' : ''}<h3 style="margin-top:6px">${esc(e.f.titel)}</h3><div class="small mute">${esc(e.f.dorf || '')} · ${esc(e.am.slice(0, 10))}</div><p class="small">${esc(e.f.text)}</p>${kontakt(e.f)}${meldenLink(t('brett'), e.id)}</div>`).join('') || '<p class="mute">—</p>'}</div>`;
  if (sub === 'jobs') body = `<div class="grid" style="margin-top:12px">${(d.jobs || []).map(e => `<div class="card">${e.hl ? '<span class="tag hl">★ Top</span>' : ''}<h3>${esc(e.f.titel)}</h3><div class="small"><b>${esc(e.f.betrieb)}</b> · ${esc(e.f.dorf || '')}</div><div class="small mute">${esc([e.f.art, e.f.zeitraum].filter(Boolean).join(' · '))}</div><p class="small">${esc(e.f.text)}</p>${kontakt(e.f)}${safeUrl(e.f.link) ? `<a class="btn klein" href="${esc(e.f.link)}" target="_blank" rel="noopener">🌐</a>` : ''}${meldenLink(t('jobs'), e.id)}</div>`).join('') || '<p class="mute">—</p>'}</div>`;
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
  if (STATISCH) { view(`<div class="card empty" style="margin-top:20px"><div class="big">📝</div>${S.lang === 'it' ? 'Gli inserimenti sono possibili solo nella versione con server.' : S.lang === 'en' ? 'Submitting only works in the version with its own server (PC installation). Clubs should best enter events on manif.it.' : 'Eintragen geht nur in der Version mit eigenem Server (PC-Installation). Vereine tragen Termine am besten auf manif.it ein.'}</div>${foot()}`); return; }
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
      <p class="small mute">${S.lang === 'it' ? 'Ogni inserimento viene controllato prima della pubblicazione.' : S.lang === 'en' ? 'Every entry is briefly checked before publishing. Ads/jobs expire after 30/60 days.' : 'Jeder Eintrag wird vor der Freischaltung kurz geprüft. Annunci/Jobs laufen nach 30/60 Tagen ab.'}</p>
      <label class="small einw"><input type="checkbox" name="datenschutz" required> ${L3('Ich habe die', 'Ho letto l’', 'I have read the', 'I á let la')} <a href="#/datenschutz" target="_blank">${L3('Datenschutzerklärung', 'informativa privacy', 'privacy policy', 'informativa privacy')}</a> ${L3('gelesen und bin einverstanden, dass meine Angaben zur Prüfung und Veröffentlichung gespeichert werden.', 'e acconsento al trattamento dei dati per la verifica e pubblicazione.', 'and agree that my details are stored for review and publication.', 'y ciaf che mi dac vëgn salvá.')}</label>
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
    ${k.sprachkarten_pruefen ? `<p class="small mute">${L3('Ladinische Inhalte: Entwurf – Korrekturen gern über „Eintragen“ oder an die Gemeinde.', 'Contenuti ladini: bozza – correzioni benvenute tramite „Inserisci“ o al comune.', 'Ladin content: draft – corrections welcome via “Submit” or to the municipality.', 'Contignüs ladins: abozo – coreziuns bëgn tres „Scrí ite“ o al Comun.')}</p>` : ''}${foot()}`);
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
    const r = await fetch('api/push/abo', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({sub, gemeinden: gem, sprache: S.lang, meintag: store.get('pushMeintag', true), paesse: store.get('pushPaesse', true)})});
    if (!r.ok) throw new Error(); store.set('pushGem', gem); store.set('pushAktiv', true); toast(L3('Benachrichtigungen aktiv', 'Notifiche attive', 'Notifications on', 'Notifiches ativa'));
  } catch (e) { toast('⚠️ ' + (e.message || 'Push nicht möglich')); }
}
/* ---------- Benachrichtigungen: „Mein Tag“ + Pässe-Warnung ---------- */
const b64url = u8 => btoa(String.fromCharCode(...u8)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const b64dec = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - s.length % 4) % 4)), c => c.charCodeAt(0));
function githubRepo() {
  const m = location.hostname.match(/^([^.]+)\.github\.io$/); if (!m) return null;
  const repo = location.pathname.split('/').filter(Boolean)[0] || (m[1] + '.github.io');
  return {user: m[1], repo, secret: `https://github.com/${m[1]}/${repo}/settings/secrets/actions/new`, actions: `https://github.com/${m[1]}/${repo}/actions`};
}
async function pushEinrichtenStatisch() {
  try {
    if (!('serviceWorker' in navigator) || !('PushManager' in window)) throw new Error(L3('Dieses Gerät unterstützt keine Benachrichtigungen. iPhone: App zuerst zum Home-Bildschirm hinzufügen und von dort öffnen.', 'Questo dispositivo non supporta le notifiche.', 'This device does not support notifications.'));
    if (Notification.permission !== 'granted' && (await Notification.requestPermission()) !== 'granted') throw new Error(L3('Benachrichtigungen wurden nicht erlaubt.', 'Notifiche non consentite.', 'Notifications were not allowed.'));
    let keys = store.get('pushKeys', null);
    if (!keys) {
      const kp = await crypto.subtle.generateKey({name: 'ECDSA', namedCurve: 'P-256'}, true, ['sign', 'verify']);
      const jwk = await crypto.subtle.exportKey('jwk', kp.privateKey);
      keys = {d: jwk.d, pub: b64url(new Uint8Array(await crypto.subtle.exportKey('raw', kp.publicKey)))}; store.set('pushKeys', keys);
    }
    const reg = await navigator.serviceWorker.ready;
    let sub = await reg.pushManager.getSubscription();
    if (sub) { const k = sub.options && sub.options.applicationServerKey; if (!k || b64url(new Uint8Array(k)) !== keys.pub) { await sub.unsubscribe(); sub = null; } }
    if (!sub) sub = await reg.pushManager.subscribe({userVisibleOnly: true, applicationServerKey: b64dec(keys.pub)});
    store.set('pushText', JSON.stringify({abo: sub.toJSON(), privat: keys.d, sprache: S.lang, meintag: store.get('pushMeintag', true), paesse: store.get('pushPaesse', true)}));
    store.set('pushAktiv', true); router();
  } catch (e) { toast(e.message || 'Fehler'); }
}
function pushSchalter(k, v) {
  store.set(k, v);
  if (STATISCH && store.get('pushText', '')) { const o = JSON.parse(store.get('pushText')); o.meintag = store.get('pushMeintag', true); o.paesse = store.get('pushPaesse', true); o.sprache = S.lang; store.set('pushText', JSON.stringify(o)); store.set('pushGeaendert', true); }
  else if (!STATISCH && store.get('pushAktiv', false)) pushAbo();
  router();
}
async function pushTextKopieren() {
  try { await navigator.clipboard.writeText(store.get('pushText', '')); store.set('pushGeaendert', false); toast(L3('Kopiert', 'Copiato', 'Copied', 'Copié')); }
  catch (e) { const t = $('#pushtext'); t.select(); toast(L3('Text markiert – jetzt kopieren', 'Testo selezionato', 'Text selected – copy it now')); }
}
function benachrichtigungKarte() {
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent); const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  const mt = store.get('pushMeintag', true), pa = store.get('pushPaesse', true), gem = store.get('pushGem', []);
  const schalter = (k, an, titel, sub) => `<label class="schalter"><span><b>${titel}</b><span class="small mute">${sub}</span></span><input type="checkbox" ${an ? 'checked' : ''} onchange="pushSchalter('${k}',this.checked)"><i></i></label>`;
  const kopf = `<h3>${L3('Benachrichtigungen', 'Notifiche', 'Notifications', 'Notifiches')}</h3>
    ${schalter('pushMeintag', mt, L3('Mein Tag', 'La mia giornata', 'My day', 'Mi dé'), L3('jeden Morgen um ca. 6:45: Wetter, Schnee, Lawinen, Pässe, heutige Termine', 'ogni mattina verso le 6:45', 'every morning around 6:45', 'uni dé da doman')) }
    ${schalter('pushPaesse', pa, L3('Pässe-Warnung', 'Avviso passi', 'Pass alerts', 'Avis di jus'), L3('sobald Gardena, Campolongo, Valparola, Würzjoch … gesperrt oder wieder offen sind', 'quando un passo viene chiuso o riaperto', 'when a pass closes or reopens', 'canche n jü vëgn serré o davert'))}
    ${ios && !standalone ? `<p class="hinweis">${L3('Am iPhone funktionieren Benachrichtigungen nur in der installierten App: in Safari Teilen → „Zum Home-Bildschirm“, dann von dort öffnen.', 'Su iPhone solo nell’app installata (Condividi → Aggiungi a Home).', 'On iPhone only in the installed app (Share → Add to Home Screen).')}</p>` : ''}`;
  if (!STATISCH) {
    if (!S.d.push) return `<div class="card">${kopf}<p class="small mute">${L3('Am Server ist Push noch nicht eingeschaltet (pip install pywebpush).', 'Push non attivo sul server.', 'Push is not enabled on the server.')}</p></div>`;
    return `<div class="card">${kopf}
      <details style="margin-top:8px"><summary class="small">${L3('Gemeindemitteilungen für', 'Comunicazioni per', 'Municipal notices for')}</summary>${(S.d.inhalte.gemeinden || []).map(g => `<label class="small" style="display:block"><input type="checkbox" name="pg" value="${esc(g.name)}" ${gem.includes(g.name) || !gem.length ? 'checked' : ''}> ${esc(g.name)}</label>`).join('')}</details>
      <button class="btn prim" style="margin-top:12px" onclick="pushAbo()">${store.get('pushAktiv', false) ? L3('Einstellungen speichern', 'Salva', 'Save', 'Salvé') : L3('Benachrichtigungen einschalten', 'Attiva notifiche', 'Turn on notifications', 'Ativé notifiches')}</button></div>`;
  }
  const gh = githubRepo(); const txt = store.get('pushText', '');
  if (!txt) return `<div class="card">${kopf}
    <p class="small">${L3('Diese Version läuft ohne eigenen Server. Die Nachrichten verschickt GitHub für dich – dazu erzeugt die App einen Schlüssel, nur für dein Gerät.', 'Questa versione non ha un server: le notifiche le invia GitHub.', 'This version has no server: GitHub sends the notifications.')}</p>
    <button class="btn prim" style="margin-top:6px" onclick="pushEinrichtenStatisch()">${L3('Einrichten', 'Configura', 'Set up', 'Configuré')}</button></div>`;
  return `<div class="card">${kopf}
    ${store.get('pushGeaendert', false) ? `<p class="hinweis">${L3('Du hast die Schalter geändert: Text neu kopieren und auf GitHub ersetzen.', 'Hai cambiato le impostazioni: copia di nuovo il testo.', 'Settings changed: copy the text again and replace it on GitHub.')}</p>` : ''}
    <ol class="schritte">
      <li>${L3('Diesen Text kopieren', 'Copia questo testo', 'Copy this text', 'Copié chësc test')}<textarea id="pushtext" class="inp" readonly rows="3">${esc(txt)}</textarea><button class="btn klein" onclick="pushTextKopieren()">${L3('Kopieren', 'Copia', 'Copy', 'Copié')}</button></li>
      <li>${gh ? `<a href="${gh.secret}" target="_blank" rel="noopener">${L3('Auf GitHub einen geheimen Eintrag anlegen', 'Crea un secret su GitHub', 'Create a secret on GitHub')}</a>` : L3('Auf GitHub: Repository → Settings → Secrets and variables → Actions → New repository secret', 'Su GitHub: Settings → Secrets → Actions → New repository secret', 'On GitHub: Settings → Secrets → Actions → New repository secret')}</li>
      <li>${L3('Name', 'Nome', 'Name', 'Inom')}: <code>PUSH_EINSTELLUNG</code> · ${L3('Text einfügen → „Add secret“', 'incolla → „Add secret“', 'paste → “Add secret”')}</li>
      <li>${gh ? `<a href="${gh.actions}" target="_blank" rel="noopener">Actions</a>` : 'Actions'} → „Val Badia App aktualisieren“ → „Run workflow“: ${L3('nach ca. 2 Minuten kommt eine Test-Nachricht.', 'dopo ca. 2 minuti arriva un messaggio di prova.', 'a test message arrives after about 2 minutes.')}</li>
    </ol>
    <p class="small mute">${L3('Der Text enthält den Schlüssel für dein Gerät. Nur als geheimen Eintrag speichern – nie in eine Datei im Repository.', 'Il testo contiene la chiave del tuo dispositivo: salvalo solo come secret.', 'The text contains your device key: store it only as a secret, never in a repository file.')}</p>
    <button class="btn klein" onclick="if(confirm('${L3('Neu einrichten? Danach musst du den Eintrag auf GitHub ersetzen.', 'Riconfigurare?', 'Set up again?')}')){store.set('pushText','');store.set('pushKeys',null);router()}">${L3('Neu einrichten', 'Riconfigura', 'Set up again', 'Configuré da nü')}</button></div>`;
}
route(/^\/einstellungen$/, () => {
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent); const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  const host = location.host; const gem = store.get('pushGem', []);
  view(`<h2 class="sec">⚙️ ${t('einstellungen')}</h2><div class="grid">
    <div class="card"><h3>🌐 ${t('sprache')}</h3><div class="seg" style="margin-top:8px">${LANGS.map(l => `<button class="${S.lang === l ? 'on' : ''}" onclick="setLang('${l}')">${LANG_NAMES[l]}</button>`).join('')}</div>${S.lang === 'ld' ? '<p class="small mute">Ladin: verjiun de proa</p>' : ''}</div>
    <div class="card"><h3>🎨 Design</h3><p class="small">${esc(L((STILE.find(x => x.k === store.get('stil', 'modern')) || STILE[0]).n))}</p><button class="btn prim" onclick="designWahl()">🎨 ${S.lang === 'it' ? 'Cambia design' : S.lang === 'en' ? 'Change design' : S.lang === 'ld' ? 'Mudé design' : 'Design ändern'}</button></div>
    <div class="card"><h3>${L3('Assistent', 'Assistente', 'Assistant', 'Assistënt')}</h3><p class="small">${groqAktiv() ? L3('Gratis-KI (Groq) ist eingeschaltet.', 'IA gratuita (Groq) attiva.', 'Free AI (Groq) is on.') : L3('Komplett gratis – antwortet aus den App-Daten und Wikipedia. Optional mit kostenlosem Groq-Schlüssel.', 'Gratuito – risponde dai dati dell’app e da Wikipedia.', 'Free – answers from app data and Wikipedia.')}</p>
      <div class="row"><button class="btn prim klein" onclick="chatOeffnen()">${L3('Assistent öffnen', 'Apri assistente', 'Open assistant', 'Davrí assistënt')}</button><button class="btn klein" onclick="S.kiSetup=true;chatOeffnen()">${L3('Gratis-KI einrichten', 'Configura IA gratuita', 'Set up free AI', 'Configuré IA')}</button></div></div>
    <div class="card"><h3>📲 ${t('install')}</h3>${standalone ? '<p>✓ Installiert</p>' : ios ? `<p class="small">iPhone/iPad: in Safari auf <b>Teilen ⬆︎</b> tippen → <b>„Zum Home-Bildschirm“</b>.</p>` : S.installEvt ? `<button class="btn prim" onclick="S.installEvt.prompt()">⬇️ ${t('install')}</button>` : `<p class="small">Android/Windows: im Browsermenü <b>„App installieren“</b> bzw. <b>„Zum Startbildschirm hinzufügen“</b>.</p>`}</div>
    ${benachrichtigungKarte()}
    <div class="card" style="grid-column:1/-1"><h3>📅 ${S.lang === 'it' ? 'Abbonare il calendario' : S.lang === 'en' ? 'Subscribe to calendar' : 'Kalender abonnieren'}</h3><p class="small">${S.lang === 'it' ? 'Gli eventi arrivano da soli nel tuo calendario e restano aggiornati.' : S.lang === 'en' ? 'Events land in your calendar automatically and stay up to date – all, just one village or one category.' : 'Die Termine landen automatisch in deinem Kalender und bleiben aktuell – alle, nur ein Dorf oder nur eine Kategorie.'}</p>
      <div class="row"><select class="inp" id="aboWahl" style="max-width:320px" onchange="aboAnzeigen()"><option value="">${t('alle')}</option>
        <optgroup label="${esc(t('alle_orte'))}">${DOERFER.map(d => `<option value="d:${d.k}">📍 ${esc(dorfName(d))}</option>`).join('')}</optgroup>
        <optgroup label="Kategorie">${KATS.map(k => `<option value="k:${k}">${KAT_ICON[k]} ${esc(t('kat_' + k))}</option>`).join('')}</optgroup></select></div>
      <div id="aboLinks" style="margin-top:10px"></div>
      <details style="margin-top:8px"><summary class="small">${S.lang === 'it' ? 'Come funziona?' : S.lang === 'en' ? 'How it works' : 'So geht’s'}</summary><ul class="small">
        <li><b>iPhone:</b> „Abonnieren“ tippen → „Abonnieren“ bestätigen. Oder: Einstellungen → Kalender → Accounts → Account hinzufügen → Andere → Kalenderabo hinzufügen → Link einfügen.</li>
        <li><b>Google Kalender (PC):</b> links „Weitere Kalender +“ → „Per URL“ → Link einfügen.</li>
        <li><b>Outlook:</b> Kalender hinzufügen → „Aus dem Internet abonnieren“ → Link einfügen.</li></ul></details></div>
    <div class="card"><h3>💾 Offline</h3><p class="small">${S.lang === 'it' ? 'L\'app funziona anche senza rete con gli ultimi dati.' : S.lang === 'en' ? 'The app works in the mountains without signal, using the last loaded data. Save tours with “📥 Offline”.' : 'Die App funktioniert am Berg auch ohne Empfang mit den zuletzt geladenen Daten. Touren mit „📥 Offline“ speichern.'}</p>
      <button class="btn" onclick="offlineVorbereiten(this)">📥 ${S.lang === 'it' ? 'Prepara offline' : S.lang === 'en' ? 'Save everything offline now' : 'Jetzt alles offline speichern'}</button></div>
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
function dockZeichnen() {
  const dock = $('.dock'); if (!dock) return; dock.setAttribute('aria-label', L3('Navigation', 'Navigazione', 'Navigation', 'Navigaziun'));
  const ak = (dock.querySelector('.on') || {}).dataset;
  dock.innerHTML = `<a href="#/" data-tab="home" aria-label="Home">${ico('huette')}<span>Home</span></a>
    <button type="button" class="dock-ki" onclick="chatOeffnen()" aria-label="${L3('Assistent', 'Assistente', 'Assistant', 'Assistënt')}">${ico('concierge')}<span>${L3('Assistent', 'Assistente', 'Assistant', 'Assistënt')}</span></button>
    <button type="button" onclick="menueOeffnen()" aria-label="${L3('Menü', 'Menu', 'Menu', 'Menü')}">${ico('regler')}<span>${L3('Menü', 'Menu', 'Menu', 'Menü')}</span></button>`;
  if (ak && ak.tab) { const a = dock.querySelector(`[data-tab="${ak.tab}"]`); if (a) a.classList.add('on'); }
}
function setLang(l) { S.lang = l; store.set('lang', l); i18nStatic(); heroWetter(); dockZeichnen(); router(); }
async function offlineVorbereiten(btn) {
  btn.disabled = true; await Promise.all([API.daten, API.orte].map(u => fetch(u).catch(() => 0))); btn.textContent = '✓'; toast('✓ Offline bereit');
}
route(/^\/quellen$/, () => {
  const st = S.d.stats || {}; const z = S.d.zeit || {};
  const row = (name, v) => `<li><span style="flex:1">${esc(name)}</span><span class="pill ${String(v).includes('Fehler') ? 'zu' : 'offen'}">${esc(typeof v === 'object' ? JSON.stringify(v).replace(/[{}"]/g, '').replace(/,/g, ', ') : v)}</span></li>`;
  const LZ = [
    ['Open Data Hub Südtirol (NOI/LTS)', L3('Termine, Orte, Webcams, Straßenmeldungen', 'eventi, luoghi, webcam, viabilità', 'events, places, webcams, roads'), L3('je Datensatz angegeben; die App übernimmt Texte/Bilder nur bei offener Lizenz (CC0/CC BY)', 'licenza per record; testi/immagini solo con licenza aperta', 'per record; texts/images only with open licence'), 'https://opendatahub.com'],
    ['Wetterdienst Südtirol', L3('Bezirksprognose Ladinien–Dolomiten (über Open Data Hub), Messstationen, Schneehöhen', 'previsioni distretto Ladinia–Dolomiti, stazioni, neve', 'district forecast, stations, snow depth'), 'CC0 1.0', 'https://wetter.provinz.bz.it'],
    ['Open-Meteo', L3('Vorhersage, Schneevorschau, Wetter-Mix-Modelle ItaliaMeteo ICON-2I, DWD ICON, ECMWF IFS', 'previsioni, neve, modelli ItaliaMeteo, DWD, ECMWF', 'forecast, snow, models ItaliaMeteo, DWD, ECMWF'), L3('CC BY 4.0 · kostenlos nur nicht-kommerziell', 'CC BY 4.0 · gratuito solo uso non commerciale', 'CC BY 4.0 · free for non-commercial use only'), 'https://open-meteo.com'],
    ['3B Meteo · iLMeteo', L3('nur Links zum Vergleich – keine Daten übernommen', 'solo link di confronto – nessun dato ripreso', 'comparison links only – no data taken'), L3('Daten nur mit Lizenz der Anbieter', 'dati solo con licenza', 'data only under licence'), 'https://www.3bmeteo.com'],
    ['Euregio Lawinenreport', L3('Lawinenbericht', 'bollettino valanghe', 'avalanche bulletin'), L3('frei zugänglich, unverändert mit Quelle', 'libero, invariato con fonte', 'free, unaltered with source'), 'https://avalanche.report'],
    ['STA Südtiroler Transportstrukturen', L3('Busabfahrten', 'partenze bus', 'bus departures'), L3('offene Fahrplandaten', 'dati orari aperti', 'open timetable data'), 'https://www.sta.bz.it'],
    ['OpenStreetMap', L3('Karten', 'mappe', 'maps'), '© OpenStreetMap-Mitwirkende, ODbL', 'https://www.openstreetmap.org/copyright'],
    ['Wikimedia Commons', L3('Fotos vom Sas dla Crusc', 'foto del Sas dla Crusc', 'photos of Sas dla Crusc'), FOTOS.map(f => `${f.by} (${f.lic})`).join(', '), 'https://commons.wikimedia.org/wiki/Category:Heiligkreuzkofel'],
    [L3('Wikimedia Commons – Symbolbilder', 'Wikimedia Commons – immagini simboliche', 'Wikimedia Commons – illustrative photos', 'Wikimedia Commons – fotografies simbolica'), L3('für Termine ohne eigenes Bild, passend zum Inhalt ausgewählt', 'per eventi senza foto propria', 'for events without their own picture'), [...new Set(Object.values(SYMBOL).flat().map(x => x[1] + ' (' + x[2] + ')'))].join(', '), 'https://commons.wikimedia.org'],
    [L3('Webseiten, Webcams und Nachrichten aus dem Tal', 'siti, webcam e notizie della valle', 'local websites, webcams and news', 'siti dla val'), 'altabadia.org, La Usc di Ladins, manif.it, Museum Ladin, Gemeinden, Webcam-Betreiber …', L3('nur als Link – die App übernimmt von dort keine Inhalte', 'solo link – l’app non riprende contenuti', 'links only – the app copies no content from them'), ''],
  ];
  view(`<h2 class="sec">${L3('Quellen & Lizenzen', 'Fonti e licenze', 'Sources & licences', 'Fontanes y licenzes')}</h2>
    <div class="card"><ul class="list lizenzen">${LZ.map(([n, was, lz, u]) => `<li><div style="flex:1"><b>${u ? `<a href="${u}" target="_blank" rel="noopener">${esc(n)}</a>` : esc(n)}</b><div class="small mute">${esc(was)}</div></div><div class="small" style="max-width:48%;text-align:right">${esc(lz)}</div></li>`).join('')}</ul>
    <p class="small mute" style="margin:10px 4px 0">${L3('Ohne Gewähr. Für Lawinen gilt immer der offizielle Bericht und die Beurteilung vor Ort.', 'Senza garanzia. Per le valanghe vale sempre il bollettino ufficiale.', 'No guarantee. For avalanches the official bulletin always applies.')}</p></div>
    <h2 class="sec">${t('quellen')}</h2><p class="small mute">Stand: ${esc((S.d.stand || '').replace('T', ' '))} · ${S.lang === 'it' ? 'ricerca fonti' : S.lang === 'en' ? 'Source search' : 'Quellensuche'}: ${esc((S.d.quellensuche || '–').replace('T', ' '))}</p>
    <div class="grid">${Object.entries(st).map(([k, v]) => `<div class="card"><h3>${esc(k)}</h3><div class="small mute">${esc((z[k] || '').replace('T', ' '))}</div><ul class="list">${typeof v === 'object' ? Object.entries(v).map(([a, b]) => row(a, b)).join('') : row(k, v)}</ul></div>`).join('')}</div>
    <h2 class="sec">★ ${S.lang === 'it' ? 'Nuove fonti trovate' : S.lang === 'en' ? 'Automatically found sources' : 'Automatisch gefundene Quellen'}</h2><div class="card"><ul class="list">${(S.d.gefunden || []).map(g => `<li><span style="flex:1">${esc(g.name)} <span class="small mute">${esc(g.type)} · ${esc(g.art)} · ${esc(g.gefunden_am)}</span></span><span class="pill ${g.aktiv ? 'offen' : 'hinweis'}">${g.aktiv ? 'aktiv' : 'zur Prüfung'}</span></li>`).join('') || '<li class="mute">—</li>'}</ul></div>${foot()}`);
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
  const f = e => `- ${isoDay(e._s)} ${e.ad ? 'ganztägig' : hhmm(e._s)}${e._e && isoDay(e._e) !== isoDay(e._s) ? ' bis ' + isoDay(e._e) : ''} | ${e.t} | ${e.v}${e.p ? ', ' + e.p : ''}${e.o ? ' | Veranstalter: ' + e.o : ''}${e.pr === 'gratis' ? ' | gratis' : e.pw ? ' | ab ' + e.pw + ' €' : ''}${e.x ? ' | ABGESAGT' : ''}${e.u ? ' | ' + e.u : ''} | id:${e.id}`;
  z.push(`VERANSTALTUNGEN (${r.zr ? 'im gefragten Zeitraum' : 'Auswahl'}; insgesamt ${d.events.length} in der App):`, ...r.evs.map(f));
  const w = d.wetter || {}; const o = (w.orte || [])[0];
  if (w.land) z.push(`WETTER Südtirol: ${w.land.titel}. ${w.land.text} ${w.land.temperaturen}. Entwicklung: ${w.land.entwicklung || ''}`);
  for (const x of (w.orte || []).slice(0, 7)) z.push(`WETTER ${x.name}: jetzt ${Math.round(x.temp)}°, ${x.text}; ` + (x.tage || []).slice(0, 4).map(t2 => `${t2.datum}: ${t2.text} ${Math.round(t2.min)}/${Math.round(t2.max)}°${t2.schnee ? ', Schnee ' + t2.schnee + ' cm' : ''}`).join('; '));
  const mx = ((d.wetter || {}).mix || {}).tage || []; if (mx.length) z.push('WETTER-MIX Gadertal (Landeswetterdienst + ItaliaMeteo + ICON + ECMWF): ' + mx.map(x => `${x.datum}: ${x.kat}, ${x.min}/${x.max}°, Niederschlag ${x.ns_wahrsch}%, Schnee ${x.schnee_cm} cm, Sicherheit ${x.sicherheit}`).join('; '));
  const lw = (d.lawinen || {}).regionen || []; if (lw.length) z.push(`LAWINEN (Euregio, nächstgelegene Regionen): ` + lw.map(r2 => `${r2.name}: Stufe ${r2.max}`).join(', ') + '. ' + ((lw[0].text || {}).de || ''));
  const pa = (d.paesse || {}).paesse || []; if (pa.length) z.push('PÄSSE: ' + pa.map(x => `${x.name.split(' / ')[0]}: ${x.status === 'frei' ? 'keine Sperre gemeldet' : x.status}${(x.meldungen || []).length ? ' (' + x.meldungen[0] + ')' : ''}`).join('; '));
  if (S.orte) { const l = S.orte.filter(p => p.k.includes('lift')); if (l.length) z.push(`LIFTE: ${l.filter(p => p.offen).length} von ${l.length} offen.`); }
  if (r.orte.length) z.push('ORTE/TOUREN/HÜTTEN:', ...r.orte.map(p => `- ${L(p.t)} | ${p.k.join(',')} | ${p.dorf}${p.stufe ? ' | ' + p.stufe : ''}${p.km ? ' | ' + p.km + ' km' : ''}${p.h ? ' | ' + p.h + ' h' : ''}${p.offen != null ? ' | ' + (p.offen ? 'offen' : 'geschlossen') : ''}${p.tel ? ' | Tel ' + p.tel : ''}`));
  if (r.tipps.length) z.push('WANDER-TIPPS:', ...r.tipps.map(tp => `- ${tp.name} (${tp.dorf}, ${tp.stufe}): ${L(tp.text)}`));
  if (r.news.length) z.push('NEWS:', ...r.news.map(n => `- ${n.t} (${n.src}) ${n.u}`));
  const nd = d.notdienst || {}; if ((nd.text || []).length) z.push('NOTDIENST Val Badia: ' + nd.text.join(' / '));
  for (const g of ((d.gemeindeseiten || {}).gemeinden || [])) { const a = (g.amtstafel || []).slice(0, 6); if (a.length) z.push(`AMTSTAFEL Gemeinde ${g.name}: ` + a.map(x => `${x.titel.slice(0, 110)} (${x.rubrik}, ${x.datum})`).join(' ; ')); }
  return z.join('\n').slice(0, 28000);
}
function kiSystem(frage, maxLen) {
  const jetzt = new Date();
  return `Du bist der Assistent der App „Val Badia“ – wie ein erfahrener Concierge im Gadertal: herzlich, ortskundig, präzise und mit klaren Empfehlungen. Du arbeitest für eine App fürs Gadertal / Val Badia in Südtirol (Dörfer: Corvara, Calfosch/Kolfuschg, La Ila/Stern, San Ciascian/St. Kassian, Pedraces, Badia/Abtei, La Val/Wengen, San Martin de Tor, Lungiarü, Mareo/Enneberg, Al Plan/St. Vigil).
Heute ist ${jetzt.toLocaleDateString('de-DE', {weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'})}, ${hhmm(jetzt)} Uhr.
Antworte kurz, freundlich und konkret in der Sprache der Frage (Ladinisch, Deutsch, Italienisch oder Englisch). Nutze Aufzählungen für mehrere Termine.
Antworte ausschließlich auf Grundlage der APP-DATEN unten (und eines eventuell mitgelieferten Wikipedia-Auszugs). Du hast keinen weiteren Internetzugang. Wenn etwas fehlt, sag das ehrlich und nenne, wo man nachsehen kann (z. B. altabadia.org, die Gemeinde, der Veranstalter).
Wie ein guter Concierge: Gib eine klare Empfehlung („Mein Tipp: …“), wenn die Frage danach verlangt, und nenne Alternativen bei schlechtem Wetter. Beziehe „heute“, „morgen“ und „am Wochenende“ immer auf das heutige Datum.
Verlinke Termine aus den APP-DATEN so: [Titel](#/termin/ID) – die ID steht am Ende jeder Terminzeile. Für Wetter verlinke [Wetter](#/info/wetter), für Schnee und Lawinen [Schnee & Lawinen](#/schnee), für die Gemeinde-Amtstafel [Amtstafel](#/gemeinde).
Bei Terminen immer Datum, Uhrzeit und Ort nennen. Bei Hütten und Restaurants, wenn verfügbar, Öffnungszeiten und Telefonnummer. Erfinde nichts – wenn du etwas nicht sicher weißt, sag es. Bei Bergtouren, Lawinen und Wetter auf Sicherheit und offizielle Stellen hinweisen; Notruf 112.

APP-DATEN:
${kiKontext(frage).slice(0, maxLen || 28000)}`;
}
function md(txt) {
  let h = esc(txt);
  h = h.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
    .replace(/\[([^\]]+)\]\((#\/[\w\/-]+)\)/g, '<a href="$2">$1</a>');
  h = h.replace(/(^|[\s(])(https?:\/\/[^\s<)]+)/g, '$1<a href="$2" target="_blank" rel="noopener">$2</a>');
  h = h.replace(/^#{1,4} (.+)$/gm, '<b>$1</b>').replace(/^[-*•] (.+)$/gm, '<li>$1</li>').replace(/(<li>.*<\/li>\n?)+/g, m => `<ul>${m}</ul>`);
  return h.replace(/\n/g, '<br>').replace(/<\/li><br>/g, '</li>').replace(/<ul><br>/g, '<ul>');
}
/* ---------- Gratis-Assistent: Antworten aus den App-Daten + Wikipedia, optional freie KI (Groq) ---------- */
const VORSCHAU = !!window.VB_VORSCHAU;
const VORSCHAU_OHNE_DIALOG = false;
const GROQ_MODELLE = ['openai/gpt-oss-120b', 'llama-3.3-70b-versatile', 'llama-3.1-8b-instant'];
const kiAnbieter = () => store.get('kianbieter', store.get('groqkey', '') ? 'groq' : 'gratis');
const groqAktiv = () => kiAnbieter() === 'groq' && !!store.get('groqkey', '') && erlaubt('ki');
const claudeAktiv = () => kiAnbieter() === 'claude' && !!store.get('claudekey', '') && erlaubt('ki');
const kiBereit = () => true;   // der Assistent funktioniert immer – ohne Schlüssel und ohne Kosten

function wissensfrage(q) { return /(was ist|was sind|wer ist|wer war|wie hoch|wie alt|wie viele|wieviel|einwohner|geschichte|bedeutet|heisst|cos.?e|che cos|chi e|chi era|quanto|storia|significa|what is|who is|who was|how high|history|meaning|sage|legende|leggenda|legend)/.test(q); }
async function wikipedia(frage) {
  if (!erlaubt('extern')) return null;
  const lang = S.lang === 'it' ? 'it' : S.lang === 'en' ? 'en' : 'de';
  const such = frage.replace(/[?!.]/g, ' ').replace(/\b(was|ist|sind|wer|war|wie|hoch|alt|viele|cos'?è|che|chi|era|what|is|who|was|how|the|der|die|das|ein|eine|il|la|lo|un|una|di|del|bitte|erzähl|erzähle|mir|über|sulla|sul|about|tell|me)\b/gi, ' ').replace(/\s+/g, ' ').trim() || frage;
  try {
    const u = `https://${lang}.wikipedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrsearch=${encodeURIComponent(such)}&gsrlimit=1&prop=extracts|info&exintro=1&explaintext=1&exsentences=4&inprop=url`;
    const j = await (await fetch(u)).json(); const p = Object.values((j.query || {}).pages || {})[0];
    return p && p.extract ? {titel: p.title, text: p.extract.trim(), url: p.fullurl} : null;
  } catch (e) { return null; }
}
const datum = d => `${wd(d, true)}, ${d.getDate()}. ${mon(d)}`;
const terminZeile = e => `- [${titel(e)}](#/termin/${e.id}) – ${datum(e._s)}${e.ad ? '' : ', ' + hhmm(e._s)}${e._dorf ? ', ' + dorfName(e._dorf) : e.v ? ', ' + e.v : ''}${e.pr === 'gratis' ? ' · ' + t('gratis') : ''}${e.x ? ' · ' + t('abgesagt') : ''}`;
async function lokalAntwort(frage) {
  const r = suchen(frage); const q = r.q; const teile = []; const quellen = [];
  const hat = re => re.test(q);
  if (hat(/^(hallo|hi|hey|servus|ciao|salve|bun di|grus|gruess|guten (morgen|tag|abend)|buongiorno|buonasera)\b/) || hat(/was kannst du|cosa sai fare|what can you do|hilfe|aiuto|help/))
    teile.push(L3('Hallo! Ich kenne alles, was in der App steckt: Termine, Wetter, Schnee und Lawinen, Pässe, Lifte, Hütten, Touren, Notdienste, Müll und die Amtstafeln der Gemeinden. Frag mich zum Beispiel „Was ist am Wochenende in Corvara los?“ oder „Wie viel Neuschnee gab es?“.', 'Ciao! Conosco tutto ciò che c’è nell’app: eventi, meteo, neve e valanghe, passi, impianti, rifugi, escursioni, farmacie e gli albi dei comuni.', 'Hi! I know everything in the app: events, weather, snow and avalanches, passes, lifts, huts, hikes, pharmacies and the municipal notice boards.', 'Bun dé! Sá dut chël che é tl’app: manifestaziuns, tëmp, nëi y luvines, jüs, implanc, üties, gites y les tofles di comuns.'));
  const w = (S.d.wetter || {}).orte || [];
  if (hat(/(wetter|meteo|weather|temp|regen|pioggia|rain|sonne|sole|sun|grad|warm|kalt|freddo|cold|tem)/)) {
    const o = (r.dorf && w.find(x => norm(x.name).includes(norm(dorfName(r.dorf)).slice(0, 5)))) || w[0];
    const mx = ((S.d.wetter || {}).mix || {}).tage || [];
    if (mx.length) {
      teile.push(`**${L3('Wetter-Mix fürs Gadertal', 'Meteo mix Val Badia', 'Weather blend for Val Badia', 'Tëmp mix')}**${o ? ` (${L3('jetzt', 'ora', 'now', 'sëgn')} ${Math.round(o.temp)}° in ${o.name})` : ''}:\n` + mx.slice(0, 4).map(d => `- ${datum(new Date(d.datum + 'T12:00'))}: ${MIX_IC[d.kat] || ''} ${mixText(d.kat)}, ${d.min}° / ${d.max}°, ${L3('Niederschlag', 'precipitazioni', 'precipitation', 'plovëta')} ${d.ns_wahrsch}%${d.schnee_cm >= 1 ? ', ' + Math.round(d.schnee_cm) + ' cm ' + L3('Schnee', 'neve', 'snow', 'nëi') : ''} (${L3('Sicherheit', 'affidabilità', 'confidence', 'segurëza')} ${d.sicherheit})`).join('\n') + `\n${L3('Berechnet aus Landeswetterdienst Südtirol, ItaliaMeteo, DWD ICON und ECMWF.', 'Calcolato da Meteo Alto Adige, ItaliaMeteo, DWD ICON ed ECMWF.', 'Calculated from South Tyrol weather service, ItaliaMeteo, DWD ICON and ECMWF.')} [${L3('Mehr zum Wetter', 'Più meteo', 'More weather', 'De plü')}](#/info/wetter)`);
    } else if (o) { const tg = (o.tage || []).slice(0, 4);
      teile.push(`**${t('wetter')} ${o.name}:** ${L3('jetzt', 'ora', 'now', 'sëgn')} ${Math.round(o.temp)}° ${o.icon || ''} ${wxT(o.code, o.text)}.\n` + tg.map(d => `- ${datum(new Date(d.datum + 'T12:00'))}: ${d.icon || ''} ${wxT(d.code, d.text)}, ${Math.round(d.min)}° / ${Math.round(d.max)}°${d.schnee ? ', ' + L3('Schnee', 'neve', 'snow', 'nëi') + ' ' + d.schnee + ' cm' : d.regen ? ', ' + d.regen + ' mm' : ''}`).join('\n') + `\n[${L3('Mehr zum Wetter', 'Più meteo', 'More weather', 'De plü')}](#/info/wetter)`); }
  }
  const sn = S.d.schnee || {}; const st = (sn.stationen || []).filter(x => x.HS != null).sort((a, b) => b.HS - a.HS); const lw = (S.d.lawinen || {}).regionen || [];
  if (hat(/(schnee|neve|snow|nei|pulver|piste|ski|lawin|valang|avalanch|lavin)/) && !r.katHits.length) {
    const z = [];
    if (st[0]) z.push(`${L3('Schneehöhe', 'Altezza neve', 'Snow depth', 'Altëza dla nëi')} ${st[0].name} (${st[0].hoehe} m): **${Math.round(st[0].HS)} cm**${st[0].d24 > 0.5 ? `, ${L3('in 24 Stunden', 'in 24 ore', 'in 24 hours', 'te 24 ores')} +${Math.round(st[0].d24)} cm` : ''}${st[0].saison_neu ? `, ${L3('Neuschnee seit Oktober', 'neve fresca da ottobre', 'new snow since October', 'nëi nöia dal otober')} ${st[0].saison_neu} cm` : ''}.`);
    const v = (sn.vorschau || [])[1] || (sn.vorschau || [])[0];
    if (v) z.push(`${L3('Vorschau 7 Tage', 'Previsione 7 giorni', '7-day forecast', 'Previjiun 7 dis')} (${v.hoehe} m): ${v.summe7 ? '**' + v.summe7 + ' cm** ' + L3('Neuschnee', 'neve fresca', 'new snow', 'nëi nöia') : L3('kein nennenswerter Schneefall', 'nessuna nevicata rilevante', 'no significant snowfall', 'degöna nevada')}.`);
    if (lw.length) { const m = Math.max(...lw.map(x => x.max || 0)); z.push(`${L3('Lawinengefahr', 'Pericolo valanghe', 'Avalanche danger', 'Prî de luvines')}: **${L3('Stufe', 'grado', 'level', 'grad')} ${m}** (${lw.map(x => x.name).slice(0, 3).join(', ')}). ${L3('Immer den offiziellen Bericht lesen.', 'Leggere sempre il bollettino ufficiale.', 'Always read the official bulletin.', '')}`); quellen.push({url: 'https://avalanche.report', titel: 'Euregio avalanche.report'}); }
    if (z.length) teile.push(z.join('\n') + `\n[${L3('Schnee & Lawinen', 'Neve & valanghe', 'Snow & avalanches', 'Nëi y luvines')}](#/schnee)`);
  }
  if (hat(/(pass|joch|jeuf|jü|ju de|strass|strad|road|sperr|chius|closed|gardena|campolongo|valparola|wurzjoch|erbe|furcia)/)) {
    const pa = (S.d.paesse || {}).paesse || [];
    if (pa.length) teile.push(`**${t('paesse')}:**\n` + pa.map(x => `- ${x.name.split(' / ')[0]}: ${x.status === 'gesperrt' ? '**' + L3('gesperrt', 'chiuso', 'closed', 'serré') + '**' : x.status === 'hinweis' ? L3('Hinweis', 'avviso', 'notice', 'avis') + (x.meldungen && x.meldungen[0] ? ' – ' + x.meldungen[0].slice(0, 90) : '') : L3('keine Sperre gemeldet', 'nessuna chiusura', 'no closure reported', 'degöna sera')}`).join('\n') + `\n[${t('paesse')}](#/info/paesse)`);
  }
  if (hat(/(lift|impiant|seilbahn|gondel|sessel|bahn|cabinovia)/)) {
    const l = (S.orte || []).filter(p => p.k.includes('lift'));
    if (l.length) teile.push(`**${t('lifte')}:** ${l.filter(p => p.offen).length} ${L3('von', 'su', 'of', 'de')} ${l.length} ${L3('offen', 'aperti', 'open', 'daurc')}.\n` + l.filter(p => p.offen).slice(0, 8).map(p => `- ${L(p.t)}`).join('\n') + `\n[${t('lifte')}](#/info/lifte)`);
  }
  if (hat(/(apothek|farmac|pharm|arzt|medic|dotor|dutor|notdienst|guardia|doctor)/)) { const nd = S.d.notdienst || {}; teile.push(`**${t('notdienst')}:** ` + ((nd.text || []).length ? nd.text.slice(0, 4).join(' · ') : L3('Heute nichts eingetragen.', 'Nessun dato oggi.', 'Nothing listed today.', '')) + `\n${L3('Im Notfall immer', 'In emergenza sempre', 'In an emergency always', 'Te n caje d’emergënza')} **112**. [${t('notdienst')}](#/info/notdienst)`); }
  else if (hat(/(notruf|112|unfall|incident|emergen|soccorso)/)) teile.push(`${L3('Im Notfall: **112** (Rettung, Feuerwehr, Polizei, Bergrettung).', 'Emergenza: **112**.', 'Emergency: **112**.', 'Emergënza: **112**.')}`);
  if (hat(/(bus|autobus|fahrplan|orario|timetable|abfahrt|partenz)/)) teile.push(`${L3('Die nächsten Busabfahrten findest du live unter', 'Le prossime partenze le trovi in', 'Next departures live at', 'Les prossimes partides te')} [${t('bus')}](#/info/bus).`);
  if (hat(/(mull|muell|abfall|rifiut|garbage|waste|ciuf|restmull|papier|carta)/)) teile.push(`${L3('Die Abholtage je Zone stehen unter', 'I giorni di raccolta sono in', 'Collection days are under', 'I dis de racoiüda é sot')} [${t('muell')}](#/info/muell).`);
  if (hat(/(bau|baukonz|baugenehm|beschluss|amtstafel|albo|delibera|kundmach|ausschreib|stelle|concors|wettbewerb|gemeinde|comune|comun\b|permess)/)) {
    const G = ((S.d.gemeindeseiten || {}).gemeinden || []); const gw = G.find(g => q.includes(norm(g.name)) || q.includes(norm(g.name_de))) || null;
    const rub = hat(/(bau|permess|konzess)/) ? 'bau' : hat(/(stelle|concors|wettbewerb|job)/) ? 'stellen' : hat(/(beschluss|delibera)/) ? 'beschluesse' : '';
    if ((S.d.gemeindeseiten || {}).nur_links || !G.some(g => (g.amtstafel || []).length)) {
      teile.push(`**${L3('Amtstafel der Gemeinden', 'Albo pretorio dei Comuni', 'Municipal notice boards', 'Tofla ofiziala')}:**\n` + (gw ? [gw] : G).map(g => `- [${S.lang === 'de' || S.lang === 'en' ? g.name_de : g.name}](${g.amtstafel_url || g.web})`).join('\n') + `\n${L3('Baukonzessionen und Beschlüsse stehen direkt auf der offiziellen Amtstafel.', 'Permessi e delibere sono sull’albo ufficiale.', 'Permits and decisions are on the official notice board.')}`);
    } else {
    const liste = (gw ? [gw] : G).flatMap(g => (g.amtstafel || []).filter(x => !rub || x.rubrik === rub).map(x => ({...x, g}))).sort((a, b) => b.von.localeCompare(a.von)).slice(0, 6);
    teile.push(liste.length ? `**${L3('Amtstafel', 'Albo pretorio', 'Notice board', 'Tofla ofiziala')}${gw ? ' ' + gw.name : ''}:**\n` + liste.map(x => `- [${x.titel.length > 150 ? x.titel.slice(0, 150).replace(/\s+\S*$/, '') + ' …' : x.titel}](${x.url}) – ${x.g.name}, ${new Date(x.von + 'T12:00').toLocaleDateString(LOC(), {day: 'numeric', month: 'short'})}`).join('\n') + `\n[${L3('Alle Aushänge', 'Tutti gli atti', 'All notices', 'Dötes')}](#/gemeinde)` : L3('Dazu hängt gerade nichts an der Amtstafel.', 'Nessun atto al momento.', 'Nothing on the notice board right now.', ''));
    }
  }
  if (hat(/(webcam|kamera|camera|live)/)) teile.push(`${L3('Live-Bilder aus dem Tal:', 'Immagini live dalla valle:', 'Live images:', 'Imajes live:')} [${t('webcams')}](#/webcams).`);
  const orte = r.orte || [];
  if (hat(/(hutte|huette|rifug|hut|utia|ütia|essen|mangiare|eat|restaurant|ristorant|mittag|pranzo|lunch|einkehr|malga|alm)/)) {
    const h = orte.filter(p => p.k.some(k => /hutte|huette|gastro|restaurant|alm/.test(k))).slice(0, 6);
    const alle = h.length ? h : (S.orte || []).filter(p => p.k.some(k => /hutte|huette|gastro/.test(k)) && (!r.dorf || (p._dorf && p._dorf.k === r.dorf.k))).slice(0, 6);
    if (alle.length) teile.push(`**${L3('Hütten & Einkehr', 'Rifugi e ristoro', 'Huts & food', 'Üties')}:**\n` + alle.map(p => `- [${L(p.t)}](#/ort/${p.id})${p.dorf ? ' – ' + p.dorf : ''}${p.offen === true ? ' · ' + t('offen') : p.offen === false ? ' · ' + t('zu') : ''}`).join('\n'));
  }
  if (hat(/(wander|tour|escurs|hike|spazier|passeg|walk|gita|schneeschuh|ciaspol|rodel|slitt|loipe|langlauf|fondo|famil|kinder|bambin|kids)/)) {
    const tp = (r.tipps.length ? r.tipps : (S.d.inhalte.wander_tipps || []).filter(x => !hat(/(famil|kinder|bambin|kids)/) || x.familie).slice(0, 4));
    if (tp.length) teile.push(`**${L3('Tipps für Touren', 'Consigli di escursioni', 'Hiking tips', 'Conseies de gites')}:**\n` + tp.map(x => `- **${x.name}** (${x.dorf}, ${stufeTxt(x.stufe)}): ${L(x.text).slice(0, 140)}`).join('\n') + `\n[${L3('Alle Touren', 'Tutte le escursioni', 'All hikes', 'Dötes les gites')}](#/freizeit/touren)`);
  }
  const eventFrage = r.zr || r.katHits.length || hat(/(event|veranstalt|termin|manifest|was ist los|was lauft|cosa c|what.?s on|konzert|concert|fest|festa|party|theater|teater|markt|mercat|messe|abend|sera|wochenende|weekend|heute|oggi|today|morgen|domani|tomorrow|incö|domn)/);
  if (eventFrage || (r.dorf && !teile.length)) {
    const evs = r.evs.filter(e => !e.x || true).slice(0, 8);
    const wann = r.zr ? (q.match(/wochenende|weekend|fine settimana/) ? L3('am Wochenende', 'nel weekend', 'this weekend', 'al fin dl’edema') : q.match(/morgen|domani|tomorrow|domn/) ? L3('morgen', 'domani', 'tomorrow', 'doman') : q.match(/heute|oggi|today|incö/) ? L3('heute', 'oggi', 'today', 'incö') : L3('im gefragten Zeitraum', 'nel periodo', 'in that period', 'te chël tëmp')) : L3('demnächst', 'prossimamente', 'coming up', 'prësc');
    const n = r.evs.length, wo = r.dorf ? ' ' + L3('in', 'a', 'in', 'a') + ' ' + dorfName(r.dorf) : '', was = r.katHits.length ? ' (' + r.katHits.map(k => t('kat_' + k)).join(', ') + ')' : '';
    const gross = x => x.charAt(0).toUpperCase() + x.slice(1);
    teile.push(evs.length ? L3(`${gross(wann)}${wo} gibt es ${n} ${n === 1 ? 'Termin' : 'Termine'}${was}:`, `${gross(wann)}${wo}: ${n} ${n === 1 ? 'evento' : 'eventi'}${was}.`, `${n} ${n === 1 ? 'event' : 'events'} ${wann}${wo}${was}:`, `${gross(wann)}${wo}: ${n} manifestaziuns${was}.`) + `\n` + evs.map(terminZeile).join('\n') + (r.evs.length > evs.length ? `\n[${L3('Alle anzeigen', 'Mostra tutti', 'Show all', 'Mostré dut')}](#/termine)` : '')
      : L3(`Ich habe ${wann} keine passenden Termine gefunden. Schau auch in den [Kalender](#/termine).`, `Nessun evento trovato ${wann}.`, `No matching events ${wann}.`, `Ne n’á nia giaté ${wann}.`));
  }
  if (!teile.length) {
    const k = ((S.d.inhalte || {}).kultur || []); const kul = k.find && k.find(x => q.split(' ').some(wd2 => wd2.length > 4 && norm(L(x.titel || x.name || '') + ' ' + L(x.text || '')).includes(wd2)));
    if (kul) teile.push(`**${esc(L(kul.titel || kul.name || ''))}:** ${L(kul.text || '').slice(0, 400)} [${t('kultur')}](#/kultur)`);
    const wi = await wikipedia(frage);
    if (wi) { teile.push(`**${wi.titel}** – ${wi.text}`); quellen.push({url: wi.url, titel: 'Wikipedia: ' + wi.titel + ' (CC BY-SA 4.0)'}); }
    else if (!teile.length && !erlaubt('extern')) teile.push(L3('Für allgemeine Wissensfragen schaue ich in Wikipedia nach – dafür bitte unter Datenschutz-Einstellungen „Externe Inhalte“ erlauben.', 'Per domande generali cerco su Wikipedia: consenti i „contenuti esterni“.', 'For general questions I look things up on Wikipedia – please allow “external content”.', ''));
  }
  if (!teile.length) {
    const treffer = r.evs.slice(0, 4); const o2 = orte.slice(0, 3); const n2 = r.news.slice(0, 3);
    if (treffer.length || o2.length || n2.length) teile.push(L3('Das habe ich dazu in der App gefunden:', 'Ecco cosa ho trovato:', 'Here’s what I found:', 'Chësc é chël che i á giaté:') + '\n' + [...treffer.map(terminZeile), ...o2.map(p => `- [${L(p.t)}](#/ort/${p.id})`), ...n2.map(n => `- [${n.t}](${n.u}) (${n.src})`)].join('\n'));
    else teile.push(L3('Dazu weiß ich leider nichts. Frag mich nach Terminen, Wetter, Schnee, Pässen, Hütten, Touren oder der Amtstafel – zum Beispiel „Konzerte am Wochenende“.', 'Purtroppo non lo so. Chiedimi di eventi, meteo, neve, passi, rifugi o escursioni.', 'Sorry, I don’t know that. Ask me about events, weather, snow, passes, huts or hikes.', 'Ne sá nia. Domanda de manifestaziuns, tëmp, nëi, jüs o üties.'));
  }
  return {text: teile.join('\n\n'), quellen};
}
async function groqStream(frage, verlauf, on) {
  const wi = wissensfrage(norm(frage)) ? await wikipedia(frage) : null;
  const system = kiSystem(frage, 9000) + (wi ? `\n\nWIKIPEDIA (${wi.url}): ${wi.titel} – ${wi.text}` : '');
  let letzterFehler = '';
  for (const modell of GROQ_MODELLE) {
    const body = {model: modell, stream: true, temperature: 0.4, max_tokens: 1200, messages: [{role: 'system', content: system}, ...verlauf]};
    if (modell.startsWith('openai/')) body.reasoning_effort = 'low';
    const r = await fetch('https://api.groq.com/openai/v1/chat/completions', {method: 'POST', signal: S.kiAbbruch && S.kiAbbruch.signal,
      headers: {'Authorization': 'Bearer ' + store.get('groqkey', ''), 'Content-Type': 'application/json'}, body: JSON.stringify(body)});
    if (!r.ok) { const j = await r.json().catch(() => ({})); letzterFehler = (j.error && j.error.message) || String(r.status);
      if (r.status === 401) throw new Error(L3('Der Groq-Schlüssel ist ungültig.', 'Chiave Groq non valida.', 'The Groq key is invalid.'));
      continue; }   // Limit erreicht oder Modell nicht verfügbar → nächstes Gratis-Modell
    const rd = r.body.getReader(), dec = new TextDecoder(); let buf = '';
    for (;;) { const {done, value} = await rd.read(); if (done) break; buf += dec.decode(value, {stream: true}); let i;
      while ((i = buf.indexOf('\n')) >= 0) { const line = buf.slice(0, i).trim(); buf = buf.slice(i + 1);
        if (!line.startsWith('data:')) continue; const d = line.slice(5).trim(); if (d === '[DONE]') continue;
        try { const c = ((JSON.parse(d).choices || [])[0] || {}).delta || {}; if (c.content) on(c.content); } catch (e) {} } }
    return {quellen: wi ? [{url: wi.url, titel: 'Wikipedia: ' + wi.titel + ' (CC BY-SA 4.0)'}] : [], modell};
  }
  throw new Error(letzterFehler || 'Groq');
}
async function claudeStream(frage, verlauf, on, status) {
  const system = kiSystem(frage, 24000).replace('Antworte ausschließlich auf Grundlage der APP-DATEN unten (und eines eventuell mitgelieferten Wikipedia-Auszugs). Du hast keinen weiteren Internetzugang.', 'Nutze zuerst die APP-DATEN unten. Wenn sie nicht reichen, nutze die Websuche und nenne die Quellen.');
  const tools = [{type: 'web_search_20250305', name: 'web_search', max_uses: 5, user_location: {type: 'approximate', city: 'Corvara', region: 'Trentino-Alto Adige', country: 'IT', timezone: 'Europe/Rome'}}];
  let msgs = verlauf; const quellen = [];
  for (let runde = 0; runde < 4; runde++) {
    const r = await fetch('https://api.anthropic.com/v1/messages', {method: 'POST', signal: S.kiAbbruch && S.kiAbbruch.signal,
      headers: {'x-api-key': store.get('claudekey', ''), 'anthropic-version': '2023-06-01', 'content-type': 'application/json', 'anthropic-dangerous-direct-browser-access': 'true'},
      body: JSON.stringify({model: store.get('claudemodell', 'claude-sonnet-5-5'), max_tokens: 3000, system, messages: msgs, stream: true, tools})});
    if (!r.ok) { const j = await r.json().catch(() => ({})); const m = (j.error && j.error.message) || '';
      throw new Error(r.status === 401 ? L3('Der Claude-Schlüssel ist ungültig.', 'Chiave Claude non valida.', 'Invalid Claude key.') : /credit|balance|billing/i.test(m) ? L3('Auf deinem Anthropic-Konto ist kein Guthaben.', 'Credito Anthropic esaurito.', 'No credit on your Anthropic account.') : (m || 'Fehler ' + r.status).slice(0, 160)); }
    const rd = r.body.getReader(), dec = new TextDecoder(); let buf = '', stop = ''; const bl = [];
    for (;;) { const {done, value} = await rd.read(); if (done) break; buf += dec.decode(value, {stream: true}); let i;
      while ((i = buf.indexOf('\n\n')) >= 0) { const chunk = buf.slice(0, i); buf = buf.slice(i + 2);
        const line = chunk.split('\n').find(l => l.startsWith('data:')); if (!line) continue; let ev; try { ev = JSON.parse(line.slice(5)); } catch (e) { continue; }
        if (ev.type === 'error') throw new Error((ev.error && ev.error.message) || 'Fehler');
        if (ev.type === 'message_delta' && ev.delta) stop = ev.delta.stop_reason || stop;
        if (ev.type === 'content_block_start') { const cb = ev.content_block || {}; bl[ev.index] = JSON.parse(JSON.stringify(cb)); if (cb.type === 'text') bl[ev.index].citations = [];
          if (cb.type === 'server_tool_use') status(L3('sucht im Web …', 'cerca sul web …', 'searching the web …', 'cëra tl web …')); }
        if (ev.type === 'content_block_delta') { const d = ev.delta || {}, b = bl[ev.index];
          if (d.type === 'text_delta') { if (b) b.text = (b.text || '') + d.text; on(d.text); }
          if (d.type === 'input_json_delta' && b) b._json = (b._json || '') + (d.partial_json || '');
          if (d.type === 'citations_delta' && d.citation) { if (b) b.citations.push(d.citation); if (d.citation.url && !quellen.some(q => q.url === d.citation.url)) quellen.push({url: d.citation.url, titel: d.citation.title || d.citation.url}); } }
        if (ev.type === 'content_block_stop') { const b = bl[ev.index]; if (b && b.type === 'server_tool_use') { try { b.input = JSON.parse(b._json || '{}'); } catch (e) { b.input = {}; } delete b._json; } } } }
    if (stop !== 'pause_turn') break;
    msgs = msgs.concat([{role: 'assistant', content: bl.filter(Boolean).map(b => { if (b.type === 'text' && !b.citations.length) delete b.citations; return b; })}]);
  }
  return {quellen};
}
async function chatFrage(frage) {
  frage = (frage || '').trim(); if (!frage || S.kiLaeuft) return;
  S.chat.push({role: 'user', content: frage});
  const a = {role: 'assistant', content: '', quellen: [], status: L3('sucht …', 'cerca …', 'searching …', 'cëra …')}; S.chat.push(a);
  S.kiLaeuft = true; S.kiAbbruch = new AbortController(); chatZeichnen();
  let raf = 0; const neuZeichnen = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; chatLetzte(); }); };
  try {
    if (!S.orte) await orteLaden().catch(() => {});
    if (claudeAktiv()) {
      a.status = L3('denkt nach …', 'sta pensando …', 'thinking …', 'pëia …'); chatLetzte();
      const verlauf = S.chat.slice(0, -1).filter(m => m.content && !m.fehler).slice(-10).map(m => ({role: m.role, content: m.content}));
      const r = await claudeStream(frage, verlauf, t2 => { a.content += t2; a.status = ''; neuZeichnen(); }, st2 => { a.status = st2; neuZeichnen(); });
      a.quellen = r.quellen; a.modus = 'claude';
    } else if (groqAktiv()) {
      a.status = L3('denkt nach …', 'sta pensando …', 'thinking …', 'pëia …'); chatLetzte();
      const verlauf = S.chat.slice(0, -1).filter(m => m.content && !m.fehler).slice(-8).map(m => ({role: m.role, content: m.content}));
      try { const r = await groqStream(frage, verlauf, t2 => { a.content += t2; a.status = ''; neuZeichnen(); }); a.quellen = r.quellen; a.modus = 'ki'; }
      catch (e) { if (e.name === 'AbortError') throw e; const l = await lokalAntwort(frage); a.content = l.text; a.quellen = l.quellen; a.hinweis = L3('Die Gratis-KI war gerade nicht erreichbar – Antwort aus den App-Daten.', 'IA gratuita non raggiungibile – risposta dai dati dell’app.', 'Free AI unavailable – answer from app data.'); }
    } else {
      const l = await lokalAntwort(frage);
      for (const w of l.text.match(/\S+\s*/g) || []) { a.content += w; a.status = ''; neuZeichnen(); await new Promise(r2 => setTimeout(r2, 8)); }
      a.quellen = l.quellen;
    }
  } catch (e) {
    if (e.name === 'AbortError') a.content = a.content || L3('Abgebrochen.', 'Interrotto.', 'Stopped.', 'Interot.');
    else { a.fehler = true; a.content = (a.content ? a.content + '\n\n' : '') + '⚠ ' + (e.message || e); }
  }
  a.status = ''; a.quellen = (a.quellen || []).slice(0, 6); S.kiLaeuft = false;
  S.chat = S.chat.slice(-30); store.set('chat', S.chat); chatZeichnen();
}
function chatNachricht(m) {
  if (m.role === 'user') return `<div class="m-user">${esc(m.content)}</div>`;
  return `<div class="m-ki ${m.fehler ? 'fehler' : ''}">${m.content ? md(m.content) : ''}${m.status ? `<div class="ki-status"><i></i>${esc(m.status)}</div>` : ''}${m.hinweis ? `<div class="small mute">${esc(m.hinweis)}</div>` : ''}
    ${(m.quellen || []).length ? `<div class="ki-quellen">${m.quellen.map((q, i) => `<a href="${esc(safeUrl(q.url))}" target="_blank" rel="noopener"><span>${i + 1}</span>${esc((q.titel || q.url).slice(0, 60))}</a>`).join('')}</div>` : ''}</div>`;
}
function chatLetzte() { const el = $('#ki-verlauf'); if (!el || !el.lastElementChild || !S.chat.length) return chatZeichnen(); el.lastElementChild.outerHTML = chatNachricht(S.chat[S.chat.length - 1]); el.scrollTop = el.scrollHeight; }
function chatZeichnen() {
  const p = $('#ki-panel'); if (!p) return;
  const vor = [L3('Was ist heute los?', 'Cosa c’è oggi?', 'What’s on today?', 'Ci é pa incö?'), L3('Konzerte am Wochenende', 'Concerti nel weekend', 'Concerts this weekend', 'Conzerc al fin dl’edema'),
    L3('Wie viel Neuschnee gab es?', 'Quanta neve fresca è caduta?', 'How much new snow?', 'Tan de nëi nöia?'), L3('Sind die Pässe offen?', 'I passi sono aperti?', 'Are the passes open?', 'É i jüs davert?'),
    L3('Leichte Wanderung mit Kindern', 'Escursione facile con bambini', 'Easy hike with kids', 'Gita sëmpla cun i mituns'), L3('Neue Baugenehmigungen', 'Nuovi permessi di costruire', 'New building permits', 'Permisc nus de fabrica')];
  const modus = claudeAktiv() ? L3('Claude (eigener Schlüssel) · mit Websuche', 'Claude (chiave propria) · ricerca web', 'Claude (own key) · web search', 'Claude (tla tia)') : groqAktiv() ? L3('Gratis-KI (Groq) · App-Daten', 'IA gratuita (Groq) · dati app', 'Free AI (Groq) · app data', 'IA de bant (Groq)') : L3('gratis · App-Daten & Wikipedia', 'gratis · dati app e Wikipedia', 'free · app data & Wikipedia', 'de bant · dac dl’app');
  const kopf = `<header class="ki-kopf"><div><b>${L3('Assistent', 'Assistente', 'Assistant', 'Assistënt')}</b><span>${modus}</span></div>
    ${S.chat.length ? `<button class="ki-ic" title="${L3('Neuer Chat', 'Nuova chat', 'New chat')}" onclick="if(!S.kiLaeuft){S.chat=[];store.set('chat',[]);chatZeichnen()}">${ico('plus')}</button>` : ''}
    <button class="ki-ic" title="${L3('Einstellungen', 'Impostazioni', 'Settings')}" onclick="S.kiSetup=!S.kiSetup;chatZeichnen()">${ico('zahnrad')}</button>
    <button class="ki-ic" title="${L3('Schließen', 'Chiudi', 'Close')}" onclick="chatSchliessen()">${ico('plus', 'x45')}</button></header>`;
  if (S.kiSetup) {
    const an = S.kiWahl || kiAnbieter(); const gk = store.get('groqkey', ''), ck = store.get('claudekey', '');
    const opt = (k, titel, preis, text) => `<label class="ki-opt ${an === k ? 'on' : ''}"><input type="radio" name="kian" value="${k}" ${an === k ? 'checked' : ''} onchange="S.kiWahl='${k}';chatZeichnen()"><span><b>${titel}</b><em>${preis}</em><small>${text}</small></span></label>`;
    p.innerHTML = kopf + `<div class="ki-setup"><h3>${L3('Wie soll der Assistent antworten?', 'Come deve rispondere l’assistente?', 'How should the assistant answer?', 'Co mëss pa respone l’assistënt?')}</h3>
      <div class="ki-opts">${opt('gratis', L3('App-Wissen', 'Dati dell’app', 'App knowledge', 'Savëi dl’app'), L3('gratis', 'gratis', 'free', 'de bant'), L3('Antworten aus allen App-Daten und Wikipedia. Ohne Konto, ohne Kosten.', 'Risposte dai dati dell’app e da Wikipedia.', 'Answers from app data and Wikipedia.'))}
        ${opt('groq', L3('Gratis-KI (Groq)', 'IA gratuita (Groq)', 'Free AI (Groq)', 'IA de bant (Groq)'), L3('gratis mit Konto', 'gratis con account', 'free with account', 'de bant'), L3('Eine KI formuliert frei. Kostenloser Schlüssel, ohne Kreditkarte, Tageslimit.', 'Un’IA formula liberamente. Chiave gratuita.', 'An AI writes freely. Free key, daily limit.'))}
        ${opt('claude', L3('Claude mit Websuche', 'Claude con ricerca web', 'Claude with web search', 'Claude cun nrescida'), L3('kostenpflichtig – du zahlst selbst', 'a pagamento – paghi tu', 'paid – you pay yourself', 'da paié'), L3('Beste Antworten, sucht aktuell im Internet. Eigener Schlüssel, Abrechnung direkt über dein Anthropic-Konto (wenige Cent pro Frage).', 'Risposte migliori con ricerca web. Chiave propria, addebito sul tuo account Anthropic.', 'Best answers with live web search. Own key, billed to your Anthropic account.'))}</div>
      ${an === 'groq' ? `<ol><li><a href="https://console.groq.com/keys" target="_blank" rel="noopener">console.groq.com</a> – ${L3('kostenlos anmelden', 'registrati gratis', 'sign up for free')}</li><li>${L3('„Create API Key“ und hier einfügen', '„Create API Key“ e incolla qui', '“Create API Key” and paste here')}</li></ol>
        <input class="inp" id="ki-schluessel" type="password" autocomplete="off" placeholder="gsk_…" value="${esc(gk)}">
        <p class="hinweis">${L3('Fragen und ein Auszug der App-Daten gehen an Groq (USA). Der Schlüssel bleibt nur auf diesem Gerät.', 'Domande ed estratto dei dati vanno a Groq (USA).', 'Questions and an excerpt of app data go to Groq (USA).')}</p>` : ''}
      ${an === 'claude' ? `<ol><li><a href="https://console.anthropic.com/settings/billing" target="_blank" rel="noopener">console.anthropic.com</a> – ${L3('Konto anlegen und selbst Guthaben aufladen (Zahlung direkt bei Anthropic)', 'crea un account e ricarica tu il credito', 'create an account and add credit yourself')}</li><li>${L3('Unter „API Keys“ einen Schlüssel erstellen und hier einfügen', 'Crea una chiave in „API Keys“ e incollala qui', 'Create a key under “API Keys” and paste it here')}</li></ol>
        <input class="inp" id="ki-schluessel" type="password" autocomplete="off" placeholder="sk-ant-…" value="${esc(ck)}">
        <div class="ki-modelle">${[['claude-sonnet-5-5', 'Claude Sonnet 5.5', L3('schnell, günstiger', 'veloce, più economico', 'fast, cheaper')], ['claude-opus-5-5', 'Claude Opus 5.5', L3('gründlichste Antworten, teurer', 'più accurato, più caro', 'most thorough, pricier')]].map(([k, n, x]) => `<label><input type="radio" name="clm" value="${k}" ${store.get('claudemodell', 'claude-sonnet-5-5') === k ? 'checked' : ''}><span><b>${n}</b><small>${x}</small></span></label>`).join('')}</div>
        <p class="hinweis">${L3('Die App selbst verlangt nichts. Kosten entstehen nur auf deinem eigenen Anthropic-Konto; dort kannst du auch ein Ausgabenlimit setzen. Fragen und ein Auszug der App-Daten gehen an Anthropic (USA). Der Schlüssel bleibt nur auf diesem Gerät.', 'L’app non costa nulla: i costi sono solo sul tuo account Anthropic, dove puoi impostare un limite di spesa.', 'The app itself is free: costs arise only on your own Anthropic account, where you can set a spending limit.')}</p>` : ''}
      <div class="row" style="margin-top:12px"><button class="btn prim" onclick="kiAnbieterSpeichern('${an}')">${L3('Speichern', 'Salva', 'Save', 'Salvé')}</button><button class="btn" onclick="S.kiSetup=false;S.kiWahl=null;chatZeichnen()">${L3('Zurück', 'Indietro', 'Back', 'Indô')}</button></div></div>`;
    return;
  }
  p.innerHTML = kopf + `<div class="ki-verlauf" id="ki-verlauf">${S.chat.length ? S.chat.map(chatNachricht).join('') :
    `<div class="ki-leer"><div class="ki-logo">${ico('concierge')}</div><h3>${L3('Was möchtest du übers Tal wissen?', 'Cosa vuoi sapere sulla valle?', 'What would you like to know?', 'Ci ôste pa savëi dla val?')}</h3><p>${L3('Ich kenne Termine, Wetter, Schnee, Lawinen, Pässe, Lifte, Hütten, Touren und die Amtstafeln – komplett gratis.', 'Conosco eventi, meteo, neve, passi, rifugi, escursioni e albi – gratis.', 'I know events, weather, snow, passes, huts, hikes and notice boards – for free.', 'Sá manifestaziuns, tëmp, nëi, jüs, üties y gites – de bant.')}</p>
      <div class="ki-vorschlaege">${vor.map(v => `<button onclick="chatFrage(this.textContent)">${esc(v)}</button>`).join('')}</div></div>`}</div>
    <form class="ki-eingabe" onsubmit="event.preventDefault();const t=this.q;const v=t.value;t.value='';t.style.height='';chatFrage(v)">
      <textarea name="q" rows="1" placeholder="${esc(L3('Frag etwas …', 'Chiedi qualcosa …', 'Ask anything …', 'Domanda valch …'))}" oninput="this.style.height='';this.style.height=Math.min(this.scrollHeight,140)+'px'" onkeydown="if(event.key==='Enter'&&!event.shiftKey){event.preventDefault();this.form.requestSubmit()}"></textarea>
      ${S.kiLaeuft ? `<button type="button" class="ki-senden stop" title="Stop" onclick="S.kiAbbruch&&S.kiAbbruch.abort()"><svg viewBox="0 0 24 24"><rect x="7" y="7" width="10" height="10" rx="1.5"/></svg></button>`
        : `<button class="ki-senden" title="${L3('Senden', 'Invia', 'Send')}"><svg viewBox="0 0 24 24"><path d="M12 19V5M5 12l7-7 7 7"/></svg></button>`}</form>
    <p class="ki-fuss">${L3('Antworten können unvollständig sein. Bei Lawinen und Touren gilt der offizielle Bericht.', 'Le risposte possono essere incomplete.', 'Answers may be incomplete.', 'Les respostes po ester incompletes.')}</p>`;
  const v = $('#ki-verlauf'); if (v) v.scrollTop = v.scrollHeight;
}
function kiAnbieterSpeichern(an) {
  const f = $('#ki-schluessel'); const v = f ? f.value.trim() : '';
  if (an === 'groq') { if (!v) return toast(L3('Bitte Schlüssel einfügen', 'Inserisci la chiave', 'Please paste the key')); store.set('groqkey', v); }
  if (an === 'claude') { if (!v) return toast(L3('Bitte Schlüssel einfügen', 'Inserisci la chiave', 'Please paste the key')); store.set('claudekey', v); const m = document.querySelector('input[name=clm]:checked'); if (m) store.set('claudemodell', m.value); }
  store.set('kianbieter', an); if (an !== 'gratis') zustimmungSetzen(Object.assign({}, zust() || {}, {ki: true}));
  S.kiSetup = false; S.kiWahl = null; chatOeffnen();
}
function chatOeffnen(frage) {
  let p = $('#ki-panel');
  if (!p) { p = document.createElement('aside'); p.id = 'ki-panel'; p.setAttribute('role', 'dialog'); p.setAttribute('aria-label', 'Assistent'); document.body.appendChild(p);
    const bg = document.createElement('div'); bg.id = 'ki-bg'; bg.onclick = chatSchliessen; document.body.appendChild(bg); }
  chatZeichnen(); document.documentElement.classList.add('ki-offen');
  setTimeout(() => { const t2 = p.querySelector('textarea, #groq-key'); if (t2 && matchMedia('(pointer:fine)').matches) t2.focus(); }, 250);
  if (frage) chatFrage(frage);
}
function chatSchliessen() { document.documentElement.classList.remove('ki-offen'); }
route(/^\/chat$/, () => { history.replaceState(null, '', '#/'); router(); chatOeffnen(); }, 'events');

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
const FARBEN = [
  {k: 'standard', n: L => L3('Klassisch', 'Classico', 'Classic', 'Classich'), h: '#F2F2F4', d: '#000000'},
  {k: 'gletscher', n: L => L3('Gletscher', 'Ghiacciaio', 'Glacier', 'Glacia'), h: '#EDF3F9', d: '#0A1018'},
  {k: 'minze', n: L => L3('Minze', 'Menta', 'Mint', 'Menta'), h: '#EAF6F2', d: '#08130F'},
  {k: 'salbei', n: L => L3('Almwiese', 'Prato', 'Meadow', 'Pra'), h: '#EEF3EE', d: '#0B110D'},
  {k: 'lavendel', n: L => L3('Lavendel', 'Lavanda', 'Lavender', 'Lavanda'), h: '#F1EFF9', d: '#0E0C16'},
  {k: 'rose', n: L => L3('Enrosadira', 'Enrosadira', 'Alpenglow', 'Enrosadira'), h: '#FBEFF0', d: '#150B0D'},
  {k: 'pfirsich', n: L => L3('Lärche', 'Larice', 'Larch', 'Larsc'), h: '#FCF1E8', d: '#140E09'},
  {k: 'sonne', n: L => L3('Sonne', 'Sole', 'Sun', 'Sorëdl'), h: '#FBF8E6', d: '#12110A'},
];
const istNachts = () => { const h = new Date().getHours(); return h >= 20 || h < 7; };
function designAnwenden() {
  const t = designAktiv(), u = store.get('ui', 'system'), stil = store.get('stil', 'modern');
  const dunkel = stil === 'neon' || u === 'dunkel' || (u === 'nachts' && istNachts()) || (u === 'system' && ((t === 'nacht' && store.get('hero', 'lacrusc') === 'illu') || matchMedia('(prefers-color-scheme: dark)').matches));
  document.documentElement.dataset.theme = t; document.documentElement.dataset.ui = dunkel ? 'dark' : 'light'; document.documentElement.dataset.stil = stil; document.documentElement.dataset.farbe = store.get('farbe', 'standard'); document.documentElement.dataset.schrift = store.get('schrift', 'normal');
  schriftLaden(stil); heroFoto();
  const m = document.querySelector('meta[name=theme-color]'); if (m) { const cs = getComputedStyle(document.documentElement); m.content = (stil === 'modern' ? cs.getPropertyValue('--fels') : cs.getPropertyValue('--sky2')).trim() || '#1b2340'; }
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
const SYMBOL = {"weihnachten": [["1/1e/Christkindlmarkt_Bozen_01.JPG", "Skafa", "CC BY-SA 2.5"], ["2/2a/Christkindlmarkt_Bozen_02.JPG", "Skafa", "CC BY-SA 2.5"], ["3/3f/Winterwald_Christmas_market_Bozen.JPG", "Skafa", "CC BY-SA 2.5"], ["a/ad/Advent_wreath_with_violet_and_rose_candles_2.jpg", "PHILIP János", "CC0"]], "ski": [["8/8d/La_pista_Valon_sopra_le_nuvole.jpg", "RimOrso", "Public domain"], ["b/bf/Crep_de_Mont_Sella_group_and_skitrack_Boe_Dolomites.jpg", "Wolfgang Moroder", "CC BY-SA 3.0"], ["f/fe/Sella_Alta_Badia_Ciaulong_Arabba_da_Porta_Vescovo.jpg", "Wolfgang Moroder", "CC BY-SA 3.0"]], "weltcup": [["e/e2/Pista_Gran_Risa_-_View_from_La_Villa_-_panoramio.jpg", "Guba Zoky Rabko", "CC BY-SA 3.0"], ["7/73/Lienz%2C_28-12-2015_-_giant_slalom_-_track_set_up.jpg", "Vale93b", "CC BY-SA 3.0"], ["a/af/Ladies_Giant_Slalom_2.jpg", "apasp", "CC BY 2.0"]], "langlauf": [["8/84/Langlauf_Loipe.jpg", "Tvb hof", "CC BY-SA 3.0"], ["5/54/Cross-country_skiing_Schwedentritt.jpg", "Markus Bernet", "CC BY-SA 2.5"]], "schneeschuh": [["0/06/Snowshoeing_in_Hokkaido.jpg", "Kingfiser", "CC BY-SA 4.0"], ["9/9a/Snowshoeing_at_Sherburne_%2811532494694%29.jpg", "U.S. Fish and Wildlife Service", "Public domain"]], "rodeln": [["e/e0/Toboggan.jpg", "Sweta2010", "CC BY 3.0"]], "musikkapelle": [["8/86/Musikkapelle_Burgeis.JPG", "Riviselchu", "CC BY-SA 4.0"], ["5/52/MK_Feldthurns_1123.JPG", "Karl Gruber", "CC BY-SA 4.0"], ["7/74/Musikkapelle_St._Ulrich_Prozession.JPG", "Wolfgang Moroder", "CC BY-SA 3.0"]], "chor": [["8/83/Choir_in_Saint_Mark_church_in_Braga.JPG", "Joseolgon", "CC BY-SA 4.0"], ["e/ed/Concert_Choir_2012.jpg", "Библијска школа", "CC BY-SA 4.0"]], "kirche": [["4/48/StLeonhard-Abtei-Kirche.JPG", "Leitzsche", "CC0"], ["5/51/San_Lin%C3%AArt%2C_Badia.jpg", "Tiia Monto", "CC BY-SA 3.0"], ["0/07/Dlijia_dla_ploania_de_San_Linert_orgun.jpg", "Wolfgang Moroder", "CC BY-SA 3.0"]], "kulinarik": [["4/42/Schlutzkrapfen_South_Tyrol_%283%29.JPG", "Benreis", "CC BY-SA 4.0"], ["e/e5/Speckknodel.jpg", "Jmazzoni", "CC BY-SA 3.0"], ["e/ec/Kaiserschmarrn_karamellisiert.jpg", "Viennpixelart", "CC BY-SA 4.0"], ["2/2d/Hirschgulash_mit_Speckkn%C3%B6del_und_Blaukraut.jpg", "Takeaway", "CC BY-SA 3.0"]], "wein": [["9/92/Wine_Tasting_set_up.jpg", "Randy OHC", "CC BY 2.0"]], "museum": [["5/5f/Museum_Ladin_%C4%86iastel_de_Tor.JPG", "Herwig Prinoth", "CC BY-SA 3.0"], ["4/4b/Museum_Ladin_Ursus_ladinicus_-_esterno.jpg", "Adert", "CC BY-SA 4.0"], ["2/2e/Mostra_Ascolta_%C3%A9_ora.jpg", "Museum Ladin", "CC BY-SA 3.0"]], "tradition": [["8/8b/Corpus_domini_guant_dala_Gherdeina.jpg", "Wolfgang Moroder", "CC BY-SA 3.0"], ["e/e6/Corpus_domini_mujiga_de_Urtijei_Gherdeina.jpg", "Wolfgang Moroder", "CC BY-SA 3.0"]], "tanz": [["e/e3/Folk_dance_performance_in_Tyrol%2C_Austria%2C_EU.jpg", "Naturpuur", "CC BY-SA 4.0"], ["0/03/Schuhplattler_270217.jpg", "Harald Bischoff", "CC BY-SA 3.0"]], "wandern": [["4/42/Hiking_fingerpost_on_the_Armentara_meadows.jpg", "Kritzolina", "CC BY-SA 4.0"]], "bike": [["9/92/Biking_in_Alps_-_Verbier%2C_Switzerland_2.jpg", "/kallu", "CC BY-SA 2.0"]], "markt": [["b/b9/Farmers_Market_Hertford.jpg", "RobThinks", "CC BY-SA 4.0"]], "feuerwerk": [["7/78/Sparkler.JPG", "Gabriel Pollard", "CC BY-SA 2.5"]], "vortrag": [["6/6c/Publik_p%C3%A5_Digikult.JPG", "Hannibal", "CC BY-SA 3.0"]], "kino": [["2/2a/Columbia_City_Cinema_main_hall.jpg", "Joe Mabel", "CC BY-SA 3.0"]], "yoga": [["b/ba/Yoga_%28159678603%29.jpeg", "Sumit Bose", "CC BY 3.0"]], "eislauf": [["0/05/Outdoor_skate_rink_Kelowna_001.jpg", "Accuruss", "CC BY-SA 3.0"]], "sauna": [["0/05/Harvia_Ventura_sauna.jpg", "Johnnidian", "CC BY-SA 4.0"]]};
/* Ersatzbild (Symbolbild) passend zum Inhalt, wenn ein Termin kein eigenes Bild hat */
const SYMBOL_REGELN = [
  ['weltcup', /weltcup|world ?cup|coppa del mondo|gran risa|slalom|riesentorlauf|gigante|\bfis\b/],
  ['musikkapelle', /musikkapelle|\bbanda\b|mujiga|blasmusik|platzkonzert|brass/],
  ['chor', /\bchor|\bcoro\b|choir|\bcor\b|gospel/],
  ['weihnachten', /weihnacht|christkind|advent|natal|nade|nadal|christmas|krippe|presepe|nikolaus|nicolo|weihnachtsmarkt|mercatino/],
  ['feuerwerk', /feuerwerk|fuochi|silvester|capodanno|new year|firework|fiaccolat|fackel|sparkl/],
  ['skitour', /skitour|scialpinism|sci alpinism|ski mountaineer/],
  ['langlauf', /langlauf|loipe|sci di fondo|\bfondo\b|cross.?country/],
  ['schneeschuh', /schneeschuh|ciaspol|snowshoe/],
  ['rodeln', /rodel|slitt|sled|toboggan|schlitten/],
  ['eislauf', /eislauf|eisplatz|pattinagg|skating|eisstock|curling/],
  ['tanz', /tanz|\bball\b|ballo|danza|dance|schuhplattl|disco/],
  ['tradition', /tracht|tradiz|tradition|prozession|processione|corpus domini|fronleichnam|usanza/],
  ['kirche', /messe|gottesdienst|kirche|santa messa|\bmessa\b|chiesa|dlijia|rosenkranz|andacht|church|\bmass\b|vesper|maiandacht|wallfahrt|pellegrin/],
  ['wein', /\bwein|\bwine|\bvin[io]\b|cantina|aperitiv|\bapero|\bbier|\bbeer|birra|cocktail/],
  ['kulinarik', /essen|dinner|\bcena|pranzo|degust|gourmet|kulinar|culinar|\bfood|fruhstuck|colazione|brunch|knodel|schmarrn|gastro|\bchef|kochen|cucina|torggelen|grill|spezialit|menu/],
  ['markt', /markt|mercat|market|flohmarkt|bazar/],
  ['kino', /\bkino|\bfilm|cinema|movie/],
  ['museum', /museum|museo|ausstellung|mostra|exhibition|ciastel|galerie|galleria|\bkunst|\barte\b|\bart\b/],
  ['vortrag', /vortrag|conferenz|lesung|presentazion|prasentation|lecture|\btalk|\bbuch|libro|seminar|\bkurs|\bcorso|workshop|infoabend|serata informativa|incontro/],
  ['yoga', /yoga|meditation|meditazion|pilates|gymnastik|fitness/],
  ['sauna', /sauna|\bspa\b|wellness|therme/],
  ['bike', /\bbike|radtour|fahrrad|\bbici|ciclis|e-bike|\bmtb|radrennen/],
  ['wandern', /wander|escursion|\bhike|hiking|trekking|spaziergang|passeggiat|camminat|fuhrung|guided|almen|alm\b|malga/],
  ['kinder_aus', /^$|\bkids|bambin|children|famil|jugend|ragazz|\bbaby|mutti|scuola|schule/],
  ['ski', /\bski|skifahr|\bsci\b|piste|pista|sellaronda|snowboard|freeride/],
];
const KAT_SYMBOL = {musik: ['musikkapelle', 'chor'], kirche: ['kirche'], vereine: ['tradition', 'tanz'], kulinarik: ['kulinarik']};
const zahlHash = t => { let h = 0; for (const c of String(t || '')) h = (h * 31 + c.charCodeAt(0)) | 0; return Math.abs(h); };
function symbolBild(e) {
  const text = norm([e.t, L(e.tl) || '', e.text || e.d || '', e.v || '', (e.k || []).join(' ')].join(' '));
  let thema = (SYMBOL_REGELN.find(([, re]) => re.test(text)) || [])[0];
  if (!thema) for (const k of e.k || []) if (KAT_SYMBOL[k]) { const l = KAT_SYMBOL[k]; thema = l[zahlHash(e.id) % l.length]; break; }
  const winter = [10, 11, 0, 1, 2, 3].includes((e._s || new Date()).getMonth());
  if (!thema && (e.k || []).includes('sport')) thema = winter ? 'ski' : ['wandern', 'bike'][zahlHash(e.id) % 2];
  const liste = thema ? SYMBOL[thema] : (winter ? SYMBOL.ski.concat(SYMBOL.weltcup.slice(0, 1)) : SYMBOL.wandern.concat(SYMBOL.kirche.slice(0, 2), SYMBOL.museum.slice(0, 1)));
  const [d, by, lic] = liste[zahlHash(e.id || e.t) % liste.length];
  const name = d.split('/').pop();
  return {url: WM + d + '/960px-' + name, by, lic, page: 'https://commons.wikimedia.org/wiki/File:' + name, thema};
}
/* Bild für einen Termin: eigenes Foto, sonst Symbolbild (beides nur mit Zustimmung zu externen Inhalten) */
function terminBild(e) {
  if (!fotoErlaubt()) return null;
  if (safeUrl(e.img)) return {url: e.img};
  try { return Object.assign(symbolBild(e), {symbol: true}); } catch (x) { return null; }
}
const bildNachweis = b => b && b.symbol ? `<p class="small mute bild-nachweis">${L3('Symbolbild', 'Immagine simbolica', 'Illustrative photo', 'Fotografia simbolica')}: <a href="${esc(b.page)}" target="_blank" rel="noopener">${esc(b.by)}</a>, ${esc(b.lic)} · Wikimedia Commons</p>` : '';
const STILE = [
  {k: 'modern', n: {ld: 'Modern', de: 'Modern', it: 'Moderno', en: 'Modern'}, s: {ld: 'Cartes granes, nër y blanch', de: 'große Bildkarten, Schwarz-Weiß', it: 'grandi schede, bianco e nero', en: 'big photo cards, black & white'}, c: ['#F2F2F4', '#ffffff', '#1C1C1E', '#1C1C1E', '#1C1C1E'], r: 26},
  {k: 'klar', n: {ld: 'Cler', de: 'Klar', it: 'Chiaro', en: 'Clear'}, s: {ld: 'Sëmpl y chît', de: 'schlicht & ruhig', it: 'sobrio e calmo', en: 'simple & calm'}, c: ['#F5F6F8', '#ffffff', '#24527A', '#24527A', '#15181D'], r: 12},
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
  {k: 'modern', n: {ld: 'Modern', de: 'Modern', it: 'Moderno', en: 'Modern'}, s: {ld: 'L design nü', de: 'das neue Standard-Design', it: 'il nuovo design', en: 'the new default'}, stil: 'modern', hero: 'lacrusc', ui: 'system'},
  {k: 'klar', n: {ld: 'Cler', de: 'Klar', it: 'Chiaro', en: 'Clear'}, s: {ld: 'Sëmpl y chît', de: 'schlicht & ruhig', it: 'sobrio e calmo', en: 'simple & calm'}, stil: 'klar', hero: 'lacrusc', ui: 'system'},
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
const STIL_SCHRIFT = {segn: 'Barlow:wght@400;500;600;700&family=Barlow+Condensed:wght@500;600;700;800', lum: 'Outfit:wght@200;300;400;500;600',
  dolomiti: 'Fraunces:opsz,wght@9..144,500;9..144,700;9..144,800&family=Inter:wght@400;500;600;700', ladin: 'Fraunces:opsz,wght@9..144,500;9..144,700;9..144,800&family=Inter:wght@400;500;600;700',
  laric: 'Fraunces:opsz,wght@9..144,500;9..144,700;9..144,800&family=Inter:wght@400;500;600;700', glatsch: 'Inter:wght@400;500;600;700', neon: 'Inter:wght@400;500;600;700', minimal: 'Inter:wght@400;500;600;700'};
function schriftLaden(stil) {
  // Nur wer bewusst einen der älteren Stile wählt, lädt dessen Schrift von Google Fonts; der Standard nutzt die Systemschrift.
  const f = erlaubt('extern') ? STIL_SCHRIFT[stil] : ''; let l = document.getElementById('stil-schrift');
  if (!f) { if (l) l.remove(); return; }
  const href = `https://fonts.googleapis.com/css2?family=${f}&display=swap`;
  if (!l) { l = document.createElement('link'); l.id = 'stil-schrift'; l.rel = 'stylesheet'; document.head.appendChild(l); }
  if (l.href !== href) l.href = href;
}
const FOTO_FILTER = new Set(['neon', 'laric', 'glatsch', 'lum']);
function heroFoto() {
  let h = store.get('hero', 'lacrusc'); const el = $('#hero-foto'), cr = $('#foto-credit'); if (!el) return;
  if (h !== 'eigen' && h !== 'illu' && !fotoErlaubt()) h = 'illu';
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
  if (cr) { cr.textContent = `${L3('Foto', 'Foto', 'Photo', 'Foto')}: ${f.by}, ${f.lic}${FOTO_FILTER.has(store.get('stil', 'modern')) ? ' (' + L3('farblich bearbeitet', 'colori modificati', 'colours edited', 'colurs mudades') + ')' : ''}`; cr.href = f.page; }
}
function vorschlagAktiv() {
  const st = store.get('stil', 'modern'), h = store.get('hero', 'lacrusc');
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
  const cur = store.get('design', 'auto'), ui = store.get('ui', 'system'), stil = store.get('stil', 'modern'), hero = store.get('hero', 'lacrusc'), vk = vorschlagAktiv();
  const uiL = {system: {ld: 'Sistem', de: 'System', it: 'Sistema', en: 'System'}, hell: {ld: 'Cler', de: 'Hell', it: 'Chiaro', en: 'Light'}, dunkel: {ld: 'Scür', de: 'Dunkel', it: 'Scuro', en: 'Dark'}};
  let eigen = ''; try { eigen = localStorage.getItem('vb_eigenfoto') || ''; } catch (e) {}
  const h3 = (de, it, en, ld) => `<h3 style="margin:18px 0 2px">${L3(de, it, en, ld)}</h3>`;
  const farbe = store.get('farbe', 'standard');
  const modi = [['system', L3('Wie Gerät', 'Come il dispositivo', 'Like device', 'Sciöch l’aparat'), '◐'], ['hell', L3('Hell', 'Chiaro', 'Light', 'Cler'), '☀'], ['dunkel', L3('Nacht', 'Notte', 'Night', 'Nöt'), '☾'], ['nachts', L3('Nachts dunkel', 'Scuro di notte', 'Dark at night', 'Scür de nöt'), '⏾']];
  const farbBlock = stil === 'neon' ? '' : `<div class="farbwahl">
    <h3 style="margin:14px 0 8px">${L3('Hintergrundfarbe', 'Colore di sfondo', 'Background colour', 'Corú dl fonz')}</h3>
    <div class="farben">${FARBEN.map(f => `<button class="farbe ${farbe === f.k ? 'on' : ''}" onclick="store.set('farbe','${f.k}');designAnwenden();designWahl()" aria-label="${esc(f.n())}"><span class="fb" style="--h:${f.h};--d:${f.d}"><i></i></span><small>${esc(f.n())}</small></button>`).join('')}</div>
    <h3 style="margin:16px 0 8px">${L3('Nachtmodus', 'Modalità notte', 'Night mode', 'Modalité nöt')}</h3>
    <div class="modi">${modi.map(([k, n, ic]) => `<button class="${ui === k ? 'on' : ''}" onclick="store.set('ui','${k}');designAnwenden();designWahl()"><span>${ic}</span>${esc(n)}</button>`).join('')}</div>
    <h3 style="margin:16px 0 8px">${L3('Schriftgröße', 'Dimensione testo', 'Text size', 'Grandëza dla scritöra')}</h3>
    <div class="modi">${[['normal', L3('Normal', 'Normale', 'Normal', 'Normal'), '16px'], ['gross', L3('Groß', 'Grande', 'Large', 'Gran'), '19px'], ['sehrgross', L3('Sehr groß', 'Molto grande', 'Extra large', 'Dër gran'), '22px']].map(([k, n, fs]) => `<button class="${store.get('schrift', 'normal') === k ? 'on' : ''}" onclick="store.set('schrift','${k}');designAnwenden();designWahl()"><span style="font-size:${fs};font-weight:700">Aa</span>${esc(n)}</button>`).join('')}</div>
    ${ui === 'nachts' ? `<p class="small mute" style="margin:6px 2px 0">${L3('Von 20 bis 7 Uhr dunkel, sonst hell.', 'Scuro dalle 20 alle 7.', 'Dark from 8 pm to 7 am.', 'Scür dales 20 ales 7.')}</p>` : ''}
    ${stil !== 'modern' ? `<p class="small mute" style="margin:6px 2px 0">${L3('Die Hintergrundfarben gelten für den Stil „Modern“.', 'I colori valgono per lo stile „Modern“.', 'Colours apply to the “Modern” style.')}</p>` : ''}</div>`;
  openSheet(`<div class="pad"><h2>🎨 Design</h2>${farbBlock}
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
    <p class="small mute" style="margin-top:18px">${L3('Fotos: Wikimedia Commons', 'Foto: Wikimedia Commons', 'Photos: Wikimedia Commons', 'Fotografies: Wikimedia Commons')} – ${FOTOS.map(f => `<a href="${f.page}" target="_blank" rel="noopener">${esc(f.by)}</a> (${f.lic})`).join(', ')}</p>
  </div>`);
  if (!/#\/design$/.test(location.hash)) history.pushState(null, '', '#/design');
}
route(/^\/design$/, () => { if (!$('#view').innerHTML) ROUTES[0].fn(); designWahl(); }, 'mehr');
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', designAnwenden);
setInterval(() => { if (store.get('design', 'auto') === 'auto' || store.get('ui', 'system') === 'nachts') designAnwenden(); }, 5 * 60000);

function foot() {
  return `<div class="foot">${L3('Daten', 'Dati', 'Data', 'Dac')}: Open Data Hub Südtirol (CC0/CC BY) · ${L3('Landeswetterdienst Südtirol', 'Meteo Alto Adige', 'South Tyrol weather service')} (CC0) · Open-Meteo (CC BY 4.0) · Euregio avalanche.report · ${L3('Karten', 'Mappe', 'Maps', 'Cartes')} © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> · <a href="#/quellen">${L3('Quellen & Lizenzen', 'Fonti e licenze', 'Sources & licences', 'Fontanes')}</a><br>
    ${L3('Inoffizielle, private App – nicht verbunden mit den Gemeinden, dem Tourismusverein Alta Badia, IDM oder den genannten Quellen.', 'App privata e non ufficiale – non collegata ai Comuni, al Consorzio turistico Alta Badia, a IDM o alle fonti citate.', 'Unofficial private app – not affiliated with the municipalities, the Alta Badia tourist board, IDM or the sources listed.', 'App privata y nia ofiziala.')} · <a href="#/impressum">${L3('Impressum', 'Note legali', 'Legal notice', 'Impressum')}</a> · <a href="#/datenschutz">${L3('Datenschutz', 'Privacy', 'Privacy', 'Privacy')}</a><br>Val Badia App · ${esc((S.d && S.d.stand || '').replace('T', ' '))}</div>`;
}

/* ------------------------------------------------------------------ Start */
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); S.installEvt = e; });
window.addEventListener('hashchange', router);
window.addEventListener('online', () => { $('#offline-bar').hidden = true; laden().then(router); });
window.addEventListener('offline', () => $('#offline-bar').hidden = false);
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#sheet').hidden) history.back(); });
document.addEventListener('visibilitychange', () => { if (!document.hidden) lokaleErinnerungen(); });
(async function start() {
  if (VORSCHAU && store.get('hero', null) == null) store.set('hero', 'illu');
  designAnwenden(); heroDeko(); i18nStatic();
  const dock = document.createElement('nav'); dock.className = 'dock'; document.body.appendChild(dock); dockZeichnen();
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
  await laden(); i18nStatic(); await router(); lokaleErinnerungen();
  if (!zust() && !VORSCHAU_OHNE_DIALOG) zustimmungZeigen();
  setInterval(lokaleErinnerungen, 60000);
  setInterval(() => laden().then(() => { if (/^#\/?$|^#\/info|^#\/news/.test(location.hash || '#/')) router(); }), 15 * 60000);
})();
