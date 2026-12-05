# Lapfülváltó komponens (opcionális panelek és helyi perzisztencia támogatásával)

Platformfüggetlen lapsávkomponens, amely támogatja a tisztán navigációs célú lapfülváltást és a tartalompanelekkel rendelkező lapfülnézetet.

## Használati példa

```js
import Tab from './Tab/_.js'
import { $txt } from '@webc.site/web'

const [setVal, unmount] = Tab(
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
- `[setVal, unmount]` értéket ad vissza: a programozott váltást végző függvényt és a takarítófüggvényt
