# Ascultarea click-urilor în afara elementului

Ascultă evenimentele de click din pagină și declanșează callback-ul atunci când ținta click-ului nu se află în interiorul nodului rădăcină specificat; util pentru închiderea ferestrelor flotante și a meniurilor derulante.

## Puncte cheie de integrare

Transmiteți nodul rădăcină care trebuie protejat și `fn(event)`. Clickurile din interiorul nodului rădăcină și al subnodurilor sale vor fi ignorate. Când stratul pop-up este închis, apelați funcția de dezlegare returnată; la redeschidere, legați-o din nou, pentru a evita ca un strat pop-up deja ascuns să continue să răspundă la clickuri.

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
