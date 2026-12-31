# Minimālistiska natīvā Web DOM primitīvu bibliotēka

Natīvu pārlūkprogrammas DOM darbību, notikumu piesaistes un idempotentas tīrīšanas rīku kopums bez trešo pušu atkarībām, kas aizstāj manuāli rakstītu šablonkodu un ir saderīgs ar headless DOM testēšanu.

## Pievienošanas pamatprincipi

Pēc mezgla izveides ar `$on` saglabājiet katra notikuma atsaistīšanas funkciju. Ar `$un(un_li, onDone)` apvienojiet tās vienā atinstalēšanas funkcijā, kuras izpildes laikā resursi tiek atbrīvoti pretējā secībā, pēc tam tiek izsaukta `onDone`. Ja nepieciešams nomainīt lokālo skatu, `$unClear(un_li)` iztīra tikai pašreizējo sarakstu, un pēc tam turpināt savākt funkcijas joprojām ir iespējams.

## Lietošanas piemērs

```js
import { $add, $btn, $div, $on, $txt, $unRoot } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Apstiprināt')
$add(box, btn)
$add(dom, box)

const unmount = $unRoot(box, [$on(btn, 'tap', () => {})])
```

## Eksportējamā saskarne

- Mezlu izveide: `$new(tag, cls)`, `$svg(tag)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (automātiski iestata `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Mezgla lasīšana un rakstīšana: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$one(root, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Koka struktūras operācijas: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(el)`, `$clear(el)`, `$root()`
- Notikumi un tīrīšana: `$on(el, evt, fn, opt)` (atbalsta `tap -> click` kartēšanu un pasīvo ritināšanas klausīšanos), `$hub(target, evt, fn)` (izmantojot `WeakMap + Set`, katrai mērķa un notikuma kombinācijai kopīgo vienu natīvo klausītāju un automātiski atceļ piesaisti, kad skaits samazinās līdz nullei), `$esc(fn)`, `un = $un(un_li, onDone)`
- `$unRoot(root, un_li = [])` atgriež atkārtoti izsaucamu atinstalēšanas funkciju. Pirmās atinstalēšanas laikā vispirms pretējā secībā tiek izpildītas tīrīšanas funkcijas un pēc tam tiek noņemts saknes mezgls.
- `$trimChildren(el, count)` saglabā pirmos `count` bērnelementus un noņem liekos elementus saraksta beigās. Pēc saraksta atjaunināšanas esošos mezglus var izmantot atkārtoti.
- `$onEsc(el, close, enabled?)` nospiežot taustiņu Esc novērš notikuma burbuļošanu un izsauc `close()`, taču ignorē darbības, kamēr ievades metode veido tekstu. Ja tiek nodota nosacījuma funkcija, notikums tiek apstrādāts tikai tad, ja `enabled()` atgriež true; citādi ārējais slānis turpina reaģēt. Atgriež atsaistīšanas funkciju.
- No `dom/resize.js` noklusējuma tiek importēts `resizeBind`. `resizeBind(resize, ...el_li)` izmanto vienu un to pašu `ResizeObserver`, lai novērotu vairākus mezglus, un atgriež funkciju, kas pārtrauc novērošanu.
- No `dom/resize.js` importa `watchLayout` kā nosauktu eksportu. `watchLayout(onChange, ...el_li)` vienlaikus vēro elementu izmēru izmaiņas un `document.fonts` ielādes pabeigšanas notikumu, atgriežot idempotu tīrīšanas funkciju.
- No `dom/detach.js` nodēvēts imports `onDetach` un `onLeave`. `onDetach(el, onRemove)` ar kopīgu launā ielādes `MutationObserver` izsauc atpakaļsaukumu vienu reizi, kad pievienots mezls atdalās no dokumenta; `onLeave(el, onRemove)` apvieno mezla atvienošanu ar ne-BFCache lapas `pagehide`, nodrošinot, ka tas tiek izsaukts tikai vienu reizi.

## Ritināšana, gaidīšana un slāņu secīga aizvēršana

- Izmantojiet no `dom/point.js` noklusējuma eksportu `pointOn`. `pointOn(document, fn)` abonē vislapas kursora kustības. Ievadot elementu `document` vietā, kustības saņem tikai no šī elementa un tā bērnu mezgliem. Visa lapa izmanto kopīgu ievades avotu. Atbalstot sākotnējās kursora atjaunotnes, novērošana reģistrējas vienreiz; citās vidēs kopīgais slānis vienotā veidā pārvērš peles un pieskāriena ievadi. Atgriezeniskā saikne lasa kopīgus koordinātus, kursora numuru, tipu un mērķa elementu. Sauciena atgrieztā funkcija atceļ abonēšanu; pēdējam abonentam izkļūdot, novērošana tiek noņemta.
- `$lang(el)` nolaspa paša vai tuvākā priekšteča valodas birkas. Ja tā nav deklarēta vai birka ir tukša, atgriež `undefined` – piemērots nodošanai tokenizētājam.
- `$pointX(rect, event, width = 1)` un `$pointY(rect, event, height = 1)` tieši izmanto jau izmērīto taisnstūri un atsevišķi atgriež horizontālo vai vertikālo koordinātu, nekārt nepārlasot izkārtojumu.
- `$point(el, event, width = 1, height = 1)` pārrēķina kursora pozīciju elementa iekšējās koordinātās `[x, y]`. Noklusējuma gadījumā tiek atgrieztas relatīvās koordinātas; norādot attēla platumu un augstumu, iespējams iegūt attēla koordinātas. Decimāldaļas un koordinātas ārpus robežām tiek saglabātas, lai vilces laikā varētu nepārtraukti veikt aprēķinus.
- `$motionReduce()` atgriež sistēmas preferences „samazināt animācijas" mediju vaicājuma objektu. Ar `.matches` iespējams noteikt pašreizējo iestatījumu, bet ar `change` — reaģēt uz tā izmaiņām. Ja vide neatbalsta `matchMedia`, tiek atgriezts `undefined`.
- `$reveal(view, item, block = 'nearest')` ritina tikai norādīto vertikālo konteineru, lai pašreizējā opcija kļūtu redzama. Norādot `'center'`, opcija tiek izlīdzināta pa vidu. Piemērots izvēlnēm, meklēšanas rezultātiem un nolaižamajiem sarakstiem.
- `$busy(el, active)` iestata vai noņem `aria-busy`. `$loadBox(host, target?)` saimniekelementā pievieno [Load](https://webc.site/zh/ui/Load) gaidīšanas animāciju un atgriež aizstājējmezglu. Noklusējuma gadījumā aizstājējmezgls tiek atzīmēts kā aizņemts; norādot `target`, aizņemts tiek atzīmēts šis konteiners. Pēc ielādes pabeigšanas aizstājējmezgls tiek noņemts, bet ar `$busy(target, false)` tiek izdzēsts ārējā konteinera statuss.
- `$loadWait(task, signal)` gaidot uznirstošā loga moduli parāda peldošu `Load` animāciju un atgriež sākotnējā uzdevuma rezultātu. Pirms lietošanas importējiet `../Load/_.js`. Animācija tiek noņemta, kad uzdevums ir pabeigts vai saņemts pārtraukšanas signāls. Dinamiskais imports joprojām tiks pabeigts, tāpēc pirms montēšanas jāpārbauda `signal.aborted`.
- No `dom/layer.js` noklusējuma tiek importēts `layerBind`. Atverot peldošo slāni, tiek izsaukts `layerBind(mask, close)`, bet aizverot vai atinstalējot — atgrieztā tīrīšanas funkcija. [Box](https://webc.site/zh/ui/Box) un [Side](https://webc.site/zh/ui/Side) izmanto vienu un to pašu aizvēršanas secību; taustiņš Esc katrreiz apstrādā tikai pēdējo atvērto peldošo slāni. Izlaižot `close`, šo slāni iespējams fiksēt, lai netiktu nejauši aizvērts apakšējais slānis.
