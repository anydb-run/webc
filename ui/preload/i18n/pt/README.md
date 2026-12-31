# Pré-carregamento do módulo preload

`preload(loader)` retorna `[load, peek]`. O carregamento só inicia na primeira chamada de `load()`; chamadas simultâneas do mesmo módulo compartilham a mesma Promise. Em caso de falha, a próxima chamada reinicia o carregamento. `peek()` retorna de forma síncrona o módulo já carregado; se o carregamento ainda não estiver concluído, retorna `undefined`.

`onIntent(button, load)` pré-carrega ao entrar com o ponteiro, ao pressionar ou ao receber foco pelo teclado, retornando a função de cancelamento da escuta. Recomenda-se pré-carregar apenas o módulo e solicitar os dados de negócio somente após o clique do usuário, usando `lazyView` ou `lazyDialog` para exibir o estado de espera e a opção de nova tentativa.

## Parâmetros e exportações

- `loadCached(loader)` retorna uma função de carregamento. A primeira chamada e as chamadas simultâneas compartilham a mesma Promise; após o sucesso, o valor em cache é retornado de forma síncrona, e em caso de falha, é possível tentar novamente. Adequado para cenários que exigem a montagem síncrona de componentes já carregados.
- `loadOnce(loader)` retorna apenas a função de carregamento, sendo adequada para botões e janelas que não precisam ler o resultado de forma síncrona. Chamadas simultâneas compartilham a mesma Promise; em caso de falha, é possível tentar novamente.
- `preload(loader)`: `loader()` retorna uma Promise ou um resultado de importação de módulo aguardável. `load()` retorna a Promise de carregamento compartilhada; em caso de falha, o cache é limpo para a próxima tentativa, e `peek()` retorna o módulo já concluído.
- `onIntent(el, load)`: escuta os eventos `pointerenter`, `pointerdown` e `focus` de `el` e chama `load()`, retornando a função de cancelamento da escuta. Erros de carregamento durante a ativação do evento são ignorados; no carregamento efetivo, ainda é possível chamar `load()` novamente para tratar o erro.
