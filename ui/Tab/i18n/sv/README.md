# Flikbyttekomponent (stödjer valjbara paneler och lokal persistens)

Plattformsoberoende flikkomponent som stödjer både ren navigeringsflikbytte och flikvyer med innehållspaneler.

## Användningsexempel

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

## Parametrar och returvärden

- `dom`: Värdnod för montering
- `item_li`: Flikkonfigurationsmatris `[[val, label, renderPanel?], ...]`, där `label` stöder sträng eller funktion
- `active_val`: Standardvärde för vald flik
- `onChange(val)`: Callback vid valbyte av flik
- `store_key`: Valfri `localStorage`-persistensnyckel
- Returnerar `[setVal, unmount]`: Växelfunktion (aktiv) och rensningsfunktion
