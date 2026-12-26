# Lítinn innbyggður Web-DOM-frumefnasafn

Eftirgeðsla-alausn safn fyrir innbyggðar DOM-aðgerðir, atburðatengingu og endurteknunaróháða hreinsun í vafranum, án þriðja aðila háðs, sem kemur í stað handskrifs sýnishorns og er samhæft við höfuðlausa DOM-prófanir.

## Aðgangsaðferðir

Eftir að hnútur hefur verið búinn til, vistaðu afbindingarfall fyrir hvern atburð með `$on`. Notaðu `$un(un_li, onDone)` til að sameina þau í eitt afloadingarfall sem keyrir þau í öfugri röð og kallar síðan á `onDone`. Þegar þörf er á að skipta út staðbundnu sýni hreinsar `$unClear(un_li)` aðeins núverandi lista; eftir það er enn hægt að safna nýjum afbindingum.

## Notkunardæmi

```js
import { $add, $btn, $div, $on, $txt, $unRoot } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Staðfesta')
$add(box, btn)
$add(dom, box)

const unmount = $unRoot(box, [$on(btn, 'tap', () => {})])
```

## Útfluttri gögn

- Gerð nodna: `$new(tag, cls)`, `$svg(tag)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (stillir sjálfvirkt `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Hnútalesun og -skrift: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$one(root, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Trjáaðgerðir: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(el)`, `$clear(el)`, `$root()`
- Atburðir og hreinsun: `$on(el, evt, fn, opt)` (styður `tap -> click`-vörpun og passíva rúllunareftirlit), `$hub(target, evt, fn)` (miðað við `WeakMap + Set` deilir einum innbyggðum hlustara eftir markmiði og atburði og losar sjálfkrafa þegar talan kemur í núll), `$esc(fn)`, `un = $un(un_li, onDone)`
- `$unRoot(root, un_li = [])` skilar afloadingarfalli sem má kalla aftur. Við fyrstu afloadingu eru hreinsiföllin keyrð í öfugri röð áður en rætarhnútur er fjarlægður.
- `$trimChildren(el, count)` heldur eftir fyrstu `count` undirþáttunum og fjarlægir afganginn af lokaportum. Eftir uppfærslu á lista er hægt að endurnýta tilverndi hnúta.
- `$onEsc(el, close, enabled?)` kemur í veg fyrir atburðarflæði þegar Esc er sleppt og kallar á `close()`; á meðan skrifkerfi samsettir texta er ekki búið. Ef skilyrðisfalli er tekið við er aðgerðin aðeins keyrð þegar `enabled()` er satt, annars er ytri lagið leyft að bregðast við. Skilar afbindingarfalli.
- `resizeBind` er innflutt sem sjálfgefið úr `dom/resize.js`. `resizeBind(resize, ...el_li)` notar einn og sama `ResizeObserver` til að fylgjast með fleiri hnútum og skilar falli sem slökkvar á fylgdinni.
- `watchLayout` er nafngreind inangreiðsla úr `dom/resize.js`. `watchLayout(onChange, ...el_li)` fylgir bæði stærðarbreytingum í stökum og því að hleðsla `document.fonts` sé lokið, og skilar ídeöntum hreinsifalli.
- Nafngreindur innflutningur á `onDetach` og `onLeave` úr `dom/detach.js`. `onDetach(el, onRemove)` kallar aftur einu sinni þegar uppkveiddur nódóði skilur skjalann, með deiltri, seint hlaðinni `MutationObserver`; `onLeave(el, onRemove)` samlar nódóðalausn og `pagehide` á síðum án BFCaush, tryggir að virkjast aðeins einu sinni.

## Rölun, bið og lagskipt lokun

- `pointOn` er innflytt sem sjálfvirk innflytting úr `dom/point.js`. `pointOn(document, fn)` hlustar á hreyfingu vísa yfir allri síðunni. Með því að senda in efni í stað `document` fæst aðeins hreyfing á því efni og undirefnum þess. Öll síðin deilir sömu inntaksgrein. Þegar upprunalegar vísuuppfærslur eru styððar er hlustað á þær einu sinni; í öðrum umhverfum breitar sameiginlegur lagur mús- og snertimótun samstillt. Yfirlitsköllunin les sömu hnit, vísanúmer, tegund og markefni. Fallið sem kallið snýr til baka afskráir áskriftina; þegar síðasti áskrifandi hefur yfirgengið er hlustunin afmælt.
- `$lang(el)` lesur tungumálamerki sjálfsins eða nýlegasta forföður. Ef ekkert merki hefur verið lýst eða merkið er autt, skilar það `undefined`. Hentar að senda til orðaskiptara.
- `$pointX(rect, event, width = 1)` og `$pointY(rect, event, height = 1)` nota beint mældan rétthyrning og skila aðeins láréttu eða lóðréttu hnitinu án þess að lesa uppsetningu aftur.
- `$point(el, event, width = 1, height = 1)` umreiknar stöðu vísbendilsins í `[x, y]` innan þáttarins. Sjálfgefið skilar hnitum miðað við þáttinn; ef upphafleg breidd og hæð myndar er gefin upp fást hnit innan myndarinnar. Brot og gildi utan marka eru varðveitt svo unnt sé að reikna samfleytt við drátt.
- `$motionReduce()` skilar miðlæggjarefni fyrir kerfisstillinguna „minnka hreyfingar“. Lesðu `.matches` til að fá núverandi stillingu og hlustaðu á `change` til að bregðast við breytingum. Ef `matchMedia` vantar í umhverfið skilar aðferðin `undefined`.
- `$reveal(view, item, block = 'nearest')` rölitar aðeins í tilteknu lóðréttu innihaldssvæði svo núverandi val komist á sýnilegt svæði. Ef `'center'` er gefið upp er valið miðjað. Hentar fyrir valmyndir, leitarniðurstöður og fellilista.
- `$busy(el, active)` stillir eða fjarlægir `aria-busy`. `$loadBox(host, target?)` bætir [Load](https://webc.site/zh/ui/Load) bíðimynd við gestgjafann og skilar staðgengilshnúti. Sjálfgefið er staðgengilshnúturinn merktur upptekinn; ef `target` er gefið upp er í staðinn merkt það innihaldssvæði. Þegar hleðslunni lýkur er staðgengilshnúturinn fjarlægður og `$busy(target, false)` hreinsar ástand ytri innihaldssvæðisins.
- `$loadWait(task, signal)` sýnir fljótandi `Load`-mynd þegar bíða þarf eftir sprettigluggaeiningu og skilar niðurstöðu upprunalega verkefnisins. Innfluttu `../Load/_.js` áður en aðferðin er notuð. Myndin er fjarlægð þegar verkefnið lýkur eða þegar afbrotssignal berst. Hreyfanlegur innflutningur lýkur samt; áður en niðurstöðunni er fest skal athuga `signal.aborted`.
- `layerBind` er innflutt sem sjálfgefið úr `dom/layer.js`. Þegar fljótandi lag er opnað er `layerBind(mask, close)` kallað; við lokun eða afloadingu er hreinsifallið sem skilað er keyrt. [Box](https://webc.site/zh/ui/Box) og [Side](https://webc.site/zh/ui/Side) deila lokunarreglu; Esc er í hvert sinn aðeins beitt við síðasta opnaða lagið. Ef `close` er sleppt er lagið læst til að forðast að neðri lögum sé lokað óvart.
