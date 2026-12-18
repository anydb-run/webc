# Komponente ng pagpapalit ng tab (sumusuporta sa seamless concave corner at persistence)

Cross-platform na tab bar component na sumusuporta sa purong paglipat sa nabigasyon, custom na pag-render ng tab, at seamless na concave-corner na tab view na may content panel.

## Halimbawa ng Paggamit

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

## Mga Parameter at Nibabalik na Halaga

- `dom`: host node kung saan i-mount ang komponent
- `item_li`: array ng konfigurasyon ng mga tab `[[val, label, renderPanel?, labelRender?], ...]`, ang `label` ay palaging string, at ang `labelRender(btn)` ay ginagamit upang i-mount ang custom na nilalaman sa loob ng button
- `active_val`: default na halaga ng napiling item
- `onChange(val)`: callback kapag nagbago ang napiling item
- `store_key`: elehenteng key name para sa `localStorage` persistency
- Magbabalik ng `[setVal, setLabels, unmount]`: function para sa aktibong paglipat, function para i-update ang teksto ng tab base sa posisyon na `setLabels([label, ...])`, at function para sa paglilinis
