# Interfejs do budowania witryny

Konfiguracja witryny, dokumenty Markdown, przykłady komponentów i zasoby publiczne są budowane jako wdrożalna statyczna witryna, a jednocześnie generowane są interaktywne wyspy ładowane na żądanie, pakiety językowe, mapa witryny i ikony. Obsługiwane są trzy tryby: `page`, `app` i `s3`.

Importuj `init` z `@webc.site/site` i przekaż katalog główny projektu. Każde wywołanie `init(cwd)` tworzy niezależne zadanie. Po wywołaniu metod `setXxx` na żądanie wykonaj `await job.build()`. Domyślnie odczytywany jest plik `site/site.nt`, a tryb budowania to `page`. Wszystkie metody konfiguracyjne zwracają bieżące zadanie, co pozwala na łańcuchowe wywołania.

## Użycie

Przykład pochodzi z [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/site/examples/basic.js):

```js
import { init } from '@webc.site/site'

// Buduje wyjście statycznych stron bez tłumaczenia i zapisywania historii
const job = init(process.cwd())
    .setMode('page')
    .setOut('dist/site')
    .setTran(false)
    .setWriteHistory(false),
  { out_dir, page_count } = await job.build()

console.log(out_dir, page_count)
```

## Metody zadania

### Dane wejściowe i tryby budowania

- `init(cwd = process.cwd())` tworzy niezależne zadanie budowania.
- `setConf(path)` określa plik konfiguracyjny witryny; jeśli nie podano ścieżki, odczytywany jest plik `site/site.nt`.
- `setSiteDir(dir)` określa katalog witryny; domyślnie jest to `site`.
- `setUiDir(dir)` określa katalog komponentów; jeśli nie podano go, używany jest `ui_dir` lub `ui` z konfiguracji.
- `setFromLang(lang)` określa język źródłowy; jeśli nie podano go, używany jest `from` lub `zh` z konfiguracji.
- `setMode(mode)` wybiera tryb `page`, `app` lub `s3`; domyślnie jest to `page`.
- `setOut(dir)` określa katalog główny wyjścia; jeśli nie podano go, używany jest `out` z konfiguracji. Rzeczywiste wyjście znajduje się w `<out>/<mode>`, a w trybie `s3` dodatkowo w podkatalogu `www`. Budowanie czyści katalog wyjściowy bieżącego trybu.
- `setCacheDir(dir)` określa katalog główny pamięci podręcznej; domyślnie jest to `.cache/webc-site`.
- `setExt(ext)` ustawia rozszerzenie ścieżek stron; domyślnie jest to pusty ciąg znaków. W trybie `app` rozszerzenia nigdy nie są dodawane.
- `setImportmap(enable = true)` kontroluje, czy używane są mapowania importu z konfiguracji; domyślnie jest włączone.
- `setExtensionless(enable)` kontroluje, czy pomijane są rozszerzenia zasobów statycznych; jeśli nie podano wartości, używana jest ta z konfiguracji. W trybie `s3` domyślnie są one pomijane.
- `setTran(enable)` kontroluje, czy przed budowaniem wywoływane jest tłumaczenie; jeśli nie podano wartości, używany jest `tran` z konfiguracji.
- `setWriteHistory(enable = true)` kontroluje, czy zapisywana jest historia stron; po wyłączeniu odczytywana jest tylko istniejąca historia.

### Zasoby statyczne

- `setCdnOut(dir)` ustawia katalog wyjściowy zasobów.
- `setCdnPrefix(prefix)` ustawia prefiks adresów zasobów; automatycznie dodawany jest ukośnik na końcu.
- `setSuffix(suffix)` określa jednolite rozszerzenie. Metody `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` i `setBinSuffix` nadpisują je dla poszczególnych typów zasobów.
- `setEmit(emit)` pozwala na niestandardowe zapisywanie zasobów. Funkcja `emit(buf, kind, ext, hash)` przyjmuje zawartość zasobu, numer typu, rozszerzenie i hasz zawartości, a zwraca klucz zasobu. Jeśli nie podano tej funkcji, zasoby są zapisywane w katalogu zasobów; w trybie `s3` wywoływana jest również funkcja `upload(key, buf, mime)`.
- `setConcurrency(n = 16)` ustawia liczbę jednoczesnych operacji zapisu zasobów.

### Podgląd i funkcje zwrotne

- `setPreview(enable)` uruchamia lokalny serwer podglądu po zakończeniu budowania.
- `setHost(host)` i `setPort(port)` określają adres i port nasłuchu serwera podglądu; jeśli nie podano ich, używane są wartości `preview.host` i `preview.port` z konfiguracji.
- `setTranslate(translate)` rejestruje funkcję tłumaczenia. Po włączeniu tłumaczenia przed budowaniem wywoływana jest funkcja `translate(conf)`.
- `setPublish(publish)` rejestruje funkcję publikowania komponentów. W trybie `page` wywoływana jest funkcja `publish(conf, cacheDir, version)`.

## Wyniki budowania

`await job.build()` zwraca podsumowanie bieżącego budowania:

