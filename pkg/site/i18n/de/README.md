# Schnittstelle zum Erstellen von Websites

Erstellen Sie aus Markdown-Dokumenten und Komponenten-Demos mehrsprachige statische Websites oder Offline-Apps. Die Online-Website stellt vorgerenderte Seiten, interaktive Komponenten mit On-Demand-Loading, einen modelllesbaren Dokumentindex und komprimierte Sitemaps bereit.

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
- `setUiDir(dir)` legt das Komponentenverzeichnis fest, Standard ist `ui`.
- `setFromLang(lang)` legt die Ausgangssprache fest. Wird keine angegeben, wird `from` oder `zh` aus der Konfiguration verwendet.
- `setMode(mode)` wählt `page`, `app` oder `s3`, standardmäßig `page`.
- `setOut(dir)` legt das Ausgabe-Stammverzeichnis für `page` und `app` fest. Während des Builds wird in ein temporäres Verzeichnis auf derselben Ebene geschrieben; erst wenn Seiten, Ressourcen und Komponentenpakete vollständig erstellt sind, wird `<out>/<mode>` ersetzt. Das Verzeichnis für eigenständige Ressourcen wird gemeinsam umgestellt; bei einem Fehlschlag erfolgt ein Rollback. Im S3-Modus wird das Ausgabeverzeichnis weder erstellt noch bereinigt.
- `setCacheDir(dir)` legt das Stammverzeichnis für den Cache fest, standardmäßig `.cache/webc-site`.
- `setImportmap(enable = true)` steuert, ob die Importzuordnungen aus der Konfiguration verwendet werden, standardmäßig aktiviert.
- `setExtensionless(enable)` steuert, ob Suffixe statischer Ressourcen weggelassen werden. Wird keine Angabe gemacht, wird der Wert aus der Konfiguration verwendet; bei `s3` sind Suffixe standardmäßig weggelassen.
- `setTran(enable)` steuert, ob vor dem Build der Übersetzungs-Callback aufgerufen wird. Der S3-Modus überspringt die Übersetzung standardmäßig; die anderen Modi lesen `tran` aus der Konfiguration.
- `setWriteHistory(enable = true)` steuert, ob die Seitenhistorie geschrieben wird. Im S3-Modus ist die Historie stets schreibgeschützt.

### Statische Ressourcen

- `setCdnOut(dir)` legt das Ausgabeverzeichnis für Ressourcen beim lokalen Build fest.
- `setCdnPrefix(prefix)` legt das Präfix für Ressourcenadressen fest und ergänzt am Ende einen Schrägstrich.
- `setSuffix(suffix)` legt ein einheitliches Suffix fest. `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` und `setBinSuffix` überschreiben die entsprechenden Ressourcentypen separat.
- `setEmit(emit)` ermöglicht eine benutzerdefinierte Speicherung statischer Ressourcen. Der Callback erhält `(buf, kind, ext, hash)` und gibt den Ressourcenschlüssel zurück. Markdown-Schlüssel müssen die Endung `.md` behalten.
- `setS3Hooks(false)` überlässt den externen Publizierer die beiden Objektgruppen und überspringt die in der Konfiguration definierten Publish-Callbacks.
- `setConcurrency(n = 16)` begrenzt die Parallelität der Write-Callbacks für benutzerdefinierte Ressourcen. Die eingebauten Schreibvorgänge in den Speicher und auf die Festplatte werden direkt ausgeführt.

### Vorschau und Callbacks

- `setPreview(enable)` startet nach dem Erstellen einen lokalen Vorschau-Server.
- `setHost(host)` und `setPort(port)` legen die Adresse und den Port für die Vorschau fest. Werden keine Angaben gemacht, werden `preview.host` und `preview.port` aus der Konfiguration verwendet.
- `setTranslate(translate)` registriert eine Übersetzungsfunktion. Bei aktivierter Übersetzung wird vor dem Erstellen `translate(conf)` aufgerufen.
- `setPublish(publish)` registriert die Komponenten-Veröffentlichungsfunktion. Nur wenn `page` die Komponentenansicht aktiviert hat und offizielle Komponenten vorhanden sind, wird `publish(conf, comp_li, version, dict_map)` aufgerufen. Schreiben Sie die Daten in `conf.out_dir` der aktuellen Aufgabe. `dict_map` stellt je Komponentenverzeichnis das bereits aufgelöste Wörterbuch bereit.

