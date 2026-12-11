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

`rsbuildConf(opts)` erzeugt ein vollständiges Rsbuild-Konfigurationsobjekt:

- Allgemeine Optionen: `cwd`, `entry`, `out_dir` (Standard `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- Ausgabe- und Seitenoptionen: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })`, der Event-Stream-Pfad `I18N_WATCH_PATH` (`'/_i18n_watch'`) sowie die Hilfsfunktionen `compDirFind` und `devLangLoad` werden aus dem Standard-Entry-Point exportiert:

- Führt `stylCheck` vor der Transformation von `.styl` aus
- Beim Umwandeln von `.js`-Modulen mit `$i18n` wird der nächstgelegene `i18n/<from_lang>/_.nt` nach oben gesucht (und an der Grenze des `demo/`-Verzeichnisses automatisch abgeschnitten, um ein versehentliches Überschreiben von Komponentenbegriffen durch Demodateien zu verhindern)
- Im Produktionsmodus werden die Begriffe des Hauptpakets über `manifest` zu `i18nReg` kompiliert, die des Demopakets über `demo_manifest` zu `i18nComp`; der Entwicklungsserver enthält ein internes bedarfsgesteuertes Kompilierungs-Interface unter `/_i18n/<comp_key>/<lang>.js` sowie einen SSE-Push-Mechanismus zur Überwachung von `.nt`-Dateien

### boot und runtimeMapBuild

Import aus `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`：Analysiert die tatsächlichen Pfade von `@webc.site/i18n` und dem integrierten CSS-Injektor und gibt synchron die Rsbuild-`alias`-Einstellungen sowie den für den `dl`-Build verwendeten `dl_map` zurück.
- `i18nBootCode(opts)`: Generiert den gemeinsamen `langConf` sowie den Entwicklungs-Overwatch-Boot-Code für `/_i18n_watch`

### stylCheck und stylCompile

Import aus `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: prüft, ob in allen Dateien, die auf `/_.styl` enden, `@import`-Regeln vorkommen; bei einem Cross-Component-Import wird ein strukturierter Fehler geworfen und darauf hingewiesen, stattdessen in `_.js` zu importieren
- `stylCompile(code, file_path, compress = false)`: führt zunächst `stylCheck` aus und kompiliert anschließend mit [Stylus](https://stylus-lang.com/) in eine reine CSS-String
