# Side Painel de gaveta lateral

Componente de gaveta lateral deslizante com efeito de vidro, com rolagem virtual `ui/Scroll` integrada, fechamento por máscara, atalho de teclado Esc e gestos de deslize para fechamento em dispositivos móveis.

## Pontos-chave de integração

Passar o host e `render(body, close)` para criar a gaveta; chamar `open()` para exibi-la. `close()` oculta a gaveta mantendo o conteúdo, e o `onClose()` opcional é executado em seguida. Para remoção permanente, chame `unmount()`, que também executa a lógica de limpeza retornada pela função de renderização do conteúdo.

## Uso

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Conteúdo da gaveta'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Parâmetros

- `dom`: contêiner pai onde o nó da gaveta será montado
- `render(body, close)`: callback de renderização do conteúdo, pode retornar uma função de limpeza
- `side`: direção do deslizamento, com as opções `'left'` (padrão), `'right'`, `'top'` e `'bottom'`
- `onClose`: callback acionado ao fechar

Retorna `{ open, close, toggle, isOpen, body, sync, unmount }`.
