# @webc.site/compile

Do analizy JS wykorzystano OXC, do identyfikacji importowanych wiązań eslint-scope, a do modyfikacji kodu źródłowego i generowania map źródłowych MagicString.

Wypełnia trzy podstawowe zadania kompilacyjne: przeписuje wywołania `$i18n` wewnątrz komponentów, waliduje i pakuje wpisy tłumaczeń `.nt` do kompaktowych pakietów językowych oraz skanuje zależności relatywne i trzeciorodne w kodzie źródłowym.

## Użycie

Przykład z [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

```js
import { mkdirSync, mkdtempDisposableSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { i18nFile } from '@webc.site/compile'
import { importScan } from '@webc.site/compile/dep_li.js'
import { checkNt, compileNt } from '@webc.site/compile/nt.js'

using tmp = mkdtempDisposableSync(join(tmpdir(), 'webc-compile-'))
const cwd = tmp.path,
  dir = join(cwd, 'ui/Demo'),
  file = join(dir, '_.js'),
  src =
    "import { $i18n } from '../$i18n/_.js'\n" +
    'export default (el, name) => $i18n(hello => { el.textContent = hello(name) })'

for (const [lang, text] of [
  ['zh', 'Cześć,'],
  ['en', 'Hello, ']
]) {
  const folder = join(dir, 'i18n', lang)
  mkdirSync(folder, { recursive: true })
  writeFileSync(join(folder, '_.nt'), 'hello: ' + text + '$[name]\n')
}

await checkNt(['ui'], cwd)
const { manifest, asset_li } = await compileNt(['ui'], { cwd }),
  { code } = await i18nFile(src, file, cwd, 'zh', { mode: 'prod', manifest })

console.log(code, importScan(code, file))
console.log(asset_li.map(({ filename }) => filename))
```

## Interfejs

### i18nFile

Import z `@webc.site/compile`. Kompilator rozpoznaje `$i18n` importowane relacyjnie z `$i18n/_.js` i obsługuje aliasy importu. Parametry lub zmienne lokalne o tych samych nazwach w funkcjach wewnętrznych pozostają bez zmian. Makro może być wywoływane wyłącznie bezpośrednio i przyjmuje jedną funkcję strzałkową. Przypisanie makra do innej zmiennej, przekazanie wielu argumentów rzeczywistych lub użycie destrukcji w parametrze formalnym powoduje `ERR_MACRO_ARG`. Nazwy parametrów muszą występować w słowniku źródłowym.

- W `i18nFile(code, file_path, root, from_lang, options)` argument `code` to kod źródłowy modułu, `file_path` to ścieżka absolutna modułu, `root` to katalog główny komponentu, `from_lang` to język źródłowy. `options` zawiera `mode`, `manifest` oraz `demo_manifest`; `mode` może przyjmować wartość `dev`, `prod` lub `comp`, przy czym dwie ostatnie to manifesty generowane przez `compileNt`. Przy braku importowanego makro zwracane jest `undefined`, a wywołujący zachowuje oryginalny tekst. Po trafieniu makro zwracane jest `{ code, map }`; w trybie niezależnego komponentu `comp` nie generuje się mapy źródłowej, a `map` wynosi `null`.
- Kompilator przeszukuje słownik źródłowy w górę od bieżącego modułu, aż do `demo/` lub katalogu głównego projektu. Punkt wejścia komponentu oraz moduły pomocnicze w podkatalogach podlegają tej samej regule.
- Tryb deweloperski `dev` bezpośrednio sprawdza nazwy kluczy względem słownika źródłowego, dokonuje destrukcji według nazw kluczy i automatycznie importuje `i18nDev` z `$i18n/dev.js`. Gorące przeładowanie umożliwia zmianę kolejności haseł. `devLangCode` kompiluje tylko żądany komponent i język.
- Zwołania zwrotne produkcyjne dokonują destrukcji według indeksów liczbowych ze słownika źródłowego. Jeśli `copy` ma indeks 0, a `failed` indeks 2, zwołanie zwrotne `(failed, copy) => …` jest kompilowane do `({2:failed,0:copy}) => …`.
- Tryb produkcyjny `prod` generuje `i18nReg` na podstawie `manifest` oraz `i18nDemo` na podstawie `demo_manifest` dla demonstracji online. Tryb niezależnego komponentu `comp` używa `i18nComp(import.meta.url, …)`, aby zlokalizować własny pakiet językowy komponentu.

Funkcje pomocnicze do kompilacji języków importowane z `@webc.site/compile/intl/compile.js`:

- `devLangCode(comp_dir, from_lang, lang)`: odczytuje słownik źródłowy komponentu i hasła w określonym języku, zwraca kod modułu pakietu językowego w trybie deweloperskim. Przy braku języka docelowego stosuje się język źródłowy jako wartość domyślną.
- `compRead(dir, from_lang)`: odczytuje wszystkie języki komponentu, zwraca `{ keys, lang_li, fb_li, lang_map }`; przy braku słownika źródłowego zwraca `undefined`. `keys` to mapowanie nazw kluczy na indeksy liczbowe, `lang_map` to mapowanie języków na obiekty słowników.

### Publikowanie niezależnych komponentów

`webc dl` bezpośrednio odczytuje słowniki poszczególnych komponentów, ponownie wykorzystuje `compAssets` do generowania pakietów językowych, unikając rekurencyjnego skanowania i mieszania haseł z podkatalogów.

Z `@webc.site/compile/pub.js` importuje się `pubCompTransform(code, comp = '', min_css = '', svg_hash_li = [])`. `code` to kod źródłowy modułu do publikacji, `comp` to nazwa komponentu – przy pominięciu traktowany jest jako blok współdzielony, `min_css` to tekst stylów osadzanych w wywołaniu `cssLoad`, `svg_hash_li` to lista hashy wspólnych SVG do zaimportowania w nagłówku modułu. Funkcja zwraca zmodyfikowany kod źródłowy jako string, przepisywując ścieżki relacyjne wersji do pobrania na ścieżki CDN, wstrzykując CSS i współdzielone SVG oraz kierując wywołania importowanego `i18nComp` do `./i18n/<comp>/`.

Globalna domyślna konfiguracja komponentu znajduje się w pliku `default.js` w tym samym katalogu. `webc dl` zachowuje edytowalny kod źródłowy i zbiera jego zależności, a `webc pub` publikuje punkt wejściowy jako `Nazwa_komponentu.default.js`, jednocześnie przepisując względne importy do `./_.js` oraz innych komponentów.

### Narzędzia do plików i typów

Importowany z `@webc.site/compile/fs.js`:

- `posNorm(path_str)` – jednolita konwersja do ścieżki POSIX ze slashami przodem; pusty zwraca `'.'`.
- `realDir(path_str)` – znormalizowana, rozwiązana ścieżka rzeczywistego katalogu po rozwiązaniu linków symbolicznych; gdy ścieżka nie istnieje, zwraca znormalizowaną ścieżkę absolutną.
- `isDir(path_str)` – sprawdza, czy ścieżka istnieje i jest katalogiem.
- `isPathIn(parent, child)` – sprawdza, czy `child` znajduje się wewnątrz `parent` lub jest tożsamy z `parent`.
- `dirClean(dir)` – rekurencyjnie usuwa katalog, a następnie tworzy go ponownie jako pusty.
- `fileCopy(src, dst)` – tworzy nadrzędny katalog docelowy i kopiuje plik.
- `sha(input, len = 12, enc = 'base64url')` – wylicza przycięty skrót SHA-256.
- `csvSplit(li = [])` – rozdziela listę argumentów oddzielonych przecinkiem, usuwając duplikaty i wartości puste.
- `pkgVerRead(dir, fallback = '0.1.0')` – odczytuje numer wersji z `package.json` w podanym katalogu.

Z `@webc.site/compile/escape.js` importowane są `attrEsc(val)`, `htmlEsc(val)` i `xmlEsc(val)` – służą odpowiednio do transklowania wartości atrybutów, tekstu HTML i tekstu XML. Wszystkie trzy transklują `&`, `<`, `>` oraz `"`; dwa ostatnie dodatkowo transklują apostrof jako `&#39;` i `&apos;`.

Z pliku `@webc.site/compile/type.js` importowane są funkcje sprawdzania typów: `isStr(val)`, `isArr(val)`, `isBuf(val)` oraz `isObj(val)`. Określają one podstawowe typy na podstawie konstruktorów, bez użycia `typeof` ani sprawdzania między realmami.

### Narzędzia do skanowania i AST

Z `@webc.site/compile/scan.js` importowane są:

- `dirSubList(dir)` – zwraca posortowaną alfabetycznie listę nazw podkatalogów w katalogu, ignorując elementy zaczynające się od kropki.
- `walkFiles(dir, skip_name = '')` – rekurencyjnie zwraca wszystkie ścieżki plików w katalogu; umożliwia pominięcie elementów najwyższego poziomu o podanej nazwie.
- `compScan(ui_root)`：Skanuje katalogi komponentów zawierające `_.js` lub `_.styl` i zwraca listę obiektów `{ name, dir, demo_file, kind, has_demo, has_js, has_styl, has_export, has_default, has_i18n }`.
- `langScan(ui_root, extra_dir_li = [], from_lang = 'zh', comp_li = null)`：Łączy kody językowe z komponentów i dodatkowych katalogów, zwracając posortowaną listę bez duplikatów. Do `comp_li` można przekazać istniejące wyniki `compScan` w celu ponownego użycia.

Import z `@webc.site/compile/ast.js`:

- `jsParse(code, file_path = 'input.js', range = false)`：Analizuje ESM za pomocą oxc i zwraca drzewo AST programu. W przypadku błędu składniowego rzuca `[ERR_MACRO_ARG, file_path, message]`.
- `astVisit(program, handlers)`：Przechodzi po drzewie AST za pomocą `Visitor` z oxc; `handlers` to obiekt z typem węzła jako kluczem.

### compileNt

Z `@webc.site/compile/nt.js` importuje `compileNt` i `checkNt`. Lista katalogów jest pierwszym argumentem. Każde wywołanie niezależnie odczytuje konfigurację, co umożliwia równoległą kompilację.

`await compileNt(dir_li, options)` skanuje wpisy `i18n/<język>/_.nt` w podanych katalogach i kompiluje je w pakiety językowe za pomocą [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) oraz [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- Parametr `options` jest opcjonalny. Domyślnie `cwd` to bieżący katalog roboczy, `from_lang` to `zh`, `mode` to `prod`, a `suffix` to `.js`.
- `accept(dir)` decyduje o skanowaniu przed wejściem do katalogu. Przekazanie `dict_map` pozwala zachować zinterpretowane słowniki per katalog do ponownego użycia w tej samej kompilacji. Witryna nadaje zasobom nazwy na podstawie ostatecznych bajtów; ustawienie `suffix: null` pomija obliczanie hasza nazw plików pośrednich.
- Domyślnie pomija przykłady. Aby je uwzględnić, użyj `include_demo: true`, a aby kompilować tylko przykłady, `demo_only: true`. W trybie `demo_only` brak słownika przykładowego jest dozwolony — zwracana jest pusta lista i pusty zbiór zasobów. W pozostałych trybach brak słownika źródłowego powoduje błąd.
- Zwracane są moduły ESM z wbudowanym uciekaniem HTML w razie potrzeby. Każdy wpis `manifest` zawiera numer komponentu `id`, mapowanie nazw kluczy na indeksy `keys` oraz listę języków `lang_li`. Słownik zachowuje wszystkie klucze języka źródłowego, uporządkowane według kolejności w plikach źródłowych.
- `dev` generuje obiekty z nazwami kluczy per komponent, umożliwiając wstawianie i przestawianie wpisów podczas aktualizacji na gorąco. `comp` generuje tablice odczytywane według indeksów dla niezależnych komponentów i demonstracji online. Ścieżki plików w obu przypadkach to `<comp_key>/<lang>.js`.
- `prod` agreguje tablice głównego komponentu według języków i używa pierwszych 12 znaków skrótu SHA-256 w kodowaniu base64url jako nazw plików; brakujące wpisy są automatycznie uzupełniane wartościami z języka źródłowego i zapisywane w `diag_li`
- Zwraca `{ manifest, asset_li, diag_li }`

### checkNt

`await checkNt(dir_li, cwd, from_lang)` sprawdza słowniki komponentów i przykładów. Jeśli katalog roboczy nie jest podany, używa bieżącego. Jeśli język źródłowy nie jest określony, sprawdza wszystkie języki; w przeciwnym razie sprawdza tylko podany język.

- Wymaga, by w każdym katalogu językowym znajdował się co najwyżej jeden plik `_.nt`, nazwy kluczy były zgodne z konwencją identyfikatorów, a wartości były wyłącznie łańcuchami znaków lub tablicami łańcuchów, oraz waliduje poprawność slotów zmiennych [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### Skanowanie i sprawdzanie zależności

Import z `@webc.site/compile/dep_li.js`:

- `specScan(code, file_path)` zwraca ścieżkę względną, pełną nazwę modułu, informację o istnieniu eksportów i eksportu domyślnego oraz rozpoznaje statyczne importy, ponowne eksporty i dynamiczne importy wykorzystujące ciągi znaków lub szablony bez interpolacji.
- `importScan(code, file_path = 'input.js')`: analizuje statyczne instrukcje `import` oraz dynamiczne `import()` w formie literałów i zwraca `{ rel_li, pkg_li }`; automatycznie usuwa duplikaty oraz filtruje wbudowane protokoły `node:` i `bun:`

Importuj `depGraph` i `depWalk` z `@webc.site/compile/source.js`.

```js
const [scan, dependencies] = depGraph(root_li, alias_root, expand)
const dirs = depWalk(entry_dirs, dependencies, check)
```

- `root_li` zawiera listę katalogów głównych komponentów lokalnych i zewnętrznych. `alias_root` to katalog, do którego wskazuje `@webc.site/ui/`. Linki symboliczne zachowują logiczne ścieżki wewnątrz projektu.
- `scan(file)` analizuje ten sam plik tylko raz podczas każdej kompilacji, zachowując informacje o odwołaniach i eksportach oraz zwalniając drzewo składniowe. `expand(spec, follow)` może uzupełniać pliki odpowiadające wirtualnym modułom i aliasom frameworka.
- `dependencies(dir, demo = false, entry_li = [])` skanuje katalog oraz dodatkowe punkty wejścia, zwracając mapowanie katalogów komponentów na ścieżki pośrednie. Domyślnie pomija katalogi demonstracyjne, ale jawnie zaimportowane pliki demonstracyjne nadal biorą udział w sprawdzaniu.
- `depWalk` po dotarciu do nowego katalogu wywołuje `check(dir, chain)`. Wyniki są uporządkowane według kolejności zależności. Skanowanie obejmuje importy statyczne, ponowne eksporty, importy dynamiczne, adresy zasobów, style oraz dołączania szablonów. Dynamiczne importy niebędące wartościami dosłownymi muszą być jawnie oznaczone jako ładowane w czasie wykonania.

### Narzędzia do zasobów SVG

- `@webc.site/compile/svgDataUrl.js` domyślnie eksportuje `svgDataUrl(source)`：Kompresuje białe znaki i cudzysłowy w prostych plikach SVG i zwraca adres w formacie `data:image/svg+xml,` gotowy do wstawienia do CSS. W przypadku tekstu, CDATA lub mieszanych cudzysłowów zachowuje oryginalną strukturę.
- `@webc.site/compile/svgShare.js` domyślnie eksportuje `svgShare(css_map, share)`：`css_map` to mapa kluczy zasobów do tekstów CSS, a `share(hash, definition, owner_set)` przyjmuje hasz definicji wspólnego SVG, definicję zmiennej `--w_<hash>` oraz zbiór kluczy zasobów, do których należy. Gdy pojedynczy zasób jest ponownie używany, definicja pozostaje w jego własnym arkuszu stylów; definicje współdzielone przez wiele zasobów są przekazywane do wywołania zwrotnego, a funkcja modyfikuje `css_map` w miejscu.

### Kody błędów i stałe

Importowane z `@webc.site/compile/const.js`:

- Liczbowe kody błędów: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Stałe trybów: `MODE_DEV`, `MODE_COMP`, `MODE_PROD`
