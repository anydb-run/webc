# Sakaba-trukaketa osagaia (panel aukeragarriak eta lokal iraunkortasuna)

Plataforma-arte sakaba-barral osagaia; nabigazio puruko sakaba-trukaketa eta eduki-panelak dituen sakaba-bista onartzen ditu.

## Erabilera adibidea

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

## Parametroak eta itzulpen-balioak

- `dom`: hostu-nodoa muntatzeko
- `item_li`: sakaba-konfigurazio zerrenda `[[val, label, renderPanel?], ...]`; `label`-ek kate edo funtzioa onartzen du
- `active_val`: lehenetsitako elementu aukeratuaren balioa
- `onChange(val)`: elementu aukeratua aldatzean deitzen den itzulera-oina
- `store_key`: `localStorage`-eko iraunkortasun-gakoaren izena (aukeragarria)
- Itzultzen du `[setVal, unmount]`: aktiboki trukatzeko funtzioa eta garbiketa-funtzioa
