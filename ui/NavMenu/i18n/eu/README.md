# NavMenu nabigazio-menu goiztiar erantzulea

Mahaigainean horizontalki erakusten dira elkarrekiko independenteak diren kapsula beirazko nabigazio-loturak (`Btn`-ren `.BtnP` berreraziz, eskuineko `.BtnC`-rekin altuera eta itxura bera dituzte; une honetako elementua `.A`-k identifikatzen da sakonune-itzalekin), erakusleihoaren zabalera `<= 700px` bada automatikoki trinkotzen da hamburger-botoi zirkular batean, lehen klikan behar denean kargatzen du `ui/Side` alboko panel-nabigazioa, eta aldi berean hidratazio progresiboarekin statikoki renderizatutako HTMLko `<a>` loturen zerrendak ere onartzen ditu.

## Integratzeko puntu nagusiak

`NavMenu(dom, pop_dom?, onPick?)` deitu behar da muntatzeko; `[init, setActive, unmount]` itzultzen du. `init(items, active?)` erabiliz loturak eta orrialde aktiboa aldi berean ezartzen dira; elementu bakoitzak `[label, href]` besterik ez du behar. Orrialde aktiborako lotura helbidea edo 0tik hasten den indizea pasa daiteke; ez bada adierazten, aurreko aukerak mantentzen da. Orrialde aktiboa bakarrik aldatzeko, `setActive(key)` erabiltzen da.

Mahaigaineko nabigazioak eta panel mugikorrak `onPick(href, index, label)` hautagarri bera partekatzen dute, ez du itzulpenik behar. Koadroa emanez gero, aplikazioak kudeatzen ditu biraketak. Nabigazio estatikoan, `navMenuHydrate` deitzen da aurrez existitzen diren loturak lotzeko; deskargatzean, itzulitako garbiketa-funtzioa deitzen da.

## Erabilera

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Bezeroaren aldeko errendatzea
const [init, setActive, unmount] = NavMenu(nav_left, document.body)
init([
  ['Hasierako orria', '/zh/'],
  ['Dokumentazioa', '/zh/doc/dev'],
  ['Osagaiak', '/zh/ui/']
], '/zh/')

// SSG errendatze estatikoaren hidratazio progresiboa (SEO zuzeneko irteerako `<a>` etiketak mantenduz)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Ezaugarriak

- Mahaigaineko `.NavList > .NavLink.BtnP` eta mugikorreko panelaren `.NavDrawer > .NavLink` elementuek egoera bera partekatzen dute.
- Mahaigaineko loturen estiloa erabat `.BtnP`-tik dator: ez du kanpo-markorik, ezkerreko ertzak orrialdeko edukiaren `.PageW`-rekin lerro berean dago, eta ez da kanpo-marjina negatiboren bidez konpentsatu behar.
- SSG aurre-errendatzearen zuzeneko irteera eta web-bezeroaren aldeko errendatzea onartzen ditu

## Parametroak eta esportazioak

- Esportazio lehenetsia `NavMenu(dom, pop_dom = null, onPick = null)` da, eta `[init, setActive, unmount]` itzultzen du. `pop_dom` panel mugikorra muntatzeko kontainerra da; ez bada adierazten, menuaren nodo errotza erabiltzen da.
- `init(items, active = aurreko aukera)` loturen zerrenda eta elementu aktiboa ezartzen ditu. Elementu bakoitza `[label, href]` da; `active`-ren balioa lotura helbidea edo 0tik hasten den indizea izan daiteke.
- `setActive(indexOrHref)` elementu aktiboa eguneratzen du eta panel mugikorra ixten du. `onPick(href, index, label)` mahai gainean edo panelean klik egitean pizten da; piztu aurretik elementu aktiboa eguneratu da eta jatorrizko biraketa blokeatu da.
- Esportazio izendatua: `navMenuHydrate(root, pop_dom = $root(), onPick = null)`. Aurretik renderizatutako `.NavMenu` bereganatzen du; `pop_dom`-k, lehenetsiz, orrialdearen nodo errotza hartzen du, eta deskargatzeko funtzio bat itzultzen du. Botoirik edo zerrendarik ez badago, funtzio huts bat itzultzen du.
