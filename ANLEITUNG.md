# Val Badia App – Anleitung

Eine App fürs ganze Gadertal: Veranstaltungen, Wetter, Lawinen, Lifte, Pässe,
Busse, Hütten, Touren, News, Kultur und Community. Sie läuft auf **Windows,
iPhone/iPad und Android** als installierbare Web-App (PWA), mit einem Code für
alle Geräte und Offline-Modus.

## 0. Am einfachsten: Installieren.bat (Windows)

ZIP entpacken → **Installieren.bat** doppelklicken → zwei Fragen beantworten. Das Setup lädt bei Bedarf ein
portables Python, legt Desktop-Symbol, Startmenü und Autostart an und trägt die App unter „Apps“ ein
(Deinstallieren dort). **Setup-EXE_erstellen.bat** baut daraus eine `ValBadia-Setup.exe` zum Weitergeben.

## 1. Ausprobieren auf dem eigenen Computer (5 Minuten)

1. **Python installieren** (einmalig): https://www.python.org/downloads/
   Unter Windows beim Installieren **„Add Python to PATH“** anhaken.
2. **Starten:** `Start_Windows.bat` doppelklicken (Mac: `Start_Mac.command`).
3. Der Browser öffnet `http://localhost:8765`. Beim ersten Start sammelt das
   Programm einige Minuten lang alle Daten.
4. **Am Handy testen:** Handy ins gleiche WLAN, dann die Adresse öffnen, die im
   Fenster unter „Handy im selben WLAN“ steht.
5. **Immer im Hintergrund laufen lassen:** `Autostart_einrichten_Windows.bat`
   bzw. `Autostart_einrichten_Mac.command`. Danach startet die App mit dem
   Computer. Rückgängig: `python server.py --deinstallieren`.

## 2. App installieren

| Gerät | So geht's |
|---|---|
| **Windows** (Edge/Chrome) | Adresse öffnen → Symbol „App installieren“ in der Adressleiste |
| **Android** (Chrome) | Menü ⋮ → „App installieren“ / „Zum Startbildschirm“ |
| **iPhone/iPad** (Safari) | Teilen ⬆︎ → „Zum Home-Bildschirm“ |

**Für alle im Tal** muss der Server im Internet erreichbar sein (siehe Punkt 6).

## 3. Verwaltung (Gemeinde, Tourismusverein, Redaktion)

`http://localhost:8765/admin`. Das Passwort steht nach dem ersten Start in
`daten/ZUGANG_VERWALTUNG.txt`.

- **Einreichungen prüfen:** Termine, Schwarzes Brett, Saisonjobs, Vereine →
  freigeben / ablehnen / ★ hervorheben (für hervorgehobene Einträge, z. B. als
  bezahlte Einträge von Betrieben).
- **Gemeindemitteilungen** (Info oder ⚠️ Warnung, z. B. Straßensperre,
  Wasserabschaltung), auf Wunsch als Push-Nachricht.
- **Inhalte bearbeiten:** große Events, Sagen, Brauchtum, Sprachkarten,
  Notrufnummern, Öffnungszeiten der Gemeindeämter und Recyclinghöfe,
  **Müllkalender**, Parkplätze, Hofläden, Sponsoren.
- **Quellen & Status:** sofort neu sammeln, automatisch gefundene Quellen
  aktivieren oder abschalten.

## 4. Woher die Daten kommen (automatisch)

