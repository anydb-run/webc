# Fluxo de desenvolvimento de componentes

Arquitetura de componentes reutilizáveis em quatro camadas e ciclo fechado de desenvolvimento.

## 1. Estratificação e reutilização de código comum

- Camada de primitivas da plataforma [pkg/](../../../pkg/): armazena o compilador, primitivas de tempo de execução e ferramentas de construção; não inclui temas visuais nem lógica de negócio
- Camada de utilitários em JS puro (`ui/<name>/`, em camelCase, como [dom](../../../ui/dom/), [key](../../../ui/key/), [lazyMount](../../../ui/lazyMount/), [link](../../../ui/link/), [outTap](../../../ui/outTap/), [router](../../../ui/router/), [rx](../../../ui/rx/), [scrollHide](../../../ui/scrollHide/), [scrollSpy](../../../ui/scrollSpy/), [store](../../../ui/store/)): armazena comportamentos e lógicas de utilitários em JS puro reutilizáveis entre componentes; não inclui `_.styl` nem `demo/`, podendo ser usada como módulo de primeira classe em `webc add` ou importada como arquivo único via CDN. No site de demonstração, é classificada conforme o uso em categorias como "Scripts puros" ou "Requisições e roteamento"
- Camada de componentes de estilo básico (classe `style`, em PascalCase): como [Lg](../../../ui/Lg/) (tokens de design e material de vidro), [Bg](../../../ui/Bg/) (fundo de tela contínuo), [Btn](../../../ui/Btn/) (sistema unificado de botões), [Badge](../../../ui/Badge/), [DocGrid](../../../ui/DocGrid/), [Load](../../../ui/Load/); `_.js` não exporta nenhum JS, apenas realiza a importação colateral de seu próprio `_.styl` e dos componentes de estilo básico
- Camada de componentes de interação e conteúdo (classe `ui`, em PascalCase): reutiliza componentes de estilo básico e módulos de utilitários em JS puro, exportando interfaces de montagem de funções puras que retornam um manipulador de desmontagem ou um conjunto de controles (em tuplas com múltiplos manipuladores, `unmount` fica por último; com 4 ou mais itens, retorna um objeto com nomes explícitos)
- Camada de montagem do site de demonstração [site/](../../../site/): mantém a configuração de página [site.nt](../../../site/site.nt), a estrutura Pug e os scripts de entrada; todas as interações genéricas, primitivas e layouts são alocados em `ui/` ou `pkg/`
- Layouts compartilhados para demonstração [ui/_demo/](../../../ui/_demo/): diretórios com prefixo `_` são usados para funções de geração de dados de exemplo reutilizáveis em `demo/` dos componentes e estilos de layout comuns (como `.DemoRow`, `.DemoCol`, `.DemoMsg`); o processo de compilação e distribuição ignora automaticamente diretórios com prefixo de sublinhado

## 2. Estrutura de scaffolding e planejamento de diretórios

- Antes de criar um novo componente, consulte os componentes já existentes em [ui/](../../../ui/) e a [Consulta rápida de componentes](../../../skill/ls.md); priorize a reutilização ou extensão das capacidades básicas já disponíveis.
- O scaffolding atualiza automaticamente o [agrupamento de componentes](../../../site/compGroup.js). Utilitários em camelCase são incluídos em `cat_js`, e componentes em PascalCase, em `cat_ui`; também é possível especificar um grupo existente com `--cat`. Execute `bun new motionCurve` no diretório raiz do repositório para criar um componente de script puro em camelCase. O scaffolding gera apenas `_.js` e `i18n/zh/README.md`. Substitua as funções de exemplo e verifique tanto a importação independente quanto a chamada real. Consulte [ease](../../../ui/ease/) e [textSegment](../../../ui/textSegment/) como referência.
- Componentes com estilos e demonstração devem usar PascalCase. Execute o comando abaixo para gerar a estrutura completa de diretórios.

```sh
bun new Alert
```

- Convenção da estrutura de diretórios:
  - `ui/<Comp>/_.js`: entrada principal do componente
  - `ui/<Comp>/_.styl`: estilo do componente
  - `ui/<Comp>/demo/`: entrada de visualização independente e entradas de demonstração em `demo/i18n/zh/_.nt` (ignoradas automaticamente por `dl`/`pub` e `add`)
  - `ui/<Comp>/i18n/zh/_.nt`: entradas em chinês do componente (contêm apenas o texto usado pelo próprio componente)
  - `ui/<Comp>/i18n/zh/README.md`: documentação em chinês do componente
  - `ui/<Comp>/svg/`: ícones SVG próprios do componente (criar conforme necessário)

