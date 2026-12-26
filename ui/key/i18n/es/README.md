# Detección del estado de entrada por teclado y activación para accesibilidad

Proporciona la detección de elementos de entrada editables y la vinculación de activación por teclado con Enter / Space, para su uso en botones personalizados y atajos de teclado globales.

## Puntos clave de integración

Al integrar la activación por teclado en controles personalizados, use `onKeyTap(el, fn)` para asociar las teclas Enter y Espacio; al desinstalar, ejecute la función de desvinculación que se devuelve. Los botones nativos ya cuentan con este comportamiento. Para los atajos de teclado de la página, puede usar primero `isEditable(event.target)` para excluir los campos de texto.

## Ejemplos de uso

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Interfaces exportadas

- `isEditable(el)`: determina si un nodo es `INPUT`, `TEXTAREA`, `SELECT` o un área editable
- `onKeyTap(el, fn)`: vincula la activación por teclas `Enter` y `Space` a nodos que no son botones nativos y devuelve la función para desvincularlos

## Listas, cuadrículas y pestañas

- `verticalStep(event)` devuelve `-1` al presionar la tecla de flecha hacia arriba y `1` al presionar la de flecha hacia abajo.
- `horizontalStep(event, root?)` gestiona las teclas de flecha izquierda y derecha según la dirección de lectura. Por defecto utiliza la dirección del documento; si se pasa un contenedor, se basa en la dirección de diseño real de ese contenedor.
- Ambas funciones solo impiden el comportamiento predeterminado de las teclas de dirección correspondientes. Para otras teclas, las pulsaciones durante la composición con el método de entrada o los eventos ya procesados, devuelven `0`.
- `cycleIndex(index, delta, size)` recorre los extremos de la lista en pasos de `1` o `-1`. Si no hay una selección, comienza por el primer o último elemento; si la lista está vacía, devuelve `-1`.
