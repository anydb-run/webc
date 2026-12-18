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

`rsbuildConf(opts = {})` generuje kompletny obiekt konfiguracji Rsbuild:

- `cwd`: katalog główny projektu, domyślnie `process.cwd()`.
- `entry`: obiekt wejściowy Rsbuild, np. `{ index: './ui/Demo/demo/_.js' }`.
- `out_dir`: katalog wyjściowy, względny wobec `cwd`, domyślnie `'dist'`.
- `html_template`: ścieżka szablonu strony, działa tylko wtedy, gdy wtyczka HTML nie jest wyłączona.
- `asset_prefix`: prefiks adresu zasobów; po pominięciu używana jest wartość domyślna Rsbuild.
- `clean_dist`: czy przed budowaniem wyczyścić katalog wyjściowy, domyślnie włączone w trybie produkcyjnym.
- `flat_hash`: po ustawieniu na `true` zasoby są spłaszczane do katalogu głównego wyjścia, z 12-znakowym hashem treści i rozszerzeniami określonymi w `flat_ext_li`. Ten tryb jest używany w podglądzie demonstracyjnym i budowaniu witryny.
- `single_bundle`: po ustawieniu na `true` wyłącza asynchroniczne fragmenty kodu, wstawia style inline i zamienia zasoby, takie jak obrazy, na Data URL, generując pojedynczy pakiet offline.
- `imports`: mapowanie zależności zewnętrznych; kluczami są nazwy modułów lub prefiksy zakończone `/`, a pasujące importy są zachowywane jako natywne zewnętrzne importy ESM.
- `flat_ext_li`: lista rozszerzeń `[js, css, font, svg, png]` w trybie `flat_hash`, domyślnie `['.js', '.css', '.woff2', '.svg', '.png']`.
- `from_lang`: język źródłowy, domyślnie `zh`.
- `is_prod`: czy włączyć tryb produkcyjny, domyślnie `false`. Po włączeniu ustawia `mode: 'production'` i przekazuje go do wtyczek.
- `manifest` i `demo_manifest`: manifesty pakietów językowych w trybie produkcyjnym, używane do generowania `i18nReg` i `i18nDemo`.
- `define`: tabela zamian stałych w czasie kompilacji.
- `disable_html`: po ustawieniu na `true` wyłącza wtyczkę HTML.
- `emit_manifest`: po ustawieniu na `true` generuje plik manifestu Rsbuild.
- `onI18n`: wywołanie zwrotne aktualizacji słownika `onI18n(comp_key)`; po pominięciu odświeżanie jest rozgłaszane przez SSE.
- `extra_plugins`: lista wtyczek Rsbuild dodawanych po wtyczce WebC.
- `extra_alias`: aliasy ścieżek dodawane po aliasach środowiska uruchomieniowego, mogące nadpisywać wbudowane mapowania.

