# Proces rozwoju komponentów

Czteropoziomowa architektura komponentów z mechanizmem ponownego użycia i zamknięta pętla developmentu.

## 1. Warstwy i ponowne użycie kodu współdzielonego

- Warstwa prymitywów platformy [pkg/](../../../pkg/): przechowuje prymitywy kompilatora, środowiska uruchomieniowego i narzędzia buildowe; nie zawiera stylizacji wizualnych ani logiki biznesowej
- Warstwa narzędzi czystego JS (`ui/<name>/`, nazywanie camelCase, np. [dom](../../../ui/dom/), [key](../../../ui/key/), [lazyMount](../../../ui/lazyMount/), [link](../../../ui/link/), [outTap](../../../ui/outTap/), [router](../../../ui/router/), [rx](../../../ui/rx/), [scrollHide](../../../ui/scrollHide/), [scrollSpy](../../../ui/scrollSpy/), [store](../../../ui/store/)): przechowuje logikę czystego JS ponownie używaną między komponentami; nie zawiera `_.styl` ani `demo/`, może uczestniczyć jako pełnoprawny moduł w `webc add` i imporcie jednoplikowym z CDN; na stronie demo grupowana według przeznaczenia do kategorii „Czyste skrypty" lub „Zlecenia i routing" itp.
- Warstwa komponentów bazowych stylów (typ `style`, nazywanie PascalCase): np. [Lg](../../../ui/Lg/) (tokeny projektowe i materiał szklany), [Bg](../../../ui/Bg/) (bezszwowe tło canvas), [Btn](../../../ui/Btn/) (zintegrowany system przycisków), [Badge](../../../ui/Badge/), [DocGrid](../../../ui/DocGrid/), [Load](../../../ui/Load/); `_.js` nie zawiera żadnych eksportów JS, jedynie importuje efekty uboczne własnego `_.styl` i komponentów bazowych stylów
- Warstwa komponentów interakcji i treści (typ `ui`, nazywanie PascalCase): ponownie wykorzystuje komponenty bazowych stylów i moduły czystego JS, eksportuje czyste funkcje montowania zwracające uchwyt odinstalowania lub zbiór kontroli (w krotce wielu uchwytów `unmount` umieszczane na końcu; od 4 elementów zwracany jest obiekt nazwany)
- Warstwa składania strony demo [site/](../../../site/): zachowuje konfigurację stron [site.nt](../../../site/site.nt), szkielet Pug i skrypt wejściowy; ogólna interakcja, prymitywy i typografia są w całości przenoszone do `ui/` lub `pkg/`
- Współdzielony layout demo [ui/_demo/](../../../ui/_demo/): katalog z przedrostkiem `_` służy do współdzielenia funkcji generujących dane przykładowe oraz wspólnych stylów layoutu w `demo/` komponentów (np. `.DemoRow`, `.DemoCol`, `.DemoMsg`); proces kompilacji i dystrybucji automatycznie ignoruje katalogi z przedrostkiem podkreślenia

## 2. Szkielet i planowanie struktury katalogów

- Zanim utworzysz nowy komponent, sprawdź istniejące komponenty w [ui/](../../../ui/) oraz [Szybki przegląd komponentów](../../../skill/ls.md); podstawowe funkcjonalności nadające się do ponownego użycia są priorytetowo wykorzystywane lub rozszerzane.
- Szkielet automatycznie aktualizuje [Grupy komponentów](../../../site/compGroup.js). Narzędzia camelCase trafiają do `cat_js`, komponenty PascalCase do `cat_ui`; można też użyć `--cat`, aby wskazać istniejącą grupę. W katalogu głównym repozytorium uruchom `bun new motionCurve`, aby utworzyć komponent czystego skryptu w camelCase. Szkielet generuje jedynie `_.js` i `i18n/zh/README.md`. Zamień funkcje przykładowe i zweryfikuj osobno samodzielny import oraz faktycznego wywołującego. Porównaj z [ease](../../../ui/ease/) i [textSegment](../../../ui/textSegment/).
- Komponenty ze stylami i demo używają nazewnictwa PascalCase; uruchom poniższe polecenie, aby wygenerować kompletną strukturę katalogów.

```sh
bun new Alert
```

- Konwencja struktury katalogów:
  - `ui/<Comp>/_.js`: główny punkt wejścia komponentu
  - `ui/<Comp>/_.styl`: style komponentu
  - `ui/<Comp>/demo/`: niezależny punkt podglądu oraz wpisy demo `demo/i18n/zh/_.nt` (`dl`/`pub` i `add` są automatycznie ignorowane)
  - `ui/<Comp>/i18n/zh/_.nt`: wpisy po chińsku komponentu (tylko teksty używane przez właściwy komponent)
  - `ui/<Comp>/i18n/zh/README.md`: chińska dokumentacja komponentu
  - `ui/<Comp>/svg/`: własne ikony SVG komponentu (tworzone wedle potrzeby)

