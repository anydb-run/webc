# Schnittstelle zum Erstellen von Websites

Erstellt aus Website-Konfigurationen, Markdown-Dokumenten, Komponenten-Demos und öffentlichen Ressourcen eine bereitstellbare statische Website. Dabei werden interaktive Inseln, Sprachpakete, Sitemaps und Icons nach Bedarf ausgegeben. Unterstützt die drei Modi `page`, `app` und `s3`.

Importieren Sie `init` aus `@webc.site/site` und übergeben Sie das Projektstammverzeichnis. Jeder Aufruf von `init(cwd)` erstellt eine eigenständige Aufgabe. Rufen Sie nach Bedarf `setXxx` auf und führen Sie anschließend `await job.build()` aus. Standardmäßig wird `site/site.nt` gelesen, der Erstellungsmodus ist `page`. Alle Einstellungsmethoden geben die aktuelle Aufgabe zurück und lassen sich verkettet aufrufen.

## Verwendung

Die Demo stammt aus [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/site/examples/basic.js):

```js
import { init } from '@webc.site/site'

// Statische Seitenausgabe erstellen, ohne Übersetzung oder Historienschreibung
const job = init(process.cwd())
    .setMode('page')
    .setOut('dist/site')
    .setTran(false)
    .setWriteHistory(false),
  { out_dir, page_count } = await job.build()

console.log(out_dir, page_count)
```

## Aufgabenmethoden

### Eingaben und Erstellungsmodi

- `init(cwd = process.cwd())` erstellt eine eigenständige Erstellungsaufgabe.
- `setConf(path)` legt die Konfigurationsdatei der Website fest. Wird kein Pfad angegeben, wird `site/site.nt` gelesen.
- `setSiteDir(dir)` legt das Website-Verzeichnis fest, standardmäßig `site`.
- `setUiDir(dir)` legt das Komponentenverzeichnis fest. Wird kein Pfad angegeben, wird `ui_dir` oder `ui` aus der Konfiguration verwendet.
- `setFromLang(lang)` legt die Ausgangssprache fest. Wird keine angegeben, wird `from` oder `zh` aus der Konfiguration verwendet.
- `setMode(mode)` wählt `page`, `app` oder `s3`, standardmäßig `page`.
- `setOut(dir)` legt das Stammverzeichnis für die Ausgabe fest. Wird kein Pfad angegeben, wird `out` aus der Konfiguration verwendet. Die tatsächliche Ausgabe befindet sich unter `<out>/<mode>`; bei `s3` zusätzlich unter `www`. Beim Erstellen wird das Ausgabeverzeichnis des aktuellen Modus bereinigt.
- `setCacheDir(dir)` legt das Stammverzeichnis für den Cache fest, standardmäßig `.cache/webc-site`.
- `setExt(ext)` legt die Erweiterung für Seitenrouten fest, standardmäßig eine leere Zeichenkette. Im Modus `app` wird stets keine Erweiterung hinzugefügt.
- `setImportmap(enable = true)` steuert, ob die Importzuordnungen aus der Konfiguration verwendet werden, standardmäßig aktiviert.
- `setExtensionless(enable)` steuert, ob Suffixe statischer Ressourcen weggelassen werden. Wird keine Angabe gemacht, wird der Wert aus der Konfiguration verwendet; bei `s3` sind Suffixe standardmäßig weggelassen.
- `setTran(enable)` steuert, ob vor dem Erstellen der Übersetzungs-Callback aufgerufen wird. Wird keine Angabe gemacht, wird `tran` aus der Konfiguration verwendet.
- `setWriteHistory(enable = true)` steuert, ob die Seitengeschichte geschrieben wird. Bei Deaktivierung wird nur die vorhandene Geschichte gelesen.

### Statische Ressourcen

