# Bedömning av tangentbordsindatillstånd och tillgänglighetsutlösning

Tillhandahåller bedömning av redigerbara indataelement samt bindning för tangentbordsaktivering med Enter / Space, avsedd för anpassade knappar och globala genvägar.

## Användningsexempel

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Exporterade gränssnitt

- `isEditable(el)`: avgör om noden är `INPUT`, `TEXTAREA`, `SELECT` eller ett redigerbart område
- `onKeyTap(el, fn)`: binder utlösning av `Enter`- och `Space`-tangenterna till icke-nativa knappnoder och returnerar en avbindningsfunktion
