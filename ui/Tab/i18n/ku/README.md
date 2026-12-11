# Pêkhateya guherandina pelan (piştgirî ji goşeyên hundirîn ên nerm û domandinê re)

Pêkhateya şerîta taban a çend-platformî, ku guherandina tenê-navigasyonê, tabên dînamîk ên fonksiyonel û dîtinên taban ên bi goşeyên hundirîn ên nerm û panelên naverokê piştgirî dike.

## Nimûneya bikaranînê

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

## Parametre û nirxên vegerandinê

- `dom`: girêdana xala mêvan
- `item_li`: rêza sazkirina taban `[[val, label, renderPanel?], ...]`, ku `label` piştgirîya rêzkirin an fonksiyonê dike
- `active_val`: nirxa xeta hilberandina berdest
- `onChange(val)`: veguherandina guherîna xeta hilberandî
- `store_key`: navê koda domandina `localStorage` a ne-pêwîst
- Vedide `[setVal, setLabels, unmount]`：fonksiyona guhertina çalak, fonksiyona nûkirina metna etîketan li cihê xwe û fonksiyona paqijkirinê
