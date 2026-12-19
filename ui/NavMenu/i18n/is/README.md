# NavMenu viðbragðsvætt efsta ferðamengi

Á skjáborðsútgáfunni eru sjálfstæðir glerkapsúluleiðsögutenglar sýndir lárétt (endurnýta `.BtnP` úr `Btn`, með sömu hæð og áferð og `.BtnC` til hægri; núverandi atriði merkt með `.A` með innfelldum skugga). Þegar vídd skjásins er `<= 700px` faldast þau sjálfkrafa saman í hringlaga hamburgerhnapp. Við fyrsta smell er hliðardrátturinn `ui/Side` hlaðinn að þörfum, og styður jafnframt HTML-lista af `<a>`-tenglum með þróandi vatnun og stöðugri endurgerð.

## Aðgangspunktar

Kallaðu `NavMenu(dom, pop_dom?, onPick?)` til að festa, skilar `[init, setActive, unmount]`. Notaðu `init(items, active?)` til að stilla bæði tengla og núverandi síðu samtímis; hvert atriði þarf aðeins `[label, href]`. Núverandi síðu má tilgreina sem tengil eða sem vísitölu frá 0; sleppur maður því er síðasta valinu haldið áfram. Til að skipta aðeins um núverandi síðu er notað `setActive(key)`.

Bæði skjáborðsleiðsögun og hliðardrátturinn fyrir farsíma deila valfrjálsu `onPick(href, index, label)`, sem krefst ekki skila. Ef afturkall er sent ber forritið ábyrgð á víxlun. Fyrir stöðuga leiðsögu er `navMenuHydrate` kallað til að binda við þegar til staðar verið tengla; við affestingu er hreinsifallið sem skilað er kallað.

## Notkun

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Viðskiptavélarvörpun
const [init, setActive, unmount] = NavMenu(nav_left, document.body)
init([
  ['Heimasíða', '/zh/'],
  ['Handbók', '/zh/doc/dev'],
  ['Íhlutir', '/zh/ui/']
], '/zh/')

// Stigvaxandi vatnsetning SSG-stöðugar HTML (varðveitir SEO-beinútkomu <a>-merkingar)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Eiginleikar

- Á skjáborði deila `.NavList > .NavLink.BtnP` og `.NavDrawer > .NavLink` í hliðarhlífunni á farsímum sömu ástandi.
- Á skjáborði fást allir tengillstílar beint úr `.BtnP`, án viðbótarramma. Vinstri jaðri þeirra liggur í einni línu við síðuefnið `.PageW` og því þarf enga neikvæða jaðarbrellu til að bæta upp.
- Styður SSG-forsýningu með beinni útkomu og vefviðskiptavélarvörpun

## Stuðlar og útflutningar

- Sjálfgefinn útflutningur er `NavMenu(dom, pop_dom = null, onPick = null)`, skilar `[init, setActive, unmount]`. `pop_dom` er festingarfæti hliðardráttursins fyrir farsíma; sé sleppt því er rót valmyndarinnar notuð.
- `init(items, active = síðasta val)` stillir tengilalista og núverandi atriði. Hvert atriði er `[label, href]`, og `active` má vera tengil eða vísitölu frá 0.
- `setActive(indexOrHref)` uppfærir núverandi atriði og feldir hliðardrátturinn. `onPick(href, index, label)` er kallað þegar smellað er á skjáborðinu eða í dráttunum; fyrir kallið er núverandi atriði þegar uppfært og eðlileg víxlun stöðvuð.
- Nafngreindur útflutningur `navMenuHydrate(root, pop_dom = $root(), onPick = null)`: yfirtekur fyrirfram gerða `.NavMenu`. `pop_dom` er sjálfgefið rótarsniðmát síðunnar, skilar affestingarfalli. Ef hnappur eða listi vantar skilar auðu aðgerðarfalli.
