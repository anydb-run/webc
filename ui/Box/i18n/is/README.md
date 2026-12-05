# Modal gluggi（styður bakgrunnsskja、lokhnipt og lokun með Esc）

Miðjuð frostgler modaldýra，styður sérsniðið kortinnihald og loka endurköllun。

## Notkunardæmi

```js
import Box from './Box/_.js'
import { $add, $div, $txt } from '@webc.site/web'

const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Tilkynning')
  $add(card, title)
  return () => {}
})
```

## Lýsing á stikum

- `render(card, boxClose)`：Setur upp gluggainnihald og getur skilað hreinsunarlukki
- `dom`：Markbútur，sjálfgefið notar `$root()`
- `cls`：Aukahlutfall sem er bætt við `.Box` rótunóðu（t.d. `Wide` breiður gluggi）
- `onClose`：Tilkynningarendurköllun eftir að gluggi er lokaður
- `closable`：Hvort leyft er að loka með bakgrunnsskja、lokhnipt hægra efst og `Esc`，sjálfgefið `true`
