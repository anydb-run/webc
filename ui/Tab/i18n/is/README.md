# Flipastiku-skiptikerfi (stuðning við samfelld innturnuð horn og varpöntun)

Þverkerfis flipastikustikukomponentur, sem styður hreina flipaskiptingu, föllbundna breytilega flipa og samfelld innturnuð flipasýn með innihaldspanelum.

## Notkunardæmi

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

## Stiklar og afturköllunargildi

- `dom`：festing við gestanótu
- `item_li`：Stillingarfylki fyrir merki `[[val, label, renderPanel?], ...]`, þar sem `label` getur verið strengur eða fall
- `active_val`: gildi sjálfgefnu valkostarins
- `onChange(val)`：Afturkallur þegar valið atriði breytist
- `store_key`: valfrjáls lykill til varanlegs geymslu í localStorage
- Skila `[setVal, setLabels, unmount]`: fall til virks skiptis, fall til uppfærslu á merkjatexta á staðnum og hreinsifall
