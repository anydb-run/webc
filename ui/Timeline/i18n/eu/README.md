# Urtearen arabera sailkatutako data-txartelen denbora-lerroko nabigazioa

Blog-posten zerrendetarako eta bertsioen egunkarientzako urtearen arabera multzokatutako data-txartelen zerrenda; mahaigainean, goialdean itsatsitako alboko barra da, eta pantaila estuetan (`<= 860px`), orrialdearen zabalera duen zerrenda arrunt bihurtzen da. CSR errendatzea eta SSGko estatiko-hidratazioa onartzen ditu.

## Sarbidearen puntu nagusiak

Denbora-lerroak taldeen zerrenda hartzen du datu-iturritzat. `onPick(href, name)` transmititu ondoren, aplikazioak bideratzea kudeatzen du. `init(title, group_li)`-k tituluak, urte-taldeak eta guztizko kopurua sinkronizatzen ditu. `setActive(indexOrHref)`-k elementu aktiboa bakarrik eguneratzen du. Orri estatikoek `timelineHydrate(root)` deitu besterik ez dute behar etiketen iragazketa bere gain hartzeko.

## Erabilera-adibidea

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const [init, setActive, unmount] = Timeline(host, navigate)
init('Bloga', [
  ['2026', [['Motorra kaleratu da', '12-06', '/blog/release', true, '2026-12-06']]]
])

// DOM estatikoaren hidratazio graduala (etiketen deskonprimagarriko iragazkia muntatzeko)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parametroak eta esportazioak

- `Timeline(dom, onPick = null, extraRender = null)`-k `[init, setActive, unmount]` itzultzen du.
- `init(title, group_li)`-k tituluak, taldeak eta kopurua eguneratzen ditu. Talde bakoitza `[urtea, artikulu-zerrenda]` da, eta artikulu bakoitza `[izenburua, data, esteka, hautatuta dagoen ala ez, ISO datua]` da. Estekak, berez, kate hutsekoak dira; hautatuta dagoen balioa, berriz, faltsua. ISO data omisioz gero, erakusten den data-testua erabiltzen da.
- `setActive(indexOrHref)`-k elementu aktiboa eguneratzen du zero-tik hasten den indizearen edo estekaren helbidearen arabera. `onPick(href, name)` transmititzen bada, karta sakatzean jatorrizko bideratzea blokeatzen da eta funtzioa deitzen da; deia amaitu ondoren, aplikazioak erabakitzen du nabigazioa.
- `extraRender(act)`-k, lehen aldiz muntatzean, kontrol-eremuko nodoa jasotzen du; botoiak edo osagaiak gehitu eta garbitze-funtzio bat itzul dezake.
- Esportazio izendatua: `timelineHydrate(root)`-k SSR bidez zuzenean sortutako `.TagFilter` zerrenda malkartsua `ui/TagFilter`-ren moduan hidratatzen du; kartaren `data-tag`-aren arabera, ez datorren kartak eta urte hutsak ezkutatzen ditu, eta deskonexio-funtzio bat itzultzen du.
