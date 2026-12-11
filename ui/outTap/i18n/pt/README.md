# Monitoramento de cliques fora do elemento

Monitora eventos de clique na página e aciona um callback quando o elemento clicado não está dentro do nó raiz especificado, aplicável ao recolhimento de camadas flutuantes e menus suspensos.

## Exemplo de uso

```js
import { onOutTap } from './ui/outTap/_.js'

const un = onOutTap(menu_root, () => {
  closeMenu()
})
```

## Parâmetros e valores de retorno

- `root`: nó do contêiner de limite; cliques internos não acionam o callback
- `fn(event)`: função de callback acionada ao clicar fora da área
- Retorna uma função de limpeza para remover o monitoramento global de cliques
