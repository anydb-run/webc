# Tagfliksamansafn (styður valfrjálsar spjaldur og staðbundna varanlega geymslu)

Fjölplattformsíhlutur fyrir eiginleikakerfi sem styður bæði einfalda skiptingu milli leiðsögueiginleika og flipaskoðun með efni í flipum.

## Notkunardæmi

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

## Stiklar og afturköllunargildi

- `dom`：festing við gestanótu
- `item_li`：Stillingarfylki fyrir merki `[[val, label, renderPanel?], ...]`, þar sem `label` getur verið strengur eða fall
- `active_val`: gildi sjálfgefnu valkostarins
- `onChange(val)`：Afturkallur þegar valið atriði breytist
- `store_key`: valfrjáls lykill til varanlegs geymslu í localStorage
- skilar `[setVal, unmount]`: virkri skiptifalli og hreinsifalli
