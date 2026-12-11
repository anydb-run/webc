# Side – libistav külgpaneel

Klaasimorfismi libistav külgpaneeli komponent, millel on sisseehitatud `ui/Scroll` virtuaalne kerimine, kattekihiga sulgemine, Esc-kiirklahv ning mobiilsete libistamissuunalitega sulgemine.

## Kasutamine

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Paneeli sisu'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Parameetrid

- `dom`: külgpaneeli sõlme kinnitamise vanemkonteiner
- `side`: väljalangemissuund; valikud `'left'` (vaikimisi), `'right'`, `'top'`, `'bottom'`
- `render(body, close)`: sisu renderdamise tagasisidefunktsioon, mis võib tagastada puhastusfunktsiooni
- `onClose`: sulgemisel käivitatav tagasisidefunktsioon

Tagastab `{ open, close, toggle, isOpen, body, sync, unmount }`.
