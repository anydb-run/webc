# Side sānu atvilktnes panelis

Stikla imitācijas izslīdēšanas tipa sānu atvilktnes komponents ar iebūvētu `ui/Scroll` virtuālo ritināšanu, aizvēršanu ar masku, taustiņa `Esc` īsceļu un aizvēršanu ar slīdēšanas žestiem mobilajās ierīcēs.

## Lietošana

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Atvilktnes saturs'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Parametri

- `dom`: vecāks konteiners, kurā piesaistīt atvilktnes mezglu
- `side`: izslīdēšanas virziens; iespējamās vērtības: `'left'` (noklusējuma), `'right'`, `'top'`, `'bottom'`
- `render(body, close)`: satura atveides atgriezeniskā saite; var atgriezt tīrīšanas funkciju
- `onClose`: atgriezeniskā saite, kas tiek izsaukta aizvēršanas laikā

Atgriež `{ open, close, toggle, isOpen, body, sync, unmount }`.
