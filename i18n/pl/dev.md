# Proces rozwoju komponentów

Czteropiętrowa architektura komponentów wielokrotnego użytku i zamknięty obieg rozwoju.

## 1. Warstwy i współdzielenie kodu wspólnego

- Warstwa prymitywów platformy [pkg/](../../pkg/): przechowuje kompilator, prymitywy runtime'u i narzędzia do budowania; nie zawiera motywów wizualnych ani logiki biznesowej
- Warstwa czystych narzędzi JS (`ui/<name>/`, nazewnictwo camelCase, np. [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [outTap](../../ui/outTap/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/)): przechowuje współdzielone między komponentami zachowania i logikę narzędziową w czystym JS; nie zawiera `_.styl` ani `demo/`, może być traktowana jako pełnoprawny moduł w poleceniu `webc add` lub importowana jako pojedynczy plik przez CDN; w witrynie demonstracyjnej klasyfikowana według przeznaczenia, np. w kategoriach „czyste skrypty" lub „żądania i routery"
- Warstwa komponentów podstawowych stylów (klasa `style`, nazewnictwo UpperCamelCase): np. [Lg](../../ui/Lg/) (tokeny projektowe i szklisty materiał), [Bg](../../ui/Bg/) (bezszwowe tło płótna), [Btn](../../ui/Btn/) (zintegrowany system przycisków), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); plik `_.js` nie eksportuje niczego w JS – służy wyłącznie do importu skutków ubocznych własnego pliku `_.styl` oraz komponentów podstawowych stylów
- Warstwa komponentów interaktywnych i treści (klasa `ui`, nazewnictwo PascalCase): współdzieli komponenty bazowych stylów i moduły czystych narzędzi JS, eksportuje interfejsy montowania jako czyste funkcje zwracające uchwyl odmontowania lub zbiór elementów sterujących (w krotce wielu uchwytów `unmount` umieszcza się na końcu; przy 4 i więcej elementach zwraca się nazwany obiekt)
- Warstwa składania strony demonstracyjnej [site/](../../site/): zachowuje konfigurację stron [site.nt](../../site/site.nt), szkielet Pug i skrypty wejściowe; ogólne interakcje, prymitywy i typografia przeniesione w całości do `ui/` lub `pkg/`
- Współdzielone układy demonstracyjne [ui/_demo/](../../ui/_demo/): katalog z prefiksem `_` służy do współdzielenia w `demo/` komponentów funkcji generujących przykładowe dane oraz publicznych stylów układu (np. `.DemoRow`, `.DemoCol`, `.DemoMsg`); proces kompilacji i dystrybucji automatycznie ignoruje katalogi z prefiksem podkreślenia

## 2. Scaffolding i planowanie struktury katalogów

