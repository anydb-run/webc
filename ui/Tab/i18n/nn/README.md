# Komponent for fanebyting (støttar valfrie panel og lokal perstering)

Plattformuavhengig fanelinjekomponent som støttar rein navigering med fanebyting og fanesjuar med innhaldspanel.

## Brukseksempel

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

## Parametrar og returverdiar

- `dom`：vertsnoden for montering
- `item_li`：fanesetjingsmatrise `[[val, label, renderPanel?], ...]`, der `label` støttar streng eller funksjon
- `active_val`：standardverdi for den valde posten
- `onChange(val)`：tilbakekalling ved endring av vald post
- `store_key`：valfri `localStorage`-persteringsnøkkel
- Returnerer `[setVal, unmount]`：funksjon for aktiv bytte og opryddingsfunksjon
