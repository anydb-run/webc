# Escucha de clics fuera de un elemento

Escucha los eventos de clic en la página y activa un callback cuando el clic no se produce dentro del nodo raíz especificado. Resulta útil para cerrar capas flotantes y menús desplegables.

## Ejemplo de uso

```js
import { onOutTap } from './ui/outTap/_.js'

const un = onOutTap(menu_root, () => {
  closeMenu()
})
```

## Parámetros y valor de retorno

- `root`: nodo contenedor delimitante; los clics en su interior no activarán el callback.
- `fn(event)`: función de callback que se ejecuta al hacer clic fuera del área.
- Devuelve una función de limpieza para eliminar la escucha global de clics.
