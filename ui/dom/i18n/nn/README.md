# Minimalistisk, nativt bibliotek for Web-DOM-primitivar

Eit verktøyssett for nativ DOM-operasjonar, hendingstilkopling og idempotent opprydding i nettlesaren, utan avhengigheiter til tredjepart. Erstattar manuelt skriven malkode og er kompatibelt med hovudlause DOM-testar.

## Viktige punkt for tilkopling

Etter at noden er oppretta, lagrar du avkopleingsfunksjonen for kvar hending med `$on`. Med `$un(un_li, onDone)` slår du dei saman til éin avmonteringsfunksjon som frigjer ressursane i omvendt rekkjefølgje når han blir køyrd, og deretter kallar `onDone`. Når du må byte ut den lokale visinga, ryddar `$unClear(un_li)` berre den gjeldande lista; du kan framleis samle inn nye funksjonar etterpå.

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

- Oppretting av noder: `$new(tag, cls)`, `$svg(tag)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (setjar automatisk `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Nodelesing og -skriving: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$one(root, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Treoperasjonar: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(el)`, `$clear(el)`, `$root()`
- Hendingar og opprydding: `$on(el, evt, fn, opt)` (støttar `tap -> click`-kartlegging og passiv rulleovervaking), `$hub(target, evt, fn)` (delar éin nativ lyttar per mål og hending via `WeakMap + Set`, og koplar frå automatisk når teljaren når null), `$esc(fn)`, `un = $un(un_li, onDone)`
- `$unRoot(root, un_li = [])` returnerer ein avmonteringsfunksjon som kan kallast fleire gonger. Ved første avmontering blir ryddingsfunksjonane først køyrde i omvendt rekkjefølgje, og deretter blir rotnoden fjerna.
- `$trimChildren(el, count)` held dei første `count` underledda og fjernar dei overflødige ledda heilt til slutt. Etter oppdatering av lista kan dei eksisterande nodane brukast på nytt.
- `$onEsc(el, close, enabled?)` hindrar bobling når Esc-tasten blir sleppt og kallar `close()`, men blir ignorert medan inndata-metoden set teikn. Dersom du sender med ein vilkårsmetode, blir hendinga berre handsama dersom `enabled()` returnerer sant; elles får det ytre laget framleis reagere. Returnerer avkopleingsfunksjonen.
- Importér `resizeBind` som standardimport frå `dom/resize.js`. `resizeBind(resize, ...el_li)` bruker éin og same `ResizeObserver` til å overvake fleire nodar og returnerer ein funksjon som bryt overvakinga.
- Importere namngitt `watchLayout` frå `dom/resize.js`. `watchLayout(onChange, ...el_li)` overvakar både endringar i elementmåla og at lastinga av `document.fonts` er fullført, og returnerer ein idempotent oppryddingsfunksjon.
- Importer namnlege `onDetach` og `onLeave` frå `dom/detach.js`. `onDetach(el, onRemove)` kallar attendre éin gang via ei delt, latsenkt `MutationObserver` når ein montert node vert fråkopla frå dokumentet; `onLeave(el, onRemove)` samanfører avmontering av noder og `pagehide` på ikkje-BFCache-sider, og sikrar at han berre vert utløyst éin gang.

## Rulling, venting og lagdel lukking

- Importera `pointOn` som standardimport frå `dom/point.js`. `pointOn(document, fn)` abonnerer på peikarrørsler på heile sida. Overgjev ein eit element i staden for `document`, mottar ein berre rørsler på elementet og dess avkom. Heile sida delar same inndatakjelde. Når råe peikaroppdateringar er støtta, blir det berre lagt til éin lyttar; i andre miljø omset det felles laget mus- og berøringssignal. Tilbakekallinga les same koordinatar, peikar-id, type og mål-element. Den returnerte funksjonen avabonnerer; når den siste abonnenten forlet, fjernast lyttaren.
- `$lang(el)` leser språkmerket til seg sjølv eller den nærmaste forfedaren. Returnerer `undefined` dersom det ikkje finst noka deklarasjon eller merket er tomt, skikka til å sende til ein tokenizer.
- `$pointX(rect, event, width = 1)` og `$pointY(rect, event, height = 1)` brukar det målte rektangelet direkte og returner berre den horisontale eller den vertikale koordinaten, utan å lese layoutet på nytt.
- `$point(el, event, width = 1, height = 1)` omreknar peikarposisjonen til `[x, y]` innanfor elementet. Som standard returnerer han den relative posisjonen; sender du med breidda og høgda til originalbiletet, får du biletkoordinatane. Desimaltal og verdiar utanfor området blir bevarte, slik at du kan rekne kontinuerleg under slepping.
- `$motionReduce()` returnerer eit mediaquery-objekt for systeminnstillinga om å redusere dynamiske effektar. Les `.matches` for å finne den gjeldande innstillinga, og lytt til `change` for å reagere på endringar. Dersom miljøet ikkje har `matchMedia`, returnerer han `undefined`.
- `$reveal(view, item, block = 'nearest')` ruller berre den oppgjevne vertikale behaldaren slik at den valde oppføringa blir synleg. Sender du med `'center'`, blir oppføringa sentrert. Passar til menyar, søkjeresultat og nedtrekkslister.
- `$busy(el, active)` set eller fjernar `aria-busy`. `$loadBox(host, target?)` legg til ei [Load](https://webc.site/zh/ui/Load)-venteanimeasjon i vertselementet og returnerer ein plasshaldarnode. Som standard markerer han plasshaldarnoden som oppteken; sender du med `target`, markerer han i staden den behaldaren. Når innlastinga er ferdig, blir plasshaldarnoden fjerna, og `$busy(target, false)` ryddar statusen i den ytre behaldaren.
- `$loadWait(task, signal)` viser ei svevande `Load`-animeasjon medan du ventar på popupsmodulen og returnerer resultatet frå oppgåva. Importer `../Load/_.js` før du tek han i bruk. Animasjonen blir fjerna når oppgåva er ferdig eller når det kjem eit avbrotssignal. Dynamisk importering blir likevel fullført, så før montering bør du kontrollere `signal.aborted`.
- Importér `layerBind` som standardimport frå `dom/layer.js`. Når eit svevande lag blir opna, kallar du `layerBind(mask, close)`; ved lukking eller avmontering køyrer du den returnerte ryddingsfunksjonen. [Box](https://webc.site/zh/ui/Box) og [Side](https://webc.site/zh/ui/Side) deler same lukkingsrekkjefølgje, og Esc-tasten handsamar berre det sist opna laget kvar gong. Utelèt du `close`, låser du laget slik at du ikkje ved eit uhell lukkar eit lag under.
