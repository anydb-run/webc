# Modal popup (stöd för overlay, stängningsknapp och stängning med Esc)

En frostat glas-modal overlay för centrering, med stöd för anpassat kortinnehåll och en stängningscallback.

## Användningsexempel

```js
import Box from './Box/_.js'
import { $add, $div, $txt } from '@webc.site/web'

const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Vägledande innehåll')
  $add(card, title)
  return () => {}
})
```

## Parameterbeskrivning

- render(card, boxClose)：Monterar popup-innehållet och kan returnera en städningsfunktion
- dom：Målcontainern för montering, använder som standard `$root()`
- cls：Extra klassnamn som läggs till rotnodens `.Box` (t.ex. `Wide` för en bred popup)
- onClose：Callback som anropas när popupen stängs
- closable：Bestämmer om popupen kan stängas via overlay, knappen i övre högra hörnet och `Esc`-tangenten, standardvärde `true`
