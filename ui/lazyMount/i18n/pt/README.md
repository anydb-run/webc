# Montagem assíncrona de módulos e carregador com nova tentativa

Exiba [Load](../Load/) imediatamente ao carregar; em caso de falha, mostre um botão de retentativa. Após a desinstalação, resultados tardios serão ignorados.

## Pontos-chave de integração

Os parâmetros obrigatórios são o hospedeiro e `loader(signal)`. O carregador retorna um módulo, cuja função padrão recebe o hospedeiro e pode retornar uma função de desinstalação. Após o carregamento bem-sucedido ou a exibição do botão de retentativa, a função opcional `onReady()` é executada. `errTextGet()` fornece o texto para a retentativa. Após chamar a função de desinstalação, módulos que chegarem tardiamente não serão mais montados.

## Exemplo de uso

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Falha ao carregar, clique para tentar novamente'
)
```

## Parâmetros e valor de retorno

- `host`: nó do contêiner de montagem
- `loader`: função de carregamento de módulo que retorna uma Promise `() => import(...)`, deve exportar por padrão `(dom) => unmount`
- `onReady`: callback opcional de conclusão (acionado após montagem bem-sucedida ou renderização do botão de nova tentativa)
- `errTextGet`: função opcional de leitura do texto de falha `() => string`
- Retorna a função de limpeza `unmount()`, que cancela carregamentos incompletos e desmonta subexibições já montadas

## Carregando módulos e dados simultaneamente

`lazyView(host, load, render, failed?, onReady?, target?)` exibe um estado de espera em um contêiner dedicado. Cada tentativa passa um novo `AbortSignal` para `load`. Em caso de sucesso, chama `render(result)`, que pode retornar uma função de limpeza. Para personalizar o botão de retentativa, passe `failed(button, host)`. `target` especifica o nó que indica o estado de ocupado.

Chame `lazyDialog(card, load, render, failed?)` no callback de renderização do [Box](../Box/) para focar imediatamente o pop-up e marcar `aria-busy`. Passe a função de limpeza retornada ao pop-up para cancelar a requisição ao fechá-lo.

```js
const close = Box((card) =>
  lazyDialog(
    card,
    (signal) => Promise.all([import('./detail.js'), readDetail(signal)]),
    ([{ default: detail }, data]) => detail(card, data)
  )
)
```

## Montagem sob demanda em conteúdo existente

`lazyCached(host, un_li, [load, peek], render)` usado em conjunto com [preload](../preload/). Quando já há cache, a renderização é síncrona; no primeiro carregamento, o progresso é exibido em um nó temporário. Após uma falha de carregamento, ao clicar para tentar novamente, a função de carregamento é invocada novamente. Coloque a função de limpeza da subview no mesmo `un_li`, para que sejam liberadas em conjunto ao sair da página. Quando não for necessário ler a cache de forma síncrona, pode-se usar diretamente `lazySlot(host, un_li, load, render)`.

## Carregamento paralelo

`lazyGroup(host, un_li, load_li, render)` invoca simultaneamente as funções de carregamento, compartilhando um único indicador de carregamento. Quando todos os resultados estiverem prontos, `render` recebe o array de resultados na ordem original. Se todas as funções de carregamento retornarem de forma síncrona, a renderização ocorre diretamente. Se algum item falhar, todo o grupo pode ser reexecutado; em conjunto com [loadCached](../preload/), é possível reutilizar resultados já obtidos com sucesso. Após a desmontagem, resultados tardios são ignorados.

`lazyCached` e `lazySlot` têm como valor padrão `true` para o último parâmetro opcional `progress`. Para conteúdos adicionais que não afetam a operação principal, é possível passar `false` para omitir o indicador de carregamento; em caso de falha, o botão de tentar novamente ainda será exibido.
