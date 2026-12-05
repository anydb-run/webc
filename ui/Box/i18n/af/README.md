# Modale pop-upvenster (ondersteun dekmantel, sluitknop en sluit met Esc)

Gebruik vir ’n gemiddelde matglas-modale oortrekkingslaag, met ondersteuning vir pasgemaakte kaartinhoud en ’n sluit-terugskakelaar.

## Gebruiksvoorbeeld

```js
import Box from './Box/_.js'
import { $add, $div, $txt } from '@webc.site/web'

const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Wysigingsinhoud')
  $add(card, title)
  return () => {}
})
```

## Parameterverduideliking

- `render(card, boxClose)`：koppel die pop-upinhoud en kan ’n opruimingsfunksie teruggee
- `dom`：die teikenvat waarvoor die inhoud gekoppel word; gebruik standaard `$root()`
- `cls`：bykomende klassenaam wat by die wortelknooppunt `.Box` gevoeg word (byvoorbeeld `Wide` vir ’n breë pop-up)
- `onClose`：’n terugroepfunksie wat ná die pop-up se sluiting uitgevoer word
- `closable`：bepaal of die pop-up deur die oorlaag, die knoppie regs bo en die `Esc`-toets gesluit kan word; standaard `true`