- Zanim zaczniesz, sprawdź istniejące komponenty w [ui/](../../ui/) oraz [Indeks komponentów](./README.md#内置组件); podstawowe funkcje nadające się do ponownego użycia należy najpierw reaplikować lub rozszerzyć.
- Najpierw zarejestruj nazwę w [grupie komponentów](../../site/compGroup.js). W katalogu głównym repozytorium wykonaj `bun new motionCurve`, aby utworzyć czysty skryptowy komponent w małym camelCase. Szablon generuje wyłącznie `_.js` i `i18n/zh/README.md`. Zastąp przykładową funkcję i osobno zweryfikuj samodzielne importowanie oraz rzeczywiste strony wywołujące. Patrz też [ease](../../ui/ease/) i [textSegment](../../ui/textSegment/).
- Komponenty ze stylami i demo mają nazwy w dużym camelCase. Wykonaj poniższe polecenie, aby wygenerować pełny katalog.

```sh
bun new Alert
```

- Konwencje struktury katalogów:
  - `ui/<Comp>/_.js`: główny punkt wejścia komponentu
  - `ui/<Comp>/_.styl`: style komponentu
  - `ui/<Comp>/demo/`: niezależny punkt wejścia podglądu oraz wpisy demo `demo/i18n/zh/_.nt` (`dl`/`pub` i `add` ignorowane automatycznie)
  - `ui/<Comp>/i18n/zh/_.nt`: wpisy chińskie komponentu (tylko teksty używane bezpośrednio przez komponent)
  - `ui/<Comp>/i18n/zh/README.md`: chińska dokumentacja opisowa komponentu
  - `ui/<Comp>/svg/`: własne ikony SVG komponentu (tworzone przy potrzebie)

## 3. Pisanie logiki komponentu (`ui/<Comp>/_.js`)

- Przed rozpoczęciem pracy przeczytaj [Konwencje kodu JS](../../skill/js.md) (czyste funkcje bez `class`, funkcje strzałkowe, scalane deklaracje `const`, zmienne listowe kończące się na `_li`, komentarze po angielsku).
- Operacje na węzłach, zapytania i czyszczenie – prymitywy importuje się spójnie z [dom](../../ui/dom/) (`../dom/_.js`):
  - Kontenery i etykiety: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Operacje i zapytania: `$txt`、`$cls`、`$join`、`$toggle`、`$attr`、`$get`、`$has`、`$find`、`$style`、`$add`、`$ins`、`$rm`、`$clear`
  - Zdarzenia i odmontowanie: `$on`、`$esc`、`$root`、`$un`（agreguje wiele funkcji odmontowania i zapewnia idempotentne czyszczenie）、`$unPush`（zbiera jedynie opcjonalne uchwyty odmontowania typu funkcja）
- Zakaz bezpośredniego wywoływania `document.createElement`; do czyszczenia lub podmiany węzłów potomnych list dynamicznych używaj `$rm` lub `$clear`, nie polegaj na `.textContent = ''`, aby zachować spójne zachowanie w przeglądarce i środowisku testów bezgłowych.
- Komponent nie może bezpośrednio wysyłać żądań biznesowych. Wymagane interfejsy przekazuje się pozycyjnie do `init(load, submit)`, a wywołania zwrotne opcjonalnej funkcji przekazuje się pozycyjnie naraz do `setXxx(a, b, c)` — cała grupa jest rejestrowana i odrejestrowywana. Demono dostarcza dane lokalne, a oficjalna strona samodzielnie wstrzykuje wywołania zwrotne żądań. Pełny przykład: [Przewodnik po tworzeniu komponentów](../../skill/webc.md).
- Komponenty akceptujące zewnętrzne listy lub tagi muszą obsługiwać ładowarkę w postaci `(lang) => ...` lub udostępniać obsługiwacz aktualizacji in-place, np. `init(title, item_li)`. Niezależny stan należy aktualizować za pomocą `setActive`, aby zapewnić synchroniczną zmianę bez odświeżania strony przy przełączaniu języka oraz zachować stan interakcji użytkownika (szczegóły w [specyfikacji wielojęzyczności i dokumentacji](./i18n.md)).
- Zależności między komponentami importuj bezpośrednio za pomocą ścieżek względnych (np. `import '../Btn/_.js'` lub `import scrollHide from '../scrollHide/_.js'`); [dl.js](../../pkg/cli/src/cmd/dl.js) i `webc add` automatycznie rozwiązują zależności transytywne.

## 4. Pisanie stylów i ikon (`ui/<Comp>/_.styl`)

- Zgodnie z [Konwencją stylów i projektu bezszwowego](./styl.md) najpierw reużyj tokeny zmiennych `Lg` oraz nazwy klas `Btn`/`Badge`; zakaz `@import` między komponentami.

## 5. Pisanie niezależnego demo i dokumentacji

- Konwencje demo: [Przewodnik po demo i debugowaniu](./demo.md); konwencje wpisów i README: [Konwencje wielojęzyczności i dokumentacji](./i18n.md).

## 6. Testy i odbiór wizualny

1. Dodaj testy jednostkowe dla nowych komponentów w [ui.component.test.js](../../test/ui.component.test.js); w przypadku dodawania lub usuwania w katalogu `ui/` lub zmian zależności między komponentami synchronicznie zaktualizuj [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) i [cli.test.js](../../test/cli.test.js).
2. Uruchom `bun test`, aby zweryfikować zachowanie komponentów, dwuetapowy proces budowania (`dl` -> `pub`), instalację zależności `add` oraz budowę strony demonstracyjnej.
3. Wykonaj `bun dev <Comp>` oraz `bun dev`, otwórz w przeglądarce `http://127.0.0.1:3000` i sprawdź widok desktopowy (`1280x800`) oraz mobilny (`390x844`).

## 7. Weryfikacja i tłumaczenia wielojęzyczne

- Porównaj z [wytycznymi kodu JS](../../skill/js.md) oraz [wytycznymi dotyczącymi stylów i spójnego projektu](./styl.md), aby zweryfikować duplikację kodu i konflikty nazw klas.
- Po zatwierdzeniu docelowej wersji dokumentacji i terminologii w języku chińskim uruchom `bun run tran`, aby wygenerować pozostałe wersje językowe.
