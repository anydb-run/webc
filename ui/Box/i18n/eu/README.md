# Modalko irteera-papera (maskara, itxiera-botoia eta Esc bidezko itxiera onartzen ditu)

Zentratzeko beira lausotu moduko flotatzaile modala; karta-eduki pertsonalizatua eta itxierako eragiketa onartzen ditu.

## Erabilera-adibidea

```js
import Box from './Box/_.js'
import { $add, $div, $txt } from '@webc.site/web'

const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Abisuko edukia')
  $add(card, title)
  return () => {}
})
```

## Parametroen azalpena

- `render(card, boxClose)`: irteera-papera barruko edukia muntatzen du, eta garbitze-ixapen bat itzuli dezake.
- `dom`: muntatzeko helburuko edukiontzia; lehenetsiz `$root()` erabiltzen da.
- `cls`: erro-nodora gehituko den `.Box` klase osagarria (adibidez, `Wide` irteera-papera zabal baterako).
- `onClose`: irteera-papera ixtean deituko den jakinarazpen-eragiketa.
- `closable`: maskara, goiko eskuineko botoia eta `Esc` bidezko itxiera onartzen diren ala ez; lehenetsiz `true`.
