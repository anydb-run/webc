# Determinación do estado de entrada do teclado e activación para accesibilidade

Proporciona a determinación de elementos de entrada editables e a vinculación á activación do teclado mediante Enter / Space, para o uso con botóns personalizados e atallos globais.

## Puntos clave de integración

Cando integres a activación mediante teclado nun control personalizado, usa `onKeyTap(el, fn)` para asociar as teclas Enter e Espazo; ao desanexalo, executa a función de desvinculación que devolve. Os botóns nativos xa teñen activación por teclado. Para os atallos da páxina, podes usar primeiro `isEditable(event.target)` para excluír os campos de entrada de texto.

## Exemplos de uso

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Interfaces exportadas

- `isEditable(el)`：determina se un nodo é `INPUT`, `TEXTAREA`, `SELECT` ou unha área editable
- `onKeyTap(el, fn)`：vincula a activación das teclas `Enter` e `Space` para nodos de botón non nativos e devolve a función de desvinculación

## Listas, cuadrículas e pestanas

- `verticalStep(event)` devolve `-1` ao premer a tecla superior e `1` ao premer a inferior.
- `horizontalStep(event, root?)` xestiona as teclas esquerda e dereita segundo a dirección de lectura. Por defecto, usa a dirección do documento; cando se pasa un contedor, determínaa segundo a dirección real da súa disposición.
- As dúas funcións só impiden o comportamento predeterminado das teclas da dirección correspondente. Para outras teclas, as teclas premidas durante a composición de texto co método de entrada e os eventos xa procesados, devolven `0`.
- `cycleIndex(index, delta, size)` alterna entre os extremos da lista segundo o paso `1` ou `-1`. Cando non hai ningún elemento seleccionado, comeza polo primeiro ou polo último; cando a lista está baleira, devolve `-1`.