- `setCdnOut(dir)` legt das Ausgabeverzeichnis für Ressourcen fest.
- `setCdnPrefix(prefix)` legt das Präfix für Ressourcenadressen fest und ergänzt am Ende einen Schrägstrich.
- `setSuffix(suffix)` legt ein einheitliches Suffix fest. `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` und `setBinSuffix` überschreiben die entsprechenden Ressourcentypen separat.
- `setEmit(emit)` ermöglicht eine benutzerdefinierte Speicherung von Ressourcen. `emit(buf, kind, ext, hash)` empfängt den Ressourceninhalt, den Ressourcentyp, das Suffix und den Inhalts-Hash und gibt den Ressourcenschlüssel zurück. Wird keine Funktion angegeben, werden die Ressourcen im Ressourcenverzeichnis gespeichert; im Modus `s3` wird zusätzlich `upload(key, buf, mime)` aufgerufen.
- `setConcurrency(n = 16)` legt die Anzahl der gleichzeitigen Schreibvorgänge für Ressourcen fest.

### Vorschau und Callbacks

- `setPreview(enable)` startet nach dem Erstellen einen lokalen Vorschau-Server.
- `setHost(host)` und `setPort(port)` legen die Adresse und den Port für die Vorschau fest. Werden keine Angaben gemacht, werden `preview.host` und `preview.port` aus der Konfiguration verwendet.
- `setTranslate(translate)` registriert eine Übersetzungsfunktion. Bei aktivierter Übersetzung wird vor dem Erstellen `translate(conf)` aufgerufen.
- `setPublish(publish)` registriert eine Funktion zum Veröffentlichen von Komponenten. Im Modus `page` wird `publish(conf, cacheDir, version)` aufgerufen.

## Erstellungsergebnisse

`await job.build()` gibt eine Zusammenfassung der aktuellen Erstellung zurück:

- `mode`: aktueller Erstellungsmodus.
- `out_dir` und `cdn_out_dir`: absolute Pfade zum Stammverzeichnis der Website bzw. zum Verzeichnis der statischen Ressourcen.
- `comp_li`: Liste der an der Erstellung beteiligten Komponentennamen.
- `lang_li`: Liste der erstellten Sprachen.
- `route_li`: Liste der Ausgabepfade der Seiten, ohne Sprachpräfix.
- `lang_hash_li`: Liste der Ressourcen-Hashes für jede Sprache in der Form `[i18n_hash, data_hash]`.
- `pfx_li`: Präfixe für die vier Ressourcentypen `[asset, data, i18n, font]`.
- `font_math_key`: Pfad zur Mathematik-Schriftart für Seiten mit Formeln; bei fehlenden Formeln eine leere Zeichenkette.
- `emit_cnt` und `dedup_cnt`: Anzahl der geschriebenen bzw. nach Deduplizierung verbleibenden Ressourcen.
- `page_count`: Anzahl der regulären Seiten, ohne Sprachkopien und Weiterleitungsseiten.
- `any_math`: Gibt an, ob Seiten vorhanden sind, die eine Mathematik-Schriftart laden müssen.
- `favicon_generated`: Gibt an, ob das Website-Symbol bei dieser Erstellung neu generiert wurde.
- Bei aktivierter Vorschau werden zusätzlich `url` und `server` zurückgegeben. Der Server wird mit `server.stop()` beendet.

## Website-Konfiguration

Die Standardkonfiguration stammt aus `site/site.nt`. Grundlegende Felder:

```nt
url: https://webc.site
name: WebC
author: WebC
from: zh
out: dist/site
ui_dir: ui
pug: pug
view: view
i18n: i18n
entry: entry
history: history.csv
public: public
publish: publish.js
tran: false
doc_comp:
  - Code
  - H1
  - Md
  - O

preview:
  host: 127.0.0.1
  port: 4173

not_found:
  view: http404

css:
  - https://cdn.jsdmirror.com/npm/18s@0.2.26/_.css

math:
  font: https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css

md:
  href_base: https://atomgit.com/anydb/webc/blob/main/
  dir_base: https://atomgit.com/anydb/webc/tree/main/
  img_base: https://atomgit.com/anydb/webc/raw/main/
  ext_blank: true

favicon:
  src: logo.svg
  bg: #ffffff
  pad: 12
  name: WebC
  short_name: WebC
  theme: #db191f
```

