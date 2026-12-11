# Detección del estado de entrada por teclado y activación para accesibilidad

Proporciona la detección de elementos de entrada editables y la vinculación de activación por teclado con Enter / Space, para su uso en botones personalizados y atajos de teclado globales.

## Ejemplos de uso

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Interfaces exportadas

- `isEditable(el)`: determina si un nodo es `INPUT`, `TEXTAREA`, `SELECT` o un área editable
- `onKeyTap(el, fn)`: vincula la activación por teclas `Enter` y `Space` a nodos que no son botones nativos y devuelve la función para desvincularlos
