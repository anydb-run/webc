# Roteamento do cliente e troca de páginas

Inicialize o roteamento com as quatro funções obrigatórias. Após configurar os comportamentos opcionais, chame `mount(main)` para vincular o contêiner principal e começar a interceptar os links internos do site.

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## As quatro funções obrigatórias

- `routeParse(pathname, hash)` retorna `[lang, out, hash, canonicalPath?]`, correspondendo, respectivamente, ao idioma, identificador da página, âncora e caminho canônico.
- `pageLoad(lang, out, signal)` obtém os dados da página e retorna `[RT_OK, page_li, side_li?]`. Se a página não for encontrada, retorna `[RT_NOT_FOUND, page_li]`; em caso de falha de rede, retorna `[RT_NET_ERR, err]`.
- `viewLoad(page_li, is_nf, signal)` carrega o módulo de visualização, sendo `is_nf` um indicador de que se trata de uma página 404.
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)` monta a visualização e pode retornar a função de desmontagem da página atual.

## Comportamentos opcionais

- `setKeepScroll(['ui/index'])` especifica, por identificador de página, a lista de posições de rolagem a serem lembradas. Ao sair, a posição é salva com base no caminho e nos parâmetros de consulta; ao retornar por um link comum, a posição é restaurada imediatamente após a montagem da visualização. Links com âncora priorizam a localização do destino, mas os botões avançar e retroceder do navegador ainda restauram a posição do momento em que a página foi abandonada.
- `setSkip(prefix_li)` define os prefixos de caminho a serem ignorados. `setHashRoute(true)` é usado para roteamento por âncora offline. `setCache(false)` e `setPrefetch(false)` desativam, respectivamente, o cache de páginas e a pré-busca por hover.
- `setOnStart(fn)` executa `fn(url)` antes da requisição e pode retornar uma função que indica a interrupção do carregamento. `setInitialCleanup(fn)` fornece a lógica de desmontagem da página inicial.
- `setOnSwap(fn)` executa `fn(page_li, side_li, route_li, is_nf, signal)` antes da substituição da visualização. `setOnDone(fn)` executa `fn(url, canonicalPath, hash, is_nf)` após a conclusão. `setOnError(fn)` recebe `fn(url, err)`.

## Operações da página

`go(url, force?)` inicia a navegação. `curState()` lê a posição atual, e `cacheClear()` limpa o cache. Ao sair do aplicativo, chame `unmount()` para interromper as requisições em andamento, remover os ouvintes e desmontar a página atual.
