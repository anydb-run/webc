# Minimalistisk bibliotek til native Web DOM-primitiver

Et værktøjssæt uden tredjepartsafhængigheder til native DOM-manipulation i browseren, hændelsesbinding og idempotent oprydning, som erstatter håndskrevet boilerplate-kode og er kompatibelt med headless DOM-testning.

## Nøglepunkter for tilslutning

Efter at have oprettet et nodus gemmer du afkoblingsfunktionen for hver hændelse med `$on`. Med `$un(un_li, onDone)` samler du dem i én afinstallationsfunktion, som ved udførelse frigiver dem i omvendt rækkefølge og derefter kalder `onDone`. Når du skal udskifte den lokale visning, rydder `$unClear(un_li)` kun den aktuelle liste, hvorefter du fortsat kan samle flere funktioner.

## Brugseksempel

```js
import { $add, $btn, $div, $on, $txt, $unRoot } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Bekræft')
$add(box, btn)
$add(dom, box)

const unmount = $unRoot(box, [$on(btn, 'tap', () => {})])
```

## Eksportgrænseflade

- Nodeoprettelse: `$new(tag, cls)`, `$svg(tag)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (sætter automatisk `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Nodus-læsning og -skrivning: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$one(root, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Træoperationer: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(el)`, `$clear(el)`, `$root()`
- Hændelser og oprydning: `$on(el, evt, fn, opt)` (understøtter `tap -> click`-mapping og passive scroll-lyttere), `$hub(target, evt, fn)` (baseret på `WeakMap + Set`, deler én enkelt native listener pr. målhændelse og afregistrerer automatisk, når tælleren når nul), `$esc(fn)`, `un = $un(un_li, onDone)`
- `$unRoot(root, un_li = [])` returnerer en afinstallationsfunktion, som kan kaldes gentagne gange. Ved den første afinstallation udføres oprydningsfunktionerne først i omvendt rækkefølge, hvorefter rodnodusen fjernes.
- `$trimChildren(el, count)` bevarer de første `count` underelementer og fjerner de overskydende elementer i enden. Efter opdatering af listen kan de eksisterende nodusser genbruges.
- `$onEsc(el, close, enabled?)` forhindrer bobling, når Esc frigives, og kalder `close()`. Det ignoreres, mens en inputmetode samler tegn. Hvis en betingelsesfunktion overføres, behandles tastetrykket kun, hvis `enabled()` er sand; ellers overlades responsen til det ydre lag. Returnerer afkoblingsfunktionen.
- Importér `resizeBind` som standard fra `dom/resize.js`. `resizeBind(resize, ...el_li)` bruger én og samme `ResizeObserver` til at overvåge flere nodusser og returnerer en funktion, der afbryder overvågningen.
- Navngivet import af `watchLayout` fra `dom/resize.js`. `watchLayout(onChange, ...el_li)` overvåger samtidig ændringer i elementets dimensioner og `document.fonts`-hændelsen ved fuldført indlæsning, og returnerer en idempotent oprydningsfunktion.
- Importér `onDetach` og `onLeave` som navngivne import fra `dom/detach.js`. `onDetach(el, onRemove)` kalles præcis én gang via en fælles, lazy-loadet `MutationObserver`, når en monteret node forlader dokumentet; `onLeave(el, onRemove)` kombinerer nodefrakobling og `pagehide` for ikke-BFCache-sider og sikrer, at den kun udløses én gang.

## Rulning, ventetid og lagvist lukning

- Importer `pointOn` som default fra `dom/point.js`. `pointOn(document, fn)` abonnerer på pegerbevægelser på hele siden. Overgiver man et element i stedet for `document`, modtages bevægelser kun på elementet og dets underknuder. Hele siden deler samme inputkilde. Når primitive pegeropdateringer understøttes, lyttes der kun én gang; i andre miljøer konverterer et fælles lag mus- og berøringsinput ensartet. Kaldetoren læser samme koordinater, peger-id, type og målelement. Funktionen, der returneres fra kaldet, afregistrerer abonnementet, og når den sidste abonnent afmelder, ophører lytningen.
- `$lang(el)` læser sprogtagen for selve elementet eller den nærmeste forælder. Hvis der ikke er erklæret en værdi eller sprogtagen er tom, returneres `undefined`, hvilket egner sig til at overdrage til en tokenizer.
- `$pointX(rect, event, width = 1)` og `$pointY(rect, event, height = 1)` bruger direkte den allerede målte rektangel, returnerer hver for sig den vandrette eller lodrette koordinat, uden at læse layoutet på ny.
- `$point(el, event, width = 1, height = 1)` omregner markørens position til `[x, y]` inden for elementet. Som standard returneres den relative position; angiv billedets bredde og højde for at få billedkoordinater. Brøkdele og positioner uden for området bevares, så beregningerne kan fortsætte kontinuerligt under trækning.
- `$motionReduce()` returnerer et mediaquery-objekt for systemets indstilling om at reducere animationer. Læs `.matches` for at få den aktuelle indstilling, og lyt efter `change` for at reagere på ændringer. Hvis miljøet ikke understøtter `matchMedia`, returneres `undefined`.
- `$reveal(view, item, block = 'nearest')` ruller kun den angivne lodrette beholder, så den aktuelle valgmulighed kommer inden for det synlige område. Angiv `'center'` for at centrere valgmuligheden. Funktionen egner sig til menuer, søgeresultater og rullemenuer.
- `$busy(el, active)` indstiller eller fjerner `aria-busy`. `$loadBox(host, target?)` føjer en [Load](https://webc.site/zh/ui/Load)-venteanimation til værtselementet og returnerer et pladsholdernodus. Som standard markeres pladsholdernodusen som travlt; angiv `target` for i stedet at markere den pågældende beholder. Når indlæsningen er afsluttet, fjernes pladsholdernodusen, og `$busy(target, false)` rydder statussen i den ydre beholder.
- `$loadWait(task, signal)` viser en flydende `Load`-animation, mens der ventes på popupt-modulet, og returnerer resultatet af den oprindelige opgave. Importér `../Load/_.js`, før funktionen bruges. Animationen fjernes, når opgaven er afsluttet, eller når der modtages et afbrydelsessignal. Den dynamiske importering fortsætter dog, og `signal.aborted` bør kontrolleres, før resultatet monteres.
- Importér `layerBind` som standard fra `dom/layer.js`. Når et flydende lag åbnes, kaldes `layerBind(mask, close)`; ved lukning eller afinstallation udføres den returnerede oprydningsfunktion. [Box](https://webc.site/zh/ui/Box) og [Side](https://webc.site/zh/ui/Side) deler samme lukkerækkefølge, og Esc behandler kun det sidst åbnede flydende lag pr. gang. Udelades `close`, låses laget, så det ikke ved et uheld lukker lagene under det.
