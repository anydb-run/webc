# NavMenu responsywny górny pasek nawigacyjny

Wersja desktopowa wyświetla poziomo niezależne od siebie szklane kapsułki nawigacyjne (ponownie wykorzystując `.BtnP` z komponentu `Btn`, o tej samej wysokości i fakturze co znajdujący się po prawej stronie `.BtnC`; bieżący element `.A` oznaczony jest wklęsłym cieniem). Przy szerokości okna `<= 700px` automatycznie zwijają się one w okrągły przycisk hamburgera. Po pierwszym kliknięciu ładowany na żądanie jest boczny szufladowy panel nawigacyjny `ui/Side`. Obsługiwana jest również stopniowa hydratacja statycznie renderowanej listy linków HTML `<a>`.

## Kluczowe punkty integracji

Wywołaj `NavMenu(dom, pop_dom?, onPick?)`, aby zamontować komponent; zwróci on `[init, setActive, unmount]`. Użyj `init(items, active?)`, aby jednocześnie ustawić listę linków i bieżącą stronę — każdy element musi mieć jedynie postać `[label, href]`. Jako bieżącą stronę można przekazać adres linku lub indeks zaczynający się od 0; jeśli nie zostanie podany, zachowywany jest poprzedni wybór. Do samodzielnej zmiany bieżącej strony służy `setActive(key)`.

Zarówno nawigacja desktopowa, jak i mobilny panel szufladowy korzystają z opcjonalnego `onPick(href, index, label)`; nie wymaga on wartości zwrotnej. Po przekazaniu funkcji zwrotnej to aplikacja obsługuje przekierowanie. W nawigacji statycznej wywołaj `navMenuHydrate`, aby powiązać istniejące linki; podczas odmontowywania wywołaj zwróconą funkcję czyszczącą.

## Użycie

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Renderowanie po stronie klienta
const [init, setActive, unmount] = NavMenu(nav_left, document.body)
init([
  ['Strona główna', '/zh/'],
  ['Dokumentacja', '/zh/doc/dev'],
  ['Komponenty', '/zh/ui/']
], '/zh/')

// Progresywna hydratacja statycznego HTML w trybie SSG (zachowuje tagi <a> do bezpośredniego wyjścia SEO)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Funkcje

- Desktopowe `.NavList > .NavLink.BtnP` i mobilne w szufladzie `.NavDrawer > .NavLink` współdzielą ten sam stan
- Styl linków w wersji desktopowej pochodzi w całości z `.BtnP`, bez dodatkowej ramki; lewa krawędź jest wyrównana z treścią strony `.PageW`, więc nie potrzebuje kompensacji ujemnym marginesem zewnętrznym
- Obsługuje bezpośrednie wyjście wstępnie wyrenderowanego HTML w trybie SSG oraz renderowanie po stronie klienta w przeglądarce

## Parametry i eksporty

- Domyślnie eksportowany jest `NavMenu(dom, pop_dom = null, onPick = null)`, zwracający `[init, setActive, unmount]`. `pop_dom` to kontener montowania mobilnego panelu szufladowego; jeśli nie zostanie podany, używany jest węzeł bazowy menu.
- `init(items, active = ostatni wybór)` ustawia listę linków i bieżący element. Każdy element ma postać `[label, href]`, a jako `active` można przekazać adres linku lub indeks zaczynający się od zera.
- `setActive(indexOrHref)` aktualizuje bieżący element i zwija mobilny panel szufladowy. `onPick(href, index, label)` jest wywoływany po kliknięciu w wersji desktopowej lub w panelu szufladowym; bieżący element jest aktualizowany przed wywołaniem, a natywne przekierowanie jest blokowane.
- Eksport nazwany: `navMenuHydrate(root, pop_dom = $root(), onPick = null)` — przejmuje pre-renderowany element `.NavMenu` (`pop_dom` domyślnie to węzeł bazowy strony) i zwraca funkcję odmontowującą. Jeśli brakuje przycisków lub listy, zwracana jest funkcja no-op.
