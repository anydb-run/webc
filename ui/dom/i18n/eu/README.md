# Web DOMaren jatorrizko primitibo-liburutegi minimalista

Hirugarrenen mendekotasunik gabeko arakatzailearen jatorrizko DOM eragiketak, gertaeren lotura eta garbiketa idempotenteei tresna-multzoa; eskuz idatzitako kode ereduak ordezten ditu eta burugabeko DOM testekin bateragarria da.

## Konexio-puntu nagusiak

Nodea sortu ondoren, erabili `$on` gertaera bakoitzaren deskonekzio-funtzioa gordetzeko. Erabili `$un(un_li, onDone)` haiek deskonekzio-funtzio bakarrean bateratzeko; exekutatzean, kontrako ordenan askatzen dira, eta ondoren `onDone` deitzen da. Tokiko ikuspegia ordezkatu behar denean, `$unClear(un_li)`-k uneko zerrenda bakarrik garbitzen du; ondoren, elementuak berriz bildu daitezke.

## Erabilera-adibidea

```js
import { $add, $btn, $div, $on, $txt, $unRoot } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Berretsi')
$add(box, btn)
$add(dom, box)

const unmount = $unRoot(box, [$on(btn, 'tap', () => {})])
```

## Esportatutako interfazeak

- Nodoak sortu: `$new(tag, cls)`、`$svg(tag)`、`$div(cls)`、`$b(cls)`、`$btn(cls)`（automatikoki `type="button"` ezartzen du）、`$span(cls)`、`$a(cls)`、`$img(cls)`、`$scroll(cls)`
- Nodeen irakurketa eta idazketa: `$txt(el, text)`、`$cls(el, cls)`、`$toggle(el, cls, on)`、`$attr(el, key, val)`、`$get(el, key)`、`$has(el, cls)`、`$one(root, cls)`、`$find(root, cls)`、`$style(el, obj)`
- Zuhaitz-eragiketak: `$add(parent, ...children)`、`$ins(parent, child, ref)`、`$rm(el)`、`$clear(el)`、`$root()`
- Gertaerak eta garbiketa: `$on(el, evt, fn, opt)`（`tap -> click` mapaketa eta gorbeheraren entzuleak pasiboak sostengatzen ditu）, `$hub(target, evt, fn)`（`WeakMap + Set` oinarritzat hartuta, helburu-gertaeraren arabera entzule jatorrizko bakarra partekatzen du eta zero-ra itzultzean automatikoki deskonektatzen da）, `$esc(fn)`, `un = $un(un_li, onDone)`
- `$unRoot(root, un_li = [])` funtzioak berriro deitu daitekeen deskonekzio-funtzio bat itzultzen du. Lehen aldiz deskonektatzean, garbitze-funtzioak kontrako ordenan exekutatzen dira lehenik, eta gero erro-nodea kentzen da.
- `$trimChildren(el, count)` funtzioak lehen `count` azpielementuak gordetzen ditu, eta gainditzen diren amaierako elementuak kentzen ditu. Zerrenda eguneratu ondoren, lehendik dauden nodoak berrerabil daitezke.
- `$onEsc(el, close, enabled?)` funtzioak Esc sakatzean gertaeraren propagazioa blokeatzen du eta `close()` deitzen du; idazteko metodoak karaktereak sortzen ari diren bitartean, ez du ezer egiten. Baldintza-funtzio bat emanez gero, soilik prozesatzen du `enabled()` egiazkoa denean; bestela, kanpoko geruzak erantzuten jarraitzen du. Deskonekzio-funtzio bat itzultzen du.
- `dom/resize.js`-tik `resizeBind` inportatzen da lehenetsita. `resizeBind(resize, ...el_li)` funtzioak `ResizeObserver` bakar bat erabiltzen du hainbat nodo monitorizatzeko, eta entzunketa desaktibatzeko funtzio bat itzultzen du.
- `dom/resize.js`-tik `watchLayout` izeneko importazioa. `watchLayout(onChange, ...el_li)` elementu tamainako aldaketak eta `document.fonts`-en karga-osasun gertaerak aldi berean entzuten ditu, eta garbiketa-funkzio idempotentea itzultzen du.
- `dom/detach.js`-tik `onDetach` eta `onLeave` izenekoak inportatzen dira. `onDetach(el, onRemove)` partekatutako lazy-load `MutationObserver` bidez muntatutako nodoa dokumentutik askatzean behin deitzen du; `onLeave(el, onRemove)` nodo-desmuntaketa eta BFCache-ean ez dauden orrialdeetako `pagehide` bateratzen ditu, behin besterik ez abiaraztea ziurtatuz.

