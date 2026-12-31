# Side – uttrekkbart sidepanel

Glassmorfisk uttrekkbar sidepanel-komponent med innebygd virtuell rulling via `ui/Scroll`, lukking via maske, Esc-hurtigtast og lukking via sveipebevegelse på mobil.

## Viktige integrasjonspunkter

Overlever vert og `render(body, close)` for å opprette skuffen. Kall `open()` for å vise den. `close()` skjuler skuffen og beholder innholdet, og den valgfrie `onClose()` utføres deretter. For permanent fjerning, kall `unmount()`, som også utfører oppryddingslogikken som returneres fra renderingsfunksjonen for innholdet.

## Bruk

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Innhold i skuffen'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Parametere

- `dom`: Forelderbeholder der skuffenoder festes
- `render(body, close)`: Tilbakestillingsfunksjon for innholdsgjengivelse som kan returnere en oppryddingsfunksjon
- `side`: Uttrekkretning, valgfritt `'left'` (standard), `'right'`, `'top'`, `'bottom'`
- `onClose`: Tilbakestillingsfunksjon som utløses ved lukking

Returnerer `{ open, close, toggle, isOpen, body, sync, unmount }`.
