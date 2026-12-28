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
