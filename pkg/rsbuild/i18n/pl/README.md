# @webc.site/rsbuild

Wtyczka kompilacyjna, sprawdzacz stylów i generator wspólnego kodu inicjalizacyjnego dla [Rsbuild](https://rsbuild.dev/) zorientowany na WebC.

Odpowiada za montowanie kompilacji Stylus i sprawdzania ograniczeń stylów między komponentami, przekształcanie makr `$i18n` zgodnie z granicami komponentów/demonstracji, dostarczanie pakietów językowych na żądanie w środowisku deweloperskim oraz interfejsu gorącego odświeżania SSE, a także generowanie mapowania ścieżek czasu wykonania i kodu inicjalizacyjnego.

## Użycie

Przykład z [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Generuje konfigurację z wtyczkami kompilacyjnymi WebC Stylus i $i18n
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Waliduje reguły stylów komponentów (zakaz międzykomponentowego @import w _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Interfejs

### rsbuildConf

`rsbuildConf(opts)` generuje kompletny obiekt konfiguracji Rsbuild:

- Opcje ogólne: `cwd`, `entry`, `out_dir` (domyślnie `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- Opcje wyjścia i strony: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })`, ścieżka przepływu zdarzeń `I18N_WATCH_PATH` (`'/_i18n_watch'`) oraz funkcje pomocnicze `compDirFind` i `devLangLoad` są eksportowane z domyślnego punktu wejścia:

- Przed konwersją `.styl` wykonuje `stylCheck`
- Przy konwersji modułów `.js` zawierających `$i18n` lokalizuje się w górę najbliższy plik `i18n/<from_lang>/_.nt` (z automatycznym przycięciem na granicy katalogu `demo/`, aby zapobiec przypadkowemu wykorzystaniu terminów komponentu przez pliki demonstracyjne spoza jego zakresu)
- W trybie produkcyjnym terminy z głównego pakietu są kompilowane na podstawie `manifest` do `i18nReg`, a terminy z pakietu demonstracyjnego na podstawie `demo_manifest` do `i18nComp`; serwer deweloperski zawiera wbudowany interfejs kompilacji na żądanie `/_i18n/<comp_key>/<lang>.js` oraz przesyłanie SSE do monitorowania plików `.nt`

### boot i runtimeMapBuild

Importowane z `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`：parsuje `@webc.site/i18n` oraz rzeczywistą ścieżkę wbudowanego wstrzykiwacza CSS, synchronicznie zwracając `alias` dla Rsbuild oraz `dl_map` do budowania `dl`
- `i18nBootCode(opts)`: generuje współdzielony `langConf` oraz kod inicjalizacyjny do monitorowania w trybie deweloperskim `/_i18n_watch`

### stylCheck i stylCompile

Import z `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: sprawdza, czy w plikach kończących się na `/_.styl` występuje reguła `@import`; przy wykryciu odniesienia międzykomponentowego rzuca strukturalny błąd i sugeruje import w `_.js`
- `stylCompile(code, file_path, compress = false)`: najpierw wykonuje `stylCheck`, a następnie kompiluje do czystego ciągu CSS za pomocą [Stylusa](https://stylus-lang.com/)
