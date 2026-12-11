# NavMenu viðbragðsvætt efsta ferðamengi

Á skjáborðstölum birtast láréttri glæsilegar kúlur fyrir ferðatengil (virka atriðið með tvöfaldri brúnarhúðun `.A`), þegar skjábreiddin er `<= 700px` fellur það sjálfkrafa saman í hringlaga hamburgerhnapp og þegar þrýst er á hann opnast hliðarhlaup `ui/Side` ferðamengi, sem styður jafnframt stigvaxandi vatnsetningu stöðugt vörpuðra HTML `<a>` tengila.

## Notkun

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Viðskiptavélarvörpun
const [setItems, setActive, unmount] = NavMenu(
  nav_left,
  [
    ['Heimasíða', '/zh/', true],
    ['Handbók', '/zh/doc/dev', false],
    ['Íhlutir', '/zh/ui/', false]
  ],
  document.body
)

// Stigvaxandi vatnsetning SSG-stöðugar HTML (varðveitir SEO-beinútkomu <a>-merkingar)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Eiginleikar

- Á skjáborðstölum deila `.NavList > .NavLink` og `.NavDrawer > .NavLink` í farsímahliðarhlaupi sömu stöðu
- Virka ástandið `.A` notar glæsilega áferð og `3px double` tvöfaldan brúnarhúðun
- Styður SSG-forsýningu með beinni útkomu og vefviðskiptavélarvörpun
