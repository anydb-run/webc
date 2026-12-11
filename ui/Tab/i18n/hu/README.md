# Fülváltó komponens (zökkenőmentes süllyesztett sarkok és tartós megőrzés)

Platformfüggetlen fülpanel komponens, amely támogatja a tisztán navigációs váltást, a függvényalapú dinamikus füleket és a tartalmi paneleket tartalmazó, zökkenőmentes süllyesztett sarkú fülnézetet.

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
- `item_li`: a lapfülek konfigurációs tömbje `[[val, label, renderPanel?], ...]`, ahol a `label` karakterlánc vagy függvény lehet
- `active_val`: az alapértelmezés szerint kiválasztott elem értéke
- `onChange(val)`: a kiválasztott elem megváltozásakor meghívandó visszahívási függvény
- `store_key`: opcionális, a `localStorage`-ban történő perzisztens tároláshoz használt kulcsnév
- Visszaad `[setVal, setLabels, unmount]`: aktív váltófüggvény, címkeszöveg helyben frissítő függvény és tisztítási függvény
