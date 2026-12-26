# @webc.site/cli

`webc`-Kommandozeilenwerkzeug, zuständig für die Generierung von Komponentengerüsten, Debugging mit Hot-Reload, den zweistufigen Build unabhängiger Web-Komponenten, die Synchronisation von Komponenten über Git und relative symbolische Links, die Kompilierung mehrsprachiger Übersetzungen sowie den Build statischer Präsentationsseiten.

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

Zweistufige unabhängige Komponenten bauen oder symbolisch verlinkte Komponenten aus dem `webc`-Repository im übergeordneten Verzeichnis synchronisieren.

```sh
# Schritt 1: Kompiliert ui/ zu einer lesbaren, relativ pfadbasierten und npm-freien herunterladbaren Komponente (dist/dl)
webc dl

# Schritt 2: Erzeugt aus dist/dl ein komprimiertes, für CDN/npm bereitgestelltes Paket mit Online-URL-Import (dist/pub)
webc pub

# ../webc im übergeordneten Verzeichnis klonen oder aktualisieren, Projektreferenzen scannen und Komponenten samt transitiver Abhängigkeiten als symbolische Links nach ext/webc verlinken
webc add

# Bestimmte Komponenten explizit symbolisch verlinken oder git pull überspringen, um das lokale Repository zu verwenden
webc add Copy --no-pull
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

Der erste Buchstabe bestimmt den Scaffoldtyp. Vorhandene Verzeichnisse werden nicht überschrieben.

- `webc new motionCurve` verwendet LowerCamelCase und erzeugt einen reinen Skript-Einstiegspunkt `_.js` sowie die vorläufig nicht freigegebene Datei `i18n/<from>/README.md`.
- `webc new Alert` verwendet UpperCamelCase und erzeugt einen Komponenten-Einstiegspunkt, Stile, ein Beschreibungsdokument, einen Komponenteneintrag und eine eigenständige Demo.

- `<name>`: Pflicht-Positionsparameter, Name der Komponente
- `--ui-dir`: Stammverzeichnis der Komponentenbibliothek, Standard: `ui`
- `--from`: Quellsprachcode, Standard: `zh`
- `--cat`: Kategorienname, der in `site/compGroup.js` geschrieben wird (kleines Kammelcase wird standardmäßig nach `cat_js` einsortiert)

### `check`

Führt einheitlich die Stil-Einheitprüfung, die statische Normenüberwachung des Repositories, die symbolische-Link-Prüfung für `ext/webc` (falls vorhanden, anhand des übergeordneten Verzeichnisses `../webc/ui`) sowie `knip` aus. Bei Fehlern wird mit einem von null verschiedenen Exit-Status beendet.

### `dev [comp]`

Startet einen isolierten Debug-Server für eine einzelne Komponente oder den Entwicklungsserver der Präsentationsseite.

- `[comp]`: Optionaler Komponentenname; bei Weglassen wird der Demo-Service für die gesamte Website gestartet
- `--ui-dir`: Stammverzeichnis der Komponentenbibliothek, Standard: `ui`
- `--site-dir`: Quellverzeichnis der Demo-Website, Standard: `site`
- `--conf, -c`: Pfad zur Konfigurationsdatei der Seite; standardmäßig wird `<site-dir>/site.nt` gelesen
- `--from`: Quellsprachcode, Standard: `zh`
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

### `add [comp..]`

Automatisches Klonen bzw. Fast-Forward-Pull des `webc`-Repositories (Standard: `../webc`) im übergeordneten Verzeichnis des Hostprojekts. Nach dem Scannen des Projektquellcodes und der in `site.nt` aktivierten eingebauten Ansichten werden die benötigten Komponenten und ihre transitiven Abhängigkeiten als relative symbolische Links nach `ext/webc` verlinkt. Liegen im Arbeitsbereich uncommitte Änderungen vor oder ist die Verbindung offline, wird die lokale Kopie beibehalten und die symbolische Verlinkung weiterhin synchronisiert.

- `[comp..]`: optionaler Positionalparameter; bei Weglassung werden Projektreferenzen automatisch gescannt, bei Angabe werden symbolische Links für die genannten Komponenten und deren transitive Abhängigkeiten erstellt
- `--ext, --out`: Zielverzeichnis für externe Komponenten, Standard `ext/webc`
- `--from`: lokalen `ui`-Verzeichnis direkt angeben, `git clone` und `git pull` überspringen
- `--repo`: Git-Repository-URL, die beim Klonen von `webc` verwendet wird, Standard `https://atomgit.com/anydb/webc.git`
- `--site-dir`: Verzeichnis der Site-Konfiguration und Einstiegspunkte zum Scannen aktivierter eingebauter Ansichten, Standard `site`
- `--pull` / `--no-pull`: ob `git pull` ausgeführt wird, wenn das `webc`-Repository im übergeordneten Verzeichnis bereits existiert, Standard `true`
- `--list`: bereits symbolisch verlinkte Komponenten und deren Status auflisten
- `--check`: prüfen, ob defekte, fehlerhafte oder kollidierende symbolische Links vorhanden sind; bei Anomalien mit nicht null Statuscode beenden
- `--prune`: symbolische Links entfernen, die weder vom Projektquellcode noch von transitiven Abhängigkeiten referenziert werden

