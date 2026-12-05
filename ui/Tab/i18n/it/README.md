# Componente per il cambio di schede (con supporto a pannelli opzionali e persistenza locale)

Componente multipiattaforma per barra schede, supporta sia la commutazione di schede per sola navigazione sia una vista a schede con pannelli di contenuto.

## Esempio di utilizzo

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

## Parametri e valori restituiti

- `dom`: nodo host su cui eseguire il mount
- `item_li`: array di configurazione delle schede `[[val, label, renderPanel?], ...]`, dove `label` può essere una stringa o una funzione
- `active_val`: valore dell'elemento selezionato per impostazione predefinita
- `onChange(val)`: callback chiamata quando cambia l'elemento selezionato
- `store_key`: nome opzionale della chiave di persistenza in `localStorage`
- Restituisce `[setVal, unmount]`: funzione per il cambio attivo e funzione di pulizia
