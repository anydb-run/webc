# Komponent vir skakel tussen oortjies (ondersteun opsionele panele en plaaslike persistering)

Kruisplatform-komponent vir ’n blaaibalk wat sowel suiwer navigasieblaaie as ’n bladertjie-uitleg met inhoudspanele ondersteun.

## Gebruiksvoorbeeld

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

## Parameters en teruggawes

- `dom`: die gasheerknoop waaraan gekoppel word
- `item_li`: etiketkonfigurasie-reeks `[[val, label, renderPanel?], ...]`, waar `label` ’n tekenreeks of funksie kan wees
- `active_val`: waarde van die standaard geselekteerde item
- `onChange(val)`：opsie-wysigings-terugskakelaar
- `store_key`：Opsionele sleutelnaam vir `localStorage`-duurzaamheid
- gee `[setVal, unmount]` terug: die funksie om aktief te skakel en die skoonmaakfunksie
