# Selector desplegable nativo y ligero

Un control desplegable ligero que superpone un `select` nativo transparente sobre una etiqueta de acabado en vidrio neutro, compatible con la experiencia de menú emergente nativo en escritorio y móvil.

## Ejemplo de uso

```js
const [setVal, getVal, unmount] = Select(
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
- Retorna `[setVal, getVal, unmount]`: funciones para establecer el valor, obtenerlo y desmontar (limpieza)
