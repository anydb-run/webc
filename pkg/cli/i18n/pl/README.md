# @webc.site/cli

Narzędzie wierszowej komendy `webc`, odpowiedzialne za generowanie szkieletu komponentów, debugowanie z aktualizacją na żywo, dwustopniowe budowanie niezależnych komponentów Web, synchronizację komponentów opartą na Git i symbolicznych połączeniach względnych, kompilację tłumaczeń wielojęzycznych oraz budowanie statycznej witryny demonstracyjnej.

Skrypt budowania korzysta z interfejsu witryny za pomocą `@webc.site/site`. Konfiguracja sprawdzania projektu jest importowana z `@webc.site/cli/knip.js`.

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
# Krok pierwszy: skompiluj ui/ do pobieralnych komponentów (dist/dl) w czytelnej formie, z relatywnymi ścieżkami i zachowaniem niezbędnych zewnętrznych zależności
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

# Zbuduj i wyświetl podgląd statycznej witryny
webc site --preview
```

## Parametry wiersza poleceń

### Utwórz witrynę

```sh
webc init demo --pages home,doc,blog,about
cd demo
bun install
bun run add
bun run check
bun run build
```

Powiąż lokalny pakiet narzędzi za pomocą `--local /path/to/webc`. Komponenty są łączone symbolicznie z tego samego kodu źródłowego; w trybie offline uruchom `bun run add --no-pull`. Jeśli potrzebujesz listy komponentów i stron szczegółowych, dodaj `ui` do `--pages`. Nowe komponenty domyślnie mają status szkicu; do debugowania można najpierw użyć `webc dev Alert`.

### `new <name>`

Wielkość pierwszej litery decyduje o typie szkieletu. Istniejące katalogi nie zostaną nadpisane.

- `webc new motionCurve` używa nazewnictwa camelCase, generuje wejście do czystego skryptu `_.js` oraz wstrzymany do publikacji plik `i18n/<from>/README.md`.
- `webc new Alert` używa nazewnictwa PascalCase, generuje wejście do komponentu, style, dokumentację, wpis terminu komponentu i samodzielne demo.

- `<name>`: wymagany argument pozycyjny, nazwa komponentu
- `--ui-dir`: katalog główny biblioteki komponentów, domyślnie `ui`
- `--from`: język źródłowy; domyślnie korzysta z wartości `from` witryny, a w przypadku braku konfiguracji używany jest `zh`
- `--cat`: Nazwa kategorii zapisywana do pliku `site/compGroup.js`. Domyślnie narzędzia w notacji camelCase są przypisywane do `cat_js`, a komponenty w notacji PascalCase do `cat_ui`. Adapter `.api` podąża za komponentem o tej samej nazwie.

### `check`

`webc check` oraz hook commita wspólnie korzystają z jednostek stylów, reguł kodowania, zależności komponentów, linków symbolicznych i sprawdzania Knip. Strona demonstracyjna komponentów sprawdza, czy publiczne komponenty i ich demonstracje nie zależą od wersji roboczych. Zarówno podczas tworzenia, jak i sprawdzania komponentów odczytywana jest tablica `GROUP_LI` z pliku `site/compGroup.js`; nazwy w komentarzach nie są traktowane jako zarejestrowane.

- `import-cycle` wypisuje pętle zamknięte utworzone przez statyczne importy i ponowne eksporty. Importy dynamiczne, wywołania `require` oraz zasoby odczytywane według oryginalnej treści lub adresu nie biorą udziału w ocenie.
- `import-layer` wskazuje odwołania między warstwami. Komponenty nie mogą odwoływać się do strony, backendu ani narzędzi budujących; strona nie może bezpośrednio odwoływać się do backendu; pakiety narzędziowe nie mogą odwoływać się do projektu strony ani backendu. Importy dynamiczne również przestrzegają tych granic.

Plik `knip.config.js` w głównym katalogu projektu importuje współdzieloną konfigurację z `@webc.site/cli/knip.js`. `siteKnip(import.meta.dirname)` rejestruje faktycznie istniejące punkty wejściowe budowy oraz widoki włączone przez trasy. Knip rozpoznaje testy na podstawie wpisu `bun test` w `package.json`. Komponenty i punkty wejściowe demonstracji są oznaczane jako niezależne moduły dopiero po włączeniu ich wyświetlania. Funkcje pomocnicze nadal muszą mieć rzeczywiste miejsca wywołań.

### `dev [comp]`

Uruchom serwer deweloperski do izolowanego debugowania pojedynczego komponentu lub do pracy nad witryną prezentującą. Jeśli nie podano `--from`, używany jest język źródłowy witryny; niezależne biblioteki komponentów domyślnie korzystają z `zh`.

- `[comp]`: opcjonalna nazwa komponentu, po pominięciu uruchamia serwis demonstracyjny całej witryny
- `--ui-dir`: katalog główny biblioteki komponentów, domyślnie `ui`
- `--site-dir`: katalog kodu źródłowego serwisu demonstracyjnego, domyślnie `site`
- `--conf, -c`: ścieżka do pliku konfiguracyjnego witryny, domyślnie odczytywany jest plik `<site-dir>/site.nt`
- `--from`: język źródłowy; domyślnie korzysta z wartości `from` witryny, a w przypadku braku konfiguracji używany jest `zh`
- `--port`: Port debugowania Web, domyślnie `3000`
- `--host`: adres hosta nasłuchiwania, domyślnie `127.0.0.1`

### `dl`

Status publikacji określa się na podstawie `i18n/<from>/README.md` w języku źródłowym. Komponenty z `publish: false` nie trafiają do pakietu pobieralnego. Jeśli publiczny komponent bezpośrednio lub pośrednio zależy od szkicu, polecenie zgłosi błąd przed wyczyszczeniem katalogu wyjściowego i wyświetli listę zależności.

Skompiluj komponenty gotowe do publikacji do czytelnych, niezależnych katalogów ESM z zachowaniem niezbędnych zewnętrznych zależności (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, współdzielony czas uruchomienia `_/` oraz `manifest.json`).

- `--ui-dir`: katalog główny biblioteki komponentów, domyślnie `ui`
- `--from`: język źródłowy; domyślnie korzysta z wartości `from` witryny, a w przypadku braku konfiguracji używany jest `zh`
- `--out`: katalog wyjściowy, domyślnie `dist/dl`
- `--tran`: przed budowaniem wykonuje inkrementalne tłumaczenie `tran`, domyślnie `false`

### `pub`

Odczytaj pakiet pobieralny na podstawie nazw plików i sum kontrolnych z `dl/manifest.json`, ignorując pliki spoza listy. W przypadku brakujących plików, nieprawidłowych ścieżek lub niezgodnych sum kontrolnych operacja zostaje przerwana. Wygeneruj dwupoziomowy pakiet publikacyjny: katalog główny zawierający skompresowane pliki `<Comp>.js` (z dołączonym CSS, zdeduplikowanymi i rozdzielonymi plikami `svg/<hash>.js` oraz katalogiem `i18n/<Comp>/<lang>.js` dla pojedynczego komponentu) oraz podkatalog `dl/`.

- `--dl`: katalog wyników budowania kroku 1, domyślnie `dist/dl`
- `--out`: katalog wyjściowy pakietu publikacji, domyślnie `dist/pub`
- `--name`: nazwa pakietu w generowanym `package.json`, domyślnie `@webc.site/ui`
- `--ver`: określa numer wersji pakietu, po pominięciu odczytuje z `package.json` bieżącego katalogu roboczego lub używa `0.1.0`

### `add [comp..]`

W katalogu nadrzędnym projektu gospodarza automatycznie klonuje lub przyspiesza pobieranie repozytorium `webc` (domyślnie `../webc`), skanuje kod źródłowy projektu, skonfigurowane style i włączone wbudowane widoki, a następnie tworzy linki symboliczne do wymaganych komponentów oraz ich zależności przechodnich, umieszczając je w katalogu `ext` pod `site.nt` za pomocą ścieżek względnych. Podczas czyszczenia linków symbolicznych używana jest ta sama lista punktów wejściowych. Jeśli w obszarze roboczym znajdują się niezatwierdzone zmiany, pobieranie jest pomijane. Niepowodzenie pobierania powoduje błąd; można jawnie użyć `--no-pull`, aby wybrać lokalną kopię.

- `[comp..]`：opcjonalny parametr pozycyjny; po pominięciu automatycznie skanuje odniesienia projektu, po podaniu tworzy symboliczne połączenia dla wskazanego komponentu wraz z zależnościami przenośnymi
- `--ext, --out`: katalog docelowy; nadpisuje wartość `ext` witryny, a w przypadku braku konfiguracji używany jest `ext/webc`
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
- `page` wdraża cały katalog `page/` do katalogu głównego witryny. Serwer musi mapować `/zh/doc/dev` na `/zh/doc/dev.html`. Przeskoki wewnątrz witryny ładują JSON na żądanie. Zachowaj strony 404, RSS, mapę witryny i ikony. Pakiet komponentów `/c/` jest generowany tylko wtedy, gdy włączona jest prezentacja komponentów i istnieją komponenty gotowe do publikacji.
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
- `page` może ustawiać `cdn_out` w celu określenia osobnego katalogu wyjściowego dla zasobów. Katalog wyjściowy jest interpretowany względem katalogu roboczego. Należy używać dedykowanego katalogu; po pomyślnym zakończeniu budowania zostanie on w całości zastąpiony.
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

Podczas budowy produkcyjnej komponenty lokalne i zewnętrzne są filtrowane zgodnie ze specyfikacją języka źródłowego; podczas skanowania głównego katalogu projektu wersje robocze są również wykluczane. Jawne wskazanie katalogu wersji roboczych powoduje błąd. Słownik deweloperski może zawierać wersje robocze, ale nie można ich przesyłać. Polecenie wypisuje mapowanie języka na nazwy plików.

- `--dir`: tablica katalogów do skanowania, domyślnie `['ui']`
- `--from`: język źródłowy; domyślnie korzysta z wartości `from` witryny, a w przypadku braku konfiguracji używany jest `zh`
- `--mode`: tryb kompilacji; obsługiwane są `prod`, `comp` i `dev`, domyślnie `prod`
- `--suffix`: sufiks nazwy pliku pakietu produkcyjnego, ustawienie pustego ciągu daje nazwę z samym hashem, domyślnie `.js`
- `--out`: lokalny katalog wyjściowy; domyślnie `.cache/i18n` w trybie deweloperskim i `dist/i18n` w pozostałych trybach.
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
