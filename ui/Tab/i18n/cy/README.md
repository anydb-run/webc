# Cydrann newid tabiau (yn cefnogi paneli dewisol a pharhad lleol)

Cydrann bar tabiau amlbwrpas, sy'n cefnogi newid rhwng tabiau llywio pur a golwg tabiau â phaneli cynnwys.

## Enghraifft o ddefnydd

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

## Paramedrau a gwerthoedd dychwelyd

- `dom`：cysylltu nod host
- `item_li`：taliann cyfluniad label `[[val, label, renderPanel?], ...]`, lle gall `label` fod yn ddellten neu'n ffwythiant
- `active_val`：Gwerth yr eitem a ddewisir yn ddiofyn
- `onChange(val)`: galwad ôl i pan newid y ddewis
- `store_key`：enw allwedd `localStorage` parhaus (dewisol)
- `[setVal, unmount]` yn cael ei ddychwelyd: ffwythiant newid gweithredol a ffwythiant clirio
