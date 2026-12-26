# Kompilacja izomorficzna Pug i przyrostowe aktualizacje DOM

Szablony Pug są kompilowane do funkcji renderowania HTML po stronie serwera oraz modułu drobnogranularnych aktualizacji DOM po stronie przeglądarki. Produkt dla przeglądarki nie zawiera parsera Pug, a zależy wyłącznie od lekkiego środowiska uruchomieniowego.

## Użycie

Przykład pochodzi z [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js):

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// Ten sam szablon Pug generuje jednocześnie HTML po stronie serwera i moduł przyrostowych aktualizacji w przeglądarce
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['komponent', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
```

## Interfejs

### ssrCompile

Z `@webc.site/pugc/ssr.js` importuj `ssrCompile` i `ssrCompileFile`.

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` kompiluje kod źródłowy Pug i zwraca funkcję renderującą `(...args) => html`. `filename` służy do rozwiązywania względnych `include`, `basedir` określa katalog bazowy dla ścieżek dołączania, a `param_li` definiuje nazwy parametrów funkcji renderującej.
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` odczytuje i kompiluje bezpośrednio plik szablonu; gdy `basedir` jest pusty, używany jest katalog zawierający szablon.
- Domyślny zestaw parametrów to `['p', 's', 'c', 'h']`. W szablonie można użyć `- const [...] = p`, aby pobrać dane strony. Dynamiczny tekst i atrybuty są automatycznie uciekane; `!=` wypisuje surowy HTML. Obsługiwane są tagi, atrybuty, warunki, `each` oraz `include`.
- Funkcja generująca zależy wyłącznie od funkcji pomocniczych czasu wykonania i nie ładuje modułu Pug. W przypadku błędu analizy szablonu rzucane jest `ERR_PUGC_PARSE`, a napotkanie nieobsługiwanego typu węzła powoduje rzucenie `ERR_PUGC_UNSUPPORTED`.

### domCompile

Importuj `domCompile` i `domCompileFile` z domyślnego punktu wejścia `@webc.site/pugc`.

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` kompiluje do ciągu znaków reprezentującego niezależny moduł ESM. `filename` i `basedir` służą do rozpoznawania `include`, `rt_spec` określa identyfikator modułu czasu wykonania, a `param_sig` określa sygnaturę parametrów domyślnie eksportowanej funkcji modułu.
- Moduł domyślnie eksportuje `(p, s, c, h) => [frag, node_li, patch, unmount]`. `frag` to fragment dokumentu gotowy do wstawienia do strony, `node_li` to statyczny węzeł szkieletowy, `patch(...args)` aktualizuje w miejscu tekst, atrybuty, warunki i listy, a `unmount()` czyści węzły potomne.
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` odczytuje plik szablonu i kompiluje go; gdy `basedir` jest pusty, używany jest katalog zawierający szablon.
- Po skompilowaniu listy węzły są ponownie wykorzystywane według kluczy; nie ma wirtualnego DOM-u – w czasie wykonania importowane są wyłącznie funkcje pomocnicze.

### pugAstParse i pugFileParse

Importuj `pugAstParse` i `pugFileParse` z `@webc.site/pugc/parse.js`.

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` analizuje ciąg znaków kodu źródłowego i rozwija `include` za pomocą `pug-load`, zwracając spłaszczony AST Pug; w przypadku błędu analizy rzuca `[ERR_PUGC_PARSE, filename, message]`.
- `pugFileParse(file_path, basedir = '')` odczytuje i analizuje plik szablonu; gdy `basedir` jest pusty, `pug-load` używa katalogu zawierającego szablon.

### Funkcje pomocnicze dla atrybutów i warunków

Importuj z `@webc.site/pugc/attr.js`:

- `htmlEsc(val)`: escapuje tekst i wartości atrybutów HTML.
- `attrHtml(name, val)`: generuje pojedynczy fragment atrybutu HTML. `null`, `undefined` i `false` zwracają pusty ciąg znaków, `true` wypisuje wyłącznie nazwę atrybutu, a pozostałe wartości są escapowane i umieszczane w cudzysłowie.
- `attrParts(attr_li = [], strip_key = false)`: dzieli listę atrybutów `{ name, val }` na fragmenty statyczne i wyrażenia dynamiczne, zwracając `[parts, dynamic_class_li]` i zachowując kolejność atrybutów. `strip_key` powoduje pominięcie atrybutu `key`.

Importuj z `@webc.site/pugc/analyze.js` funkcję `condChain(node)`: rozwija zagnieżdżone węzły warunkowe Pug do postaci `[[test, block], ...]`; ostatnia gałąź `else` używa pustego ciągu znaków jako wyrażenia testowego.

### Czas wykonania i stałe

- `@webc.site/pugc/rt.js` udostępnia używane przez skompilowany wynik `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` i `$rmBlock`.
- `$tpl(html)` zwraca funkcję klonującą fragment, która po wywołaniu zwraca `[frag, node_li]`. `$f(node)` i `$n(node)` odczytują pierwszy węzeł podrzędny i następny węzeł rodzeństwa. `$t(node, val)` aktualizuje tekst, `$a(el, key, val)` aktualizuje atrybut, `$cls(...parts)` łączy nazwy klas, `$c(el, val)` ustawia `className`, `$h(el, html)` ustawia zaufany HTML.
- `$if(anchor, branch_li)` zwraca `[update, unmount]`, `update(index, arg_li)` przełącza i ponownie wykorzystuje gałąź warunkową w oryginalnej pozycji, a każdy element `branch_li` to funkcja zwracająca instancję renderowania. `$each(anchor, itemMake, keyFn)` zwraca `[update, unmount]`, `update(list, outer_li)` ponownie wykorzystuje elementy listy według klucza, a `keyFn(item, index)` domyślnie używa indeksu, jeśli zostanie pominięte. `$rmBlock(node_li, un_li)` kolejno wykonuje funkcje czyszczące i usuwa listę węzłów.
- `@webc.site/pugc/const.js` eksportuje `ERR_PUGC_UNSUPPORTED` (50), `ERR_PUGC_PARSE` (51), `DEFAULT_RT_SPEC` oraz `VOID_TAG_SET`.
- Kody instrukcji kompilacji `OP_TEXT` (1), `OP_ATTR` (2), `OP_CLS` (3), `OP_RAW` (4), `OP_IF` (5) i `OP_EACH` (6) służą do przekazywania reprezentacji pośredniej między `analyze.js` a `dom.js`.
