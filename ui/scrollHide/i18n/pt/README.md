# Ocultar ao rolar para baixo, exibir ao rolar para cima

Ouve a direção do contêiner de rolagem e, com limiar de debounce, aciona o estado de recolhimento ou exibição da barra de navegação ou da barra de ferramentas flutuante.

## Exemplo de uso

```js
import scrollHide from './ui/scrollHide/_.js'

const un = scrollHide(scroll_view, (hide) => {
  nav.classList.toggle('Hide', hide)
})
```

## Parâmetros e valores de retorno

- `scroll_view`: elemento do contêiner de rolagem a ser monitorado
- `onChange(hide)`: callback de mudança de estado; ao ocultar por rolagem para baixo, passa `true`; ao exibir por rolagem para cima, passa `false`
- `offset = 48`: limiar de segurança superior; enquanto a distância de rolagem não ultrapassar este valor, mantém a exibição
- `delta = 6`: limiar de passo do debounce; filtra pequenas oscilações para evitar piscações frequentes
- Retorna a função de limpeza `unmount()`, usada para desvincular o monitoramento de rolagem
