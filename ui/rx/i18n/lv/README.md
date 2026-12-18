# Minimālistisks responsīvu vērtību konteiners un atvasināta abonēšana

Atkarību neizmantojot, tīri funkcionāls responsīvu signālu konteiners, kas nodrošina stāvokļa konteinerus, atvasinātus aprēķinus un blakusefektu piesaisti.

## Lietošanas piemēri

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## Eksportējamā saskarne

- `hook(replay = false)`：izveido uz `Set` balstītu modulāru abonēšanas sīklielgabalu `[on, emit]`; aktivizējot `replay`, turpmākie abonenti nekavējoties saņem pēdējās izraisīšanas parametrus
- `val(init)`: izveido responsīvu vērtību un atgriež `[get, set, sub]`; ja vērtība nemainās, paziņojums tiek automātiski izlaists, izmantojot `Object.is`
- `calc(dep_li, fn)`: atvasina aprēķināto vērtību no atkarīgo signālu saraksta, atgriež `[get, unmount, sub]`
- `bind(src, fn)`: nekavējoties vienu reizi izpilda atgriezenisko saiti un abonē izmaiņas, atgriežot abonēšanas pārtraukšanas funkciju
