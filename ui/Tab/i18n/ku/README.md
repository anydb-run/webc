# Pêkhata guhertina taban (piştgiriya panelên ne-pêwîst û domandina herêmî)

Pêkhata dîsa-platformî ya navbera taban, piştgirî dide guhertina tabên navigasyonê yên saf û nêrîna taban bi panelên naverokê.

## Nimûneya bikaranînê

```js
import Tab from './Tab/_.js'
import { $txt } from '@webc.site/web'

const [setVal, unmount] = Tab(
  container,
  [
    ['bun', 'bun', (panel) => $txt(panel, 'bun x @webc.site/cli add Copy')],
    ['npx', 'npx', (panel) => $txt(panel, 'npx @webc.site/cli add Copy')]
  ],
  'bun',
  (val) => console.log('tab:', val),
  'my_pm_tab'
)
```

## Parametre û nirxên vegerandinê

- `dom`: girêdana xala mêvan
- `item_li`: rêza sazkirina taban `[[val, label, renderPanel?], ...]`, ku `label` piştgirîya rêzkirin an fonksiyonê dike
- `active_val`: nirxa xeta hilberandina berdest
- `onChange(val)`: veguherandina guherîna xeta hilberandî
- `store_key`: navê koda domandina `localStorage` a ne-pêwîst
- Veguhastina `[setVal, unmount]`: fonksiyona guhertina çalak û fonksiyona paqijkirinê
