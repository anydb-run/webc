# Modálne vyskakovacie okno (podpora prekrytia, tlačidla na zatvorenie a zatvorenia klávesom Esc)

Modálne zamatové vrstvené okno určené na centrálne zarovnanie, ktoré podporuje vlastný obsah karty a spätné volanie pri zatvorení.

## Príklad použitia

```js
import Box from './Box/_.js'
import { $add, $div, $txt } from '@webc.site/web'

const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Upozornenie')
  $add(card, title)
  return () => {}
})
```

## Popis parametrov

- render(card, boxClose): Pripojí obsah vyskakovacieho okna a môže vrátiť uzatváraciu funkciu na čistenie
- dom: Cieľový kontajner, do ktorého sa obsah pripojí; predvolene sa používa `$root()`
- `cls`: doplnkové triedové meno pridané k koreňovému uzlu `.Box` (napr. `Wide` pre široké vyskakovacie okno)
- `onClose`：Návratová výzva na oznámenie po zatvorení vyskakovacieho okna
- `closable`：Určuje, či je možné prekryv zavrieť pomocou tlačidla v pravom hornom rohu alebo klávesu `Esc`. Predvolená hodnota: `true`