- `mode`: bieżący tryb budowania.
- `out_dir` i `cdn_out_dir`: bezwzględne ścieżki do katalogu głównego witryny i katalogu zasobów statycznych.
- `comp_li`: lista nazw komponentów uwzględnionych w budowaniu.
- `lang_li`: lista języków użytych w budowaniu.
- `route_li`: lista ścieżek wyjściowych stron, bez prefiksów językowych.
- `lang_hash_li`: lista haszy zasobów w postaci `[i18n_hash, data_hash]` dla każdego języka.
- `pfx_li`: prefiksy dla czterech typów zasobów: `[asset, data, i18n, font]`.
- `font_math_key`: adres czcionki matematycznej używanej na stronach zawierających wzory; jeśli takich stron nie ma, jest to pusty ciąg znaków.
- `emit_cnt` i `dedup_cnt`: liczba zasobów zapisanych i po deduplikacji.
- `page_count`: liczba unikalnych stron, bez kopii językowych i stron przekierowujących.
- `any_math`: informacja, czy istnieją strony wymagające załadowania czcionki matematycznej.
- `favicon_generated`: informacja, czy ikona witryny została ponownie wygenerowana podczas tego budowania.
- Po włączeniu podglądu zwracane są dodatkowo `url` i `server`; serwer można zatrzymać za pomocą `server.stop()`.

## Konfiguracja witryny

Domyślna konfiguracja pochodzi z pliku `site/site.nt`. Podstawowe pola:

```nt
url: https://webc.site
name: WebC
author: WebC
from: zh
out: dist/site
ui_dir: ui
pug: pug
view: view
i18n: i18n
entry: entry
history: history.csv
public: public
publish: publish.js
tran: false
doc_comp:
  - Code
  - H1
  - Md
  - O

preview:
  host: 127.0.0.1
  port: 4173

not_found:
  view: http404

css:
  - https://cdn.jsdmirror.com/npm/18s@0.2.26/_.css

math:
  font: https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css

md:
  href_base: https://atomgit.com/anydb/webc/blob/main/
  dir_base: https://atomgit.com/anydb/webc/tree/main/
  img_base: https://atomgit.com/anydb/webc/raw/main/
  ext_blank: true

favicon:
  src: logo.svg
  bg: #ffffff
  pad: 12
  name: WebC
  short_name: WebC
  theme: #db191f
```

- `url` to adres główny witryny; `name` i `author` służą do metainformacji stron.
- `from`, `out`, `ui_dir` i `ext` określają domyślne wartości budowania, które można nadpisać za pomocą metod zadania.
- `pug`, `view`, `i18n`, `entry`, `history` i `public` określają lokalizacje względem katalogu witryny lub katalogu głównego projektu.
- `doc_comp` określa komponenty używane do renderowania dokumentów Markdown; domyślnie są to `Code`, `H1`, `Md` i `O`.
- `css` to lista globalnych arkuszy stylów; w trybie `app` jest ignorowana.
- `math.font` to arkusz stylów czcionek ładowany na stronach z formułami, natomiast `md` kontroluje linki do dokumentów, adres bazowy spisu treści i obrazów oraz zachowanie zewnętrznych linków w nowym oknie.
- `favicon` kontroluje plik źródłowy ikony witryny, kolor tła, marginesy, nazwę i kolor motywu; tryb `app` nie generuje ikony.
- `preview.host` i `preview.port` to domyślne wartości dla usługi podglądu.
- `not_found.view` określa widok strony 404; jeśli zostanie pominięty, sprawdzane jest istnienie pliku `pug/404.pug`.

### Konfiguracja docelowa i publikacja

Sekcje `page`, `app` i `s3` nadpisują odpowiednio konfiguracje dla tych trybów. Moduł JS wskazany przez `publish` domyślnie eksportuje obiekt `{ page, app, s3 }`, który jest łączony z odpowiednią konfiguracją docelową.

- `prefix` ustawia prefiks adresu zasobów statycznych; domyślnie dla `page` jest to `/a/`, natomiast dla `s3` musi być ustawiony adres z innej domeny niż witryna.
- `cdn_out` ustawia katalog wyjściowy zasobów statycznych, `suffix` ustawia rozszerzenie zasobów, a `ext` ustawia rozszerzenie ścieżek routingu stron.
- `extensionless` kontroluje, czy rozszerzenia zasobów mają być pomijane.
- `importmap` ustawia mapowanie zależności zewnętrznych. Zarówno nazwy, jak i adresy muszą kończyć się znakiem `/` albo żadna z nich nie może się nim kończyć. W trybie `app` wszystkie zależności muszą zostać wcześniej spakowane; mapowanie importów nie może być zachowane.
- `s3.upload` przyjmuje klucz zasobu, zawartość i typ MIME w celu przesłania zasobów statycznych. Po pominięciu zasoby są jedynie zapisywane w lokalnym katalogu.

### Nawigacja i routing

`nav` definiuje elementy nawigacji, z których każdy zawiera `key`, `href` oraz opcjonalny `match`. `key` odpowiada kluczowi tłumaczenia, `href` to ścieżka wyjściowa docelowej strony, a `match` służy do określenia, czy bieżący element ma być podświetlony.

