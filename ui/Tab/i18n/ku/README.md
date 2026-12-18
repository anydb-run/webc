# Pêkhateya guherandina pelan (piştgirî ji goşeyên hundirîn ên nerm û domandinê re)

Pêkhateya tabbarê ya pir-platformî, piştgirî dide guhertina tenê ya navigasyonê, renderkirina tabên xweser û dîtinê tabên goşeyên hundirîn ên bêqutbûnê bi panelên naverokê.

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
- `item_li`: rêzika konfigurasyona taban `[[val, label, renderPanel?, labelRender?], ...]`, `label` wekî string sabît e, `labelRender(btn)` ji bo bicihkirina naveroka xweser di hundirê bişkokê de tê bikaranîn.
- `active_val`: nirxa xeta hilberandina berdest
- `onChange(val)`: veguherandina guherîna xeta hilberandî
- `store_key`: navê koda domandina `localStorage` a ne-pêwîst
- `[setVal, setLabels, unmount]` vedigerîne: fonksiyona guhertina çalak, fonksiyona nûkirina nivîsa taban li gorî cihê `setLabels([label, ...])` û fonksiyona paqijkirinê.
