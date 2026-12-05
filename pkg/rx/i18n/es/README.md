# @webc.site/rx

Biblioteca ligera de primitivas reactivas orientada a componentes funcionales, basada en retornos de array en lugar de instancias de clase.

Proporciona un contenedor de estado mutable `val`, valores derivados multi-fuente `calc` y unión de efectos secundarios `bind`; el paquete completo son solo 30 líneas y no tiene dependencias externas.

## Uso

Demostración extraída de [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rx/examples/basic.js):

```js
import { bind, calc, val } from '@webc.site/rx'

// Crea un valor reactivo [función de lectura, función de escritura, función de suscripción] y un valor derivado por cálculo
const [count, countSet, countSub] = val(1),
  [doubled, stopCalc, doubledSub] = calc(
    [[count, countSet, countSub]],
    (n) => n * 2
  ),
  unBind = bind([doubled, stopCalc, doubledSub], (v) =>
    console.log('doubled:', v)
  )

// Actualiza el estado de origen, se dispara automáticamente el recálculo de derivados y los callbacks de unión
countSet(3)

// Limpia las uniones de efectos secundarios y las escuchas de derivados
unBind()
stopCalc()
```

## Interfaz

### val

`val(init)` crea un contenedor de estado y devuelve la terna `[get, set, sub]`:

- `get()`: lee el valor de estado actual
- `set(next)`: deduplica mediante comparación con `Object.is`; cuando el valor cambia, notifica a todos los suscriptores y devuelve el nuevo valor
- `sub(fn)`: registra el callback de cambio `fn(cur)` y devuelve una función de desuscripción `() => boolean`

### calc

`calc(dep_li, fn)` deriva un valor reactivo de solo lectura a partir de un array de fuentes de dependencias y devuelve la terna `[get, stop, sub]`:

- `dep_li`: lista de estados de dependencias; cada elemento es una fuente reactiva en formato `[get, ..., sub]`
- `fn(...values)`: función pura que recibe los valores actuales de cada dependencia y calcula el resultado derivado
- `stop()`: cancela de forma definitiva la suscripción a todas las dependencias aguas arriba; puede llamarse al desmontar un componente

### bind

`bind(src, fn)` llama inmediatamente una vez a `fn(src[0]())` con el valor actual y luego se suscribe a los cambios posteriores.

Devuelve una función de desuscripción que se compone directamente con el flujo de limpieza `unmount()` del componente.
