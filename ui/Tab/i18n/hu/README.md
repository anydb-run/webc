# Fülváltó komponens (zökkenőmentes süllyesztett sarkok és tartós megőrzés)

Többplatformos fülpanel-komponens, amely támogatja a puszta navigációs váltást, az egyéni fülrenderelést, valamint a tartalmú panelekkel rendelkező, zökkenőmentes belső sarkú fülnézetet.

## Használati példa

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

## Paraméterek és visszatérési érték

- `dom`: a komponens beillesztését fogadó gazdaelem
- `item_li`: A fülkonfigurációs tömb `[[val, label, renderPanel?, labelRender?], ...]`, ahol a `label` rögzített karakterlánc, a `labelRender(btn)` pedig egyéni tartalom beépítésére szolgál a gombon belül
- `active_val`: az alapértelmezés szerint kiválasztott elem értéke
- `onChange(val)`: a kiválasztott elem megváltozásakor meghívandó visszahívási függvény
- `store_key`: opcionális, a `localStorage`-ban történő perzisztens tároláshoz használt kulcsnév
- A visszatérési érték: `[setVal, setLabels, unmount]` – az aktív váltás függvénye, a fül szövegének pozíció szerinti frissítésére szolgáló `setLabels([label, ...])` függvény, valamint a tisztítási függvény
