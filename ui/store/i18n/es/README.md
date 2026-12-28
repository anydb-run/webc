# Lectura y escritura de claves y valores persistentes localmente

Encapsula de forma segura la lectura y escritura de cadenas en el `localStorage` del navegador, con compatibilidad para SSR o entornos sin permisos de almacenamiento.

## Puntos clave de integración

Transmita una clave de almacenamiento no vacía y una cadena de valor. `storeRead(key)` devuelve una cadena vacía si no hay registro o si el almacenamiento no está disponible. Si se necesita guardar datos estructurados, el llamador elige el método de codificación. Cada componente debe usar claves independientes para evitar sobrescribir las preferencias de los demás.

## Ejemplos de uso

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## Interfaces exportadas

- `storeRead(key)`: Lee el valor de una clave de cadena; en entornos sin almacenamiento o si el valor es nulo, devuelve una cadena vacía.
- `storeWrite(key, val)`: Escribe un valor de cadena para una clave; si `key` está vacío o el entorno no lo admite, omite la operación silenciosamente.
