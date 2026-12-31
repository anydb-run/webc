# Bedömning av tangentbordsindatillstånd och tillgänglighetsutlösning

Tillhandahåller bedömning av redigerbara indataelement samt bindning för tangentbordsaktivering med Enter / Space, avsedd för anpassade knappar och globala genvägar.

## Viktiga punkter för anslutning

När du ansluter tangentbordsaktivering till anpassade kontroller, använd `onKeyTap(el, fn)` för att binda Enter- och mellanslagstangenterna. Kör den returnerade avbindningsfunktionen vid avmontering. Inbyggda knappar har redan tangentbordsaktivering. För genvägar på sidan kan du först använda `isEditable(event.target)` för att exkludera textinmatning.

## Användningsexempel

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Exporterade gränssnitt

- `isEditable(el)`: avgör om noden är `INPUT`, `TEXTAREA`, `SELECT` eller ett redigerbart område
- `onKeyTap(el, fn)`: binder utlösning av `Enter`- och `Space`-tangenterna till icke-nativa knappnoder och returnerar en avbindningsfunktion

## Listor, rutnät och flikar

- `verticalStep(event)` returnerar `-1` för uppåtpilen och `1` för nedåtpilen.
- `horizontalStep(event, root?)` hanterar vänster- och högerpilarna utifrån läslägesriktning. Som standard används dokumentets riktning; när en behållare skickas in bedöms riktningen utifrån behållarens faktiska layoutriktning.
- Båda funktionerna stoppar endast standardbeteendet för de motsvarande piltangenterna. För andra tangenter, tangenter under teckensammanställning med inmatningsmetoder samt redan hanterade händelser returneras `0`.
- `cycleIndex(index, delta, size)` cyklar mellan listans ändar med steget `1` eller `-1`. Om inget val har gjorts börjar den från första eller sista elementet. För en tom lista returneras `-1`.
