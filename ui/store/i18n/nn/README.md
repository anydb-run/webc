# Lesing og skriving av lokale, varige nøkkel-verdi-par

Sikkert innpakka lesing og skriving av strengar i nettlesaren sin `localStorage`, med kompatibilitet for SSR eller miljø utan lagringstillating.

## Viktige punkt ved integrering

Overfør ein ikkje-tom lagringsnøkkel og ein verdistring. `storeRead(key)` returnerer ein tom streng dersom det ikkje finst nokon post, eller dersom lagringa er utilgjengeleg. Når strukturerte data skal lagrast, vel kalleren kodingsmåten. Ulike komponentar bør bruke eigne nøklar for å unngå at preferansane blir overskrivne.

## Bruksempel

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## Eksporterte grensesnitt

- `storeRead(key)`: Leser ein strengverdi for ein nøkkel; ved mangelande lagringsmiljø eller tom verdi blir ei tom streng returnert
- `storeWrite(key, val)`: Skriv ein strengverdi for ein nøkkel; dersom `key` er tom eller miljøet ikkje støttar det, blir operasjonen stille hoppa over
