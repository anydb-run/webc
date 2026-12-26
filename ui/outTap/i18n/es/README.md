# Escucha de clics fuera de un elemento

Escucha los eventos de clic en la página y activa un callback cuando el clic no se produce dentro del nodo raíz especificado. Resulta útil para cerrar capas flotantes y menús desplegables.

## Puntos clave de la integración

Pase el nodo raíz que necesita proteger y `fn(event)`. Los clics dentro del nodo raíz y sus nodos hijos se ignorarán. Al cerrar el panel emergente, llame a la función de desvinculación devuelta; al volver a abrirlo, vuelva a vincularla para evitar que un panel ya oculto siga respondiendo a los clics.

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
