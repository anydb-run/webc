# @webc.site/compile

Biblioteka narzędzi do kompilacji frontendu w czasie kompilacji oparta na [oxc-parser](https://www.npmjs.com/package/oxc-parser) i [magic-string](https://www.npmjs.com/package/magic-string).

Wypełnia trzy podstawowe zadania kompilacyjne: przeписuje wywołania `$i18n` wewnątrz komponentów, waliduje i pakuje wpisy tłumaczeń `.nt` do kompaktowych pakietów językowych oraz skanuje zależności relatywne i trzeciorodne w kodzie źródłowym.

## Użycie

Przykład z [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

```js
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { i18nTransform } from '@webc.site/compile'
import { importScan } from '@webc.site/compile/deps.js'
import { checkNt, compileNt } from '@webc.site/compile/nt.js'

const SRC =
  "import { $i18n } from '@webc.site/i18n'\n" +
  "import { $txt } from '@webc.site/web'\n" +
  "import helper from './helper.js'\n\n" +
  'export default (el, name) =>\n' +
  '  $i18n((hello) => {\n' +
  '    $txt(el, hello(name) + helper())\n' +
  '  })\n'

// Przetwarza funkcje wywoływania $i18n na dostęp przez indeks tablicy w trybie produkcyjnym i generuje source map
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// Wyodrębnia relatywne ścieżki modułów oraz nazwy pakietów npm trzeciej strony z kodu źródłowego
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Waliduje i buduje osobno pakiety językowe Web ESM oraz Lynx JSON
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: Witaj, $[name]\n'
  )
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/en/_.nt'),
    'hello: Hello, $[name]\n'
  )

  await checkNt({ dir_li: ['ui'], cwd: work_dir, from_lang: 'zh' })
  const web_res = await compileNt({
      dir_li: ['ui'],
      cwd: work_dir,
      from_lang: 'zh',
      target: 'web'
    }),
    lynx_res = await compileNt({
      dir_li: ['ui'],
      cwd: work_dir,
      from_lang: 'zh',
      target: 'lynx'
    })

  console.log(
    'web assets:',
    web_res.asset_li.map((a) => a.filename)
  )
  console.log(
    'lynx assets:',
    lynx_res.asset_li.map((a) => a.filename)
  )
} finally {
  rmSync(work_dir, { recursive: true, force: true })
}
```

## Interfejs

### i18nTransform

Wyeksportowany z domyślnego punktu wejścia `@webc.site/compile`, sygnatura `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- Zastępuje importy i wywołania `$i18n` z `@webc.site/i18n` na `i18nReg` (tryb produkcyjny) lub `i18nDev` (tryb developerski)
- Waliduje, że wywołania zwrotne muszą być funkcjami strzałkowymi, a wszystkie argumenty formalne są czystymi identyfikatorami; bezpiecznie przepisuje niezmaskowane odwołania do parametrów w łańcuchu zakresu (obsługuje skrótowy zapis właściwości obiektu, np. `{ hello }` -> `{ hello: _l[0] }`)
- Zwraca `{ code, map, changed }`; gdy nie występuje `$i18n`, zwraca bez zmian z `changed: false`

### Pakowanie i transformacja niezależnych komponentów

Także wyeksportowany z domyślnego punktu wejścia `@webc.site/compile`:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: przepisuje `$i18n(...)` na niezależne wywołanie ESM w czasie wykonania `i18nComp(import.meta.url, ...)`
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: przepisuje `cssLoad` oraz relatywne importy `../` z produktu pierwszego kroku na strukturę katalogu głównego publikacji, wstrzykuje skompresowany CSS i deduplikowane odniesienia `./svg/<hash>.js` oraz przekierowuje `./i18n/<comp>/`

### Narzędzia ścieżek plików

Importowany z `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: jednorodnie zamienia na ścieżki POSIX ze skośnymi ukośnikami
- `realDir(path_str)`: normalizuje i rozważa rzeczywistą ścieżkę katalogu po rozstrzygnięciu linków symbolicznych
- `isDir(path_str)`: sprawdza, czy ścieżka istnieje i jest katalogiem

### compileNt

Importowany z `@webc.site/compile/nt.js`, skanuje wpisy `i18n/<język>/_.nt` w określonych katalogach i kompiluje je do pakietów językowych przez [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) i [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- Przyjmuje konfigurację `{ dir_li, cwd, from_lang = 'zh', target = 'web', mode = 'prod', suffix = '.js', include_demo = false }`
- Obsługuje `target: 'web'` (wydaje moduły tablic ESM z domyślnym eksportem i funkcji strzałkowych, z wbudowanym minimalnym ucieczaniem HTML w razie potrzeby) oraz `target: 'lynx'` (wydaje kompaktowe tablice fragmentów JSON)
- W trybie developerskim wydaje pojedynczy pakiet komponentu jako `<comp_key>/<lang>.js`; w trybie produkcyjnym agreguje wszystkie komponenty według języka i używa pierwszych 12 znaków SHA-256 w formacie base64url jako nazwy pliku, brakujące wpisy są automatycznie wypełniane wartością z języka źródłowego i zapisywane do `diag_li`
- Zwraca `{ manifest, asset_li, diag_li }`

### checkNt

Importowany z `@webc.site/compile/nt.js`, wykonuje wstępną kontrolę statycznej struktury i składni:

- Przyjmuje konfigurację `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- Wymaga, by w każdym katalogu językowym znajdował się co najwyżej jeden plik `_.nt`, nazwy kluczy były zgodne z konwencją identyfikatorów, a wartości były wyłącznie łańcuchami znaków lub tablicami łańcuchów, oraz waliduje poprawność slotów zmiennych [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### importScan

Importowany z `@webc.site/compile/deps.js`, `importScan(code, file_path = 'input.js')` analizuje statyczne `import` i dosłowne dynamiczne `import()`:

- Zwraca `{ rel_li, pkg_li }`, automatycznie deduplikuje i filtruje wbudowane protokoły `node:` i `bun:`, służy do rekurencyjnego analizowania zależności komponentów i zbierania nazw pakietów w `webc add`

### Kody błędów i stałe

Importowane z `@webc.site/compile/const.js`:

- Liczbowe kody błędów: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Stałe trybu i celu: `MODE_DEV`, `MODE_PROD`, `TARGET_WEB`, `TARGET_LYNX`, `IDENT_RE`
