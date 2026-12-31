# Lokal persistent nøkkel-verdi-lesing og -skriving

Sikker innkapsling av nettleserens `localStorage` for lesing og skriving av strenger, kompatibel med SSR eller miljøer uten lagringsrettigheter.

## Viktige punkter ved tilkobling

Overfør en ikke-tom lagringsnøkkel og verdistrang. `storeRead(key)` returnerer en tom streng dersom ingen post finnes eller lagringen ikke er tilgjengelig. Ved lagring av strukturerte data velger anropssiden kodingsmetoden. Ulike komponenter bruker hver sin egen nøkkel for å unngå å overskrive hverandres preferanser.

## Bruksempel

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## Eksporterte grensesnitt

- `storeRead(key)`: Leser nøkkel-verdi som streng; returnerer tom streng hvis det ikke finnes lagringsmiljø eller verdien er tom
- `storeWrite(key, val)`: Skriver nøkkel-verdi som streng; hopper stille over hvis `key` er tom eller miljøet ikke støtter det
