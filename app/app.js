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
    muell:'Calënder dl refüd', laden:'Carié y parché', mitteilungen:'Comunicaziuns', huetten:'Ütes y ostaries', touren:'Tures', schlechtwetter:'Cun tëmp burt', familie:'Families',
    hoflaeden:'Botëghes di paurs', karte:'Carta', news:'Atualité', community:'Comunité', brett:'Tofla', jobs:'Lauri', vereine:'Uniuns', einreichen:'Notifiché', kultur:'Cultura y lingaz',
    einstellungen:'Impostaziuns', quellen:'Fontanes', sprache:'Lingaz', offline:'Offline – dac salvá', jetzt_offen:'Daurt sëgn', offen:'daurt', zu:'serré', grosse:'Gran manifestaziuns',
    noch:'ancora', tage:'dis', ab:'da', uhr:'', ganztag:'Döt le dé', laden_more:'Ciaré deplü', senden:'Mandé', danke:'Giulan! Ara vëgn controlada y publicada.', sagen:'Lijëndes', traditionen:'Tradiziuns', sprachkarten:'Cartes de lingaz', install:'Instalé l\'app'},
  de: {tal:'Gadertal', nav_events:'Veranstaltungen', nav_info:'Heute', nav_freizeit:'Freizeit', nav_news:'News', nav_mehr:'Mehr',
    sub:'Das Gadertal in einer App', heute:'Heute', morgen:'Morgen', wochenende:'Wochenende', woche:'7 Tage', monat:'30 Tage', alle:'Alle',
    suche:'Suchen … (z. B. Konzert, Markt, Corvara)', gratis:'Gratis', kosten:'Kostenpflichtig', bis20:'Bis 20 €', preis:'Preis', abgesagt:'Abgesagt', gemerkt:'Gemerkt',
    merken:'Merken', kalender:'Zum Kalender', erinnern:'Erinnern', teilen:'Teilen', route:'Route', webseite:'Webseite', mehr:'Mehr',
    keine:'Keine Veranstaltungen gefunden', alle_orte:'Alle Orte', kat_musik:'Musik', kat_sport:'Sport', kat_kirche:'Kirche', kat_vereine:'Vereine', kat_kulinarik:'Kulinarik', kat_kinder:'Kinder',
    wetter:'Wetter', lawinen:'Lawinenlage', paesse:'Pässe', lifte:'Lifte & Pisten', webcams:'Webcams', bus:'Bus – Abfahrten', notdienst:'Notdienste', gemeinden:'Gemeinden',
    muell:'Müllkalender', laden:'Parken & E-Laden', mitteilungen:'Gemeindemitteilungen', huetten:'Hütten & Restaurants', touren:'Touren', schlechtwetter:'Bei Schlechtwetter', familie:'Familie & Kinder',
    hoflaeden:'Hofläden', karte:'Karte', news:'News aus dem Tal', community:'Community', brett:'Schwarzes Brett', jobs:'Saisonjobs', vereine:'Vereine', einreichen:'Eintragen',
    kultur:'Kultur & Sprache', einstellungen:'Einstellungen', quellen:'Datenquellen', sprache:'Sprache', offline:'Offline – gespeicherte Daten', jetzt_offen:'Jetzt geöffnet', offen:'offen', zu:'geschlossen', grosse:'Große Events',
    noch:'noch', tage:'Tage', ab:'ab', uhr:'Uhr', ganztag:'ganztägig', laden_more:'Mehr laden', senden:'Absenden', danke:'Danke! Dein Eintrag wird kurz geprüft und dann freigeschaltet.', sagen:'Sagen', traditionen:'Brauchtum', sprachkarten:'Ladinisch lernen', install:'App installieren'},
  it: {tal:'Val Badia', nav_events:'Eventi', nav_info:'Oggi', nav_freizeit:'Tempo libero', nav_news:'Notizie', nav_mehr:'Altro',
    sub:'La Val Badia in un\'app', heute:'Oggi', morgen:'Domani', wochenende:'Weekend', woche:'7 giorni', monat:'30 giorni', alle:'Tutti',
    suche:'Cerca … (es. concerto, mercato, Corvara)', gratis:'Gratis', kosten:'A pagamento', bis20:'Fino a 20 €', preis:'Prezzo', abgesagt:'Annullato', gemerkt:'Preferiti',
    merken:'Salva', kalender:'Nel calendario', erinnern:'Promemoria', teilen:'Condividi', route:'Percorso', webseite:'Sito web', mehr:'Altro',
    keine:'Nessun evento trovato', alle_orte:'Tutti i paesi', kat_musik:'Musica', kat_sport:'Sport', kat_kirche:'Chiesa', kat_vereine:'Associazioni', kat_kulinarik:'Gastronomia', kat_kinder:'Bambini',
    wetter:'Meteo', lawinen:'Valanghe', paesse:'Passi', lifte:'Impianti & piste', webcams:'Webcam', bus:'Bus – partenze', notdienst:'Servizi d\'emergenza', gemeinden:'Comuni',
    muell:'Calendario rifiuti', laden:'Parcheggi & ricarica', mitteilungen:'Avvisi dei comuni', huetten:'Rifugi & ristoranti', touren:'Escursioni', schlechtwetter:'Con il maltempo', familie:'Famiglie',
    hoflaeden:'Negozi contadini', karte:'Mappa', news:'Notizie dalla valle', community:'Comunità', brett:'Bacheca', jobs:'Lavori stagionali', vereine:'Associazioni', einreichen:'Inserisci',
    kultur:'Cultura & lingua', einstellungen:'Impostazioni', quellen:'Fonti dati', sprache:'Lingua', offline:'Offline – dati salvati', jetzt_offen:'Aperto ora', offen:'aperto', zu:'chiuso', grosse:'Grandi eventi',
    noch:'ancora', tage:'giorni', ab:'da', uhr:'', ganztag:'tutto il giorno', laden_more:'Carica altri', senden:'Invia', danke:'Grazie! Verrà verificato e pubblicato a breve.', sagen:'Leggende', traditionen:'Tradizioni', sprachkarten:'Impara il ladino', install:'Installa l\'app'},
  en: {tal:'Gadertal · Val Badia', nav_events:'Events', nav_info:'Today', nav_freizeit:'Outdoors', nav_news:'News', nav_mehr:'More',
    sub:'The Gadertal in one app', heute:'Today', morgen:'Tomorrow', wochenende:'Weekend', woche:'7 days', monat:'30 days', alle:'All',
    suche:'Search … (e.g. concert, market, Corvara)', gratis:'Free', kosten:'Paid', bis20:'Up to €20', preis:'Price', abgesagt:'Cancelled', gemerkt:'Saved',
    merken:'Save', kalender:'Add to calendar', erinnern:'Remind me', teilen:'Share', route:'Directions', webseite:'Website', mehr:'More',
    keine:'No events found', alle_orte:'All villages', kat_musik:'Music', kat_sport:'Sport', kat_kirche:'Church', kat_vereine:'Clubs', kat_kulinarik:'Food', kat_kinder:'Kids',
    wetter:'Weather', lawinen:'Avalanche report', paesse:'Mountain passes', lifte:'Lifts & slopes', webcams:'Webcams', bus:'Bus departures', notdienst:'Emergency services', gemeinden:'Municipalities',
    muell:'Waste calendar', laden:'Parking & EV charging', mitteilungen:'Municipal notices', huetten:'Huts & restaurants', touren:'Tours', schlechtwetter:'Rainy-day ideas', familie:'Families',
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
  wxOrt: 0, freizeit: 'huetten', tourTyp: '', community: 'brett', einreichen: 'termin', newsSrc: '',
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
  for (const e of S.d.events) { e._s = new Date(e.s); e._e = e.e ? new Date(e.e) : null; e._dorf = dorfOf(e.v); e._q = norm([e.t, e.v, e.p, e.o, e.d.slice(0, 300)].join(' ')); }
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
  for (let i = 0; i < 70; i++) s += `<circle cx="${(rnd() * 1440).toFixed(0)}" cy="${(rnd() * 170).toFixed(0)}" r="${(rnd() * 1.4 + .3).toFixed(1)}" fill="#fff" opacity="${(rnd() * .7 + .2).toFixed(2)}"/>`;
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
  $('#now-weather').innerHTML = o ? `<div class="t">${esc(o.icon)} ${Math.round(o.temp)}°</div><div class="s">${esc(o.name)} · ${esc(o.text)}</div>` : '';
  $('#brand-sub').textContent = L((S.d.inhalte.app || {}).untertitel) || t('sub');
}
function i18nStatic() {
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
function view(html) { const v = $('#view'); v.innerHTML = html; }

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
    <div class="body"><h3>${esc(e.t)}</h3><div class="meta">${esc([dorf, e.p].filter(Boolean).join(' · '))}</div><div class="tags">${tags.join('')}</div></div>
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
route(/^\/$/, () => {
  const erst = !S.d.stand ? `<div class="card" style="display:flex;gap:14px;align-items:center"><div style="font-size:34px">⏳</div><div><b>${S.lang === 'it' ? 'Primo avvio: raccolgo i dati' : S.lang === 'en' ? 'First start: collecting data' : 'Erster Start: Die App sammelt gerade alle Daten'}</b><div class="small mute">${S.lang === 'it' ? 'Ci vogliono 2–5 minuti, la pagina si aggiorna da sola.' : S.lang === 'en' ? 'This takes 2–5 minutes, the page updates itself.' : 'Das dauert 2–5 Minuten, die Seite aktualisiert sich von selbst.'}</div></div></div>` : '';
  if (!S.d.stand) setTimeout(() => laden().then(() => { if ((location.hash || '#/') === '#/') router(); }), 20000);
  view(`${erst}${bannerHtml()}<div class="row" style="margin-top:14px"><h2 class="sec" style="margin:8px 0">${t('nav_events')}</h2><span class="spacer"></span>
    ${STATISCH ? '' : `<a class="btn klein" href="#/einreichen/termin">＋ ${t('einreichen')}</a>`}</div>
    <div class="filterbar" id="filter"></div><div id="evlist"></div>${foot()}`);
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
    <h2>${esc(e.t)}</h2>
    <div class="kv"><span>📅</span><b>${esc(wd(e._s, true))}, ${esc(fmtDay(e._s))} ${e._s.getFullYear()}${esc(bis)}</b>
      <span>🕒</span><span>${esc(zeit)}</span>
      ${dorf || e.p ? `<span>📍</span><span>${esc([e.p, dorf].filter(Boolean).join(', '))}</span>` : ''}
      ${e.o ? `<span>👥</span><span>${verein ? `<a href="#/verein/${esc(verein.id)}">${esc(e.o)}</a>` : esc(e.o)}</span>` : ''}
      ${e.pw ? `<span>💶</span><span>${t('ab')} ${esc(e.pw)} €</span>` : ''}</div>
    <div class="actions">
      <button class="btn prim" onclick="toggleFav('${esc(e.id)}');this.innerHTML=S.fav.has('${esc(e.id)}')?'★ ${t('gemerkt')}':'☆ ${t('merken')}'">${S.fav.has(e.id) ? '★ ' + t('gemerkt') : '☆ ' + t('merken')}</button>
      <button class="btn" onclick="zumKalender('${esc(e.id)}')">📅 ${t('kalender')}</button>
      <button class="btn" onclick="erinnern('${esc(e.id)}')">⏰ ${t('erinnern')}</button>
      <button class="btn" onclick="teilen('${esc(e.id)}')">↗ ${t('teilen')}</button>
      <a class="btn" target="_blank" rel="noopener" href="${esc(maps)}">🧭 ${t('route')}</a>
      ${safeUrl(e.u) ? `<a class="btn" target="_blank" rel="noopener" href="${esc(e.u)}">🌐 ${t('webseite')}</a>` : ''}
    </div>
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
    <div class="wx-now"><div class="t">${esc(o.icon)} ${Math.round(o.temp)}°</div><div><b>${esc(o.text)}</b><div class="small mute">${S.lang === 'en' ? 'feels like' : S.lang === 'it' ? 'percepita' : 'gefühlt'} ${Math.round(o.gefuehlt)}° · 💨 ${Math.round(o.wind)} km/h${o.hoehe ? ' · ' + Math.round(o.hoehe) + ' m' : ''}</div></div></div>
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
    <div class="card"><h3>🏔️ ${t('lawinen')}</h3>${lawinenKarte()}</div>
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
  ${cams.length ? `<h2 class="sec">📷 ${t('webcams')} <small>${cams.length}</small></h2><div class="cams">${cams.slice(0, 24).map(c => `<a class="cam" href="${esc(safeUrl(c.stream) || safeUrl(c.bild))}" target="_blank" rel="noopener"><img loading="lazy" src="${esc(safeUrl(c.bild))}" alt=""><span>${esc(c.name)}</span></a>`).join('')}</div>` : ''}
  ${foot()}`);
  busLaden();
  if (!S.orte) orteLaden().then(() => { const a = $('#liftkarte'); if (a) a.innerHTML = liftKarte(); const b = $('#ladenkarte'); if (b) b.innerHTML = ladenKarte(); });
}
route(/^\/info$/, renderInfo, 'info');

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
const POI_SEG = [['huetten', '🏠'], ['touren', '🥾'], ['schlechtwetter', '🌧️'], ['familie', '🧒'], ['hoflaeden', '🧀'], ['karte', '🗺️']];
const TOUR_TYPEN = [['wandern', '🥾', 'Wandern'], ['skitour', '🎿', 'Skitour/Schneeschuh'], ['rodel', '🛷', 'Rodeln'], ['mtb', '🚵', 'Bike'], ['klettersteig', '🧗', 'Klettersteig'], ['loipe', '⛷️', 'Langlauf']];
function poiCard(p) {
  const st = poiOffenJetzt(p);
  const meta = [p._dorf ? dorfName(p._dorf) : p.dorf, p.km ? (+p.km > 200 ? (p.km / 1000).toFixed(1) : (+p.km).toFixed(1)) + ' km' : '', p.h ? (+p.h).toFixed(1).replace('.0', '') + ' h' : '', p.hm ? '↑ ' + Math.round(p.hm) + ' m' : ''].filter(Boolean).join(' · ');
  return `<div class="card poi" onclick="go('#/ort/${esc(p.id)}')">${safeUrl(p.img) ? `<img loading="lazy" src="${esc(p.img)}" alt="">` : ''}
    <div style="min-width:0"><h3>${esc(L(p.t))}</h3><div class="k">${esc(meta)}</div>
    ${st ? `<span class="pill ${st === 'zu' ? 'zu' : 'offen'}" style="margin-top:6px">${st === 'saison' ? 'Saison' : t(st)}</span>` : ''} ${p.tipp ? '<span class="tag hl">★ Tipp</span>' : ''}</div></div>`;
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
    const list = orte.filter(p => TOUR_TYPEN.some(([x]) => p.k.includes(x))).filter(p => !S.tourTyp || p.k.includes(S.tourTyp));
    el.innerHTML = `<div class="chips" style="margin-top:12px">${TOUR_TYPEN.map(([x, i, n]) => `<button class="chip ${S.tourTyp === x ? 'on' : ''}" onclick="S.tourTyp=S.tourTyp==='${x}'?'':'${x}';renderFreizeit()">${i} ${n}</button>`).join('')}</div>
      <p class="small mute">${list.length} · ${list.filter(p => p.gpx).length} GPX</p><div class="grid">${list.slice(0, 200).map(poiCard).join('')}</div>`;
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
  return [...x.querySelectorAll('trkpt,rtept')].map(p => [+p.getAttribute('lat'), +p.getAttribute('lon')]);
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
    <h2>${esc(L(p.t))}</h2><div class="row">${st ? `<span class="pill ${st === 'zu' ? 'zu' : 'offen'}">${st === 'saison' ? 'Saison' : t(st)}</span>` : ''}<span class="mute small">${esc(p._dorf ? dorfName(p._dorf) : p.dorf)}</span></div>
    <div class="kv">${p.km ? `<span>📏</span><span>${esc(+p.km > 200 ? (p.km / 1000).toFixed(1) : (+p.km).toFixed(1))} km</span>` : ''}${p.h ? `<span>⏱️</span><span>${esc(p.h)} h</span>` : ''}${p.hm ? `<span>⛰️</span><span>${Math.round(p.hm)} Hm</span>` : ''}${p.schwierig ? `<span>🎚️</span><span>${esc(p.schwierig)}</span>` : ''}${p.adr ? `<span>📍</span><span>${esc(p.adr)}</span>` : ''}${p.tel ? `<span>📞</span><a href="tel:${esc(p.tel)}">${esc(p.tel)}</a>` : ''}</div>
    <div class="actions">${maps ? `<a class="btn" href="${esc(maps)}" target="_blank" rel="noopener">🧭 ${t('route')}</a>` : ''}${safeUrl(p.web) ? `<a class="btn" href="${esc(p.web)}" target="_blank" rel="noopener">🌐 ${t('webseite')}</a>` : ''}
      ${safeUrl(p.gpx) ? `<a class="btn" href="${esc(gpxUrl(p.gpx))}" download="tour.gpx">⬇️ GPX</a><button class="btn" onclick="gpxOffline('${esc(p.gpx)}',this)">📥 Offline</button>` : ''}</div>
    ${p.gps || p.gpx ? '<div id="map"></div>' : ''}
    ${zeiten ? `<h3>🕒</h3><ul class="list">${zeiten}</ul>` : ''}
    <p class="desc">${esc(L(p.tx))}</p></div>`);
  const m = $('#map');
  if (m) { let tr = null; if (p.gpx) tr = await gpxPunkte(p.gpx).catch(() => null); karte(m, p.gps ? [p] : [], tr); }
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
      ${item('#/grosse', '🏆', t('grosse'), grosseEvents(true).map(g => L(g.name)).join(' · '))}
      ${item('#/kultur', '📜', t('kultur'), `${t('sagen')} · ${t('traditionen')} · ${t('sprachkarten')}`)}
      ${item('#/gemerkt', '★', t('gemerkt'), S.fav.size + '')}</div>
    <h2 class="sec">${t('einstellungen')}</h2><div class="card menu" style="padding:0 6px">
      ${item('#/einstellungen', '⚙️', t('einstellungen'), `${t('sprache')}, Push, ${t('install')}, ${t('kalender')}`)}
      ${item('#/quellen', '🛰️', t('quellen'), (S.d.stand || '').replace('T', ' '))}</div>${foot()}`);
}, 'mehr');
route(/^\/grosse$/, () => view(`<h2 class="sec">${t('grosse')}</h2><div class="grid">${grosseEvents(false).map(g => `<a class="banner" href="#/gross/${esc(g.id)}" style="--b:${esc(g.farbe)}"><span class="sym">${esc(g.symbol)}</span><div class="k">${esc(g.ort)}</div><h3>${esc(L(g.name))}</h3><div class="cd">${esc(countdown(g))}</div></a>`).join('')}</div>${foot()}`), 'mehr');
route(/^\/gemerkt$/, () => { const l = S.d.events.filter(e => S.fav.has(e.id)); view(`<h2 class="sec">★ ${t('gemerkt')}</h2>${l.map(evCard).join('') || `<div class="empty"><div class="big">☆</div>—</div>`}${foot()}`); }, 'mehr');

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
    <div class="card"><h3>📲 ${t('install')}</h3>${standalone ? '<p>✓ Installiert</p>' : ios ? `<p class="small">iPhone/iPad: in Safari auf <b>Teilen ⬆︎</b> tippen → <b>„Zum Home-Bildschirm“</b>.</p>` : S.installEvt ? `<button class="btn prim" onclick="S.installEvt.prompt()">⬇️ ${t('install')}</button>` : `<p class="small">Android/Windows: im Browsermenü <b>„App installieren“</b> bzw. <b>„Zum Startbildschirm hinzufügen“</b>.</p>`}</div>
    <div class="card"><h3>🔔 Push</h3>${S.d.push ? `<p class="small">${t('mitteilungen')} (${S.lang === 'it' ? 'chiusure strade, acqua …' : 'Straßensperren, Wasserabschaltungen …'}) & ${t('erinnern')}</p>
      ${(S.d.inhalte.gemeinden || []).map(g => `<label class="small" style="display:block"><input type="checkbox" name="pg" value="${esc(g.name)}" ${gem.includes(g.name) || !gem.length ? 'checked' : ''}> ${esc(g.name)}</label>`).join('')}
      <button class="btn prim" style="margin-top:8px" onclick="pushAbo()">🔔 Aktivieren</button>${ios && !standalone ? '<p class="small mute">iPhone: Push funktioniert nur in der installierten App (ab iOS 16.4).</p>' : ''}`
      : `<p class="small mute">${STATISCH ? 'In dieser Version ohne eigenen Server gibt es keine Push-Nachrichten. Erinnerungen: „Zum Kalender“ beim Termin – der Kalender des iPhones erinnert dich.' : 'Push ist am Server noch nicht eingeschaltet (pywebpush). Erinnerungen funktionieren über „Zum Kalender“.'}</p>`}</div>
    <div class="card"><h3>📅 ${S.lang === 'it' ? 'Abbonare il calendario' : 'Kalender abonnieren'}</h3><p class="small">${S.lang === 'it' ? 'Tutti gli eventi nel tuo calendario, aggiornati automaticamente.' : 'Alle Termine automatisch im eigenen Kalender (Outlook, Google, Apple).'}</p>
      <a class="btn" href="webcal://${esc(host + location.pathname.replace(/[^/]*$/, ''))}kalender.ics">📅 Abonnieren</a> <a class="btn klein" href="kalender.ics" download>.ics</a></div>
    <div class="card"><h3>💾 Offline</h3><p class="small">${S.lang === 'it' ? 'L\'app funziona anche senza rete con gli ultimi dati.' : 'Die App funktioniert am Berg auch ohne Empfang mit den zuletzt geladenen Daten. Touren mit „📥 Offline“ speichern.'}</p>
      <button class="btn" onclick="offlineVorbereiten(this)">📥 ${S.lang === 'it' ? 'Prepara offline' : 'Jetzt alles offline speichern'}</button></div>
  </div>${foot()}`);
}, 'mehr');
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
  const t = designAktiv(), u = store.get('ui', 'system');
  const dunkel = u === 'dunkel' || (u === 'system' && (t === 'nacht' || matchMedia('(prefers-color-scheme: dark)').matches));
  document.documentElement.dataset.theme = t; document.documentElement.dataset.ui = dunkel ? 'dark' : 'light';
  const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = getComputedStyle(document.documentElement).getPropertyValue('--sky2').trim() || '#1b2340';
}
function designVorschau(d) {
  return `<div class="pv" style="background:linear-gradient(180deg,${d.sky.join(',')})"><svg viewBox="0 0 120 50" preserveAspectRatio="none"><path d="M0 50 L10 42 L22 30 L30 16 L36 12 L70 10 L76 14 L82 6 L90 8 L100 24 L120 40 L120 50Z" fill="${d.r}"/><path d="M0 50 C30 42 70 44 120 42 L120 50Z" fill="rgba(0,0,0,.35)"/></svg></div>`;
}
function designWahl() {
  const cur = store.get('design', 'auto'), ui = store.get('ui', 'system');
  const uiL = {system: {ld: 'Sistem', de: 'System', it: 'Sistema', en: 'System'}, hell: {ld: 'Cler', de: 'Hell', it: 'Chiaro', en: 'Light'}, dunkel: {ld: 'Scür', de: 'Dunkel', it: 'Scuro', en: 'Dark'}};
  openSheet(`<div class="pad"><h2>🎨 Design</h2>
    <div class="designs">${DESIGNS.map(d => `<button class="design ${cur === d.k ? 'on' : ''}" onclick="store.set('design','${d.k}');designAnwenden();designWahl()">${designVorschau(d)}<b>${esc(L(d.n))}</b><span>${esc(L(d.s))}</span></button>`).join('')}</div>
    <h3 style="margin:6px 0 8px">${S.lang === 'it' ? 'Aspetto' : S.lang === 'en' ? 'Appearance' : S.lang === 'ld' ? 'Aspet' : 'Darstellung'}</h3>
    <div class="seg">${['system', 'hell', 'dunkel'].map(k => `<button class="${ui === k ? 'on' : ''}" onclick="store.set('ui','${k}');designAnwenden();designWahl()">${k === 'hell' ? '☀️' : k === 'dunkel' ? '🌙' : '🖥️'} ${esc(L(uiL[k]))}</button>`).join('')}</div></div>`);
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
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
  await laden(); i18nStatic(); await router(); lokaleErinnerungen();
  setInterval(lokaleErinnerungen, 60000);
  setInterval(() => laden().then(() => { if (/^#\/?$|^#\/info|^#\/news/.test(location.hash || '#/')) router(); }), 15 * 60000);
})();
