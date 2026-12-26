# Rastreamento e destaque de âncoras de rolagem

Um listener de rolagem leve e puramente em JS que calcula em tempo real o índice do título atualmente lido dentro da viewport ou de um contêiner de rolagem, acionando o destaque automático do índice na barra lateral; também oferece a ferramenta de escaneamento automático de títulos `spyScan`.

## Pontos-chave de integração

Receba os nós de título ordenados pela sequência de leitura e `onActive(index, el)`. No momento do vínculo, sincronize imediatamente o item atual; posteriormente, o callback só será acionado quando o item correspondente mudar. Após a reconstrução do corpo do texto, primeiro remova os ouvintes antigos e, em seguida, vincule novamente com a nova lista de títulos.

## Exemplos de uso

```js
import scrollSpy, { spyScan } from './ui/scrollSpy/_.js'

const heading_li = spyScan(article_el),
  un = scrollSpy(
    heading_li.map(([, , , el]) => el),
    (idx) => setActive(idx)
  )
```

## Parâmetros e exportações

- Exporta por padrão `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`: `target_li` é fixamente um array de elementos, escuta o evento de rolagem de `scroll_view` e, quando o índice do elemento correspondente muda, chama `onActive(idx, el)`. Retorna a função de limpeza `unmount()`.
- Exportação nomeada `spyScan(container, sel = 'h2[id], h3[id]')`: escaneia elementos de título com `id` dentro do contêiner, retornando `[[id, text, level, el], ...]`
