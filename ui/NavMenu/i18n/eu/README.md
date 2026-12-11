# NavMenu nabigazio-menu goiztiar erantzulea

Mahaigainean, kapsula beirazko nabigazio-loturak horizontalki erakusten ditu (gaur egun aktibatutako elementuak marra bikoitzaren distira du, `.A`); pantailaren zabalerak `<= 700px` badu, automatikoki tolestu egiten da hamburger-botoi biribil bihurtzeko, eta sakatzean `ui/Side` alboko panela bistaratzen da. Era berean, HTMLko `<a>` loturen zerrenden errendatze estatikoaren hidratazio progresiboa ere onartzen du.

## Erabilera

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Bezeroaren aldeko errendatzea
const [setItems, setActive, unmount] = NavMenu(
  nav_left,
  [
    ['Hasierako orria', '/zh/', true],
    ['Dokumentazioa', '/zh/doc/dev', false],
    ['Osagaiak', '/zh/ui/', false]
  ],
  document.body
)

// SSG errendatze estatikoaren hidratazio progresiboa (SEO zuzeneko irteerako `<a>` etiketak mantenduz)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Ezaugarriak

- Mahaigaineko `.NavList > .NavLink` eta mugikorreko panelako `.NavDrawer > .NavLink` elementuek egoera bera partekatzen dute
- Egoera aktiboan, `.A` elementuak beirazko efektua eta `3px double` marra bikoitzaren itxura erabiltzen ditu
- SSG aurre-errendatzearen zuzeneko irteera eta web-bezeroaren aldeko errendatzea onartzen ditu
