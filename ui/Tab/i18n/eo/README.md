# Taba ŝanĝa komponanto (subtenante seninterrompajn enkaŝojn kaj konservadon)

Multplatforma tabobara komponanto, kiu subtenas puran navigan ŝanĝadon, funkciajn dinamikajn tabojn kaj seninterrompan enkaŝan taban vidon kun enhavaj paneloj.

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
- `item_li`: la tabkonfigura maso `[[val, label, renderPanel?], ...]`, kie `label` povas esti ĉu ĉeno, ĉu funkcio
- `active_val`: la valoro de la defaŭlte elektita elemento
- `onChange(val)`: kromvoko kiam la elektita elemento ŝanĝiĝas
- `store_key`: opcia ŝlosilo por `localStorage` daŭra konservado
- Redonas `[setVal, setLabels, unmount]`: aktiva ŝaltfunkcio, funkcio por enloka ĝisdatigo de etikedaj tekstoj kaj purigfunkcio
