# Selector desplegable de vidrio líquido

Control de selección desplegable flotante con efecto de vidrio esmerilado, personalizado mediante funciones puras. Admite la actualización dinámica del texto de las opciones en tiempo de ejecución, el cambio entre opciones con las teclas de dirección del teclado y el cierre al hacer clic fuera de él.

## Ejemplo de uso

```js
const { setVal, getVal, setOpts, unmount } = Select(
  host,
  [
    ['bun', 'bun'],
    ['npx', 'npx'],
    ['deno', 'deno']
  ],
  'bun',
  (val) => console.log(val)
)
```

## Parámetros y valores de retorno

- `dom`: nodo anfitrión de montaje
- `opt_li`: lista de tuplas de opciones `[[value, label, meta?], ...]`, `meta` es el texto auxiliar atenuado a la derecha, como el número de capítulos, utilizando dígitos de ancho fijo
- `val`: valor seleccionado por defecto
- los nodos de opción incluyen `data-val` (valor), `.OptTxt` (texto) y la opcional `.OptMeta` (texto auxiliar), para facilitar la rehidratación según el DOM tras clonarlos
- `onChange(val)`: función de devolución de llamada al cambiar la opción
- Devuelve `{ setVal, getVal, setOpts, unmount }`: establecimiento del valor, obtención del valor, actualización dinámica de opciones y función de desmontaje y limpieza
