# Komponenti i kalimit mes tabove (mbështet panele opsionale dhe ruajtje vendore)

Komponent tabeleje ndërplatforme, që mbështet si kalimin mes tabeleve vetëm për navigim, ashtu edhe pamjen me tabele që përmbajnë panele me përmbajtje.

## Shembull përdorimi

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

## Parametrat dhe vlerat e kthyera

- `dom`: nyja pritëse ku do të ngjitet
- `item_li`: Vargu i konfigurimit të etiketave `[[val, label, renderPanel?], ...]`, ku `label` mund të jetë varg ose funksion
- `active_val`: vlera e elementit të përzgjedhur si parazgjedhje
- onChange(val): Kthimi i thirrjes kur ndryshon elementi i përzgjedhur
- `store_key`: emri opsional i çelësit për ruajtjen e përhershme në `localStorage`
- Kthen `[setVal, unmount]`: funksioni për ndërprerjen aktive dhe funksioni i pastrimit
