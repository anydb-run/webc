# @webc.site/rsbuild

Zestaw pluginów i middleware serwera deweloperskiego [Rsbuild](https://rsbuild.dev/) do jednolitego budowania dla dwóch platform: Web i [Lynx](https://lynxjs.org/).

Odpowiada za: montowanie kompilacji Stylusa i sprawdzanie ograniczeń stylów międzykomponentowych, bieżącą modyfikację makra `$i18n`, zapewnianie interfejsów żądań pakietów językowych w fazie deweloperskiej oraz hot reloadu po zmianach plików, a także interfejs indeksu zasobów witryny prezentacyjnej komponentów.

## Użycie

Przykład z [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Generuje konfigurację Web Rsbuild z middleware witryny prezentacyjnej w trybie deweloperskim
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // Generuje konfigurację Lynx Rsbuild z kanałem SSE do przeładowania
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// Waliduje reguły stylów komponentów (zakaz międzykomponentowego @import w _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## Interfejs

### rsbuildConf

`await rsbuildConf(opts)` generuje pełny obiekt konfiguracji Rsbuild:

- Opcje ogólnego użytku: `cwd`, `target` (`'web'` lub `'lynx'`), `entry`, `out_dir` (domyślnie `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Opcje własne Web: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- Przy wybraniu `target: 'lynx'` ładowany jest [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin), który automatycznie przekierowuje `@webc.site/web`, `clip.js` i `scroll.js` do odpowiadających implementacji w [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) i konfiguruje strategię splitu `all-in-one`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` oraz stała ścieżka strumienia zdarzeń `I18N_WATCH_PATH` (`'/_i18n_watch'`) są eksportowane z wejścia domyślnego:

- Przed konwersją `.styl` wykonuje `stylCheck`
- Przy konwersji modułu `.js` zawierającego `$i18n` odnajduje w górę hierarchii katalogów plik `i18n/<from_lang>/_.nt` komponentu i wywołuje `i18nTransform`
- Serwer deweloperski ma wbudowany interfejs kompilacji na żądanie `/_i18n/<comp_key>/<lang>.js` oraz push SSE do monitorowania plików `.nt`

### stylCheck i stylCompile

Import z `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: sprawdza, czy w plikach kończących się na `/_.styl` występuje reguła `@import`; przy wykryciu odniesienia międzykomponentowego rzuca strukturalny błąd i sugeruje import w `_.js`
- `stylCompile(code, file_path, compress = false)`: najpierw wykonuje `stylCheck`, a następnie kompiluje do czystego ciągu CSS za pomocą [Stylusa](https://stylus-lang.com/)

### pluginLynxReload i lanIpFind

Import z `@webc.site/rsbuild/lynxReload.js`:

- `pluginLynxReload()`: rejestruje endpoint SSE `RELOAD_PATH` (`'/_webc_reload'`), po każdej bezbłędnej kompilacji inkrementalnej Lynx wysyła do klienta hosta `data: reload`
- `lanIpFind()`: zwraca pierwszy adres LAN IPv4 inny niż pętlowy na lokalnej maszynie, do skanowania kodu QR lub wpisania adresu debugowania na urządzeniu mobilnym

### Narzędzia i pluginy witryny prezentacyjnej

Import z `@webc.site/rsbuild/site.js`:

- `pluginSite({ cwd, ui_dir, from_lang })`: w trybie deweloperskim witryny prezentacyjnej przechwytuje `/ls/<lang>.json` i `/doc/<Comp>/<lang>.md`, dynamicznie zwracając listę komponentów i dokumentację
- Eksporty pomocnicze: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`
