# Pêncereya modî (piştgirî ji bo perdeya tarî, bişkojka girtinê û girtin bi Esc)

Perdeya modala ya şûşeya mat ku ji bo navendkirinê tê bikaranîn, piştgirî dide naveroka kartê ya xwerûkirî û fonksiyona paşveçûna girtinê.

## Mînakên bikaranînê

```js
import Box from './Box/_.js'
import { $add, $div, $txt } from '@webc.site/web'

const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Naveroka agahdarî')
  $add(card, title)
  return () => {}
})
```

## Şîroveya parametran

- `render(card, boxClose)`：naveoka penceşeyê ve girêdide û dikare girtina paqijkirinê vegerîne
- `dom`：containera armancê veqetîne, bi awayê bingehîn `$root()` bi kar tîne
- Klasa zêde ya ku bi girêka kokê `.Box` re tê girêdan (wek `Wide` ji bo pencereya pop-up a fireh)
- `onClose`：paşgirtina agahdarkirinê piştî girtina pencereya pop-up
- `closable`：Ma destûr heye ku maska, bişkoka goşeya jorîn a rastê û `Esc` wê bigirin, bi awayê bingehîn `true`
