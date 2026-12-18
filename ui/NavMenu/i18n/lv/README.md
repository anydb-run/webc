# NavMenu — responsīvs augšējās navigācijas izvēlne

Darbvirsmas versijā horizontāli tiek attēloti savstarpēji neatkarīgi stiklveida kapsulu navigācijas saites (atkal izmantojot `Btn` komponenta `.BtnP` klasi, kas ir tāda paša augstuma un tekstūras kā labajā pusē esošais `.BtnC`; aktīvā vienuma `.A` stāvoklis tiek norādīts ar ieliektu ēnu). Kad loga platums ir `<= 700px`, tās automātiski tiek sarautas apaļā burgera pogā, kuru noklikšķinot tiek atvērta sānu izveltnes navigācija `ui/Side`. Tiek atbalstītas arī HTML `<a>` saites saraksti ar progresīvu hidratāciju un statisko renderēšanu.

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

- Darbvirsmas versijas `.NavList > .NavLink.BtnP` un mobilās versijas izveltnes `.NavDrawer > .NavLink` izmanto vienu un to pašu stāvokli
- Darbvirsmas versijas saites stils pilnībā izriet no `.BtnP` — papildu rāmji nav nepieciešami, kreisā mala atrodas tajā pašā līmenī kā lapas satura bloks `.PageW`, un negatīvas malas attāluma kompensācija nav vajadzīga
- Atbalsta gan SSG iepriekšējo renderēšanu un tiešo izvadi, gan tīkla klienta renderēšanu
