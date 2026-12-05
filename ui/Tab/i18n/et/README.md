# Sakkide lülituskomponent (valikuliste paneelide ja lokaalse püsimälu toetus)

Platformaülene sakiriba komponent, mis toetab puhtalt navigeerimisotstarbelist sakkide vahetamist ning sisupaneelidega sakkvaateid.

## Kasutusnäide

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

## Parameetrid ja tagastusväärtused

- `dom`：paigaldamise tugisõlm
- `item_li`：sakkide seadistuse massiiv `[[val, label, renderPanel?], ...]`, kus `label` toetab teksti või funktsiooni
- `active_val`：vaikimisi valitud elemendi väärtus
- `onChange(val)`：valitud elemendi muutumise tagasiside
- `store_key`：valikuline `localStorage` salvestusklahv
- Tagastab `[setVal, unmount]`：aktiivse lülitamise funktsioon ja puhastusfunktsioon
