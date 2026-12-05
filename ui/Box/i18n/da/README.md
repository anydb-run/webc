# Modal popup (understøtter overlay, lukkeknap og lukning med Esc)

Et frosted glass-modal overlay til centrering, der understøtter brugerdefineret kortindhold og lukke-callbacks.

## Brugseksempel

```js
import Box from './Box/_.js'
import { $add, $div, $txt } from '@webc.site/web'

const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Vejledningsindhold')
  $add(card, title)
  return () => {}
})
```

## Parameterbeskrivelse

- `render(card, boxClose)`: Monter popup-indholdet og returner eventuelt en opryddelses-closure
- `dom`: Monteringscontainer; standardværdien er `$root()`
- `cls`: Yderligere klasser, der føjes til rodnodens `.Box` (f.eks. `Wide` for en bred popup)
- `onClose`: Callback, der udløses efter lukning af popuppen
- `closable`: Om overlay, knappen øverst til højre og lukning med `Esc` er tilladt; standardværdien er `true`