## Externe Veröffentlichung

Aus `@webc.site/site` wird `release` importiert. Mit `const [url, compile] = release(cwd)` wird die Seiten-URL gelesen; nach dem Abgleich der Ressourcendomain wird `await compile(cdn_prefix, progress)` aufgerufen. Das optionale `progress` akzeptiert den Phasennamen und die Anzahl.

Beide Schritte verwenden dieselbe einmalige Leseoperation von `site.nt`. Der Builder gibt `[assets, pages, lang_li]` zurück; der Aufrufer ist für den Upload verantwortlich, und der Veröffentlichungs-Callback der Seite wird übersprungen.

## Erstellungsergebnisse

Routing, Demo und Wörterbuch teilen sich denselben Veröffentlichungsbereich. Die Präsentationsseite scannt formelle Komponenten und den Seiteneinstieg; die Business-Seite sammelt Komponenten ausschließlich über Seitenreferenzen. Direkte oder indirekte Referenzen auf Entwürfe führen zur Meldung der Abhängigkeitskette. Serverseitiges Rendering und die Komponentendistribution verwenden dieselben Wörterbücher. Der Produktions-Build übergibt den Einstiegs-Quellcode direkt an den Packager und liest Skripte und Styles aus dem Abhängigkeitsgraphen des Einstiegs. Nur der Entwicklungsservice und `webc gen` schreiben in `site/.gen`.

`page` und `s3` teilen sich den Erzeugungsprozess für Icons, statische Dateien und Service-Thread-Skripte. Statische Dateien werden zusammen mit den in der Konfiguration definierten Styles geprüft; symbolische Links auf Entwurfsressourcen unterbrechen den Build. Der Disk-Build kopiert normale statische Dateien direkt, und die erzeugten Icons werden nur ins Ausgabeverzeichnis geschrieben. Das Komponentenpaket von `page` verwendet die im Speicher befindliche Download-Liste und die Dateien direkt. Normale Business-Seiten erzeugen weder ein Komponentenverzeichnis noch einen Demo-Einstieg. `app` serialisiert die Seitendaten pro Sprache und schreibt sie nach Abschluss des Packens als Parameter in das Offline-Skript, damit der Packager die Seitendaten der gesamten Seite nicht analysieren muss.

`await job.build()` gibt eine Zusammenfassung der aktuellen Erstellung zurück:

- `mode`: aktueller Erstellungsmodus.
- `page` und `app` geben `out_dir` und `cdn_out_dir` zurück.
- Der S3-Modus gibt `s3: [assets, pages]` zurück. Beide entsprechen jeweils einer eigenständigen Ressourcendomain bzw. der Hauptseite und werden als Objekt-Schlüssel im Format `[Buffer, MIME-Typ, vollständige Prüfsumme?]` gespeichert. Der integrierte Ressourcenschreiber stellt die vollständige Prüfsumme für die Wiederverwendung durch den Publisher bereit; für Seiten und benutzerdefinierte Schreibergebnisse berechnet der Publisher die Prüfsumme selbst. Der Schlüssel der Startseite lautet `index.html`; Sprach-Startseiten und Dokumentations-Schlüssel haben die Form `zh` bzw. `zh/doc/dev` und den Typ `text/html; charset=utf-8`.
- `comp_li`: Liste der an der Erstellung beteiligten Komponentennamen.
- `lang_li`: Die Liste der Sprachen dieser Website, sortiert nach der Reihenfolge im Sprachmenü.
- `route_li`: Liste der Ausgabepfade der Seiten, ohne Sprachpräfix.
- `lang_hash_li`: Liste der Ressourcen-Hashes für jede Sprache in der Form `[i18n_hash, data_hash]`.
- `cdn_prefix` ist das gemeinsame Ressourcen-Adresspräfix für Skripte, Daten, Wörterbücher und Schriftarten.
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

lang:
  default: en
  order:
    - en
    - zh
out: dist/site
tran: false
li:
  github: https://github.com/anydb-run/webc
  atomgit: https://atomgit.com/anydb/webc

doc_comp:
  - Code
  - H1
  - Md
  - O

preview:
  host: 127.0.0.1
  port: 4173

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
  bg: #ffffff
  pad: 12
  name: WebC
  short_name: WebC
  theme: #db191f
