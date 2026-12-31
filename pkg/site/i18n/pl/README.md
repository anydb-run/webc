# Interfejs do budowania witryny

Budowanie wielojęzycznej statycznej witryny lub aplikacji offline z dokumentów Markdown i demonstracji komponentów. Strona online zapewnia wstępnie renderowane strony, interaktywne komponenty ładowane na żądanie, indeksy dokumentacji czytelne dla modeli oraz skompresowane mapy witryny.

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
- `setUiDir(dir)` określa katalog komponentów, domyślnie `ui`.
- `setFromLang(lang)` określa język źródłowy; jeśli nie podano go, używany jest `from` lub `zh` z konfiguracji.
- `setMode(mode)` wybiera tryb `page`, `app` lub `s3`; domyślnie jest to `page`.
- `setOut(dir)` ustawia katalog główny wyjścia dla `page` i `app`. Podczas budowania dane są zapisywane w katalogu tymczasowym na tym samym poziomie; `<out>/<mode>` jest zastępowane dopiero po zakończeniu tworzenia stron, zasobów i pakietów komponentów. Katalog niezależnych zasobów jest przełączany łącznie z nimi; w przypadku niepowodzenia przełączania następuje wycofanie zmian. Tryb S3 nie tworzy ani nie czyszczy katalogu wyjściowego.
- `setCacheDir(dir)` określa katalog główny pamięci podręcznej; domyślnie jest to `.cache/webc-site`.
- `setImportmap(enable = true)` kontroluje, czy używane są mapowania importu z konfiguracji; domyślnie jest włączone.
- `setExtensionless(enable)` kontroluje, czy pomijane są rozszerzenia zasobów statycznych; jeśli nie podano wartości, używana jest ta z konfiguracji. W trybie `s3` domyślnie są one pomijane.
- `setTran(enable)` Kontroluje, czy przed kompilacją wywoływana jest funkcja zwrotna tłumaczenia. Tryb S3 domyślnie pomija tłumaczenie; inne tryby odczytują `tran` z konfiguracji.
- `setWriteHistory(enable = true)` Kontroluje, czy zapisywana jest historia stron. Tryb S3 zawsze traktuje historię jako tylko do odczytu.

### Zasoby statyczne

- `setCdnOut(dir)` Ustawia katalog wyjściowy zasobów dla lokalnej kompilacji.
- `setCdnPrefix(prefix)` ustawia prefiks adresów zasobów; automatycznie dodawany jest ukośnik na końcu.
- `setSuffix(suffix)` określa jednolite rozszerzenie. Metody `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` i `setBinSuffix` nadpisują je dla poszczególnych typów zasobów.
- `setEmit(emit)` Umożliwia niestandardowe zapisywanie zasobów statycznych. Funkcja zwrotna przyjmuje `(buf, kind, ext, hash)` i zwraca klucz zasobu. Klucze Markdown muszą zachować rozszerzenie `.md`.
- `setS3Hooks(false)` powoduje, że zewnętrzny publikator przejmuje dwie grupy obiektów, pomijając wywołania zwrotne publikacji w konfiguracji.
- `setConcurrency(n = 16)` ogranicza współbieżność wywołań zwrotnych zapisu niestandardowych zasobów. Wbudowany zapis do pamięci i na dysk jest wykonywany bezpośrednio.

### Podgląd i funkcje zwrotne

- `setPreview(enable)` uruchamia lokalny serwer podglądu po zakończeniu budowania.
- `setHost(host)` i `setPort(port)` określają adres i port nasłuchu serwera podglądu; jeśli nie podano ich, używane są wartości `preview.host` i `preview.port` z konfiguracji.
- `setTranslate(translate)` rejestruje funkcję tłumaczenia. Po włączeniu tłumaczenia przed budowaniem wywoływana jest funkcja `translate(conf)`.
- `setPublish(publish)` rejestruje funkcję publikacji komponentów. Wywołanie `publish(conf, comp_li, version, dict_map)` następuje tylko wtedy, gdy `page` ma włączone widoki komponentów i istnieją komponenty produkcyjne. Należy zapisać bieżący `conf.out_dir` dla tego zadania. `dict_map` dostarcza zinterpretowane słowniki według katalogów komponentów.

## Publikacja zewnętrzna

Importuj `release` z `@webc.site/site`. Użyj `const [url, compile] = release(cwd)`, aby odczytać adres witryny, a po dopasowaniu domeny zasobów wywołaj `await compile(cdn_prefix, progress)`. Opcjonalny `progress` przyjmuje nazwę etapu i jego liczbę.

