# Komponenta na prepínanie záložiek (so podporou voliteľných panelov a lokálneho trvalého uloženia)

Multiplatformová komponenta panela so záložkami, ktorá podporuje prepínanie záložiek určenej iba na navigáciu aj zobrazenie záložiek s obsahovými panelmi.

## Príklad použitia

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

## Parametre a návratové hodnoty

- `dom`: uzol, do ktorého sa komponenta namontuje
- `item_li`: pole konfigurácií záložiek `[[val, label, renderPanel?], ...]`, pričom `label` môže byť reťazec alebo funkcia
- `active_val`: hodnota predvolene vybranej položky
- `onChange(val)`: spätné volanie pri zmene vybranej položky
- `store_key`: voliteľný názov kľúča na trvalé uloženie v `localStorage`
- vracia `[setVal, unmount]`: funkciu na aktívne prepínanie a funkciu na vyčistenie
