# NavMenu nabigazio-menu goiztiar erantzulea

Mahaigaineko bertsioan, elkarren independenteko kapsula beirazko nabigazio-loturak horizontalki erakusten dira (`Btn`-ren `.BtnP` berrerabiliz, eskuineko `.BtnC`-rekin altuera eta itxura berberak izanik; une honetan aukeratutako elementua `.A` barneko itzal konkabo bidez identifikatzen da). Pantailaren zabalera `<= 700px` denean, automatikoki orrazki-botoi biribil batera trukatzen da; sakatzean, `ui/Side` alboko panel arrastagarria agertzen da. Era berean, progresiboki hidratatutako errendatze estatikoan oinarritutako HTML `<a>` loturen zerrendak ere onartzen ditu.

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

- Mahaigaineko `.NavList > .NavLink.BtnP` eta mugikorreko panelaren `.NavDrawer > .NavLink` elementuek egoera bera partekatzen dute.
- Mahaigaineko loturen estiloa erabat `.BtnP`-tik dator: ez du kanpo-markorik, ezkerreko ertzak orrialdeko edukiaren `.PageW`-rekin lerro berean dago, eta ez da kanpo-marjina negatiboren bidez konpentsatu behar.
- SSG aurre-errendatzearen zuzeneko irteera eta web-bezeroaren aldeko errendatzea onartzen ditu
