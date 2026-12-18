# NavMenu responsywny górny pasek nawigacyjny

Wersja desktopowa wyświetla poziomo niezależne od siebie szklane kapsułki z linkami nawigacyjnymi (ponownie wykorzystując `.BtnP` z komponentu `Btn`, o tej samej wysokości i fakturze co znajdujący się po prawej `.BtnC`; aktywny element `.A` oznaczony jest wklęsłym cieniem). Przy szerokości okna `<= 700px` układ automatycznie zwija się do okrągłego przycisku hamburger, po kliknięciu otwiera się boczna szuflada nawigacyjna `ui/Side`, a jednocześnie obsługuje się listę linków HTML `<a>` z progresywnym hydratacyjnym renderowaniem statycznym.

## Użycie

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Renderowanie po stronie klienta
const [setItems, setActive, unmount] = NavMenu(
  nav_left,
  [
    ['Strona główna', '/zh/', true],
    ['Dokumentacja', '/zh/doc/dev', false],
    ['Komponenty', '/zh/ui/', false]
  ],
  document.body
)

// Progresywna hydratacja statycznego HTML w trybie SSG (zachowuje tagi <a> do bezpośredniego wyjścia SEO)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Funkcje

- Desktopowe `.NavList > .NavLink.BtnP` i mobilne w szufladzie `.NavDrawer > .NavLink` współdzielą ten sam stan
- Styl linków w wersji desktopowej pochodzi w całości z `.BtnP`, bez dodatkowej ramki; lewa krawędź jest wyrównana z treścią strony `.PageW`, więc nie potrzebuje kompensacji ujemnym marginesem zewnętrznym
- Obsługuje bezpośrednie wyjście wstępnie wyrenderowanego HTML w trybie SSG oraz renderowanie po stronie klienta w przeglądarce