| Bereich | Quelle | Aktualisierung |
|---|---|---|
| Veranstaltungen | Open Data Hub Südtirol (alle Tourismusvereine), **manif.it** (Vereinskalender: Feuerwehren, Theater, Bauernjugend, Musikkapellen, Chöre, Bildungsausschüsse …), altabadia.org, Museum Ladin, La Usc di Ladins, Kyrios, jogn.org, Movimënt, Micurá de Rü, LadinArt, Bosch Bar, eigene Einreichungen, automatisch gefundene Quellen | täglich |
| News | La Usc di Ladins (Val Badia), Google News (de/it) | alle 3 Std. |
| Wetter | Landeswetterdienst Südtirol + Open-Meteo (7 Dörfer) | alle 3 Std. |
| Lawinen | Euregio avalanche.report | alle 3 Std. |
| Pässe & Straßen | Meldungen im Open Data Hub | alle 3 Std. |
| Lifte, Pisten, Hütten, Touren (GPX), Familie, Schlechtwetter | Open Data Hub (IDM/LTS) | täglich |
| Webcams | Open Data Hub | täglich |
| Bus-Abfahrten | STA / südtirolmobil, live | bei Abruf |
| E-Ladestationen | Open Data Hub Mobilität | täglich |
| Diensthabende Ärzte/Apotheken | La Usc di Ladins | alle 3 Std. |

**Automatische Quellensuche:** Einmal täglich sucht das Programm im Internet
nach neuen Seiten aus dem Gadertal mit Veranstaltungskalendern (Kalender-Links,
WordPress-Kalender, strukturierte Webseiten) und RSS-News. Eine neue Quelle wird
nur aktiviert, wenn sie wirklich Gadertal-Einträge liefert. Abschalten:
Verwaltung → Quellen.

## 5. Funktionen ohne Zusatzschritte vs. mit Zusatzschritt

- ✅ Merken, „Zum Kalender“ (mit Erinnerung), Kalender abonnieren
  (`/kalender.ics`), Teilen, Route, Offline-Modus, 4 Sprachen.
- 🔔 **Push** (Gemeindemitteilungen, Erinnerungen):
  `pip install pywebpush` ausführen, in `config.json` bei `push_kontakt` eine
  E-Mail eintragen und neu starten. Auf dem iPhone funktioniert Push nur in der
  installierten App (ab iOS 16.4). Ohne Push zeigt die App Erinnerungen an,
  solange sie geöffnet ist. Zuverlässiger ist „Zum Kalender“.
- 🗑️ **Müllkalender, Öffnungszeiten Gemeindeämter/Recyclinghof, Hofläden:**
  Dafür gibt es keine offene Schnittstelle, die Gemeinde trägt sie in der
  Verwaltung ein.

## 5b. Assistent (unten im Dock)

Der Assistent ist **komplett gratis**. Er beantwortet Fragen aus allen Daten der App
(Termine, Wetter, Schnee, Lawinen, Pässe, Lifte, Hütten, Touren, Amtstafel) und schaut bei
Wissensfragen in Wikipedia nach – ohne Konto und ohne Kosten.

Optional, ebenfalls gratis: Im Assistenten auf das Zahnrad tippen und einen kostenlosen
Schlüssel von console.groq.com eintragen (ohne Kreditkarte). Dann formuliert eine KI die
Antworten frei. Der Schlüssel bleibt nur auf dem Gerät.

## 6. Für alle im Tal online stellen

Der Server braucht nur Python. Möglichkeiten:
- **Kleiner Server / VPS** (z. B. 5 €/Monat) oder **Raspberry Pi** in der
  Gemeinde: Ordner kopieren und `python3 server.py --installieren` ausführen
  (Linux richtet einen systemd-Dienst ein). Davor einen Webserver mit HTTPS
  (z. B. Caddy: `caddy reverse-proxy --from app.valbadia.it --to localhost:8765`).
  **HTTPS ist Pflicht** für Installation, Offline-Modus und Push.
- Der Port lässt sich auch über die Umgebungsvariable `PORT` setzen.

**In die App-Stores:** Sobald die App unter einer https-Adresse läuft, erzeugt
https://www.pwabuilder.com daraus Pakete für **Microsoft Store, Google Play und
Apple App Store**. Für Apple braucht es einen Apple-Developer-Account
(99 $/Jahr) und einen Mac, für Google Play einmalig 25 $.

