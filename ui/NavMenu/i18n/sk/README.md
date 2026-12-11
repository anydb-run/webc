# NavMenu – responzívne horné navigačné menu

Na stolných zariadeniach sa navigačné odkazy zobrazujú vodorovne ako sklenené kapsuly (aktívna položka má zvýraznenie v podobe dvojitej čiary `.A`). Pri šírke okna `<= 700px` sa automaticky zbalia do kruhového hamburgerového tlačidla, po ktorého kliknutí sa zobrazí bočný posuvný panel `ui/Side`. Podporuje tiež zoznam HTML odkazov `<a>` s progresívnou hydrataciou pri statickom vykresľovaní.

## Použitie

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Vykresľovanie na strane klienta
const [setItems, setActive, unmount] = NavMenu(
  nav_left,
  [
    ['Domov', '/zh/', true],
    ['Dokumentácia', '/zh/doc/dev', false],
    ['Komponenty', '/zh/ui/', false]
  ],
  document.body
)

// SSG – statické HTML s progresívnou hydrataciou (zachovanie priamo generovaných značiek <a> pre SEO)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Vlastnosti

- Desktopová `.NavList > .NavLink` a mobilná `.NavDrawer > .NavLink` v posuvnom paneli zdieľajú rovnaký stav
- Aktívny stav `.A` využíva sklenený vzhľad a textúru dvojitého rámika `3px double`
- Podporuje priame generovanie pri predvykresľovaní SSG aj vykresľovanie na strane webového klienta