Oba kroki współdzielą to samo odczytanie pliku `site.nt`. Generator zwraca `[assets, pages, lang_li]`, a wywołujący odpowiada za ich przesłanie, pomijając callback publikacji witryny.

## Wyniki budowania

Routing, wersja demonstracyjna i słownik współdzielą ten sam zakres publikacji. Witryna prezentacyjna skanuje komponenty z oficjalnych komponentów oraz z punktu wejścia witryny, natomiast witryna biznesowa zbiera komponenty wyłącznie na podstawie odwołań w obrębie witryny. Bezpośrednie lub pośrednie odwołanie do wersji roboczej spowoduje zgłoszenie łańcucha zależności. Renderowanie po stronie serwera i dystrybucja komponentów wykorzystują tę samą pulę słowników. W budowaniu produkcyjnym źródłowy kod wejściowy jest przekazywany bezpośrednio do pakowacza, który odczytuje skrypty i style z grafu zależności punktu wejścia. Tylko usługa deweloperska i `webc gen` zapisują dane do `site/.gen`.

`page` i `s3` współdzielą proces generowania ikon, plików statycznych oraz skryptów wątków serwisowych. Pliki statyczne są sprawdzane razem ze stylami z konfiguracji, a linki symboliczne wskazujące na zasoby w wersji roboczej przerywają budowanie. Budowanie z dysku bezpośrednio kopiuje zwykłe pliki statyczne, a wygenerowane ikony są zapisywane wyłącznie w katalogu wyjściowym. Pakiet komponentów `page` bezpośrednio wykorzystuje listę do pobrania i pliki znajdujące się w pamięci. Zwykła witryna

`await job.build()` zwraca podsumowanie bieżącego budowania:

- `mode`: bieżący tryb budowania.
- `page` i `app` zwracają `out_dir` oraz `cdn_out_dir`.
- Tryb S3 zwraca `s3: [assets, pages]`. Oba odpowiadają odpowiednio niezależnej domenie zasobów i głównej witrynie, a dane zapisywane są według klucza obiektu jako `[Buffer, typ MIME, pełny skrót?]`. Wbudowany zapisywacz zasobów dostarcza pełny skrót do ponownego wykorzystania przez publikator; skróty dla stron i niestandardowych wyników zapisu oblicza publikator. Klucz strony głównej to `index.html`, a klucze stron językowych i dokumentacji mają postać `zh`, `zh/doc/dev` i typ `text/html; charset=utf-8`.
- `comp_li`: lista nazw komponentów uwzględnionych w budowaniu.
- `lang_li`：Lista języków tej witryny ułożona w kolejności menu języków.
- `route_li`: lista ścieżek wyjściowych stron, bez prefiksów językowych.
- `lang_hash_li`: lista haszy zasobów w postaci `[i18n_hash, data_hash]` dla każdego języka.
- `cdn_prefix` to wspólny prefiks adresu zasobów dla skryptów, danych, słowników i czcionek.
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

lang:
  default: en
  order:
    - en
    - zh
out: dist/site
tran: false
li:
  github: https://github.com/anydb-run/webc
  atomgit: https://atomgit.com/anydb/webc

doc_comp:
  - Code
  - H1
  - Md
  - O

preview:
  host: 127.0.0.1
  port: 4173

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
  bg: #ffffff
  pad: 12
  name: WebC
  short_name: WebC
  theme: #db191f
