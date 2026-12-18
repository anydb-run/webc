# NavMenu Odzivni zgornji navigacijski meni

Na namizju so vodoravno prikazane medsebojno neodvisne steklene kapsulaste navigacijske povezave (ponovna uporaba `.BtnP` iz `Btn`, enake višine in teksture kot desni `.BtnC`; trenutno izbrani element `.A` je označen z vdolbeno senco). Ob širini vidnega polja `<= 700px` se samodejno zložijo v okroglo hamburger-gumbo; ob kliku se odpre stranska predalna navigacija `ui/Side`. Podprt je tudi seznam povezav HTML `<a>` s postopnim hidriranjem in statičnim izrisovanjem.

## Uporaba

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Izris na odjemalcu
const [setItems, setActive, unmount] = NavMenu(
  nav_left,
  [
    ['Domov', '/zh/', true],
    ['Dokumentacija', '/zh/doc/dev', false],
    ['Komponente', '/zh/ui/', false]
  ],
  document.body
)

// SSG statični HTML s postopnim hidriranjem (obdržane neposredno izpisane oznake <a> za SEO)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Značilnosti

- Namizni `.NavList > .NavLink.BtnP` in mobilna predalna `.NavDrawer > .NavLink` skupaj uporabljata enako stanje.
- Slog namiznih povezav izhaja izključno iz `.BtnP`, brez dodatnega zunanja okvirja; levi rob je poravnan s vsebino strani `.PageW`, zato ni potrebna odškodnja z negativnim robnim poljem.
- Podpira neposredni izpis SSG predizrisa in spletni izris na odjemalcu
