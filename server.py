#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Val Badia App – Server
======================
Liefert die App (PWA für Windows, iPhone/iPad, Android) aus, sammelt im
Hintergrund alle Daten und verwaltet Einreichungen, Schwarzes Brett, Jobs,
Vereine und Gemeindemitteilungen (inkl. Push, falls 'pywebpush' installiert ist).

  python server.py                 Server starten (Standard: http://localhost:8765)
  python server.py --sammeln       nur einmal alle Daten sammeln
  python server.py --installieren  beim Computerstart automatisch starten
  python server.py --deinstallieren
"""

import base64
import datetime as dt
import hashlib
import hmac
import http.server
import json
import mimetypes
import re
import os
import secrets
import shutil
import socket
import socketserver
import subprocess
import sys
import threading
import time
import urllib.error
import urllib.parse
import urllib.request

import sammler as S

HERE = os.path.dirname(os.path.abspath(__file__))
APP = os.path.join(HERE, "app")
SCRIPT = os.path.abspath(__file__)
LOCK = threading.RLock()

mimetypes.add_type("application/manifest+json", ".webmanifest")
mimetypes.add_type("text/javascript", ".js")
mimetypes.add_type("image/svg+xml", ".svg")
mimetypes.add_type("text/calendar", ".ics")
mimetypes.add_type("application/gpx+xml", ".gpx")


# --------------------------------------------------------------------------
# Speicher
# --------------------------------------------------------------------------

def dpath(name):
    return os.path.join(S.daten_dir(), name)


def inhalte():
    p = dpath("inhalte.json")
    if not os.path.exists(p):
        shutil.copy(os.path.join(HERE, "vorlagen", "inhalte.json"), p)
    return S.load_json(p, {})


def community():
    return S.load_json(dpath("community.json"), {"eintraege": [], "mitteilungen": [], "abos": [], "erinnerungen": []})


def save_community(c):
    S.save_json(dpath("community.json"), c)


# --------------------------------------------------------------------------
# Verwaltungs-Zugang
# --------------------------------------------------------------------------

TOKENS = {}


def _hash(pw, salt):
    return hashlib.pbkdf2_hmac("sha256", pw.encode(), salt.encode(), 200_000).hex()


def admin_setup():
    p = dpath("admin.json")
    a = S.load_json(p, None)
    if a:
        return
    pw = secrets.token_urlsafe(9)
    salt = secrets.token_hex(8)
    S.save_json(p, {"salt": salt, "hash": _hash(pw, salt)})
    with open(dpath("ZUGANG_VERWALTUNG.txt"), "w", encoding="utf-8") as f:
        f.write(f"Verwaltung: http://localhost:<port>/admin\nPasswort: {pw}\n\n"
                "Passwort ändern: Datei daten/admin.json löschen und Server neu starten.\n")
    S.log(f"🔑 Verwaltungs-Passwort erstellt: {pw}  (steht auch in daten/ZUGANG_VERWALTUNG.txt)")


def admin_login(pw):
    a = S.load_json(dpath("admin.json"), {})
    if a and hmac.compare_digest(_hash(pw or "", a["salt"]), a["hash"]):
        tok = secrets.token_urlsafe(24)
        TOKENS[tok] = time.time() + 12 * 3600
        return tok
    return None


def admin_ok(handler):
    tok = handler.headers.get("X-Token", "")
    exp = TOKENS.get(tok)
    return bool(exp and exp > time.time())


# --------------------------------------------------------------------------
# Push (optional, benötigt: pip install pywebpush)
# --------------------------------------------------------------------------

PUSH = {"ok": False, "public": "", "key_path": "", "fehler": ""}


def push_setup(cfg):
    try:
        from py_vapid import Vapid01
        from cryptography.hazmat.primitives import serialization
        import pywebpush  # noqa: F401
    except Exception:
        PUSH["fehler"] = "Für Push-Benachrichtigungen: pip install pywebpush"
        return
    kp = dpath("vapid_private.pem")
    v = Vapid01.from_file(kp) if os.path.exists(kp) else None
    if v is None:
        v = Vapid01()
        v.generate_keys()
        v.save_key(kp)
    raw = v.public_key.public_bytes(serialization.Encoding.X962, serialization.PublicFormat.UncompressedPoint)
    PUSH.update(ok=True, public=base64.urlsafe_b64encode(raw).decode().rstrip("="), key_path=kp)
    PUSH["mail"] = cfg.get("push_kontakt", "mailto:admin@example.com")


def push_send(sub, payload):
    if not PUSH["ok"]:
        return False
    from pywebpush import webpush, WebPushException
    try:
        webpush(subscription_info=sub, data=json.dumps(payload, ensure_ascii=False),
                vapid_private_key=PUSH["key_path"], vapid_claims={"sub": PUSH["mail"]}, ttl=86400)
        return True
    except WebPushException as ex:
        if getattr(ex, "response", None) is not None and ex.response.status_code in (404, 410):
            return None  # Abo abgelaufen
        S.log(f"   ! Push: {ex}")
        return False


def push_an_alle(titel, text, gemeinde="", url="/#/info"):
    with LOCK:
        c = community()
        alive = []
        n = 0
        for a in c["abos"]:
            if gemeinde and a.get("gemeinden") and gemeinde not in a["gemeinden"]:
                alive.append(a)
                continue
            r = push_send(a["sub"], {"title": titel, "body": text[:200], "url": url})
            if r is not None:
                alive.append(a)
            n += 1 if r else 0
        c["abos"] = alive
        save_community(c)
    return n


def erinnerungen_senden():
    if not PUSH["ok"]:
        return
    now = dt.datetime.now()
    with LOCK:
        c = community()
        rest = []
        for e in c.get("erinnerungen", []):
            t = S.parse_iso(e.get("zeit"))
            if t and t <= now:
                push_send(e["sub"], {"title": "⏰ " + e.get("titel", "Erinnerung"), "body": e.get("text", ""),
                                     "url": "/#/termin/" + e.get("id", "")})
            elif t and t > now - dt.timedelta(days=1):
                rest.append(e)
        c["erinnerungen"] = rest
        save_community(c)


# --------------------------------------------------------------------------
# Daten für die App zusammenstellen
# --------------------------------------------------------------------------

CACHE = {"daten": None, "orte": None, "mtime": 0}


def ev_kompakt(ev):
    return {"id": ev.get("id") or S.ev_id(ev), "t": ev["title"],
            "s": ev["start"].isoformat(timespec="minutes"),
            "e": ev["end"].isoformat(timespec="minutes") if ev.get("end") else "",
            "ad": ev["all_day"], "v": ev.get("village", ""),
            "p": ev.get("place", "") if S.norm_key(ev.get("place", "")) != S.norm_key(ev.get("village", "")) else "",
            "o": ev.get("organizer", ""), "d": (ev.get("description") or "")[:900], "u": ev.get("url", ""),
            "x": ev.get("cancelled", False), "img": ev.get("image", ""), "src": ev.get("sources", []),
            "c": ev.get("farbe") or S.dorf_farbe(ev.get("village", "")), "k": ev.get("kat", []),
            "pr": ev.get("preis", ""), "pw": ev.get("preis_wert"), "hl": ev.get("hervorgehoben", False),
            "tl": {k: v for k, v in (ev.get("tl") or {}).items() if v and v != ev["title"]}}


def eingereichte_events(c):
    out = []
    for e in c["eintraege"]:
        if e.get("typ") != "termin" or e.get("status") != "frei":
            continue
        f = e["felder"]
        try:
            start = dt.datetime.fromisoformat(f["datum"] + ("T" + f["zeit"] if f.get("zeit") else "T00:00"))
        except Exception:
            continue
        end = None
        if f.get("ende"):
            try:
                end = dt.datetime.fromisoformat(f["datum"] + "T" + f["ende"])
            except Exception:
                pass
        ev = S.make_event(f.get("titel", ""), start, "Eingereicht", end=end, all_day=not f.get("zeit"),
                          place=f.get("veranstaltungsort", ""), village=f.get("dorf", ""),
                          description=f.get("beschreibung", ""), url=f.get("link", ""),
                          organizer=f.get("verein", ""))
        ev["kat"] = [f["kategorie"]] if f.get("kategorie") else S.kategorisieren(ev)
        pr = (f.get("preis") or "").strip()
        ev["preis"] = "gratis" if pr in ("0", "gratis", "frei", "") and f.get("gratis") else ("kosten" if pr else "")
        try:
            ev["preis_wert"] = float(pr.replace(",", ".").replace("€", "")) if pr and pr not in ("gratis", "frei") else (0 if ev["preis"] == "gratis" else None)
        except ValueError:
            ev["preis_wert"] = None
        ev["id"] = "e-" + e["id"]
        ev["farbe"] = S.dorf_farbe(ev["village"])
        ev["hervorgehoben"] = e.get("hervorgehoben", False)
        out.append(ev)
    return out


def oeffentlich(e):
    f = dict(e["felder"])
    if not f.get("kontakt_oeffentlich"):
        f.pop("kontakt", None)
    f.pop("email_intern", None)
    return {"id": e["id"], "typ": e["typ"], "f": f, "am": e["am"], "hl": e.get("hervorgehoben", False)}


def baue_daten():
    with LOCK:
        st = S.load_json(dpath("sammlung.json"), {})
        c = community()
        inh = inhalte()
    today = dt.datetime.combine(dt.date.today(), dt.time())
    evs = S.events_from_json(st.get("events"))
    evs += eingereichte_events(c)
    hl_ids = {e["ref"] for e in c["eintraege"] if e.get("typ") == "_hervorheben"}
    evs = S.dedupe(evs)
    for ev in evs:
        ev.setdefault("kat", S.kategorisieren(ev))
        if "preis" not in ev:
            ev["preis"], ev["preis_wert"] = S.preis_erkennen(ev)
        ev["id"] = ev.get("id") or S.ev_id(ev)
        if ev["id"] in hl_ids:
            ev["hervorgehoben"] = True
    evs = [e for e in evs if (e["end"] or e["start"]) >= today]
    now = dt.datetime.now()
    frei = [e for e in c["eintraege"] if e.get("status") == "frei" and e.get("typ") in ("brett", "job", "verein")
            and (not e.get("ablauf") or S.parse_iso(e["ablauf"]) > now)]
    mitteilungen = [m for m in c["mitteilungen"] if not m.get("bis") or S.parse_iso(m["bis"]) >= today]
    news = st.get("news") or []
    if isinstance(news, tuple):
        news = news[0]
    daten = {
        "stand": st.get("stand", ""), "zeit": st.get("zeit", {}),
        "events": [ev_kompakt(e) for e in evs],
        "news": [{"t": n["title"], "u": n["url"], "src": n.get("source", ""), "d": n.get("date") or "",
                  "sn": n.get("snippet", ""), "img": n.get("image", ""), "l": n.get("lang", "")} for n in news],
        "wetter": st.get("wetter") or {}, "lawinen": st.get("lawinen") or {}, "paesse": st.get("paesse") or {},
        "schnee": st.get("schnee") or {},
        "webcams": st.get("webcams") or [], "laden": st.get("laden") or [], "notdienst": st.get("notdienst") or {},
        "inhalte": inh, "mitteilungen": sorted(mitteilungen, key=lambda m: m.get("am", ""), reverse=True),
        "brett": [oeffentlich(e) for e in frei if e["typ"] == "brett"],
        "jobs": [oeffentlich(e) for e in frei if e["typ"] == "job"],
        "vereine": [oeffentlich(e) for e in frei if e["typ"] == "verein"],
        "stats": st.get("stats", {}), "gefunden": [
            {k: d.get(k) for k in ("name", "url", "type", "art", "gefunden_am", "gadertal_eintraege", "aktiv")}
            for d in st.get("gefunden", [])],
        "quellensuche": st.get("letzte_quellensuche", ""),
        "push": PUSH["public"] if PUSH["ok"] else "",
        "bus_halte": CFG.get("bus_haltestellen", []),
        "ki": bool(((CFG.get("ki") or {}).get("api_key") or os.environ.get("ANTHROPIC_API_KEY") or "").strip()),
    }
    # Wetter/News liegen evtl. als [daten, stats] vor (aus sammle())
    for k in ("wetter",):
        if isinstance(daten[k], list) and len(daten[k]) == 2 and isinstance(daten[k][0], dict):
            daten[k] = daten[k][0]
    return daten


DOERFER_PY = [
    ("corvara", ["corvara"]), ("calfosch", ["calfosch", "kolfuschg", "colfosco"]),
    ("laila", ["la ila", "stern", "la villa"]), ("sanciascian", ["san ciascian", "st. kassian", "san cassiano", "armentara"]),
    ("pedraces", ["pedraces", "pedratsches"]), ("badia", ["san linert", "st. leonhard", "abtei", "badia"]),
    ("laval", ["la val", "wengen", "la valle"]),
    ("sanmartin", ["san martin", "st. martin", "san martino", "piccolino", "picolin", "pikolein", "ciastel de tor", "antermeia", "untermoi"]),
    ("lungiaru", ["lungiaru", "campill", "longiaru"]), ("alplan", ["al plan", "st. vigil", "san vigilio"]),
    ("mareo", ["mareo", "enneberg", "marebbe", "la pli", "rina", "welschellen", "pederoa", "longega"]),
]
KAT_KEYS = ["musik", "sport", "kirche", "vereine", "kulinarik", "kinder"]


def dorf_key(v):
    n = " " + S.ascii_low(v) + " "
    if not n.strip() or n.strip() in ("alta badia", "val badia"):
        return ""
    for k, aliases in DOERFER_PY:
        if any(a in n for a in aliases):
            return k
    return ""


def kalender_events(d, dorf="", kat="", ids=None):
    sel = []
    for e in d["events"]:
        if ids is not None and e["id"] not in ids:
            continue
        if dorf and dorf_key(e["v"]) != dorf:
            continue
        if kat and kat not in (e.get("k") or []):
            continue
        sel.append({"title": e["t"], "start": e["s"], "end": e["e"] or None, "all_day": e["ad"], "place": e["p"],
                    "village": e["v"], "description": e["d"] + ("\n\n" + e["u"] if e["u"] else ""), "url": e["u"],
                    "cancelled": e["x"], "id": e["id"]})
    return S.events_from_json(json.loads(json.dumps(sel)))


def ics_text(evs, name="", alarm=False):
    import tempfile
    fd, tmp = tempfile.mkstemp(suffix=".ics")
    os.close(fd)
    S.write_ics(evs, tmp, alarm=alarm)
    with open(tmp, encoding="utf-8") as f:
        txt = f.read()
    os.remove(tmp)
    if name:
        txt = txt.replace("X-WR-CALNAME:Manifestaziuns Val Badia", "X-WR-CALNAME:" + name, 1)
    return txt


def daten_json():
    p = dpath("sammlung.json")
    m = max(os.path.getmtime(p) if os.path.exists(p) else 0,
            os.path.getmtime(dpath("community.json")) if os.path.exists(dpath("community.json")) else 0,
            os.path.getmtime(dpath("inhalte.json")) if os.path.exists(dpath("inhalte.json")) else 0)
    if CACHE["daten"] is None or m != CACHE["mtime"]:
        d = baue_daten()
        CACHE["daten"] = json.dumps(d, ensure_ascii=False, default=S._ser).encode("utf-8")
        st = S.load_json(p, {})
        CACHE["orte"] = json.dumps(st.get("orte") or [], ensure_ascii=False).encode("utf-8")
        CACHE["gpx"] = {o.get("gpx") for o in (st.get("orte") or []) if o.get("gpx")}
        CACHE["mtime"] = m
        # Kalender-Abo-Datei
        evs = S.events_from_json(json.loads(json.dumps(
            [{"title": e["t"], "start": e["s"], "end": e["e"] or None, "all_day": e["ad"], "place": e["p"],
              "village": e["v"], "description": e["d"], "url": e["u"], "cancelled": e["x"], "id": e["id"]}
             for e in d["events"]])))
        S.write_ics(evs, dpath("kalender.ics"))
    return CACHE["daten"]


# --------------------------------------------------------------------------
# Einreichungen
# --------------------------------------------------------------------------

FELDER = {
    "termin": ["titel", "datum", "zeit", "ende", "dorf", "veranstaltungsort", "kategorie", "preis", "gratis",
               "beschreibung", "link", "verein", "kontakt", "kontakt_oeffentlich"],
    "brett": ["art", "titel", "text", "dorf", "kontakt", "kontakt_oeffentlich"],
    "job": ["titel", "betrieb", "dorf", "art", "zeitraum", "text", "kontakt", "kontakt_oeffentlich", "link"],
    "verein": ["name", "dorf", "beschreibung", "web", "kontakt", "kontakt_oeffentlich"],
}
PFLICHT = {"termin": ["titel", "datum", "dorf"], "brett": ["art", "titel", "text", "kontakt"],
           "job": ["titel", "betrieb", "text", "kontakt"], "verein": ["name", "beschreibung"]}
ABLAUF_TAGE = {"brett": 30, "job": 60}
RATE = {}


def einreichen(body, ip):
    typ = body.get("typ")
    if typ not in FELDER:
        return 400, {"fehler": "Unbekannter Typ"}
    if body.get("website"):  # Honigtopf gegen Spam-Bots
        return 200, {"ok": True}
    now = time.time()
    RATE[ip] = [t for t in RATE.get(ip, []) if t > now - 86400] + [now]
    if len(RATE[ip]) > 15:
        return 429, {"fehler": "Zu viele Einreichungen heute."}
    f = {}
    for k in FELDER[typ]:
        v = body.get(k)
        if isinstance(v, bool):
            f[k] = v
        elif v is not None:
            f[k] = str(v).strip()[:3000 if k in ("beschreibung", "text") else 300]
    fehlt = [k for k in PFLICHT[typ] if not f.get(k)]
    if fehlt:
        return 400, {"fehler": "Bitte ausfüllen: " + ", ".join(fehlt)}
    if typ == "termin":
        try:
            dt.date.fromisoformat(f["datum"])
        except ValueError:
            return 400, {"fehler": "Datum ungültig"}
    e = {"id": secrets.token_hex(5), "typ": typ, "felder": f, "status": "offen",
         "am": dt.datetime.now().isoformat(timespec="minutes"), "ip": hashlib.sha256(ip.encode()).hexdigest()[:10]}
    if typ in ABLAUF_TAGE:
        e["ablauf"] = (dt.datetime.now() + dt.timedelta(days=ABLAUF_TAGE[typ])).isoformat(timespec="minutes")
    with LOCK:
        c = community()
        c["eintraege"].append(e)
        save_community(c)
    S.log(f"📝 Neue Einreichung ({typ}): {f.get('titel') or f.get('name')}")
    return 200, {"ok": True, "id": e["id"]}


# --------------------------------------------------------------------------
# KI-Assistent (Claude von Anthropic) – Schlüssel bleibt auf dem Server
# --------------------------------------------------------------------------

KI_RATE = {}


def ki_anfrage(body, key, modell, websuche=True):
    """Ruft die Anthropic Messages API auf. Gibt (text, quellen) zurück."""
    msgs = [{"role": m.get("role"), "content": str(m.get("content", ""))[:4000]}
            for m in (body.get("messages") or [])[-12:] if m.get("role") in ("user", "assistant")]
    if not msgs or msgs[-1]["role"] != "user":
        raise ValueError("Keine Frage")
    system = str(body.get("system", ""))[:30000]

    def call(with_tools):
        req = {"model": modell, "max_tokens": 1400, "system": system, "messages": msgs}
        if with_tools:
            req["tools"] = [{"type": "web_search_20250305", "name": "web_search", "max_uses": 4,
                             "user_location": {"type": "approximate", "city": "Corvara", "region": "Südtirol",
                                               "country": "IT", "timezone": "Europe/Rome"}}]
        r = urllib.request.Request("https://api.anthropic.com/v1/messages", data=json.dumps(req).encode(),
                                   headers={"x-api-key": key, "anthropic-version": "2023-06-01",
                                            "content-type": "application/json"})
        with urllib.request.urlopen(r, timeout=120) as resp:
            return json.loads(resp.read().decode("utf-8"))

    try:
        res = call(websuche)
    except urllib.error.HTTPError as ex:
        if websuche and ex.code == 400:   # Websuche nicht verfügbar -> ohne Werkzeug erneut
            res = call(False)
        else:
            raise RuntimeError(f"KI-Fehler {ex.code}: {ex.read().decode('utf-8', 'replace')[:300]}")
    text, quellen = [], []
    for b in res.get("content") or []:
        if b.get("type") == "text":
            text.append(b.get("text", ""))
            for c in b.get("citations") or []:
                if c.get("url") and c["url"] not in [q["url"] for q in quellen]:
                    quellen.append({"url": c["url"], "titel": c.get("title") or c["url"]})
    return "".join(text).strip(), quellen[:8]


# --------------------------------------------------------------------------
# HTTP
# --------------------------------------------------------------------------

BUS_CACHE = {}


class Handler(http.server.BaseHTTPRequestHandler):
    server_version = "ValBadiaApp/3"

    def log_message(self, *a):
        pass

    def ip(self):
        return self.headers.get("X-Forwarded-For", self.client_address[0]).split(",")[0].strip()

    def send(self, code, body, ctype="application/json; charset=utf-8", extra=None):
        if isinstance(body, (dict, list)):
            body = json.dumps(body, ensure_ascii=False, default=S._ser).encode("utf-8")
        elif isinstance(body, str):
            body = body.encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Referrer-Policy", "same-origin")
        for k, v in (extra or {}).items():
            self.send_header(k, v)
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(body)

    def body(self):
        n = int(self.headers.get("Content-Length") or 0)
        if n > 200_000:
            return {}
        try:
            return json.loads(self.rfile.read(n) or b"{}")
        except Exception:
            return {}

    def do_HEAD(self):
        self.do_GET()

    def do_GET(self):
        u = urllib.parse.urlparse(self.path)
        p, q = u.path, urllib.parse.parse_qs(u.query)
        try:
            if p == "/api/daten":
                return self.send(200, daten_json(), extra={"Cache-Control": "no-cache"})
            if p == "/api/orte":
                daten_json()
                return self.send(200, CACHE["orte"] or b"[]", extra={"Cache-Control": "no-cache"})
            if p == "/api/bus":
                halt = (q.get("halt") or [""])[0]
                if halt not in CFG.get("bus_haltestellen", []):
                    return self.send(400, {"fehler": "Haltestelle unbekannt"})
                c = BUS_CACHE.get(halt)
                if not c or c[0] < time.time() - 60:
                    try:
                        BUS_CACHE[halt] = (time.time(), S.bus_abfahrten(halt))
                    except Exception as ex:
                        return self.send(502, {"fehler": str(ex)[:200]})
                return self.send(200, BUS_CACHE[halt][1])
            if p == "/api/gpx":
                url = (q.get("url") or [""])[0]
                daten_json()
                if url not in CACHE.get("gpx", set()):
                    return self.send(403, {"fehler": "nicht erlaubt"})
                try:
                    return self.send(200, S.fetch(url), "application/gpx+xml; charset=utf-8",
                                     {"Cache-Control": "max-age=86400"})
                except Exception as ex:
                    return self.send(502, {"fehler": str(ex)[:200]})
            if p in ("/kalender.ics", "/api/kalender.ics") or p.startswith("/kalender-"):
                d = json.loads(daten_json())
                dorf = (q.get("dorf") or [""])[0]
                kat = (q.get("kat") or [""])[0]
                m = re.match(r"/kalender-(kat-)?(\w+)\.ics$", p)
                if m:
                    kat, dorf = (m.group(2), "") if m.group(1) else ("", m.group(2))
                name = "Val Badia" + (" – " + dorf if dorf else "") + (" – " + kat if kat else "")
                return self.send(200, ics_text(kalender_events(d, dorf, kat), name), "text/calendar; charset=utf-8")
            m = re.match(r"/api/ics/([\w-]+)\.ics$", p)
            if m:
                d = json.loads(daten_json())
                evs = kalender_events(d, ids={m.group(1)})
                if not evs:
                    return self.send(404, {"fehler": "Termin nicht gefunden"})
                return self.send(200, ics_text(evs, alarm=True), "text/calendar; charset=utf-8",
                                 {"Content-Disposition": f'inline; filename="{m.group(1)}.ics"'})
            if p == "/api/admin/liste":
                if not admin_ok(self):
                    return self.send(401, {"fehler": "Anmeldung nötig"})
                with LOCK:
                    c = community()
                st = S.load_json(dpath("sammlung.json"), {})
                return self.send(200, {"eintraege": c["eintraege"][-500:], "mitteilungen": c["mitteilungen"],
                                       "abos": len(c["abos"]), "push": PUSH["ok"], "push_info": PUSH["fehler"],
                                       "stats": st.get("stats", {}), "stand": st.get("stand", ""),
                                       "gefunden": S.load_json(dpath("gefundene_quellen.json"), {}).get("gefunden", []),
                                       "inhalte": inhalte()})
            return self.static(p)
        except BrokenPipeError:
            pass
        except Exception as ex:
            S.log(f"! HTTP {p}: {ex}")
            try:
                self.send(500, {"fehler": "Serverfehler"})
            except Exception:
                pass

    def static(self, p):
        if p in ("/", ""):
            p = "/index.html"
        if p == "/admin":
            p = "/admin.html"
        fp = os.path.normpath(os.path.join(APP, p.lstrip("/")))
        if not fp.startswith(APP) or not os.path.isfile(fp):
            fp = os.path.join(APP, "index.html")
        ctype = mimetypes.guess_type(fp)[0] or "application/octet-stream"
        if ctype.startswith("text/") or ctype.endswith(("json", "javascript", "+xml")):
            ctype += "; charset=utf-8"
        with open(fp, "rb") as f:
            data = f.read()
        cache = "no-cache" if fp.endswith((".html", "sw.js", ".webmanifest")) else "max-age=3600"
        extra = {"Cache-Control": cache}
        if fp.endswith("sw.js"):
            extra["Service-Worker-Allowed"] = "/"
        self.send(200, data, ctype, extra)

    def do_POST(self):
        p = urllib.parse.urlparse(self.path).path
        b = self.body()
        try:
            if p == "/api/einreichen":
                code, res = einreichen(b, self.ip())
                return self.send(code, res)
            if p == "/api/chat":
                ki = CFG.get("ki") or {}
                key = (ki.get("api_key") or os.environ.get("ANTHROPIC_API_KEY") or "").strip()
                if not key:
                    return self.send(503, {"fehler": "kein_schluessel"})
                ip = self.ip(); now = time.time()
                KI_RATE[ip] = [t for t in KI_RATE.get(ip, []) if t > now - 3600] + [now]
                if len(KI_RATE[ip]) > int(ki.get("fragen_pro_stunde", 30)):
                    return self.send(429, {"fehler": "Zu viele Fragen – bitte später wieder."})
                try:
                    text, quellen = ki_anfrage(b, key, ki.get("modell", "claude-sonnet-5-5"), bool(ki.get("websuche", True)))
                    return self.send(200, {"text": text, "quellen": quellen})
                except Exception as ex:
                    S.log(f"! KI: {ex}")
                    return self.send(502, {"fehler": str(ex)[:300]})
            if p == "/api/push/abo":
                if not PUSH["ok"] or not isinstance(b.get("sub"), dict):
                    return self.send(400, {"fehler": "Push nicht verfügbar"})
                with LOCK:
                    c = community()
                    ep = b["sub"].get("endpoint")
                    c["abos"] = [a for a in c["abos"] if a["sub"].get("endpoint") != ep]
                    c["abos"].append({"sub": b["sub"], "gemeinden": b.get("gemeinden") or [],
                                      "am": dt.datetime.now().isoformat(timespec="minutes")})
                    save_community(c)
                return self.send(200, {"ok": True})
            if p == "/api/push/erinnerung":
                if not PUSH["ok"] or not isinstance(b.get("sub"), dict):
                    return self.send(400, {"fehler": "Push nicht verfügbar"})
                with LOCK:
                    c = community()
                    c.setdefault("erinnerungen", []).append({k: b.get(k) for k in ("sub", "id", "titel", "text", "zeit")})
                    c["erinnerungen"] = c["erinnerungen"][-5000:]
                    save_community(c)
                return self.send(200, {"ok": True})
            if p == "/api/admin/login":
                tok = admin_login(b.get("passwort"))
                time.sleep(0 if tok else 1.5)
                return self.send(200 if tok else 401, {"token": tok} if tok else {"fehler": "Falsches Passwort"})
            if p.startswith("/api/admin/"):
                if not admin_ok(self):
                    return self.send(401, {"fehler": "Anmeldung nötig"})
                return self.admin(p[len("/api/admin/"):], b)
            return self.send(404, {"fehler": "nicht gefunden"})
        except Exception as ex:
            S.log(f"! POST {p}: {ex}")
            return self.send(500, {"fehler": "Serverfehler"})

    def admin(self, aktion, b):
        if aktion == "entscheiden":
            with LOCK:
                c = community()
                for e in c["eintraege"]:
                    if e["id"] == b.get("id"):
                        if b.get("aktion") == "freigeben":
                            e["status"] = "frei"
                        elif b.get("aktion") == "ablehnen":
                            e["status"] = "abgelehnt"
                        elif b.get("aktion") == "loeschen":
                            e["status"] = "geloescht"
                        elif b.get("aktion") == "hervorheben":
                            e["hervorgehoben"] = not e.get("hervorgehoben")
                        if isinstance(b.get("felder"), dict):
                            e["felder"].update({k: v for k, v in b["felder"].items() if k in FELDER.get(e["typ"], [])})
                c["eintraege"] = [e for e in c["eintraege"] if e["status"] != "geloescht"]
                save_community(c)
            return self.send(200, {"ok": True})
        if aktion == "termin_hervorheben":
            with LOCK:
                c = community()
                ids = [e for e in c["eintraege"] if e.get("typ") == "_hervorheben" and e.get("ref") == b.get("id")]
                if ids:
                    c["eintraege"] = [e for e in c["eintraege"] if e not in ids]
                else:
                    c["eintraege"].append({"id": secrets.token_hex(4), "typ": "_hervorheben", "ref": b.get("id"),
                                           "status": "intern", "am": dt.datetime.now().isoformat(), "felder": {}})
                save_community(c)
            return self.send(200, {"ok": True, "hervorgehoben": not ids})
        if aktion == "mitteilung":
            m = {"id": secrets.token_hex(5), "titel": str(b.get("titel", ""))[:200], "text": str(b.get("text", ""))[:3000],
                 "gemeinde": str(b.get("gemeinde", ""))[:80], "art": str(b.get("art", "info"))[:30],
                 "bis": str(b.get("bis", ""))[:20], "am": dt.datetime.now().isoformat(timespec="minutes")}
            if not m["titel"]:
                return self.send(400, {"fehler": "Titel fehlt"})
            with LOCK:
                c = community()
                c["mitteilungen"].append(m)
                save_community(c)
            n = push_an_alle(("⚠️ " if m["art"] == "warnung" else "📢 ") + m["titel"], m["text"], m["gemeinde"]) \
                if b.get("push") else 0
            return self.send(200, {"ok": True, "push_gesendet": n})
        if aktion == "mitteilung_loeschen":
            with LOCK:
                c = community()
                c["mitteilungen"] = [m for m in c["mitteilungen"] if m["id"] != b.get("id")]
                save_community(c)
            return self.send(200, {"ok": True})
        if aktion == "inhalte":
            if not isinstance(b.get("inhalte"), dict):
                return self.send(400, {"fehler": "Ungültiges Format"})
            with LOCK:
                S.save_json(dpath("inhalte.json"), b["inhalte"])
            return self.send(200, {"ok": True})
        if aktion == "sammeln":
            threading.Thread(target=lambda: lauf(suche=bool(b.get("suche"))), daemon=True).start()
            return self.send(200, {"ok": True})
        if aktion == "quelle":
            with LOCK:
                g = S.load_json(dpath("gefundene_quellen.json"), {"gefunden": []})
                for d in g["gefunden"]:
                    if d["url"] == b.get("url"):
                        d["aktiv"] = bool(b.get("aktiv"))
                S.save_json(dpath("gefundene_quellen.json"), g)
            return self.send(200, {"ok": True})
        return self.send(404, {"fehler": "unbekannt"})


class Server(socketserver.ThreadingMixIn, http.server.HTTPServer):
    daemon_threads = True
    allow_reuse_address = True


# --------------------------------------------------------------------------
# Zeitplan
# --------------------------------------------------------------------------

LAUF_LOCK = threading.Lock()


def lauf(teile=S.ALLE_TEILE, suche=False):
    if not LAUF_LOCK.acquire(blocking=False):
        return
    try:
        S.sammle(S.load_config(), teile=teile, suche=suche)
        CACHE["mtime"] = 0
    except Exception as ex:
        S.log(f"! Sammeln: {ex}")
    finally:
        LAUF_LOCK.release()


def zeitplan():
    st = S.load_json(dpath("sammlung.json"), {})
    zeit = st.get("zeit", {})
    last_full = S.parse_iso(zeit.get("events")) if zeit.get("events") else None
    last_quick = S.parse_iso(zeit.get("news")) if zeit.get("news") else None
    while True:
        cfg = S.load_config()
        hh, mm = (int(x) for x in str(cfg["dienst"].get("sammeln_um", "05:30")).split(":"))
        every = dt.timedelta(hours=float(cfg["dienst"].get("news_wetter_alle_stunden", 3)))
        now = dt.datetime.now()
        due = now.replace(hour=hh, minute=mm, second=0, microsecond=0)
        try:
            if last_full is None or (last_full < due <= now) or now - last_full > dt.timedelta(hours=26):
                lauf(suche=bool(cfg["dienst"].get("quellensuche", True)))
                last_full = last_quick = dt.datetime.now()
            elif last_quick is None or now - last_quick >= every:
                lauf(teile=("news", "wetter", "lawinen", "schnee", "paesse", "notdienst"))
                last_quick = dt.datetime.now()
            erinnerungen_senden()
        except Exception as ex:
            S.log(f"! Zeitplan: {ex}")
        time.sleep(60)


def lokale_ip():
    try:
        with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as s:
            s.connect(("10.255.255.255", 1))
            return s.getsockname()[0]
    except Exception:
        return "127.0.0.1"


CFG = {}


def main_server():
    global CFG
    CFG = S.load_config()
    S._LOGFILE = dpath("server.log")
    inhalte()
    admin_setup()
    push_setup(CFG)
    port = int(os.environ.get("PORT") or CFG["dienst"].get("port", 8765))
    host = CFG.get("host", "0.0.0.0")
    try:
        srv = Server((host, port), Handler)
    except OSError:
        S.log(f"Port {port} ist belegt – läuft die App schon? Öffne http://localhost:{port}/")
        return
    threading.Thread(target=zeitplan, daemon=True).start()
    S.log("━" * 60)
    S.log(f"  Val Badia App läuft:  http://localhost:{port}/")
    S.log(f"  Handy im selben WLAN: http://{lokale_ip()}:{port}/")
    S.log(f"  Verwaltung:           http://localhost:{port}/admin")
    if not PUSH["ok"]:
        S.log(f"  Hinweis: {PUSH['fehler']}")
    S.log("━" * 60)
    if "--kein-browser" not in sys.argv and not os.environ.get("PORT"):
        try:
            import webbrowser
            threading.Timer(1.5, lambda: webbrowser.open(f"http://localhost:{port}/")).start()
        except Exception:
            pass
    srv.serve_forever()


# --------------------------------------------------------------------------
# Autostart
# --------------------------------------------------------------------------

def _pyw():
    if os.name == "nt":
        c = os.path.join(os.path.dirname(sys.executable), "pythonw.exe")
        if os.path.exists(c):
            return c
    return sys.executable


def installieren():
    if os.name == "nt":
        start = os.path.join(os.environ.get("APPDATA", ""), r"Microsoft\Windows\Start Menu\Programs\Startup")
        vbs = os.path.join(start, "ValBadiaApp.vbs")
        cmd = f'"{_pyw()}" "{SCRIPT}" --kein-browser'.replace('"', '""')
        with open(vbs, "w", encoding="utf-8") as f:
            f.write(f'CreateObject("WScript.Shell").Run "{cmd}", 0, False\r\n')
        subprocess.Popen([_pyw(), SCRIPT, "--kein-browser"], cwd=HERE,
                         creationflags=getattr(subprocess, "DETACHED_PROCESS", 0) | getattr(subprocess, "CREATE_NO_WINDOW", 0))
        print("✔ Startet jetzt automatisch mit Windows:", vbs)
    elif sys.platform == "darwin":
        import html as h
        pl = os.path.expanduser("~/Library/LaunchAgents/it.valbadia.app.plist")
        os.makedirs(os.path.dirname(pl), exist_ok=True)
        logp = dpath("launchd.log")
        with open(pl, "w", encoding="utf-8") as f:
            f.write(f"""<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict><key>Label</key><string>it.valbadia.app</string>
<key>ProgramArguments</key><array><string>{h.escape(sys.executable)}</string><string>{h.escape(SCRIPT)}</string><string>--kein-browser</string></array>
<key>WorkingDirectory</key><string>{h.escape(HERE)}</string><key>RunAtLoad</key><true/><key>KeepAlive</key><true/>
<key>StandardOutPath</key><string>{h.escape(logp)}</string><key>StandardErrorPath</key><string>{h.escape(logp)}</string>
</dict></plist>""")
        subprocess.run(["launchctl", "unload", pl], capture_output=True)
        subprocess.run(["launchctl", "load", "-w", pl])
        print("✔ Startet jetzt automatisch mit macOS:", pl)
    else:
        unit = os.path.expanduser("~/.config/systemd/user/valbadia-app.service")
        os.makedirs(os.path.dirname(unit), exist_ok=True)
        with open(unit, "w") as f:
            f.write(f"[Unit]\nDescription=Val Badia App\n\n[Service]\nWorkingDirectory={HERE}\n"
                    f"ExecStart={sys.executable} {SCRIPT} --kein-browser\nRestart=always\n\n[Install]\nWantedBy=default.target\n")
        subprocess.run(["systemctl", "--user", "daemon-reload"])
        subprocess.run(["systemctl", "--user", "enable", "--now", "valbadia-app"])
        print("✔ systemd-Dienst eingerichtet (valbadia-app). Für Server: 'loginctl enable-linger $USER'")
    print(f"Die App: http://localhost:{S.load_config()['dienst']['port']}/")


def deinstallieren():
    if os.name == "nt":
        vbs = os.path.join(os.environ.get("APPDATA", ""), r"Microsoft\Windows\Start Menu\Programs\Startup\ValBadiaApp.vbs")
        if os.path.exists(vbs):
            os.remove(vbs)
        subprocess.run(["powershell", "-NoProfile", "-Command",
                        "Get-CimInstance Win32_Process | Where-Object { $_.CommandLine -like '*server.py*' -and $_.CommandLine -like '*kein-browser*' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force }"],
                       capture_output=True)
    elif sys.platform == "darwin":
        pl = os.path.expanduser("~/Library/LaunchAgents/it.valbadia.app.plist")
        subprocess.run(["launchctl", "unload", "-w", pl], capture_output=True)
        if os.path.exists(pl):
            os.remove(pl)
    else:
        subprocess.run(["systemctl", "--user", "disable", "--now", "valbadia-app"], capture_output=True)
    print("✔ Autostart entfernt.")


if __name__ == "__main__":
    if "--installieren" in sys.argv:
        installieren()
    elif "--deinstallieren" in sys.argv:
        deinstallieren()
    elif "--sammeln" in sys.argv:
        CFG = S.load_config()
        inhalte()
        lauf(suche="--quellensuche" in sys.argv)
    else:
        main_server()