## 7. Bitte prüfen lassen

- **Ladinische Texte** (Menüs, Sprachkarten, Untertitel) sind ein Entwurf.
  Bitte von der Uniun Ladins Val Badia oder Muttersprachlern korrigieren lassen
  (Verwaltung → Inhalte; Menütexte in `app/app.js` ganz oben).
- **Pässe:** Die App zeigt „gesperrt“ nur, wenn eine Sperrmeldung vorliegt.
  „Keine Sperre gemeldet“ heißt nicht sicher „offen“.
- **Lawinen:** Für die Region werden die nächstgelegenen Euregio-Regionen
  angezeigt. Maßgeblich ist immer avalanche.report.
- **Datenschutz/Impressum:** Vor dem öffentlichen Start ein Impressum und eine
  Datenschutzerklärung ergänzen (Einreichungen speichern Kontaktdaten).

## Dateien

```
server.py        Server, Schnittstelle, Verwaltung, Zeitplan, Autostart
sammler.py       Alle Datenquellen
config.json      Einstellungen (Port, Uhrzeit, Bushaltestellen, eigene Quellen)
app/             Die App (index.html, app.js, style.css, sw.js, Icons)
vorlagen/        Start-Inhalte (große Events, Kultur, Sprachkarten …)
daten/           Wird automatisch angelegt: gesammelte Daten, Einreichungen
```

## Rechtssicherer Modus (Standard)

Die App übernimmt nur Daten mit offener Lizenz:

| Quelle | Lizenz | Was die App zeigt |
|---|---|---|
| Open Data Hub Südtirol | je Datensatz CC0 / CC BY | Termine, Lifte, Hütten, Pässe, E-Laden; Texte und Bilder nur bei offener Lizenz |
| Landeswetterdienst Südtirol | CC0 | Prognose, Messstationen, Schneehöhen |
| Open-Meteo | CC BY 4.0, kostenlos nur nicht-kommerziell | Wettermodelle, Schneevorschau |
| Euregio-Lawinenreport | frei zugänglich, mit Quelle | Lawinenbericht |
| OpenStreetMap | ODbL, Kacheln ohne Offline-Speicherung | Karten |
| Wikimedia Commons | CC BY / CC BY-SA / CC0, mit Namensnennung | Titelfotos, Symbolbilder |

**Nur verlinkt, nicht übernommen:** Amtstafeln und Mitteilungen der Gemeinden, Nachrichten (La Usc, Zeitungen), Webcam-Bilder, Veranstaltungskalender anderer Webseiten (altabadia.org, manif.it, La Usc, Museum Ladin), Notdienste. Google News ist dauerhaft abgeschaltet, die automatische Quellensuche ebenso.

### Eine Quelle wieder einschalten
Nur mit **schriftlicher Erlaubnis** des Betreibers (E-Mail genügt, aufbewahren!). Dann in `config.json` unter `erlaubnisse` den Wert auf `true` setzen, z. B.:

```json
"erlaubnisse": {"manif": true, "altabadia": false, "museumladin": false, "lausc": false, "lausc_news": false, "webcam_bilder": false}
```

Bei eigenen Quellen unter `weitere_quellen` den Eintrag `"erlaubnis": true` ergänzen.

### Vor der Veröffentlichung unbedingt
1. In `vorlagen/inhalte.json` unter `betreiber` **Name, Adresse und E-Mail** eintragen. Ohne diese Angaben sind Impressum und Datenschutzerklärung unvollständig, und „Inhalt melden“ funktioniert nicht.
2. Die App bleibt **nicht-kommerziell** (keine Werbung, keine Bezahlinhalte). Sonst braucht es einen Bezahltarif bei Open-Meteo und eine neue rechtliche Prüfung.
3. Gemeldete Inhalte (Schwarzes Brett, Jobs, eingereichte Termine) zügig prüfen und bei Bedarf in der Verwaltung löschen.
