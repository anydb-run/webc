# Cilņu pārslēgšanas komponents (atbalsta izvēles paneļus un lokālu noturīgu glabāšanu)

Platformu neatkarīgs cilņu panelis, kas atbalsta gan vienkāršu navigācijas cilņu pārslēgšanu, gan cilņu skatu ar saturīgu paneli.

## Lietošanas piemērs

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

## Parametri un atgriežamās vērtības

- `dom`: piesaistītais saimniekmezgls
- `item_li`: zīmju konfigurācijas masīvs `[[val, label, renderPanel?], ...]`, kurā `label` var būt virkne vai funkcija
- `active_val`：noklusējuma atlasītā vienuma vērtība
- `onChange(val)`：izvēlētā elementa izmaiņu atgriezeniskā saite
- `store_key`: opcionāls `localStorage` ilgstošās glabāšanas atslēgas nosaukums
- atgriež `[setVal, unmount]`: aktīvās pārslēgšanas funkcija un tīrīšanas funkcija
