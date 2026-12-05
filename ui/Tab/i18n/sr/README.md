# Komponenta za prebacivanje kartica (podržava opcionalne panele i lokalno trajno čuvanje)

Višeplatformska komponenta trake sa karticama, podržava prebacivanje kartica koje služe isključivo za navigaciju, kao i prikaz kartica sa panelima sadržaja.

## Primer upotrebe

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

## Parametri i povratne vrednosti

- `dom`: domaćinski čvor za montiranje
- `item_li`: niz konfiguracija kartica `[[val, label, renderPanel?], ...]`, pri čemu `label` može biti niz znakova ili funkcija
- `active_val`: vrednost podrazumevano izabrane kartice
- `onChange(val)`: povratna funkcija pri promeni izabrane kartice
- `store_key`: opcionalni ključ za trajno čuvanje u `localStorage`
- Vraća `[setVal, unmount]`: funkciju za aktivno prebacivanje i funkciju za čišćenje
