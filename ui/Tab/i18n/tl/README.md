# Komponente ng pagpapalit ng tab (sumusuporta sa seamless concave corner at persistence)

Cross-platform na komponente ng tab bar, sumusuporta sa purong pagpapalit ng navigation, functional na dynamic tabs, at seamless concave corner na tab view na may content panel.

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
- `item_li`: array ng tagalagay ng tab `[[val, label, renderPanel?], ...]`, kung saan ang `label` ay tumatanggi ng string o function
- `active_val`: default na halaga ng napiling item
- `onChange(val)`: callback kapag nagbago ang napiling item
- `store_key`: elehenteng key name para sa `localStorage` persistency
- Ibinubalik ang `[setVal, setLabels, unmount]`: function para sa aktibong pagpapalit, function para sa in-place na pag-update ng teksto ng label, at function para sa paglilinis