Komponenten, die mehrere Sprachen verwenden, hängen über relative Imports von `$i18n/_.js` ab. `webc dl` kompiliert den Komponenten-Einstiegspunkt, die davon referenzierten Hilfs-JS-Module sowie das `$i18n`-Makro in `default.js`. `webc add` verlinkt dieses Modul und seine transitiven Abhängigkeiten automatisch; zum separaten Verlinken `webc add '$i18n'` verwenden – nach der Veröffentlichung im CDN entspricht es `$i18n.js`.

### `site [mode]`

Mit `webc site app`, `webc site page` oder `webc site s3` wird der Build-Modus ausgewählt. Ohne Angabe wird `page` gebaut. Innerhalb des Repositories kann `bun site` anstelle von `webc site` verwendet werden.

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev.html
    zh/doc/dev.md
    llms.txt
    zh/llms.txt
    sitemap.xml
    zh/sitemap.xml.gz
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
```

- `app` eignet sich für den WebView auf Mobilgeräten. Der Einstiegspunkt verwendet Routen im Format `#/zh/doc/dev`. Seitendaten, Demos, Glossareinträge und Codeabhängigkeiten werden alle in eine einzige JS-Datei eingebettet. Styles werden im Paket mitgeliefert und Systemschriftarten verwendet. Geschäftslogik-Schnittstellen werden weiterhin von der Anwendung bereitgestellt.
- `page` stellt das gesamte `page/`-Verzeichnis in das Stammverzeichnis der Website bereit. Der Server muss `/zh/doc/dev` auf `/zh/doc/dev.html` abbilden. Interne Weiterleitungen laden JSON bei Bedarf. 404, RSS, die Sitemap, Icons sowie das Komponentenpaket `/c/` bleiben erhalten.
- `s3` wird ausschließlich im Speicher aufgebaut. Die Ressourcen-Domain stellt Hash-Ressourcen und den Inhalt von `<hash>.md` bereit, die Hauptwebsite liefert die Webseiten, Indizes und Sitemaps. Die Ressourcen-Domain muss CORS-Lesezugriffe von der Hauptwebsite zulassen. Die Startseite verwendet `index.html`; andere Seiten verwenden direkt Objekt-Schlüssel wie `zh`, `zh/doc/dev` usw. Ältere Links `/zh/` werden per 301-Weiterleitung auf `/zh` umgeleitet, wobei die Abfrageparameter beibehalten werden.