```

- `url` ist die Basisadresse der Website; `name` und `author` werden für Metainformationen der Seiten verwendet.
- `from` legt die Quellsprache fest. Der Builder erkennt Seiten aus dem Verzeichnis dieser Sprache, liest den Veröffentlichungsstatus und erfasst die Änderungszeit des Originals.
- `lang.default` gibt die Sprache an, die verwendet wird, wenn für den Besucher keine passende Sprache erkannt wird. Der Standardwert lautet `en`; die Sprache muss in der Stitensprachenliste aufgeführt sein. Beim Aufruf von Seiten ohne Sprachpräfix wird zunächst die gespeicherte Auswahl geprüft, dann die Browsersprache und schließlich `lang.default` herangezogen.
- `lang.order` definiert die Reihenfolge der an die Spitze gesetzten Sprachen. Im obigen Beispiel werden Englisch und Einfaches Chinesisch an die Spitze gesetzt. Dieselbe Sprache kann nur einmal zugeordnet werden; nicht aktivierte Sprachen werden übersprungen.
- Die übrigen Sprachen folgen der eingebauten Reihenfolge; benutzerdefinierte Sprachen werden am Ende nach Code angeordnet. Wird `lang.order` weggelassen, übernehmen alle Sprachen die eingebaute Reihenfolge. Der Builder erzeugt die sortierte `LANG_LI` direkt; die Sortierung ändert `lang.default` nicht.
- `out` legt das Ausgabestammverzeichnis fest.
- `li` Konfiguriert externe Links in der oberen Leiste in der angegebenen Reihenfolge. Die Schlüsselnamen beginnen mit einem Kleinbuchstaben und können Kleinbuchstaben, Zahlen, Bindestriche und Unterstriche enthalten. Sie entsprechen den Icon-Klassennamen von [LinkMenu](https://webc.site/zh/ui/LinkMenu). Der Wert ist eine vollständige HTTP- oder HTTPS-Adresse. Bei leerem Wert wird der Eintrag ausgeblendet; gibt es nur einen Eintrag, wird der Link direkt geöffnet.
- Vorlagen, Wörterbücher, Einstiegspunkte und Verlauf befinden sich im Verzeichnis der Website unter `pug/`, `i18n/`, `entry/` bzw. `history.csv`.
- `doc_comp` legt die für Markdown-Dokumente verwendeten Komponenten fest, standardmäßig `Code`, `H1`, `Md` und `O`.
- `css` ist eine Liste globaler Stylesheets; im Modus `app` wird sie ignoriert.
- `math.font` ist ein Stylesheet für Schriftarten, das beim Laden von Seiten mit Formeln verwendet wird; `md` steuert die Basisadressen für Dokumentenlinks, das Inhaltsverzeichnis und Bilder sowie das Verhalten von externen Links in neuen Fenstern.
- `favicon` steuert die Quelldatei, den Hintergrund, die Abstände, den Namen und die Hauptfarbe des Website-Icons; im `app`-Modus wird kein Icon generiert.
- `preview.host` und `preview.port` sind die Standardwerte für den Vorschau-Dienst.
- Standardmäßig wird die 404-Seite mit dem eingebauten `pug/404.pug` und `view/http404.js` gerendert. Beide Dateien können lokal in `site/pug/404.pug` bzw. `site/view/http404.js` überschrieben werden. In `site.nt` kann `not_found: false` gesetzt werden, um die Funktion zu deaktivieren.

### Zielkonfiguration und Veröffentlichung

Die Abschnitte `page`, `app` und `s3` überschreiben jeweils die Konfiguration des betreffenden Modus. `publish.js` im Site-Verzeichnis exportiert standardmäßig ein `{ page, app, s3 }`-Objekt, das in die jeweilige Zielkonfiguration gemergt wird.

- `prefix` legt das Präfix für die Adressen statischer Ressourcen fest; `page` verwendet standardmäßig `/a/`, während `s3` auf eine Adresse außerhalb des Ursprungs der Website gesetzt werden muss.
- `cdn_out` legt das lokale Ressourcenverzeichnis fest und wird nur bei lokaler Ausgabe verwendet. `suffix` legt die Ressourcenerweiterung fest. Markdown behält stets die Endung `.md`.
- `extensionless` steuert, ob Ressourcensuffixe weggelassen werden.
- `importmap` legt die Zuordnung externer Abhängigkeiten fest. Sowohl Namen als auch Adressen müssen entweder mit `/` enden oder gar nicht mit `/` enden. Im `app`-Modus müssen alle Abhängigkeiten vorab gebündelt werden; Importzuordnungen dürfen nicht beibehalten werden.
- In `publish.js` wird `s3.publish(assets, pages)` konfiguriert. Der Builder sammelt das vollständige Manifest im Speicher und wartet auf den Abschluss des Publish-Callbacks. Beide Objektgruppen verwenden Pfade als Schlüssel und `[Buffer, MIME-Typ]` als Wert. Ohne konfigurierten Callback wird nur gebaut.
- S3 erzeugt HTML pro Sprache und komprimiert diesen. Mehrsprachige Links werden in die Sitemap geschrieben.
- Die Startbildgrafik wird in [wait.svg](../../src/svg/wait.svg) verwaltet. Beim Bauen wird nur eine SVG inline eingebettet; `.W:before` und `.W:after` teilen sich dieselbe `data:`-Adresse, sodass keine zusätzlichen Bildanfragen erforderlich sind. Zwei konzentrische Ringe rotieren mit unterschiedlichen Geschwindigkeiten und verleihen dem inneren Rand einen fließenden Eindruck. Änderungen an der Grafik wirken sich auf alle HTML-Dateien aus, die sie verwenden.
- Der fixe Einstiegspunkt `/B.js` registriert zunächst die Import-Maps und lädt anschließend Stil- und Modulskripte parallel. Nach Abschluss aller Requests wird die `W`-Klasse von `body` entfernt. Ist die Systemeinstellung auf reduzierte Bewegung gesetzt, bleibt die Grafik statisch; bei deaktivierten Skripten wird der statische Textinhalt direkt angezeigt.
- Beim Veröffentlichen den `Content-Type` je nach Objekttyp festlegen. Zuerst die Ressourcen mit Hash hochladen. Beim ersten Einbinden zuerst `B.js` schreiben, dann die regulären Seiten und die Startseite. Bei nachfolgenden Veröffentlichungen `B.js` nach der Startseite umschalten. Für `/B.js` `Cache-Control: no-store` festlegen und sicherstellen, dass CDN und Service Worker den Cache umgehen.
- `webc site s3 --preview` stellt Seiten und statische Ressourcen direkt aus dem Speicher bereit und überspringt die Publish-Callbacks. Mit Ausnahme des Wurzelpfads werden Adressen mit abschließendem Schrägstrich per 301 auf die Version ohne Endstrich umgeleitet; die Abfrageparameter bleiben erhalten.

### Navigation und Routing

Bei interner Navigation wird anhand der Route die benötigte Seitenleiste bestimmt; Hauptinhalt und Seitenleiste werden parallel geladen. Für dieselbe Adresse teilen sich Seitenleiste und Suche die laufende Anfrage, die erst abgebrochen wird, wenn der letzte Leseprozess abgeschlossen ist. Offline-Anwendungen laden die eingebetteten Daten direkt.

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

Seiten werden nach dem Ausgabepfad stabil sortiert; für dieselbe Ausgabe wird nur die erste passende Quelle beibehalten.

- Bei der Veröffentlichung führt `publish: false` im Quelltext-Header dazu, dass die entsprechende Route, die Komponenten, das Wörterbuch und der mehrsprachige Index ausgeschlossen werden. Referenziert eine öffentliche Komponente oder deren Demo direkt oder indirekt einen Entwurf, listet der Build die Abhängigkeitskette auf und bricht ab.
- Weist eine veröffentlichte Seite eine fehlende oder leere Übersetzung auf, oder ist diese separat als Entwurf markiert, fasst der Build die Fehler zusammen und behält das bereits veröffentlichte Verzeichnis bei. Auch fehlende Wörterbucheinträge verhindern die Veröffentlichung.
- Entwicklungsmodus (`webc dev`): Seiten und Komponenten mit der Kennzeichnung `publish: false` werden weiterhin mit Kurzfassung, Haupttext und Demo angezeigt und tragen auf Karte und Titel das Label „Nicht veröffentlicht", erscheinen jedoch nicht in `llms.txt`, `sitemap.xml` und im RSS-Feed. Fehlende Übersetzungen beeinträchtigen die Anzeige bereits vorhandener Sprachen nicht; der Aufruf nicht übersetzter Dokument- oder Blog-Sprachpfade liefert einen 404-Fehler.

## Mehrsprachiger Index

In `site.nt` `url` auf die vollständige Adresse des offiziellen Sites setzen, z. B. `https://webc.site`. Beide `page` und `s3` veröffentlichen den Sprachindex und die Sitemap auf der Hauptseite. Der Entwicklungsserver nutzt die Pfade von `page`. Die Offline-App gibt nur `index.html` und `app.js` aus.

