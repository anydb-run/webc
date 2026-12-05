# Komponanto por ŝanĝi tabojn (subtenas opciajn panelojn kaj lokan daŭran konservadon)

Transplatforma tabobara komponanto, kiu subtenas puran navigacian tabŝanĝadon kaj tabvieron kun enhavaj paneloj.

## Ekzemploj de uzo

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

## Parametroj kaj revenvaloroj

- `dom`: la gastiga nodo por aligo
- `item_li`: la tabkonfigura maso `[[val, label, renderPanel?], ...]`, kie `label` povas esti ĉu ĉeno, ĉu funkcio
- `active_val`: la valoro de la defaŭlte elektita elemento
- `onChange(val)`: kromvoko kiam la elektita elemento ŝanĝiĝas
- `store_key`: opcia ŝlosilo por `localStorage` daŭra konservado
- Returnas `[setVal, unmount]`: funkcio por aktiva ŝanĝado kaj funkcio por purigo
