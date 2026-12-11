# Side – uttrekkbart sidepanel

Glassmorfisk uttrekkbar sidepanel-komponent med innebygd virtuell rulling via `ui/Scroll`, lukking via maske, Esc-hurtigtast og lukking via sveipebevegelse på mobil.

## Bruk

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Innhold i skuffen'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Parametere

- `dom`: Forelderbeholder der skuffenoder festes
- `side`: Uttrekkretning, valgfritt `'left'` (standard), `'right'`, `'top'`, `'bottom'`
- `render(body, close)`: Tilbakestillingsfunksjon for innholdsgjengivelse som kan returnere en oppryddingsfunksjon
- `onClose`: Tilbakestillingsfunksjon som utløses ved lukking

Returnerer `{ open, close, toggle, isOpen, body, sync, unmount }`.
