# Component newid tabiau (yn cefnogi corneli concawr di-dor a pharhad)

Component bar tabiau traws-lwyfan, sy'n cefnogi newid llywio pur, tabiau dynamig ffwythiannol a golwg tab cornel concawr di-dor gyda phaneli cynnwys.

## Enghraifft o ddefnydd

```js
const [setVal, setLabels, unmount] = Tab(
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
- Dychwela `[setVal, setLabels, unmount]`：ffwythiant switsio gweithredol, ffwythiant diweddaru testun label mewn lle a ffwythiant glanhau