- `/llms.txt` listet die Indexeinträge nach Sprache auf; die Standard-Zugriffssprache steht an erster Stelle.
- `/zh/llms.txt` gruppiert nach Dokumenten, Blog und Komponenten und listet Titel, Kurzbeschreibung und Markdown-Adresse auf. Für andere Sprachen wird `zh` durch den jeweiligen Sprachcode ersetzt.
- `/sitemap.xml` ist der Gesamtindex für Suchmaschinen. Jede Sprache beginnt mit einer Datei wie `/zh/sitemap.xml.gz`; werden 50.000 URLs oder 50 MiB nach Entpacken überschritten, werden Teildateien wie `sitemap-2.xml.gz` erzeugt. Beim Deployment werden die gzip-Dateien unverändert bereitgestellt, um eine Doppelkompression zu vermeiden.
- Jeder Sitemap-Eintrag enthält nur die kanonische Web-URL, listet die verfügbaren Übersetzungen und verweist `x-default` auf `lang.default`. Verfügt die Quellversion über einen Verlauf, wird `lastmod` geschrieben. Übersetzungen ohne eigenständige Änderungsverzeichnung lassen das Feld weg.

### Markdown-Inhalt

Nur Seiten mit Quelldatei exportieren den Inhalt. Beim Build werden die Kopf-Metadaten entfernt; Datei- und Bildpfade aus dem Repository nutzen die Basisadresse von `md`.