## 3. Escrita da lógica do componente (`ui/<Comp>/_.js`)

- Antes de desenvolver, leia as [Diretrizes de código JS](../../../skill/js.md) (funções puras sem `class`, funções de seta, agrupamento de declarações `const`, variáveis de lista terminadas em `_li` e comentários em inglês).
- Importe uniformemente as primitivas para nós, consultas e limpeza a partir de [dom](../../../ui/dom/) (`../dom/_.js`):
  - Contêineres e tags: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Operações e consultas: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Eventos e desmontagem: `$on`, `$esc`, `$root`, `$un` (agrega múltiplas funções de desmontagem e garante limpeza idempotente), `$unPush` (coleta apenas manipuladores de desmontagem do tipo função)
- É proibido chamar diretamente `document.createElement`; ao limpar ou substituir subnós de listas dinâmicas, use `$rm` ou `$clear`; não dependa de `.textContent = ''`, para garantir comportamento consistente no navegador e em ambientes de teste headless.
- É proibido que componentes façam requisições de negócio diretamente. Interfaces necessárias devem ser passadas por posição para `init(load, submit)`; callbacks para a mesma funcionalidade opcional devem ser passados de uma vez por posição para `setXxx(a, b, c)`, registrando e desregistrando o conjunto completo. A demonstração fornece dados locais; o site de produção injeta seus próprios callbacks de requisição. Veja o [Guia de desenvolvimento de componentes](../../../skill/webc.md) para um exemplo completo.
- Componentes que aceitam listas ou tags externas devem suportar um carregador do tipo `(lang) => ...` ou fornecer manipuladores de atualização no local, como `init(title, item_li)`. O estado independente deve ser atualizado por meio de `setActive`, garantindo que a troca de idioma ocorra sem recarregar a página, sincronizando as alterações e preservando o estado de interação do usuário (consulte [Especificações de multilíngue e documentação](./i18n.md) para mais detalhes).
- Dependências entre componentes devem ser importadas diretamente por meio de caminhos relativos (por exemplo, `import '../Btn/_.js'` ou `import scrollHide from '../scrollHide/_.js'`). O [dl.js](../../../pkg/cli/src/cmd/dl.js) e o `webc add` resolvem automaticamente as dependências transitivas.

## 4. Escrever estilos e ícones (`ui/<Comp>/_.styl`)

- Siga as [Especificações de estilo e design contínuo](./styl.md), priorizando a reutilização dos tokens de variáveis `Lg` e das classes `Btn`/`Badge`. É proibido o uso de `@import` entre componentes.

## 5. Escrever demonstração e documentação independentes

- As especificações de demonstração estão descritas no [Guia de demonstração e depuração](./demo.md). As especificações de entradas e README estão descritas em [Especificações de multilíngue e documentação](./i18n.md).

## 6. Testes e validação visual

1. Adicione testes unitários para o novo componente em [ui.component.test.js](../../../test/ui.component.test.js). Quando houver adições, exclusões ou alterações de dependências entre componentes no diretório `ui/`, atualize simultaneamente [site.test.js](../../../test/site.test.js), [dist.test.js](../../../test/dist.test.js) e [cli.test.js](../../../test/cli.test.js).
2. Execute `bun test` para verificar o comportamento dos componentes, a construção em duas etapas (`dl` -> `pub`), a instalação de dependências com `add` e a construção do site de demonstração.
3. Execute `bun dev <Comp>` e `bun dev`, abra `http://127.0.0.1:3000` no navegador e verifique as versões para desktop (`1280x800`) e mobile (`390x844`).

## 7. Revisão e tradução para múltiplos idiomas

- Revise o código duplicado e os conflitos de nomes de classe em conformidade com as [Especificações de código JS](../../../skill/js.md) e as [Especificações de estilo e design contínuo](./styl.md).
- Após confirmar a versão final da documentação e das entradas em chinês, execute `bun run tran` para gerar simultaneamente as versões nos demais idiomas.
