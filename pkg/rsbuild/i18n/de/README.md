# @webc.site/rsbuild

Ein Kompilierungs-Plugin, Stilkontroll-Modul und gemeinsamer Boot-Code-Generator für WebC, basierend auf [Rsbuild](https://rsbuild.dev/).

Verantwortlich für die Einbindung der Stylus-Kompilierung und die Überprüfung von Stilkonsistenz zwischen Komponenten, die Umwandlung von `$i18n`-Makros an den Grenzen von Komponenten/Demos, die Bereitstellung von Sprachpaketen bei Bedarf in der Entwicklungsumgebung sowie ein SSE-Hot-Refresh-Interface; generiert außerdem Laufzeitpfadzuordnungen und Boot-Code.

## Verwendung

Beispiel aus [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Konfiguration mit WebC-Stylus- und $i18n-Kompilierungsplugin generieren
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Validiert Komponenten-Stilregeln (Cross-Component-@import in _.styl ist verboten)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## API

### rsbuildConf

`rsbuildConf(opts = {})` erstellt ein vollständiges Rsbuild-Konfigurationsobjekt:

- `cwd`: Projektstammverzeichnis, standardmäßig `process.cwd()`.
- `entry`: Rsbuild-Einstiegsobjekt, z. B. `{ index: './ui/Demo/demo/_.js' }`.
- `out_dir`: Ausgabeverzeichnis, relativ zu `cwd`, standardmäßig `'dist'`.
- `html_template`: Pfad zur Seitenvorlage, nur wirksam, wenn das HTML-Plugin nicht deaktiviert ist.
- `asset_prefix`: Präfix für Ressourcen-URLs; bei Weglassen wird der Standardwert von Rsbuild verwendet.
- `clean_dist`: Gibt an, ob das Ausgabeverzeichnis vor dem Build bereinigt wird; standardmäßig im Produktionsmodus aktiviert.
- `flat_hash`: Bei `true` werden Ressourcen flach in die Wurzel des Ausgabeverzeichnisses kopiert, mit 12-stelligem Inhalts-Hash und der durch `flat_ext_li` festgelegten Endung. Dieser Modus wird für Demo-Vorschauen und Website-Builds verwendet.
- `single_bundle`: Bei `true` werden asynchrone Code-Blöcke und Inline-Styles deaktiviert sowie Bilder und andere Ressourcen in Data-URLs umgewandelt, sodass ein einzelnes Offline-Paket entsteht.
- `imports`: Zuordnung externer Abhängigkeiten. Schlüssel sind Modulnamen oder Präfixe mit abschließendem `/`. Entsprechende Imports bleiben als native ESM-External-Imports erhalten.
- `flat_ext_li`: Endungsliste `[js, css, font, svg, png]` im `flat_hash`-Modus, standardmäßig `['.js', '.css', '.woff2', '.svg', '.png']`.
- `from_lang`: Quellensprache, standardmäßig `zh`.
- `is_prod`: Gibt an, ob der Produktionsmodus aktiviert ist, standardmäßig `false`. Nach Aktivierung wird `mode: 'production'` gesetzt und an die Plugins übergeben.
- `manifest` und `demo_manifest`: Sprachpaket-Manifeste für den Produktionsmodus, zur Generierung von `i18nReg` und `i18nDemo`.
- `define`: Tabelle für die Konstantenersetzung zur Kompilierzeit.
- `disable_html`: Schaltet das HTML-Plugin ab, wenn auf `true` gesetzt.
- `emit_manifest`: Generiert die Rsbuild-Manifestdatei, wenn auf `true` gesetzt.
- `onI18n`: Callback für Wörterbuchaktualisierungen `onI18n(comp_key)`. Bei Auslassung erfolgt die Aktualisierung per SSE-Broadcast.
- `extra_plugins`: Liste von Rsbuild-Plugins, die nach den WebC-Plugins angehängt werden.
- `extra_alias`: Pfad-Aliase, die nach den Runtime-Aliasen angehängt werden und eingebautige Zuordungen überschreiben können.

Die Konfiguration verwendet fest die `web`-Umgebung; beim Überwachen werden `.git`, `node_modules` sowie `i18n`-Verzeichnisse auf beliebiger Ebene ignoriert.

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest, onI18n })` wird aus dem Standard-Exportpunkt exportiert. Alle Felder sind optional: `cwd` Standardwert `process.cwd()`, `from_lang` Standardwert `zh`, `is_prod` Standardwert `false`, Manifeste Standardwert leeres Objekt.

Der Präfix für Entwicklungsanfragen `DEV_I18N_PREFIX` und der Ereignisstrom-Pfad `I18N_WATCH_PATH` werden aus `@webc.site/rsbuild/const.js` exportiert, entsprechend `/_i18n/` und `/_i18n_watch`. Das Plugin-Verhalten umfasst:

- Vor der Konvertierung von `.styl` wird `stylCheck` ausgeführt, anschließend erfolgt die Kompilierung über `@1-/stylus`.
- Kompiliert `.pug`-Vorlagen zu DOM-Aktualisierungsmodulen auf der Browserseite.
- Über `i18nFile` aus `@webc.site/compile` werden Module konvertiert, die die `$i18n`-Makro importieren. Dabei wird das nächstgelegene `i18n/<from_lang>/_.nt` nach oben gesucht und an der `demo/`-Verzeichnispforte automatisch abgeschnitten, damit Demo-Dateien keine Begriffe der Komponente selbst fehlerhaft verwenden.
- Im Produktionsmodus werden die Begriffe des Hauptpakets über `manifest` zu `i18nReg` kompiliert; die des Demo-Pakets über `demo_manifest` zu `i18nDemo`.
- Der Entwicklungsserver stellt die On-Demand-Kompilierungsschnittstelle `/_i18n/<comp_key>/<lang>.js` und den SSE-Push `/_i18n_watch` bereit. Nach Erkennen von Änderungen an `.nt`-Dateien wird `onI18n(comp_key)` aufgerufen; bei Auslassung erfolgt ein Broadcast an die SSE-Clients.

### boot und runtimeMapBuild

Import aus `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`: Löst die tatsächlichen Pfade von `@webc.site/rsbuild/css.js` und `@webc.site/pugc/rt.js` auf und gibt `{ alias, dl_map }` zurück. `alias` dient Rsbuild zur Auflösung von Runtime-Imports; `dl_map` bildet Modulnamen auf `[Downloaddateiname, absoluter Pfad]` ab.
- `i18nBootCode(opts)`: Erzeugt eine Zeichenkette mit Code für die Sprachinitialisierung. `opts` unterstützt die folgenden Felder:
  - `ui_root`: Komponentenverzeichnis, das zur Lokalisierung von `ui/$i18n/_.js` dient.
  - `lang_li`: Liste der verfügbaren Sprachen.
  - `from_lang`: Quellsprache, standardmäßig eine leere Zeichenkette.
  - `lang_expr`: Zeichenkette eines Ausdrucks, der als initiale Sprache übergeben wird; bei Weglassen erfolgt die Ermittlung zur Laufzeit.
  - `lang_hash_li`: Liste der Hashes der Sprachpakete der gesamten Website; bei Übergabe wird `setPacks(lang_base, lang_hash_li)` erzeugt.
  - `lang_base`: Präfix der Sprachpakete, standardmäßig `'/'`.
  - `dev_watch`: Bei Einstellung auf `true` wird `devWatch` aus `$i18n/dev.js` importiert und mit dem Hot-Reload-Ereignisstrom verbunden.

### stylCheck und stylCompile

Import aus `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: Prüft alle Dateien mit der Endung `/_.styl` auf das Vorkommen von `@import`-Regeln; werden komponentenübergreifende Referenzen gefunden, wird ein strukturierter Fehler `[10, message]` ausgelöst und ein Hinweis auf den Import in `_.js` gegeben.
- `stylCompile(code, file_path)`: Führt zunächst `stylCheck` aus und kompiliert anschließend über `@1-/stylus` zu einer CSS-Zeichenkette, die die native Verschachtelung beibehält. Dieser Einstiegspunkt wird gemeinsam für Entwicklungsvorschau, Website-Build und Komponentenverteilung verwendet.

### Stilinjektion und Ereignisstrom

- `css(txt, root = globalThis.document)`: Importiert aus `@webc.site/rsbuild/css.js`. Fügt den Stiltext in das angegebene Dokument oder Shadow Root ein, dedupliziert nach Container und gibt das eingefügte `CSSStyleSheet`- bzw. `<style>`-Element zurück; bei Duplikat oder ungültiger Eingabe wird `null` zurückgegeben.
- `cssLoad(url, doc = globalThis.document)`: Fügt dem Dokument einen auf `url` zeigenden Stylesheet-Link ein, dedupliziert nach Adresse und gibt das `<link>`-Element oder `null` zurück.
- `sseHub()`: Importiert aus `@webc.site/rsbuild/sse.js`, gibt `{ serve, broadcast, close }` zurück. `serve(req, res)` übernimmt die SSE-Antwort, `broadcast(data = 'reload')` sendet eine Nachricht an alle Clients, und `close()` beendet die Verbindung und leert alle Clients.
