# Detecção do estado de entrada do teclado e acionamento de acessibilidade

Fornece detecção de elementos de entrada editáveis e vinculação de ativação por Enter / Space, para uso em botões personalizados e atalhos globais.

## Exemplos de uso

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Interfaces exportadas

- `isEditable(el)`: verifica se o nó é um `INPUT`, `TEXTAREA`, `SELECT` ou uma área editável
- `onKeyTap(el, fn)`: vincula a ativação pelas teclas `Enter` e `Space` a nós que não são botões nativos e retorna a função de desvinculação
