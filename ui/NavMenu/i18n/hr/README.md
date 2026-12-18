# NavMenu – responsivni gornji navigacijski izbornik

Na stolnom pregledniku bočno se prikazuju međusobno neovisne navigacijske poveznice u obliku staklenih kapsula (ponovna upotreba `.BtnP` komponente `Btn`, iste visine i vizualne teksture kao desna `.BtnC`, pri čemu se trenutačno odabrana stavka `.A` označava udubljenom sjenom); pri širini ekrana `<= 700px` automatski se skupljaju u kružnu hamburger tipku, čijim se klikom otvara bočna ladicna navigacija `ui/Side`, uz istodobnu podršku za HTML popis poveznica `<a>` s progresivnom hidratacijom i statičkim renderiranjem.

## Upotreba

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Klijentsko renderiranje
const [setItems, setActive, unmount] = NavMenu(
  nav_left,
  [
    ['Početna', '/zh/', true],
    ['Dokumentacija', '/zh/doc/dev', false],
    ['Komponente', '/zh/ui/', false]
  ],
  document.body
)

// SSG statički HTML s postupnom hidratacijom (zadržava se izravan izlaz <a> tagova za SEO)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Svojstva

- Na stolnom pregledniku `.NavList > .NavLink.BtnP` i u mobilnoj ladici `.NavDrawer > .NavLink` dijele isti status.
- Stil poveznica na stolnom pregledniku u potpunosti potječe iz `.BtnP`, bez dodatnog okvira; lijevi rub poravnan je s rubom sadržaja stranice `.PageW`, pa nije potrebna kompenzacija negativnim marginom.
- Podržava izravan izlaz prethodno renderiran putem SSG-a te klijentsko renderiranje na webu
