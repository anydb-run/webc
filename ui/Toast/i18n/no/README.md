# Stablede lette meldingsvarsler (støtter normal og feiltilstand)

Viser stablede meldingsfelt øverst til høyre på skjermen som kan lukkes manuelt eller forsvinne automatisk, kompatibel med Web og Lynx.

## Brukseksempel

```js
import { toast, toastErr } from './Toast/_.js'

toast('Endringene er lagret', 3)
toastErr('Nettverksforespørselen mislyktes')
```

## Parametere og eksport

- `toast(msg_or_render, timeout_s = 5, dom, cls)`: viser varselet og returnerer `close()`-funksjonen for lukking; når `timeout_s = 0` lukkes det ikke automatisk
- `toastErr(msg_or_render, timeout_s = 5, dom)`: viser et varsel med rød feilstil
- Standardeksport er det samme som `toast`
