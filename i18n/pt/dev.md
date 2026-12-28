# Fluxo de desenvolvimento de componentes

Arquitetura de componentes reutilizáveis em quatro camadas e ciclo de desenvolvimento fechado.

## 1. Camadas e reuso de código compartilhado

- Camada de primitivas da plataforma [pkg/](../../pkg/): armazena o compilador, as primitivas de tempo de execução e as ferramentas de construção; não inclui temas visuais nem lógica de negócio
- Camada de utilitários em JS puro (`ui/<name>/`, nomenclatura em camelCase minúsculo, como [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [outTap](../../ui/outTap/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/)): armazena comportamentos e lógicas de utilitários em JS puro reutilizáveis entre componentes; não inclui `_.styl` nem `demo/`, podendo participar como módulo de primeira classe em `webc add` e na importação de ficheiro único via CDN; no site de demonstração é classificada por finalidade em categorias como «Scripts puros» ou «Requisições e roteamento»
- Camada de componentes de estilo básicos (classe `style`, em PascalCase): como [Lg](../../ui/Lg/) (tokens de design e material de vidro), [Bg](../../ui/Bg/) (fundo de tela contínuo), [Btn](../../ui/Btn/) (sistema unificado de botões), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); o `_.js` não possui nenhuma exportação em JS, servindo apenas para importar, como efeito colateral, seu próprio `_.styl` e os componentes de estilo básicos
- Camada de componentes de interação e conteúdo (classe `ui`, nomenclatura PascalCase): reutiliza componentes de estilos base e módulos de ferramentas em JS puro; exporta interface de montagem com funções puras e retorna um manipulável de desmontagem ou um conjunto de controles (em tuplas com múltiplos manipuláveis, `unmount` fica por último; com 4 ou mais itens, retorna um objeto nomeado)
- Camada de montagem do site de demonstração [site/](../../site/): mantém a configuração de página [site.nt](../../site/site.nt), o esqueleto Pug e o script de entrada; interações genéricas, primitivas e tipografia são totalmente transferidas para `ui/` ou `pkg/`
- Layout de demonstração partilhado [ui/_demo/](../../ui/_demo/): o diretório com prefixo `_` destina-se a que os `demo/` dos componentes reutilizem funções de geração de dados de exemplo e estilos de layout comuns (como `.DemoRow`, `.DemoCol`, `.DemoMsg`); o processo de compilação e distribuição ignora automaticamente os diretórios com prefixo de sublinhado

## 2. Scaffolding e planejamento de diretórios

