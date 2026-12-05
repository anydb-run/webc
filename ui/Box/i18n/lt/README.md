# Modalinis iššokantis langas (palaiko užtemdymą, uždarymo mygtuką ir uždarymą klavišu Esc)

Centruojamam stiklo efektą turinčiam modaliniam sluoksniui, kuriame galima pritaikyti kortelės turinį ir nurodyti uždarymo grąžinamąjį kvietimą.

## Naudojimo pavyzdys

```js
import Box from './Box/_.js'
import { $add, $div, $txt } from '@webc.site/web'

const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Pranešimo turinys')
  $add(card, title)
  return () => {}
})
```

## Parametrų aprašymas

- `render(card, boxClose)`: primontuoja iškylančiojo lango turinį ir gali grąžinti valymo uždaromąją funkciją
- `dom`: primontavimo tikslinis konteineris, pagal nutylėjimą naudojamas `$root()`
- papildoma klasės pavadinimo reikšmė, pridedama prie šakninio elemento `.Box` (pvz., `Wide` – plonas iššokantis langas)
- pranešimo grąžinamasis kvietimas po dialogo lango uždarymo
- `closable`: ar leidžiama uždaryti per dangą, viršutiniame dešiniajame kampe esančiu mygtuku ir `Esc` klavišu, pagal nutylėjimą `true`
