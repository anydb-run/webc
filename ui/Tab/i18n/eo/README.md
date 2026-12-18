# Taba ŝanĝa komponanto (subtenante seninterrompajn enkaŝojn kaj konservadon)

Platforma-transiga etikedbenda komponento, kiu subtenas puran navigan ŝanĝadon, personecigeblan rendadon de etikedoj kaj glatan rigardon de paĝetaj etikedoj kun enhavaj paneloj kaj konkavaj anguloj.

## Ekzemploj de uzo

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

## Parametroj kaj revenvaloroj

- `dom`: la gastiga nodo por aligo
- `item_li`: etikedkonfigura masivo `[[val, label, renderPanel?, labelRender?], ...]`, `label` fiksita kiel ĉeno, `labelRender(btn)` servas por enmeti personecigeblan enhavon ene de la butono
- `active_val`: la valoro de la defaŭlte elektita elemento
- `onChange(val)`: kromvoko kiam la elektita elemento ŝanĝiĝas
- `store_key`: opcia ŝlosilo por `localStorage` daŭra konservado
- Returnas `[setVal, setLabels, unmount]`: aktiva ŝanĝa funkcio, funkcio por ĝisdatigi etikanan tekston laŭ pozicio `setLabels([label, ...])` kaj puriga funkcio
