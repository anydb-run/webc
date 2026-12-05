# Modalt popupvindauge (støttar overlegg, lukkeknapp og lukking med Esc)

Brukt til eit sentrert modalt overlegg med frosta glas, og støttar tilpassa kortinnhald og tilbakekalling ved lukking.

## Døme på bruk

```js
import Box from './Box/_.js'
import { $add, $div, $txt } from '@webc.site/web'

const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'tipsinnhald')
  $add(card, title)
  return () => {}
})
```

## Parametrarskildring

- `render(card, boxClose)`：monterer innhaldet i popup-vindauget og kan returnere ein oppryddingslukke
- monteringsmål for behaldaren, standard er `$root()`
- `cls`: ekstra klassenamn som blir lagde til rotelementet `.Box` (til dømes `Wide` for eit breitt popup-vindauge)
- `onClose`：varseleksjon som blir utløyst etter at popup-vindauget er lukka
- `closable`: Om maskeringa, knappen øvst til høgre og `Esc` kan lukke henne, standard `true`
