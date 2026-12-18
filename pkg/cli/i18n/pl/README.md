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

Uruchom `webc add api`, aby zainstalować domyślne konfiguracje żądań witryny, kodów weryfikacyjnych i wyskakujących okienek logowania. Każdy moduł zaangażowany w inicjalizację zachowuje własny plik `default.js`; po wprowadzeniu lokalnych modyfikacji ponowna instalacja zachowa te zmiany. Użycie `--force` nadpisze lokalne modyfikacje. Szczegóły: [inicjalizacja całej witryny](https://webc.site/zh/ui/api).

W dwóch krokach zbuduj niezależny komponent i pobierz go do docelowego katalogu.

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

Komponenty wielojęzyczne zależą od `$i18n/_.js` za pomocą relatywnych importów. `webc dl` kompiluje punkty wejściowe komponentów, pomocnicze moduły JS referowane przez punkty wejściowe oraz makra `$i18n` w `default.js`. `webc add` automatycznie instaluje ten moduł; przy samodzielnej instalacji użyj `webc add '$i18n'`. Po opublikowaniu do CDN odpowiada mu plik `$i18n.js`.

### `site [mode]`

Wybierz tryb budowania za pomocą `webc site app`, `webc site page` lub `webc site s3`. W przypadku pominięcia budowany jest tryb `page`. W repozytorium `bun site` może zastąpić `webc site`.

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev/index.html
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
  s3/
    www/
      index.html
      zh/doc/dev/index.html
      favicon.svg
      robots.txt
      sitemap.xml
    assets/<hash>
    mime.json
```

- Tryb `app` jest przeznaczony do WebView na telefonach. Punkt wejściowy to ścieżka w formacie `#/zh/doc/dev`. Dane stron, demonstracje, wpisy słownikowe i zależności kodu są łączone w jeden plik JS. Style są osadzane w pakiecie, wykorzystuje się czcionki systemowe. Interfejsy biznesowe nadal są dostarczane przez aplikację.
- Tryb `page` wdraża cały katalog `page/` w katalogu głównym witryny. Dla każdej ścieżki domyślnie generowany jest plik `index.html` w odpowiednim katalogu; odwiedzenie `/zh/doc/dev` umożliwia odczytanie zdokumentowanej strony pre-renderowanej. Nawigacja wewnątrz witryny ładuje pliki JSON w miarę potrzeby. Zachowane są strona 404, RSS, mapa witryny, ikony oraz pakiety komponentów z `/c/`.
- Tryb `s3` najpierw przesyła obiekty z katalogu `assets/` na niezależną domenę zasobów zgodnie z Content-Type określonym w `mime.json`, a następnie publikuje `www/`. Domena zasobów musi zezwalać na odczyt międzydomenowy z głównej witryny, a zakres cookies głównej witryny nie powinien obejmować domeny zasobów. Pliki HTML i SEO pozostają na głównej witrynie.

Ustawienia publikacji zapisz w `site/site.nt`; podczas zmiany trybu podawaj wyłącznie nazwę trybu.

```nt
out: dist/site
ui_dir: ui
from: zh
publish: publish.js

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- `out` to katalog główny wyjścia wspólny dla trzech trybów. `ui_dir` określa katalog biblioteki komponentów, a `from` — język źródłowy.
- `page.prefix` określa ścieżkę zasobów; domyślnie `/a/`. Po zmianie na `/static/` zasoby będą również zapisywane w `page/static/`.
- W `s3.prefix` podaj niezależną domenę zasobów oraz ścieżkę. Przed publikacją zastąp przykładową domenę. Ustawienie `s3.extensionless` na `false` zachowuje oryginalne rozszerzenia plików wszystkich typów.
- W obu trybach stron internetowych można ustawić `ext: .html`, aby zachować rozszerzenie plików stron, oraz `cdn_out`, aby określić osobny katalog wyjściowy dla zasobów. Katalog wyjściowy jest interpretowany względem katalogu roboczego; podczas budowania jest czyszczony, dlatego należy używać dedykowanego katalogu.
- Ustawienie `tran: true` na najwyższym poziomie uruchamia przed budowaniem tłumaczenie przyrostowe; domyślnie jest wyłączone.

`publish` wskazuje na plik konfiguracyjny JS znajdujący się w tym samym katalogu co `site.nt`, ładowany podczas budowania. Poniższy przykład powoduje, że Page dołącza zależności do pakietu, a S3 ładuje określoną wersję `icode` z jsDelivr. Jeśli Page również korzysta z tego samego mapowania, dodaj w obiekcie eksportu `page: { importmap }`.

```js
const importmap = {
  '@i18n.site/icode/': 'https://cdn.jsdelivr.net/npm/@i18n.site/icode@0.1.5/'
}

export default {
  s3: { importmap }
}
```

- Klucze w `importmap` mogą dokładnie odpowiadać modułowi lub, w przypadku prefiksów pakietów kończących się ukośnikiem (`/`), odpowiadać podścieżkom. Wartości mapowania prefiksów również muszą kończyć się ukośnikiem. W przypadku pominięcia mapowania używane są lokalne zależności dołączane do pakietu. App zawsze dołącza zależności.
- Domyślnie pliki są jedynie zapisywane na dysku. Aby przesyłać je podczas budowania, dodaj w konfiguracji JS sekcji `s3` funkcję `async upload(key, buf, mime)`. Zapisz `buf` bez zmian w obiekcie odpowiadającym `prefix + key`, ustawiając Content-Type na `mime`. Budowniczy czeka na zakończenie przesyłania; w przypadku niepowodzenia należy rzucić wyjątek. Zwracana wartość nie wpływa na nazewnictwo.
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
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, ext, cache_dir, port, host })` — domyślnie `comp` jest puste, `port` ma wartość `3000`, `host` wartość `127.0.0.1`. Zwraca `{ web, url }`; w trybie całej witryny zawiera również znormalizowany `conf`.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })` — domyślnie zapisuje do `dist/dl` i zwraca `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })` — domyślnie odczytuje z `dist/dl`, zapisuje do `dist/pub`, nazwa pakietu to `@webc.site/ui`, zwraca `{ out_dir, name, version, comp_li }`.
- `cmd/add.js`: `add({ comp_li, cwd, from, out, lang_li, force, fetchFn, cdn_li })` — domyślnym źródłem jest `@webc.site/ui`, a miejscem docelowym `src/ui`. `fetchFn` umożliwia zastąpienie żądań sieciowych, `cdn_li` określa listę hostów CDN. Zwraca `{ comp_li, written_li, skipped_li, kept_li, pkg_path, pkg_added, pkg_upgraded, out_dir }`.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })` — domyślnie skanuje `['ui']`, tryb `prod`, zapisuje do `dist/i18n`, zwraca `{ manifest, lang_map, asset_li, diag_li }`.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. Gdy `clear` jest prawdą, zwraca `{ cleared }`; w przeciwnym razie zwraca wyniki tłumaczenia SDK. `on_progress(ev)` odbiera zdarzenia postępu, których pola to `kind`, `done`, `total`, `hit`, `fail`, `out` i `msg`. Moduł eksportuje również `progressRender(plain, out)`, zwracającą funkcję zwrotną do renderowania postępu.
- `cmd/site.js`: `site(cwd)` zwraca zadanie budowania witryny z skonfigurowanymi funkcjami zwrotnymi tłumaczenia i publikacji komponentów; można kontynuować łańcuchowanie i wywołać `build()`.

Domyślne wartości opcji są zdefiniowane w `@webc.site/cli/const.js`, w tym `DEFAULT_UI_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_DEST`, `DEFAULT_PKG`, `DEFAULT_SUFFIX` oraz `DEFAULT_RETRY`.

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
