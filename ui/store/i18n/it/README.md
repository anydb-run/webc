# Lettura e scrittura di chiavi-valori persistenti in locale

Incapsulamento sicuro della lettura e scrittura di stringhe in `localStorage` del browser, compatibile con ambienti SSR o senza permessi di archiviazione.

## Esempio di utilizzo

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## Interfacce esportate

- `storeRead(key)`: legge il valore stringa associato alla chiave; restituisce una stringa vuota in assenza di archiviazione o se il valore è nullo
- `storeWrite(key, val)`: scrive il valore stringa associato alla chiave; salta silenziosamente l'operazione se `key` è vuota o l'ambiente non lo supporta