- `url` ist die Basisadresse der Website; `name` und `author` werden für Metainformationen der Seiten verwendet.
- `from`, `out`, `ui_dir` und `ext` liefern Standardwerte für die Erstellung, die durch Aufgabenmethoden überschrieben werden können.
- `pug`, `view`, `i18n`, `entry`, `history` und `public` sind Pfade relativ zum Website-Verzeichnis oder zum Projektstammverzeichnis.
- `doc_comp` legt die für Markdown-Dokumente verwendeten Komponenten fest, standardmäßig `Code`, `H1`, `Md` und `O`.
- `css` ist eine Liste globaler Stylesheets; im Modus `app` wird sie ignoriert.
- `math.font` ist ein Stylesheet für Schriftarten, das beim Laden von Seiten mit Formeln verwendet wird; `md` steuert die Basisadressen für Dokumentenlinks, das Inhaltsverzeichnis und Bilder sowie das Verhalten von externen Links in neuen Fenstern.
- `favicon` steuert die Quelldatei, den Hintergrund, die Abstände, den Namen und die Hauptfarbe des Website-Icons; im `app`-Modus wird kein Icon generiert.
- `preview.host` und `preview.port` sind die Standardwerte für den Vorschau-Dienst.
- `not_found.view` legt die Ansicht für die 404-Seite fest; bei Auslassung wird geprüft, ob `pug/404.pug` existiert.

### Zielkonfiguration und Veröffentlichung

Die Abschnitte `page`, `app` und `s3` überschreiben jeweils die Konfiguration des entsprechenden Modus. Das von `publish` referenzierte JS-Modul exportiert standardmäßig ein Objekt `{ page, app, s3 }`, das mit der jeweiligen Zielkonfiguration zusammengeführt wird.

- `prefix` legt das Präfix für die Adressen statischer Ressourcen fest; `page` verwendet standardmäßig `/a/`, während `s3` auf eine Adresse außerhalb des Ursprungs der Website gesetzt werden muss.
- `cdn_out` legt das Ausgabeverzeichnis für statische Ressourcen fest, `suffix` den Ressourcensuffix und `ext` die Erweiterung für Seitenrouten.
- `extensionless` steuert, ob Ressourcensuffixe weggelassen werden.
- `importmap` legt die Zuordnung externer Abhängigkeiten fest. Sowohl Namen als auch Adressen müssen entweder mit `/` enden oder gar nicht mit `/` enden. Im `app`-Modus müssen alle Abhängigkeiten vorab gebündelt werden; Importzuordnungen dürfen nicht beibehalten werden.
- `s3.upload` akzeptiert Ressourcenschlüssel, Inhalt und MIME-Typ, um statische Ressourcen hochzuladen. Bei Auslassung werden sie nur im lokalen Verzeichnis abgelegt.

### Navigation und Routing

`nav` definiert die Navigationselemente. Jedes Element enthält `key`, `href` und ein optionales `match`. `key` entspricht einem Überschlüssel, `href` ist der Ausgabe-Pfad der Zielseite und `match` wird verwendet, um zu bestimmen, ob das aktuelle Element hervorgehoben werden soll.

`route` definiert die Quelle und Ausgabe von Seiten. Die Felder jedes Elements sind wie folgt:

- `src`: Vorlage für die Quelldatei, unterstützt `{lang}`, `{name}` und `{path}`. Bei Auslassung wird davon ausgegangen, dass nur eine Ausgabe existiert.
- `out`: Vorlage für den Ausgabe-Pfad; dieselben Platzhalter wie in `src` können verwendet werden.
- `view`: Name der zu rendernden Ansicht, standardmäßig `doc`.
- `ignore`: Liste von Dateinamen oder relativen Pfaden, die ignoriert werden sollen.
- `rss`: Auf `true` gesetzt, wird der standardmäßige RSS-Feed hinzugefügt; alternativ kann ein Feedname angegeben werden.
- `back`: Gibt das Ziel zurück, einschließlich `out`, des Überschlüssels `label` und des `mode` (`all` oder `mob`).
- `href_base`, `dir_base` und `img_base`: Überschreiben die Basisadressen für Dokumentenlinks, das Inhaltsverzeichnis und Bilder.
- `ext_blank`: Überschreibt, ob externe Links in neuen Fenstern geöffnet werden.

