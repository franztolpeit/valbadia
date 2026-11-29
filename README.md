# Val Badia App – GitHub-Version

Diese Dateien gehören in ein GitHub-Repository. GitHub sammelt dann jeden Tag automatisch
alle Veranstaltungen, News und das Wetter und stellt die App kostenlos unter
`https://<dein-name>.github.io/<repository>/` bereit – zum Installieren auf iPhone und Android
(„Zum Home-Bildschirm“).

Anleitung: siehe Dokument „Val Badia App aufs iPhone – Schritt für Schritt“.
Falls der Ordner `.github` beim Hochladen fehlt: auf GitHub „Add file → Create new file“,
Name `.github/workflows/app.yml`, Inhalt aus `GITHUB_WORKFLOW_app.yml` einfügen.

**Wichtig:** Einen optionalen Groq-Schlüssel (gsk_…) nie in dieses öffentliche Repository schreiben – nur im Assistenten der App eingeben.

## Benachrichtigungen („Mein Tag“ & Pässe-Warnung)

1. App am iPhone vom Home-Bildschirm öffnen → Menü → Einstellungen → Benachrichtigungen → **Einrichten**.
2. Den angezeigten Text kopieren.
3. Auf GitHub: Settings → Secrets and variables → Actions → **New repository secret**, Name `PUSH_EINSTELLUNG`, Text einfügen.
4. Actions → „Val Badia App aktualisieren“ → **Run workflow** – nach ca. 2 Minuten kommt eine Test-Nachricht.

Der Text enthält den Schlüssel deines Geräts: nur als Secret speichern, nie in eine Datei im Repository.

## Rechtliches – bitte ausfüllen

In `vorlagen/inhalte.json` unter `"betreiber"` deinen Namen, deine Adresse und E-Mail eintragen.
Diese Angaben erscheinen im Impressum und in der Datenschutzerklärung der App (Menü → Rechtliches).
Solange dort „[… eintragen]“ steht, zeigt die App einen gelben Hinweis.
