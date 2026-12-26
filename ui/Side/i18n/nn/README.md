# Side – Skuffepanel

Skuffekomponent i glasstil som glir ut, med innebygd virtuell rulling via `ui/Scroll`, lukking ved maska, Esc-hurtigtast og sveipebevegelse på mobil.

## Viktige punkt ved tilkopling

Overfør verten og `render(body, close)` for å opprette ei skuff, og kall `open()` for å vise ho. `close()` gøymer skuffa og held innhaldet att, medan den valfrie `onClose()` blir køyrd i same slengen. For å fjerne ho permanent, kall `unmount()`, som òg køyrer oppryddingslogikken som renderingsfunksjonen for innhaldet returnerer.

## Bruk

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Innhald i skuffa'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Parametrar

- `dom`: Fartøyet skuffenoden skal festast til
- `render(body, close)`: Tilbakkekall for å rendera innhaldet. Kan returnera ein oppryddingsfunksjon.
- `side`: Retninga skuffa glir ut i. Valfrie verdiar: `'left'` (standard), `'right'`, `'top'`, `'bottom'`
- `onClose`: Tilbakkekall som blir utløyst når skuffa lukkar.

Returnerer `{ open, close, toggle, isOpen, body, sync, unmount }`.
