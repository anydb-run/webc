# VirtualList Lista virtual

Combine com `Scroll` para renderizar listas longas de acordo com a área visível, com suporte a quebras de linha e linhas em grade de altura igual. A demonstração inclui dez mil registros.

`VirtualList(view, list, estimate, render, grid = false)` retorna `{ init, reveal, unmount }`.

- `view` recebe `scrollView(inner)`; `list` é o elemento que contém as opções, geralmente o próprio `inner`.
- `estimate` é a altura estimada por linha, em pixels, sem incluir o espaçamento entre as linhas da grade. Para grades com várias colunas, passe `grid = true`.
- `render(start, end)` atualiza síncronamente os filhos diretos; o intervalo inclui o início, mas exclui o fim. Ao clicar, some `start` ao índice local.
- `init(count)` redefine a posição após alterações nos dados. Com até 32 itens, todos são renderizados diretamente.
- `reveal(index, block)` posiciona no item especificado. Por padrão, rola apenas a distância necessária; também é possível passar `'center'` para centralizar.
- `unmount()` remove os listeners e restaura o estilo do marcador de posição. Os filhos da lista são gerenciados pelo chamador.
