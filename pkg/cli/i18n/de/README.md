# @webc.site/cli

`webc`-Kommandozeilen-Tool für die Generierung von Komponenten-Boilerplates, Hot-Update-Debugging, zweistufigen Aufbau eigenständiger Web-Komponenten, Download und Installation von Komponenten ohne npm, Übersetzung und Kompilierung mehrerer Sprachen sowie Produktions-Packaging für Web und Lynx.

Alle Unterbefehle werden gleichzeitig als Module über ihre Pfade exportiert und können in Node- oder Bun-Skripten programmatisch aufgerufen werden.

## Installation

Globales Kommandozeilen-Tool installieren (zuvor [Bun](https://bun.sh/) installieren):

```sh
bun i -g @webc.site/cli
```

## Verwendung

Einzelne Komponenten erstellen und vorschauen oder eine vollständige Demo-Website aufbauen:

```sh
# Generiert unter ui/Alert eine Komponente, Styles, Sprachbegriffe und eine Vorschau-Vorlage
webc new Alert

# Startet den Entwicklungsserver für die gesamte Komponenten-Demo-Website
webc dev

# Startet den Debug-Server für eine einzelne Komponente samt Lynx-Bundle-Dienst und Desktop-Container
webc dev Copy --lynx --desktop
```

In zwei Schritten eine eigenständige Komponente ohne npm-Abhängigkeiten erstellen und in ein Zielverzeichnis herunterladen:

```sh
# Schritt 1: Kompiliert ui/ zu einer lesbaren, relativ pfadbasierten und npm-freien herunterladbaren Komponente (dist/dl)
webc dl

# Schritt 2: Erzeugt aus dist/dl ein komprimiertes, für CDN/npm bereitgestelltes Paket mit Online-URL-Import (dist/pub)
webc pub

# Lädt Copy und dessen Abhängigkeiten vom standardmäßigen npm-CDN nach src/ui herunter, ohne package.json zu ändern
webc add Copy

# Lädt bei Bedarf nur eine bestimmte Sprache herunter und passt Quelle oder Ausgabeverzeichnis an
webc add I18n --lang zh,en -o public/ui --from https://example.com/c/Copy.js
```

Die gesamte Website oder eine Dual-Platform-Anwendung übersetzen und erstellen:

```sh
# Überprüft die .nt-Syntax und führt über @i18n.site/sdk eine inkrementelle Übersetzung durch
webc tran

# Kompiliert nur die Dual-Platform-Sprachpakete nach dist/i18n
webc i18n --target all

# Kompiliert Sprachpakete und erstellt Produktionsprodukte für Web und Lynx
webc build --target all

# Erstellt eine eigenständige Demo-Website (exportiert gleichzeitig Online-Komponentenpakete unter /c/) und startet optional einen lokalen Vorschau-Dienst
webc site --preview
```

## Kommandozeilen-Parameter

### `new <name>`

Generiert ein rein funktionales Komponenten-Boilerplate im angegebenen Komponentenverzeichnis.

- `<name>`: Pflicht-Positionsparameter, Name der Komponente
- `--ui-dir`: Stammverzeichnis der Komponentenbibliothek, Standard: `ui`
- `--from`: Quellsprachcode, Standard: `zh`

### `dev [comp]`

Startet den Entwicklungsserver für eine einzelne Komponente oder die gesamte Demo-Website.

- `[comp]`: Optionaler Komponentenname; bei Weglassen wird der Demo-Service für die gesamte Website gestartet
- `--ui-dir`: Stammverzeichnis der Komponentenbibliothek, Standard: `ui`
- `--from`: Quellsprachcode, Standard: `zh`
- `--port`: Web-Debugging-Port, Standard: `3000` (Lynx-Dienst verwendet `port + 1`)
- `--host`: Zu lauschende Host-Adresse, Standard: `127.0.0.1`
- `--lynx`: Startet gleichzeitig den Lynx-Kompilierungs-Entwicklungsserver und den automatischen Refresh-Kanal `/_webc_reload`, Standard: `false`
- `--desktop`: Aktiviert Lynx-Debugging und startet den Desktop-Debug-Host `desktop/lynxtron`, Standard: `false`

### `dl`

Erster Erstellungsschritt: Kompiliert das Komponentenverzeichnis in ein lesbares, eigenständiges ESM-Verzeichnis ohne npm-Abhängigkeiten (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js` sowie die gemeinsam genutzte Laufzeitumgebung `_/` und `manifest.json`).

- `--ui-dir`: Stammverzeichnis der Komponentenbibliothek, Standard: `ui`
- `--from`: Quellsprachcode, Standard: `zh`
- `--out`: Ausgabeverzeichnis, Standard: `dist/dl`
- `--tran`: Führt vor der Erstellung eine inkrementelle Übersetzung mit `tran` durch, Standard: `false`

### `pub`

Zweiter Erstellungsschritt: Liest ausschließlich das `dl`-Ausgabeverzeichnis und erzeugt ein zweistufiges Veröffentlichungspaket, dessen Stammverzeichnis eine komprimierte `<Comp>.js` enthält (mit inline-CSS, deduplizierten und aufgeteilten `svg/<hash>.js` sowie dem komponentenspezifischen Sprachverzeichnis `i18n/<Comp>/<lang>.js`), sowie ein `dl/`-Unterverzeichnis.

- `--dl`: Verzeichnis des Ergebnisses des ersten Erstellungsschritts, Standard: `dist/dl`
- `--out`: Ausgabeverzeichnis für das Veröffentlichungspaket, Standard: `dist/pub`
- `--name`: Name des zu erstellenden `package.json`-Pakets, Standard: `@webc.site/ui`
- `--ver`: Vorgibt die Paketversion; bei Weglassen wird die `package.json` des aktuellen Arbeitsverzeichnisses gelesen, andernfalls `0.1.0` verwendet

### `add <comp..>`

Lädt Komponenten ohne npm-Abhängigkeiten aus dem `dl`-Ergebnis des ersten Schritts in das Zielverzeichnis herunter, ohne die `package.json` des Hosts zu ändern, und verwaltet im Ausgabeverzeichnis eine `cache.csv`, um lokal manuell geänderte Dateien zu schützen (lokale Änderungen werden standardmäßig übersprungen und nicht überschrieben).

- `<comp..>`: Pflicht-Positionsparameter; akzeptiert Komponentennamen (`Copy`), paketqualifizierte Namen (`@scope/pkg@ver/Comp`) oder Online-URLs
- `--from`: Komponentequelle; akzeptiert npm-Paketnamen, lokale Verzeichnisse oder Remote-HTTP-Adressen, Standard: `@webc.site/ui`
- `-o, --out`: Zielverzeichnis für die Speicherung, Standard: `src/ui`
- `--lang`: Gibt eine Liste herunterzuladender Sprachcodes an (die Quellsprache wird stets beibehalten; bei Weglassen werden alle verfügbaren Sprachen heruntergeladen)
- `--force`: Überschreibt lokal manuell geänderte Dateien zwangsweise, Standard: `false`

### `site`

Erstellt eine veröffentlichbare statische Komponenten-Demo-Website, die für jede Sprache eine JSON-Komponentenliste und Markdown-Dokumentation ausgibt sowie unter `/c/` eigenständige Veröffentlichungspakete bereitstellt (einschließlich `/c/dl/`).

- `--ui-dir`: Stammverzeichnis der Komponentenbibliothek, Standard: `ui`
- `--site-dir`: Quellverzeichnis der Demo-Website, Standard: `site`
- `--from`: Quellsprachcode, Standard: `zh`
- `--out`: Ausgabeverzeichnis, Standard: `dist/site`
- `--suffix`: Dateisuffix für inhaltsgehashte Sprachpakete, Standard: `.js`
- `--s3`: Lädt Produktions-Sprachpakete über [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) in einen Objektspeicher hoch, Standard: `false`
- `--tran`: Führt vor der Erstellung eine inkrementelle Übersetzung mit `tran` durch, Standard: `false`
- `--preview`: Startet nach der Erstellung einen lokalen HTTP-Vorschau-Dienst (einschließlich SPA-Fallback), Standard: `false`
- `--port`: Port für die lokale Vorschau, Standard: `4173`
- `--host`: Host-Adresse für die lokale Vorschau, Standard: `127.0.0.1`

### `i18n`

Scannt alle Sprachbegriffe im Verzeichnis und kompiliert sie zu Sprachpaketen im Entwicklungsmodus nach Komponentenmodulen oder im Produktionsmodus nach Inhalts-Hashes.

- `--dir`: Array mit zu scannenden Verzeichnissen, Standard: `['ui']`
- `--from`: Rückfall-Quellsprachcode, Standard: `zh`
- `--target`: Kompilierungsziel; unterstützt `web`, `lynx` oder `all`, Standard: `web`
- `--mode`: Kompilierungsmodus; unterstützt `prod` und `dev`, Standard: `prod`
- `--suffix`: Dateisuffix für Produktionspakete; bei leerem Wert werden nur Hash-Namen ausgegeben, Standard: `.js`
- `--out`: Lokales Ausgabeverzeichnis, Standard: `dist/i18n`
- `--s3`: Lädt Produktions-Sprachpakete in einen Objektspeicher hoch und schreibt die zurückgegebenen Links in `lang_map`, Standard: `false`
- `--tran`: Ruft vor der Kompilierung `tran` auf, um Sprachbegriffe zu übersetzen, Standard: `false`
- `--include-demo`: Gibt an, ob Begriffe aus dem `demo`-Verzeichnis einbezogen werden sollen, Standard: `false`

### `tran`

Überprüft zunächst mit [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) die Syntax von einstufigen `.nt`-Dateien und Interpolationsvariablen und ruft anschließend [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) auf, um Sprachbegriffe und Dokumente zu übersetzen.

- `--dir`: Array mit zu übersetzenden Verzeichnissen; bei leerem Array und vorhandener `i18n.nt` wird die Konfigurationsregel angewendet
- `-c, --conf`: Gibt den Pfad zur Aufgabenkonfigurationsdatei an
- `--from`: Quellsprachcode, Standard: `zh`
- `-t, --to`: Gibt ein Array mit Zielsprachcodes an; durch Kommas getrennte Werte oder mehrfache Angabe sind möglich
- `--api-conf`: Pfad zur Konfigurationsdatei der Modellschnittstelle (liest standardmäßig `I18N_API_CONF` oder das Systemkonfigurationsverzeichnis `i18n.site/api.nt`)
- `-j, --jobs`: Obergrenze für die globale Übersetzungsparallelität
- `--theirs`: Nimmt bei Git-Konfliktmarkierungen bevorzugt die Merge-Seite, Standard: `false`
- `--purge`: Löscht den Übersetzungscache im Zielverzeichnis und beendet sich, ohne eine Übersetzungsschnittstelle aufzurufen, Standard: `false`
- `--check`: Führt vor der Übersetzung eine Strukturprüfung der `.nt`-Dateien durch; mit `--no-check` überspringen, Standard: `true`
- `--plain`: erzwingt die zeilenweise Ausgabe des Übersetzungsfortschritts, standardmäßig wird die Fortschrittsleiste im Terminal automatisch aktualisiert, Standardwert: `false`
- `--quiet`: deaktiviert die Ausgabe des Echtzeit-Übersetzungsfortschritts, Standardwert: `false`
- `--retry`: Anzahl der automatischen Wiederholungsversuche für die Nachübersetzung bei fehlgeschlagenen Teil Dateien, Standard `3`

### `build`

Führt die Kompilierung der Produktions-Sprachpakete, den Austausch von `$i18n`-Abstract-Syntax-Trees sowie den Dual-Platform-Aufbau mit Rsbuild durch.

- `--entry`: Pfad zur Einstiegsdatei; bei Weglassen wird automatisch die erste `demo/_.js` oder `_.js` unter einer Komponente gesucht
- `--dir`: Array mit zu scannenden Verzeichnissen für Sprachbegriffe, Standard: `['ui']`
- `--from`: Quellsprachcode, Standard: `zh`
- `--target`: Erstellungsziel; unterstützt `web`, `lynx` oder `all`, Standard: `web`
- `--suffix`: Suffix für Produktions-Sprachpakete, Standard: `.js`
- `--out`: Stammverzeichnis für die Ausgabe, Standard: `dist`
- `--s3`: Lädt Sprachpakete in einen Objektspeicher hoch und fügt die Online-URLs in die Einstiegsdatei-Konfiguration ein, Standard: `false`
- `--tran`: Führt vor der Erstellung automatisch `tran` aus, Standard: `false`
- `--desktop`: Erstellt synchron Lynx-Produkte und kopiert `main.lynx.bundle` nach `desktop/lynxtron`, Standard: `false`

## Konfigurationsdateien

### Übersetzungsaufgabenkonfiguration `i18n.nt`

Bei Ausführung von `webc tran` ohne Angabe von `--dir` wird im Arbeitsverzeichnis nach `i18n.nt` gesucht:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: Pfad oder Wildcard-Muster des zu scannenden `i18n`-Verzeichnisses
- `from`: Quellsprachcode
- `to`: Liste der Zielsprachcodes; bei Weglassen wird in alle unterstützten Sprachen übersetzt

Die Konfiguration der Modellschnittstelle `api.nt`, das Glossar `i18n.term.nt` sowie der Übersetzungscache-Mechanismus werden zentral von [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) verwaltet.

### Umgebungsvariablen für den Objektspeicher-Upload

Bei Aktivierung von `--s3` werden Sprachpakete über [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) nach Inhalts-Hash hochgeladen; `--suffix` bestimmt, ob Objekte mit oder ohne Dateinamenerweiterung geschrieben werden.
