# Staplad lättviktsmeddelanderad (stödjer vanligt och fel-läge)

Visar staplade meddelanderader i skärmens övre högra hörn som kan stängas manuellt eller försvinna automatiskt, kompatibla med både Web och Lynx.

## Användningsexempel

```js
import { toast, toastErr } from './Toast/_.js'

toast('Ändringar sparade', 3)
toastErr('Nätverksanrop misslyckades')
```

## Parametrar och export

- `toast(msg_or_render, timeout_s = 5, dom, cls)`: Visar meddelanderaden och returnerar en `close()`-funktion för stängning, vid `timeout_s = 0` stängs den inte automatiskt
- `toastErr(msg_or_render, timeout_s = 5, dom)`: Visar en meddelanderad med röd felstil
- Standardexporten är densamma som `toast`
