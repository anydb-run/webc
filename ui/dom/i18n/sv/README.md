# Minimalistiskt inbyggt Web DOM-primitivbibliotek

Ett verktygsset för inbyggd DOM-manipulering, händelsebindning och idempotent sanering i webbläsaren, helt utan tredjepartsberoenden. Det ersätter manuellt skriven boilerplate-kod och är kompatibelt med headless DOM-testning.

## Viktiga punkter för anslutning

Efter att en nod har skapats sparas avkopplingsfunktionen för varje händelse med `$on`. Med `$un(un_li, onDone)` slås de ihop till en enda avinstallationsfunktion. Vid körning frigörs de i omvänd ordning och därefter anropas `onDone`. När en lokal vy ska bytas ut rensar `$unClear(un_li)` endast den aktuella listan, och insamling kan fortsätta därefter.

## Användningsexempel

```js
import { $add, $btn, $div, $on, $txt, $unRoot } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Bekräfta')
$add(box, btn)
$add(dom, box)

const unmount = $unRoot(box, [$on(btn, 'tap', () => {})])
```

## Exporterade gränssnitt

- Nodskapande: `$new(tag, cls)`, `$svg(tag)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (sätter automatiskt `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Nodläsning och -skrivning: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$one(root, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Trädoperationer: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(el)`, `$clear(el)`, `$root()`
- Händelser och sanering: `$on(el, evt, fn, opt)` (stöder `tap -> click`-mappning och passiv scroll-lyssning), `$hub(target, evt, fn)` (delar en enda inbyggd lyssnare per mål och händelse med hjälp av `WeakMap + Set` och avbinder automatiskt vid nollställning), `$esc(fn)`, `un = $un(un_li, onDone)`
- `$unRoot(root, un_li = [])` returnerar en avinstallationsfunktion som kan anropas upprepat. Vid första avinstallationen körs rensningsfunktionerna i omvänd ordning och rotnoden tas därefter bort.
- `$trimChildren(el, count)` behåller de första `count` undernoderna och tar bort överflödiga element i slutet. Efter att listan uppdaterats kan befintliga noder återanvändas.
- `$onEsc(el, close, enabled?)` stoppar bubbling vid släpp av Esc-tangenten och anropar `close()`. Ignoreras under teckeninmatning via inmatningsmetoder. Om en villkorsfunktion skickas med bearbetas händelsen endast om `enabled()` är sant; i övriga fall lämnas responsen till den yttre nivån. Returnerar avkopplingsfunktionen.
- Importera `resizeBind` som standardexport från `dom/resize.js`. `resizeBind(resize, ...el_li)` använder en gemensam `ResizeObserver` för att övervaka flera noder och returnerar en funktion som avbryter övervakningen.
- Importera den namngivna exporten `watchLayout` från `dom/resize.js`. `watchLayout(onChange, ...el_li)` lyssnar samtidigt på ändringar i elementstorlek och på att `document.fonts` har laddats klart, och returnerar en idempotent rensningsfunktion.
- Namngiven import av `onDetach` och `onLeave` från `dom/detach.js`. `onDetach(el, onRemove)` kallas tillbaka en gång via en delad lat-laddad `MutationObserver` när en monterad nod kopplas bort från dokumentet; `onLeave(el, onRemove)` sammanför nodavmontering och `pagehide` för icke-BFCache-sidor och säkerställer att den endast utlöses en gång.

## Rullning, väntan och lagerbaserad stängning

- Importera `pointOn` som standardimport från `dom/point.js`. `pointOn(document, fn)` prenumererar på pekarams rörelser över hela sidan. Att skicka ett element istället för `document` begränsar mottagningen till elementet och dess underordnade noder. Hela sidan delar samma indatakälla. När ursprungliga pekarampdate stöds skapas bara en lyssnare; i övriga miljöer konverteras mus- och pekindata enhetligt av det delade lagret. Kallbacken läser samma koordinater, pekarnummer, typ och målelement. Funktionen som anropet returnerar avprenumererar, och lyssnandet tas bort när den sista prenumeranten lämnar.
- `$lang(el)` läser språketiketten för elementet självt eller närmaste förälderelement. Returnerar `undefined` om ingen etikett är deklarerad eller om etiketten är tom, vilket passar att skicka till en tokeniserare.
- `$pointX(rect, event, width = 1)` och `$pointY(rect, event, height = 1)` använder direkt den mätta rektangeln och returnerar separat den horisontella eller vertikala koordinaten utan att läsa layouten på nytt.
- `$point(el, event, width = 1, height = 1)` omvandlar pekarens position till `[x, y]` inom elementet. Som standard returneras den relativa positionen; om bildens ursprungsbredd och -höjd skickas med erhålls bildkoordinater. Decimaltal och värden utanför området behålls för att möjliggöra kontinuerlig beräkning vid dragning.
- `$motionReduce()` returnerar ett mediafrågeobjekt för systeminställningen "Minska animationer". Läs `.matches` för att hämta den aktuella inställningen och lyssna på `change` för att reagera på förändringar. Om `matchMedia` saknas i miljön returneras `undefined`.
- `$reveal(view, item, block = 'nearest')` rullar endast den angivna vertikala behållaren så att det aktuella alternativet syns. Skicka med `'center'` för att centrera alternativet. Passar för menyer, sökresultat och rullgardinslistor.
- `$busy(el, active)` ställer in eller tar bort `aria-busy`. `$loadBox(host, target?)` lägger till en [Load](https://webc.site/zh/ui/Load)-laddningsanimation i värdobjektet och returnerar en platshållarnod. Som standard markeras platshållaren som upptagen; om `target` skickas med markeras i stället den behållaren. När laddningen slutförs tas platshållaren bort och `$busy(target, false)` rensar statusen i den yttre behållaren.
- `$loadWait(task, signal)` visar en flytande `Load`-animation medan man väntar på popupmodulen och returnerar resultatet från den ursprungliga uppgiften. Importera `../Load/_.js` före användning. Animationen tas bort när uppgiften slutförs eller när en avbrottsignal tas emot. Den dynamiska importen slutförs oavsett; kontrollera `signal.aborted` innan montering.
- Importera `layerBind` som standardexport från `dom/layer.js`. När ett flytlager öppnas anropas `layerBind(mask, close)`; vid stängning eller avinstallation körs den returnerade rensningsfunktionen. [Box](https://webc.site/zh/ui/Box) och [Side](https://webc.site/zh/ui/Side) delar stängningsordningen; Esc hanterar varje gång endast det senast öppnade lagret. Utelämna `close` för att låsa lagret och undvika att ett underliggande lager stängs av misstag.
