# Side-sy laaibakpaneel

’n Glasagtige uitskuifbare sy-laai-bakkomponent met ingeboude `ui/Scroll`-virtuele rolwerk, maskersluiting, Esc-sleutelkortpad en uitskuifgebaar-sluiting vir mobiele toestelle.

## Gebruik

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Laaibakinhoud'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Parameters

- `dom`: die ouercontainer waaraan die laaibaknode geheg word
- `side`: die uitskuifrigting; moontlike waardes is `'left'` (standaard), `'right'`, `'top'` en `'bottom'`
- `render(body, close)`: ’n terugroepfunksie vir die weergawe van inhoud; kan ’n skoonmaakfunksie teruggee
- `onClose`: ’n terugroepfunksie wat tydens sluiting uitgevoer word

Gee `{ open, close, toggle, isOpen, body, sync, unmount }` terug.