Markdown-Seiten mit `publish: false` im Frontmatter werden übersprungen. Die Seiten werden nach ihrem Ausgabe-Pfad stabil sortiert; bei identischer Ausgabe wird nur die erste passende Quelle beibehalten.

## Öffentliche Dateien

Das Verzeichnis `public/` im Projektstamm entspricht dem Stammverzeichnis der Website. Während der Entwicklung werden die Dateien direkt von Rsbuild bereitgestellt; beim Erstellen von `page` und `s3` werden sie in das Stammverzeichnis der Website kopiert. Der Offline-Modus `app` enthält diese Dateien nicht.

- Das Website-Icon wird standardmäßig aus `site/logo.svg` gelesen; mit `favicon.src` kann ein relativer Pfad zur Konfigurationsdatei der Website angegeben werden. Beim Erstellen wird die Quelldatei unverändert als `public/favicon.svg` kopiert, und es werden `favicon.ico`, PNG-Dateien sowie eine Anwendungsmannifest-Datei generiert. Der Browser lädt das Tab-Icon von `/favicon.ico`.
- Der Entwicklungsserver überwacht die Quelldatei des Icons. Nach dem Speichern wird das Icon automatisch neu generiert und die Seite zum Aktualisieren benachrichtigt. Sollte das SVG vorübergehend nicht geparst werden können, bleibt die vorherige Version des Icons erhalten; nach der Korrektur wird die Aktualisierung fortgesetzt.
- Das Anwendungsmannifest stellt sowohl für 192 als auch für 512 Pixel transparente sowie zuschneidbare Icons bereit. Für zuschneidbare Icons und Apple-Touch-Icons wird `favicon.bg` als Hintergrundfarbe verwendet. `favicon.pad` bezeichnet den einseitigen Abstand auf einer 64-Einheiten-Leinwand und beträgt standardmäßig 12. Für zuschneidbare Icons muss mindestens 14 Abstand eingeplant werden, damit die Ecken des quadratischen Motivs innerhalb des [kreisförmigen Sicherheitsbereichs](https://www.w3.org/TR/appmanifest/#icon-masks) liegen.
- Die Quelldatei des Icons, die Website-Konfiguration und manuell gepflegte öffentliche Dateien sollten committet werden. Die automatisch unter `public/` generierten Icons und das Anwendungsmannifest müssen nicht committet werden; die Dateinamen sind in der `.gitignore` im Projektstamm aufgeführt.
- Beim ersten Start wird eine fehlende `robots.txt` erstellt; nachfolgende manuelle Änderungen bleiben erhalten. Bei einer Änderung der Domäne muss die darin enthaltene Sitemap-Adresse entsprechend aktualisiert werden.
- Verifikationsdateien für die Domäne können in `public/` abgelegt werden. Sitemaps und RSS-Feeds werden automatisch auf Basis der Routen generiert und müssen nicht manuell gepflegt werden.

## Hilfsmethoden für den Export

Beim Import nach Pfad werden zusätzlich folgende Hilfs-Interfaces für den Build bereitgestellt:

- `confLoad(options)` aus `@webc.site/site/conf.js`: Die Parameter umfassen `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `ext`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless` und `importmap`. Rückgegeben wird die normalisierte Website-Konfiguration.
- `@webc.site/site/dev.js` exportiert standardmäßig die Funktion zum Starten des Entwicklungsservers. Die Parameter umfassen `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `ext`, `cache_dir`, `port` und `host`.
- `routeScan(conf)` aus `@webc.site/site/route.js`: Gibt `{ comp_li, lang_li, page_li }` zurück.
- `publicCopy({ public_dir, out_dir, worker_file })` aus `@webc.site/site/public.js` kopiert öffentliche Dateien und erstellt einen Service Worker; `faviconWatch(conf, cache_dir, reload)` überwacht die Quelldatei des Icons.
- `historyRead(csv_path)` aus `@webc.site/site/history.js` liest die Seitenhistorie; `historySync(csv_path, item_li, cwd, now_iso?)` führt die Historie zusammen und schreibt sie.
- Das [Kommandozeilen-Tool](https://www.npmjs.com/package/@webc.site/cli) ist bereits für Callbacks zur Übersetzung und Komponentenveröffentlichung konfiguriert.