```

- `url` to adres główny witryny; `name` i `author` służą do metainformacji stron.
- `from` określa język źródłowy. Budownicz odnajduje strony w katalogu tego języka, odczytuje status publikacji i zapisuje czas modyfikacji oryginału.
- `lang.default` określa język stosowany, gdy u użytkownika nie ma żadnego dopasowanego języka; domyślnie `en`, musi znajdować się na liście języków witryny. Przy odwiedzaniu strony bez prefiksu językowego najpierw dopasowywana jest zapisana preferencja, następnie język przeglądarki, a na końcu stosowana jest wartość `lang.default`.
- `lang.order` określa wyróżnione języki w kolejności podanej w liście. W powyższym przykładzie angielski i uproszczony chiński są umieszczane na początku; ten sam język może być podany tylko raz, a nieaktywne języki są pomijane.
- Pozostałe języki są sortowane we wbudowanej kolejności, a języki niestandardowe umieszczane są na końcu, w kolejności kodów. Przy pominięciu `lang.order` wszystkie języki pozostają we wbudowanej kolejności. Budowniczy bezpośrednio generuje posortowane `LANG_LI`; sortowanie nie zmienia wartości `lang.default`.
- `out` określa katalog główny wyjściowy.
- `li` Konfiguruje linki zewnętrzne w górnym pasku zgodnie z kolejnością zapisu. Nazwy kluczy zaczynają się od małych liter i mogą zawierać małe litery, cyfry, myślniki oraz podkreślniki; odpowiadają nazwom klas ikon w [LinkMenu](https://webc.site/zh/ui/LinkMenu). Wartość to pełny adres HTTP lub HTTPS. Puste pole ukrywa element; w przypadku tylko jednego elementu link jest otwierany bezpośrednio.
- Szablony, słowniki, punkty wejścia i historia znajdują się odpowiednio w `pug/`, `i18n/`, `entry/`, `history.csv` pod katalogiem witryny.
- `doc_comp` określa komponenty używane do renderowania dokumentów Markdown; domyślnie są to `Code`, `H1`, `Md` i `O`.
- `css` to lista globalnych arkuszy stylów; w trybie `app` jest ignorowana.
- `math.font` to arkusz stylów czcionek ładowany na stronach z formułami, natomiast `md` kontroluje linki do dokumentów, adres bazowy spisu treści i obrazów oraz zachowanie zewnętrznych linków w nowym oknie.
- `favicon` kontroluje plik źródłowy ikony witryny, kolor tła, marginesy, nazwę i kolor motywu; tryb `app` nie generuje ikony.
- `preview.host` i `preview.port` to domyślne wartości dla usługi podglądu.
- Domyślnie strona 404 jest renderowana za pomocą wbudowanych `pug/404.pug` i `view/http404.js`; można je zastąpić lokalnymi `site/pug/404.pug` lub `site/view/http404.js`, a także wyłączyć tę funkcję, ustawiając `not_found: false` w `site.nt`.

### Konfiguracja docelowa i publikacja

Sekcje `page`, `app` i `s3` nadpisują konfigurację odpowiednich trybów. Plik `publish.js` w katalogu strony eksportuje domyślnie obiekt `{ page, app, s3 }`, który jest scalany z konfiguracją właściwego celu.

- `prefix` ustawia prefiks adresu zasobów statycznych; domyślnie dla `page` jest to `/a/`, natomiast dla `s3` musi być ustawiony adres z innej domeny niż witryna.
- `cdn_out` ustawia lokalny katalog zasobów, używany wyłącznie przy lokalnym eksporcie. `suffix` ustawia rozszerzenie zasobów. Markdown zawsze zachowuje `.md`.
- `extensionless` kontroluje, czy rozszerzenia zasobów mają być pomijane.
- `importmap` ustawia mapowanie zależności zewnętrznych. Zarówno nazwy, jak i adresy muszą kończyć się znakiem `/` albo żadna z nich nie może się nim kończyć. W trybie `app` wszystkie zależności muszą zostać wcześniej spakowane; mapowanie importów nie może być zachowane.
- W `publish.js` skonfiguruj `s3.publish(assets, pages)`. Budowniczy zbiera w pamięci pełną listę i czeka na ukończenie wywołania zwrotnego publikacji. Obie grupy obiektów mają klucze w postaci ścieżek, a wartości w formie `[Buffer, typ MIME]`. Gdy wywołanie zwrotne nie jest skonfigurowane, wykonywane jest wyłącznie budowanie.
- S3 generuje i kompresuje HTML według języka. Linki wielojęzyczne są zapisywane w mapie witryny.
- Grafika na pierwszym ekranie znajduje się w pliku [wait.svg](../../src/svg/wait.svg). Podczas budowania do dokumentu włączana jest tylko jedna kopia SVG, a selektory `.W:before` i `.W:after` współdzielą ten sam adres `data:`, co eliminuje potrzebę dodatkowego żądania obrazu. Dwa pierścienie obracają się z różną prędkością, dzięki czemu wewnętrzna krawędź daje efekt przepływu. Zmiana grafiki wpłynie na wszystkie elementy HTML, które z niej korzystają.
- Stały punkt wejścia `/B.js` najpierw rejestruje mapowanie importów, a następnie równolegle ładuje arkusze stylów i skrypty modułowe. Po zakończeniu wszystkich żądań usuwa klasę `W` z elementu `body`. Gdy w systemie ograniczono animacje, grafika pozostaje nieruchoma; po wyłączeniu skryptów wyświetlany jest bezpośrednio statyczny tekst.
- Podczas publikacji ustaw `Content-Type` w zależności od typu obiektu. Najpierw prześlij zasoby z haszem. Przy pierwszym podłączaniu najpierw zapisz `B.js`, a następnie zwykłą stronę i stronę główną. W kolejnych publikacjach po stronie głównej przełącz `B.js`. Dla `/B.js` ustaw `Cache-Control: no-store` i spraw, aby CDN oraz wątki robocze serwera pominęły pamięć podręczną.
- `webc site s3 --preview` bezpośrednio dostarcza strony i zasoby statyczne z pamięci, pomijając wywołania zwrotne publikacji. Z wyjątkiem ścieżki korzenia, adresy kończące się ukośnikiem są przekierowane za pomocą 301 do adresów bez końcowego ukośnika, z zachowaniem parametrów zapytania.

### Nawigacja i routing

Wewnętrzne przekierowania określają wymagany pasek boczny na podstawie routingu, a treść główna i pasek boczny są wczytywane równolegle. W przypadku tego samego adresu żądania dotyczące paska bocznego i wyszukiwania są współdzielone i zakończone dopiero po opuszczeniu przez ostatniego odbiorcę. Aplikacje offline odczytują bezpośrednio osadzone dane.

Zarówno `nav`, jak i `route` używają ścieżki wyjściowej `out` jako klucza; elementy w `nav` pojawiają się w górnym pasku w kolejności zapisu, a podświetlanie dopasowuje statyczny prefiks `out` (np. `doc/{path}` dopasowuje `doc` oraz `doc/*`). Elementy `nav` z placeholderami muszą jawnie określać `href` (np. `href: doc`).

Każdy element obsługuje następujące pola:

- `i18n`: używane tylko w `nav`, odpowiada kluczowi tłumaczenia; domyślnie przyjmuje `out`.
- `href`: używane tylko w `nav`, określa docelową ścieżkę wyjściową linku nawigacyjnego; domyślnie przyjmuje `out`.
- `src`: szablon pliku źródłowego, obsługujący `{lang}`, `{name}` oraz `{path}`. W przypadku pominięcia traktowany jest jako wirtualna strona bez pliku źródłowego.
- `view`: nazwa widoku renderującego, domyślnie `doc`.
- `ignore`: lista nazw plików lub ścieżek względnych do zignorowania.
- `rss`: ustawienie na `true` dodaje domyślny kanał RSS; można również podać nazwę kanału.
- `back`: cel powrotu, obejmujący `out`, klucz tłumaczenia `i18n` oraz `mode` (`all` lub `mob`).
- `href_base`, `dir_base` i `img_base`: nadpisują adresy bazowe linków do dokumentów, spisu treści i obrazów.
- `ext_blank`: nadpisuje ustawienie dotyczące otwierania zewnętrznych linków w nowym oknie.

Routing dokumentacji jednolicie używa `doc/{path}` oraz `href: doc`:

- Plik `README.md` jest dołączany do routingu katalogu (plik `README.md` w katalogu głównym jest wypisywany jako `doc`, a plik `<dir>/README.md` jako `doc/<dir>`).
- Jeśli witryna definiuje routing `doc/*` zawierający `{lang}`, w pliku `<doc_root>/index.nt` należy zadeklarować niepustą kolejność paska bocznego (dopuszczalne są listy płaskie lub zagnieżdżone mapowania, a elementy mogą pomijać rozszerzenie `.md`). Brak lub pusta lista powoduje natychmiastowe przerwanie kompilacji.
- Jeśli w `index.nt` pominięto `README`, strona główna dokumentacji `doc` i tak zawsze pojawia się na samym początku; strony niewymienione są dodawane na końcu w porządku alfabetycznym ścieżek.
- Jeśli plik `name.md` w podkatalogu po usunięciu frontmatteru zawiera tylko jeden nagłówek pierwszego poziomu (`# Tytuł`), jest on traktowany jako etykieta grupująca dla tego katalogu i nie generuje osobnej strony; w przypadku braku tłumaczenia stosowany jest tytuł w języku źródłowym. Pliki `name.md` zawierające treść nadal są przetwarzane jako zwykłe strony.

Strony są sortowane stabilnie według ścieżki wyjściowej; dla tego samego wyjścia zachowywane jest wyłącznie pierwsze dopasowane źródło.

- Podczas publikacji nagłówek źródłowy `publish: false` wyklucza odpowiadającą trasę, komponent, słownik i indeks wielojęzyczny. Jeśli publiczny komponent lub jego demonstracja bezpośrednio lub pośrednio odwołuje się do wersji roboczej, budowanie wyświetli łańcuch zależności i zostanie przerwane.
- Jeśli tłumaczenie opublikowanej strony jest niekompletne, puste lub oznaczone niezależnie jako wersja robocza, budowanie zbierze błędy i zachowa dotychczasowy katalog publikacji. Brakujące słowa w słowniku również uniemożliwią publikację.
- Tryb deweloperski (`webc dev`): strony i komponenty oznaczone jako `publish: false` nadal wyświetlają streszczenie, treść i dema, z etykietą „Nieopublikowane" na kartach i w nagłówkach, ale nie trafiają do `llms.txt`, `sitemap.xml` ani RSS. Brakujące tłumaczenia nie wpływają na przeglądanie już dostępnych języków; dostęp do ścieżek językowych nieprzetłumaczonych dokumentów lub wpisów blogowych zwraca 404.

## Wielojęzyczny indeks

W `site.nt` ustaw `url` na pełny adres oficjalnej witryny, np. `https://webc.site`. Zarówno `page`, jak i `s3` publikują na głównej witrynie indeksy językowe i mapy witryny. Serwer deweloperski korzysta ze ścieżek z `page`. Aplikacja offline generuje jedynie `index.html` i `app.js`.

- `/llms.txt` zawiera listę punktów wejścia indeksu według języków, z domyślnym językiem dostępu na pierwszym miejscu.
- `/zh/llms.txt` jest pogrupowany według dokumentacji, bloga i komponentów, z listą tytułów, skrótów i adresów Markdown. Dla innych języków zamień `zh` na odpowiedni kod języka.
- `/sitemap.xml` to indeks główny przeznaczony do przesłania do wyszukiwarek. Każdy język zaczyna się od pliku w formacie `/zh/sitemap.xml.gz`; po przekroczeniu 50 000 adresów URL lub 50 MiB po rozpakowaniu generowane są kolejne części, np. `sitemap-2.xml.gz`. Przy wdrażaniu dostarczaj pliki gzip bez ponownego kompresowania.
- Każdy wpis mapy witryny zawiera wyłącznie kanoniczny adres strony, listę dostępnych tłumaczeń oraz pole `x-default` wskazujące na `lang.default`. Jeśli oryginał ma historię zmian, zapisywane jest pole `lastmod`. Tłumaczenia nie posiadają osobnej historii modyfikacji, więc to pole jest pomijane.

### Treść Markdown

Treść jest eksportowana wyłącznie dla stron posiadających plik źródłowy. Budowanie usuwa metadane nagłówka; pliki repozytorium i obrazy ponownie wykorzystują bazowy adres `md`.

- `page` bezpośrednio udostępnia pliki takie jak `/zh/index.md` i `/zh/doc/dev.md`. Treści mogą wzajemnie się linkować za pomocą tych ścieżek.
- Tryb S3 umieszcza treść w zbiorze zasobów, z nazwą klucza `<hash>.md` i typem `text/markdown; charset=utf-8`. Budowniczy najpierw ustala adres treści, a następnie generuje strony i indeksy odsyłające do tego adresu.
- W trybie `s3` wzajemne linki między dokumentami w treści wskazują na strony internetowe odpowiedniego języka, co eliminuje wzajemną zależność nazw plików dokumentów. Strony internetowe udostępniają adres Markdown dla bieżącej wersji.

Pierwszy ekran i dalsza nawigacja współdzielą zadanie ładowania modułów zgodnie z numerami widoków. Podczas przełączania artykułów ponownie wykorzystywany jest już załadowany kod widoku, natomiast zawartość strony i stan montowania nadal są zarządzane przez bieżącą stronę. W przypadku niepowodzenia ładowania, przy następnej nawigacji moduł zostanie zażądany ponownie.

Strony WWW wskazują przez `rel="describedby"` na indeks językowy, a przez `rel="alternate" type="text/markdown"` na treść. Przy zmianie strony lub języka kanoniczny adres, wzajemne linki językowe, podsumowania do udostępniania oraz dane strukturalizowane są aktualizowane synchronicznie. Strony 404 są oznaczane jako `noindex`.

Format: patrz [propozycja llms.txt](https://llmstxt.org/), [protokół mapy witryny](https://www.sitemaps.org/protocol.html) oraz [przewodnik Google dotyczący stron wielojęzycznych](https://developers.google.com/search/docs/specialty/international/localized-versions).

## Pliki publiczne

Katalog `public/` w głównym katalogu projektu odpowiada ścieżce głównej witryny. W trybie deweloperskim pliki dostarcza Rsbuild, a `page` kopiuje je do katalogu wyjściowego; w trybie S3 są odczytywane do zbioru obiektów głównej witryny. Aplikacje offline nie zawierają tych plików.

- Ikona witryny jest odczytywana z pliku `logo.svg` w katalogu witryny. Podczas lokalnej kompilacji plik źródłowy jest kopiowany jako `public/favicon.svg`. W trybie S3 w pamięci generowany jest obiekt o tej samej nazwie. W obu trybach generowane są pliki `favicon.ico`, PNG oraz manifest aplikacji. Przeglądarka pobiera ikonę karty z `/favicon.ico`.
- Serwer deweloperski podczas skanowania routingów odczytuje tylko tekst źródłowy; tłumaczenia w odpowiednim języku są wczytywane dopiero przy dostępie do strony, katalogu lub indeksu. Zarówno tłumaczenia, jak i wyniki brakujących tłumaczeń są buforowane do następnego skanowania. Przed publikacją tłumaczenia wszystkich stron są ponownie sprawdzane.
- Serwer deweloperski łączy zapisy z katalogów witryny, komponentów i rozszerzeń dokonane w krótkim odstępie czasu w jedno skanowanie. Skanowanie jest wykonywane kolejno, a po pomyślnym zakończeniu przełącza trasę. W przypadku błędnej konfiguracji zachowuje bieżącą stronę; wystarczy wprowadzić poprawki, zapisać i spróbować ponownie.
- Serwer deweloperski nasłuchuje zmian w pliku źródłowym ikony. Po zapisaniu ikona jest automatycznie regenerowana, a strona jest informowana o konieczności odświeżenia. Jeśli SVG nie może zostać tymczasowo zinterpretowane, zachowywana jest poprzednia wersja ikony, a aktualizacja jest kontynuowana po naprawieniu błędu.
- Manifest aplikacji zawiera zarówno przezroczyste, jak i przycinane ikony o rozmiarach 192 i 512 pikseli. Do przycinanych ikon oraz ikon dotykowych Apple jako kolor tła używany jest `favicon.bg`. `favicon.pad` określa margines z jednej strony na płótnie o wymiarach 64 jednostek; domyślnie wynosi 12. Przycinane ikony muszą mieć co najmniej 14 jednostek marginesu, aby cztery rogi kwadratowego wzoru mieściły się w [okrągłej strefie bezpieczeństwa](https://www.w3.org/TR/appmanifest/#icon-masks).
- Należy zatwierdzić plik źródłowy ikony, konfigurację witryny oraz ręcznie utrzymywane pliki publiczne. Automatycznie generowanych ikon i manifestu aplikacji w `public/` nie trzeba zatwierdzać; nazwy plików znajdują się w pliku `.gitignore` w głównym folderze projektu.
- Przy pierwszym uruchomieniu tworzony jest brakujący plik `robots.txt`, a następnie zachowywane są ręczne modyfikacje. W przypadku zmiany domeny należy zaktualizować w nim adres mapy witryny.
- Plik weryfikacyjny domeny można umieścić w `public/`. Mapa witryny i kanał RSS są generowane na podstawie routingu i nie wymagają ręcznego utrzymywania.

## Dodatkowe eksporty

Podczas importu według ścieżki udostępniane są również następujące interfejsy pomocnicze do budowania:

- Funkcja `confLoad(options)` w `@webc.site/site/conf.js`: parametry obejmują `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless`, `importmap`; zwraca znormalizowaną konfigurację witryny.
- `@webc.site/site/dev.js` eksportuje domyślnie funkcję uruchamiającą serwer deweloperski; parametry obejmują `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `cache_dir`, `port`, `host`.
- In `@webc.site/site/route.js` funkcja `routeScan(conf)` zwraca `{ use_ui, dict_dir_li, lang_li, comp_li, page_li, doc_groups, doc_order }`. Strony posiadające pliki źródłowe odczytują treść główną za pomocą `page.source.text(lang)`. Miejsca, w których wcześniej wywoływano `text.get(lang)`, należy zmienić na wywołanie tej funkcji; przy sprawdzaniu istnienia tłumaczenia należy porównywać z `undefined`.
- [Narzędzie wiersza poleceń](https://www.npmjs.com/package/@webc.site/cli) jest już skonfigurowane do obsługi zwrotnych wywołań dla tłumaczeń i publikacji komponentów.
