# Stabelbar lettvarselelinje (støttar normal- og feiltilstand)

Vis meldingsfane som blir stablet øvst til høgre på skjermen, kan stengast manuelt eller forsvinne automatisk, og er kompatibel med Web og Lynx.

## Bruksempel

```js
import { toast, toastErr } from './Toast/_.js'

toast('Endringane er lagra', 3)
toastErr('Nettforespurnaden mislykka')
```

## Parameterar og eksport

- `toast(msg_or_render, timeout_s = 5, dom, cls)`：viser ei varslingslinje og returnerer ein `close()`-funksjon for å lukke; ved `timeout_s = 0` lukkar ho ikkje automatisk
- `toastErr(msg_or_render, timeout_s = 5, dom)`：viser ei varslingslinje med raud feilstil
- Standardutporteringa er den same som `toast`
