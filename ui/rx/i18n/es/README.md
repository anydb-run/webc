# Contenedor reactivo de valores minimalista y suscripciones derivadas

Contenedor de señales reactivas sin dependencias y de funciones puras, que ofrece contenedores de estado, cálculos derivados y vinculación de efectos secundarios.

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

- `hook(replay = false)` devuelve `[on, emit]`. Si el mismo callback se suscribe repetidamente, solo se registra una vez. Al activar `replay`, los nuevos suscriptores reciben de inmediato los parámetros de la última activación
- `val(init)`: crea un valor reactivo y devuelve `[get, set, sub]`; si el valor no cambia, omite la notificación automáticamente mediante `Object.is`
- `calc(dep_li, fn)`: calcula un valor derivado a partir de la lista de señales de dependencias y devuelve `[get, unmount, sub]`
- `bind(src, fn)`: ejecuta el callback de inmediato y se suscribe a los cambios; devuelve una función para cancelar la suscripción

## Registro y cancelación de callbacks opcionales

`setter(apply)` crea una función de registro para una opción o para un grupo de callbacks que se reemplazan conjuntamente. Por ejemplo: `let onError` y `const setOnError = setter((fn) => (onError = fn))`. Al llamar a `setOnError(fn)` se devuelve la función de cancelación del registro actual. Si se establece repetidamente la misma función, la función de cancelación anterior no elimina la nueva. `setOnError(null)` vacía el callback. En un registro con múltiples parámetros, `apply` los recibe en su orden original y, al cancelar, se elimina todo el grupo.

## Opciones para llamadas únicas

`optionsNew(define, defaults)` crea opciones independientes para cada llamada. `define(update)` devuelve un conjunto de métodos de configuración con nombre; `update` actualiza la instancia actual y la devuelve. Para ver su uso, consulta [Renderizado Markdown](https://webc.site/zh/ui/markdown).

## Transmisión entre pestañas

```js
import { bc } from './ui/rx/_.js'

const [post, on, close] = bc('my-app:updates')
const un = on((data) => console.log(data))
post(1)
un()
close()
```

`bc(name)` utiliza el `BroadcastChannel` nativo del navegador. `post(data)` envía mensajes a otras instancias del canal con el mismo nombre y el mismo origen. Esta instancia no recibe los mensajes que ella misma envía. `on(fn)` devuelve una función de desvinculación y `close()` cierra el canal.
