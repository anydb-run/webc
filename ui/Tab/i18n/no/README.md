# Komponent for å bytte mellom faner (støtter valgfrie paneler og lokal persistens)

Plattformuavhengig komponent for fanefelt som støtter både rene navigasjonsfaner og fanevisninger med innholdspaneler.

## Brukseksempel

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

## Parametere og returverdier

- `dom`: Vertsnoden som komponenten festes til
- `item_li`: Konfigurasjonsarray for faner `[[val, label, renderPanel?], ...]`, der `label` kan være en streng eller en funksjon
- `active_val`: Verdien til elementet som er valgt som standard
- `onChange(val)`: Callback som utløses når valgt fane endres
- `store_key`: Valgfritt nøkkelnavn for persistens i `localStorage`
- Returnerer `[setVal, unmount]`: Funksjon for å bytte fane manuelt og oppryddingsfunksjon
