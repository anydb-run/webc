# Komponenta za prebacivanje kartica (podržava opcionalne panele i lokalnu perzistenciju)

Višeplatformska komponenta trake s karticama koja podržava prebacivanje čisto navigacijskih kartica te prikaz kartica s panelima sadržaja.

## Primjer uporabe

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

## Parametri i povratne vrijednosti

- `dom`：čvor domaćina za montiranje
- `item_li`：niz konfiguracija kartica `[[val, label, renderPanel?], ...]`, pri čemu `label` može biti niz znakova ili funkcija
- `active_val`：vrijednost zadano odabrane stavke
- `onChange(val)`：povratna funkcija pri promjeni odabrane stavke
- `store_key`：opcionalno ime ključa perzistencije u `localStorage`
- Vraća `[setVal, unmount]`：funkcija za aktivno prebacivanje i funkcija za čišćenje
