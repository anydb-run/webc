# @webc.site/rsbuild

Ein Satz an [Rsbuild](https://rsbuild.dev/)-Plugins und Development-Server-Middleware, die die Web- und [Lynx](https://lynxjs.org/)-Build-Pipelines vereinheitlicht.

Übernimmt die Einbindung von Stylus-Kompilierung und Cross-Component-Style-Constraint-Prüfungen, die Echtzeit-Umformung des `$i18n`-Makros, die Bereitstellung von Entwicklungszeit-Sprachpaket-Request-Endpunkten mit Dateiänderungs-Hot-Reload sowie den Ressourcenindex-Endpunkt der Komponenten-Showcase-Site.

## Verwendung

Beispiel aus [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Erzeugt die Web-Rsbuild-Konfiguration mit Showcase-Entwicklungsmiddleware
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // Erzeugt die Lynx-Rsbuild-Konfiguration mit SSE-Reload-Channel
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// Validiert Komponenten-Stilregeln (Cross-Component-@import in _.styl ist verboten)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## API

### rsbuildConf

`await rsbuildConf(opts)` erzeugt das vollständige Rsbuild-Konfigurationsobjekt:

- Allgemeine Optionen: `cwd`, `target` (`'web'` oder `'lynx'`), `entry`, `out_dir` (Standard: `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Web-spezifische Optionen: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- Bei Auswahl von `target: 'lynx'` wird [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin) geladen, wobei `@webc.site/web`, `clip.js` und `scroll.js` automatisch zu den entsprechenden Implementierungen in [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) umgeleitet und die `all-in-one`-Bundle-Strategie konfiguriert werden

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` und der permanente Event-Stream-Pfad `I18N_WATCH_PATH` (`'/_i18n_watch'`) werden über den Default-Export bereitgestellt:

- Führt `stylCheck` vor der Transformation von `.styl` aus
- Beim Transformieren von `.js`-Modulen mit `$i18n` wird die Komponentendatei `i18n/<from_lang>/_.nt` nach oben lokalisiert und `i18nTransform` aufgerufen
- Der Development-Server enthält einen integrierten On-Demand-Kompilier-Endpunkt unter `/_i18n/<comp_key>/<lang>.js` sowie SSE-Push-Notifications bei `.nt`-Dateiänderungen

### stylCheck und stylCompile

Import aus `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: prüft, ob in allen Dateien, die auf `/_.styl` enden, `@import`-Regeln vorkommen; bei einem Cross-Component-Import wird ein strukturierter Fehler geworfen und darauf hingewiesen, stattdessen in `_.js` zu importieren
- `stylCompile(code, file_path, compress = false)`: führt zunächst `stylCheck` aus und kompiliert anschließend mit [Stylus](https://stylus-lang.com/) in eine reine CSS-String

### pluginLynxReload und lanIpFind

Import aus `@webc.site/rsbuild/lynxReload.js`:

- `pluginLynxReload()`: registriert den SSE-Endpunkt `RELOAD_PATH` (`'/_webc_reload'`) und sendet nach jeder fehlerfreien inkrementellen Lynx-Kompilierung `data: reload` an den Host-Client
- `lanIpFind()`: liefert die erste nicht-Loopback-IPv4-LAN-Adresse des lokalen Hosts zurück, damit mobile Geräte per QR-Code-Scan oder manuelle Eingabe eine Debug-Adresse verwenden können

### Showcase-Tools und -Plugins

Import aus `@webc.site/rsbuild/site.js`:

- `pluginSite({ cwd, ui_dir, from_lang })`: interceptiert im Showcase-Entwicklungsmodus `/ls/<lang>.json` und `/doc/<Comp>/<lang>.md` und liefert dynamisch die Komponentenliste und Dokumentation
- Hilfs-Exports: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`
