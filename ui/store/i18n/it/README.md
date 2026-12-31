# Lettura e scrittura di chiavi-valori persistenti in locale

Incapsulamento sicuro della lettura e scrittura di stringhe in `localStorage` del browser, compatibile con ambienti SSR o senza permessi di archiviazione.

## Punti chiave per l'integrazione

Passare una chiave di archiviazione non vuota e una stringa di valore. `storeRead(key)` restituisce una stringa vuota in assenza di record o quando l'archiviazione non è disponibile. Quando è necessario salvare dati strutturati, la parte chiamante sceglie il metodo di codifica. Componenti diversi devono utilizzare chiavi indipendenti per evitare di sovrascrivere le preferenze reciproche.

## Esempio di utilizzo

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## Interfacce esportate

- `storeRead(key)`: legge il valore stringa associato alla chiave; restituisce una stringa vuota in assenza di archiviazione o se il valore è nullo
- `storeWrite(key, val)`: scrive il valore stringa associato alla chiave; salta silenziosamente l'operazione se `key` è vuota o l'ambiente non lo supporta
