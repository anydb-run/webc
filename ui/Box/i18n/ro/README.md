# Fereastră modală pop-up (acceptă overlay, buton de închidere și închidere prin tasta Esc)

Un strat modal translucid centrat, care acceptă conținut personalizat pentru card și o funcție de apelare la închidere.

## Exemplu de utilizare

```js
import Box from './Box/_.js'
import { $add, $div, $txt } from '@webc.site/web'

const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Conținut de notificare')
  $add(card, title)
  return () => {}
})
```

## Descrierea parametrilor

- `render(card, boxClose)`：Atârnă conținutul ferestrei pop-up și poate returna o funcție de curățare
- `dom`：Containerul țintă pentru atașare, implicit se folosește `$root()`
- `cls`：Clasă suplimentară adăugată nodului rădăcină `.Box` (de exemplu, `Wide` pentru o fereastră pop-up lată)
- `onClose`：Funcția de apelare pentru notificare după închiderea ferestrei pop-up
- `closable`：Dacă se permite închiderea prin overlay, butonul din colțul din dreapta sus și tasta `Esc`, implicit `true`
