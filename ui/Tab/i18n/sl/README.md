# Preklopnik zavihkov (podpira izbirne plošče in lokalno trajno shranjevanje)

Multiplatformna komponenta zavihkov; podpira preklapljanje čistih navigacijskih zavihkov ter pogledov zavihkov s ploščami vsebine.

## Primer uporabe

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

## Parametri in povratne vrednosti

- `dom`: gostjevo vozlišče za priklop
- `item_li`: polje konfiguracije zavihkov `[[val, label, renderPanel?], ...]`, kjer `label` podpira niz ali funkcijo
- `active_val`: privzeta vrednost izbrane postavke
- `onChange(val)`: povratni klic ob spremembi izbrane postavke
- `store_key`: izbirno ime ključa za trajno shranjevanje v `localStorage`
- Povrne `[setVal, unmount]`: funkcija za samostojni preklop in funkcija za čiščenje
