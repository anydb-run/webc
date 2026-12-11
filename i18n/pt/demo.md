# Guia de Criação e Depuração de Demonstrações

Cada componente possui uma pré-visualização autônoma e autocontida em `ui/<Comp>/demo/`, sem dependências de backend e com adaptação multilíngue, facilitando a depuração independente e a aceite automatizado por navegador.

## 1. Normas de Criação de Demonstrações (`ui/<Comp>/demo/`)

- O arquivo de entrada `demo/_.js` exporta a função pura `(dom) => unmount`; na desmontagem, usa `$un([...], () => $rm(dom, wrap))` para limpar o componente, a assinatura de `i18n` e os nós de DOM.
- Os textos da demonstração ficam em `demo/i18n/zh/_.nt` e são atualizados in place via `$i18n` (é proibido codificar strings de linguagem natural de forma hardcoded; também não é permitido reutilizar o `_.nt` do corpo do componente quando não há `demo/i18n/`).
- Para a tipografia de contêineres genéricos, priorize a reutilização de [ui/_demo](../../ui/_demo/_.js) (ex.: `DemoRow`, `DemoCol`, `DemoMsg`); os estilos exclusivos da demonstração do componente ficam em `demo/_.styl`; é proibido injetar espaçamento, fundo ou moldura de exibição no `_.styl` próprio do componente.
- É proibido escrever `@import '../_.styl'` ou `@import` entre componentes em `demo/_.styl`; o componente em demonstração e seus dependências são importados via `import` em JS.
- Use dados simulados para exibir estados centrais e interações típicas, evitando elementos redundantes:
  - Não repetir no demo o nome do componente, descrições longas ou botões de alternância de idioma «Chinês / English»
  - A barra superior do site de demonstração já integra [I18n](../../ui/I18n/); ao depurar um único componente com `bun dev <Comp>`, o [dev.js](../../pkg/cli/src/cmd/dev.js) monta automaticamente um seletor global de idioma no canto superior direito
  - Componentes de modal (como [Box](../../ui/Box/)) são ativados por clique em botão; não devem abrir automaticamente na montagem, cobrindo a página inteira

## 2. Comandos de Depuração Local

- Iniciar a pré-visualização do site de demonstração da biblioteca completa (reconstrução automática de índice e hot reload ao adicionar ou alterar componentes e entradas em `ui/`):

```sh
bun dev
```

- Iniciar a pré-visualização isolada de um componente (com suporte a HMR e atualização em tempo real de entradas):

```sh
bun dev Copy
```

- Acesse sempre pelo navegador `http://127.0.0.1:3000` (use `127.0.0.1` em vez de `localhost`).

## 3. Lista de Verificação de Aceite no Navegador

- Verificar que a console e os pedidos de rede não apresentam erros 4xx/5xx nem exceções de script.
- Não há barra de rolagem horizontal transbordando em desktop (`1280x800`) nem em mobile (`390x844`).
- Ao alternar entre idiomas (p. ex., chinês / inglês / japonês / árabe RTL), títulos da demonstração, botões e textos de estado atualizam in place de forma síncrona.
- Abas, menus suspensos, abertura de modais e fechamento por Esc/camada de overlay, feedback de cópia, busca com filtro e navegação por teclado são todos acionáveis normalmente.
- Listas de cartões, campos de entrada, blocos de código e botões de ícone têm bordas alinhadas, sem quebra de texto por compressão.