Konfiguracja zawsze używa środowiska `web`, a podczas obserwowania ignoruje `.git`, `node_modules` oraz katalogi `i18n` na dowolnym poziomie.

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest, onI18n })` jest eksportowane z domyślnego punktu wejścia; wszystkie pola można pominąć, `cwd` domyślnie wynosi `process.cwd()`, `from_lang` domyślnie `zh`, `is_prod` domyślnie `false`, a manifesty domyślnie są pustymi obiektami.

Prefiks żądań w trybie deweloperskim `DEV_I18N_PREFIX` i ścieżka strumienia zdarzeń `I18N_WATCH_PATH` są eksportowane z `@webc.site/rsbuild/const.js` i wynoszą odpowiednio `/_i18n/` oraz `/_i18n_watch`. Działanie wtyczki obejmuje:

- Przed przekształceniem `.styl` wykonuje `stylCheck`, a następnie kompiluje przez `@1-/stylus`.
- Kompiluje szablony `.pug` do modułów aktualizacji DOM po stronie przeglądarki.
- Za pomocą `i18nFile` z `@webc.site/compile` przekształca moduły importujące makro `$i18n`, wyszukując w górę najbliższy `i18n/<from_lang>/_.nt` i automatycznie zatrzymując się na granicy katalogu `demo/`, aby zapobiec nieprawidłowemu użyciu wpisów samego komponentu przez pliki demonstracyjne poza granicą.
- W trybie produkcyjnym wpisy głównego pakietu są kompilowane według `manifest` do `i18nReg`, a wpisy pakietu demonstracyjnego według `demo_manifest` do `i18nDemo`.
- Serwer deweloperski udostępnia punkt końcowy kompilacji na żądanie `/_i18n/<comp_key>/<lang>.js` oraz przesyłanie SSE pod `/_i18n_watch`. Po wykryciu zmian w plikach `.nt` wywołuje `onI18n(comp_key)`, a po jego pominięciu rozgłasza zmianę do klientów SSE.

### boot i runtimeMapBuild

Importowane z `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`: rozwiązuje rzeczywiste ścieżki `@webc.site/rsbuild/css.js` i `@webc.site/pugc/rt.js`, zwracając `{ alias, dl_map }`. `alias` służy Rsbuild do rozwiązywania importów środowiska uruchomieniowego, a `dl_map` mapuje nazwy modułów na `[nazwa pliku do pobrania, ścieżka bezwzględna]`.
- `i18nBootCode(opts)`: generuje ciąg kodu inicjalizującego język. `opts` obsługuje następujące pola:
  - `ui_root`: katalog komponentu używany do zlokalizowania `ui/$i18n/_.js`.
  - `lang_li`: lista dostępnych języków.
  - `from_lang`: język źródłowy, domyślnie pusty ciąg.
  - `lang_expr`: ciąg wyrażenia przekazywany jako język początkowy; po pominięciu jest wykrywany przez środowisko uruchomieniowe.
  - `lang_hash_li`: lista skrótów pakietów językowych całej witryny; po przekazaniu generuje `setPacks(lang_base, lang_hash_li)`.
  - `lang_base`: prefiks pakietów językowych, domyślnie `'/'`.
  - `dev_watch`: po ustawieniu na `true` importuje `devWatch` z `$i18n/dev.js` i łączy się ze strumieniem zdarzeń gorącej aktualizacji.

### stylCheck i stylCompile

Import z `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: sprawdza, czy we wszystkich plikach kończących się na `/_.styl` występują reguły `@import`; po wykryciu odwołań między komponentami zgłasza ustrukturyzowany błąd `[10, message]` i sugeruje import w `_.js`.
- `stylCompile(code, file_path)`: najpierw wykonuje `stylCheck`, a następnie kompiluje przez `@1-/stylus` do ciągu CSS zachowującego natywne zagnieżdżanie. Z tego punktu wejścia wspólnie korzystają podgląd deweloperski, budowanie witryny i dystrybucja komponentów.

### Wstrzykiwanie stylów i strumień zdarzeń

- `css(txt, root = globalThis.document)`: Importowane z `@webc.site/rsbuild/css.js`. Wstrzykuje tekst stylów do określonego dokumentu lub Shadow Root, usuwając duplikaty na podstawie kontenera. Zwraca wstrzyknięty `CSSStyleSheet` lub element `<style>`; w przypadku duplikatu lub danych nieprawidłowych zwraca `null`.
- `cssLoad(url, doc = globalThis.document)`: Wstrzykuje do dokumentu link do arkusza stylów wskazujący na `url`, usuwając duplikaty na podstawie adresu. Zwraca element `<link>` lub `null`.
- `sseHub()`: Importowane z `@webc.site/rsbuild/sse.js`, zwraca `{ serve, broadcast, close }`. `serve(req, res)` przejmuje odpowiedź SSE, `broadcast(data = 'reload')` rozsyła komunikat, `close()` kończy połączenie i czyści wszystkich klientów.
