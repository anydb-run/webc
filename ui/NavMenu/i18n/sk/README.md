# NavMenu – responzívne horné navigačné menu

Na stolných zariadeniach sa navzájom nezávislé sklenené kapsulovité navigačné odkazy zobrazujú vodorovne (opätovne sa využíva `.BtnP` z komponentu `Btn`, rovnaká výška a vizuálna textúra ako `.BtnC` vpravo; aktuálna položka `.A` je označená vnútorným tieňom). Pri šírke okna `<= 700px` sa automaticky zbalí do kruhového hamburgerového tlačidla, po kliknutí sa rozbalí bočný posuvný panel `ui/Side`, zároveň sa podporuje zoznam odkazov HTML `<a>` s progresívnou hydratáciou a statickým vykresľovaním.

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

- Stolná verzia `.NavList > .NavLink.BtnP` a mobilný posuvný panel `.NavDrawer > .NavLink` zdieľajú rovnaký stav.
- Vzhľad odkazov v stolnej verzii vychádza výlučne z `.BtnP`, bez dodatočného vonkajšieho okraja; ľavý okraj je zarovnaný s obsahom stránky `.PageW`, kompenzácia zápornej vonkajšej vzdialenosti nie je potrebná.
- Podporuje priame generovanie pri predvykresľovaní SSG aj vykresľovanie na strane webového klienta
