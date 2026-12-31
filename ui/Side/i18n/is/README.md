# Side Hliðarskúffuspjald

Glösumótað hliðarskúffuefni með innbyggðum `ui/Scroll` virkjaðum skruni, lokuðu skálmunni, Esc hraðahniti og snertifleti sveifluhreyfingu.

## Lykilatriði við innleiðslu

Sendu gestgjafa og `render(body, close)` til að búa til skúffu, og kallaðu `open()` til að sýna hana. `close()` felpur skúffuna og varðveitir innihaldið; valfrjáls `onClose()` er keyrð í kjölfarið. Til að fjarlægja hana endanlega skal kalla `unmount()`, sem keyrir jafnframt hreinsunarlogíkuna sem innihaldsframsetningarfallið skilar.

## Notkun

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Innihald skúffu'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Stillingar

- `dom`: foreldrakassi sem skúffunóðinn er festur í
- `render(body, close)`: endurgerðarbúreið fyrir innihald, getur skilað hreinsunarfelli
- `side`: skúftáttur, valkostir: `'left'` (sjálfsaglt), `'right'`, `'top'`, `'bottom'`
- `onClose`: búreið sem virkjar við lokun

Skilar `{ open, close, toggle, isOpen, body, sync, unmount }`.
