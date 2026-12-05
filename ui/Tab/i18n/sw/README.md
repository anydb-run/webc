# Kipengele cha kubadilisha tabu (kinachounga mkono paneli za chaguo na uhifadhi mahali paano)

Kipengele cha upau wa tabu kinachofanya kazi kwenye majukwaa mbalimbali, kinachounga mkono kubadilisha tabu za usafirishaji pekee na mawindo ya tabu yenye paneli za maudhui.

## Mfano wa matumizi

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

## Vigezo na thamani zinazorudishwa

- `dom`: nodi ya mwenyeji ya kuunganishwa
- `item_li`: orodha ya mipangilio ya tabu `[[val, label, renderPanel?], ...]`, ambapo `label` inakubali mstari au funksi
- `active_val`: thamani ya chaguo-msingi ya kipengele kilichochaguliwa
- `onChange(val)`: funksi ya kurudishiwa ya kubadilika kwa kipengele kilichochaguliwa
- `store_key`: jina la ufunguo la uhifadhi mahali paano kwenye `localStorage` (chaguo)
- Inarudisha `[setVal, unmount]`: funksi ya kubadilisha kwa makusudi na funksi ya usafi
