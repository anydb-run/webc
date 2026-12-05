# Komponent til skift mellem faner (understøtter valgfri paneler og lokal persistens)

Plattformuafhængig fanebjælkekomponent, der understøtter både rene navigationstabs og faneudsigt med indholdspaneler.

## Brugseksempel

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

## Parametre og returværdier

- `dom`: Værtnoden, som komponenten knyttes til
- `item_li`: Konfigurationsarray for faner `[[val, label, renderPanel?], ...]`, hvor `label` kan være en streng eller en funktion
- `active_val`: Værdien for den valgte fane som standard
- `onChange(val)`: Callback, der udløses, når den valgte fane ændres
- `store_key`: Valgfrit nøgle navn til persistens i `localStorage`
- Returnerer `[setVal, unmount]`: Funktion til aktivt at skifte fane samt oprydningsfunktion
