#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Val Badia App – Datensammler
============================
Sammelt Veranstaltungen, News, Wetter, Lawinenbericht, Lifte/Pisten, Pässe,
Busse, Webcams, Hütten, Touren, E-Ladestationen u. v. m. fürs Gadertal.
Wird von server.py verwendet. Nur Python 3.8+ nötig.
"""

import csv
import datetime as dt
import email.utils
import hashlib
import html
import json
import os
import re
import socket
import subprocess
import sys
import threading
import time
import unicodedata
import urllib.parse
import urllib.request
from html.parser import HTMLParser

HERE = os.path.dirname(os.path.abspath(__file__))
SCRIPT = os.path.abspath(__file__)
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) GadertalPortal/2.0"
VERSION = "2.0"

# --------------------------------------------------------------------------
# Standard-Einstellungen (werden durch config.json überschrieben)
# --------------------------------------------------------------------------

DEFAULT_CONFIG = {
    "tage_voraus": 90,
    # Sicherer Modus: von fremden Webseiten nur Eckdaten (Titel, Datum, Ort) + Link,
    # Texte und Bilder nur aus offen lizenzierten Daten (Open Data Hub mit CC0/CC-BY)
    "sicherer_modus": True,
    # Rechtssicherer Modus: nur offen lizenzierte Quellen (Open Data Hub, Landeswetterdienst, Euregio, Open-Meteo).
    # Fremde Webseiten, Google News, Webcam-Bilder und Amtstafeln werden nicht übernommen, sondern nur verlinkt.
    # Eine Quelle lässt sich erst wieder einschalten, wenn bei ihr "erlaubnis": true steht (schriftliche Erlaubnis des Betreibers!).
    "rechtssicher": True,
    "erlaubnisse": {"manif": False, "altabadia": False, "museumladin": False, "lausc": False, "lausc_news": False, "webcam_bilder": False},
    "sprachen": ["de", "it", "en", "ld"],
    "ausgabe_ordner": "ausgabe",
    "gemeinden": {
        "Badia / Abtei": "A4ADE30BDEE043E992555E7EC3A0F043",
        "Corvara": "4340DD4ADA4843F7857B3AC3CD1F997C",
        "La Val / Wengen": "1292EAF0E46B49A4A56A75C0EEA4EDC3",
        "San Martin de Tor": "1BED14B9F37B44628C341FBC921E1F20",
        "Mareo / Enneberg": "1465A460C04946EFAD3D479EDC3329EB",
    },
    "quellen": {"opendatahub": True, "manif": True, "altabadia": True, "museumladin": True, "lausc": True},
    "weitere_quellen": [],
    "news": {
        "lausc_val_badia": True,
        "google_news": False,   # Google-News-Bedingungen erlauben keine öffentliche Anzeige – nicht einschalten
        "suchbegriffe": [
            "Gadertal", "\"Alta Badia\"", "\"Val Badia\"", "Corvara", "\"St. Vigil\" Enneberg",
            "\"San Vigilio di Marebbe\"", "\"San Martino in Badia\"", "\"La Valle\" Badia",
        ],
        "tage_zurueck": 14,
        "max_meldungen": 120,
        "weitere_feeds": [],
    },
    "wetter": {
        "orte": {
            "Corvara": [46.5497, 11.8736],
            "La Ila / La Villa": [46.5880, 11.9001],
            "San Ciascian": [46.5718, 11.9339],
            "Badia / Pedraces": [46.6136, 11.8908],
            "La Val": [46.6578, 11.9244],
            "San Martin de Tor": [46.6828, 11.8994],
            "Al Plan / San Vigilio": [46.6986, 11.9353],
        }
    },
    "dienst": {
        "sammeln_um": "05:30",
        "mein_tag_um": "06:45",          # Morgenbericht als Push (wenn eingeschaltet)
        "paesse_alle_minuten": 30,       # Pässe prüfen und bei Sperre/Öffnung warnen
        "news_wetter_alle_stunden": 3,
        "quellensuche": True,
        "port": 8765,
    },
    # Gebiet Gadertal (für Webcams, Ladestationen, Meldungen): min_lon, min_lat, max_lon, max_lat
    "gebiet": [11.78, 46.50, 12.02, 46.76],
    "paesse": {
        "Grödner Joch / Jëuf de Frara / Passo Gardena": [46.5497, 11.8075, ["grödner joch", "passo gardena", "frara", "grödnerjoch"]],
        "Campolongo / Ciaulunch / Passo Campolongo": [46.5194, 11.8733, ["campolongo", "ciaulunch"]],
        "Valparola / Passo Valparola": [46.5328, 11.9900, ["valparola"]],
        "Würzjoch / Ju de Börz / Passo delle Erbe": [46.6650, 11.7850, ["würzjoch", "passo delle erbe", "börz", "borz"]],
    },
    "bus_haltestellen": ["Corvara", "Kolfuschg", "Stern", "St. Kassian", "Pedratsches", "Abtei",
                         "Wengen", "St. Martin in Thurn", "Pikolein", "Zwischenwasser", "St. Vigil in Enneberg"],
    # Gemeinde-Webseiten (gleiche Plattform wie die App Gem2Go Südtirol): Amtstafel + Neuigkeiten
    "gemeinde_seiten": [["Badia", "Abtei", "www.gemeinde.abtei.bz.it"],
                        ["Corvara", "Corvara", "www.gemeinde.corvara.bz.it"],
                        ["La Val", "Wengen", "www.gemeinde.wengen.bz.it"],
                        ["San Martin de Tor", "St. Martin in Thurn", "www.gemeinde.stmartininthurn.bz.it"],
                        ["Mareo", "Enneberg", "www.gemeinde.enneberg.bz.it"]],
    "lawinen_regionen": ["gadertal", "fanes", "puez", "enneberg", "grödner dolomiten", "pragser dolomiten"],
    # Wetterstationen des Landes Südtirol (Code, Name, Höhe); SF = Schneemessfeld
    "schnee_stationen": [["61690SF", "Piz La Ila", 2050], ["62270SF", "Lungiarü – Kreuzkofeljoch", 2297],
                         ["61300MS", "Corvara", 1530], ["62600MS", "San Martin de Tor", 1150],
                         ["61720WS", "Piz Pisciadù", 2985]],
    # Punkte für die Schneevorschau (Name, Breite, Länge, Höhe)
    "schnee_punkte": [["Tal · Corvara", 46.5497, 11.8736, 1550], ["Berg · 2100 m", 46.5650, 11.9200, 2100],
                      ["Hochalpin · 2700 m", 46.5320, 11.8300, 2700]],
    "quellensuche": {
        "automatisch_aktivieren": True,
        "max_seiten_pro_lauf": 30,
        "suchbegriffe": [
            "Veranstaltungen Gadertal", "Veranstaltungskalender Abtei Gadertal",
            "Veranstaltungen St. Vigil Enneberg", "Veranstaltungen Wengen Gadertal",
            "eventi Val Badia", "eventi Corvara", "eventi San Martino in Badia",
            "manifestaziuns Val Badia", "Musikkapelle Gadertal Termine",
            "Bibliothek Gadertal Veranstaltungen", "Uniun Ladins Val Badia",
            "Pfarrei Abtei Gottesdienste", "Vereine Gadertal Kalender ics",
            "Konzert Alta Badia", "Theater Gadertal",
        ],
        "start_seiten": [
            "https://www.gemeinde.badia.bz.it/", "https://www.comune.corvara.bz.it/",
            "https://www.gemeinde.lavalle.bz.it/", "https://www.gemeinde.sanmartinodibadia.bz.it/",
            "https://www.gemeinde.marebbe.bz.it/", "https://www.sanvigilio.com/",
            "https://www.museumladin.it/", "https://www.micura.it/",
        ],
        "ausschliessen": [
            "facebook.com", "instagram.com", "booking.com", "tripadvisor", "airbnb",
            "youtube.com", "twitter.com", "x.com", "linkedin.com", "wikipedia.org",
            "expedia", "hotels.com", "trivago", "google.", "bing.com", "duckduckgo",
        ],
    },
}

# Orte im Gadertal (für Relevanzprüfung, ohne Akzente, klein)
GADERTAL_ORTE = [
    "gadertal", "val badia", "alta badia", "hochabtei", "abtei", "badia", "pedraces", "pedratsches",
    "san linert", "st. leonhard in abtei", "la ila", "la villa", "stern", "corvara", "calfosch",
    "colfosco", "kolfuschg", "san ciascian", "san cassiano", "st. kassian", "armentara",
    "la val", "wengen", "la valle", "san martin", "st. martin in thurn", "san martino in badia",
    "piccolino", "picolin", "lungiaru", "longiaru", "campill", "mareo", "marebbe", "enneberg",
    "al plan", "san vigilio", "st. vigil", "rina", "welschellen", "antermeia", "untermoi",
    "pescol", "ciaminades", "gran risa", "sas dla crusc", "ciastel de tor", "museum ladin",
    "ursus ladinicus", "fanes", "pralongia", "piz la ila", "sassongher", "valparola", "plan de corones",
]

# Farben je Dorf (für die Seite)
DORF_FARBEN = {
    "corvara": "#d9475a", "colfosco": "#e07a3a", "calfosch": "#e07a3a",
    "la villa": "#c2457e", "la ila": "#c2457e", "san cassiano": "#7a52c7", "san ciascian": "#7a52c7",
    "badia": "#2f7fb8", "pedraces": "#2f7fb8", "san linert": "#2f7fb8",
    "la val": "#2b9a77", "wengen": "#2b9a77", "san martin": "#9b7a2f", "piccolino": "#9b7a2f",
    "lungiaru": "#9b7a2f", "san vigilio": "#3a8f9e", "mareo": "#3a8f9e", "al plan": "#3a8f9e",
    "enneberg": "#3a8f9e", "rina": "#3a8f9e", "alta badia": "#b84a62",
}

MONATE = {
    "januar": 1, "janner": 1, "februar": 2, "marz": 3, "april": 4, "mai": 5, "juni": 6, "juli": 7,
    "august": 8, "september": 9, "oktober": 10, "november": 11, "dezember": 12,
    "gennaio": 1, "febbraio": 2, "marzo": 3, "aprile": 4, "maggio": 5, "giugno": 6, "luglio": 7,
    "agosto": 8, "settembre": 9, "ottobre": 10, "novembre": 11, "dicembre": 12,
    "january": 1, "february": 2, "march": 3, "may": 5, "june": 6, "july": 7, "october": 10,
    "december": 12,
    # ladinisch (Badiot, Gherdëina, Fascian) – ohne Akzente
    "jena": 1, "jenar": 1, "fora": 2, "faure": 2, "fevrer": 2, "merz": 3, "auri": 4, "aurel": 4,
    "ma": 5, "mei": 5, "me": 5, "jugn": 6, "zugn": 6, "messe": 7, "messel": 7, "lugio": 7,
    "agost": 8, "aost": 8, "setember": 9, "setemer": 9, "otober": 10, "otuber": 10,
    "nuvember": 11, "novenber": 11, "dezenber": 12, "dicember": 12,
}

WMO = {
    0: ("☀️", "Klar"), 1: ("🌤️", "Überwiegend klar"), 2: ("⛅", "Teilweise bewölkt"),
    3: ("☁️", "Bedeckt"), 45: ("🌫️", "Nebel"), 48: ("🌫️", "Reifnebel"),
    51: ("🌦️", "Leichter Niesel"), 53: ("🌦️", "Niesel"), 55: ("🌧️", "Starker Niesel"),
    56: ("🌧️", "Gefrierender Niesel"), 57: ("🌧️", "Gefrierender Niesel"),
    61: ("🌦️", "Leichter Regen"), 63: ("🌧️", "Regen"), 65: ("🌧️", "Starker Regen"),
    66: ("🌧️", "Gefrierender Regen"), 67: ("🌧️", "Gefrierender Regen"),
    71: ("🌨️", "Leichter Schneefall"), 73: ("🌨️", "Schneefall"), 75: ("❄️", "Starker Schneefall"),
    77: ("🌨️", "Schneegriesel"), 80: ("🌦️", "Regenschauer"), 81: ("🌧️", "Regenschauer"),
    82: ("⛈️", "Heftige Schauer"), 85: ("🌨️", "Schneeschauer"), 86: ("❄️", "Starke Schneeschauer"),
    95: ("⛈️", "Gewitter"), 96: ("⛈️", "Gewitter mit Hagel"), 99: ("⛈️", "Gewitter mit Hagel"),
}

# --------------------------------------------------------------------------
# Grundfunktionen
# --------------------------------------------------------------------------

_LOGFILE = None


def log(msg):
    line = f"[{dt.datetime.now():%d.%m. %H:%M:%S}] {msg}"
    try:
        if sys.stdout:
            print(msg, flush=True)
    except Exception:
        pass
    if _LOGFILE:
        try:
            with open(_LOGFILE, "a", encoding="utf-8") as f:
                f.write(line + "\n")
        except Exception:
            pass


def fetch(url, accept="*/*", retries=2, timeout=30, data=None):
    last = None
    for attempt in range(retries + 1):
        try:
            req = urllib.request.Request(url, data=data, headers={
                "User-Agent": UA, "Accept": accept, "Accept-Language": "de,it;q=0.8,en;q=0.6"})
            with urllib.request.urlopen(req, timeout=timeout) as r:
                raw = r.read(8_000_000)
                cs = r.headers.get_content_charset() or "utf-8"
                return raw.decode(cs, errors="replace")
        except Exception as e:
            last = e
            if getattr(e, "code", 0) in (403, 404, 410):
                break
            time.sleep(1.5 * (attempt + 1))
    raise RuntimeError(f"{url}: {last}")


def fetch_json(url):
    return json.loads(fetch(url, accept="application/json"))


def strip_html(s):
    if not s:
        return ""
    s = re.sub(r"(?is)<(script|style).*?</\1>", " ", s)
    s = re.sub(r"(?i)<br\s*/?>|</p>|</li>|</div>|</h\d>", "\n", s)
    s = re.sub(r"<[^>]+>", " ", s)
    s = html.unescape(s)
    s = re.sub(r"[ \t\r\f\v\xa0]+", " ", s)
    s = re.sub(r"\n\s*\n+", "\n", s)
    return s.strip()


def ascii_low(s):
    return unicodedata.normalize("NFKD", s or "").encode("ascii", "ignore").decode().lower()


def norm_key(s):
    return re.sub(r"[^a-z0-9]+", "", ascii_low(s))


def pick_lang(d, langs):
    if not isinstance(d, dict):
        return d
    for l in langs:
        if d.get(l):
            return d[l]
    for v in d.values():
        if v:
            return v
    return None


def parse_iso(s):
    if not s:
        return None
    s = str(s).strip()
    try:
        d = dt.datetime.fromisoformat(s.replace("Z", "+00:00"))
    except ValueError:
        m = re.match(r"(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2}))?", s)
        if not m:
            return None
        d = dt.datetime(int(m[1]), int(m[2]), int(m[3]), int(m[4] or 0), int(m[5] or 0))
    if d.tzinfo:
        d = d.astimezone().replace(tzinfo=None)
    return d


def hm(s):
    if not s:
        return None
    m = re.match(r"\s*(\d{1,2})[:.](\d{2})", str(s))
    if not m:
        return None
    h, mi = int(m.group(1)), int(m.group(2))
    if h == 0 and mi == 0:
        return None
    return h % 24, mi


def ist_gadertal(*texte):
    t = " " + ascii_low(" ".join(x for x in texte if x)) + " "
    t = re.sub(r"[^a-z0-9.]+", " ", t)
    return any((" " + o + " ") in t for o in GADERTAL_ORTE)


def dorf_farbe(village):
    v = ascii_low(village)
    for k, c in DORF_FARBEN.items():
        if k in v:
            return c
    return "#6b7a8f"


OFFENE_LIZENZEN = ("cc0", "cc-by", "cc by", "cc-by-sa", "cc by-sa", "public domain", "pd")


def lizenz_offen(info):
    """True, wenn ein LicenseInfo-/Bild-Eintrag eine offene Lizenz trägt."""
    if not isinstance(info, dict):
        return False
    if info.get("ClosedData") is True:
        return False
    lz = str(info.get("License") or "").strip().lower()
    return any(lz.startswith(x) for x in OFFENE_LIZENZEN)


def odh_bild(gal):
    for g in gal or []:
        if isinstance(g, dict) and g.get("ImageUrl") and lizenz_offen(g):
            return g["ImageUrl"]
    return ""


def make_event(title, start, source, end=None, all_day=False, place="", village="",
               description="", url="", cancelled=False, organizer="", image="", category=""):
    return {"title": (title or "").strip(), "start": start, "end": end, "all_day": all_day,
            "place": (place or "").strip(), "village": (village or "").strip(),
            "description": (description or "").strip(), "url": url or "",
            "cancelled": bool(cancelled), "organizer": (organizer or "").strip(),
            "image": image or "", "category": category or "", "sources": [source]}


class Page(HTMLParser):
    """Sichtbarer Text (zeilenweise), Links, JSON-LD und Feed-Links einer Seite."""
    BLOCK = {"p", "div", "li", "h1", "h2", "h3", "h4", "h5", "h6", "br", "tr", "section",
             "article", "span", "a", "time", "td", "dd", "dt", "header", "footer"}

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.lines, self.links, self.jsonld, self.feeds = [], [], [], []
        self.generator = ""
        self._buf, self._skip, self._a, self._ld = [], 0, None, None

    def handle_starttag(self, tag, attrs):
        a = {k: (v or "") for k, v in attrs}
        if tag == "link" and "alternate" in a.get("rel", "") and a.get("href"):
            t = a.get("type", "")
            if "rss" in t or "atom" in t:
                self.feeds.append(("rss", a["href"]))
            elif "calendar" in t:
                self.feeds.append(("ics", a["href"]))
            return
        if tag == "meta" and a.get("name", "").lower() == "generator":
            self.generator = a.get("content", "")
            return
        if tag in ("script", "style", "noscript", "svg"):
            if tag == "script" and "ld+json" in a.get("type", ""):
                self._ld = []
            else:
                self._skip += 1
            return
        if tag in self.BLOCK:
            self._flush()
        if tag == "a" and a.get("href"):
            self._a = {"href": a["href"], "text": [], "cls": a.get("class", "")}

    def handle_endtag(self, tag):
        if tag == "script" and self._ld is not None:
            self.jsonld.append("".join(self._ld))
            self._ld = None
            return
        if tag in ("script", "style", "noscript", "svg"):
            self._skip = max(0, self._skip - 1)
            return
        if tag == "a" and self._a:
            self._a["text"] = " ".join("".join(self._a["text"]).split())
            self.links.append(self._a)
            self._a = None
        if tag in self.BLOCK:
            self._flush()

    def handle_data(self, data):
        if self._ld is not None:
            self._ld.append(data)
            return
        if self._skip:
            return
        self._buf.append(data)
        if self._a is not None:
            self._a["text"].append(data)

    def _flush(self):
        t = " ".join("".join(self._buf).split())
        if t:
            self.lines.append(t)
        self._buf = []

    def close(self):
        super().close()
        self._flush()


def parse_page(text):
    p = Page()
    try:
        p.feed(text)
        p.close()
    except Exception:
        pass
    return p


# --------------------------------------------------------------------------
# Datums-Erkennung in Fließtext (de / it / en / ladinisch)
# --------------------------------------------------------------------------

def _mk(d, h1, m1, h2=None, m2=None):
    if h1 is not None:
        try:
            s = d.replace(hour=int(h1) % 24, minute=int(m1 or 0))
            e = d.replace(hour=int(h2) % 24, minute=int(m2 or 0)) if h2 else None
            if e and e < s:
                e += dt.timedelta(days=1)
            return (s, e, False)
        except ValueError:
            pass
    return (d, None, True)


def _year_for(month, day, ref):
    """Jahr ergänzen: Datum liegt eher in der Zukunft (max. ~2 Monate zurück)."""
    y = ref.year
    try:
        cand = dt.date(y, month, day)
    except ValueError:
        return None
    if cand < ref - dt.timedelta(days=60):
        y += 1
    return y


TIME_AFTER = re.compile(
    r"^[^\n\d]{0,25}?(?:um|ore|alle|dalle|da|dales|dala|da les|a les|ales|les|h|at|from|ab)?\s*"
    r"(\d{1,2})(?:[:.](\d{2}))?\s*(?:uhr|h\b)?\s*(domesdi|domesdì|da sera|sera|pm)?"
    r"(?:\s*(?:–|-|bis|fin|a|nchin|to)\s*(?:les\s*)?(\d{1,2})[:.](\d{2}))?")


def _time_after(text, ref_ok=True):
    m = TIME_AFTER.match(text)
    if not m:
        return None, None, None, None
    h, mi, pm, h2, m2 = m.group(1), m.group(2), m.group(3), m.group(4), m.group(5)
    if mi is None and not pm:
        return None, None, None, None  # bloße Zahl ohne :mm -> keine Uhrzeit
    h = int(h)
    if pm and h < 12:
        h += 12
    if h > 23:
        return None, None, None, None
    return h, mi or "00", h2, m2


def find_dates(text, ref_date):
    """Gibt Liste (start, end, all_day, pos) zurück."""
    found = []
    low = ascii_low(text)
    # 05.12.2026 / 5.12. / ai 28.11.
    for m in re.finditer(r"(?<![\d.])(\d{1,2})\.(\d{1,2})\.(\d{4}|\d{2})?(?![\d])", low):
        day, mon = int(m.group(1)), int(m.group(2))
        if not (1 <= mon <= 12 and 1 <= day <= 31):
            continue
        y = m.group(3)
        y = (int(y) + 2000 if len(y) == 2 else int(y)) if y else _year_for(mon, day, ref_date)
        try:
            d = dt.datetime(y, mon, day)
        except (ValueError, TypeError):
            continue
        h, mi, h2, m2 = _time_after(low[m.end():m.end() + 60])
        found.append(_mk(d, h, mi, h2, m2) + (m.start(),))
    # ai 7/12 · 17/10/2026 (ladinisch/italienisch mit Schrägstrich)
    for m in re.finditer(r"(?<![\d/])(\d{1,2})/(\d{1,2})(?:/(\d{4}|\d{2}))?(?![\d/])", low):
        day, mon = int(m.group(1)), int(m.group(2))
        if not (1 <= mon <= 12 and 1 <= day <= 31):
            continue
        if not m.group(3) and not re.search(r"\b(ai|il|am|dl|di|le|al)\s*$", low[max(0, m.start() - 6):m.start()]):
            continue
        y = m.group(3)
        y = (int(y) + 2000 if len(y) == 2 else int(y)) if y else _year_for(mon, day, ref_date)
        try:
            d = dt.datetime(y, mon, day)
        except (ValueError, TypeError):
            continue
        h, mi, h2, m2 = _time_after(low[m.end():m.end() + 60])
        found.append(_mk(d, h, mi, h2, m2) + (m.start(),))
    # 5. Dezember 2026 / ai 5 de dezember / 5 dicembre
    for m in re.finditer(r"(?<![\d.])(\d{1,2})\.?\s+(?:de\s+|di\s+)?([a-z]{2,10})(?:\s+(\d{4}))?", low):
        mon = MONATE.get(m.group(2))
        if not mon:
            continue
        if m.group(2) in ("ma", "me") and not re.search(r"de\s+m[ae]\b", low[m.start():m.end()]):
            continue
        day = int(m.group(1))
        y = int(m.group(3)) if m.group(3) else _year_for(mon, day, ref_date)
        try:
            d = dt.datetime(y, mon, day)
        except (ValueError, TypeError):
            continue
        h, mi, h2, m2 = _time_after(low[m.end():m.end() + 60])
        found.append(_mk(d, h, mi, h2, m2) + (m.start(),))
    found.sort(key=lambda x: x[3])
    return found


# --------------------------------------------------------------------------
# VERANSTALTUNGEN – Quelle 1: Open Data Hub Südtirol
# --------------------------------------------------------------------------

ODH = "https://tourism.api.opendatahub.com/v1"


def odh_items_to_events(items, langs, start_limit, end_limit):
    events = []
    for it in items:
        if it.get("Active") is False:
            continue
        details = it.get("Detail") or {}
        title = pick_lang({k: (v or {}).get("Title") for k, v in details.items()}, langs) \
            or it.get("Shortname") or "(ohne Titel)"
        detail = pick_lang({k: v for k, v in details.items() if v}, langs) or {}
        desc = strip_html(detail.get("BaseText") or detail.get("IntroText") or "")
        loc = it.get("LocationInfo") or {}
        village = pick_lang(((loc.get("DistrictInfo") or {}).get("Name")) or {}, langs) or ""
        municipality = pick_lang(((loc.get("MunicipalityInfo") or {}).get("Name")) or {}, langs) or ""
        contact = pick_lang(it.get("ContactInfos") or {}, langs) or {}
        place = ", ".join(b for b in (contact.get("Address"), contact.get("City")) if b)
        url = ""
        for u in (it.get("EventUrls") or []):
            if isinstance(u, dict):
                v = u.get("Url")
                url = pick_lang(v, langs) if isinstance(v, dict) else (v or "")
                if url:
                    break
        url = url or contact.get("Url") or ""
        offen = lizenz_offen(it.get("LicenseInfo") or {"License": "CC0"})
        img = odh_bild(it.get("ImageGallery"))
        occ = []
        for d in it.get("EventDate") or []:
            day_from = parse_iso(d.get("From"))
            day_to = parse_iso(d.get("To")) or day_from
            if not day_from:
                continue
            b, e = hm(d.get("Begin")), hm(d.get("End"))
            canc = str(d.get("Cancelled") or "0") not in ("0", "", "False", "false") or bool(d.get("IsCancelled"))
            single = d.get("SingleDays")
            days = [day_from]
            if single and day_to.date() > day_from.date():
                n = (day_to.date() - day_from.date()).days
                if n <= 120:
                    days = [day_from + dt.timedelta(days=i) for i in range(n + 1)]
            for day in days:
                start = day.replace(hour=b[0], minute=b[1]) if b else day.replace(hour=0, minute=0)
                end_day = day if (single or not day_to) else day_to
                end = end_day.replace(hour=e[0], minute=e[1]) if e else (end_day if end_day.date() > day.date() else None)
                if end and end < start:
                    end += dt.timedelta(days=1)
                occ.append((start, end, not b, canc))
        if not occ:
            s, e = parse_iso(it.get("DateBegin")), parse_iso(it.get("DateEnd"))
            if s:
                occ.append((s, e, s.hour == 0 and s.minute == 0, False))
        for start, end, all_day, canc in occ:
            if (end or start) < start_limit or start > end_limit:
                continue
            ev = make_event(title, start, "Open Data Hub Südtirol", end=end, all_day=all_day,
                            place=place, village=village or municipality, description=desc,
                            url=url, cancelled=canc, organizer=contact.get("CompanyName") or "",
                            image=img)
            tl = {l: (details.get(l) or {}).get("Title") for l in ("de", "it", "en", "ld")}
            ev["tl"] = {l: v.strip() for l, v in tl.items() if v and v.strip()}
            if offen:
                ev["desc_offen"], ev["bild_offen"] = desc, img
            events.append(ev)
    return events


def src_opendatahub(cfg, s, e):
    locfilter = ",".join("mun" + i for i in cfg["gemeinden"].values())
    page, pages, items = 1, 1, []
    while page <= pages and page <= 50:
        q = urllib.parse.urlencode({"pagenumber": page, "pagesize": 200, "locfilter": locfilter,
                                    "begindate": s.strftime("%Y-%m-%d"), "enddate": e.strftime("%Y-%m-%d"),
                                    "active": "true"})
        data = fetch_json(f"{ODH}/Event?{q}")
        items.extend(data.get("Items") or [])
        pages = int(data.get("TotalPages") or 1)
        page += 1
    return odh_items_to_events(items, cfg["sprachen"], s, e)


# --------------------------------------------------------------------------
# VERANSTALTUNGEN – Quelle 2: altabadia.org
# --------------------------------------------------------------------------

AB = "https://www.altabadia.org"
DATE_LINE = re.compile(r"^(\d{2})\.(\d{2})\.(\d{4})(?:\s*-\s*(\d{2})\.(\d{2})\.(\d{4}))?(\s*-\s*Mehrere Termine)?$")
TIME_LINE = re.compile(r"^(\d{1,2}):(\d{2})\s*h$")
SKIP_LINES = {"online buchbar", "abgesagt", "book online", "cancelled", "prenotabile online", "annullato"}
CANCEL = {"abgesagt", "cancelled", "annullato"}


def parse_altabadia(text, s_lim, e_lim):
    p = parse_page(text)
    L = p.lines
    linkmap = {norm_key(a["text"]): urllib.parse.urljoin(AB, a["href"])
               for a in p.links if "/detail/event/" in a["href"] and a["text"]}
    out = []
    for i, line in enumerate(L):
        m = DATE_LINE.match(line)
        if not m:
            continue
        j, canc = i - 1, False
        while j >= 0 and L[j].lower() in SKIP_LINES:
            canc |= L[j].lower() in CANCEL
            j -= 1
        if j < 0:
            continue
        title = L[j]
        b = j - 1
        while b >= 0 and L[b].lower() in SKIP_LINES:
            canc |= L[b].lower() in CANCEL
            b -= 1
        day = dt.datetime(int(m[3]), int(m[2]), int(m[1]))
        start, all_day, k = day, True, i + 1
        if k < len(L) and TIME_LINE.match(L[k]):
            t = TIME_LINE.match(L[k])
            start, all_day, k = day.replace(hour=int(t[1]), minute=int(t[2])), False, k + 1
        village = L[k] if k < len(L) and not DATE_LINE.match(L[k]) and len(L[k]) < 40 else ""
        end = dt.datetime(int(m[6]), int(m[5]), int(m[4])) if m[4] else None
        if start > e_lim or (end or start) < s_lim:
            continue
        out.append(make_event(title, start, "altabadia.org", end=end, all_day=all_day, village=village,
                              url=linkmap.get(norm_key(title), ""), cancelled=canc,
                              description="Mehrere Termine – siehe Veranstaltungsseite" if m[7] else ""))
    return out, p


def src_altabadia(cfg, s, e):
    events, seen = [], set()
    queue = [AB + "/de/info-service/reise-planen/veranstaltungskalender.html"]
    while queue and len(seen) < 15:
        url = queue.pop(0)
        if url in seen:
            continue
        seen.add(url)
        evs, p = parse_altabadia(fetch(url, accept="text/html"), s, e)
        events.extend(evs)
        for a in p.links:
            h = a["href"]
            if re.search(r"(page|seite|offset|currentPage)[^=]*=\d+", h, re.I) and "event" in h.lower():
                full = urllib.parse.urljoin(url, html.unescape(h))
                if full not in seen:
                    queue.append(full)
    return events


# --------------------------------------------------------------------------
# VERANSTALTUNGEN – Quelle 3: Museum Ladin
# --------------------------------------------------------------------------

def src_museumladin(cfg, s, e):
    posts = fetch_json("https://museumladin.it/wp-json/wp/v2/veranstaltungen?per_page=40&orderby=date&order=desc")
    events, today = [], dt.date.today()
    for post in posts:
        title = strip_html((post.get("title") or {}).get("rendered", ""))
        link = post.get("link") or ""
        if not link:
            continue
        try:
            p = parse_page(fetch(link, accept="text/html"))
        except Exception as ex:
            log(f"   ! Museum Ladin {link}: {ex}")
            continue
        evs = jsonld_events(p.jsonld, "Museum Ladin", link)
        if not evs:
            body = "\n".join(p.lines)
            idx = body.lower().find(title.lower()[:25]) if title else -1
            chunk = body[idx: idx + 1500] if idx >= 0 else body[:4000]
            low = chunk.lower()
            dates = [d[:3] for d in find_dates(chunk, today)]
            if not dates:
                for word, delta in (("heute", 0), ("oggi", 0), ("today", 0), ("morgen", 1), ("domani", 1)):
                    m = re.search(r"\b" + word + r"\b[^\d]{0,20}(\d{1,2})[:.](\d{2})(?:\s*(?:–|-)\s*(\d{1,2})[:.](\d{2}))?", low)
                    if m:
                        d = dt.datetime.combine(today + dt.timedelta(days=delta), dt.time())
                        dates.append(_mk(d, m[1], m[2], m[3], m[4]))
                        break
            ursus = "ursus" in low
            seen = set()
            for st, en, ad in dates:
                if st.date() in seen:
                    continue
                seen.add(st.date())
                evs.append(make_event(
                    title, st, "Museum Ladin", end=en, all_day=ad,
                    place="Museum Ladin Ursus ladinicus" if ursus else "Museum Ladin Ciastel de Tor",
                    village="San Ciascian" if ursus else "San Martin de Tor", url=link,
                    description="\n".join(l for l in p.lines if len(l) > 80)[:600], organizer="Museum Ladin"))
        events.extend(ev for ev in evs if s <= (ev["end"] or ev["start"]) and ev["start"] <= e)
        time.sleep(0.3)
    return events


# --------------------------------------------------------------------------
# VERANSTALTUNGEN + NEWS – La Usc di Ladins (lausc.it)
# --------------------------------------------------------------------------

USC = "https://www.lausc.it"
USC_NICHT_EVENT = ("dutor", "dotor", "medich", "apoteca", "farmacia", "servisc", "tg ladin",
                   "alto adige tv", "trentino tv", "rai ladinia", "pompes funebres")


def _usc_post_date(lines):
    for l in lines:
        m = re.search(r"publiched\w*\s+ai\s+(\d{1,2})\s+de\s+([a-z]+)\s+(\d{4})", ascii_low(l))
        if m and MONATE.get(m[2]):
            try:
                return dt.date(int(m[3]), MONATE[m[2]], int(m[1]))
            except ValueError:
                pass
    return None


def _usc_article_links(page, section):
    seen, out = set(), []
    for a in page.links:
        h = urllib.parse.urljoin(USC, a["href"])
        if re.search(r"/%s/\d+-" % re.escape(section), h) and h not in seen and len(a["text"]) > 3:
            seen.add(h)
            out.append((h, a["text"]))
    return out


def parse_usc_event_article(text, url, s, e, nur_gadertal=True):
    p = parse_page(text)
    ref = _usc_post_date(p.lines) or dt.date.today()
    events = []
    prev = ""
    for line in p.lines:
        low = ascii_low(line)
        if len(line) < 25 or any(w in low for w in USC_NICHT_EVENT):
            prev = line if len(line) < 70 else ""
            continue
        dates = find_dates(line, ref)
        if not dates:
            prev = line if len(line) < 70 else ""
            continue
        if nur_gadertal and not ist_gadertal(line, prev):
            prev = ""
            continue
        # Titel: kurze Zeile davor (Überschrift) oder erster Satzteil
        title = prev if prev and not find_dates(prev, ref) else re.split(r"(?<=[.!?])\s", line)[0]
        if len(title) > 110:
            title = title[:107].rsplit(" ", 1)[0] + " …"
        village = ""
        for o in GADERTAL_ORTE:
            if re.search(r"\b" + re.escape(o) + r"\b", low) and o not in ("gadertal", "val badia", "alta badia"):
                village = o.title()
                break
        seen = set()
        for st, en, ad, _ in dates:
            if st.date() in seen or (en or st) < s or st > e:
                continue
            seen.add(st.date())
            events.append(make_event(title, st, "La Usc di Ladins", end=en, all_day=ad, village=village,
                                     description=line[:700], url=url))
        prev = ""
    return events


def src_lausc(cfg, s, e):
    listing = parse_page(fetch(USC + "/manifestazions-y-evenc", accept="text/html"))
    links = _usc_article_links(listing, "manifestazions-y-evenc")[:8]
    events = []
    for url, _ in links:
        try:
            events.extend(parse_usc_event_article(fetch(url, accept="text/html"), url, s, e))
        except Exception as ex:
            log(f"   ! Usc {url}: {ex}")
        time.sleep(0.3)
    return events


def news_lausc(cfg):
    listing = parse_page(fetch(USC + "/valedes-ladines/val-badia", accept="text/html"))
    items = []
    for url, title in _usc_article_links(listing, "valedes-ladines/val-badia")[:14]:
        date, snippet, img = None, "", ""
        try:
            p = parse_page(fetch(url, accept="text/html"))
            d = _usc_post_date(p.lines)
            date = dt.datetime.combine(d, dt.time(12)) if d else None
            long_lines = [l for l in p.lines if len(l) > 90 and "cookie" not in l.lower()]
            snippet = long_lines[0][:300] if long_lines else ""
            for blob in p.jsonld:
                m = re.search(r'"image"\s*:\s*(?:\{[^}]*"url"\s*:\s*)?"([^"]+)"', blob)
                if m:
                    img = m.group(1)
                    break
        except Exception:
            pass
        items.append({"title": title, "url": url, "source": "La Usc di Ladins", "date": date,
                      "snippet": snippet, "image": img, "lang": "ladin"})
        time.sleep(0.25)
    return items


# --------------------------------------------------------------------------
# VERANSTALTUNGEN – manif.it (ladinischer Vereinskalender des Istitut Micurá de Rü)
# Hier tragen Feuerwehren, Theatervereine, Bauernjugend, Musikkapellen, Chöre,
# Jugenddienst, Bildungsausschüsse usw. der Val Badia ihre Termine ein.
# --------------------------------------------------------------------------

MANIF = "https://www.manif.it"
MANIF_PAISC = {"2": "San Ciascian", "3": "La Ila", "4": "Badia", "6": "Corvara", "7": "Calfosch",
               "9": "La Val", "12": "San Martin", "13": "Lungiarü", "14": "Antermëia", "16": "Al Plan",
               "17": "La Pli", "19": "Rina"}
MANIF_KAT = {"Conzert": "musik", "Teater": "vereine", "Festa": "vereine", "Sport": "sport", "Cujiné": "kulinarik",
             "Religiun, Filosofia": "kirche", "Cultura, Musiga, Teater, Ert": "musik"}
_MANIF_ORT_CACHE = {}


def _manif_ort(e):
    p = str(e.get("paisc") or "")
    if p in MANIF_PAISC:
        return MANIF_PAISC[p]
    if p and p not in _MANIF_ORT_CACHE:
        try:
            m = re.search(r"Paisc:\s*([^\n]+)", "\n".join(parse_page(fetch(MANIF + e["link"], retries=0)).lines))
            _MANIF_ORT_CACHE[p] = m.group(1).strip() if m else ""
        except Exception:
            _MANIF_ORT_CACHE[p] = ""
    return _MANIF_ORT_CACHE.get(p, "")


def manif_events(items, s, e):
    out = []
    for x in items:
        txt = strip_html(x.get("dateTitle") or "")
        m = re.match(r"(\d{2})\.(\d{2})\.(\d{4})\s*(\d{1,2}:\d{2})?(?:\s*-\s*(?:(\d{2})\.(\d{2})\.(\d{4})\s*)?(\d{1,2}:\d{2})?)?", txt)
        if not m:
            continue
        day = dt.datetime(int(m[3]), int(m[2]), int(m[1]))
        start = day.replace(hour=int(m[4][:-3]), minute=int(m[4][-2:])) if m[4] else day
        eday = dt.datetime(int(m[7]), int(m[6]), int(m[5])) if m[5] else day
        end = eday.replace(hour=int(m[8][:-3]), minute=int(m[8][-2:])) if m[8] else (eday if m[5] else None)
        if end and end < start:
            end = None
        if (end or start) < s or start > e:
            continue
        titel = (x.get("title") or "").strip()
        sub = (x.get("subtitle") or "").strip()
        desc = "\n".join(t for t in (sub, strip_html(x.get("infos") or ""), x.get("location") or "") if t)
        url = x.get("title_link") if x.get("extlink") and x.get("title_link") else MANIF + (x.get("link") or "")
        ev = make_event(titel, start, "manif.it", end=end, all_day=not m[4], village=_manif_ort(x),
                        place=x.get("localita") or x.get("address_map") or "", description=desc, url=url,
                        organizer=x.get("union") or "", image=x.get("image") or "",
                        category=x.get("argoment") or x.get("category") or "")
        ev["tl"] = {"ld": titel}
        hint = MANIF_KAT.get(x.get("argoment")) or MANIF_KAT.get(x.get("category"))
        if hint:
            ev["kat_hint"] = hint
        out.append(ev)
    return out


def src_manif(cfg, s, e):
    q = urllib.parse.urlencode({"valley": 1, "category": "false", "start": s.strftime("%Y-%m-%d"), "calendar": 1})
    items = fetch_json(f"{MANIF}/async/events/calendar?{q}")
    return manif_events(items if isinstance(items, list) else [], s, e)


# --------------------------------------------------------------------------
# Generisch: Webseiten mit Terminen im Fließtext, WordPress-Beiträge
# --------------------------------------------------------------------------

TEXT_SKIP = ("iscriziun", "iscrizion", "anmeldung", "anmeldeschluss", "registration", "copyright", "©", "cookie", "privacy")


def text_events(text, url, source, s, e, nur_gadertal=False, ort="", ref=None, skip=TEXT_SKIP):
    p = parse_page(text) if "<" in text[:2000] else None
    lines = p.lines if p else [l.strip() for l in text.splitlines() if l.strip()]
    ref = ref or dt.date.today()
    events, prev = [], ""
    for line in lines:
        low = ascii_low(line)
        if len(line) < 12 or len(line) > 1500 or any(w in low for w in skip):
            prev = line if len(line) < 90 else ""
            continue
        dates = find_dates(line, ref)
        if not dates:
            prev = line if len(line) < 90 else ""
            continue
        if nur_gadertal and not ist_gadertal(line, prev):
            prev = ""
            continue
        title = prev if prev and not find_dates(prev, ref) else re.split(r"(?<=[.!?:])\s", line)[0]
        if len(title) > 110:
            title = title[:107].rsplit(" ", 1)[0] + " …"
        seen = set()
        for st, en, ad, _ in dates:
            if st.date() in seen or (en or st) < s or st > e:
                continue
            seen.add(st.date())
            events.append(make_event(title, st, source, end=en, all_day=ad, village=ort, description=line[:700], url=url))
        prev = ""
    return events


def wordpress_events(base, kategorie, source, s, e, ort=""):
    base = base.rstrip("/")
    cat = ""
    if kategorie:
        cats = fetch_json(f"{base}/wp-json/wp/v2/categories?slug={urllib.parse.quote(kategorie)}")
        cat = f"&categories={cats[0]['id']}" if cats else ""
    posts = fetch_json(f"{base}/wp-json/wp/v2/posts?per_page=20&_fields=title,content,link,date{cat}")
    out = []
    for post in posts:
        ref = (parse_iso(post.get("date")) or dt.datetime.now()).date()
        html_ = (post.get("content") or {}).get("rendered", "")
        titel = strip_html((post.get("title") or {}).get("rendered", ""))
        for ev in text_events(html_, post.get("link", base), source, s, e, ort=ort, ref=ref):
            ev["title"] = titel or ev["title"]
            out.append(ev)
    return out


# --------------------------------------------------------------------------
# NEWS – Google News RSS und weitere Feeds
# --------------------------------------------------------------------------

def parse_rss_items(text, default_source=""):
    items = []
    for raw in re.findall(r"<item\b.*?</item>|<entry\b.*?</entry>", text, re.S | re.I):
        def tag(n):
            m = re.search(r"<%s\b[^>]*>(.*?)</%s>" % (n, n), raw, re.S | re.I)
            if not m:
                return ""
            v = re.sub(r"<!\[CDATA\[(.*?)\]\]>", r"\1", m.group(1), flags=re.S)
            return html.unescape(v).strip()
        title = strip_html(tag("title"))
        link = tag("link") or ((re.search(r'<link[^>]+href="([^"]+)"', raw) or [None, ""])[1])
        src = strip_html(tag("source")) or default_source
        if src and title.endswith(" - " + src):
            title = title[: -len(src) - 3]
        pub = tag("pubDate") or tag("published") or tag("updated") or tag("dc:date")
        date = None
        if pub:
            try:
                date = email.utils.parsedate_to_datetime(pub).astimezone().replace(tzinfo=None)
            except Exception:
                date = parse_iso(pub)
        desc = strip_html(tag("description") or tag("summary") or tag("content"))
        if desc.startswith(title):
            desc = ""
        img = (re.search(r'<(?:media:content|enclosure|media:thumbnail)[^>]+url="([^"]+)"', raw) or [None, ""])[1]
        items.append({"title": title, "url": link, "source": src, "date": date,
                      "snippet": desc[:300], "image": img})
    return items


def news_google(cfg):
    ncfg = cfg["news"]
    out = []
    for lang, gl, ceid in (("de", "IT", "IT:de"), ("it", "IT", "IT:it")):
        for q in ncfg["suchbegriffe"]:
            query = f"{q} when:{int(ncfg.get('tage_zurueck', 14))}d"
            url = ("https://news.google.com/rss/search?" +
                   urllib.parse.urlencode({"q": query, "hl": lang, "gl": gl, "ceid": ceid}))
            try:
                for it in parse_rss_items(fetch(url, accept="application/rss+xml")):
                    it["lang"] = lang
                    out.append(it)
            except Exception as ex:
                log(f"   ! Google News '{q}': {ex}")
            time.sleep(0.4)
    return out


def collect_news(cfg, discovered):
    ncfg, stats, items = cfg["news"], {}, []
    jobs = []
    if ncfg.get("lausc_val_badia", True):
        jobs.append(("La Usc di Ladins (News)", lambda: news_lausc(cfg)))
    if ncfg.get("google_news", True):
        jobs.append(("Google News", lambda: news_google(cfg)))
    for f in ncfg.get("weitere_feeds") or []:
        if f.get("aktiv", True) and f.get("url"):
            jobs.append((f.get("name") or f["url"], lambda f=f: parse_rss_items(fetch(f["url"]), f.get("name", ""))))
    for d in discovered:
        if d.get("aktiv") and d.get("art") == "news":
            jobs.append((d["name"], lambda d=d: [x for x in parse_rss_items(fetch(d["url"]), d["name"])
                                                  if ist_gadertal(x["title"], x["snippet"])]))
    for name, job in jobs:
        try:
            got = job()
            stats[name] = len(got)
            items.extend(got)
        except Exception as ex:
            stats[name] = "Fehler"
            log(f"   ! News {name}: {ex}")
    # Doppelte entfernen, nach Datum sortieren
    limit = dt.datetime.now() - dt.timedelta(days=int(ncfg.get("tage_zurueck", 14)) + 1)
    uniq = {}
    for it in items:
        if not it.get("title") or not it.get("url"):
            continue
        if it.get("date") and it["date"] < limit:
            continue
        if SICHER:   # Schlagzeile + Quelle + Link, keine fremden Texte/Bilder
            it["snippet"], it["image"] = "", ""
        k = norm_key(it["title"])[:70]
        if k not in uniq or (not uniq[k].get("snippet") and it.get("snippet")):
            uniq[k] = it
    res = sorted(uniq.values(), key=lambda x: x.get("date") or dt.datetime(1970, 1, 1), reverse=True)
    return res[: int(ncfg.get("max_meldungen", 120))], stats


# --------------------------------------------------------------------------
# WETTER – Landeswetterdienst (Open Data Hub) + Open-Meteo
# --------------------------------------------------------------------------

def collect_weather(cfg):
    w, stats = {"land": None, "orte": []}, {}
    try:
        d = fetch_json(f"{ODH}/Weather?language=de")
        c = (d.get("Conditions") or [{}])[0]
        w["land"] = {
            "titel": c.get("Title") or "", "text": c.get("WeatherDesc") or c.get("Weatherdesc") or "",
            "lage": c.get("WeatherCondition") or "", "temperaturen": c.get("Temperatures") or "",
            "entwicklung": d.get("Evolution") or d.get("evolution") or "",
            "zuverlaessigkeit": c.get("Reliability") or "",
            "vorhersage": [{"datum": (f.get("Date") or f.get("date") or "")[:10],
                            "text": f.get("WeatherDesc") or f.get("Weatherdesc") or "",
                            "icon": f.get("WeatherImgUrl") or f.get("WeatherImgurl") or "",
                            "max": f.get("TempMaxmax"), "min": f.get("TempMinmin")}
                           for f in (d.get("Forecast") or [])[:4]],
        }
        stats["Landeswetterdienst Südtirol"] = "ok"
    except Exception as ex:
        stats["Landeswetterdienst Südtirol"] = "Fehler"
        log(f"   ! Landeswetter: {ex}")
    ok = 0
    for name, (lat, lon) in cfg["wetter"]["orte"].items():
        q = urllib.parse.urlencode({
            "latitude": lat, "longitude": lon, "timezone": "Europe/Rome", "forecast_days": 7,
            "current": "temperature_2m,apparent_temperature,weather_code,wind_speed_10m,is_day",
            "daily": "weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,"
                     "snowfall_sum,precipitation_probability_max,sunrise,sunset"})
        try:
            d = fetch_json("https://api.open-meteo.com/v1/forecast?" + q)
            cur, dy = d.get("current") or {}, d.get("daily") or {}
            days = []
            for i, day in enumerate(dy.get("time") or []):
                code = (dy.get("weather_code") or [None])[i]
                days.append({"datum": day, "code": code, "icon": WMO.get(code, ("•", ""))[0],
                             "text": WMO.get(code, ("", "–"))[1],
                             "max": (dy.get("temperature_2m_max") or [None])[i],
                             "min": (dy.get("temperature_2m_min") or [None])[i],
                             "regen": (dy.get("precipitation_sum") or [None])[i],
                             "schnee": (dy.get("snowfall_sum") or [None])[i],
                             "wahrsch": (dy.get("precipitation_probability_max") or [None])[i],
                             "auf": ((dy.get("sunrise") or [""])[i] or "")[11:16],
                             "unter": ((dy.get("sunset") or [""])[i] or "")[11:16]})
            code = cur.get("weather_code")
            w["orte"].append({"name": name, "temp": cur.get("temperature_2m"), "code": code,
                              "gefuehlt": cur.get("apparent_temperature"), "wind": cur.get("wind_speed_10m"),
                              "icon": WMO.get(code, ("•", ""))[0], "text": WMO.get(code, ("", "–"))[1],
                              "tage": days, "hoehe": d.get("elevation")})
            ok += 1
        except Exception as ex:
            log(f"   ! Wetter {name}: {ex}")
        time.sleep(0.2)
    stats["Open-Meteo (Dörfer)"] = ok if ok else "Fehler"
    w["stand"] = dt.datetime.now().isoformat(timespec="minutes")
    try:
        w["mix"] = wetter_mix(cfg)
        stats["Wetter-Mix"] = len(w["mix"]["tage"])
    except Exception as ex:
        log(f"   ! Wetter-Mix: {ex}")
    return w, stats


# --------------------------------------------------------------------------
# Generische Formate: JSON-LD, ICS, WordPress-"The Events Calendar"
# --------------------------------------------------------------------------

def jsonld_events(blobs, source, page_url=""):
    out = []

    def walk(o):
        if isinstance(o, list):
            for x in o:
                walk(x)
        elif isinstance(o, dict):
            t = o.get("@type")
            types = t if isinstance(t, list) else [t]
            if any(isinstance(x, str) and x.endswith("Event") for x in types):
                st = parse_iso(o.get("startDate") or "")
                if st:
                    loc = o.get("location") or {}
                    loc = loc[0] if isinstance(loc, list) and loc else loc
                    place, village = "", ""
                    if isinstance(loc, dict):
                        place = loc.get("name") or ""
                        addr = loc.get("address") or {}
                        village = addr.get("addressLocality", "") if isinstance(addr, dict) else str(addr)
                    elif isinstance(loc, str):
                        place = loc
                    img = o.get("image")
                    img = img[0] if isinstance(img, list) and img else img
                    img = img.get("url", "") if isinstance(img, dict) else (img or "")
                    org = o.get("organizer") or {}
                    org = org[0] if isinstance(org, list) and org else org
                    out.append(make_event(
                        strip_html(o.get("name") or ""), st, source, end=parse_iso(o.get("endDate") or ""),
                        all_day=len(str(o.get("startDate") or "")) <= 10, place=place, village=village,
                        description=strip_html(o.get("description") or ""), url=o.get("url") or page_url,
                        cancelled="Cancelled" in str(o.get("eventStatus") or ""),
                        organizer=org.get("name", "") if isinstance(org, dict) else str(org),
                        image=img if isinstance(img, str) else ""))
            for k in ("@graph", "subEvent", "itemListElement", "item", "event", "events"):
                if k in o:
                    walk(o[k])

    for b in blobs:
        try:
            walk(json.loads(b.strip()))
        except Exception:
            continue
    return out


def parse_ics(text, source, s_lim, e_lim):
    text = re.sub(r"\r?\n[ \t]", "", text)
    events = []
    for block in re.findall(r"BEGIN:VEVENT(.*?)END:VEVENT", text, re.S):
        props = {}
        for line in block.strip().splitlines():
            if ":" in line:
                k, v = line.split(":", 1)
                props.setdefault(k.split(";")[0].upper(), v)

        def val(n):
            return props.get(n, "").replace("\\n", "\n").replace("\\N", "\n").replace("\\,", ",").replace("\\;", ";").strip()

        def ics_dt(n):
            v = props.get(n, "").strip()
            if re.fullmatch(r"\d{8}", v):
                return dt.datetime.strptime(v, "%Y%m%d"), True
            m = re.fullmatch(r"(\d{8}T\d{4,6})(Z?)", v)
            if m:
                d = dt.datetime.strptime(m[1][:13] if len(m[1]) == 13 else m[1][:15],
                                         "%Y%m%dT%H%M" if len(m[1]) == 13 else "%Y%m%dT%H%M%S")
                if m[2]:
                    d = d.replace(tzinfo=dt.timezone.utc).astimezone().replace(tzinfo=None)
                return d, False
            return None, False

        st, ad = ics_dt("DTSTART")
        if not st:
            continue
        en, _ = ics_dt("DTEND")
        if ad and en:
            en -= dt.timedelta(days=1)
            en = en if en > st else None
        if (en or st) < s_lim or st > e_lim:
            continue
        events.append(make_event(val("SUMMARY"), st, source, end=en, all_day=ad, place=val("LOCATION"),
                                 description=val("DESCRIPTION"), url=val("URL"),
                                 cancelled=val("STATUS").upper() == "CANCELLED"))
    return events


def tribe_events(data, source):
    out = []
    for ev in (data or {}).get("events") or []:
        st = parse_iso(ev.get("start_date"))
        if not st:
            continue
        venue = ev.get("venue") or {}
        venue = venue if isinstance(venue, dict) else {}
        out.append(make_event(strip_html(ev.get("title")), st, source, end=parse_iso(ev.get("end_date")),
                              all_day=bool(ev.get("all_day")), place=venue.get("venue", ""),
                              village=venue.get("city", ""), description=strip_html(ev.get("description"))[:800],
                              url=ev.get("url", ""), image=((ev.get("image") or {}) or {}).get("url", "")
                              if isinstance(ev.get("image"), dict) else ""))
    return out


def src_generic(spec, s, e):
    name, typ, url = spec.get("name") or spec["url"], spec.get("type", "jsonld"), spec["url"]
    if typ == "textseite":
        evs = text_events(fetch(url, accept="text/html"), url, name, s, e, nur_gadertal=spec.get("nur_gadertal", False),
                          ort=spec.get("ort", ""))
    elif typ == "wordpress":
        evs = wordpress_events(url, spec.get("kategorie", ""), name, s, e, ort=spec.get("ort", ""))
    elif typ == "tribe":
        q = urllib.parse.urlencode({"start_date": s.strftime("%Y-%m-%d"), "end_date": e.strftime("%Y-%m-%d"), "per_page": 50})
        evs = tribe_events(fetch_json(url + ("&" if "?" in url else "?") + q), name)
    else:
        text = fetch(url)
        if typ == "ics":
            evs = parse_ics(text, name, s, e)
        else:
            evs = jsonld_events(parse_page(text).jsonld, name, url)
    for ev in evs:
        if not ev["village"] and spec.get("ort"):
            ev["village"] = spec["ort"]
    if spec.get("nur_gadertal"):
        evs = [x for x in evs if ist_gadertal(x["title"], x["place"], x["village"], x["description"][:300])]
    return [x for x in evs if s <= (x["end"] or x["start"]) and x["start"] <= e]


# --------------------------------------------------------------------------
# AUTOMATISCHE QUELLENSUCHE
# --------------------------------------------------------------------------

def search_web(query):
    """Websuche ohne API-Schlüssel: Bing-RSS, Ersatz DuckDuckGo-HTML."""
    urls = []
    try:
        t = fetch("https://www.bing.com/search?" + urllib.parse.urlencode({"q": query, "format": "rss", "count": 30}))
        urls = [i["url"] for i in parse_rss_items(t) if i.get("url", "").startswith("http")]
    except Exception:
        pass
    if not urls:
        try:
            t = fetch("https://html.duckduckgo.com/html/?" + urllib.parse.urlencode({"q": query}))
            for a in parse_page(t).links:
                h = a["href"]
                if "uddg=" in h:
                    h = urllib.parse.unquote(urllib.parse.parse_qs(urllib.parse.urlparse(h).query).get("uddg", [""])[0])
                if h.startswith("http") and "duckduckgo" not in h:
                    urls.append(h)
        except Exception:
            pass
    return urls


def analyse_page(url, text, s, e):
    """Findet maschinenlesbare Event-/News-Quellen auf einer Seite."""
    p = parse_page(text)
    cands = []
    evs = jsonld_events(p.jsonld, url, url)
    if evs:
        cands.append({"type": "jsonld", "url": url, "art": "events"})
    for typ, href in p.feeds:
        cands.append({"type": typ, "url": urllib.parse.urljoin(url, href), "art": "events" if typ == "ics" else "news"})
    for a in p.links:
        h = a["href"].strip()
        hl = h.lower()
        if hl.startswith("webcal://"):
            h = "https://" + h[9:]
        if hl.endswith(".ics") or "ical=1" in hl or hl.startswith("webcal://") or "outlook-ical" in hl:
            cands.append({"type": "ics", "url": urllib.parse.urljoin(url, h), "art": "events"})
    if "wp-json" in text or "wordpress" in p.generator.lower():
        base = "{0.scheme}://{0.netloc}".format(urllib.parse.urlparse(url))
        cands.append({"type": "tribe", "url": base + "/wp-json/tribe/events/v1/events", "art": "events"})
    return cands


def test_candidate(c, s, e):
    """Lädt eine Kandidatenquelle probeweise und zählt relevante Einträge."""
    try:
        if c["art"] == "news":
            items = parse_rss_items(fetch(c["url"]))
            rel = [i for i in items if ist_gadertal(i["title"], i["snippet"])]
            return len(items), len(rel)
        spec = dict(c, name=c["url"])
        evs = src_generic(spec, s, e)
        rel = [x for x in evs if ist_gadertal(x["title"], x["place"], x["village"], x["description"][:300])]
        return len(evs), len(rel)
    except Exception:
        return 0, 0


def quellensuche(cfg, state):
    qcfg = cfg["quellensuche"]
    known = {d["url"] for d in state.get("gefunden", [])}
    known |= {q.get("url") for q in cfg.get("weitere_quellen") or []}
    known_domains = {"opendatahub.com", "altabadia.org", "lausc.it", "news.google.com", "museumladin.it"}
    excl = qcfg.get("ausschliessen") or []
    today = dt.datetime.combine(dt.date.today(), dt.time())
    s, e = today, today + dt.timedelta(days=int(cfg.get("tage_voraus", 90)))

    pages = list(qcfg.get("start_seiten") or [])
    terms = qcfg.get("suchbegriffe") or []
    # jeden Tag andere Suchbegriffe (rotierend), damit nicht immer dasselbe gesucht wird
    off = dt.date.today().toordinal() % max(1, len(terms))
    for term in (terms[off:] + terms[:off])[:6]:
        log(f"   Suche: {term}")
        pages.extend(search_web(term))
        time.sleep(1.0)
    checked = set(state.get("gepruefte_seiten", [])[-3000:])
    neu, tested = [], 0
    for url in pages:
        if tested >= int(qcfg.get("max_seiten_pro_lauf", 30)):
            break
        dom = urllib.parse.urlparse(url).netloc.lower()
        if not dom or any(x in dom or x in url for x in excl) or url in checked:
            continue
        if any(dom.endswith(k) for k in known_domains):
            continue
        checked.add(url)
        tested += 1
        try:
            text = fetch(url, accept="text/html", retries=0, timeout=20)
        except Exception:
            continue
        if not ist_gadertal(text[:200000]):
            continue
        for c in analyse_page(url, text, s, e):
            if c["url"] in known:
                continue
            known.add(c["url"])
            total, rel = test_candidate(c, s, e)
            if total == 0:
                continue
            entry = {"name": dom.replace("www.", ""), "url": c["url"], "type": c["type"], "art": c["art"],
                     "gefunden_auf": url, "gefunden_am": dt.date.today().isoformat(),
                     "eintraege": total, "gadertal_eintraege": rel,
                     "aktiv": bool(qcfg.get("automatisch_aktivieren", True) and rel > 0)}
            neu.append(entry)
            log(f"   ★ Neue Quelle: {entry['name']} ({c['type']}, {rel}/{total} Gadertal-Einträge)"
                + (" – aktiviert" if entry["aktiv"] else ""))
        time.sleep(0.5)
    state.setdefault("gefunden", []).extend(neu)
    state["gepruefte_seiten"] = list(checked)[-3000:]
    state["letzte_quellensuche"] = dt.datetime.now().isoformat(timespec="minutes")
    return neu


# --------------------------------------------------------------------------
# Sammeln & Zusammenführen
# --------------------------------------------------------------------------

def dedupe(events):
    by_key = {}
    for ev in events:
        if not ev["title"]:
            continue
        nk = norm_key(ev["title"])[:60]
        key = (nk, ev["start"].date(), "" if ev["all_day"] else ev["start"].strftime("%H%M"))
        loose = (nk, ev["start"].date())
        hit = by_key.get(key) or by_key.get(loose)
        if hit:
            for src in ev["sources"]:
                if src not in hit["sources"]:
                    hit["sources"].append(src)
            for f in ("description", "url", "place", "village", "image", "organizer", "end", "category",
                      "desc_offen", "bild_offen"):
                if not hit.get(f) and ev.get(f):
                    hit[f] = ev[f]
            if ev.get("tl"):
                hit["tl"] = {**ev["tl"], **(hit.get("tl") or {})}
            if hit["all_day"] and not ev["all_day"]:
                hit["start"], hit["all_day"] = ev["start"], False
            hit["cancelled"] = hit["cancelled"] or ev["cancelled"]
        else:
            by_key[key] = ev
            by_key.setdefault(loose, ev)
    uniq = {id(v): v for v in by_key.values()}.values()
    return sorted(uniq, key=lambda x: (x["start"], x["title"].lower()))


def collect_events(cfg, discovered):
    today = dt.datetime.combine(dt.date.today(), dt.time())
    end = today + dt.timedelta(days=int(cfg.get("tage_voraus", 90)), hours=23, minutes=59)
    q = cfg.get("quellen", {})
    jobs = []
    if q.get("opendatahub", True):
        jobs.append(("Open Data Hub Südtirol", lambda: src_opendatahub(cfg, today, end)))
    if q.get("manif", True):
        jobs.append(("manif.it (Vereine Val Badia)", lambda: src_manif(cfg, today, end)))
    if q.get("altabadia", True):
        jobs.append(("altabadia.org", lambda: src_altabadia(cfg, today, end)))
    if q.get("museumladin", True):
        jobs.append(("Museum Ladin", lambda: src_museumladin(cfg, today, end)))
    if q.get("lausc", True):
        jobs.append(("La Usc di Ladins", lambda: src_lausc(cfg, today, end)))
    for spec in cfg.get("weitere_quellen") or []:
        if spec.get("aktiv", True) and spec.get("url"):
            jobs.append((spec.get("name") or spec["url"], lambda sp=spec: src_generic(sp, today, end)))
    for d in discovered:
        if d.get("aktiv") and d.get("art") == "events":
            sp = dict(d, nur_gadertal=True)
            jobs.append((d["name"] + " (gefunden)", lambda sp=sp: src_generic(sp, today, end)))
    all_ev, stats = [], {}
    for name, job in jobs:
        log(f"→ {name} …")
        try:
            evs = job()
            stats[name] = len(evs)
            all_ev.extend(evs)
            log(f"   {len(evs)} Termine")
        except Exception as ex:
            stats[name] = "Fehler"
            log(f"   ! Fehler: {ex}")
    return dedupe(all_ev), stats, len(all_ev)


# --------------------------------------------------------------------------
# Kategorien und Preis für Veranstaltungen
# --------------------------------------------------------------------------

KATEGORIEN = {
    "musik": ["konzert", "musik", "concert", "conzert", "musica", "musiga", "müjiga", "chor", "band", "orgel", "musiga", "conzert", "cor ", "cor di", "kyrios", "rorate",
              "musikkapelle", "banda", "jazz", "dj", "party", "festival", "sonns", "cianté", "soné", "badiamusica"],
    "sport": ["ski", "weltcup", "lauf", "rennen", "race", "trail", "bike", "rad", "marathon", "maratona", "turnier",
              "torneo", "sport", "langlauf", "nordic", "rodel", "eishockey", "fußball", "calcio", "e-bike", "skitour",
              "klettersteig", "wanderung", "excursion", "escursione", "hike", "gran risa", "sellaronda"],
    "kirche": ["messe", "gottesdienst", "prozession", "kirche", "kirchen", "pfarr", "santa", "sant", "san micur",
               "nikolaus", "leonhard", "linert", "wallfahrt", "pilger", "mëssa", "messa", "chiesa", "andacht",
               "heilig", "crusc", "advent", "rosenkranz", "religion", "dlijia", "rorate", "pluania", "consei de cora"],
    "vereine": ["verein", "uniun", "union", "feuerwehr", "pompieri", "studafüch", "musikkapelle", "schützen",
                "jugend", "lia", "hauptversammlung", "vollversammlung", "radunanza", "ski club", "sportverein",
                "bauernjugend", "katholische", "kfs", "frauen", "senioren", "theater", "teater", "dorffest", "festa",
                "stodafuch", "stödafüch", "uniun", "jonëza da paur", "joneza", "schira jonila", "kvw", "sentada generala", "consei de formaziun"],
    "kulinarik": ["verkostung", "degustazione", "tasting", "wein", "vino", "speck", "käse", "knödel", "bales",
                  "kulinar", "gourmet", "gastronom", "essen", "frühstück", "brunch", "aperitif", "kochkurs",
                  "saus", "markt", "marcé", "mercato", "roda dles saus", "sommelier", "festa", "fest"],
    "kinder": ["kinder", "kids", "bambini", "famil", "jugend", "baby", "märchen", "workshop für kinder",
               "kidshour", "spielplatz", "jüni", "mitans", "kindertheater", "schatz", "tesur", "nikolaus",
               "micurá", "bastel", "laboratorio", "mituns", "families"],
}

GRATIS_WORTE = ["eintritt frei", "freier eintritt", "kostenlos", "gratis", "ingresso libero", "free entry",
                "free admission", "entrada debann", "entrada de bann", "ohne anmeldung", "teilnahme ist frei",
                "admission is free", "ingresso gratuito"]


def kategorisieren(ev):
    t = " " + ascii_low(ev["title"] + " " + ev.get("description", "")[:600]) + " "
    kats = []
    for k, words in KATEGORIEN.items():
        for w in words:
            w = ascii_low(w)
            hit = re.search(r"(?<![a-z])" + re.escape(w), t) if len(w) <= 5 else (w in t)
            if hit:
                kats.append(k)
                break
    return kats[:3]


def preis_erkennen(ev):
    t = ascii_low(ev["title"] + " " + ev.get("description", ""))
    if any(ascii_low(w) in t for w in GRATIS_WORTE):
        return "gratis", 0
    raw = (ev["title"] + " " + ev.get("description", "")).lower()
    m = re.findall(r"(?:€|eur(?:o)?)\s*(\d{1,4}(?:[.,]\d{2})?)|(\d{1,4}(?:[.,]\d{2})?)\s*(?:€|eur(?:o)?\b)", raw)
    vals = []
    for a, b in m:
        try:
            vals.append(float((a or b).replace(",", ".")))
        except ValueError:
            pass
    if vals:
        return "kosten", min(vals)
    return "", None


# --------------------------------------------------------------------------
# PRAKTISCH – Orte aus dem Open Data Hub (Lifte, Pisten, Hütten, Touren …)
# --------------------------------------------------------------------------

POI_REGELN = [
    # (Kategorie, Stichworte in Tags/Typ)
    ("lift", ["aufstiegsanlage", "seilbahn", "sessellift", "kabinenbahn", "umlaufbahn", "skilift", "lifts", "cable car", "chairlift", "gondel"]),
    ("piste", ["skipiste", "piste", "slope"]),
    ("rodel", ["rodel", "sledg", "slittino"]),
    ("skitour", ["skitour", "ski tour", "scialpin", "schneeschuh", "snowshoe", "ciaspol"]),
    ("klettersteig", ["klettersteig", "via ferrata", "ferrata"]),
    ("mtb", ["mountainbike", "mtb", "radtour", "bike", "rennrad", "e-bike", "radfahren"]),
    ("winterwandern", ["winterwander", "winter hiking", "escursioni invernali", "winterspaziergang"]),
    ("wandern", ["wander", "hiking", "escursion", "spaziergang", "themenweg", "rundweg", "höhenweg", "gipfeltour", "almwanderung"]),
    ("loipe", ["langlauf", "loipe", "cross-country", "fondo"]),
    ("huette", ["hütte", "huette", "alm", "schutzhütte", "rifugio", "malga", "baita", "huts"]),
    ("gastro", ["essen trinken", "restaurant", "gastronom", "pizzeria", "bar", "café", "cafe", "ristorante", "gasthaus", "eat and drink", "eating"]),
    ("hofladen", ["hofladen", "bauernladen", "direktvermarkt", "farm shop", "bauernhof", "roter hahn", "bauernmarkt"]),
    ("schlechtwetter", ["museum", "musei", "hallenbad", "schwimmbad", "schwimm", "kletterhalle", "boulder", "indoor", "bibliothek", "kino", "wellness", "eislauf", "eisstadion"]),
    ("familie", ["familie", "familien", "kinder", "spielplatz", "family", "bambini", "streichelzoo", "erlebnisweg"]),
    ("parken", ["parkplatz", "parkhaus", "parking", "parcheggio"]),
    ("geschaeft", ["geschäft", "shop", "einkauf", "sportgeschäft", "verleih", "rental", "apotheke", "lebensmittel"]),
]

POI_FIELDS = ("Id,Detail,Type,SubType,PoiType,SmgTags,Tags,IsOpen,Active,GpsInfo,GpsTrack,OperationSchedule,"
              "ContactInfos,ImageGallery,Difficulty,DistanceLength,DistanceDuration,AltitudeDifference,AltitudeSumUp,"
              "AltitudeHighestPoint,LocationInfo,HasFreeEntrance,Highlight,AdditionalPoiInfos,Shortname")


def poi_kategorien(it):
    teile = [it.get("Type"), it.get("SubType"), it.get("PoiType")]
    teile += it.get("SmgTags") or []
    for t in it.get("Tags") or []:
        if isinstance(t, dict):
            teile.append(t.get("Id") or t.get("Name") or "")
    for v in (it.get("AdditionalPoiInfos") or {}).values():
        if isinstance(v, dict):
            teile += v.get("Categories") or []
            teile += [v.get("MainType") or "", v.get("SubType") or "", v.get("PoiType") or ""]
    T = " " + ascii_low(" ".join(str(x) for x in teile if x)) + " "
    kats = []
    for kat, words in POI_REGELN:
        if any(ascii_low(w) in T for w in words):
            kats.append(kat)
    # Lift und Piste nicht zugleich als Wanderung zählen
    if "lift" in kats or "piste" in kats:
        kats = [k for k in kats if k not in ("wandern", "mtb", "familie")] or kats
    return kats


WOCHENTAGE = ["Monday", "Tuesday", "Wednesday", "Thuresday", "Friday", "Saturday", "Sunday"]


def zeiten_text(sched):
    """OperationSchedule -> kurze Liste [{von, bis, zeiten}]"""
    out = []
    for s in sched or []:
        von, bis = (s.get("Start") or "")[:10], (s.get("Stop") or "")[:10]
        zeiten = []
        for t in s.get("OperationScheduleTime") or []:
            if t.get("State") in (0, "0"):  # geschlossen
                continue
            tage = [i for i, w in enumerate(WOCHENTAGE) if t.get(w) or (w == "Thuresday" and t.get("Thursday"))]
            a, b = (t.get("Start") or "")[:5], (t.get("End") or "")[:5]
            zeiten.append({"tage": tage, "von": a, "bis": b})
        out.append({"von": von, "bis": bis, "zeiten": zeiten})
    return out[:4]


def poi_aus_odh(it, langs):
    det = it.get("Detail") or {}
    titel = {l: (det.get(l) or {}).get("Title") for l in ("de", "it", "en", "ld") if (det.get(l) or {}).get("Title")}
    if not titel:
        titel = {"de": it.get("Shortname") or "?"}
    text = {}
    for l in ("de", "it", "en", "ld"):
        d = det.get(l) or {}
        tx = strip_html(d.get("IntroText") or d.get("BaseText") or "")
        if tx:
            text[l] = tx[:900]
    gps = None
    for g in it.get("GpsInfo") or []:
        if g.get("Latitude"):
            gps = [round(g["Latitude"], 5), round(g["Longitude"], 5)]
            if g.get("Gpstype") in ("position", "Standpunkt", "startingandarrivalpoint", "valleystationpoint"):
                break
    gpx = ""
    for tr in it.get("GpsTrack") or []:
        if isinstance(tr, dict) and tr.get("GpxTrackUrl"):
            gpx = tr["GpxTrackUrl"]
            if (tr.get("Type") or "").lower().startswith("detail"):
                break
    contact = pick_lang(it.get("ContactInfos") or {}, langs) or {}
    loc = it.get("LocationInfo") or {}
    dorf = pick_lang(((loc.get("DistrictInfo") or {}).get("Name")) or {}, langs) or \
        pick_lang(((loc.get("MunicipalityInfo") or {}).get("Name")) or {}, langs) or ""
    gal = [g for g in (it.get("ImageGallery") or []) if lizenz_offen(g)] if SICHER else (it.get("ImageGallery") or [])
    tags = " ".join(str(x) for x in (it.get("SmgTags") or [])).lower() + " " + str(it.get("Type") or "").lower()
    saison = [x for x, w in (("sommer", ("sommer", "summer")), ("winter", ("winter",))) if any(v in tags for v in w)]
    diff = str(it.get("Difficulty") or "").strip()
    stufe = ""
    if diff.isdigit():
        n = int(diff)
        stufe = "leicht" if n <= 2 else "mittel" if n <= 4 else "schwer"
    elif diff:
        dl = diff.lower()
        stufe = "leicht" if any(w in dl for w in ("leicht", "easy", "facile")) else "schwer" if any(w in dl for w in ("schwer", "diffic", "hard")) else "mittel"
    return {
        "id": it.get("Id"), "k": poi_kategorien(it), "t": titel, "tx": text, "gps": gps,
        "saison": saison, "stufe": stufe,
        "offen": it.get("IsOpen"), "zeiten": zeiten_text(it.get("OperationSchedule")),
        "schwierig": it.get("Difficulty"), "km": it.get("DistanceLength"), "h": it.get("DistanceDuration"),
        "hm": it.get("AltitudeSumUp") or it.get("AltitudeDifference"), "gpx": gpx,
        "img": gal[0].get("ImageUrl", "") if gal and isinstance(gal[0], dict) else "",
        "dorf": dorf, "tel": contact.get("Phonenumber") or "", "web": contact.get("Url") or "",
        "adr": ", ".join(x for x in (contact.get("Address"), contact.get("City")) if x),
        "gratis": it.get("HasFreeEntrance"), "tipp": bool(it.get("Highlight")),
    }


def collect_pois(cfg):
    locfilter = ",".join("mun" + i for i in cfg["gemeinden"].values())
    page, pages, items = 1, 1, []
    while page <= pages and page <= 60:
        q = urllib.parse.urlencode({"pagenumber": page, "pagesize": 250, "locfilter": locfilter,
                                    "active": "true", "fields": POI_FIELDS})
        d = fetch_json(f"{ODH}/ODHActivityPoi?{q}")
        items.extend(d.get("Items") or [])
        pages = int(d.get("TotalPages") or 1)
        page += 1
    pois = [poi_aus_odh(it, cfg["sprachen"]) for it in items]
    return [p for p in pois if p["k"]]


def im_gebiet(cfg, lat, lon):
    a, b, c, d = cfg["gebiet"]
    return lat is not None and lon is not None and a <= lon <= c and b <= lat <= d


def collect_webcams(cfg):
    page, pages, cams = 1, 1, []
    while page <= pages and page <= 20:
        q = urllib.parse.urlencode({"pagenumber": page, "pagesize": 300, "active": "true",
                                    "fields": "Id,Webcamname,Detail,GpsInfo,GpsPoints,WebCamProperties,ImageGallery,Shortname,LicenseInfo"})
        d = fetch_json(f"{ODH}/WebcamInfo?{q}")
        for it in d.get("Items") or []:
            pos = ((it.get("GpsPoints") or {}).get("position") or {})
            lat, lon = pos.get("Latitude"), pos.get("Longitude")
            if lat is None:
                for g in it.get("GpsInfo") or []:
                    lat, lon = g.get("Latitude"), g.get("Longitude")
                    break
            if not im_gebiet(cfg, lat, lon):
                continue
            if cfg.get("rechtssicher", True) and not lizenz_offen(it.get("LicenseInfo")):
                continue   # nur Webcam-Einträge mit offener Lizenz im Open Data Hub
            p = it.get("WebCamProperties") or {}
            gal = it.get("ImageGallery") or []
            bild = p.get("WebcamUrl") or (gal[0].get("ImageUrl") if gal and isinstance(gal[0], dict) else "")
            if not bild:
                continue
            name = pick_lang(it.get("Webcamname") or {}, cfg["sprachen"]) if isinstance(it.get("Webcamname"), dict) \
                else (it.get("Webcamname") or it.get("Shortname") or "Webcam")
            cams.append({"name": name, "bild": bild, "stream": p.get("StreamUrl") or "", "gps": [lat, lon]})
        pages = int(d.get("TotalPages") or 1)
        page += 1
    for c in cams:
        c.setdefault("gruppe", "Weitere")
        c.setdefault("dorf", "")
        c.setdefault("text", "")
    if not cfg.get("_webcam_bilder", not cfg.get("rechtssicher", True)):
        # rechtssicher: nur Name, Ort und Link zum Betreiber – die Bilder gehören den Webcam-Betreibern
        for c in cams:
            c["link"] = c.get("stream") or c.get("bild") or ""
            c["bild"] = ""
        return [c for c in cams if c["link"]]
    try:
        ab = collect_webcams_altabadia()
    except Exception as ex:
        log(f"   ! Webcams Alta Badia: {ex}")
        ab = []
    seen, names, out = set(), set(), []
    for c in ab + cams:
        key = norm_key(c["name"])[:30]
        if c["bild"] in seen or (c.get("gruppe") == "Weitere" and key in names):
            continue
        seen.add(c["bild"])
        names.add(key)
        out.append(c)
    return out


# --------------------------------------------------------------------------
# WEBCAMS – offizielle Seite von Alta Badia (inkl. Webcams der Betriebe)
# --------------------------------------------------------------------------

AB_WEBCAM_SEITEN = [("https://www.altabadia.org/de/webcams-alta-badia-livecam", ""),
                    ("https://www.altabadia.org/de/webcams-alta-badia-livecam/webcam-betriebe", "Betriebe")]
AB_WEBCAM_TABS = ["Corvara", "Colfosco", "La Villa", "San Cassiano", "Badia", "La Val"]

# Stand 28.11.2026 – wird verwendet, falls die Seite einmal nicht erreichbar ist
AB_WEBCAMS_FEST = [
    ("Corvara - Boè, 2.224 m", "Corvara", "https://wtvhspt.feratel.com/hotspot/35/6321/0.jpeg?design=v5&dcsdesign=feratel4", "https://webtv.feratel.com/webtv/?design=v5&cam=6321&c27=1&c8=0&lg=de", "Links der Sassongher, rechts die Gebirgsgruppe Sass dla Crusc - Heiligkreuz."),
    ("Corvara - Piz Arlara, 2.002 m", "Corvara", "https://wtvhspt.feratel.com/hotspot/37/6320/3.jpeg?design=v5&dcsdesign=feratel4", "https://webtv.feratel.com/webtv/?design=v5&cam=6320&c27=1&c8=0&lg=de", ""),
    ("Corvara - Dorf, 1.568 m", "Corvara", "https://www.skylinewebcams.com/media.php?id=487&w=400", "https://www.skylinewebcams.com/it/webcam/italia/trentino-alto-adige/bolzano/corvara-sassongher.html?w=487", ""),
    ("Colfosco - Grödner Joch, 2.122 m", "Colfosco", "https://wtvhspt.feratel.com/hotspot/35/6322/2.jpeg?design=v5&dcsdesign=feratel4", "https://webtv.feratel.com/webtv/?design=v5&cam=6322&c27=1&c8=0&lg=de", "Cir-Spitzen und Sellagruppe."),
    ("Colfosco - Janin, 1.655 m", "Colfosco", "https://wtvhspt.feratel.com/hotspot/35/6329/0.jpeg?design=v5&dcsdesign=feratel4", "https://webtv.feratel.com/webtv/?design=v5&cam=6329&c27=1&c8=0&lg=de", ""),
    ("Colfosco - Dorfzentrum, 1.645 m", "Colfosco", "https://www.skylinewebcams.com/media.php?id=497&w=400", "https://www.skylinewebcams.com/webcam/italia/trentino-alto-adige/bolzano/colfosco-alta-badia.html?w=497", ""),
    ("Colfosco - Dorf, 1.645 m", "Colfosco", "https://www.impianticolfosco.it/public/colpradat.jpg", "", ""),
    ("Colfosco - Edelweißtal, 1.822 m", "Colfosco", "https://www.impianticolfosco.it/public/stellaalpina.jpg", "", ""),
    ("La Villa - Piz La Ila, 2.077 m", "La Villa", "https://wtvhspt.feratel.com/hotspot/35/6323/0.jpeg?design=v5&dcsdesign=feratel4", "https://webtv.feratel.com/webtv/?design=v5&cam=6323&c27=1&c8=0&lg=de", "Hochebene des Piz La Ila."),
    ("San Cassiano - Piz Sorega, 2.003 m", "San Cassiano", "https://wtvhspt.feratel.com/hotspot/35/6324/0.jpeg?design=v5&dcsdesign=feratel4", "https://webtv.feratel.com/webtv/?cam=6324&t=9&design=v5&c8=0&lg=de", "Sellagruppe und Marmolada im Hintergrund."),
    ("San Cassiano - Langlaufzentrum, 1.615 m", "San Cassiano", "https://embed.skylinewebcams.com/media.php?id=1287&w=400", "https://www.skylinewebcams.com/webcam/italia/trentino-alto-adige/bolzano/san-cassiano-sciare.html?w=1287", ""),
    ("San Cassiano - Dorf, 1.537 m", "San Cassiano", "https://www.skylinewebcams.com/media.php?id=502&w=400", "https://www.skylinewebcams.com/it/webcam/italia/trentino-alto-adige/bolzano/alta-badia-san-cassiano.html?w=502", ""),
    ("Badia - La Crusc, 2.062 m", "Badia", "https://wtvhspt.feratel.com/hotspot/35/6326/0.jpeg?design=v5&dcsdesign=feratel4", "https://webtv.feratel.com/webtv/?design=v5&cam=6326&c1=0&lg=de", "Gherdenacia-Plateau mit La Crusc Kirche und Hütte."),
    ("Badia - San Leonardo, 1.324 m", "Badia", "https://www.skylinewebcams.com/media.php?id=1290&w=300", "https://www.skylinewebcams.com/it/webcam/italia/trentino-alto-adige/bolzano/badia-san-leonardo.html?w=1290", ""),
    ("La Val - Coz, 1.574 m", "La Val", "https://wtvhspt.feratel.com/hotspot/35/6325/1.jpeg?design=v5&dcsdesign=feratel4", "https://webtv.feratel.com/webtv/?cam=6325&design=v5&c8=0&lg=de", "La Val mit dem Peitlerkofel."),
]


def _wc_bild(u):
    u = html.unescape(u or "").strip()
    if u.startswith("/"):
        u = "https://www.altabadia.org" + u
    m = re.match(r"(https://www\.foto-webcam\.eu/webcam/[^/]+/)", u)
    if m:  # foto-webcam: immer das aktuelle Bild
        u = m.group(1) + "current/720.jpg"
    return u


def parse_ab_webcams(text, gruppe=""):
    cams = []
    tab_of = {}
    for m in re.finditer(r'data-tab-container="(\d+)"', text):
        tab_of[m.start()] = int(m.group(1))
    tab_pos = sorted(tab_of)
    for m in re.finditer(r'class="webcam-item[^"]*"(.*?)(?=class="webcam-item|<footer|$)', text, re.S):
        block = m.group(1)
        img = re.search(r'<img[^>]+src="([^"]+)"', block)
        name = re.search(r'class="[^"]*webcam-name[^"]*">(.*?)</div>', block, re.S)
        if not img or not name or "Webcam-icon" in img.group(1):
            continue
        stream = re.search(r'f_iframe-src"\s+data-src="([^"]+)"', block)
        desc = re.search(r'class="description[^"]*">(.*?)</div>', block, re.S)
        tab = 0
        for p in tab_pos:
            if p < m.start():
                tab = tab_of[p]
        name_t = strip_html(name.group(1))
        desc_t = strip_html(desc.group(1)).replace("Aussicht:", "").strip() if desc else ""
        if gruppe:
            dorf = desc_t.split(",")[0].split(" - ")[0].strip()
            name_t, desc_t = f"{name_t} – {desc_t}", ""
        else:
            dorf = AB_WEBCAM_TABS[tab] if tab < len(AB_WEBCAM_TABS) else ""
        bild = _wc_bild(img.group(1))
        st = html.unescape(stream.group(1)) if stream else ""
        cams.append({"name": name_t, "dorf": dorf, "bild": bild, "stream": st if st != bild else "",
                     "text": desc_t, "gruppe": gruppe or "Alta Badia", "quelle": "altabadia.org"})
    return cams


def collect_webcams_altabadia():
    cams = []
    for url, gruppe in AB_WEBCAM_SEITEN:
        try:
            cams += parse_ab_webcams(fetch(url, accept="text/html"), gruppe)
        except Exception as ex:
            log(f"   ! Webcams {url}: {ex}")
    if not any(c["gruppe"] == "Alta Badia" for c in cams):
        cams = [{"name": n, "dorf": d, "bild": b, "stream": st, "text": t, "gruppe": "Alta Badia", "quelle": "altabadia.org"}
                for n, d, b, st, t in AB_WEBCAMS_FEST] + cams
    return cams


# --------------------------------------------------------------------------
# PRAKTISCH – Lawinenbericht (Euregio), Pässe, E-Ladestationen, Notdienst
# --------------------------------------------------------------------------

GEFAHR = {"low": 1, "moderate": 2, "considerable": 3, "high": 4, "very_high": 5, "no_snow": 0, "no_rating": 0}


def collect_lawinen(cfg):
    out = {"stand": "", "regionen": [], "link": "https://avalanche.report"}
    wanted = [ascii_low(x) for x in cfg.get("lawinen_regionen", [])]
    for lang in ("de", "it", "en"):
        try:
            try:
                d = fetch_json(f"https://static.avalanche.report/bulletins/latest/EUREGIO_{lang}_CAAMLv6.json")
            except Exception:
                d = fetch_json(f"https://avalanche.report/bulletins/latest/EUREGIO_{lang}_CAAMLv6.json")
        except Exception as ex:
            if lang == "de":
                raise
            log(f"   ! Lawinen {lang}: {ex}")
            continue
        for b in d.get("bulletins") or []:
            regs = [r for r in b.get("regions") or [] if any(w in ascii_low(r.get("name", "")) for w in wanted)]
            if not regs:
                continue
            stufen = []
            for r in b.get("dangerRatings") or []:
                el = r.get("elevation") or {}
                stufen.append({"stufe": GEFAHR.get(r.get("mainValue"), 0), "wert": r.get("mainValue"),
                               "ueber": el.get("lowerBound"), "unter": el.get("upperBound"),
                               "zeit": r.get("validTimePeriod")})
            probleme = []
            for pr in b.get("avalancheProblems") or []:
                el = pr.get("elevation") or {}
                probleme.append({"typ": pr.get("problemType"), "aspekte": pr.get("aspects") or [],
                                 "ueber": el.get("lowerBound"), "unter": el.get("upperBound"),
                                 "zeit": pr.get("validTimePeriod"), "stabil": pr.get("snowpackStability"),
                                 "haeufig": pr.get("frequency"), "groesse": pr.get("avalancheSize"),
                                 "stufe": GEFAHR.get(pr.get("dangerRatingValue"), 0)})
            act = b.get("avalancheActivity") or {}
            sp = b.get("snowpackStructure") or {}
            tend = (b.get("tendency") or [{}])[0] if isinstance(b.get("tendency"), list) else (b.get("tendency") or {})
            texte = {"titel": act.get("highlights") or "", "gefahr": strip_html(act.get("comment") or ""),
                     "schneedecke": strip_html(sp.get("comment") or ""), "tendenz": strip_html(tend.get("highlights") or ""),
                     "wetter": strip_html(((b.get("weatherForecast") or {}).get("comment")) or "")}
            for r in regs:
                ex = next((x for x in out["regionen"] if x["id"] == r.get("regionID")), None)
                if ex:
                    ex.setdefault("texte", {})[lang] = texte
                    ex.setdefault("text", {})[lang] = texte["titel"]
                    continue
                out["regionen"].append({"id": r.get("regionID"), "name": r.get("name"), "stufen": stufen,
                                        "max": max([x["stufe"] for x in stufen] or [0]), "probleme": probleme,
                                        "tendenz_typ": tend.get("tendencyType") or "",
                                        "texte": {lang: texte}, "text": {lang: texte["titel"]},
                                        "gueltig": (b.get("validTime") or {}).get("endTime", ""),
                                        "veroeffentlicht": b.get("publicationTime", "")})
            out["stand"] = b.get("publicationTime", out["stand"])
    return out


# --------------------------------------------------------------------------
# SCHNEE – Messfelder des Landes, Saisonbilanz, Schneevorschau
# --------------------------------------------------------------------------

GEO_METEO = "https://geoservices.buergernetz.bz.it/services/meteo/v1/"


def _geo_dt(s):
    m = re.match(r"(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})", s or "")
    return dt.datetime(*map(int, m.groups())) if m else None


def _saisonstart(today=None):
    today = today or dt.date.today()
    return dt.date(today.year if today.month >= 10 else today.year - 1, 10, 1)


def schnee_station(code, name, hoehe, start):
    st = {"code": code, "name": name, "hoehe": hoehe}
    try:
        sensoren = fetch_json(f"{GEO_METEO}sensors?station_code={code}")
        for x in sensoren if isinstance(sensoren, list) else [sensoren]:
            t, v = x.get("TYPE"), x.get("VALUE")
            if t and v is not None and t not in st:
                st[t] = v
                st["zeit"] = x.get("DATE", "")
    except Exception as ex:
        log(f"   ! Station {name}: {ex}")
        return st
    if "HS" not in st:
        return st
    morgen = dt.date.today() + dt.timedelta(days=1)
    q = urllib.parse.urlencode({"station_code": code, "sensor_code": "HS", "date_from": start.strftime("%Y%m%d"),
                                "date_to": morgen.strftime("%Y%m%d")})
    try:
        reihe = [(_geo_dt(x.get("DATE")), x.get("VALUE")) for x in fetch_json(f"{GEO_METEO}timeseries?{q}")]
    except Exception as ex:
        log(f"   ! Zeitreihe {name}: {ex}")
        return st
    reihe = sorted((d, float(v)) for d, v in reihe if d and v is not None and -5 < float(v) < 1500)
    if not reihe:
        return st
    jetzt_t, jetzt = reihe[-1]
    st["HS"] = round(jetzt, 1)

    def vor(stunden):
        ziel = jetzt_t - dt.timedelta(hours=stunden)
        kand = [v for d, v in reihe if abs((d - ziel).total_seconds()) <= 3600]
        return kand[0] if kand else None
    for h, k in ((24, "d24"), (48, "d48"), (72, "d72"), (168, "d7")):
        v = vor(h)
        if v is not None:
            st[k] = round(jetzt - v, 1)
    # Tageswerte (Maximum je Tag) für Verlauf und Saisonbilanz
    tage = {}
    for d, v in reihe:
        tage[d.date()] = max(v, tage.get(d.date(), -99))
    folge = sorted(tage.items())
    neu, letzter = 0.0, None
    for (d0, v0), (d1, v1) in zip(folge, folge[1:]):
        if v1 - v0 >= 1.5:
            neu += v1 - v0
            letzter = d1
    st["verlauf"] = [[d.isoformat(), round(v, 1)] for d, v in folge][-75:]
    st["saison_neu"] = round(neu)
    st["saison_max"] = round(max(v for _, v in folge), 1)
    st["saison_max_tag"] = max(folge, key=lambda x: x[1])[0].isoformat()
    st["letzter_schnee"] = letzter.isoformat() if letzter else ""
    return st


def schnee_vorschau(name, lat, lon, hoehe, start):
    vergangen = (dt.date.today() - start).days
    q = {"latitude": lat, "longitude": lon, "elevation": hoehe, "timezone": "Europe/Rome", "forecast_days": 7,
         "past_days": min(92, max(0, vergangen)),
         "daily": "snowfall_sum,precipitation_sum,temperature_2m_max,temperature_2m_min,weather_code",
         "hourly": "freezing_level_height,snow_depth"}
    d = fetch_json("https://api.open-meteo.com/v1/forecast?" + urllib.parse.urlencode(q))
    dy, hr = d.get("daily") or {}, d.get("hourly") or {}
    heute = dt.date.today().isoformat()
    fl = {}
    sd = {}
    for t, f, s_ in zip(hr.get("time") or [], hr.get("freezing_level_height") or [], hr.get("snow_depth") or []):
        if f is not None:
            fl.setdefault(t[:10], []).append(f)
        if s_ is not None and t[11:13] == "12":
            sd[t[:10]] = s_
    tage, saison = [], 0.0
    for i, day in enumerate(dy.get("time") or []):
        sf = (dy.get("snowfall_sum") or [0])[i] or 0
        if day < heute:
            saison += sf
            continue
        f = fl.get(day) or []
        code = (dy.get("weather_code") or [None])[i]
        tage.append({"datum": day, "schnee": round(sf, 1), "regen": (dy.get("precipitation_sum") or [0])[i],
                     "max": (dy.get("temperature_2m_max") or [None])[i], "min": (dy.get("temperature_2m_min") or [None])[i],
                     "fgrenze_min": round(min(f)) if f else None, "fgrenze_max": round(max(f)) if f else None,
                     "sgrenze": max(0, round((min(f) - 300) / 100) * 100) if f else None,
                     "hoehe_modell": round((sd.get(day) or 0) * 100), "icon": WMO.get(code, ("", ""))[0]})
    if vergangen > 92:   # ältere Tage der Saison aus dem Archiv
        try:
            a = fetch_json("https://archive-api.open-meteo.com/v1/archive?" + urllib.parse.urlencode({
                "latitude": lat, "longitude": lon, "elevation": hoehe, "timezone": "Europe/Rome",
                "start_date": start.isoformat(),
                "end_date": (dt.date.today() - dt.timedelta(days=93)).isoformat(), "daily": "snowfall_sum"}))
            saison += sum(x or 0 for x in (a.get("daily") or {}).get("snowfall_sum") or [])
        except Exception as ex:
            log(f"   ! Archiv {name}: {ex}")
    return {"name": name, "hoehe": hoehe, "tage": tage, "summe7": round(sum(t["schnee"] for t in tage)),
            "saison_modell": round(saison)}


def collect_schnee(cfg):
    start = _saisonstart()
    stationen = [schnee_station(c, n, h, start) for c, n, h in cfg.get("schnee_stationen", [])]
    vorschau = []
    for n, la, lo, h in cfg.get("schnee_punkte", []):
        try:
            vorschau.append(schnee_vorschau(n, la, lo, h, start))
        except Exception as ex:
            log(f"   ! Schneevorschau {n}: {ex}")
        time.sleep(0.2)
    return {"stationen": stationen, "vorschau": vorschau, "saisonstart": start.isoformat(),
            "stand": dt.datetime.now().isoformat(timespec="minutes"),
            "quelle": "Wetterdienst Südtirol (Messfelder) · Open-Meteo (Vorschau, Modell)"}


SPERRE_WORTE = ["gesperrt", "sperre", "chiuso", "chiusura", "closed", "closure", "lawinengefahr", "wintersperre"]


def collect_paesse(cfg):
    lat0 = sum(v[0] for v in cfg["paesse"].values()) / len(cfg["paesse"])
    lon0 = sum(v[1] for v in cfg["paesse"].values()) / len(cfg["paesse"])
    items = []
    q = urllib.parse.urlencode({"pagesize": 500, "latitude": round(lat0, 4), "longitude": round(lon0, 4),
                                "radius": 30000, "active": "true"})
    try:
        items = fetch_json(f"{ODH}/Announcement?{q}").get("Items") or []
    except Exception as ex:
        log(f"   ! Meldungen: {ex}")
    now = dt.datetime.now()
    aktuell = []
    for it in items:
        st, en = parse_iso(it.get("StartTime")), parse_iso(it.get("EndTime"))
        if (st and st > now + dt.timedelta(days=1)) or (en and en < now):
            continue
        det = pick_lang({k: v for k, v in (it.get("Detail") or {}).items() if v}, cfg["sprachen"]) or {}
        text = " ".join(x for x in (det.get("Title"), strip_html(det.get("BaseText") or "")) if x)
        pos = ((it.get("Geo") or {}).get("position") or {})
        aktuell.append({"text": text, "lat": pos.get("Latitude"), "lon": pos.get("Longitude"),
                        "tags": it.get("TagIds") or [], "von": it.get("StartTime"), "bis": it.get("EndTime")})
    res = []
    for name, (lat, lon, worte) in cfg["paesse"].items():
        treffer = []
        for a in aktuell:
            nah = a["lat"] and abs(a["lat"] - lat) < 0.02 and abs(a["lon"] - lon) < 0.03
            erwaehnt = any(w in ascii_low(a["text"]) for w in worte)
            if (nah or erwaehnt) and not any("trail" in t for t in a["tags"]):
                treffer.append(a)
        status = "frei"
        if any(any(w in ascii_low(t["text"]) for w in SPERRE_WORTE) for t in treffer):
            status = "gesperrt"
        elif treffer:
            status = "hinweis"
        res.append({"name": name, "status": status, "meldungen": [t["text"][:300] for t in treffer][:3],
                    "gps": [lat, lon]})
    # sonstige Straßenmeldungen im Tal
    sonst = [a["text"][:240] for a in aktuell if a["text"] and not any("trail" in t for t in a["tags"])
             and a["lat"] and im_gebiet(cfg, a["lat"], a["lon"])][:15]
    return {"paesse": res, "meldungen": sonst,
            "link": "https://verkehr.provinz.bz.it/"}


def collect_laden(cfg):
    a, b, c, d = cfg["gebiet"]
    url = ("https://mobility.api.opendatahub.com/v2/flat,node/EChargingStation?limit=-1"
           f"&where=scoordinate.bbi.({a},{b},{c},{d},4326)&select=sname,scoordinate,smetadata,sactive")
    out = []
    for s in fetch_json(url).get("data") or []:
        m = s.get("smetadata") or {}
        co = s.get("scoordinate") or {}
        if m.get("accessType") and m.get("accessType") != "PUBLIC":
            continue
        out.append({"name": s.get("sname") or "", "adr": m.get("address") or "", "ort": m.get("city") or "",
                    "anbieter": m.get("provider") or "", "plaetze": m.get("capacity"),
                    "aktiv": bool(s.get("sactive")) and m.get("state", "ACTIVE") == "ACTIVE",
                    "gps": [co.get("y"), co.get("x")]})
    return out


def collect_notdienst(cfg):
    """Diensthabende Ärzte/Apotheken Val Badia aus 'Manifestazions atuales' der Usc di Ladins."""
    listing = parse_page(fetch(USC + "/manifestazions-y-evenc", accept="text/html"))
    for url, title in _usc_article_links(listing, "manifestazions-y-evenc")[:6]:
        p = parse_page(fetch(url, accept="text/html"))
        txt = "\n".join(p.lines)
        low = ascii_low(txt)
        if not any(w in low for w in ("dutor", "dotor", "apoteca", "farmacia")):
            continue
        # Abschnitt Val Badia herausschneiden
        lines, out, on = p.lines, [], False
        for l in lines:
            ll = ascii_low(l)
            if "val badia" in ll or "badia" == ll.strip():
                on = True
            elif on and any(v in ll for v in ("gherdeina", "gherdena", "fascia", "fodom", "anpezo", "ampezzo")) and len(l) < 40:
                on = False
            if on and any(w in ll for w in ("dutor", "dotor", "apoteca", "farmacia", "servisc", "medich", "tel", ":")):
                out.append(l)
        return {"text": out[:20] or [l for l in lines if any(w in ascii_low(l) for w in ("apoteca", "dutor", "dotor"))][:20],
                "quelle": url, "datum": str(_usc_post_date(p.lines) or "")}
    return {"text": [], "quelle": "", "datum": ""}


# --------------------------------------------------------------------------
# Bus-Abfahrten live (STA / südtirolmobil, EFA-Schnittstelle)
# --------------------------------------------------------------------------

EFA = "https://efa.sta.bz.it/apb/XML_DM_REQUEST"
_STOP_CACHE = {}


def _efa(name, typ):
    q = urllib.parse.urlencode({"outputFormat": "JSON", "language": "de", "stateless": 1, "type_dm": typ,
                                "name_dm": name, "mode": "direct", "limit": 12, "useRealtime": 1,
                                "deleteAssignedStops_dm": 1})
    return json.loads(fetch(f"{EFA}?{q}", accept="application/json", retries=1, timeout=15))


def _abfahrten(d):
    out = []
    for x in d.get("departureList") or []:
        line = x.get("servingLine") or {}
        t = x.get("realDateTime") or x.get("dateTime") or {}
        try:
            zeit = f"{int(t.get('hour')):02d}:{int(t.get('minute')):02d}"
        except (TypeError, ValueError):
            zeit = ""
        out.append({"linie": line.get("symbol") or line.get("number") or "", "richtung": line.get("direction") or "",
                    "zeit": zeit, "min": x.get("countdown"), "echtzeit": bool(x.get("realDateTime")),
                    "verspaetung": line.get("delay"), "halt": x.get("stopName") or "",
                    "steig": x.get("platformName") or x.get("platform") or ""})
    return out


def bus_abfahrten(name):
    if name in _STOP_CACHE:
        return _abfahrten(_efa(_STOP_CACHE[name], "stop"))
    d = _efa(name, "any")
    deps = _abfahrten(d)
    if deps:
        return deps
    pts = ((d.get("dm") or {}).get("points") or {})
    pts = pts.get("point") if isinstance(pts, dict) else pts
    pts = [pts] if isinstance(pts, dict) else (pts or [])
    for p in pts:
        if p.get("anyType") == "stop" or p.get("type") == "stop":
            sid = (p.get("ref") or {}).get("id") or p.get("stateless")
            if sid:
                _STOP_CACHE[name] = sid
                return _abfahrten(_efa(sid, "stop"))
    return []


# --------------------------------------------------------------------------
# Zustand speichern / laden
# --------------------------------------------------------------------------

def _ser(o):
    if isinstance(o, (dt.datetime, dt.date)):
        return o.isoformat()
    raise TypeError(type(o))


def load_json(path, default):
    try:
        with open(path, encoding="utf-8") as f:
            return json.load(f)
    except Exception:
        return default


def save_json(path, obj):
    tmp = path + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(obj, f, ensure_ascii=False, indent=1, default=_ser)
    os.replace(tmp, path)


def events_from_json(lst):
    out = []
    for d in lst or []:
        d = dict(d)
        d["start"] = parse_iso(d["start"])
        d["end"] = parse_iso(d["end"]) if d.get("end") else None
        if d["start"]:
            out.append(d)
    return out


def load_config(path=None):
    cfg = json.loads(json.dumps(DEFAULT_CONFIG))
    user = load_json(path or os.path.join(HERE, "config.json"), {})
    for k, v in user.items():
        if k.startswith("_"):
            continue
        if isinstance(v, dict) and isinstance(cfg.get(k), dict) and k not in ("gemeinden", "paesse"):
            if k == "wetter" and "orte" in v:
                cfg[k]["orte"] = v["orte"]
            else:
                cfg[k].update({a: b for a, b in v.items() if not a.startswith("_")})
        else:
            cfg[k] = v
    return cfg


def daten_dir():
    d = os.path.join(HERE, "daten")
    os.makedirs(d, exist_ok=True)
    return d


# --------------------------------------------------------------------------
# Gesamtlauf
# --------------------------------------------------------------------------

ALLE_TEILE = ("events", "news", "gemeinden", "wetter", "lawinen", "schnee", "paesse", "orte", "webcams", "laden", "notdienst")


def ev_id(ev):
    return hashlib.sha1((norm_key(ev["title"]) + ev["start"].isoformat()).encode()).hexdigest()[:12]


SICHER = True   # wird in sammle() aus der Konfiguration gesetzt



def _ev_quelle_ok(e, erlaubte):
    q = " ".join(str(x) for x in (e.get("sources") or e.get("source") or e.get("src") or [])).lower() if isinstance(e.get("sources") or e.get("source") or e.get("src"), list) else str(e.get("sources") or e.get("source") or e.get("src") or "").lower()
    if not q:
        return True
    alias = {"museumladin": "museum ladin", "lausc": "usc di ladins", "altabadia": "altabadia", "manif": "manif"}
    return any(k in q for k in ("open data hub", "opendatahub", "eingereicht", "einreich", "community", "app")) or \
        any(alias.get(k, k) in q for k in erlaubte if k != "opendatahub")


def rechtssicher_filtern(cfg):
    """Schaltet alles ab, was nicht offen lizenziert ist oder für das keine schriftliche Erlaubnis eingetragen wurde."""
    if not cfg.get("rechtssicher", True):
        return cfg
    c = json.loads(json.dumps(cfg))
    erl = c.get("erlaubnisse") or {}
    q = c.setdefault("quellen", {})
    for k in list(q):
        if k != "opendatahub":
            q[k] = bool(q[k]) and bool(erl.get(k))
    c["weitere_quellen"] = [x for x in c.get("weitere_quellen") or [] if x.get("erlaubnis") is True]
    n = c.setdefault("news", {})
    n["google_news"] = False
    n["lausc_val_badia"] = bool(n.get("lausc_val_badia")) and bool(erl.get("lausc_news"))
    n["weitere_feeds"] = [x for x in n.get("weitere_feeds") or [] if x.get("erlaubnis") is True]
    c["_webcam_bilder"] = bool(erl.get("webcam_bilder"))
    return c

def sammle(cfg, teile=ALLE_TEILE, suche=False):
    global SICHER
    SICHER = bool(cfg.get("sicherer_modus", True))
    RECHT = bool(cfg.get("rechtssicher", True))
    cfg = rechtssicher_filtern(cfg)
    if RECHT:
        SICHER = True
        suche = False
    dd = daten_dir()
    path = os.path.join(dd, "sammlung.json")
    st = load_json(path, {})
    stats = st.get("stats", {})
    gef_path = os.path.join(dd, "gefundene_quellen.json")
    gef = load_json(gef_path, {"gefunden": []})

    if suche:
        log("\n🔎 Suche nach neuen Quellen …")
        try:
            neu = quellensuche(cfg, gef)
            log(f"   {len(neu)} neue Quellen gefunden")
        except Exception as ex:
            log(f"   ! Quellensuche: {ex}")
        save_json(gef_path, gef)

    def teil(name, fn, label):
        if name not in teile:
            return
        log(f"\n{label} …")
        try:
            res = fn()
            if isinstance(res, tuple):
                res, extra = res[0], res[1]
                stats[name] = extra
            else:
                stats[name] = {"ok": len(res) if isinstance(res, list) else "ok"}
            st[name] = res
            st.setdefault("zeit", {})[name] = dt.datetime.now().isoformat(timespec="minutes")
        except Exception as ex:
            stats[name] = {"Fehler": str(ex)[:200]}
            log(f"   ! {label}: {ex}")

    gefunden = [] if RECHT else gef.get("gefunden", [])

    def ev_job():
        evs, s, raw = collect_events(cfg, gefunden)
        for ev in evs:
            ev["kat"] = kategorisieren(ev)
            if ev.get("kat_hint") and ev["kat_hint"] not in ev["kat"]:
                ev["kat"] = [ev["kat_hint"]] + ev["kat"][:2]
            ev["preis"], ev["preis_wert"] = preis_erkennen(ev)
            ev["id"] = ev_id(ev)
            ev["farbe"] = dorf_farbe(ev["village"])
            if SICHER:   # nur Eckdaten + Link; Texte/Bilder nur aus offen lizenzierten Daten
                ev["description"] = ev.get("desc_offen") or ""
                ev["image"] = ev.get("bild_offen") or ""
            ev.pop("desc_offen", None); ev.pop("bild_offen", None)
        log(f"   = {len(evs)} Termine (vor dem Zusammenführen {raw})"
            + (" · sicherer Modus: nur Eckdaten + Link" if SICHER else ""))
        return evs, s

    teil("events", ev_job, "📅 Veranstaltungen")
    teil("news", lambda: collect_news(cfg, gefunden), "📰 News")
    if RECHT:   # Amtstafeln enthalten personenbezogene Daten -> nur Links zu den Gemeindeseiten
        st["gemeinden"] = gemeinde_links(cfg); stats["gemeinden"] = {"nur Links": len(st["gemeinden"]["gemeinden"])}
        st.pop("gemeindeseiten", None)
    else:
        teil("gemeinden", lambda: collect_gemeindeseiten(cfg), "🏛️ Gemeinden (Amtstafel)")
    teil("wetter", lambda: collect_weather(cfg), "⛅ Wetter")
    teil("lawinen", lambda: collect_lawinen(cfg), "🏔️ Lawinenbericht")
    teil("schnee", lambda: collect_schnee(cfg), "❄️ Schnee")
    teil("paesse", lambda: collect_paesse(cfg), "🛣️ Pässe & Straßen")
    teil("orte", lambda: collect_pois(cfg), "🗺️ Lifte, Pisten, Hütten, Touren")
    teil("webcams", lambda: collect_webcams(cfg), "📷 Webcams")
    teil("laden", lambda: collect_laden(cfg), "🔌 E-Ladestationen")
    if RECHT and not (cfg.get("erlaubnisse") or {}).get("lausc"):
        st["notdienst"] = []; stats["notdienst"] = {"nur Links": "lausc.it"}
    else:
        teil("notdienst", lambda: collect_notdienst(cfg), "⚕️ Notdienst")
    if RECHT:   # Reste aus früheren Läufen ohne rechtssicheren Modus entfernen
        st["gefunden"] = []
        if not cfg.get("_webcam_bilder"):
            st["webcams"] = [dict(c, link=c.get("link") or c.get("stream") or c.get("bild") or "", bild="") for c in st.get("webcams") or [] if c.get("quelle") != "altabadia.org"]
        erl = cfg.get("erlaubnisse") or {}
        erlaubte = {"opendatahub"} | {k for k, v in erl.items() if v}
        st["events"] = [e for e in st.get("events") or [] if not isinstance(e, dict) or _ev_quelle_ok(e, erlaubte)]
        if not (cfg.get("erlaubnisse") or {}).get("lausc_news"):
            st["news"] = [x for x in st.get("news") or [] if "google" not in str(x.get("source", x.get("quelle", ""))).lower() and "usc" not in str(x.get("source", x.get("quelle", ""))).lower()]

    # abgelaufene Termine entfernen
    today = dt.datetime.combine(dt.date.today(), dt.time())
    evs = events_from_json(json.loads(json.dumps(st.get("events", []), default=_ser)))
    st["events"] = [e for e in evs if (e["end"] or e["start"]) >= today]
    st["stats"] = stats
    st["gefunden"] = [] if RECHT else gef.get("gefunden", [])
    st["letzte_quellensuche"] = gef.get("letzte_quellensuche", "")
    st["stand"] = dt.datetime.now().isoformat(timespec="minutes")
    save_json(path, st)
    return st


def write_ics(events, path, alarm=False):
    def esc(s):
        return (s or "").replace("\\", "\\\\").replace(";", "\\;").replace(",", "\\,").replace("\n", "\\n")

    def fold(line):
        out, b = [], line.encode("utf-8")
        while len(b) > 74:
            cut = 74
            while cut > 0 and (b[cut] & 0xC0) == 0x80:
                cut -= 1
            out.append(b[:cut].decode("utf-8"))
            b = b" " + b[cut:]
        out.append(b.decode("utf-8"))
        return "\r\n".join(out)

    now = dt.datetime.now(dt.timezone.utc).strftime("%Y%m%dT%H%M%SZ")
    L = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Val Badia App//DE", "CALSCALE:GREGORIAN",
         "X-WR-CALNAME:Manifestaziuns Val Badia", "X-WR-TIMEZONE:Europe/Rome",
         "BEGIN:VTIMEZONE", "TZID:Europe/Rome", "BEGIN:STANDARD", "DTSTART:19701025T030000",
         "TZOFFSETFROM:+0200", "TZOFFSETTO:+0100", "RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU", "END:STANDARD",
         "BEGIN:DAYLIGHT", "DTSTART:19700329T020000", "TZOFFSETFROM:+0100", "TZOFFSETTO:+0200",
         "RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU", "END:DAYLIGHT", "END:VTIMEZONE"]
    for ev in events:
        L += ["BEGIN:VEVENT", f"UID:{ev.get('id') or ev_id(ev)}@valbadia-app", "DTSTAMP:" + now]
        if ev["all_day"]:
            L.append("DTSTART;VALUE=DATE:" + ev["start"].strftime("%Y%m%d"))
            L.append("DTEND;VALUE=DATE:" + ((ev["end"] or ev["start"]).date() + dt.timedelta(days=1)).strftime("%Y%m%d"))
        else:
            en = ev["end"] if ev["end"] and ev["end"] > ev["start"] else ev["start"] + dt.timedelta(hours=1)
            L.append("DTSTART;TZID=Europe/Rome:" + ev["start"].strftime("%Y%m%dT%H%M%S"))
            L.append("DTEND;TZID=Europe/Rome:" + en.strftime("%Y%m%dT%H%M%S"))
        L.append("SUMMARY:" + esc(("[ABGESAGT] " if ev["cancelled"] else "") + ev["title"]))
        loc = ", ".join(x for x in (ev.get("place"), ev.get("village")) if x)
        if loc:
            L.append("LOCATION:" + esc(loc))
        L.append("DESCRIPTION:" + esc(ev.get("description", "")[:1500]))
        if ev.get("url"):
            L.append("URL:" + ev["url"])
        if alarm:
            L += ["BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:" + esc(ev["title"]),
                  "TRIGGER:-PT12H" if ev["all_day"] else "TRIGGER:-PT1H", "END:VALARM"]
        L.append("END:VEVENT")
    L.append("END:VCALENDAR")
    with open(path, "w", encoding="utf-8", newline="") as f:
        f.write("\r\n".join(fold(x) for x in L) + "\r\n")





# --------------------------------------------------------------------------
# WETTER-MIX – Landeswetterdienst Südtirol + freie Wettermodelle, selbst gerechnet
# --------------------------------------------------------------------------

MIX_MODELLE = [("italia_meteo_arpae_icon_2i", "ItaliaMeteo (ICON-2I)"), ("icon_seamless", "DWD ICON"), ("ecmwf_ifs025", "ECMWF IFS")]
MIX_KAT = ["sonne", "heiter", "wolkig", "bedeckt", "nebel", "regen", "schnee", "gewitter"]
MIX_WMO = {"sonne": 0, "heiter": 1, "wolkig": 2, "bedeckt": 3, "nebel": 45, "regen": 61, "schnee": 71, "gewitter": 95}


def _kat_wmo(c):
    c = int(c or 0)
    if c == 0: return "sonne"
    if c == 1: return "heiter"
    if c == 2: return "wolkig"
    if c == 3: return "bedeckt"
    if c in (45, 48): return "nebel"
    if 71 <= c <= 77 or c in (85, 86): return "schnee"
    if c >= 95: return "gewitter"
    return "regen"


def _kat_text(t):
    t = ascii_low(t or "")
    for k, worte in (("gewitter", ("gewitter", "temporal")), ("schnee", ("schnee", "neve", "nev")), ("regen", ("regen", "schauer", "pioggia", "rovesc")),
                     ("nebel", ("nebel", "nebbia")), ("bedeckt", ("bedeckt", "stark bew", "coperto")), ("wolkig", ("wolkig", "bewolkt", "nuvol")),
                     ("heiter", ("heiter", "sereno o poco", "poco nuvol")), ("sonne", ("sonnig", "sonne", "sereno", "klar"))):
        if any(w in t for w in worte):
            return k
    return "wolkig"


def wetter_mix(cfg):
    lat, lon, hoehe = cfg.get("wetter_mix_punkt", [46.56, 11.90, 1550])
    quellen, tage = [], {}
    # 1) Landeswetterdienst Südtirol – Bezirk „Ladinien – Dolomiten“ (offizielle Prognose, CC0)
    try:
        bez = fetch_json(f"{ODH}/Weather/District?language=de")
        bez = bez if isinstance(bez, list) else (bez.get("Items") or [bez])
        b = next((x for x in bez if "ladin" in ascii_low(x.get("DistrictName") or "") or x.get("Id") == 7), None)
        for f in (b or {}).get("BezirksForecast") or []:
            d = (f.get("Date") or f.get("date") or "")[:10]
            ns = ((f.get("RainFrom") or 0) + (f.get("RainTo") or 0)) / 2
            tage.setdefault(d, {})["prov"] = {"min": f.get("MinTemp"), "max": f.get("MaxTemp"), "ns": round(ns, 1),
                                               "kat": _kat_text(f.get("WeatherDesc") or f.get("Weatherdesc")), "text": f.get("WeatherDesc") or ""}
        if b:
            quellen.append({"k": "prov", "name": "Landeswetterdienst Südtirol", "teil": b.get("DistrictName", ""), "lizenz": "CC0",
                            "url": "https://wetter.provinz.bz.it", "gewicht": 2.0})
    except Exception as ex:
        log(f"   ! Wetter-Mix Land: {ex}")
    # 2) Freie Wettermodelle über Open-Meteo (CC BY 4.0)
    try:
        q = {"latitude": lat, "longitude": lon, "elevation": hoehe, "timezone": "Europe/Rome", "forecast_days": 7,
             "daily": "temperature_2m_max,temperature_2m_min,precipitation_sum,snowfall_sum,weather_code",
             "models": ",".join(m for m, _ in MIX_MODELLE)}
        d = fetch_json("https://api.open-meteo.com/v1/forecast?" + urllib.parse.urlencode(q)).get("daily") or {}
        for m, name in MIX_MODELLE:
            n = 0
            for i, day in enumerate(d.get("time") or []):
                def v(k):
                    arr = d.get(f"{k}_{m}") or []
                    return arr[i] if i < len(arr) else None
                if v("temperature_2m_max") is None:
                    continue
                n += 1
                tage.setdefault(day, {})[m] = {"min": round(v("temperature_2m_min")), "max": round(v("temperature_2m_max")),
                                                "ns": round(v("precipitation_sum") or 0, 1), "schnee": round(v("snowfall_sum") or 0, 1),
                                                "kat": _kat_wmo(v("weather_code"))}
            if n:
                quellen.append({"k": m, "name": name, "lizenz": "CC BY 4.0 · Open-Meteo", "url": "https://open-meteo.com", "gewicht": 1.0})
    except Exception as ex:
        log(f"   ! Wetter-Mix Modelle: {ex}")
    gew = {q["k"]: q["gewicht"] for q in quellen}
    heute = dt.date.today().isoformat()
    aus = []
    for day in sorted(tage):
        if day < heute:
            continue
        w = tage[day]
        if len(w) < 2:   # ein Mix braucht mindestens zwei Quellen
            continue
        def mittel(k):
            werte = [(w[q][k], gew.get(q, 1)) for q in w if w[q].get(k) is not None]
            g = sum(x[1] for x in werte)
            return sum(a * b for a, b in werte) / g if g else None
        tmin, tmax = mittel("min"), mittel("max")
        maxs = [w[q]["max"] for q in w if w[q].get("max") is not None]
        nass = sum(gew.get(q, 1) for q in w if (w[q].get("ns") or 0) >= 1 or w[q]["kat"] in ("regen", "schnee", "gewitter"))
        wahrsch = round(100 * nass / sum(gew.get(q, 1) for q in w))
        modelle = [q for q in w if q != "prov"]
        schnee = round(sum(w[q].get("schnee") or 0 for q in modelle) / len(modelle), 1) if modelle else 0
        ns = sorted(w[q].get("ns") or 0 for q in w)
        ns_mix = ns[len(ns) // 2]
        stimmen = {}
        for q in w:
            stimmen[w[q]["kat"]] = stimmen.get(w[q]["kat"], 0) + gew.get(q, 1)
        if wahrsch >= 50:   # Niederschlag wahrscheinlich: Art aus der Mehrheit der „nassen“ Quellen, Schnee wenn kalt genug
            nasse = {k: v for k, v in stimmen.items() if k in ("regen", "schnee", "gewitter")}
            kat = max(nasse, key=nasse.get) if nasse else ("schnee" if (tmax or 0) <= 2 else "regen")
            if kat == "regen" and (schnee >= 1 or (tmax is not None and tmax <= 1)):
                kat = "schnee"
        else:
            trocken = {k: v for k, v in stimmen.items() if k not in ("regen", "schnee", "gewitter")} or {"wolkig": 1}
            kat = max(trocken, key=trocken.get)
        spanne = (max(maxs) - min(maxs)) if maxs else 0
        einig = max(wahrsch, 100 - wahrsch)
        sicher = "hoch" if spanne <= 3 and einig >= 75 else "mittel" if spanne <= 6 and einig >= 60 else "gering"
        aus.append({"datum": day, "min": round(tmin) if tmin is not None else None, "max": round(tmax) if tmax is not None else None,
                    "ns_wahrsch": wahrsch, "ns_mm": ns_mix, "schnee_cm": schnee, "kat": kat, "wmo": MIX_WMO[kat],
                    "sicherheit": sicher, "spanne": spanne, "quellen": w})
    return {"tage": aus[:7], "quellen": quellen, "punkt": f"Gadertal, {hoehe} m", "stand": dt.datetime.now().isoformat(timespec="minutes"),
            "vergleich": [{"name": "3B Meteo", "url": "https://www.3bmeteo.com/meteo/corvara+in+badia"},
                          {"name": "iLMeteo", "url": "https://www.ilmeteo.it/meteo/Corvara+in+Badia"}],
            "methode": "Gewichteter Mittelwert (Landeswetterdienst doppelt gewichtet), Niederschlags-Wahrscheinlichkeit = Anteil der Quellen mit Niederschlag, "
                       "Wetterlage per Mehrheitsentscheid, Sicherheit aus der Streuung der Höchstwerte und der Einigkeit beim Niederschlag."}

# --------------------------------------------------------------------------
# GEMEINDEN – digitale Amtstafel und Neuigkeiten (Plattform Gem2Go / Gemeindenverband)
# --------------------------------------------------------------------------

AMTSTAFEL_RUBRIKEN = [  # (Schlüssel, Erkennungswörter) – Reihenfolge = Priorität
    ("skip", ("eheaufgebot", "standesamt", "archiv")),        # Personendaten bzw. Archiv: nicht übernehmen
    ("bau", ("baugenehm", "baukonzess", "concessioni edilizie", "permessi di costruire")),
    ("raumplanung", ("raum- und landschaft", "hinterlegung", "pianificazione", "urbanistic")),
    ("beschluesse", ("beschl", "delibera")),
    ("entscheide", ("entscheid", "determin")),
    ("dekrete", ("dekret", "decret")),
    ("anordnungen", ("anordnung", "ordinanz")),
    ("stellen", ("freie stellen", "concorsi", "posti")),
    ("andere", ("")),
]


def _rubrik(titel):
    t = ascii_low(titel)
    for k, worte in AMTSTAFEL_RUBRIKEN:
        if any(w and ascii_low(w) in t for w in worte):
            return k
    return "andere"


class AmtstafelParser(HTMLParser):
    """Liest die Tabellen der Seite amtstafel_sgv.aspx: Überschrift (Rubrik) + Zeilen mit data-label-Zellen."""
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.rubrik, self.in_h, self.h_text = "", False, []
        self.zeilen, self.zeile, self.zelle, self.label = [], None, None, ""

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag in ("h2", "h3", "h4"):
            self.in_h, self.h_text = True, []
        elif tag == "tr":
            self.zeile = {"rubrik": self.rubrik, "links": []}
        elif tag == "td" and self.zeile is not None:
            self.label, self.zelle = a.get("data-label", ""), []
        elif tag == "a" and self.zeile is not None and a.get("href"):
            self.zeile["links"].append(a["href"])

    def handle_endtag(self, tag):
        if tag in ("h2", "h3", "h4") and self.in_h:
            self.in_h = False
            t = " ".join("".join(self.h_text).split())
            if t:
                self.rubrik = t
        elif tag == "td" and self.zeile is not None and self.zelle is not None:
            self.zeile[self.label] = " ".join("".join(self.zelle).split())
            self.zelle = None
        elif tag == "tr" and self.zeile is not None:
            if self.zeile.get("Beschreibung"):
                self.zeilen.append(self.zeile)
            self.zeile = None

    def handle_data(self, data):
        if self.in_h:
            self.h_text.append(data)
        if self.zelle is not None:
            self.zelle.append(data)


def _ddmmyyyy(s):
    m = re.search(r"(\d{1,2})\.(\d{1,2})\.(\d{4})", s or "")
    try:
        return dt.date(int(m.group(3)), int(m.group(2)), int(m.group(1))) if m else None
    except ValueError:
        return None


def amtstafel(host, heute=None):
    heute = heute or dt.date.today()
    p = AmtstafelParser()
    p.feed(fetch(f"https://{host}/system/web/amtstafel_sgv.aspx?sprache=1"))
    out = []
    for z in p.zeilen:
        rub = _rubrik(z["rubrik"])
        if rub == "skip":
            continue
        bis = _ddmmyyyy(z.get("Online Bis"))
        if bis and bis < heute:
            continue
        dok = next((l for l in z["links"] if "albopretorio" in l or "/document/" in l), "") or \
            next((l for l in z["links"] if "docId=" in l), "")
        out.append({"rubrik": rub, "rubrik_text": z["rubrik"][:80], "nr": z.get("Nr.", ""), "titel": z["Beschreibung"][:400],
                    "datum": (_ddmmyyyy(z.get("Datum")) or heute).isoformat(),
                    "von": (_ddmmyyyy(z.get("Online Von")) or heute).isoformat(), "bis": bis.isoformat() if bis else "",
                    "gremium": z.get("Kommission", ""), "url": urllib.parse.urljoin(f"https://{host}/", dok) if dok else
                    f"https://{host}/system/web/amtstafel_sgv.aspx"})
    out.sort(key=lambda x: (x["von"], x["datum"]), reverse=True)
    return out


def gemeinde_links(cfg):
    """Rechtssicher: keine Inhalte der Amtstafel übernehmen, nur auf die offiziellen Seiten verlinken."""
    res = [{"name": n, "name_de": nd, "web": f"https://{h}/", "amtstafel_url": f"https://{h}/system/web/amtstafel_sgv.aspx?sprache=1",
            "news_url": f"https://{h}/", "amtstafel": [], "news": [], "nur_links": True}
           for n, nd, h in cfg.get("gemeinde_seiten", [])]
    return {"gemeinden": res, "stand": dt.datetime.now().isoformat(timespec="minutes"), "nur_links": True,
            "hinweis": "Amtstafel und Mitteilungen direkt auf den offiziellen Seiten der Gemeinden."}


def collect_gemeindeseiten(cfg):
    res = []
    for name, name_de, host in cfg.get("gemeinde_seiten", []):
        g = {"name": name, "name_de": name_de, "web": f"https://{host}/", "amtstafel": [], "news": []}
        try:
            g["amtstafel"] = amtstafel(host)
        except Exception as ex:
            log(f"   ! Amtstafel {name}: {ex}")
            g["fehler"] = "Amtstafel nicht erreichbar"
        try:
            items = parse_rss_items(fetch(f"https://{host}/system/web/rss.ashx?typ=NEWS&sprache=1"), f"Gemeinde {name}")
            for it in items[:12]:
                d0 = it.get("date")
                g["news"].append({"titel": it.get("title", ""), "url": it.get("url", ""),
                                  "datum": d0.date().isoformat() if hasattr(d0, "date") else str(d0 or "")[:10],
                                  "text": "" if SICHER else (it.get("snippet") or "")[:300]})
        except Exception as ex:
            log(f"   ! Gemeinde-News {name}: {ex}")
        res.append(g)
        time.sleep(0.3)
    return {"gemeinden": res, "stand": dt.datetime.now().isoformat(timespec="minutes"),
            "hinweis": "Amtstafel der Gemeinden (digitale Amtstafel / Gem2Go Südtirol). Es zählt immer das Dokument auf der Amtstafel."}

# --------------------------------------------------------------------------
# BENACHRICHTIGUNGEN – „Mein Tag“ am Morgen und Pässe-Warnung
# --------------------------------------------------------------------------

PUSH_TXT = {
    "morgen": {"de": "Guten Morgen im Gadertal", "it": "Buongiorno in Val Badia", "en": "Good morning, Val Badia", "ld": "Bun dé te Val Badia"},
    "schnee": {"de": "Neuschnee", "it": "neve fresca", "en": "new snow", "ld": "nëi nöia"},
    "lawinen": {"de": "Lawinen", "it": "valanghe", "en": "avalanches", "ld": "luvines"},
    "gesperrt": {"de": "gesperrt", "it": "chiuso", "en": "closed", "ld": "serré"},
    "offen": {"de": "wieder offen", "it": "riaperto", "en": "open again", "ld": "indô davert"},
    "heute": {"de": "Heute", "it": "Oggi", "en": "Today", "ld": "Incö"},
    "keine": {"de": "Heute keine Termine eingetragen.", "it": "Nessun evento oggi.", "en": "No events today.", "ld": "Incö degöna manifestaziun."},
    "pass": {"de": "Pass", "it": "Passo", "en": "Pass", "ld": "Jü"},
}


def _pt(k, lang):
    d = PUSH_TXT[k]
    return d.get(lang) or d["de"]


def _pass_kurz(name, lang):
    teile = [x.strip() for x in name.split("/")]
    return {"de": teile[0], "ld": teile[1] if len(teile) > 1 else teile[0],
            "it": teile[-1]}.get(lang, teile[-1] if lang == "en" else teile[0])


def mein_tag(st, lang="de", heute=None):
    """Kurzer Morgenbericht: Wetter, Schnee, Lawinen, gesperrte Pässe, heutige Termine."""
    heute = heute or dt.date.today()
    teile = []
    o = ((st.get("wetter") or {}).get("orte") or [{}])[0]
    if o.get("temp") is not None:
        t0 = (o.get("tage") or [{}])[0]
        txt = o.get("text") if lang == "de" else ""
        teile.append(f"{o.get('icon', '')} {o.get('name', '')} {round(o['temp'])}°"
                     + (f" ({t0.get('min')}°/{t0.get('max')}°)" if t0.get("max") is not None else "") + (f", {txt}" if txt else ""))
    hs = [x for x in ((st.get("schnee") or {}).get("stationen") or []) if x.get("HS") is not None]
    if hs:
        top = max(hs, key=lambda x: x["HS"])
        neu = max([x.get("d24") or 0 for x in hs] + [0])
        teile.append(f"❄️ {round(top['HS'])} cm" + (f", +{round(neu)} cm {_pt('schnee', lang)}" if neu >= 1 else ""))
    lw = (st.get("lawinen") or {}).get("regionen") or []
    if lw:
        teile.append(f"⚠️ {_pt('lawinen', lang)} {max(r.get('max') or 0 for r in lw)}")
    zu = [_pass_kurz(p["name"], lang) for p in ((st.get("paesse") or {}).get("paesse") or []) if p.get("status") == "gesperrt"]
    if zu:
        teile.append("🚧 " + ", ".join(zu) + " " + _pt("gesperrt", lang))
    evs = []
    for e in st.get("events") or []:
        s0 = parse_iso(e.get("start")) if isinstance(e.get("start"), str) else e.get("start")
        if s0 and s0.date() == heute and not e.get("cancelled"):
            titel = (e.get("tl") or {}).get(lang) or e.get("title", "")
            evs.append((s0, titel, e.get("village", ""), e.get("all_day")))
    evs.sort()
    if evs:
        liste = "; ".join(f"{t}" + (f" {d0.strftime('%H:%M')}" if not ganz else "") + (f" ({v})" if v else "")
                          for d0, t, v, ganz in evs[:3])
        teile.append(f"📅 {_pt('heute', lang)} {len(evs)}: {liste}" + (" …" if len(evs) > 3 else ""))
    else:
        teile.append("📅 " + _pt("keine", lang))
    return _pt("morgen", lang), " · ".join(teile)


def paesse_aenderungen(alt, neu, lang="de"):
    """Meldungen für Pässe, die seit dem letzten Lauf gesperrt bzw. wieder geöffnet wurden."""
    vorher = {p["name"]: p.get("status") for p in ((alt or {}).get("paesse") or [])}
    out = []
    for p in (neu or {}).get("paesse") or []:
        a, b = vorher.get(p["name"]), p.get("status")
        if a is None or a == b:
            continue
        if b == "gesperrt":
            grund = (p.get("meldungen") or [""])[0][:140]
            out.append((f"🚧 {_pass_kurz(p['name'], lang)} {_pt('gesperrt', lang)}", grund or p["name"]))
        elif a == "gesperrt":
            out.append((f"✅ {_pass_kurz(p['name'], lang)} {_pt('offen', lang)}", p["name"]))
    return out

if __name__ == "__main__":
    c = load_config()
    sammle(c, suche="--quellensuche" in sys.argv)
