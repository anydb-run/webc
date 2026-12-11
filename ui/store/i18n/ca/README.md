# Lectura i escriptura de clau-valor persistents localment

Encapsulació segura de la lectura i escriptura de cadenes a `localStorage` del navegador, compatible amb entorns SSR o sense permisos d'emmagatzematge.

## Exemples d'ús

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## Interfícies exportades

- `storeRead(key)`: Llegeix el valor de cadena associat a una clau; en absència d'emmagatzematge o si el valor és buit, retorna una cadena buida
- `storeWrite(key, val)`: Escriu el valor de cadena associat a una clau; si `key` és buit o l'entorn no ho admet, s'omet silenciosament
