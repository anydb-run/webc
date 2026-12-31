# Selector desplegable de vidrio líquido

Control de selección desplegable flotante con efecto de vidrio esmerilado, personalizado mediante funciones puras. Admite la actualización dinámica del texto de las opciones en tiempo de ejecución, el cambio entre opciones con las teclas de dirección del teclado y el cierre al hacer clic fuera de él.

## Puntos clave de integración

Se representa cada elemento como `[value, label, meta?]`. Tras la selección del usuario se dispara `onChange(value)`. La llamada `setVal(value)` actualiza de forma silenciosa por defecto; si se requiere notificación sincrónica, se pasa `setVal(value, true)`. `init(opt_li, val?)` actualiza de forma síncrona las opciones y el valor seleccionado; si se omite el valor, se conserva la selección vigente; en caso contrario, se selecciona el primer elemento. Al desmontar, se llama a `unmount()`.

## Ejemplo de uso

```js
const { init, setVal, getVal, unmount } = Select(host, onChange)
init([
  ['bun', 'bun'],
  ['npx', 'npx'],
  ['deno', 'deno']
], 'bun')
```

## Parámetros y valores de retorno

- `dom`: nodo anfitrión de montaje
- `opt_li`: lista de tuplas de opciones `[[value, label, meta?], ...]`, `meta` es el texto auxiliar atenuado a la derecha, como el número de capítulos, utilizando dígitos de ancho fijo
- `val`: valor seleccionado por defecto
- los nodos de opción incluyen `data-val` (valor), `.OptTxt` (texto) y la opcional `.OptMeta` (texto auxiliar), para facilitar la rehidratación según el DOM tras clonarlos
- `onChange(val)`: función de devolución de llamada al cambiar la opción
- `Select(dom, onChange?)` devuelve `{ init, setVal, getVal, unmount }`. `getVal()` lee el valor actual; `init` no dispara `onChange`.
