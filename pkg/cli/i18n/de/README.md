# @webc.site/cli

Das Kommandozeilen-Tool `webc` ist zuständig für die Generierung von Komponenten-Boilerplates, Hot-Update-Debugging, die zweistufige Erstellung eigenständiger Web-Komponenten, die Installation und den Download von Komponenten ohne npm, die mehrsprachige Übersetzung und Kompilierung sowie die Erstellung statischer Präsentationsseiten.

Alle Unterbefehle werden gleichzeitig als Module über ihre Pfade exportiert und können in Node- oder Bun-Skripten programmatisch aufgerufen werden.

## Installation

Globales Kommandozeilen-Tool installieren (zuvor [Bun](https://bun.sh/) installieren):

```sh
bun i -g @webc.site/cli
```

## Verwendung

Einzelne Komponenten erstellen und vorschauen oder eine vollständige Demo-Website aufbauen:

```sh
# Generiert unter ui/Alert eine Komponente, Styles, Einträge und eine Demo-Vorlage
webc new Alert

# Startet den Entwicklungsserver für die gesamte Komponenten-Demo-Website
webc dev

# Debug-Server für eine einzelne Komponente starten
webc dev Copy
```

Führen Sie `webc add api` aus, um die Standardkonfigurationen für Seitenanfragen, Captchas und Login-Popups zu installieren. Jedes an der Initialisierung beteiligte Modul behält seine eigene `default.js` bei; lokale Änderungen bleiben bei einer Wiederholung der Installation erhalten. Mit `--force` werden lokale Änderungen überschrieben. Details unter [Gesamte-Website-Initialisierung](https://webc.site/zh/ui/api).

In zwei Schritten wird eine eigenständige Komponente erstellt und in das Zielverzeichnis heruntergeladen.

```sh
# Schritt 1: Kompiliert ui/ zu einer lesbaren, relativ pfadbasierten und npm-freien herunterladbaren Komponente (dist/dl)
webc dl

# Schritt 2: Erzeugt aus dist/dl ein komprimiertes, für CDN/npm bereitgestelltes Paket mit Online-URL-Import (dist/pub)
webc pub

# Lädt Copy und dessen Abhängigkeiten vom standardmäßigen npm-CDN nach src/ui herunter, ohne package.json zu ändern
webc add Copy

# Lädt bei Bedarf nur eine bestimmte Sprache herunter und passt Quelle oder Ausgabeverzeichnis an
webc add I18n --lang zh,en -o public/ui --src https://example.com/c/Copy.js
```

Übersetzt und erstellt eine Präsentationsseite oder ein Sprachpaket:

```sh
# Überprüft die .nt-Syntax und führt über @i18n.site/sdk eine inkrementelle Übersetzung durch
webc tran

# Nur das Sprachpaket nach dist/i18n kompilieren
webc i18n

# Erstellt eine eigenständige Präsentationsseite (exportiert gleichzeitig das Online-Komponentenpaket unter /c/ sowie die sprachabhängigen Demo-Pakete per Lazy Loading für die jeweiligen Komponenten); eine lokale Vorschau kann gestartet werden
webc site --preview
```

## Kommandozeilen-Parameter

### `new <name>`

Generiert im angegebenen Komponentenverzeichnis ein Boilerplate für eine rein funktionale Komponente und legt dabei `i18n/<from>/README.md`, `i18n/<from>/_.nt`, `demo/_.js`, `demo/_.styl` sowie `demo/i18n/<from>/_.nt` an.

- `<name>`: Pflicht-Positionsparameter, Name der Komponente
- `--ui-dir`: Stammverzeichnis der Komponentenbibliothek, Standard: `ui`
- `--from`: Quellsprachcode, Standard: `zh`

### `dev [comp]`

Startet einen isolierten Debug-Server für eine einzelne Komponente oder den Entwicklungsserver der Präsentationsseite.

- `[comp]`: Optionaler Komponentenname; bei Weglassen wird der Demo-Service für die gesamte Website gestartet
- `--ui-dir`: Stammverzeichnis der Komponentenbibliothek, Standard: `ui`
- `--site-dir`: Quellverzeichnis der Demo-Website, Standard: `site`
- `--conf, -c`: Pfad zur Konfigurationsdatei der Seite; standardmäßig wird `<site-dir>/site.nt` gelesen
- `--from`: Quellsprachcode, Standard: `zh`
- `--ext`: Überschreibt die Routenerweiterung der Seite
- `--port`: Web-Debugging-Port, Standardwert `3000`
- `--host`: Zu lauschende Host-Adresse, Standard: `127.0.0.1`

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
- `--from, --src`: Quelle der Komponente; unterstützt npm-Paketnamen, lokale Verzeichnisse oder remote HTTP-Adressen; Standard: `@webc.site/ui`
- `-o, --out`: Zielverzeichnis für die Speicherung, Standard: `src/ui`
- `--lang`: Gibt eine Liste herunterzuladender Sprachcodes an (die Quellsprache wird stets beibehalten; bei Weglassen werden alle verfügbaren Sprachen heruntergeladen)
- `--force`: Überschreibt lokal manuell geänderte Dateien zwangsweise, Standard: `false`

Komponenten, die mehrere Sprachen verwenden, beziehen die Abhängigkeit `$i18n/_.js` über relative Imports. `webc dl` kompiliert den Komponenteneinstieg, die vom Einstieg referenzierten Hilfs-JS-Module sowie die `$i18n`-Makros in `default.js`. `webc add` installiert dieses Modul automatisch. Bei einer separaten Installation verwenden Sie `webc add '$i18n'`. Nach dem Veröffentlichen auf einem CDN entspricht dies `$i18n.js`.

### `site [mode]`

Mit `webc site app`, `webc site page` oder `webc site s3` wird der Build-Modus ausgewählt. Ohne Angabe wird `page` gebaut. Innerhalb des Repositories kann `bun site` anstelle von `webc site` verwendet werden.

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev/index.html
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
  s3/
    www/
      index.html
      zh/doc/dev/index.html
      favicon.svg
      robots.txt
      sitemap.xml
    assets/<hash>
    mime.json
```

- `app` eignet sich für den WebView auf Mobilgeräten. Der Einstiegspunkt verwendet Routen im Format `#/zh/doc/dev`. Seitendaten, Demos, Glossareinträge und Codeabhängigkeiten werden alle in eine einzige JS-Datei eingebettet. Styles werden im Paket mitgeliefert und Systemschriftarten verwendet. Geschäftslogik-Schnittstellen werden weiterhin von der Anwendung bereitgestellt.
- `page` deployt das gesamte `page/`-Verzeichnis im Stammverzeichnis der Website. Für jede Route wird standardmäßig eine `index.html` im jeweiligen Verzeichnis generiert; unter `/zh/doc/dev` sind die vorgerenderten Dokumente abrufbar. Interne Navigation lädt JSON bei Bedarf nach. 404, RSS, Sitemap, Icons sowie das Komponentenpaket unter `/c/` werden beibehalten.
- `s3` lädt zunächst die Objekte unter `assets/` gemäß dem in `mime.json` angegebenen Content-Type auf eine eigenständige Ressourcen-Domain hoch und veröffentlicht anschließend `www/`. Die Ressourcen-Domain muss Cross-Origin-Lesezugriffe von der Hauptwebsite erlauben; der Geltungsbereich der Cookies der Hauptwebsite sollte die Ressourcen-Domain ausschließen. HTML- und SEO-Dateien verbleiben auf der Hauptwebsite.

Die Veröffentlichungseinstellungen werden in `site/site.nt` geschrieben. Beim Wechsel des Modus wird nur der Modusname übergeben.

```nt
out: dist/site
ui_dir: ui
from: zh
publish: publish.js

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- `out` ist das gemeinsame Ausgabestammverzeichnis für alle drei Modi. `ui_dir` legt das Verzeichnis der Komponentenbibliothek fest, `from` die Quellensprache.
- `page.prefix` legt den Ressourcenpfad fest, standardmäßig `/a/`. Wird er auf `/static/` geändert, schreiben die Ressourcen auch nach `page/static/`.
- Bei `s3.prefix` wird die eigenständige Ressourcen-Domain samt Pfad eingetragen. Ersetzen Sie die Beispieldomain vor der Veröffentlichung. Mit `s3.extensionless` auf `false` gesetzt, werden die ursprünglichen Dateiendungen beibehalten.
- In beiden Web-Modi kann `ext: .html` gesetzt werden, um die Seitenerweiterung beizubehalten, und `cdn_out`, um ein separates Ressourcen-Ausgabeverzeichnis festzulegen. Das Ausgabeverzeichnis wird relativ zum Arbeitsverzeichnis aufgelöst und beim Build bereinigt – verwenden Sie daher ein dediziertes Verzeichnis.
- Auf oberster Ebene kann `tran: true` gesetzt werden, um vor dem Build eine inkrementelle Übersetzung auszuführen; standardmäßig ist dies deaktiviert.

`publish` verweist auf eine JS-Konfigurationsdatei im selben Verzeichnis wie `site.nt`, die beim Build geladen wird. Im folgenden Beispiel werden bei Page die Abhängigkeiten eingebettet, während S3 eine bestimmte Version von `icode` von jsDelivr lädt. Falls Page dieselbe Zuordnung verwendet, fügen Sie im Exportobjekt `page: { importmap }` hinzu.

```js
const importmap = {
  '@i18n.site/icode/': 'https://cdn.jsdelivr.net/npm/@i18n.site/icode@0.1.5/'
}

export default {
  s3: { importmap }
}
```

- Die Schlüssel in `importmap` können Module exakt abgleichen oder mittels eines Paketpräfixes, das auf `/` endet, Teilpfade abgleichen. Der Wert einer Präfixzuordnung muss ebenfalls auf `/` enden. Ohne Zuordnung werden lokale Abhängigkeiten eingebettet. App bettet seine Abhängigkeiten stets ein.
- Standardmäßig werden Dateien nur lokal gespeichert. Um sie beim Build hochzuladen, fügen Sie der JS-Konfiguration für `s3` die Funktion `async upload(key, buf, mime)` hinzu. Schreiben Sie `buf` unverändert in das Objekt unter `prefix + key` und setzen Sie den Content-Type auf `mime`. Der Builder wartet auf Abschluss des Uploads; bei einem Fehlschlag ist eine Ausnahme zu werfen. Der Rückgabewert wird nicht für die Benennung verwendet.
- Der Dateiname der Ressourcen basiert auf dem Hash des endgültigen Inhalts. Der Builder verarbeitet zunächst die referenzierten Dateien, schreibt anschließend die Referenzen um und berechnet den Hash der übergeordneten Dateien. Bilden die Blöcke einen Zyklus, schlägt der Build fehl und die Referenzkette wird aufgelistet.

```sh
webc site app
webc site page --preview
webc site s3
```

- `--conf` oder `-c` legt die Site-Konfigurationsdatei fest; standardmäßig wird `site/site.nt` gelesen.
- `--preview` startet nach dem Build einen Vorschau-Server. Die zu lauschende Adresse wird durch `preview.host` und `preview.port` bestimmt.

### `i18n`

Scannt alle Sprachbegriffe im Verzeichnis und kompiliert sie zu Sprachpaketen im Entwicklungsmodus nach Komponentenmodulen oder im Produktionsmodus nach Inhalts-Hashes.

- `--dir`: Array mit zu scannenden Verzeichnissen, Standard: `['ui']`
- `--from`: Rückfall-Quellsprachcode, Standard: `zh`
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

## Programmierschnittstelle

Die Module der einzelnen Unterkommandos befinden sich in `@webc.site/cli/cmd/`. Die Standard-Exportfunktionen nehmen ein Optionsobjekt oder positionsbasierte Parameter entgegen; die Parameternamen entsprechen den Schlangenform-Bezeichnungen der jeweiligen Kommandozeilenoptionen.

- `cmd/new.js`: `new(name, cwd = process.cwd(), ui_dir = 'ui', from_lang = 'zh')` – erstellt ein Komponentenverzeichnis und gibt dessen absoluten Pfad zurück.
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, ext, cache_dir, port, host })` – standardmäßig `comp` leer, `port` `3000`, `host` `127.0.0.1`. Gibt `{ web, url }` zurück; im Gesamtseitenmodus zusätzlich den normalisierten `conf`.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })` – Standardausgabe `dist/dl`, gibt `{ out_dir, comp_li, manifest }` zurück.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })` – liest standardmäßig aus `dist/dl`, schreibt nach `dist/pub`, Paketname `@webc.site/ui`, gibt `{ out_dir, name, version, comp_li }` zurück.
- `cmd/add.js`: `add({ comp_li, cwd, from, out, lang_li, force, fetchFn, cdn_li })` – Standardquelle `@webc.site/ui`, Standardausgabe `src/ui`. `fetchFn` kann den Netzwerkrequest ersetzen, `cdn_li` legt eine Liste von CDN-Hosts fest. Gibt `{ comp_li, written_li, skipped_li, kept_li, pkg_path, pkg_added, pkg_upgraded, out_dir }` zurück.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })` – Standard-Scan `['ui']`, Modus `prod`, Ausgabe `dist/i18n`, gibt `{ manifest, lang_map, asset_li, diag_li }` zurück.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. Ist `clear` wahr, wird `{ cleared }` zurückgegeben, andernfalls die SDK-Übersetzungsergebnisse. `on_progress(ev)` empfängt Fortschrittsereignisse; die Ereignisfelder umfassen `kind`, `done`, `total`, `hit`, `fail`, `out` und `msg`. Das Modul exportiert zusätzlich `progressRender(plain, out)`, das eine Rückruf-Funktion zur Fortschrittsanzeige zurückgibt.
- `cmd/site.js`: `site(cwd)` gibt eine Site-Build-Aufgabe zurück, die bereits mit Übersetzungs- und Komponentenveröffentlichungs-Rückrufen konfiguriert ist. Weitere Einstellungen lassen sich kettengesteuert vornehmen, anschließend wird `build()` aufgerufen.

Die Standardwerte für die Optionen sind in `@webc.site/cli/const.js` zusammengefasst, darunter `DEFAULT_UI_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_DEST`, `DEFAULT_PKG`, `DEFAULT_SUFFIX` und `DEFAULT_RETRY`.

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

Wenn `webc i18n --s3` ausgeführt wird, werden die Sprachpakete über [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) anhand des Inhalts-Hashes hochgeladen. Mit `--suffix` wird entschieden, ob in ein Objekt mit oder ohne Dateiendung geschrieben wird.
