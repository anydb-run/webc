# Side Sidolådspanel

Komponent för en sidolåda med glasliknande utdragning, inbyggd virtuell rullning via `ui/Scroll`, stängning genom mask, Esc-snabbtangent samt svepgester på mobila enheter.

## Viktiga punkter för anslutning

Skicka in värd och `render(body, close)` för att skapa en drawer, anropa sedan `open()` för att visa den. `close()` döljer drawern och behåller innehållet; en valfri `onClose()` körs i anslutning. För permanent borttagning anropa `unmount()`, vilket även kör den städning som returneras av renderingsfunktionen för innehållet.

## Användning

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Lådinnehåll'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Parametrar

- `dom`: Föräldracontainer där lådans nod fästs
- `render(body, close)`: Anropsfunktion för rendering av innehåll, kan returnera en städningsfunktion
- `side`: Utträngningsriktning, valfritt `'left'` (standard), `'right'`, `'top'` eller `'bottom'`
- `onClose`: Anropsfunktion som utlöses vid stängning

Returnerar `{ open, close, toggle, isOpen, body, sync, unmount }`.
