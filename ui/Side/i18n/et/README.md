# Side – libistav külgpaneel

Klaasimorfismi libistav külgpaneeli komponent, millel on sisseehitatud `ui/Scroll` virtuaalne kerimine, kattekihiga sulgemine, Esc-kiirklahv ning mobiilsete libistamissuunalitega sulgemine.

## Ühenduse põhipunktid

Edasta host ja `render(body, close)`, et luua sahtel, ning kutsu `open()`, et see kuvada. `close()` peidab sahtli ja jätab sisu alles; valikuline `onClose()` täidetakse seejärel. Püsiva eemaldamise korral kutsu `unmount()`, mis täidab ka sisu renderdamise funktsiooni poolt tagastatud puhastusloogika.

## Kasutamine

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Paneeli sisu'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Parameetrid

- `dom`: külgpaneeli sõlme kinnitamise vanemkonteiner
- `render(body, close)`: sisu renderdamise tagasisidefunktsioon, mis võib tagastada puhastusfunktsiooni
- `side`: väljalangemissuund; valikud `'left'` (vaikimisi), `'right'`, `'top'`, `'bottom'`
- `onClose`: sulgemisel käivitatav tagasisidefunktsioon

Tagastab `{ open, close, toggle, isOpen, body, sync, unmount }`.
