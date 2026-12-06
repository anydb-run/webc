# Selector despregable nativo lixeiro

Control despregable lixeiro que superpón unha etiqueta con textura de vidro neutra sobre un `select` nativo transparente, mantendo a experiencia de despregamento nativa tanto en escritorio como en móbiles.

## Exemplo de uso

```js
const [setVal, getVal, unmount] = Select(
  host,
  ['bun', 'npx', 'deno'],
  'bun',
  (val) => console.log(val)
)
```

## Parámetros e valores de retorno

- `dom`: nodo anfitrión no que se monta
- `opt_li`: lista de opcións; admite un array de cadeas ou un array bidimensional `[value, label]`
- `val`: valor seleccionado por defecto
- `onChange(val)`: función de retorno ao cambiar a opción
- Devolve `[setVal, getVal, unmount]`: funcións para establecer o valor, obter o valor e desmontar e limpar
