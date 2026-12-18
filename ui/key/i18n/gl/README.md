# Determinación do estado de entrada do teclado e activación para accesibilidade

Proporciona a determinación de elementos de entrada editables e a vinculación á activación do teclado mediante Enter / Space, para o uso con botóns personalizados e atallos globais.

## Exemplos de uso

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Interfaces exportadas

- `isEditable(el)`：determina se un nodo é `INPUT`, `TEXTAREA`, `SELECT` ou unha área editable
- `onKeyTap(el, fn)`：vincula a activación das teclas `Enter` e `Space` para nodos de botón non nativos e devolve a función de desvinculación
