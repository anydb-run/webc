# Selector desplegable de vidro líquido

Control de selector desplegable flotante de vidro esmerilado, personalizado mediante función pura, que permite actualizar dinamicamente o texto das opcións en tempo de execución, cambiar entre opcións coas teclas de dirección do teclado e pechar o control cun clic externo.

## Puntos clave de integración

Un elemento represéntase con `[value, label, meta?]`. Cando o usuario fai unha selección, actícase `onChange(value)`. Cando o programa chama a `setVal(value)`, a actualización é silenciosa por defeito; cando se precisa unha notificación síncrona, pásase `setVal(value, true)`. `init(opt_li, val?)` actualiza de forma síncrona as opcións e o valor seleccionado; se se omite o valor, mantense a selección sempre que sexa válida; case contrario, selecciónase o primeiro elemento. Ao desmontar, chámase a `unmount()`.

## Exemplo de uso

```js
const { init, setVal, getVal, unmount } = Select(host, onChange)
init([
  ['bun', 'bun'],
  ['npx', 'npx'],
  ['deno', 'deno']
], 'bun')
```

## Parámetros e valores de retorno

- `dom`: nodo anfitrión no que se monta
- `opt_li`: lista de tuplas de opción `[[value, label, meta?], ...]`, onde `meta` é o texto auxiliar debilitado á dereita, como o número de capítulos, con cifras de ancho fixo
- `val`: valor seleccionado por defecto
- os nós de opción levan `data-val` (valor), `.OptTxt` (texto) e a opcional `.OptMeta` (texto auxiliar), para poder rehidralos segundo o DOM tras clonalos
- `onChange(val)`: función de retorno ao cambiar a opción
- `Select(dom, onChange?)` devolve `{ init, setVal, getVal, unmount }`. `getVal()` le o valor actual; `init` non activa `onChange`.
