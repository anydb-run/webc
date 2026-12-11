# Side Sidolådspanel

Komponent för en sidolåda med glasliknande utdragning, inbyggd virtuell rullning via `ui/Scroll`, stängning genom mask, Esc-snabbtangent samt svepgester på mobila enheter.

## Användning

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Lådinnehåll'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Parametrar

- `dom`: Föräldracontainer där lådans nod fästs
- `side`: Utträngningsriktning, valfritt `'left'` (standard), `'right'`, `'top'` eller `'bottom'`
- `render(body, close)`: Anropsfunktion för rendering av innehåll, kan returnera en städningsfunktion
- `onClose`: Anropsfunktion som utlöses vid stängning

Returnerar `{ open, close, toggle, isOpen, body, sync, unmount }`.
