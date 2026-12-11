# Ascultarea click-urilor în afara elementului

Ascultă evenimentele de click din pagină și declanșează callback-ul atunci când ținta click-ului nu se află în interiorul nodului rădăcină specificat; util pentru închiderea ferestrelor flotante și a meniurilor derulante.

## Exemplu de utilizare

```js
import { onOutTap } from './ui/outTap/_.js'

const un = onOutTap(menu_root, () => {
  closeMenu()
})
```

## Parametri și valoare returnată

- `root`: nodul container care delimitează zona; click-urile din interior nu declanșează callback-ul
- `fn(event)`: funcția de callback declanșată la click în afara zonei
- Returnează o funcție de curățare pentru eliminarea ascultătorului global de click
