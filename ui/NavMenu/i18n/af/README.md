# NavMenu responsiewe boonste navigasiemenu

Die stasionêre weergawe toon onafhanklike glas-kapsule-navigasieskakels horisontaal (hergebruik `Btn` se `.BtnP`, met dieselfde hoogte en tekstuur as die regterkant se `.BtnC`; die huidige item `.A` word deur 'n ingedrukte skaduwee aangedui). Wanneer die sigbare breedte `<= 700px` is, klap dit outomaties saam tot 'n ronde hamburgerknoppie. Die eerste klik laai die `ui/Side`-sypaneelnavigasie na behoefte, en dit ondersteun ook HTML-`<a>`-skakellyste met progressiewe hidrasie en statiese uitleg.

## Integrasiepunte

Roep `NavMenu(dom, pop_dom?, onPick?)` aan om dit te koppel; dit gee `[init, setActive, unmount]` terug. Gebruik `init(items, active?)` om sowel die skakels as die huidige bladsy in te stel; elke item benodig slegs `[label, href]`. Die huidige bladsy kan 'n skakeladres of 'n indeks vanaf 0 wees; indien weggelaat, word die vorige keuse behou. Gebruik `setActive(key)` om slegs die huidige bladsy te verander.

Die stasionêre navigasie en die mobiele paneel deel die opsionele `onPick(href, index, label)`, wat geen terugwaarde benodig nie. Wanneer 'n terugroepfunksie oorgedra word, hanteer die toepassing die oorskakeling. Vir statiese navigasie, koppel `navMenuHydrate` aan die bestaande skakels; roep die teruggegee skoonmaakfunksie aan wanneer dit ontkoppel word.

## Gebruik

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Kliënt-kant oordrag
const [init, setActive, unmount] = NavMenu(nav_left, document.body)
init([
  ['Tuis', '/zh/'],
  ['Dokumentasie', '/zh/doc/dev'],
  ['Komponente', '/zh/ui/']
], '/zh/')

// SSG statiese HTML met progressiewe hidrasie (SEO-vriendelike direk uitgelewerde `<a>`-merke behou)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Kenmerke

- Die desktop-`.NavList > .NavLink.BtnP` en die mobiele paneel-`.NavDrawer > .NavLink` deel dieselfde status
- Die skakelstyl op die lessenaar kom volledig uit `.BtnP`, sonder 'n bykomende raam; die linker rand bly op dieselfde lyn as die bladsy-inhoud `.PageW`, sonder dat 'n negatiewe buitelyn nodig is om dit te kompenseer
- Ondersteun SSG-voorafgelewerde inhoud asook webkliënt-ordrag

## Parameters en uitvoere

- Die verstekuitvoer is `NavMenu(dom, pop_dom = null, onPick = null)`, wat `[init, setActive, unmount]` teruggee. `pop_dom` is die houer waarvoor die mobiele paneel gekoppel word; indien weggelaat, word die menu se wortelknooppunt gebruik.
- `init(items, active = vorige keuse)` stel die skakellys en die huidige item in. Elke item is `[label, href]`, en `active` kan 'n skakeladres of 'n indeks vanaf nul wees.
- `setActive(indexOrHref)` werk die huidige item by en klap die mobiele paneel toe. `onPick(href, index, label)` word geaktiveer wanneer op die stasionêre navigasie of paneel geklik word; die huidige item is reeds bygewerk voordat die terugroepfunksie aangeroep word, en die oorspronklike oorskakeling word verhinder.
- Die benoemde uitvoer `navMenuHydrate(root, pop_dom = $root(), onPick = null)` neem die vooraf uitgeleë `.NavMenu` oor. `pop_dom` is standaard die bladsy se wortelknooppunt; dit gee 'n ontkoppelingsfunksie terug. Indien die knoppie of lys ontbreek, gee dit 'n leë funksie terug.
