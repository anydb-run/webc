# Skirtukų perjungimo komponentas (su pasirinktinėmis panelėmis ir vietiniu išsaugojimu)

Kelių platformų skirtukų juostos komponentas, palaikantis naršymo skirtukų perjungimą ir skirtukų rodinį su turinio skydeliais.

## Naudojimo pavyzdys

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

## Parametrai ir grąžinamosios reikšmės

- pririnkti priimančiąją mazgą
- `item_li`：žymų konfigūracijos masyvas `[[val, label, renderPanel?], ...]`, kuriame `label` gali būti eilutė arba funkcija
- `active_val`：numatytasis pasirinktas elementas
- onChange(val): pasirinkto elemento pasikeitimo grįžtamasis skambutis
- `store_key`: pasirenkamas `localStorage` išsaugojimo rakto pavadinimas
- Grąžina `[setVal, unmount]`: aktyvaus perjungimo funkciją ir valymo funkciją
