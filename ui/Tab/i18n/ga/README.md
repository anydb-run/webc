# Comhpháirt athrú táb (le painéil roghnacha agus paimpseachas áitiúil)

Comhpháirt idirphléana den bhair táb, a thacaíonn le hathrú táb do threorú éadomhain agus le radharc tábíonacha ina bhfuil painéil ábhair ann.

## Sampla úsáide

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

## Na paraiméid agus an luach filleadh

- `dom`：an nód ósta le cur
- `item_li`：eagarthóir cumraíochta táib `[[val, label, renderPanel?], ...]`, áit a thacaíonn `label` le sream nó feidhm
- `active_val`：luach bhunmhaí an eilimh roghnaithe
- `onChange(val)`：comhairle nuair a athraíonn an t-eileamh roghnaithe
- `store_key`：eochair phaimpseachta áitiúil `localStorage` roghnach
- Filleann `[setVal, unmount]`：feidhm athrú gníomhaíoch agus feidhm glantacháin
