# Minimalistische native Web DOM-primitivebibliotheek

Een set tools voor native DOM-manipulatie, eventbinding en idempotente opruiming in de browser, zonder afhankelijkheden van derden. Vervangt handgeschreven boilerplatecode en is compatibel met headless DOM-tests.

## Belangrijke punten voor integratie

Na het aanmaken van een node slaat u met `$on` de unbind-functie van elk evenement op. Met `$un(un_li, onDone)` combineert u deze tot één uninstall-functie; bij uitvoering worden ze in omgekeerde volgorde vrijgegeven en wordt daarna `onDone` aangeroepen. Wanneer u een lokale weergave moet vervangen, wist `$unClear(un_li)` alleen de huidige lijst, waarna u verder kunt verzamelen.

## Gebruiksvoorbeelden

```js
import { $add, $btn, $div, $on, $txt, $unRoot } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Bevestigen')
$add(box, btn)
$add(dom, box)

const unmount = $unRoot(box, [$on(btn, 'tap', () => {})])
```

## Geëxporteerde interfaces

- Nodecreatie: `$new(tag, cls)`, `$svg(tag)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (stelt automatisch `type="button"` in), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Node-lezen en -schrijven: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$one(root, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Boomstructuur-bewerkingen: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(el)`, `$clear(el)`, `$root()`
- Eventen en opruiming: `$on(el, evt, fn, opt)` (ondersteunt `tap -> click`-mapping en passieve scroll-luisteraars), `$hub(target, evt, fn)` (deelt via `WeakMap + Set` één enkele native luisteraar per doel-event en ontbindt deze automatisch wanneer de telling nul wordt), `$esc(fn)`, `un = $un(un_li, onDone)`
- `$unRoot(root, un_li = [])` geeft een herhaaldelijk aanroepbare uninstall-functie terug. Bij de eerste uninstall worden eerst de opruimfuncties in omgekeerde volgorde uitgevoerd en wordt daarna de root-node verwijderd.
- `$trimChildren(el, count)` behoudt de eerste `count` kind-elementen en verwijdert de overtollige elementen aan het einde. Na het bijwerken van de lijst kunnen bestaande nodes opnieuw worden gebruikt.
- `$onEsc(el, close, enabled?)` voorkomt bubbling bij het loslaten van Esc en roept `close()` aan; tijdens het samenstellen van tekens via een invoermethode wordt dit genegeerd. Wanneer een conditionele functie wordt meegegeven, wordt alleen verwerkt als `enabled()` waar is; in alle andere gevallen laat de verwerking de buitenste laag gewoon reageren. Geeft de unbind-functie terug.
- Importeer standaard `resizeBind` vanuit `dom/resize.js`. `resizeBind(resize, ...el_li)` gebruikt één en dezelfde `ResizeObserver` om meerdere nodes te volgen en geeft een functie terug waarmee de volging wordt stopgezet.
- Importeer `watchLayout` als benoemde import uit `dom/resize.js`. `watchLayout(onChange, ...el_li)` luistert tegelijk naar veranderingen in elementafmetingen en de laadvoltooide gebeurtenis van `document.fonts` en retourneert een idempotente opruimfunctie.
- Importeer `onDetach` en `onLeave` als genamede import vanuit `dom/detach.js`. `onDetach(el, onRemove)` roept via een gedeelde traaggeladen `MutationObserver` een callback één keer aan wanneer een gemonteerde node het document verlaat; `onLeave(el, onRemove)` combineert ontkoppelen van nodes met `pagehide` van niet-BFCache-pagina's, zodat het slechts één keer wordt afgevuurd.

## Scrollen, wachten en gelaagd sluiten

- Importeer `pointOn` als standaardimport uit `dom/point.js`. `pointOn(document, fn)` abonneert zich op aanwijzersverplaatsingen over de volledige pagina. Geef in plaats van `document` een element door om alleen verplaatsingen op dat element en diens kindknooppunten te ontvangen. De gehele pagina deelt dezelfde invoerbron. Als native aanwijzerupdates ondersteund worden, wordt slechts één keer geluisterd; in andere omgevingen converteert de gedeelde laag muis- en touchinvoer uniform. De callback leest dezelfde coördinaten, aanwijzer-ID, type en doelelement. De teruggegeven functie ont-abonneert; wanneer de laatste abonnee stopt, wordt de luistering opgeheven.
- `$lang(el)` leest het taaletiket van het element zelf of de dichtstbijzijnde voorouder. Geeft `undefined` terug als er geen taal is aangegeven of het etiket leeg is, geschikt om door te geven aan een tokenizer.
- `$pointX(rect, event, width = 1)` en `$pointY(rect, event, height = 1)` gebruiken de gemeten rechthoek direct en retourneren afzonderlijk de horizontale of verticale coördinaat, zonder de layout opnieuw te lezen.
- `$point(el, event, width = 1, height = 1)` rekent de pointerpositie om naar `[x, y]` binnen het element. Standaard wordt de relatieve positie teruggegeven; door de oorspronkelijke breedte en hoogte van de afbeelding mee te geven, krijgt u de afbeeldingscoördinaten. Decimale waarden en posities buiten het bereik worden behouden, zodat berekeningen tijdens het slepen continu kunnen doorgaan.
- `$motionReduce()` geeft een mediaquery-object terug voor de systeeminstelling 'dynamische effecten verminderen'. Lees `.matches` om de huidige instelling op te vragen en luister naar `change` om op wijzigingen te reageren. Als `matchMedia` in de omgeving ontbreekt, wordt `undefined` teruggegeven.
- `$reveal(view, item, block = 'nearest')` scrolt uitsluitend de opgegeven verticale container zodat het huidige item in het zichtbare gebied komt. Geef `'center'` mee om het item te centreren. Toepasbaar op menu's, zoekresultaten en vervolgkeuzelijsten.
- `$busy(el, active)` stelt `aria-busy` in of verwijdert deze. `$loadBox(host, target?)` voegt een [Load](https://webc.site/zh/ui/Load)-wachtanimatie toe binnen de host en geeft de placeholder-node terug. Standaard wordt de placeholder-node als 'busy' gemarkeerd; wanneer `target` wordt meegegeven, wordt in plaats daarvan die container gemarkeerd. Bij het voltooien van het laden wordt de placeholder-node verwijderd en wordt met `$busy(target, false)` de status van de buitenste container gewist.
- `$loadWait(task, signal)` toont een zwevende `Load` tijdens het wachten op het pop-upmodule en geeft het resultaat van de oorspronkelijke taak terug. Importeer `../Load/_.js` voordat u deze functie gebruikt. De animatie wordt verwijderd zodra de taak is voltooid of een annuleringssignaal wordt ontvangen. Een dynamische import wordt alsnog voltooid; controleer vóór het mounten of `signal.aborted` is ingesteld.
- Importeer standaard `layerBind` vanuit `dom/layer.js`. Wanneer een floating layer wordt geopend, roept u `layerBind(mask, close)` aan; bij het sluiten of verwijderen wordt de teruggegeven opruimfunctie uitgevoerd. [Box](https://webc.site/zh/ui/Box) en [Side](https://webc.site/zh/ui/Side) delen dezelfde sluitingsvolgorde; Esc verwerkt telkens uitsluitend de laatst geopende floating layer. Door `close` weg te laten, wordt de laag vergrendeld, zodat een onderliggende laag niet per ongeluk wordt gesloten.