`route` definiuje źródło i wyjście strony; poszczególne pola mają następujące znaczenie:

- `src`: szablon pliku źródłowego, obsługujący `{lang}`, `{name}` i `{path}`. Po pominięciu traktowana jest to strona posiadająca jedynie wyjście.
- `out`: szablon ścieżki wyjściowej, w którym można używać tych samych znaczników co w `src`.
- `view`: nazwa widoku renderującego, domyślnie `doc`.
- `ignore`: lista nazw plików lub ścieżek względnych do zignorowania.
- `rss`: ustawienie na `true` dodaje domyślny kanał RSS; można również podać nazwę kanału.
- `back`: cel powrotu, zawierający `out`, klucz tłumaczenia `label` oraz `mode` (`all` lub `mob`).
- `href_base`, `dir_base` i `img_base`: nadpisują adresy bazowe linków do dokumentów, spisu treści i obrazów.
- `ext_blank`: nadpisuje ustawienie dotyczące otwierania zewnętrznych linków w nowym oknie.

Strony Markdown z `publish: false` w Frontmatter są pomijane. Strony są sortowane stabilnie według ścieżek wyjściowych; dla tej samej ścieżki wyjściowej zachowywane jest tylko pierwsze pasujące źródło.

## Pliki publiczne

Katalog `public/` w głównym folderze projektu odpowiada ścieżce głównej witryny. W trybie deweloperskim pliki są bezpośrednio udostępniane przez Rsbuild; podczas budowania trybów `page` i `s3` są one kopiowane do głównego katalogu witryny. Tryb `app` działający w trybie offline nie zawiera tych plików.

- Ikona witryny jest domyślnie odczytywana z `site/logo.svg`; można ją zmienić za pomocą `favicon.src`, podając ścieżkę względną do pliku konfiguracyjnego witryny. Podczas budowania plik źródłowy jest kopiowany bez zmian jako `public/favicon.svg`, a także generowane są pliki `favicon.ico`, PNG oraz manifest aplikacji. Przeglądarka pobiera ikonę karty z `/favicon.ico`.
- Serwer deweloperski nasłuchuje zmian w pliku źródłowym ikony. Po zapisaniu ikona jest automatycznie regenerowana, a strona jest informowana o konieczności odświeżenia. Jeśli SVG nie może zostać tymczasowo zinterpretowane, zachowywana jest poprzednia wersja ikony, a aktualizacja jest kontynuowana po naprawieniu błędu.
- Manifest aplikacji zawiera zarówno przezroczyste, jak i przycinane ikony o rozmiarach 192 i 512 pikseli. Do przycinanych ikon oraz ikon dotykowych Apple jako kolor tła używany jest `favicon.bg`. `favicon.pad` określa margines z jednej strony na płótnie o wymiarach 64 jednostek; domyślnie wynosi 12. Przycinane ikony muszą mieć co najmniej 14 jednostek marginesu, aby cztery rogi kwadratowego wzoru mieściły się w [okrągłej strefie bezpieczeństwa](https://www.w3.org/TR/appmanifest/#icon-masks).
- Należy zatwierdzić plik źródłowy ikony, konfigurację witryny oraz ręcznie utrzymywane pliki publiczne. Automatycznie generowanych ikon i manifestu aplikacji w `public/` nie trzeba zatwierdzać; nazwy plików znajdują się w pliku `.gitignore` w głównym folderze projektu.
- Przy pierwszym uruchomieniu tworzony jest brakujący plik `robots.txt`, a następnie zachowywane są ręczne modyfikacje. W przypadku zmiany domeny należy zaktualizować w nim adres mapy witryny.
- Plik weryfikacyjny domeny można umieścić w `public/`. Mapa witryny i kanał RSS są generowane na podstawie routingu i nie wymagają ręcznego utrzymywania.

## Dodatkowe eksporty

Podczas importu według ścieżki udostępniane są również następujące interfejsy pomocnicze do budowania:

- `confLoad(options)` z `@webc.site/site/conf.js`: parametry obejmują `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `ext`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless` i `importmap`; zwraca znormalizowaną konfigurację witryny.
- Domyślny eksport z `@webc.site/site/dev.js` to funkcja uruchamiająca serwer deweloperski; parametry obejmują `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `ext`, `cache_dir`, `port` i `host`.
- `routeScan(conf)` z `@webc.site/site/route.js`: zwraca `{ comp_li, lang_li, page_li }`.
- `publicCopy({ public_dir, out_dir, worker_file })` z `@webc.site/site/public.js` kopiuje pliki publiczne i buduje Service Worker; `faviconWatch(conf, cache_dir, reload)` nasłuchuje zmian w pliku źródłowym ikony.
- `historyRead(csv_path)` z `@webc.site/site/history.js` odczytuje historię stron; `historySync(csv_path, item_li, cwd, now_iso?)` łączy i zapisuje historię.
- [Narzędzie wiersza poleceń](https://www.npmjs.com/package/@webc.site/cli) jest już skonfigurowane do obsługi zwrotnych wywołań dla tłumaczeń i publikacji komponentów.
