# Modal pop-up (suporta sa mask, close button, at pagsara gamit ang Esc)

Para sa centered na frosted glass modal overlay, sinusuportahan ang custom na nilalaman ng card at close callback.

## Halimbawa ng paggamit

```js
import Box from './Box/_.js'
import { $add, $div, $txt } from '@webc.site/web'

const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Nilalaman ng pahiwatig')
  $add(card, title)
  return () => {}
})
```

## Paliwanag ng mga parameter

- `render(card, boxClose)`：I-mount ang content ng popup at maaaring mag-return ng cleanup closure
- `dom`：Target container para sa mounting, default na ginagamit ang `$root()`
- Karagdagang class name na idinaragdag sa root node na `.Box` (hal. `Wide` para sa malapad na pop-up)
- `onClose`：Callback para sa notification pagkatapos magsara ang popup
- `closable`: Kung pinapayagan ang pagpapasara gamit ang mask, ang button sa kanang itaas, at ang `Esc`, default ay `true`
