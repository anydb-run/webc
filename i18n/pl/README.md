# webc

System bezramowych komponentów funkcjonalnych oraz łańcuch narzędzi do budowania, wspierający platformy Web i Lynx.

Każdy komponent mieści się w odrębnym katalogu zawierającym kod źródłowy, style, wielojęzyczne frazy oraz punkt podglądu; w etapie budowania obsługuje się generowanie natywnych artefaktów ESM bez zależności npm, które można bezpośrednio pobrać i modyfikować lub importować przez online'owy adres URL za pomocą `import`.

Dzięki [oxc-parser](https://www.npmjs.com/package/oxc-parser) w czasie kompilacji wywołania `$i18n` są przepisywane na odczyt pakietów językowych po indeksie pozycyjnym; przełączenie języka odświeża teksty na interfejsie w miejscu, bez przeładowania strony.

W środowisku deweloperskim wpisy tłumaczeń są ładowane na żądanie per komponent z obsługą gorącego odświeżania; niezależne pakiety wydawnicze ładują odpowiadające pliki językowe na żądanie per komponent; budowanie całej witryny łączy treści per język w pliki z haszem treści, z opcją przesłania do magazynu obiektowego lub zapisu do katalogu lokalnego.

## Instalacja

Globalna instalacja narzędzia wiersza poleceń (wymaga uprzedniej instalacji [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

## Użycie

Tworzenie komponentów, uruchamianie podglądu witryny demonstracyjnej, dwuetapowe budowanie samodzielnego pakietu komponentu i pobieranie go do projektu konsumenta:

```sh
# Tworzenie szkieletu nowego komponentu
webc new Alert

# Uruchomienie podglądu witryny demonstracyjnej wszystkich komponentów
webc dev

# Uruchomienie izolowanego debugowania pojedynczego komponentu (opcjonalnie włącz strumień debugowania Lynx)
webc dev Copy --lynx

# Krok 1：Budowa czytelnych komponentów do pobrania bez zależności npm do katalogu dist/dl
webc dl

# Krok 2：Budowa dwuwarstwowego pakietu odniesień do URL online i publikacji npm z dist/dl do dist/pub
webc pub

# Pobieranie komponentów i ich zależności z CDN lub katalogu lokalnego do src/ui bez użycia npm（bez modyfikacji package.json）
webc add Copy Toast -o src/ui

# Budowanie zasobów produkcyjnych całego serwisu oraz pakietów językowych z haszami treści
webc build --target all
```

Można również bezpośrednio importować artefakty budowy z kroku 2 w przeglądarce lub kodzie front-end przez URL online：

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
```

## Struktura pakietów

- [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli)：narzędzie wiersza poleceń integrujące szablony startowe, debugowanie, tłumaczenie, dwuetapowe budowanie, pobieranie bez npm oraz pakowanie całego serwisu
- [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile)：kompilator AST dla `$i18n`, skaner zależności importowanych oraz walidator kompilacji pakietów językowych `.nt`
- [@webc.site/i18n](https://www.npmjs.com/package/@webc.site/i18n)：zarządzanie stanem wielojęzycznym, globalny bus międzyinstancyjny, rozgłaszanie między kartami oraz dwustronny loader runtime
- [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild)：wtyczka [Rsbuild](https://rsbuild.dev/) unifikująca konfiguracje budowania Web i [Lynx](https://lynxjs.org/) oraz middleware witryny demonstracyjnej
- [@webc.site/web](https://www.npmjs.com/package/@webc.site/web)：natywne operacje na węzłach przeglądarki, wstrzykiwanie stylów, wiązanie zdarzeń, schowek oraz prymitywy wirtualnego paska przewijania
- [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx)：Zgodne na obu platformach prymitywy węzłów oparte na Lynx Element PAPI oraz dwuwątkowy mostek między wątkiem głównym a wątkiem tła
- [@webc.site/rx](https://www.npmjs.com/package/@webc.site/rx)：Minimalistyczne, czysto funkcjonalne reaktywne kontenery wartości oraz prymitywy pochodnych subskrypcji

## Katalog komponentów

Każdy komponent znajduje się w `ui/<nazwa_komponentu>/` i zawiera w sobie wszystkie zasoby runtime i dokumentacji：

- `_.js`：Główny punkt wejścia komponentu, eksportuje funkcję montowania `(dom, ...args) => unmount`
- `_.styl`：Style [Stylus](https://stylus-lang.com/), pisane w zakresie korzeniowej nazwy klasy komponentu, bez `@import` między komponentami
- `i18n/<język>/_.nt`：Pojedyncza warstwa spłaszczonych wpisów klucz–wartość, z obsługą interpolacji szablonów [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
- `i18n/<język>/README.md`：Dokumentacja komponentu, nagłówek pierwszego wiersza służy jako podsumowanie indeksu strony demonstracyjnej
- `demo/`：Samodzielny punkt wejścia podglądu, automatycznie pomijany przy budowaniu niezależnego pakietu do pobrania

## Wbudowane komponenty

- [Box](https://atomgit.com/anydb/webc/tree/main/ui/Box)：Karta kontenera z etykietą i wielowierszowym opisem
- [Copy](https://atomgit.com/anydb/webc/tree/main/ui/Copy)：Przycisk kopiowania jednym kliknięciem, z wskaźnikiem stanu i automatycznym resetem
- [I18n](https://atomgit.com/anydb/webc/tree/main/ui/I18n)：Wykasywany wybór języka
- [Scroll](https://atomgit.com/anydb/webc/tree/main/ui/Scroll)：Kontener z niestandardowym pływającym paskiem przewijania, kompatybilny z wieloma platformami
- [Tab](https://atomgit.com/anydb/webc/tree/main/ui/Tab)：Panel kart z przełączaniem stanów
- [Toast](https://atomgit.com/anydb/webc/tree/main/ui/Toast)：Lekki komunikat na górze ekranu, z automatycznym zamykaniem, zastępowaniem w kolejce i wyjściem po naciśnięciu Esc

## Konfiguracja tłumaczeń

Przy wykonywaniu `webc tran` lub przesłaniu `--tran` w poleceniu budowania tłumaczenie wpisów `.nt` i dokumentacji odbywa się za pośrednictwem [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Przykład `i18n.nt` w katalogu głównym repozytorium：

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: symbol wieloznaczny dla katalogu do przeskanowania i przetłumaczenia
- `from`：kod w języku źródłowym
- `to`：Lista kodów języków docelowych; pominięcie oznacza tłumaczenie na wszystkie języki wbudowane w narzędzie

Pełne opisy interfejsów poszczególnych podpakietów oraz listy wszystkich parametrów wiersza poleceń znajdują się w dokumentacji pod adresem [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli).