## Deskorraztea, itxaropena eta geruzen itxitura

- Orrialde osoan erratsela-mugimendua harpidetzeko, `dom/point.js` modulutik `pointOn` inportatu (inportazio lehenetsia). `pointOn(document, fn)` deitu orrialde osoan erratsela-mugimenduak harpidetzeko. `document`-aren ordez elementu bat emaiten bada, elementu horretako eta bere nodo semeen mugimenduak soilik jasoko dira. Orrialde osoak sarrera-iturri bakana partekatzen du. Erratsela-eguneratze jatorriak onartzen direnean, behin soilik entzuten da; ingurune besteetan, partekatutako geruzak saguaren eta ukituaren sarrerak batera bihurtzen ditu. Itzulketak koordenatu berberak, erratsela-zenbakia, mota eta helburu-elementua irakurten ditu. Deituak itzultzen duen funtzioak harpidetasuna bertan behera uzten du; azken harpidetuak irteten denean, entzutea kendu egiten da.
- `$lang(el)` bere edo aitzindari hurbilenaren hizkuntza-etiketa irakurten du. Ez dago aitortuta edo etiketa hutsa bada `undefined` itzultzen du, tokenizatzaileari pasatzeko egokia.
- `$pointX(rect, event, width = 1)` eta `$pointY(rect, event, height = 1)` zuzenean neurtutako laukia erabiltzen dute, horizontal edo bertikal koordenatua bakarrik itzultzen dute, antolaketa berriro irakurri gabe.
- `$point(el, event, width = 1, height = 1)` funtzioak adierazlearen kokapena elementu barruko `[x, y]` koordenatuetara bihurtzen du. Lehenetsita, kokapen erlatiboa itzultzen du; irudiaren zabalera eta altuera emanez gero, irudi-koordenatuak lortzen dira. Hamarrenak eta muga kanpoko balioak gordetzen ditu, arrastatzean kalkulu jarraituak egiteko.
- `$motionReduce()` funtzioak sistemako «efektu dinamikoak murrizteko» nahiaren media-kerio objektua itzultzen du. Irakurri `.matches` egungo konfigurazioa jakiteko, eta entzun `change` gertaera aldaketak hautemateko. Inguruneak `matchMedia` ez badu, `undefined` itzultzen du.
- `$reveal(view, item, block = 'nearest')` funtzioak zehaztutako bertikaleko edukiontzi bakarrik deskorratzen du, uneko aukera ikusmen-eremura sartzeko. `'center'` emanez gero, aukera erdigunean jartzen da. Menuetarako, bilaketa-emaitzetarako eta zerrenda erorketarako egokia da.
- `$busy(el, active)` funtzioak `aria-busy` ezartzen edo kentzen du. `$loadBox(host, target?)` funtzioak [Load](https://webc.site/zh/ui/Load) itxaropen-animazioa gehitzen dio ostalariari, eta ordezko-node bat itzultzen du. Lehenetsita, ordezko-nodea lanpetzat markatzen du; `target` emanez gero, edukiontzi hori markatzen du. Kargak amaitzean, ordezko-nodea kentzen du, eta `$busy(target, false)` bidez kanpoko edukiontziko egoera garbitzen du.
- `$loadWait(task, signal)` funtzioak `Load` irtetskorra bistaratzen du etengailu-leihoko moduluaren itxaropenan, eta ataza jatorrizko emaitza itzultzen du. Erabili aurretik, inportatu `../Load/_.js`. Ataza amaitzean edo bertan behera uzteko seinale bat jasotzean, animazioa kentzen du. Inportazio dinamikoa hala ere amaituko da; muntatu aurretik, egiaztatu `signal.aborted`.
- `dom/layer.js`-tik `layerBind` inportatzen da lehenetsita. Geruza flotantea irekitzean, deitu `layerBind(mask, close)`; ixtean edo deskargatzean, exekutatu itzulitako garbitze-funtzioa. [Box](https://webc.site/zh/ui/Box) eta [Side](https://webc.site/zh/ui/Side) elementuek itxitura-orden bera partekatzen dute; Esc bakoitzak azkenik irekitako geruza soilik tratatzen du. `close` eskuorria utzita gero, geruza hori blokeatzen da, beheko geruzak nahi gabe ixteko.