Beide Online-Modi veröffentlichen in der Wurzel des Sites [llms.txt](https://llmstxt.org/) und `sitemap.xml`. Das Modell wählt über `/llms.txt` die Sprache und sucht anschließend in `/zh/llms.txt` nach dem zugehörigen Markdown-Text. Suchmaschinen müssen nur `/sitemap.xml` einreichen – dort sind die gzip-Fragmente je Sprache aufgelistet. Die Textadresse für `page` hat die Form `/zh/doc/dev.md`, die für `s3` setzt sich aus `s3.prefix` und dem Dateinamen zusammen. Bitte sicherstellen, dass die Texte öffentlich lesbar sind.

Schreiben Sie die Veröffentlichungseinstellungen in `site/site.nt`. Dabei wird `url` zur Erzeugung kanonischer Adressen und absoluter Links im Index verwendet.

```nt
url: https://webc.site
out: dist/site
from: zh

lang:
  default: en
  order:
    - en
    - zh

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- `out` gibt die Ausgabewurzelverzeichnisse für `page` und `app` an. `from` gibt die Quellsprache an, die beim Scannen von Seiten und bei der Übersetzung verwendet wird.
- `lang.default` ist die Sprache, die zum Einsatz kommt, wenn die Sprache des Besuchers keine Übereinstimmung findet; Standard: `en`. Sie muss eine von der Website unterstützte Sprache sein. `lang.order` legt die Prioritätsreihenfolge im Sprachmenü fest.
- Fehlt die Übersetzung einer bereits veröffentlichten Seite, ist sie leer oder als Entwurf markiert, listet der Build alle fehlenden Einträge auf einmal auf und behält das vorherige Veröffentlichungsverzeichnis bei.
- `page.prefix` legt den Ressourcenpfad fest, standardmäßig `/a/`. Wird er auf `/static/` geändert, schreiben die Ressourcen auch nach `page/static/`.
- Bei `s3.prefix` wird die eigenständige Ressourcen-Domain samt Pfad eingetragen. Ersetzen Sie die Beispieldomain vor der Veröffentlichung. Mit `s3.extensionless` auf `false` gesetzt, werden die ursprünglichen Dateiendungen beibehalten.
- `page` kann über `cdn_out` ein separates Ressourcen-Ausgabeverzeichnis angeben. Ausgabeverzeichnisse werden relativ zum Arbeitsverzeichnis aufgelöst und beim Build geleert; bitte dedizierte Verzeichnisse verwenden.
- Das Setzen von `tran: true` auf oberster Ebene führt vor dem lokalen Build eine inkrementelle Übersetzung aus. Im S3-Modus werden nur bestehende Übersetzungen gelesen.

`publish.js` und `site.nt` befinden sich im selben Verzeichnis und werden zur Buildzeit geladen. Das folgende Beispiel lässt Page die Abhängigkeiten bündeln und S3 die angegebene Version von `lang` von jsDelivr laden. Falls Page dasselbe Mapping verwendet, fügen Sie dem Export-Objekt `page: { importmap }` hinzu.

```js
const importmap = {
  '@i18n.site/lang/': 'https://cdn.jsdelivr.net/npm/@i18n.site/lang@0.3.0/'
}

export default {
  s3: { importmap }
}
```

- Die Schlüssel in `importmap` können Module exakt abgleichen oder mittels eines Paketpräfixes, das auf `/` endet, Teilpfade abgleichen. Der Wert einer Präfixzuordnung muss ebenfalls auf `/` enden. Ohne Zuordnung werden lokale Abhängigkeiten eingebettet. App bettet seine Abhängigkeiten stets ein.
- Konfigurieren Sie `s3.publish(assets, pages)` in `publish.js`. Der Builder sammelt das vollständige Manifest im Speicher und wartet auf den Abschluss des Publish-Callbacks. Beide Objektgruppen sind nach Pfad geschlüsselt und haben `[Buffer, MIME-Typ]` als Wert. Ohne konfigurierten Callback wird nur gebaut.
- S3 generiert und komprimiert HTML pro Sprache. Seiten laden Styles, Import-Maps und Anwendungsskripte über das feste `/B.js`. Mehrsprachige Links werden in die Sitemap geschrieben.
- Bei der Veröffentlichung den `Content-Type` je nach Objekttyp festlegen. Zuerst die Hash-Ressourcen hochladen. Bei der ersten Anbindung zuerst `B.js` schreiben, dann die normalen Seiten und die Startseite. Bei späteren Veröffentlichungen nach der Startseite `B.js` wechseln. Für `/B.js` `Cache-Control: no-store` setzen und CDN sowie die Worker-Threads des Servers anweisen, den Cache zu umgehen.
- `webc site s3 --preview` liefert Seiten und statische Ressourcen direkt aus dem Speicher und überspringt den Publish-Callback. Mit Ausnahme des Wurzelpfads werden Adressen mit abschließendem Schrägstrich per 301 auf die Adresse ohne abschließenden Schrägstrich umgeleitet; die Query-Parameter bleiben erhalten.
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
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, cache_dir, port, host })`. Standardmäßig ist `comp` leer, `port` ist `3000` und `host` ist `127.0.0.1`. Die Funktion gibt `{ web, url }` zurück; im Gesamtseitenmodus enthält sie zusätzlich das normalisierte `conf`.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })` – Standardausgabe `dist/dl`, gibt `{ out_dir, comp_li, manifest }` zurück.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })` – liest standardmäßig aus `dist/dl`, schreibt nach `dist/pub`, Paketname `@webc.site/ui`, gibt `{ out_dir, name, version, comp_li }` zurück.
- `cmd/add.js`: `add(name_li = [], { cwd, ext, from, repo, site_dir, pull, spawnFn })`, klonen bzw. Pull des `webc`-Repositories im übergeordneten Verzeichnis und symbolische Verlinkung der Komponenten und transitiven Abhängigkeiten über relative Pfade, gibt `{ created, skipped, repo, action }` zurück; exportiert darüber hinaus `addCheck(cwd, ext_dir, from)`, `addPrune(cwd, ext_dir, from, site_dir)` sowie die Statuskonstanten `ST_OK`, `ST_WRONG`, `ST_REAL`, `ST_BROKEN`.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })` – Standard-Scan `['ui']`, Modus `prod`, Ausgabe `dist/i18n`, gibt `{ manifest, lang_map, asset_li, diag_li }` zurück.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. Ist `clear` wahr, wird `{ cleared }` zurückgegeben, andernfalls die SDK-Übersetzungsergebnisse. `on_progress(ev)` empfängt Fortschrittsereignisse; die Ereignisfelder umfassen `kind`, `done`, `total`, `hit`, `fail`, `out` und `msg`. Das Modul exportiert zusätzlich `progressRender(plain, out)`, das eine Rückruf-Funktion zur Fortschrittsanzeige zurückgibt.
- `cmd/site.js`: `site(cwd)` gibt eine Site-Build-Aufgabe zurück, die bereits mit Übersetzungs- und Komponentenveröffentlichungs-Rückrufen konfiguriert ist. Weitere Einstellungen lassen sich kettengesteuert vornehmen, anschließend wird `build()` aufgerufen.

Die Standardwerte der Optionen sind zentral in `@webc.site/cli/const.js` hinterlegt, einschließlich `DEFAULT_UI_DIR`, `DEFAULT_SITE_DIR`, `DEFAULT_EXT_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_PKG`, `DEFAULT_WEBC_REPO`, `DEFAULT_SUFFIX` und `DEFAULT_RETRY`.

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
