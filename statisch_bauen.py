#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Baut die Val Badia App als statische Webseite (Ordner 'site/') – für GitHub Pages.
Wird von GitHub Actions automatisch ausgeführt (.github/workflows/app.yml).

  python statisch_bauen.py            alles sammeln + Seite bauen
  TEILE=news,wetter python statisch_bauen.py   nur Teile neu sammeln
  QUELLENSUCHE=true ...               zusätzlich nach neuen Quellen suchen
"""
import re
import json
import os
import shutil

import sammler as S
import server as SV

HERE = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.join(HERE, "site")


def main():
    cfg = S.load_config()
    SV.CFG = cfg
    SV.inhalte()
    teile = os.environ.get("TEILE", "").strip()
    teile = tuple(t.strip() for t in teile.split(",") if t.strip()) or S.ALLE_TEILE
    # Ohne bisherige Daten immer alles sammeln
    if not os.path.exists(SV.dpath("sammlung.json")):
        teile = S.ALLE_TEILE
    S.sammle(cfg, teile=teile, suche=os.environ.get("QUELLENSUCHE", "").lower() == "true")

    SV.CACHE["daten"] = None
    daten = SV.daten_json()                       # baut auch daten/kalender.ics
    if os.path.exists(SITE):
        shutil.rmtree(SITE)
    shutil.copytree(os.path.join(HERE, "app"), SITE, ignore=shutil.ignore_patterns("admin.html"))
    os.makedirs(os.path.join(SITE, "api"), exist_ok=True)
    with open(os.path.join(SITE, "api", "daten.json"), "wb") as f:
        f.write(daten)
    with open(os.path.join(SITE, "api", "orte.json"), "wb") as f:
        f.write(SV.CACHE["orte"] or b"[]")
    shutil.copy(SV.dpath("kalender.ics"), os.path.join(SITE, "kalender.ics"))
    d = json.loads(daten)
    os.makedirs(os.path.join(SITE, "ics"), exist_ok=True)
    for e in d["events"]:          # eine Kalenderdatei pro Termin (für "Zum Kalender" am iPhone)
        with open(os.path.join(SITE, "ics", e["id"] + ".ics"), "w", encoding="utf-8", newline="") as f:
            f.write(SV.ics_text(SV.kalender_events(d, ids={e["id"]}), alarm=True))
    for k, _ in SV.DOERFER_PY:     # Abo-Kalender je Dorf und je Kategorie
        with open(os.path.join(SITE, f"kalender-{k}.ics"), "w", encoding="utf-8", newline="") as f:
            f.write(SV.ics_text(SV.kalender_events(d, dorf=k), f"Val Badia – {k}"))
    for k in SV.KAT_KEYS:
        with open(os.path.join(SITE, f"kalender-kat-{k}.ics"), "w", encoding="utf-8", newline="") as f:
            f.write(SV.ics_text(SV.kalender_events(d, kat=k), f"Val Badia – {k}"))
    # Statische Version kennzeichnen (kein Einreichen, kein Bus-Live, kein Push)
    p = os.path.join(SITE, "index.html")
    html = open(p, encoding="utf-8").read()
    html = re.sub(r'<script src="app\.js(\?v=\d+)?"></script>', lambda m: '<script>window.VB_STATISCH=true</script>\n' + m.group(0), html, count=1)
    assert 'VB_STATISCH' in html, 'app.js-Einbindung in index.html nicht gefunden'
    open(p, "w", encoding="utf-8").write(html)
    open(os.path.join(SITE, ".nojekyll"), "w").close()
    n = len(json.loads(daten).get("events", []))
    print(f"✔ Seite gebaut: {SITE}  ({n} Termine)")


if __name__ == "__main__":
    main()
