# @webc.site/cli

Narzędzie wiersza poleceń `webc`, odpowiedzialne za generowanie szkieletów komponentów, debugowanie z gorącym odświeżaniem, dwuetapowe budowanie niezależnych komponentów webowych, instalację i pobieranie komponentów bez użycia npm, kompilację tłumaczeń wielojęzycznych oraz budowanie statycznych witryn demonstracyjnych.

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

Dwuetapowe budowanie niezależnych komponentów bez zależności npm i pobieranie do katalogu docelowego:

```sh
# Krok 1: Skompiluj ui/ do czytelnych, o ścieżkach względnych, niezależnych od npm komponentów do pobrania (dist/dl)
webc dl

# Krok 2: Wygeneruj z dist/dl skompresowane i importowalne przez URL online artefakty publikacji CDN/npm (dist/pub)
webc pub

# Pobierz Copy wraz z komponentami zależnymi z domyślnego CDN npm do src/ui (bez modyfikacji package.json)
webc add Copy

# W razie potrzeby pobierz tylko wybrane języki z niestandardowym źródłem lub katalogiem wyjściowym
webc add I18n --lang zh,en -o public/ui --src https://example.com/c/Copy.js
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

Generowanie szkieletu komponentu wyłącznie funkcjonalnego w zadanym katalogu komponentu, jednocześnie tworzenie plików `i18n/<from>/README.md`, `i18n/<from>/_.nt`, `demo/_.js`, `demo/_.styl` oraz `demo/i18n/<from>/_.nt`.

- `<name>`: wymagany argument pozycyjny, nazwa komponentu
- `--ui-dir`: katalog główny biblioteki komponentów, domyślnie `ui`
- `--from`: kod języka źródłowego, domyślnie `zh`

### `dev [comp]`

Uruchomienie serwera deweloperskiego do izolowanego debugowania pojedynczego komponentu lub do budowania witryny demonstracyjnej.

- `[comp]`: opcjonalna nazwa komponentu, po pominięciu uruchamia serwis demonstracyjny całej witryny
- `--ui-dir`: katalog główny biblioteki komponentów, domyślnie `ui`
- `--site-dir`: katalog kodu źródłowego serwisu demonstracyjnego, domyślnie `site`
- `--conf, -c`: ścieżka do pliku konfiguracyjnego witryny, domyślnie odczytywany jest plik `<site-dir>/site.nt`
- `--from`: kod języka źródłowego, domyślnie `zh`
- `--ext`: nadpisanie rozszerzenia nazw tras witryny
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

### `add <comp..>`

Pobiera komponenty bez zależności npm i zależności transitivne z artefaktów `dl` kroku 1 do katalogu docelowego, nie modyfikując hostowego `package.json`, oraz utrzymuje `cache.csv` w katalogu wyjściowym w celu ochrony lokalnie modyfikowanych plików (przy wykryciu lokalnych zmian domyślnie pomija, nie nadpisuje).

- `<comp..>`: wymagany argument pozycyjny, obsługuje nazwę komponentu (`Copy`), nazwę pakietu z zakresem (`@scope/pkg@ver/Comp`) lub URL online
- `--from, --src`: źródło komponentu, obsługiwane nazwy pakietów npm, katalogi lokalne lub zdalne adresy HTTP, domyślnie `@webc.site/ui`
- `-o, --out`: katalog docelowy zapisu, domyślnie `src/ui`
- `--lang`: lista kodów języków do pobrania (język źródłowy fallback jest zawsze zachowywany; po pominięciu pobierane są wszystkie dostępne języki)
- `--force`: wymusza nadpisanie istniejących lokalnie modyfikowanych plików, domyślnie `false`

### `site`

Budowanie gotowej do publikacji statycznej witryny demonstracyjnej komponentów, generowanie wielojęzycznych plików HTML, `/ls/<lang>.json`, niezależnych demonstracyjnych pakietów językowych komponentów `/i18n/demo/<Comp>/<lang>.js` oraz pakietu do publikacji komponentów online `/c/`.

- `--ui-dir`: katalog główny biblioteki komponentów, domyślnie `ui`
- `--site-dir`: katalog kodu źródłowego serwisu demonstracyjnego, domyślnie `site`
- `--conf, -c`: ścieżka do pliku konfiguracyjnego witryny, domyślnie odczytywany jest plik `<site-dir>/site.nt`
- `--from`: kod języka źródłowego, domyślnie `zh`
- `--ext`: rozszerzenie linków tras (np. `.html` lub pusty ciąg znaków)
- `--out`: katalog wyjściowy, domyślnie `dist/site`
- `--suffix`: sufiks nazwy pliku pakietu językowego z hashem treści, domyślnie `.js`
- `--s3`: przesyłanie produkcyjnych pakietów językowych głównej witryny do magazynu obiektów za pomocą [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up), domyślnie `false`
- `--tran`: przed budowaniem wykonanie przyrostowego tłumaczenia za pomocą `tran` (jeśli w katalogu głównym istnieje plik `i18n.nt`, zostanie wykonane pełne tłumaczenie zgodnie z jego regułami), domyślnie `false`
- `--preview`: po zakończeniu budowania uruchomienie lokalnej usługi podglądu HTTP (z obsługą przekierowania 404), domyślnie `false`
- `--port`: port lokalnego podglądu, domyślnie `4173`
- `--host`: adres hosta lokalnego podglądu, domyślnie `127.0.0.1`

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

Przy włączeniu `--s3` pakiety językowe są przesyłane przez [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) według hashu treści, a `--suffix` decyduje o zapisie obiektu z rozszerzeniem lub bez rozszerzenia.
