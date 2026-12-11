# Side – Skuffepanel

Skuffekomponent i glasstil som glir ut, med innebygd virtuell rulling via `ui/Scroll`, lukking ved maska, Esc-hurtigtast og sveipebevegelse på mobil.

## Bruk

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Innhald i skuffa'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Parametrar

- `dom`: Fartøyet skuffenoden skal festast til
- `side`: Retninga skuffa glir ut i. Valfrie verdiar: `'left'` (standard), `'right'`, `'top'`, `'bottom'`
- `render(body, close)`: Tilbakkekall for å rendera innhaldet. Kan returnera ein oppryddingsfunksjon.
- `onClose`: Tilbakkekall som blir utløyst når skuffa lukkar.

Returnerer `{ open, close, toggle, isOpen, body, sync, unmount }`.
