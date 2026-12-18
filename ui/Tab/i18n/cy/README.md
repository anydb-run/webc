# Component newid tabiau (yn cefnogi corneli concawr di-dor a pharhad)

Cydrann bar tagiau amlbwrw, sy'n cefnogi newid llywio pur, ychwanegu tagiau addasiedig a golwg tabiau cornel concawus di-ddarniad gyda phaneli cynnwys.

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
- `item_li`: trefn cyfluniad tagiau `[[val, label, renderPanel?, labelRender?], ...]`, mae `label` yn bendant yn ddynodiad testun, ac mae `labelRender(btn)` yn cael ei ddefnyddio i osod cynnwys addasiedig o fewn y botwm
- `active_val`：Gwerth yr eitem a ddewisir yn ddiofyn
- `onChange(val)`: galwad ôl i pan newid y ddewis
- `store_key`：enw allwedd `localStorage` parhaus (dewisol)
- Dychwela `[setVal, setLabels, unmount]`: ffwythiant newid gweithredol, ffwythiant `setLabels([label, ...])` i ddiweddaru testun y tagiau yn ôl eu safle, a ffwythiant clirio
