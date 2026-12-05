# @webc.site/i18n

Lekki menedżer stanu runtime dla wielu języków oraz loader na żądanie dla Web i [Lynx](https://lynxjs.org/).

Współdzielona szyna stanu w czasie rzeczywistym przez `globalThis[Symbol.for('webc:i18n')]`, zapewniająca synchronizację przełączeń języka w czasie rzeczywistym między wieloma komponentami importowanymi online lub mieszanymi instancjami ładowania na bieżącej karcie; synchronizację do innych kart o tym samym pochodzeniu umożliwia `BroadcastChannel`.

## Użycie

Demonstracja z [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/i18n/examples/basic.js):

```js
import {
  LANG,
  i18nReg,
  i18nReset,
  langConf,
  langSet,
  onLang
} from '@webc.site/i18n'

const PACKS = {
    zh: [['Witamy', ['Witaj,', 0]]],
    en: [['Welcome', ['Hello, ', 0]]]
  },
  tick = () => new Promise((done) => setTimeout(done, 0))

// Konfiguracja obsługiwanych języków, języka początkowego oraz asynchronicznego loadera pakietów językowych
langConf({
  lang_li: ['zh', 'en'],
  lang: 'zh',
  prod_load: async (code) => PACKS[code]
})

const unWatch = onLang((code) => console.log('lang:', code)),
  unComp = i18nReg(0, ([title, greet]) => {
    console.log(LANG, '->', title, '|', greet('WebC'))
  })

await tick()
// Po przełączeniu języka automatycznie pobiera pakiet docelowego języka i ponownie uruchamia aktywne wywołania zwrotne komponentów
langSet('en')
await tick()

unComp()
unWatch()
i18nReset()
```

## Interfejs

### Zmienne stanu

- `LANG`: tylko do odczytu – eksportuje aktualnie obowiązujący kod języka
- `LANG_LI`: tylko do odczytu – eksportuje pełną listę dostępnych języków z konfiguracji

### langConf

`langConf(opts)` – inicjalizuje lub aktualizuje konfigurację runtime; przyjmuje nazwany obiekt konfiguracyjny:

- `lang_li`: tablica kodów dostępnych języków
- `lang`: wymuszony język początkowy; po pominięciu odczytuje kolejno `localStorage.L`, `lang_li[0]` lub stosuje domyślnie `'zh'`
- `from_lang`: kod języka źródłowego (fallback)
- `lang_map`: obiekt mapowania kodów języków na adresy pakietów językowych w środowisku produkcyjnym
- `base`: przedrostek ścieżki względnej pakietów produkcyjnych, domyślnie `'/'`
- `dev_base`: przedrostek ścieżki pobierania per komponent w trybie deweloperskim, domyślnie `'/_i18n/'`
- `prod_load` / `dev_load`: niestandardowy asynchroniczny loader, przeznaczony do mostka międzywątkowego lub testów pamięci

### langSet

`langSet(code)` – przełącza aktualny język, aktualizuje pamięć lokalną i synchronizuje do innych kart o tym samym pochodzeniu przez `BroadcastChannel('webc:lang')`, po czym powiadamia wszystkich subskrybentów.

### onLang

`onLang(fn)` – rejestruje globalne wywołanie zwrotne zmiany języka; jeśli `LANG` jest już zainicjalizowany, wykonuje się natychmiast raz i zwraca funkcję odpięcia.

### $i18n

Funkcja znacznika z fazy kompilacji. Bez przerobienia przez [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) jej bezpośrednie wywołanie w czasie runtime rzuci wyjątek.

### Interfejs runtime produktów kompilacji

Poniższe funkcje są generowane i wywoływane automatycznie przez wtyczkę kompilatora lub pakietowca niezależnych komponentów:

- `i18nComp(meta_url, from_lang, lang_li, base_rel, apply)` – samowystarczalny binder ładowania na żądanie dla komponentów eksportowanych niezależnie i za URL online; gdy `langConf` nie został wywołany jawnie, dopasowuje język początkowy kolejno z `localStorage.L`, `navigator.language` i `from_lang`, ładuje i cacheuje pakiet językowy według `new URL(base_rel + lang + '.js', meta_url)`
- `i18nReg(comp_id, apply)` – binder trybu produkcyjnego całego pakietu przypisujący ID komponentu; po pobraniu całego pakietu wywołuje `apply` z `bundle_li[comp_id]`, z numerem sekwencyjnym żądania zapobiegającym nieuporządkowanemu nadpisaniu w równoległości
- `i18nDev(comp_key, apply)` – tryb deweloperski: pobiera wpis pojedynczego komponentu według `comp_key` i rejestruje hook odświeżania numeru wersji
- `i18nDevDrop(comp_key)` – w trybie deweloperskim inkrementuje numer wersji komponentu, czyści cache tego komponentu i natychmiast ponownie pobiera aktualny wpis
- `devUrl(comp_key, code)` – oblicza URL żądania pakietu deweloperskiego z parametrem `?v=` do omijania cache
- `i18nApply(code, bundle_li)` – po otrzymaniu danych z tła przez główny wątek Lynx, wstrzykuje je do cache produkcyjnego i aplikuje język
- `i18nReset()` – resetuje cache runtime, zamyka `BroadcastChannel` i czyści stan subskrypcji oraz konfiguracji, służąc do izolacji w testach jednostkowych

### tplBind

Import z `@webc.site/i18n/tpl.js`:

- `tplBind(entry_li)` – mapuje kompaktową tablicę fragmentów Lynx (zwykła liczba całkowita oznacza indeks interpolacji argumentu surowego, tablica jednoelementowa `[idx]` oznacza interpolację z escape'owaniem HTML) do wywoływalnego stringa lub funkcji zamkniętej.
