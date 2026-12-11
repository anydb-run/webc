# Lesing og skriving av lokale, varige nøkkel-verdi-par

Sikkert innpakka lesing og skriving av strengar i nettlesaren sin `localStorage`, med kompatibilitet for SSR eller miljø utan lagringstillating.

## Bruksempel

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## Eksporterte grensesnitt

- `storeRead(key)`: Leser ein strengverdi for ein nøkkel; ved mangelande lagringsmiljø eller tom verdi blir ei tom streng returnert
- `storeWrite(key, val)`: Skriv ein strengverdi for ein nøkkel; dersom `key` er tom eller miljøet ikkje støttar det, blir operasjonen stille hoppa over
