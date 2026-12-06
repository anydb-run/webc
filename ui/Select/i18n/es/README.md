# Selector desplegable de vidrio líquido

Control de selección desplegable flotante con efecto de vidrio esmerilado, personalizado mediante funciones puras. Admite la actualización dinámica del texto de las opciones en tiempo de ejecución, el cambio entre opciones con las teclas de dirección del teclado y el cierre al hacer clic fuera de él.

## Ejemplo de uso

```js
const { setVal, getVal, setOpts, unmount } = Select(
  host,
  ['bun', 'npx', 'deno'],
  'bun',
  (val) => console.log(val)
)
```

## Parámetros y valores de retorno

- `dom`: nodo anfitrión de montaje
- `opt_li`: lista de opciones, compatible con un arreglo de cadenas o un arreglo bidimensional `[value, label]`
- `val`: valor seleccionado por defecto
- `onChange(val)`: función de devolución de llamada al cambiar la opción
- Devuelve `{ setVal, getVal, setOpts, unmount }`: establecimiento del valor, obtención del valor, actualización dinámica de opciones y función de desmontaje y limpieza
