# Komponent ng Paglipat ng Tab (Sumusuporta sa Elehyenteng Panel at Lokal na Persistency)

Komponent ng multiplatform na tab bar, sumusuporta sa paglipat ng tab na pang-nabigasyon lamang at sa tab view na may content panel.

## Halimbawa ng Paggamit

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

## Mga Parameter at Nibabalik na Halaga

- `dom`: host node kung saan i-mount ang komponent
- `item_li`: array ng tagalagay ng tab `[[val, label, renderPanel?], ...]`, kung saan ang `label` ay tumatanggi ng string o function
- `active_val`: default na halaga ng napiling item
- `onChange(val)`: callback kapag nagbago ang napiling item
- `store_key`: elehenteng key name para sa `localStorage` persistency
- Nibabalik ang `[setVal, unmount]`: function para sa aktibong paglipat at function para sa paglilinis
