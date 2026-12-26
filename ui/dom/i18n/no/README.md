# Minimalistisk nativt Web DOM-primitivbibliotek

Verktøysett for nativ DOM-manipulasjon, hendelsesbinding og idempotent opprydding i nettleseren uten avhengigheter til tredjepartsbiblioteker. Erstatter manuelt skrevet mønsterkode og er kompatibelt med headless DOM-testing.

## Viktige punkter for tilkobling

Etter at noden er opprettet, bruker du `$on` til å lagre avknytningsfunksjonen for hver hendelse. Bruk `$un(un_li, onDone)` til å slå dem sammen til én avinstallasjonsfunksjon. Når den kjøres, frigjøres funksjonene i omvendt rekkefølge, og deretter kalles `onDone`. Når du trenger å erstatte den lokale visningen, tømmer `$unClear(un_li)` bare den gjeldende listen, og du kan fortsette å samle inn hendelser etterpå.

## Bruksempel

```js
import { $add, $btn, $div, $on, $txt, $unRoot } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Bekreft')
$add(box, btn)
$add(dom, box)

const unmount = $unRoot(box, [$on(btn, 'tap', () => {})])
```

## Eksporterte grensesnitt

- Opprettelse av noder: `$new(tag, cls)`, `$svg(tag)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (setter automatisk `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Nodelesing og -skriving: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$one(root, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Treoperasjoner: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(el)`, `$clear(el)`, `$root()`
- Hendelser og opprydding: `$on(el, evt, fn, opt)` (støtter kartlegging fra `tap` til `click` og passiv rulleovervåking), `$hub(target, evt, fn)` (basert på `WeakMap + Set`, deler én nativ lytter per mål-hendelse og avbinder automatisk når referanseantallet når null), `$esc(fn)`, `un = $un(un_li, onDone)`
- `$unRoot(root, un_li = [])` returnerer en avinstallasjonsfunksjon som kan kalles flere ganger. Ved første avinstallasjon kjøres først opprydningsfunksjonene i omvendt rekkefølge, og deretter fjernes rot noden.
- `$trimChildren(el, count)` beholder de første `count` underelementene og fjerner de overskytende elementene på slutten. Etter oppdatering av listen kan eksisterende noder gjenbrukes.
- `$onEsc(el, close, enabled?)` hindrer bobling når Esc-tasten slippes, og kaller `close()`. Ignoreres under IME-komposisjon. Hvis en vurderingsfunksjon overleveres, behandles hendelsen bare når `enabled()` returnerer sant; ellers lar den ytre lag fortsette å reagere. Returnerer avknytningsfunksjonen.
- Importer `resizeBind` som standard fra `dom/resize.js`. `resizeBind(resize, ...el_li)` bruker én og samme `ResizeObserver` til å overvåke flere noder, og returnerer en funksjon som bryter overvåkningen.
- Impoter `watchLayout` som navnamed import fra `dom/resize.js`. `watchLayout(onChange, ...el_li)` lytter på både endringer i elementdimensjoner og `document.fonts`-lastefullførings-hendelsen, og returnerer en idempotent ryddingsfunksjon.
- Navngitt import av `onDetach` og `onLeave` fra `dom/detach.js`. `onDetach(el, onRemove)` kalles opp en gang via en delt, lat lastet `MutationObserver` når en montert node forlater dokumentet; `onLeave(el, onRemove)` kombinerer nodemontering og `pagehide` for ikke-BFCache-sider, og sikrer at den kun utløses en gang.

## Rulling, venting og lagdelt lukking

- Importer `pointOn` som standardimport fra `dom/point.js`. `pointOn(document, fn)` abonnerer på pekerbevegelse for hele siden. Overgir man et element i stedet for `document`, mottar man kun bevegelser på elementet og dets undernoder. Hele siden deler samme inndatakilde. Støttes rå pekeroppdateringer, lyttes det bare én gang; i andre miljøer samler delingslaget mus- og berøringsinput samlet. Tilbakesendingen leser samme koordinater, peker-ID, type og målelement. Den returnerte funksjonen avbokunner abonnementet; når den siste abonnenten forlater, oppheves lyttingen.
- `$lang(el)` leser språketiketten til elementet selv eller den nærmeste foreldrenoden. Returnerer `undefined` når etiketten ikke er erklært eller er tom, og er egnet til å overføres til en tokeniser.
- `$pointX(rect, event, width = 1)` og `$pointY(rect, event, height = 1)` bruker den allerede målte rektangelen direkte og returner henholdsvis horisontal eller vertikal koordinat, uten å lese ut layouten på nytt.
- `$point(el, event, width = 1, height = 1)` omregner musepekerens posisjon til `[x, y]` inne i elementet. Som standard returneres den relative posisjonen; ved å oppgi originalbildets bredde og høyde får du bildets koordinater. Desimaler og verdier utenfor området beholdes, slik at kontinuerlige beregninger kan utføres under sleping.
- `$motionReduce()` returnerer et mediaquery-objekt for systeminnstillingen «reduser dynamiske effekter». Les `.matches` for å få den gjeldende innstillingen, og lytt til `change` for å reagere på endringer. Hvis miljøet ikke har `matchMedia`, returneres `undefined`.
- `$reveal(view, item, block = 'nearest')` ruller bare den angitte vertikale beholderen slik at det aktuelle alternativet blir synlig. Angi `'center'` for å sentrere alternativet. Passer for menyer, søkeresultater og nedtrekkslister.
- `$busy(el, active)` setter eller fjerner `aria-busy`. `$loadBox(host, target?)` legger til [Load](https://webc.site/zh/ui/Load)-venteanimasjonen i vertselementet og returnerer en plassholdernode. Som standard merkes plassholdernoden som travel; hvis `target` oppgis, merkes i stedet den angitte beholderen. Når lastinga er ferdig, fjernes plassholdernoden, og `$busy(target, false)` fjerner statusen i den ytre beholderen.
- `$loadWait(task, signal)` viser en flytende `Load` mens du venter på popup-modulen, og returnerer resultatet fra oppgaven. Importer `../Load/_.js` før bruk. Animasjonen fjernes når oppgaven er ferdig eller når et avbrytingssignal mottas. Dynamisk importering fullføres likevel, så kontroller `signal.aborted` før montering.
- Importer `layerBind` som standard fra `dom/layer.js`. Når et flytelag åpnes, kalles `layerBind(mask, close)`. Ved lukking eller avinstallasjon kjøres den returnerte opprydningsfunksjonen. [Box](https://webc.site/zh/ui/Box) og [Side](https://webc.site/zh/ui/Side) deler samme lukkefølge, og Esc-tasten behandler bare det sist åpne flytelaget hver gang. Utelater du `close`, låses laget slik at underliggende lag ikke lukkes ved et uhell.
