#!/usr/bin/env python3
"""
Benachrichtigungen für die GitHub-Version der Val Badia App.

Läuft in GitHub Actions nach dem Sammeln. Die Einstellung kommt aus dem
geheimen Eintrag (Repository-Secret) PUSH_EINSTELLUNG, den die App unter
Einstellungen → Benachrichtigungen erzeugt. Er wird nie ins Repository
geschrieben.

Aufruf:  python benachrichtigen.py meintag | paesse | test
"""
import datetime as dt
import json
import os
import sys
import tempfile
import base64

import sammler as S


def einstellung():
    roh = (os.environ.get("PUSH_EINSTELLUNG") or "").strip()
    if not roh:
        print("Keine Benachrichtigungen eingerichtet (Secret PUSH_EINSTELLUNG fehlt) – nichts zu tun.")
        return None
    try:
        e = json.loads(roh)
        assert e.get("abo", {}).get("endpoint") and e.get("privat")
        return e
    except Exception:
        print("! PUSH_EINSTELLUNG ist kein gültiger Text aus der App – bitte in der App neu kopieren.")
        return None


def schluessel_datei(privat_b64):
    """Privaten Schlüssel (Base64url, 32 Byte, aus dem Gerät) als PEM-Datei für pywebpush ablegen."""
    from cryptography.hazmat.primitives.asymmetric import ec
    from cryptography.hazmat.primitives import serialization
    raw = base64.urlsafe_b64decode(privat_b64 + "=" * (-len(privat_b64) % 4))
    key = ec.derive_private_key(int.from_bytes(raw, "big"), ec.SECP256R1())
    pem = key.private_bytes(serialization.Encoding.PEM, serialization.PrivateFormat.PKCS8, serialization.NoEncryption())
    f = tempfile.NamedTemporaryFile("wb", suffix=".pem", delete=False)
    f.write(pem)
    f.close()
    return f.name


def senden(e, titel, text, url="./#/"):
    from pywebpush import webpush, WebPushException
    try:
        webpush(subscription_info=e["abo"], data=json.dumps({"title": titel, "body": text[:240], "url": url}, ensure_ascii=False),
                vapid_private_key=schluessel_datei(e["privat"]), vapid_claims={"sub": e.get("kontakt") or "mailto:valbadia-app@example.com"},
                ttl=6 * 3600)
        print(f"✓ gesendet: {titel}")
    except WebPushException as ex:
        code = getattr(getattr(ex, "response", None), "status_code", "")
        if code in (404, 410):
            print("! Das Abo ist abgelaufen – bitte in der App unter Benachrichtigungen neu einrichten und das Secret ersetzen.")
        else:
            print(f"! Senden fehlgeschlagen: {ex}")


def main():
    modus = (sys.argv[1] if len(sys.argv) > 1 else "paesse").strip() or "paesse"
    e = einstellung()
    dd = S.daten_dir()
    st = S.load_json(os.path.join(dd, "sammlung.json"), {})
    status_pfad = os.path.join(dd, "push_status.json")
    status = S.load_json(status_pfad, {})
    lang = e.get("sprache", "de") if e else "de"

    # Pässe: immer den aktuellen Stand merken, damit beim nächsten Lauf verglichen werden kann
    alt = status.get("paesse")
    neu = st.get("paesse") or {}
    if e and e.get("paesse", True) and alt:
        for titel, text in S.paesse_aenderungen(alt, neu, lang):
            senden(e, titel, text, "./#/info")
    if neu:
        status["paesse"] = neu

    if e and modus in ("meintag", "test") and (e.get("meintag", True) or modus == "test"):
        heute = dt.date.today().isoformat()
        if modus == "test" or status.get("meintag") != heute:
            titel, text = S.mein_tag(st, lang)
            if modus == "test":
                titel = "✓ " + titel
            senden(e, titel, text, "./#/")
            if modus == "meintag":
                status["meintag"] = heute

    with open(status_pfad, "w", encoding="utf-8") as f:
        json.dump(status, f, ensure_ascii=False)


if __name__ == "__main__":
    main()
