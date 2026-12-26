# Monitoramento de cliques fora do elemento

Monitora eventos de clique na página e aciona um callback quando o elemento clicado não está dentro do nó raiz especificado, aplicável ao recolhimento de camadas flutuantes e menus suspensos.

## Pontos-chave de integração

Transmita o nó raiz a ser protegido e `fn(event)`. Os cliques no nó raiz e em seus nós filhos serão ignorados. Ao fechar a camada, chame a função de desvinculação retornada; ao reabri-la, vincule-a novamente para evitar que camadas já ocultas continuem respondendo a cliques.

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
