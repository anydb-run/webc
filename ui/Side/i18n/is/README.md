# Side Hliðarskúffuspjald

Glösumótað hliðarskúffuefni með innbyggðum `ui/Scroll` virkjaðum skruni, lokuðu skálmunni, Esc hraðahniti og snertifleti sveifluhreyfingu.

## Notkun

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Innihald skúffu'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Stillingar

- `dom`: foreldrakassi sem skúffunóðinn er festur í
- `side`: skúftáttur, valkostir: `'left'` (sjálfsaglt), `'right'`, `'top'`, `'bottom'`
- `render(body, close)`: endurgerðarbúreið fyrir innihald, getur skilað hreinsunarfelli
- `onClose`: búreið sem virkjar við lokun

Skilar `{ open, close, toggle, isOpen, body, sync, unmount }`.
