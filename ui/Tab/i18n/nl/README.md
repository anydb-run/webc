# Component voor het wisselen van tabbladen (ondersteunt optionele panelen en lokale persistentie)

Cross-platform tabbladcomponent die zowel pure navigatietabbladen als tabbladweergaven met inhoudspanelen ondersteunt.

## Gebruiksvoorbeeld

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

## Parameters en retourwaarden

- `dom`: het hostnode waaraan wordt gekoppeld
- `item_li`：configuratiearray voor labels `[[val, label, renderPanel?], ...]`, waarbij `label` een string of functie kan zijn
- `active_val`：waarde van het standaard geselecteerde item
- onChange(val): callback bij wijziging van het geselecteerde item
- store_key: optionele sleutelnaam voor persistente opslag in `localStorage`
- geeft `[setVal, unmount]` terug: functie voor handmatige schakeling en opruimfunctie
