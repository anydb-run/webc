# NavMenu responsywny górny pasek nawigacyjny

Na pulpicie poziomo wyświetlane szklane kapsułki z linkami nawigacyjnymi (aktywny element z podwójną obwódką `.A`); przy szerokości okna `<= 700px` automatycznie zwija się w okrągły przycisk hamburgera, po kliknięciu wysuwa się boczna szuflada nawigacyjna `ui/Side`; obsługuje również listę linków HTML `<a>` z progresywną hydratacją renderowania statycznego.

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

- Elementy `.NavList > .NavLink` na pulpicie oraz `.NavDrawer > .NavLink` w szufladzie mobilnej współdzielą ten sam stan
- Aktywny stan `.A` wykorzystuje efekt szkła oraz podwójną obwódkę `3px double`
- Obsługuje bezpośrednie wyjście wstępnie wyrenderowanego HTML w trybie SSG oraz renderowanie po stronie klienta w przeglądarce
