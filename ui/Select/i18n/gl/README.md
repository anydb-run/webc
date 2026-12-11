# Selector desplegable de vidro líquido

Control de selector desplegable flotante de vidro esmerilado, personalizado mediante función pura, que permite actualizar dinamicamente o texto das opcións en tempo de execución, cambiar entre opcións coas teclas de dirección do teclado e pechar o control cun clic externo.

## Exemplo de uso

```js
const { setVal, getVal, setOpts, unmount } = Select(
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
- Devolve `{ setVal, getVal, setOpts, unmount }`: funcións para establecer o valor, obter o valor, actualizar dinamicamente as opcións e desmontar e limpar recursos
