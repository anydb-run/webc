# Side sānu atvilktnes panelis

Stikla imitācijas izslīdēšanas tipa sānu atvilktnes komponents ar iebūvētu `ui/Scroll` virtuālo ritināšanu, aizvēršanu ar masku, taustiņa `Esc` īsceļu un aizvēršanu ar slīdēšanas žestiem mobilajās ierīcēs.

## Pievienošanas galvenie punkti

Ievadot saimnieku un `render(body, close)`, tiek izveidota atvilktne; izsaucot `open()`, tā tiek parādīta. `close()` paslēpj atviltni, saglabājot saturu, un pēc izvēles `onClose()` tiek izpildīts. Lai pastāvīgi noņemtu, izsauciet `unmount()`, kas vienlaikus izpildīs arī tīrīšanas loģiku, ko atgriež satura renderēšanas funkcija.

## Lietošana

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Atvilktnes saturs'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Parametri

- `dom`: vecāks konteiners, kurā piesaistīt atvilktnes mezglu
- `render(body, close)`: satura atveides atgriezeniskā saite; var atgriezt tīrīšanas funkciju
- `side`: izslīdēšanas virziens; iespējamās vērtības: `'left'` (noklusējuma), `'right'`, `'top'`, `'bottom'`
- `onClose`: atgriezeniskā saite, kas tiek izsaukta aizvēršanas laikā

Atgriež `{ open, close, toggle, isOpen, body, sync, unmount }`.
