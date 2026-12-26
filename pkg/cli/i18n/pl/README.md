# @webc.site/cli

Narzędzie wierszowej komendy `webc`, odpowiedzialne za generowanie szkieletu komponentów, debugowanie z aktualizacją na żywo, dwustopniowe budowanie niezależnych komponentów Web, synchronizację komponentów opartą na Git i symbolicznych połączeniach względnych, kompilację tłumaczeń wielojęzycznych oraz budowanie statycznej witryny demonstracyjnej.

Każda podkomenda jest eksportowana jako moduł według ścieżki i może być wywoływana programowo w skryptach Node lub Bun.

## Instalacja

Zainstaluj globalne narzędzie wiersza poleceń (należy najpierw zainstalować [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

## Użycie

Utwórz i podglądaj pojedynczy komponent lub pełny serwis demonstracyjny:

```sh
# Generowanie komponentu, stylów, wpisów i szablonu demonstracyjnego w ui/Alert
webc new Alert

# Uruchom serwer deweloperski całego serwisu demonstracyjnego
webc dev

# Uruchom serwer debugowania pojedynczego komponentu
webc dev Copy
```

Dwustopniowe budowanie niezależnych komponentów lub synchronizacja komponentów przez symboliczne połączenia z repozytorium `webc` w katalogu nadrzędnym.

```sh
# Krok 1: Skompiluj ui/ do czytelnych, o ścieżkach względnych, niezależnych od npm komponentów do pobrania (dist/dl)
webc dl

# Krok 2: Wygeneruj z dist/dl skompresowane i importowalne przez URL online artefakty publikacji CDN/npm (dist/pub)
webc pub

# Klonuje lub aktualizuje ../webc w katalogu nadrzędnym, skanuje odniesienia projektu i łączy komponenty wraz z zależnościami przenośnymi do ext/webc za pomocą symbolicznych połączeń
webc add

# Jawnie łączy wybrane komponenty symbolicznym połączeniem lub pomija git pull, ponownie wykorzystując lokalne repozytorium
webc add Copy --no-pull
```

Tłumaczenie i budowanie witryny demonstracyjnej lub pakietu językowego:

```sh
# Zweryfikuj składnię .nt i wykonaj tłumaczenie inkrementalne za pomocą @i18n.site/sdk
webc tran

# Skompiluj wyłącznie pakiety językowe do dist/i18n
webc i18n

# Budowanie niezależnej witryny demonstracyjnej (jednoczesny eksport pakietu komponentów online /c/ oraz pakietu językowego demonstracyjnego z leniwym ładowaniem per komponent), z możliwością uruchomienia lokalnego podglądu
webc site --preview
```

## Parametry wiersza poleceń

### `new <name>`

Wielkość pierwszej litery decyduje o typie szkieletu. Istniejące katalogi nie zostaną nadpisane.

- `webc new motionCurve` używa nazewnictwa camelCase, generuje wejście do czystego skryptu `_.js` oraz wstrzymany do publikacji plik `i18n/<from>/README.md`.
- `webc new Alert` używa nazewnictwa PascalCase, generuje wejście do komponentu, style, dokumentację, wpis terminu komponentu i samodzielne demo.

- `<name>`: wymagany argument pozycyjny, nazwa komponentu
- `--ui-dir`: katalog główny biblioteki komponentów, domyślnie `ui`
- `--from`: kod języka źródłowego, domyślnie `zh`
- `--cat`: nazwa kategorii zapisywana do `site/compGroup.js` (domyślnie w formacie camelCase przypisywana do `cat_js`)

### `check`

Jednolicie wykonuje sprawdzanie jednostek stylów, statyczne strażniki konwencji repozytorium, walidację dowiązania symbolicznego `ext/webc` (jeśli istnieje, według katalogu nadrzędnego `../webc/ui`) oraz `knip`. W przypadku wyjątku kończy się niezerowym statusem zakończenia.

### `dev [comp]`

Uruchomienie serwera deweloperskiego do izolowanego debugowania pojedynczego komponentu lub do budowania witryny demonstracyjnej.

- `[comp]`: opcjonalna nazwa komponentu, po pominięciu uruchamia serwis demonstracyjny całej witryny
- `--ui-dir`: katalog główny biblioteki komponentów, domyślnie `ui`
- `--site-dir`: katalog kodu źródłowego serwisu demonstracyjnego, domyślnie `site`
- `--conf, -c`: ścieżka do pliku konfiguracyjnego witryny, domyślnie odczytywany jest plik `<site-dir>/site.nt`
- `--from`: kod języka źródłowego, domyślnie `zh`
- `--port`: Port debugowania Web, domyślnie `3000`
- `--host`: adres hosta nasłuchiwania, domyślnie `127.0.0.1`

### `dl`

Budowanie w kroku 1: kompiluje katalog komponentu do czytelnej, niezależnej od npm struktury ESM (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, wspólny runtime `_/` oraz `manifest.json`).

- `--ui-dir`: katalog główny biblioteki komponentów, domyślnie `ui`
- `--from`: kod języka źródłowego, domyślnie `zh`
- `--out`: katalog wyjściowy, domyślnie `dist/dl`
- `--tran`: przed budowaniem wykonuje inkrementalne tłumaczenie `tran`, domyślnie `false`

### `pub`

Budowanie w kroku 2: odczytuje wyłącznie katalog wyjściowy `dl`, generuje dwupiętrowy pakiet publikacji z rootem zawierającym skompresowany `<Comp>.js` (inline CSS, deduplikacja i dzielenie `svg/<hash>.js`, katalog pojedynczego komponentu `i18n/<Comp>/<lang>.js`) oraz podkatalogiem `dl/`.

- `--dl`: katalog wyników budowania kroku 1, domyślnie `dist/dl`
- `--out`: katalog wyjściowy pakietu publikacji, domyślnie `dist/pub`
- `--name`: nazwa pakietu w generowanym `package.json`, domyślnie `@webc.site/ui`
- `--ver`: określa numer wersji pakietu, po pominięciu odczytuje z `package.json` bieżącego katalogu roboczego lub używa `0.1.0`

### `add [comp..]`

Automatycznie klonuje lub wykonuje fast-forward pull repozytorium `webc` w katalogu nadrzędnym projektu hostującego (domyślnie `../webc`), skanuje źródła projektu i włączone widoki wbudowane w `site.nt`, a następnie łączy wymagane komponenty wraz z zależnościami przenośnymi do `ext/webc` za pomocą symbolicznych połączeń względnych. Jeśli w obszarze roboczym istnieją niezatwierdzone zmiany lub brak jest połączenia z internetem, zachowuje lokalną kopię i kontynuuje synchronizację symbolicznych połączeń.

- `[comp..]`：opcjonalny parametr pozycyjny; po pominięciu automatycznie skanuje odniesienia projektu, po podaniu tworzy symboliczne połączenia dla wskazanego komponentu wraz z zależnościami przenośnymi
- `--ext, --out`：docelowy katalog zewnętrznych komponentów, domyślnie `ext/webc`
- `--from`：jawne wskazanie lokalnego katalogu `ui`, pomijając `git clone` i `git pull`
- `--repo`：adres repozytorium Git używany podczas klonowania `webc`, domyślnie `https://atomgit.com/anydb/webc.git`
- `--site-dir`：katalog konfiguracji i wejścia witryny do skanowania włączonych widoków wbudowanych, domyślnie `site`
- `--pull` / `--no-pull`：czy wykonywać `git pull`, gdy repozytorium `webc` już istnieje w katalogu nadrzędnym, domyślnie `true`
- `--list`：wyświetla listę komponentów połączonych symbolicznie wraz ze statusem
- `--check`：weryfikuje, czy nie występują zwisające, błędne lub konfliktowe symboliczne połączenia; przy nieprawidłowościach kończy proces niezerowym kodem wyjścia
- `--prune`：usuwa symboliczne połączenia, które nie są już odniesione przez źródła projektu ani przez zależności przenośne

Komponenty korzystające z wielu języków odwołują się do `$i18n/_.js` za pomocą względnych importów. `webc dl` kompiluje wejście komponentu, pomocnicze moduły JS referencjonowane przez wejście oraz makro `$i18n` w `default.js`. `webc add` automatycznie łączy ten moduł wraz z zależnościami przenośnymi; przy jednorazowym połączeniu użyj `webc add '$i18n'`, po opublikowaniu do CDN odpowiada `$i18n.js`.

### `site [mode]`

Wybierz tryb budowania za pomocą `webc site app`, `webc site page` lub `webc site s3`. W przypadku pominięcia budowany jest tryb `page`. W repozytorium `bun site` może zastąpić `webc site`.

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev.html
    zh/doc/dev.md
    llms.txt
    zh/llms.txt
    sitemap.xml
    zh/sitemap.xml.gz
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
```

- Tryb `app` jest przeznaczony do WebView na telefonach. Punkt wejściowy to ścieżka w formacie `#/zh/doc/dev`. Dane stron, demonstracje, wpisy słownikowe i zależności kodu są łączone w jeden plik JS. Style są osadzane w pakiecie, wykorzystuje się czcionki systemowe. Interfejsy biznesowe nadal są dostarczane przez aplikację.
- `page` wdraża cały katalog `page/` do katalogu głównego witryny. Serwer musi zmapować `/zh/doc/dev` na `/zh/doc/dev.html`. Nawigacja wewnątrz witryny ładuje JSON na żądanie. Zachowano obsługę 404, RSS, mapy witryny, ikon oraz pakietu komponentów `/c/`.
- `S3` jest budowany wyłącznie w pamięci. Domena zasobów dostarcza zasoby z haszem oraz treść `<hash>.md`, a strona główna dostarcza strony, indeksy i mapy witryn. Domena zasobów musi zezwalać stronie głównej na odczyt cross-origin. Strona startowa wykorzystuje `index.html`, a pozostałe strony bezpośrednio używają kluczy obiektów, np. `zh`, `zh/doc/dev`. Stare linki `/zh/` przekierowują do `/zh` kodem 301 z zachowaniem parametrów zapytania.

Oba tryby online publikują w katalogu głównym witryny pliki [llms.txt](https://llmstxt.org/) oraz `sitemap.xml`. Model wybiera język na podstawie `/llms.txt`, a następnie szuka odpowiadającej mu treści Markdown w `/zh/llms.txt`. Wyszukiwarki muszą przesłać wyłącznie `/sitemap.xml`, w którym wymieniono fragmenty gzip dla każdego języka. Adres treści dla `page` ma postać `/zh/doc/dev.md`, a adres treści dla `s3` składa się z wartości `s3.prefix` i nazwy pliku. Upewnij się, że treść jest publicznie dostępna do odczytu.

Ustawienia publikacji zapisz w `site/site.nt`; pole `url` służy do generowania kanonicznych adresów i linków absolutnych w indeksie.

```nt
url: https://webc.site
out: dist/site
from: zh

lang:
  default: en
  order:
    - en
    - zh

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- `out` określa katalog główny wyjściowy dla `page` i `app`. `from` określa język źródłowy stosowany podczas skanowania stron i tłumaczenia.
- `lang.default` to język używany, gdy język odwiedzającego nie został dopasowany; domyślnie `en`, musi być językiem wspieranym przez witrynę. `lang.order` określa priorytetowy porządek menu językowego.
- Gdy tłumaczenie opublikowanej strony jest brakujące, puste lub oznaczone jako szkic, kompilacja wypisze wszystkie brakujące pozycje za jednym razem i zachowa poprzedni katalog publikacji.
- `page.prefix` określa ścieżkę zasobów; domyślnie `/a/`. Po zmianie na `/static/` zasoby będą również zapisywane w `page/static/`.
- W `s3.prefix` podaj niezależną domenę zasobów oraz ścieżkę. Przed publikacją zastąp przykładową domenę. Ustawienie `s3.extensionless` na `false` zachowuje oryginalne rozszerzenia plików wszystkich typów.
- W `page` można ustawić `cdn_out`, aby wskazać osobny katalog wyjściowy dla zasobów. Katalog jest interpretowany względem katalogu roboczego i czyszczony podczas budowania — należy użyć dedykowanego katalogu.
- Ustawienie `tran: true` na najwyższym poziomie konfiguracji umożliwia uruchomienie tłumaczenia przyrostowego przed lokalną kompilacją. W trybie S3 odczytywane są wyłącznie istniejące tłumaczenia.

`publish.js` i `site.nt` znajdują się w tym samym katalogu i są ładowane podczas tworzenia wersji. Poniższy przykład powoduje, że Page dołącza zależności, a S3 ładuje określoną wersję `lang` z jsDelivr. Jeśli Page również używa tego samego mapowania, należy dodać `page: { importmap }` do eksportowanego obiektu.

```js
const importmap = {
  '@i18n.site/lang/': 'https://cdn.jsdelivr.net/npm/@i18n.site/lang@0.3.0/'
}

export default {
  s3: { importmap }
}
```

- Klucze w `importmap` mogą dokładnie odpowiadać modułowi lub, w przypadku prefiksów pakietów kończących się ukośnikiem (`/`), odpowiadać podścieżkom. Wartości mapowania prefiksów również muszą kończyć się ukośnikiem. W przypadku pominięcia mapowania używane są lokalne zależności dołączane do pakietu. App zawsze dołącza zależności.
- W pliku `publish.js` skonfiguruj `s3.publish(assets, pages)`. Builder gromadzi w pamięci pełną listę i czeka na zakończenie wywołania zwrotnego publikacji. W obu grupach obiektów kluczem jest ścieżka, a wartością `[Buffer, typ MIME]`. Gdy wywołanie zwrotne nie jest skonfigurowane, następuje tylko budowanie.
- S3 generuje i kompresuje HTML w zależności od języka. Strony ładują style, mapowania importów i skrypty aplikacyjne przez stały plik `/B.js`. Linki wielojęzyczne są zapisywane w mapie witryny.
- Podczas publikowania ustaw `Content-Type` według typu obiektu. Najpierw wgraj zasoby z hashem. Przy pierwszym wdrożeniu najpierw zapisz `B.js`, a następnie zwykłe strony i stronę główną. Przy kolejnych publikacjach przełącz `B.js` po stronie głównej. Dla `/B.js` ustaw `Cache-Control: no-store` i spraw, aby CDN oraz service worker pomijały cache.
- `webc site s3 --preview` udostępnia strony i zasoby statyczne bezpośrednio z pamięci, pomijając wywołanie zwrotne publikacji. Poza ścieżką główną adresy kończące się ukośnikiem są przekierowywane kodem 301 na adres bez końcowego ukośnika, z zachowaniem parametrów zapytania.
- Nazwy zasobów pochodzą z haszu ostatecznej zawartości. Budowniczy najpierw przetwarza pliki, do których odwołano się, a następnie przepisuje odwołania i oblicza hasz plików wyższego poziomu. Jeśli w podziałach na fragmenty powstanie cykl, budowanie zakończy się błędem i wyświetlony zostanie łańcuch odwołań.

```sh
webc site app
webc site page --preview
webc site s3
```

- Opcja `--conf` lub `-c` określa plik konfiguracyjny witryny; domyślnie odczytywany jest `site/site.nt`.
- Opcja `--preview` uruchamia po zakończeniu budowania serwer podglądu, nasłuchujący na adresie określonym przez `preview.host` i `preview.port`.

### `i18n`

Skanuje wszystkie terminy komponentów w katalogu i kompiluje pakiety językowe — w trybie deweloperskim według modułu komponentu, w trybie produkcyjnym z hashem treści.

- `--dir`: tablica katalogów do skanowania, domyślnie `['ui']`
- `--from`: kod języka źródłowego fallback, domyślnie `zh`
- `--mode`: tryb kompilacji, obsługuje `prod` i `dev`, domyślnie `prod`
- `--suffix`: sufiks nazwy pliku pakietu produkcyjnego, ustawienie pustego ciągu daje nazwę z samym hashem, domyślnie `.js`
- `--out`: lokalny katalog wyjściowy, domyślnie `dist/i18n`
- `--s3`: przesyła pakiety językowe produkcyjne do obiektowego magazynu i zapisuje zwrócony link w `lang_map`, domyślnie `false`
- `--tran`: przed kompilacją wywołuje `tran` do tłumaczenia terminów, domyślnie `false`
- `--include-demo`: czy zawierać terminy z katalogu `demo`, domyślnie `false`

### `tran`

Najpierw za pomocą [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) weryfikuje składnię jednowarstwowych `.nt` i zmienne interpolacji, następnie wywołuje [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) do tłumaczenia terminów i dokumentacji.

- `--dir`: tablica katalogów do tłumaczenia, gdy pusta i istnieje `i18n.nt`, wykonuje według reguł pliku konfiguracyjnego
- `-c, --conf`: określa ścieżkę pliku konfiguracyjnego zadania
- `--from`: kod języka źródłowego, domyślnie `zh`
- `-t, --to`: określa tablicę kodów języków docelowych, obsługuje separację przecinkiem lub wielokrotne przekazanie parametru
- `--api-conf`: ścieżka pliku konfiguracyjnego interfejsu modelu (domyślnie odczytuje `I18N_API_CONF` lub katalog konfiguracyjny systemowy `i18n.site/api.nt`)
- `-j, --jobs`: globalny limit równoległego tłumaczenia
- `--theirs`: przy istnieniu markerów konfliktu Git priorytetowo stosuje stronę łączenia, domyślnie `false`
- `--purge`: czyści bufor tłumaczeń w katalogu docelowym i kończy działanie, bez wywoływania interfejsu tłumaczenia, domyślnie `false`
- `--check`: przed tłumaczeniem wykonuje weryfikację struktury `.nt`, można pominąć przez `--no-check`, domyślnie `true`
- `--plain`: wymusza wypisywanie postępu tłumaczenia linia po linii, domyślnie terminal automatycznie odświeża pasek postępu, domyślnie `false`
- `--quiet`: wyłącza bieżące wypisywanie postępu tłumaczenia, domyślnie `false`
- `--retry`: Liczba rund automatycznego ponownego tłumaczenia w przypadku niepowodzenia niektórych plików, domyślnie `3`

## Interfejs programistyczny

Moduły poszczególnych podpoleceń znajdują się w `@webc.site/cli/cmd/`. Domyślne eksportowane funkcje przyjmują obiekt opcji lub argumenty pozycyjne, a nazwy parametrów odpowiadają notacji snake-case odpowiednich opcji wiersza poleceń.

- `cmd/new.js`: `new(name, cwd = process.cwd(), ui_dir = 'ui', from_lang = 'zh')` — tworzy katalog komponentu i zwraca jego ścieżkę bezwzględną.
- `cmd/dev.js`：`dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, cache_dir, port, host })`, domyślnie `comp` jest puste, `port` to `3000`, `host` to `127.0.0.1`. Zwraca `{ web, url }`; w trybie całej witryny dodatkowo zawiera znormalizowany `conf`.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })` — domyślnie zapisuje do `dist/dl` i zwraca `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })` — domyślnie odczytuje z `dist/dl`, zapisuje do `dist/pub`, nazwa pakietu to `@webc.site/ui`, zwraca `{ out_dir, name, version, comp_li }`.
- `cmd/add.js`：`add(name_li = [], { cwd, ext, from, repo, site_dir, pull, spawnFn })`, klonuje lub pobiera repozytorium `webc` w katalogu nadrzędnym i łączy komponenty wraz z zależnościami przenośnymi za pomocą symbolicznych połączeń względnych, zwraca `{ created, skipped, repo, action }`; eksportuje również `addCheck(cwd, ext_dir, from)`, `addPrune(cwd, ext_dir, from, site_dir)` oraz stałe statusów `ST_OK`, `ST_WRONG`, `ST_REAL`, `ST_BROKEN`.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })` — domyślnie skanuje `['ui']`, tryb `prod`, zapisuje do `dist/i18n`, zwraca `{ manifest, lang_map, asset_li, diag_li }`.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. Gdy `clear` jest prawdą, zwraca `{ cleared }`; w przeciwnym razie zwraca wyniki tłumaczenia SDK. `on_progress(ev)` odbiera zdarzenia postępu, których pola to `kind`, `done`, `total`, `hit`, `fail`, `out` i `msg`. Moduł eksportuje również `progressRender(plain, out)`, zwracającą funkcję zwrotną do renderowania postępu.
- `cmd/site.js`: `site(cwd)` zwraca zadanie budowania witryny z skonfigurowanymi funkcjami zwrotnymi tłumaczenia i publikacji komponentów; można kontynuować łańcuchowanie i wywołać `build()`.

Wartości domyślne opcji są centralizowane w `@webc.site/cli/const.js`, w tym `DEFAULT_UI_DIR`, `DEFAULT_SITE_DIR`, `DEFAULT_EXT_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_PKG`, `DEFAULT_WEBC_REPO`, `DEFAULT_SUFFIX` oraz `DEFAULT_RETRY`.

## Pliki konfiguracyjne

### Konfiguracja zadania tłumaczenia `i18n.nt`

Przy uruchomieniu `webc tran` bez podania `--dir` szuka `i18n.nt` w bieżącym katalogu roboczym:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: ścieżka katalogu `i18n` do skanowania lub wzorzec dzikich znaków
- `from`: kod języka źródłowego
- `to`: lista kodów języków docelowych, po pominięciu tłumaczy do wszystkich obsługiwanych języków

Konfiguracja interfejsu modelu `api.nt`, słownik terminologiczny `i18n.term.nt` i mechanizm buforowania tłumaczeń są centralnie zarządzane przez [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

### Zmienne środowiskowe przesyłania do obiektowego magazynu

Podczas uruchamiania `webc i18n --s3` pakiety językowe są przesyłane na podstawie haszu zawartości za pomocą [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up). Opcja `--suffix` decyduje, czy zapisywane będą obiekty z rozszerzeniem, czy bez rozszerzenia.
