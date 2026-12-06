# Contenedor reactivo de valores minimalista y suscripciones derivadas

Contenedor de señales reactivas basado en funciones puras, sin dependencias, compatible con Web y Lynx. Proporciona contenedores de estado, cálculos derivados y vinculaciones de efectos secundarios.

## Ejemplo de uso

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## Interfaces exportadas

- `val(init)`: crea un valor reactivo y devuelve `[get, set, sub]`; si el valor no cambia, omite la notificación automáticamente mediante `Object.is`
- `calc(dep_li, fn)`: calcula un valor derivado a partir de la lista de señales de dependencias y devuelve `[get, unmount, sub]`
- `bind(src, fn)`: ejecuta el callback de inmediato y se suscribe a los cambios; devuelve una función para cancelar la suscripción
