# NavMenu — responsīvs augšējās navigācijas izvēlne

Darbvirsmas versijā navigācijas saites tiek parādītas horizontāli stiklveida kapsulās (aktīvajam vienumam ir divslāņu apmales izceltne `.A`); kad loga platums ir `<= 700px`, tās automātiski tiek sarautas apaļā burgera pogā, kuru noklikšķinot tiek atvērts sānu izveltnes navigācijas panelis `ui/Side`. Tiek atbalstītas arī HTML `<a>` saites ar pakāpenisku hidrēšanu no statiska renderējuma.

## Lietošana

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Renderēšana klienta pusē
const [setItems, setActive, unmount] = NavMenu(
  nav_left,
  [
    ['Sākums', '/zh/', true],
    ['Dokumentācija', '/zh/doc/dev', false],
    ['Komponenti', '/zh/ui/', false]
  ],
  document.body
)

// SSG statiskais HTML ar pakāpenisku hidrēšanu (saglabājot SEO draudzīgās <a> iezīmes)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Iespējas

- Darbvirsmas versijas `.NavList > .NavLink` un mobilās izveltnes `.NavDrawer > .NavLink` izmanto vienu un to pašu stāvokli
- Aktīvajam stāvoklim `.A` tiek izmantots stiklveida efekts un `3px double` divslāņu apmales tekstūra
- Atbalsta gan SSG iepriekšējo renderēšanu un tiešo izvadi, gan tīkla klienta renderēšanu
