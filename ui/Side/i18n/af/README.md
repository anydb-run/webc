# Side-sy laaibakpaneel

’n Glasagtige uitskuifbare sy-laai-bakkomponent met ingeboude `ui/Scroll`-virtuele rolwerk, maskersluiting, Esc-sleutelkortpad en uitskuifgebaar-sluiting vir mobiele toestelle.

## Kernpunte vir aansluiting

Oordra die gasheer en `render(body, close)` om 'n laai te skep; roep `open()` aan om dit te vertoon. `close()` verberg die laai en behou die inhoud, waarna die opsionele `onClose()` uitgevoer word. Roep `unmount()` aan om dit permanent te verwyder, en voer die opruimlogika uit wat deur die inhoudsrendeerfunksie teruggegee word.

## Gebruik

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Laaibakinhoud'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Parameters

- `dom`: die ouercontainer waaraan die laaibaknode geheg word
- `render(body, close)`: ’n terugroepfunksie vir die weergawe van inhoud; kan ’n skoonmaakfunksie teruggee
- `side`: die uitskuifrigting; moontlike waardes is `'left'` (standaard), `'right'`, `'top'` en `'bottom'`
- `onClose`: ’n terugroepfunksie wat tydens sluiting uitgevoer word

Gee `{ open, close, toggle, isOpen, body, sync, unmount }` terug.
