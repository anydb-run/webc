# webc

Minimalistyczny, wolny od frameworków, funkcjonalny system komponentów Web i łańcuch narzędzi do budowania.

Każdy komponent przechowuje kod źródłowy, style, wpisy wielojęzyczne i punkt wejścia podglądu w odrębnym katalogu; faza budowania obsługuje generowanie natywnych artefaktów ESM o zerowych zależnościach npm, bezpośrednio pobieralnych do modyfikacji lub importowanych przez URL online za pomocą `import`.

Na podstawie [oxc-parser](https://www.npmjs.com/package/oxc-parser) przeписuje wywołania `$i18n` w fazie kompilacji: w środowisku deweloperskim pobiera słowa po kluczu, w wersji produkcyjnej – po indeksie tablicy; przełączenie języka odświeża teksty interfejsu in place bez ponownego ładowania strony.

W fazie developmentu wpisy są ładowane na żądanie per komponent z obsługą gorących aktualizacji; niezależne pakiety publikacji i demonstracje komponentów leniwie ładają odpowiadające im pakiety językowe na żądanie per komponent; główna treść strony jest scalana per język w pliki z hashem treści, z opcją przesłania do magazynu obiektowego lub zapisu do katalogu lokalnego.

## Przewodnik deweloperski

- [Proces rozwoju komponentów](./dev.md): czteropoziomowa architektura ponownego użycia, tworzenie szkieletu, pisanie logiki i proces akceptacji
- [Style i specyfikacja projektowania bezszwowego](./styl.md): podstawowy system `Lg`/`Bg`/`Btn`, zapobieganie konfliktom nazw klas i specyfikacja płynnego szkła
- [Przewodnik po pisaniu i debugowaniu demonstracji](./demo.md): podgląd bez backendu, wielojęzyczność na żądanie, gorące aktualizacje i lista kontrolna przeglądarki
- [Wielojęzyczność w czasie kompilacji i specyfikacja dokumentacji](./i18n.md): format wpisów, makro `$i18n`, reaktywne odświeżanie i tłumaczenie dynamicznych źródeł danych

## Instalacja

Instalacja globalna narzędzia wiersza poleceń (wymagana wcześniejsza instalacja [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

Przy pracy w źródłach tego repozytorium, po zainstalowaniu zależności można wywoływać skrypty skrócone:

```sh
bun i
bun dev
bun test
```

## Użycie

Tworzenie komponentu, uruchomienie podglądu strony demonstracyjnej, dwukrokowe budowanie pakietu komponentów i pobieranie do projektu konsumenckiego:

```sh
# Tworzenie szkieletu nowego komponentu
webc new Alert

# Uruchomienie podglądu strony demonstracyjnej wszystkich komponentów (w przeglądarce: http://127.0.0.1:3000)
webc dev

# Uruchomienie izolowanego debugowania pojedynczego komponentu (w przeglądarce: http://127.0.0.1:3000)
webc dev Copy

# Budowanie i lokalny podgląd niezależnej statycznej strony demonstracyjnej (HTML + Islands + leniwie ładowane pakiety językowe demo)
webc site --preview

# Krok 1: Budowanie czytelnych, pobieralnych komponentów o zerowych zależnościach npm do dist/dl
webc dl

# Krok 2: Budowanie dwuwarstowego pakietu do dist/pub z odniesieniami przez URL online i publikacją npm z dist/dl
webc pub

# Pobierz komponenty wraz z ich zależnościami z CDN lub z katalogu lokalnego bez npm do ext/webc (bez zmiany package.json)
webc add Copy Toast
```

Można również bezpośrednio w przeglądarce lub w kodzie frontendowym importować artefakty budowania z drugiego etapu za pomocą URL online (czyste komponenty stylów są importowane wyłącznie jako efekty uboczne):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

## Struktura pakietów

- [@webc.site/3d](../../pkg/3d/): kompresor shaderów WGSL, loader Rspack i narzędzie do weryfikacji oraz benchmarku WebGPU, patrz [dokumentacja narzędzi 3D](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): narzędzie wiersza poleceń, integrujące tworzenie szkieletu, debugowanie, tłumaczenie, dwukrokowe budowanie, pobieranie bez zależności npm i pakowanie statycznej strony
- [@webc.site/compile](../../pkg/compile/): kompilator drzewa AST `$i18n`, skaner zależności importowanych i walidator kompilacji pakietów językowych `.nt`
- Kompilator szablonów Pug, generuje funkcje renderowania HTML po stronie serwera oraz moduły inkrementalne DOM po stronie przeglądarki
- [@webc.site/rsbuild](../../pkg/rsbuild/): wtyczka [Rsbuild](https://rsbuild.dev/) integrująca walidację Stylusa, generator wspólnego bootstrappa i transformację kompilacji `$i18n`
- [@webc.site/site](../../pkg/site/): silnik statycznych witryn i pakietów demonstracyjnych oparty na Pug i Markdown, szczegóły w [interfejsie budowania witryny](../../pkg/site/i18n/zh/README.md)

## Katalog komponentów

- `ui/<nazwa_modułu>/`: wszystkie moduły pierwszorzędne, które można niezależnie referować i pobierać, są spłaszczone pod [ui/](../../ui/):
  - Czyste moduły JS (naming camelCase, np. [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/)): domyślnie zawierają wyłącznie `_.js` oraz `i18n/<język>/README.md` (moduły wymagające interaktywnych demonstracji, np. `dom`, mogą zawierać dodatkowo `demo/`), brak `_.styl`
  - Podstawowe komponenty stylów (kategoria `style`, nazewnictwo PascalCase): zawierają wyłącznie `_.styl` oraz punkt wejścia efektu ubocznego `_.js` bez żadnych eksportów JS (importuje własne style oraz zależności od podstawowych stylów), odwoływanie się bezpośrednio przez `import 'https://.../Load.js'`
  - Komponenty interakcyjne i układu (kategoria `ui`, nazewnictwo PascalCase): zawierają `_.js`, `_.styl`, `i18n/<język>/README.md` oraz `demo/`, eksportują czysty interfejs funkcji montowania
  - `i18n/<język>/_.nt`: jednowarstwowe spłaszczone wpisy klucz–wartość, z obsługą interpolacji szablonów [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
  - `demo/`: niezależny punkt wejścia podglądu i dedykowane wpisy demo `demo/i18n/<język>/_.nt`, automatycznie izolowane przy budowaniu pakietów komponentów `dl`/`pub` i pakietów językowych strony głównej; niewłączane do strony startowej
- `site/`: warstwa składania strony demonstracyjnej komponentów, patrz [site/](../../site/); szkielet całej strony i wyspy interaktywne składane na podstawie [site.nt](../../site/site.nt) i szablonów Pug

## Komponenty wbudowane

### Style bazowe

- [Badge](../../ui/Badge/): odznaka etykietowa z płynnego szkła
- [Bg](../../ui/Bg/): bezszwowe jedwabiste tło canvas z miękkim światłem
- [Btn](../../ui/Btn/): ujednolicony system przycisków z płynnego szkła
- [DocGrid](../../ui/DocGrid/): style siatki dokumentacji w dwóch lub trzech kolumnach
- [Hero](../../ui/Hero/): adaptacyjny układ i style widoku pierwszego ekranu strony głównej
- [Lg](../../ui/Lg/): bazowe materiały i tokeny projektowe z płynnego szkła
- [Load](../../ui/Load/): czysta animacja ładowania w CSS (obręcz) oraz kontener zastępczy

### Komponenty interaktywne

- [Bar](../../ui/Bar/) opóźniony pasek postępu ładowania u góry
- [Back](../../ui/Back/): okrągły przycisk powrotu z matowego szkła
- [Box](../../ui/Box/): okno modalne (z obsługą maski, przycisku zamknięcia i zamknięcia klawiszem Esc)
- [BoxMd](../../ui/BoxMd/) wyświetlanie wielojęzycznych dokumentów Markdown w oknie modalnym
- [Auth](../../ui/Auth/) zarządzanie sesjami wielu kont, opcjonalna integracja logowania przez e-mail, telefon, logowanie przez strony trzecie, rejestrację i reset hasła
- [Captcha](../../ui/Captcha/) Integracja kodu weryfikacyjnego typu „wybierz kliknięciem" przez wywołanie zwrotne; obsługuje tryb wbudowany, okno popup i demonstrację offline
- [Captcha.api](../../ui/Captcha.api/) Integracja kodu weryfikacyjnego przez binarny HTTP; z dołączonym przykładem serwera w Bun
- [Card](../../ui/Card/): bezszwowe karty i listy z matowego szkła
- [CmdTab](../../ui/CmdTab/): kontener do przełączania kart wiersza poleceń i źródeł instalacji
- [Copy](../../ui/Copy/): komponent przycisku z ikoną do kopiowania jednym kliknięciem (z podpowiedzią w dymku i automatycznym resetowaniem)
- [Http404](../../ui/Http404/) interaktywna strona 404 z linkiem powrotnym
- [I18n](../../ui/I18n/): przycisk przełączania języka oraz wyskakujące okno wyboru z wirtualnym przewijaniem
- [Input](../../ui/Input/): pole wprowadzania w stylu płynnego szkła z pływającą etykietą (obsługuje RTL i stan błędu)
- [InputCode](../../ui/InputCode/) wysyłanie kodów weryfikacyjnych z zarządzaniem odliczaniem ponownej wysyłki per konto
- [InputPassword](../../ui/InputPassword/) pole hasła z przełącznikiem widoczności/ukrycia
- [Menu](../../ui/Menu/): boczne menu nawigacyjne w stylu matowego szkła
- [Nav](../../ui/Nav/): przezroczysty, pływający i przyczepny pasek nawigacyjny
- [NavMenu](../../ui/NavMenu/): responsywny górny pasek nawigacyjny oraz wysuwane menu na urządzenia mobilne
- [LinkMenu](../../ui/LinkMenu/) Menu linków zewnętrznych w górnym pasku, obsługuje ikony platform i bezpośredni dostęp do pojedynczego linku
- [Pop](../../ui/Pop/): lekki komponent pływającego dymka w stylu szkła
- [Scroll](../../ui/Scroll/): lekki kontener z wirtualnym, nakładanym paskiem przewijania
- [Search](../../ui/Search/): komponent wyszukiwania w globalnym panelu poleceń (obsługuje przełączanie języka bez odświeżania)
- [DropMenu](../../ui/DropMenu/) rozwijanie akcji przyciskiem w kształcie trójkąta, z nawigacją klawiaturą i kontenerem przewijania
- [DropChoice](../../ui/DropChoice/) menu rozwijane z wyborem pojedynczym, strzałka z lewej strony wskazuje aktualną opcję
- [DropGrid](../../ui/DropGrid/) rozwijanie automatycznie układanego menu ikon przyciskiem w kształcie trójkąta
- [DropBar](../../ui/DropBar/) zbieranie przycisków ikon nie mieszających się w szerokość wiersza do menu
- [Select](../../ui/Select/): lista rozwijana w stylu płynnego szkła (obsługuje dynamiczne odświeżanie opcji)
- [Side](../../ui/Side/): lewoboczne i prawoboczne wysuwane panele w stylu matowego szkła
- [Tab](../../ui/Tab/): komponent do przełączania kart (obsługuje płynne wklęsłe rogi, aktualizację kart i trwały zapis stanu)
- [TagFilter](../../ui/TagFilter/) filtrowanie kart osi czasu po tagach
- [Timeline](../../ui/Timeline/): boczny pasek osi czasu bloga z grupowaniem według lat oraz wysuwany panel na urządzenia mobilne
- [Toast](../../ui/Toast/): lekkie, kumulowane paski komunikatów (obsługuje tryb normalny i błędu)
- [Toc](../../ui/Toc/): pływający panel spisu treści podświetlany przy przewijaniu treści

### Układ treści

- [Code](../../ui/Code/): kontener do wyświetlania kodu w jasnym motywie oraz kopiowanie jednym kliknięciem
- [H1](../../ui/H1/): wyśrodkowany nagłówek z metalicznym gradientem
- [Md](../../ui/Md/): lekki i bezpieczny komponent renderujący Markdown (z przyciskiem kopiowania w zhydratyzowanych blokach kodu)
- [O](../../ui/O/): niebieski okrągły podtytuł sekcji

### Zasoby 3D

- [Logo3d](../../ui/Logo3d/): trójwymiarowe logo strony głównej, z animacją wejścia (skośne przycięcie), odbiciem przy najechaniu i ponownym odtworzeniem po kliknięciu
- [Stage3d](../../ui/Stage3d/): kontener przełączania między płótnem 3D a statycznym obrazem zapasowym
- [Text3d](../../ui/Text3d/): renderowanie trójwymiarowego tekstu wielojęzycznego
- [TextReveal](../../ui/TextReveal/): animacja stopniowego ujawniania tekstu znak po znaku i słowo po słowie
- [Word3d](../../ui/Word3d/): trójwymiarowe logo słowne zsynchronizowane z ikoną

### Narzędzia w czystym JS

- [$i18n](../../ui/$i18n/) ładowanie pakietów językowych, przełączanie języka i subskrypcja zmian haseł; szczegóły w [wielojęzycznym runtime](../../ui/$i18n/i18n/zh/README.md).

- [dom](../../ui/dom/) wielokrotne użycie węzłów, zdarzeń i funkcji odmontowania
- [ease](../../ui/ease/): postęp animacji, interpolacja i funkcje wygładzania
- [key](../../ui/key/): rozpoznawanie stanu wprowadzania z klawiatury oraz wywoływanie zdarzeń dostępności
- [lazyMount](../../ui/lazyMount/): leniwe montowanie za pomocą przecięcia obszaru widoku kosztownych demonstracji lub modułów
- [link](../../ui/link/): blokowanie linków do tego samego źródła oraz oznaczanie linków zewnętrznych atrybutem `_blank`
- [markdown](../../ui/markdown/): parser Markdown oparty na maszynie stanów bez wyrażeń regularnych oraz filtr bezpieczeństwa
- [math](../../ui/math/): kompilator TeX do MathML bez wyrażeń regularnych, ładowany na żądanie
- [net](../../ui/net/): konfiguracja prefiksu API witryny, funkcji transportowej i wywołania zwrotnego błędów HTTP
- [outTap](../../ui/outTap/): nasłuchiwanie kliknięć poza elementem
- [router](../../ui/router/) obsługa routingu po stronie klienta, ładowania stron i przełączania widoków
- [rx](../../ui/rx/): minimalistyczny kontener wartości reaktywnych oraz pochodne subskrypcje
- [scrollHide](../../ui/scrollHide/): ukrywanie podczas przewijania w dół i wyświetlanie podczas przewijania w górę
- [scrollSpy](../../ui/scrollSpy/): nasłuchiwanie pozycji nagłówków dokumentu podczas przewijania
- [store](../../ui/store/): lokalny trwały odczyt i zapis par klucz–wartość
- [textFit](../../ui/textFit/): pomiar na płótnie offscreen i adaptacja rozmiaru czcionki metodą programowania dynamicznego
- [textSegment](../../ui/textSegment/): podział tekstu na wyrazy i grafemy
- [wgpu](../../ui/wgpu/): lekkie prymitywy czasu wykonania WebGPU i współdzielone fragmenty shaderów

## Testy i weryfikacja

Uruchomienie `bun test` w głównym katalogu repozytorium wykonuje pełny zestaw testów obejmujący:

- przepisywanie `$i18n` w czasie kompilacji, skanowanie zależności, izolacja granic wpisów w `demo/` oraz walidacja plików `.nt`
- czaś uruchomienia komponentów headless, parser Markdown/MathML bez wyrażeń regularnych oraz przełączanie wielu języków w czasie rzeczywistym
- dwuetapowa dystrybucja budowania (`dl` -> `pub` -> `add`), przepływ CLI oraz budowa niezależnej statycznej strony demonstracyjnej

## Konfiguracja tłumaczeń

Po uruchomieniu `webc tran` lub przekazaniu `--tran` w poleceniu budowania wpisy `.nt` i dokumentacja są tłumaczone za pomocą [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Przykład pliku [i18n.nt](../../i18n.nt) w głównym katalogu repozytorium:

```nt
-
  dir: ./**/i18n
  from: zh
-
  dir: site/doc
  from: zh
```

- `dir`: wyróżnik katalogu do przeskanowania pod kątem tłumaczeń
- `from`: kod języka źródłowego
- `to`: lista kodów języków docelowych; w razie pominięcia tłumaczone są wszystkie języki docelowe wbudowane w narzędzie

Szczegółowy opis interfejsów poszczególnych podpakietów oraz pełna lista parametrów wiersza poleceń znajdują się w [dokumentacji CLI](../../pkg/cli/i18n/zh/README.md).
