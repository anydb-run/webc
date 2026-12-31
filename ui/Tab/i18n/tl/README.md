# Komponente ng pagpapalit ng tab (sumusuporta sa seamless concave corner at persistence)

Cross-platform na tab bar component na sumusuporta sa purong paglipat sa nabigasyon, custom na pag-render ng tab, at seamless na concave-corner na tab view na may content panel.

Kung maikling underscore tab bar ang kailangan mo, gamitin ang [TabLine](https://webc.site/zh/ui/TabLine). Pareho silang gumagamit ng selected state at keyboard operations. Ang kaliwa at kanang arrow key ay nagpupulong sa bawat item, habang `Home` at `End` naman ay magdadala sa unahan at hulihan.

## Mga Pangunahing Punto sa Pag-integrate

Bawat item ay dapat magbigay ng value at label. Kung kailangan ng custom na content, ipasa ang `renderPanel(panel)` at `labelRender(button)`. Kapag nagbago ang value, awtomatikong na-trigger ng `setVal(value)` ang `onChange(value)`. Kung sync sa interface lang ang kailangan, gamitin ang `setVal(value, false)`. Kapag nag-una-unmount, tawagin ang `unmount()`.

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
- Ang ikaanim na parameter na `lazy` ay `false` bilang default. Pag ipinasa ang `true`, isasagawa lang ang `renderPanel` noong unang pagpili ng bawat panel. Kapag lumipat ka at bumalik, mananatili ang mga na-input na content. Kung kailangan ng async na pag-load, maaaring direktang ibalik ng panel callback ang cleanup function ng [lazyMount](../lazyMount/).
- Magbabalik ng `[setVal, setLabels, unmount]`: function para sa aktibong paglipat, function para i-update ang teksto ng tab base sa posisyon na `setLabels([label, ...])`, at function para sa paglilinis