- Antes de criar um novo, verifique os componentes existentes em [ui/](../../ui/) e o [índice de componentes](./README.md#内置组件); priorize o reuso ou a extensão de capacidades base reutilizáveis.
- Primeiro, registre o nome em [grupo de componentes](../../site/compGroup.js). Na raiz do repositório, execute `bun new motionCurve` para criar um componente de script puro em lowerCamelCase. O scaffold gera apenas `_.js` e `i18n/zh/README.md`. Substitua a função de exemplo e valide separadamente a importação isolada e o chamador real. Consulte [ease](../../ui/ease/) e [textSegment](../../ui/textSegment/) como referência.
- Componentes com estilos e demonstração usam UpperCamelCase; execute o comando a seguir para gerar o diretório completo.

```sh
bun new Alert
```

- Convenções de estrutura de diretórios:
  - `ui/<Comp>/_.js`: entrada principal do componente
  - `ui/<Comp>/_.styl`: estilos do componente
  - `ui/<Comp>/demo/`: entrada de preview independente e termos de demonstração em `demo/i18n/zh/_.nt` (`dl`/`pub` e `add` ignoram automaticamente)
  - `ui/<Comp>/i18n/zh/_.nt`: termos em chinês do componente (apenas textos usados pelo próprio componente)
  - `ui/<Comp>/i18n/zh/README.md`: documentação descritiva do componente em chinês
  - `ui/<Comp>/svg/`: ícones SVG de uso próprio do componente (criados sob demanda)

## 3. Escrita da lógica do componente (`ui/<Comp>/_.js`)

- Antes do desenvolvimento, leia as [Convenções de código JS](../../skill/js.md) (funções puras sem `class`, arrow functions, declarações `const` unificadas, variáveis de lista com sufixo `_li`, comentários em inglês).
- Nós, consultas e limpeza são todos importados de forma unificada de [dom](../../ui/dom/) (primitivos de `../dom/_.js`):
  - Contêineres e etiquetas: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Operações e consultas: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Eventos e desinstalação: `$on`, `$esc`, `$root`, `$un` (agrega múltiplas funções de desinstalação e garante limpeza idempotente), `$unPush` (coleta apenas handlers opcionais de desinstalação do tipo função)
- É proibido chamar `document.createElement` diretamente; ao limpar ou substituir nós filhos de listas dinâmicas, use `$rm` ou `$clear`, não dependa de `.textContent = ''`, garantindo comportamento consistente entre navegador e ambiente de teste headless.
- É proibido que os componentes façam requisições de negócio diretamente. As interfaces obrigatórias são passadas por posição a `init(load, submit)`; os callbacks da mesma funcionalidade opcional são passados por posição, todos de uma vez, a `setXxx(a, b, c)`, com registro e desregistro do grupo inteiro. Os exemplos usam dados locais; os sites em produção injetam os callbacks de requisição autonomamente. Consulte o exemplo completo na [Guia de Desenvolvimento de Componentes](../../skill/webc.md).
- Os componentes que aceitam listas ou etiquetas externas devem suportar um carregador `(lang) => ...` ou fornecer manipuladores de atualização in situ como `init(title, item_li)`; o estado independente é atualizado através de `setActive`, garantindo que a mudança de idioma sincronize as alterações sem recarregar a página e preserve o estado de interação do utilizador (consulte [Especificações de internacionalização e documentação](./i18n.md) para mais detalhes).
- Dependências entre componentes são importadas diretamente por caminho relativo (por exemplo, `import '../Btn/_.js'` ou `import scrollHide from '../scrollHide/_.js'`); [dl.js](../../pkg/cli/src/cmd/dl.js) e `webc add` resolvem automaticamente dependências transitivas.

## 4. Escrita de estilos e ícones (`ui/<Comp>/_.styl`)

- Siga as [Convenções de estilo e design contínuo](./styl.md); priorize o reuso de tokens de variáveis do `Lg` e dos nomes de classe `Btn`/`Badge`; `@import` entre componentes é proibido.

## 5. Escrita de demonstração independente e documentação

- Convenções de demonstração em [Guia de demonstração e depuração](./demo.md); convenções de termos e README em [Convenções de internacionalização e documentação](./i18n.md).

## 6. Testes e aceitação visual

1. Adicione os testes unitários dos novos componentes em [ui.component.test.js](../../test/ui.component.test.js); sempre que houver acréscimos ou remoções no diretório `ui/` ou alterações em dependências entre componentes, atualize simultaneamente [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) e [cli.test.js](../../test/cli.test.js).
2. Execute `bun test` para verificar o comportamento dos componentes, o build em duas etapas (`dl` -> `pub`), a instalação de dependências via `add` e a construção do site de demonstração.
3. Execute `bun dev <Comp>` e `bun dev`, abra `http://127.0.0.1:3000` no navegador e verifique a versão desktop (`1280x800`) e a versão mobile (`390x844`).

## 7. Revisão e tradução multilíngue

- Revise código duplicado e conflitos de nomes de classes com base nas [Convenções de código JS](../../skill/js.md) e nas [Diretrizes de estilo e design sem costura](./styl.md).
- Após confirmar a versão final dos documentos e do glossário em chinês, execute `bun run tran` para gerar e sincronizar as demais versões de idioma.