- `page` stellt Dateien wie `/zh/index.md`, `/zh/doc/dev.md` direkt bereit. Die Inhalte können über diese Pfade miteinander verlinkt werden.
- Im S3-Modus wird der Inhalt in der Ressourcenmenge abgelegt, mit dem Schlüssel `<hash>.md` und dem Typ `text/markdown; charset=utf-8`. Der Builder bestimmt zunächst die Adressen des Inhalts und erzeugt anschließend die darauf verweisenden Seiten und Indexdateien.
- Im `s3`-Modus verweisen die Dokumenten-Links im Inhalt auf die Webseite der jeweiligen Sprache, um gegenseitige Abhängigkeiten der Dateinamen zwischen zwei Dokumenten zu vermeiden. Die Webseite stellt die Markdown-Adresse der aktuellen Version bereit.

Die Erstansicht und nachfolgende Navigationen teilen sich die Modul-Ladeaufgaben nach Ansichtsnummer. Beim Artikelwechsel wird bereits geladener Ansichtscode wiederverwendet; Seiteninhalte und Mount-Zustand werden weiterhin von der aktuellen Seite verwaltet. Nach einem Ladefehler werden die Module bei der nächsten Navigation erneut angefordert.

Websites verweisen über `rel="describedby"` auf den Sprachindex und über `rel="alternate" type="text/markdown"` auf den Fließtext. Beim Wechsel von Seite oder Sprache werden kanonische URL, Sprachwechsels, Share-Teaser und strukturierte Daten synchron aktualisiert. 404-Seiten werden mit `noindex` markiert.

