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
  "import { $txt } from '../dom/_.js'\n" +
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

// Walidacja i budowanie pakietu językowego Web ESM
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
    from_lang: 'zh'
  })

  console.log(
    'web assets:',
    web_res.asset_li.map((a) => a.filename)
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

### Odczyt narzędzi i wersji

Importowany z `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: jednorodnie zamienia na ścieżki POSIX ze skośnymi ukośnikami
- `realDir(path_str)`: normalizuje i rozważa rzeczywistą ścieżkę katalogu po rozstrzygnięciu linków symbolicznych
- `isDir(path_str)`: sprawdza, czy ścieżka istnieje i jest katalogiem
- `sha(input, len = 12, enc = 'base64url')`: oblicza skrócony skrót SHA-256
- `csvSplit(li)`: dzieli listę parametrów rozdzieloną przecinkami, usuwając duplikaty i puste elementy
- `pkgVerRead(dir, fallback = '0.1.0')`: odczytuje numer wersji z pliku `package.json` w docelowym katalogu

### compileNt

Importowany z `@webc.site/compile/nt.js`, skanuje wpisy `i18n/<język>/_.nt` w określonych katalogach i kompiluje je do pakietów językowych przez [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) i [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- Akceptuje konfigurację `{ dir_li, cwd, from_lang = 'zh', mode = 'prod', suffix = '.js', include_demo = false, demo_only = false, allow_empty = false }`
- Domyślnie eksportuje tablicę ESM oraz moduły z funkcjami strzałkowymi; w razie potrzeby wbudowuje minimalne kodowanie HTML; każdy wpis `manifest` zawiera również `lang_li`
- W trybie deweloperskim lub `demo_only` generuje osobne komponenty/pakiety demonstracyjne w formacie `<comp_key>/<lang>.js`; w trybie produkcyjnym agreguje główne komponenty według języka i używa pierwszych 12 znaków skrótu SHA-256 w kodowaniu base64url jako nazw plików; brakujące wpisy są automatycznie uzupełniane wersją z języka źródłowego i zapisywane w `diag_li`
- Zwraca `{ manifest, asset_li, diag_li }`

### checkNt

Importowany z `@webc.site/compile/nt.js`, wykonuje wstępną kontrolę statycznej struktury i składni:

- Przyjmuje konfigurację `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- Wymaga, by w każdym katalogu językowym znajdował się co najwyżej jeden plik `_.nt`, nazwy kluczy były zgodne z konwencją identyfikatorów, a wartości były wyłącznie łańcuchami znaków lub tablicami łańcuchów, oraz waliduje poprawność slotów zmiennych [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### Skanowanie i sprawdzanie zależności

Importuj z `@webc.site/compile/deps.js`:

- `importScan(code, file_path = 'input.js')`: analizuje statyczne instrukcje `import` oraz dynamiczne `import()` w formie literałów i zwraca `{ rel_li, pkg_li }`; automatycznie usuwa duplikaty oraz filtruje wbudowane protokoły `node:` i `bun:`
- `bareImportFind(out_dir, skip_name = '')`: rekurencyjnie skanuje wygenerowane pliki `.js` i zwraca pierwszą znalezioną parę `[rel, pkg_li]` zawierającą importy pakietów npm bez ścieżki (gdy wszystkie zostaną usunięte, zwraca `null`)

### Kody błędów i stałe

Importowane z `@webc.site/compile/const.js`:

- Liczbowe kody błędów: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Stałe trybów: `MODE_DEV`, `MODE_PROD`, `IDENT_RE`