## 3. Pisanie logiki komponentu (`ui/<Comp>/_.js`)

- Przed rozwijaniem przeczytaj [Konwencję kodu JS](../../../skill/js.md) (czyste funkcje bez `class`, funkcje strzałkowe, scalone deklaracje `const`, zmienne listowe kończące się na `_li`, komentarze po angielsku).
- Prymitywy węzłów, zapytań i czyszczenia importuj spójnie z [dom](../../../ui/dom/) (`../dom/_.js`):
  - Kontenery i znaczniki: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Operacje i zapytania: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Zdarzenia i odinstalowanie: `$on`, `$esc`, `$root`, `$un` (agreguje wiele funkcji odinstalowania i gwarantuje idempotentne czyszczenie), `$unPush` (zbiera jedynie opcjonalne uchwyty odinstalowania typu funkcja)
- Zakaz bezpośredniego wywoływania `document.createElement`; do czyszczenia lub zastępowania podwęzłów dynamicznych list użyj `$rm` lub `$clear`, nie polegaj na `.textContent = ''`, aby zachować spójne zachowanie w przeglądarce i środowisku testów headless.
- Komponent nie może bezpośrednio wysyłać żądań biznesowych. Wymagane interfejsy przekazywane pozycyjnie do `init(load, submit)`; kallbacki jednej opcjonalnej funkcji przekazywane pozycyjnie naraz do `setXxx(a, b, c)`, rejestracja i odinstalowanie całych grup. Demo dostarcza dane lokalne, produkcyjna strona sama injektuje kallbacki żądań. Pełny przykład patrz [Przewodnik po tworzeniu komponentów](../../../skill/webc.md).
- Komponenty przyjmujące zewnętrzne listy lub tagi muszą obsługiwać ładowacz w formacie `(lang) => ...` albo dostarczać uchwyt aktualizacji in-place, np. `init(title, item_li)`. Niezależny stan aktualizuje się przez `setActive`, co zapewnia synchroniczną zmianę bez odświeżania przy przełączaniu języka, z zachowaniem stanu interakcji użytkownika (szczegóły w [Specyfikacji wielojęzyczności i dokumentacji](./i18n.md)).
- Zależności międzykomponentowe należy importować bezpośrednio za pomocą ścieżek względnych (np. `import '../Btn/_.js'` lub `import scrollHide from '../scrollHide/_.js'`). Plik [dl.js](../../../pkg/cli/src/cmd/dl.js) i polecenie `webc add` automatycznie rozwiążą zależności pośrednie.

## 4. Napisz style i ikony (`ui/<Comp>/_.styl`)

- Zgodnie ze [Specyfikacją stylów i projektowania bezszwowego](./styl.md) w pierwszej kolejności ponownie wykorzystuj tokeny zmiennych `Lg` oraz klasy `Btn`/`Badge`. Zakazane jest stosowanie `@import` między komponentami.

## 5. Napisz niezależne przykłady i dokumentację

- Wytyczne dotyczące przykładów znajdziesz w [Przewodniku po przykładach i debugowaniu](./demo.md), a specyfikację wpisów i pliku README — w [Specyfikacji wielojęzyczności i dokumentacji](./i18n.md).

## 6. Testowanie i weryfikacja wizualna

1. W pliku [ui.component.test.js](../../../test/ui.component.test.js) dodaj testy jednostkowe nowego komponentu. W przypadku dodawania lub usuwania plików w katalogu `ui/` albo zmian w zależnościach międzykomponentowych zaktualizuj jednocześnie [site.test.js](../../../test/site.test.js), [dist.test.js](../../../test/dist.test.js) i [cli.test.js](../../../test/cli.test.js).
2. Uruchom `bun test`, aby zweryfikować działanie komponentu, dwuetapowe budowanie (`dl` -> `pub`), instalację zależności przez `add` oraz budowę witryny demonstracyjnej.
3. Uruchom `bun dev <Comp>` oraz `bun dev`, a następnie otwórz w przeglądarce adres `http://127.0.0.1:3000` i sprawdź wersję na komputery stacjonarne (`1280x800`) i urządzenia mobilne (`390x844`).

## 7. Weryfikacja końcowa i tłumaczenia wielojęzyczne

- Sprawdź, stosując [Wytyczne dotyczące kodu JS](../../../skill/js.md) oraz [Specyfikację stylów i projektowania bezszwowego](./styl.md), czy nie ma powielonego kodu i konfliktów nazw klas.
- Po zatwierdzeniu ostatecznej wersji dokumentacji i wpisów w języku chińskim uruchom `bun run tran`, aby zsynchronizować i wygenerować wersje w pozostałych językach.
