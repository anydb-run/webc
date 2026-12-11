# Montagem assíncrona de módulos e carregador com nova tentativa

Ferramenta de montagem assíncrona em sandbox com JS puro que, durante a montagem, exibe automaticamente a animação de carregamento [Load](../Load/) em CSS puro, além de lidar com a cancelamento de condições de corrida em `import()` dinâmicos, captura de erros e renderização de botões de nova tentativa ao clicar; na desmontagem, libera automaticamente o ciclo de vida dos submódulos.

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