Formate: [llms.txt-Vorschlag](https://llmstxt.org/), [Sitemaps-Protokoll](https://www.sitemaps.org/protocol.html) und [Google-Leitfaden für mehrsprachige Websites](https://developers.google.com/search/docs/specialty/international/localized-versions).

## Öffentliche Dateien

Das Verzeichnis `public/` im Projektstamm entspricht dem Stammverzeichnis der Website. Während der Entwicklung stellt Rsbuild die Dateien bereit; `page` kopiert sie in das Ausgabeverzeichnis, während der S3-Modus sie in die Objektsammlung der Hauptwebsite einliest. Offline-Apps enthalten diese Dateien nicht.

- Das Website-Symbol wird aus `logo.svg` im Website-Verzeichnis gelesen. Der lokale Build kopiert die Quelldatei als `public/favicon.svg`. Der S3-Modus erzeugt im Speicher ein gleichnamiges Objekt. Beide Modi erzeugen außerdem `favicon.ico`, eine PNG-Datei und die App-Manifestdatei. Der Browser lädt das Tab-Symbol von `/favicon.ico`.
- Beim Scannen der Routen liest der Entwicklungsserver nur den Quelltext. Übersetzungen der jeweiligen Sprache werden erst beim Aufruf einer Seite, eines Verzeichnisses oder des Index geladen. Übersetzungen und Ergebnisse fehlender Übersetzungen werden bis zum nächsten Scan zwischengespeichert. Vor der Veröffentlichung werden die Übersetzungen aller Seiten dennoch überprüft.
- Der Entwicklungsserver fasst Speicherungen aus den Verzeichnissen für Website, Komponenten und Erweiterungen, die innerhalb kurzer Zeit getätigt wurden, zu einem einzelnen Scan zusammen. Der Scan wird sequenziell ausgeführt; nach erfolgreichem Abschluss erfolgt der Routenwechsel. Bei Konfigurationsfehlern bleibt die bestehende Seite erhalten – nach der Korrektur genügt ein erneutes Speichern, um den Vorgang zu wiederholen.
- Der Entwicklungsserver überwacht die Quelldatei des Icons. Nach dem Speichern wird das Icon automatisch neu generiert und die Seite zum Aktualisieren benachrichtigt. Sollte das SVG vorübergehend nicht geparst werden können, bleibt die vorherige Version des Icons erhalten; nach der Korrektur wird die Aktualisierung fortgesetzt.
- Das Anwendungsmannifest stellt sowohl für 192 als auch für 512 Pixel transparente sowie zuschneidbare Icons bereit. Für zuschneidbare Icons und Apple-Touch-Icons wird `favicon.bg` als Hintergrundfarbe verwendet. `favicon.pad` bezeichnet den einseitigen Abstand auf einer 64-Einheiten-Leinwand und beträgt standardmäßig 12. Für zuschneidbare Icons muss mindestens 14 Abstand eingeplant werden, damit die Ecken des quadratischen Motivs innerhalb des [kreisförmigen Sicherheitsbereichs](https://www.w3.org/TR/appmanifest/#icon-masks) liegen.
- Die Quelldatei des Icons, die Website-Konfiguration und manuell gepflegte öffentliche Dateien sollten committet werden. Die automatisch unter `public/` generierten Icons und das Anwendungsmannifest müssen nicht committet werden; die Dateinamen sind in der `.gitignore` im Projektstamm aufgeführt.
- Beim ersten Start wird eine fehlende `robots.txt` erstellt; nachfolgende manuelle Änderungen bleiben erhalten. Bei einer Änderung der Domäne muss die darin enthaltene Sitemap-Adresse entsprechend aktualisiert werden.
- Verifikationsdateien für die Domäne können in `public/` abgelegt werden. Sitemaps und RSS-Feeds werden automatisch auf Basis der Routen generiert und müssen nicht manuell gepflegt werden.

## Hilfsmethoden für den Export

Beim Import nach Pfad werden zusätzlich folgende Hilfs-Interfaces für den Build bereitgestellt:

- `confLoad(options)` in `@webc.site/site/conf.js`: Die Parameter umfassen `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless`, `importmap`. Rückgabe ist die normalisierte Website-Konfiguration.
- `@webc.site/site/dev.js` exportiert standardmäßig eine Funktion zum Starten des Entwicklungsservers; die Parameter umfassen `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `cache_dir`, `port`, `host`.
- `routeScan(conf)` in `@webc.site/site/route.js`: gibt `{ use_ui, dict_dir_li, lang_li, comp_li, page_li, doc_groups, doc_order }` zurück. Bei Seiten mit Quelldatei wird der Hauptinhalt über `page.source.text(lang)` geladen. An Stellen, die zuvor `text.get(lang)` aufgerufen haben, wird stattdessen diese Funktion aufgerufen; beim Prüfen, ob eine Übersetzung vorhanden ist, wird mit `undefined` verglichen.
- Das [Kommandozeilen-Tool](https://www.npmjs.com/package/@webc.site/cli) ist bereits für Callbacks zur Übersetzung und Komponentenveröffentlichung konfiguriert.
