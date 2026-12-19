# Bo-vasgeplakte matglas sypaneel-navigasie

Naatlose vloeibareglas-plafon- en sykant-navigasiepaneel (sonder buitenskaduwee), wat deur `var(--nav-top, 68px)` glad met die boonste navigasiebalk inkrimp/verskyn, sy posisie bepaal en die sigbare gebied se hoogte beperk; dit bevat ingeboude titelskeidingslyne, meervlak-indentasie (`.L3`) en ’n blou linkerwaartse aanduidingsbalk vir die huidige status, met ondersteuning vir CSR-dinamiese uitlevering en SSG-geprogresseerde hidratasie.

## Aankoppelingspunte

Oordra bloot die `[label, href, active, level]`-lys om die skakel se oorspronklike gedrag te behou. Vir binnenshuise navigasie oordra `onPick(href, index, label)`; die geselekteerde item word eers bygewerk. Bestaande statiese kroeë kan direk met `menuHydrate` gekoppel word. Roep die ooreenstemmende skoonmaakfunksie op wanneer dit ontkoppel word.

## Gebruiksvoorbeeld

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { init, setActive, unmount } = Menu(host, navigate)
init('Dokumentasie', [
  ['Vinnige begin', '#start', true],
  ['Gidsstruktuur', '#tree', false, 3]
])

// Geleidelike hidratasie: statiese DOM-uitleg
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parameters en eksport

- `Menu(dom, onPick = null, cls = '')` koppel die sypaneel aan en gee `{ root, init, setActive, unmount }` terug. `cls` word by die klasnaam van die hoofknooppunt gevoeg.
- `init(title, item_li)` werk die titel en skakellys gelyktydig by. Elke item is `[label, href, active?, level?]`; as `level` groter as 2 is, word inskuifklassenames soos `.L3` gebruik. As dit weggelaat word, word dit as 'n vlak-een-item behandel. Verberg die titelbalk wanneer die titel 'n leë string is.
- `setActive(indexOrHref)` werk die huidige item by volgens die indeks (beginnend by nul) of die skakeladres, en rol na die sigbare posisie.
- Nadat `onPick(href, index, label)` oorgedra is, word die huidige item bygewerk voor 'n skakel geklik word, word die oorspronklike oorgang geblokkeer en word die terugroepfunksie aangeroep. Nadat die terugroep voltooi is, bepaal die toepassing die navigasie.
- Genoemde uitvoer `menuHydrate(root, onPick = null)`: neem die vooraf gerenderde `.Menu`-knooppunt direk oor en gee `[setActive, unmount]` terug. As die knooppunt nie `.MenuList` het nie, gee dit 'n leë operasiefunksie terug.
