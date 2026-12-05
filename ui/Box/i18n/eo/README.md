# Moda popa panelo (subtenante ŝirmilon, fermobutonon kaj Esc-fermon)

Por centrita nebulvitra moda flugpanelo, subtenante propran kartejon kaj fermkallongo.

## Uza ekzemplo

```js
import Box from './Box/_.js'
import { $add, $div, $txt } from '@webc.site/web'

const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Averta enhavo')
  $add(card, title)
  return () => {}
})
```

## Priskribo de parametroj

- `render(card, boxClose)`: Instali la enhavon de la popa panelo kaj eventuale revenigi purigan fermaĵon
- `dom`: La celo por instalo, defaŭte uzas `$root()`
- `cls`: Aldona klasonomo al la radnodo `.Box` (kiel `Wide` por larĝa panelo)
- `onClose`: Sciiga kallongo post la fermo de la panelo
- `closable`: Ĉu eblas fermi per ŝirmilo, supra-dekstra butono aŭ `Esc`, defaŭte `true`
