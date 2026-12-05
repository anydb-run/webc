# Stapelbar, letvægtsmeddelelsesbjælke (understøtter normal- og fejltilstand)

Vis meddelelsesbjælker stablet øverst til højre på skærmen; de kan lukkes manuelt eller forsvinde automatisk og er kompatible med både Web og Lynx.

## Eksempel på brug

```js
import { toast, toastErr } from './Toast/_.js'

toast('Ændringerne er gemt', 3)
toastErr('Netværksanmodning mislykkedes')
```

## Parametre og eksport

- Viser en toast-meddelelse og returnerer `close()`-lukningsfunktionen; når `timeout_s = 0`, lukkes den ikke automatisk
- Viser en toast med rødt fejludseende
- Standardeksporten er identisk med `toast`
