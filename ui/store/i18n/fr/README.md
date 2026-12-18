# Lecture/écriture de paires clé-valeur persistantes en local

Encapsulation sécurisée de la lecture/écriture de chaînes dans le `localStorage` du navigateur, compatible avec le SSR ou les environnements sans autorisation de stockage.

## Exemples d'utilisation

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## Interfaces exportées

- `storeRead(key)` : lit la valeur de la clé sous forme de chaîne ; renvoie une chaîne vide en l'absence de stockage ou si la valeur est nulle
- `storeWrite(key, val)` : écrit la valeur de la clé sous forme de chaîne ; ignore silencieusement l'opération si `key` est vide ou si l'environnement n'est pas compatible
