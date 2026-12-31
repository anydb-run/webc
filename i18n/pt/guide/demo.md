# Guia de escrita e depuração de demonstrações

Cada componente possui uma pré-visualização autocontida em `ui/<Comp>/demo/`, sem dependências de cadeia de back-end e com adaptação multilíngue, facilitando a depuração independente e a aceitação automatizada no navegador.

## 1. Normas de escrita de demonstrações (`ui/<Comp>/demo/`)

- O arquivo de entrada `demo/_.js` exporta a função pura `(dom) => unmount`; na desmontagem, utilize `$unRoot(wrap, [...])` para limpar o componente, a assinatura de `i18n` e os nós de DOM.
- O texto da demonstração deve ser escrito em `demo/i18n/zh/_.nt` e atualizado in place via `$i18n` (é proibido codificar strings de linguagem natural; também não é permitido reutilizar o `_.nt` do próprio componente quando `demo/i18n/` não existir).
- Para a tipografia de contêineres genéricos, dê prioridade à reutilização de [ui/_demo](../../../ui/_demo/_.js) (como `DemoRow`, `DemoCol`, `DemoMsg`); estilos específicos da demonstração do componente devem ser escritos em `demo/_.styl`, sendo proibido inserir espaçamentos, fundos ou molduras destinados à exibição no `_.styl` do próprio componente.
- Não é permitido escrever `@import '../_.styl'` nem `@import` entre componentes em `demo/_.styl`; o componente a ser demonstrado e os componentes de dependência devem ser importados via `import` em JS.
- Utilize dados simulados para exibir estados centrais e interações típicas, evitando elementos redundantes ou repetidos:
  - Não repita o nome do componente, longas descrições nem botões de alternância de idioma ("chinês / inglês") no demo
  - A barra superior do site de exibição já integra [I18n](../../../ui/I18n/); ao depurar um único componente com `bun dev <Comp>`, o [dev.js](../../../pkg/cli/src/cmd/dev.js) monta automaticamente o seletor global de idioma no canto superior direito
  - Componentes de modal (como [Box](../../../ui/Box/)) devem ser ativados pelo clique em um botão; não devem abrir automaticamente na montagem, ocultando toda a página

## 2. Comandos de depuração local

- Iniciar a pré-visualização do site de exibição de toda a base (o índice é reconstruído e a atualização a quente é aplicada automaticamente ao adicionar ou modificar componentes e termos em `ui/`):

```sh
bun dev
```

- Iniciar a pré-visualização isolada de um único componente (com suporte a HMR e atualização a quente de termos):

```sh
bun dev Copy
```

- Acesse uniformemente `http://127.0.0.1:3000` no navegador (use `127.0.0.1` em vez de `localhost`).

## 3. Checklist de aceitação no navegador

- Verifique que o console e as requisições de rede não apresentam erros 4xx/5xx nem exceções de script.
- Sendo a barra de rolagem horizontal em desktop (`1280x800`) nem em mobile (`390x844`).
- Ao alternar entre idiomas (ex.: chinês / inglês / japonês / árabe RTL), títulos da demonstração, botões e textos de status são atualizados in place de forma síncrona.
- Abas, seleções em dropdown, abertura e fechamento de modais (Esc/overlay), feedback de cópia, filtro de busca e navegação por teclado devem funcionar corretamente.
- Listas de cards, campos de entrada, caixas de código e botões de ícone mantêm alinhamento das bordas, sem compressão ou quebra indevida de texto.
