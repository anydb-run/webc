# webc

Sistema de componentes funcionais sem framework e cadeia de ferramentas de construção que abrange a Web e o Lynx.

Cada componente é armazenado em um diretório independente com código-fonte, estilos, termos multilíngues e ponto de entrada de pré-visualização; na fase de construção, suporta a geração de produtos ESM nativos sem dependências do npm, que podem ser baixados e modificados diretamente ou importados online via URL com `import`.

Com base no [oxc-parser](https://www.npmjs.com/package/oxc-parser), reescreve em tempo de compilação as chamadas `$i18n` para acesso a pacotes de idioma por índice posicional; ao trocar o idioma, o texto da interface é atualizado in place, sem necessidade de recarregar a página.

Durante o desenvolvimento, os termos são carregados sob demanda por componente e suportam atualização a quente; pacotes publicados de forma independente carregam sob demanda o idioma correspondente por componente; na construção do site completo, os termos são mesclados por idioma em arquivos com hash de conteúdo, que podem ser opcionalmente enviados para armazenamento de objetos ou gravados em um diretório local.

## Guia de desenvolvimento

- [Fluxo de desenvolvimento de componentes](./dev.md): arquitetura de reutilização em quatro camadas, criação com scaffold, escrita de lógica e fluxo de aceitação
- [Estilos e especificações de design sem emendas](./styl.md): sistema base `Lg`/`Bg`/`Btn`, prevenção de conflitos de nomes de classe e especificações de vidro líquido
- [Guia de escrita e depuração de demonstrações](./demo.md): pré-visualização sem backend, hot reload e checklist de aceitação no navegador
- [Especificações de internacionalização em tempo de compilação e documentação](./i18n.md): formato de entradas, macro `$i18n`, atualização reativa de fontes de dados dinâmicas e tradução
- [Guia de depuração multiplataforma Lynx](./lynx.md): mapeamento de primitivas entre as duas plataformas, tratamento automático de compatibilidade CSS, hot reload via SSE e pré-visualização em desktop/dispositivo real

## Instalação

Instalação global da ferramenta de linha de comando (exige a instalação prévia de [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

Ao desenvolver no código-fonte deste repositório, após instalar as dependências, você pode executar rapidamente via scripts:

```sh
bun i
bun dev
bun test
```

## Utilização

Criar componentes, iniciar a pré-visualização do site de demonstração, compilar pacotes de componentes independentes em duas etapas e baixá-los no projeto consumidor:

```sh
# Criar novo esqueleto de componente
webc new Alert

# Inicia a pré-visualização do site de exibição de todos os componentes (acesse http://127.0.0.1:3000 no navegador)
webc dev

# Inicia a depuração isolada de um único componente (acesse http://127.0.0.1:3000 no navegador)
webc dev Copy

# Inicia o fluxo de build e depuração em tempo real para Web + Lynx nas duas plataformas
webc dev Copy --lynx

# Abre simultaneamente a janela do Lynxtron no desktop e ativa o hot reload
webc dev Copy --desktop

# Compila e pré-visualiza localmente um site de exibição estático independente
webc site --preview

# Primeiro passo: construir um componente baixável, legível e sem dependências do npm em dist/dl
webc dl

# Segundo passo: construir a partir de dist/dl um pacote de duas camadas com referência de URL online e publicação no npm em dist/pub
webc pub

# Baixar o componente e suas dependências do CDN ou de um diretório local, sem npm, para src/ui (sem alterar o package.json)
webc add Copy Toast -o src/ui

# Construir os recursos de produção do site inteiro e os pacotes de idioma com hash de conteúdo
webc build --target all
```

Também é possível importar diretamente no navegador ou no código front-end, por meio da URL online, os artefatos construídos no segundo passo:

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
```

## Pré-visualização e depuração do Lynx

Após executar `webc dev <nome-do-componente> --lynx`, o terminal inicia simultaneamente o serviço de desenvolvimento Web e o serviço de bundle do Lynx:

- `http://127.0.0.1:3000` é a página de pré-visualização Web desse componente; ela pode ser aberta diretamente no navegador para comparar estilos e interações.
- `http://127.0.0.1:3001/main.lynx.bundle` é um artefato binário exclusivo do mecanismo de renderização nativo do Lynx; o acesso por um navegador comum fará o download direto do arquivo, sendo necessário carregá-lo em um contêiner Lynx para pré-visualização:
  - Lynxtron no desktop (com suporte a atualização automática pelo canal SSE `/_webc_reload`; a entrada do host está em [main.js](../../desktop/lynxtron/main.js)):
    - No primeiro uso, instale primeiro as dependências do host desktop: `cd desktop/lynxtron && bun i @lynx-js/lynxtron`
    - Depois, basta executar `webc dev Copy --desktop` (ou, dentro do repositório, `bun dev Copy --desktop`) para abrir automaticamente a janela do desktop
    - Caso o serviço `--lynx` já esteja em execução, também é possível iniciá-lo e conectá-lo manualmente: `WEBC_LYNX_URL=http://127.0.0.1:3001/main.lynx.bundle desktop/lynxtron/node_modules/.bin/lynxtron desktop/lynxtron`
  - Lynx Explorer em celular ou emulador: abra o endereço da rede local impresso junto no terminal `http://<IP-da-rede-local>:3001/main.lynx.bundle` (em dispositivo real não é possível usar `127.0.0.1`), ou gere um QR code a partir do endereço da rede local para pré-visualizar ao escanear.
- Ao compilar para o destino `lynx`, a toolchain carrega dinamicamente o adaptador conforme o destino, expande automaticamente a forma abreviada `inset` em posicionamento dos quatro lados e remove propriedades `-webkit-*` não suportadas pelo Lynx, propriedades de aprimoramento progressivo da Web e seletores `:focus-within` / `::-webkit-*`, gerando pacotes sem avisos; para detalhes, consulte [Guia de depuração multiplataforma Lynx](./lynx.md).

## Estrutura de Pacotes

- [@webc.site/cli](../../pkg/cli/): ferramenta de linha de comando, integra scaffold, depuração, tradução, build em duas etapas, download zero de npm e fluxo de empacotamento do site completo
- [@webc.site/compile](../../pkg/compile/): compilador de árvore sintática abstrata `$i18n`, scanner de dependências de importação e validador de compilação de pacotes de idioma `.nt`
- [@webc.site/i18n](../../pkg/i18n/): gerenciamento de estado multilíngue, barramento global entre instâncias, broadcast entre abas e carregador em tempo de execução para as duas plataformas
- [@webc.site/rsbuild](../../pkg/rsbuild/): plugin do [Rsbuild](https://rsbuild.dev/) que unifica as configurações de build para Web e [Lynx](https://lynxjs.org/), carregamento dinâmico de adaptadores por destino, processador de compatibilidade CSS do Lynx e middleware do site de exibição
- [@webc.site/web](../../pkg/web/): primitivas de nós do navegador baseadas em `classList`, `<button>` nativo, `AbortController` e escuta passiva, área de transferência e barra de rolagem virtual
- [@webc.site/lynx](../../pkg/lynx/): primitivas de nós alinhadas entre as duas plataformas com base na Lynx Element PAPI (incluindo mapeamento de classes de estado entre as duas plataformas) e ponte de duas threads entre principal e background

## Diretório de componentes

- `ui/<nome-do-módulo>/`: todos os módulos de primeira classe que podem ser referenciados e baixados de forma independente ficam dispostos de forma plana em [ui/](../../ui/):
  - Ferramentas JavaScript puras (nomeadas em lowerCamelCase, como [key](../../ui/key/), [outTap](../../ui/outTap/), [route](../../ui/route/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [store](../../ui/store/)): contêm apenas `_.js` e `i18n/<idioma>/README.md`, sem `_.styl` e `demo/`; a forma de instalação e a documentação podem ser vistas diretamente no site de exibição
  - Estilos base (`Lg`, `Bg`, `Btn`): `_.js` importa apenas o próprio `_.styl` e os estilos base dos quais depende, sem depender de `@webc.site/web`
  - Componentes de interação e tipografia (nomeados em UpperCamelCase): incluem `_.js`, `_.styl`, `i18n/<idioma>/README.md` e `demo/`, e exportam uma interface de montagem como função pura `(dom, ...args) => unmount`
  - Entradas de chave-valor planas de camada única, com suporte a interpolação de templates [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
  - `demo/`: entrada de pré-visualização independente, ignorada automaticamente ao compilar um pacote de download independente; módulos JavaScript puros não fornecem demonstração
- `site/`: camada de montagem do site de exibição de componentes, veja [site/](../../site/); mantém apenas rotas, busca de dados de `/ls` e `/doc` e o esqueleto das páginas, com todas as interações e estados genéricos reutilizados de `ui/`

## Componentes integrados

### Estilos base

- [Bg](../../ui/Bg/): fundo de canvas em seda suave e sem emendas
- [Btn](../../ui/Btn/): sistema unificado de botões em vidro líquido
- [Lg](../../ui/Lg/): material base e tokens de design em vidro líquido

### Componentes de interação

- [Back](../../ui/Back/): botão de voltar circular em vidro fosco
- [Box](../../ui/Box/): caixa modal (com suporte a máscara, botão de fechar e fechamento com Esc)
- [Card](../../ui/Card/): cards e listas em vidro fosco sem emendas
- [Copy](../../ui/Copy/): componente de botão de ícone para copiar com um clique (com dica em balão e restauração automática)
- [I18n](../../ui/I18n/): botão de troca de idioma e popup de seleção com rolagem virtual
- [Nav](../../ui/Nav/): barra de navegação fixa no topo, transparente e flutuante
- [Pop](../../ui/Pop/): componente leve de dica em balão flutuante com estilo de vidro
- [Scroll](../../ui/Scroll/): contêiner leve de barra de rolagem virtual sobreposta para as duas plataformas
- [Search](../../ui/Search/): componente de busca em paleta de comandos global (com suporte a atualização sem recarregar ao trocar de idioma)
- [Select](../../ui/Select/): seletor suspenso em vidro líquido (com suporte a atualização dinâmica das opções)
- [Tab](../../ui/Tab/): componente de alternância de abas (com suporte a cantos côncavos sem emendas e persistência)
- [Toast](../../ui/Toast/): barras leves de notificação empilhadas (com suporte a estados normal e de erro)

### Tipografia de conteúdo

- [Code](../../ui/Code/): contêiner claro de exibição de código com cópia em um clique
- [H1](../../ui/H1/): cabeçalho centralizado com gradiente metálico
- [Md](../../ui/Md/): componente leve e seguro de renderização de Markdown
- [O](../../ui/O/): subtítulo de seção com anel azul

### Ferramentas JavaScript puras

- [key](../../ui/key/): detecção de estado de entrada via teclado e acionamento acessível
- [outTap](../../ui/outTap/): escuta de cliques fora do elemento
- [route](../../ui/route/): roteamento SPA leve com History API
- [rx](../../ui/rx/): contêiner minimalista de valores reativos e assinaturas derivadas
- [scrollHide](../../ui/scrollHide/): oculta ao rolar para baixo e mostra ao rolar para cima
- [store](../../ui/store/): leitura e gravação de chave-valor com persistência local

## Testes e validação

Executar `bun test` na raiz do repositório executa a suíte completa de testes, cobrindo:

- reescrita em tempo de compilação de `$i18n`, escaneamento de dependências e validação de `.nt`
- runtime headless de componentes para Web e Lynx nas duas plataformas (incluindo troca de idioma entre threads e persistência de classes de estado)
- gate de empacotamento sem avisos de `main.lynx.bundle` do Lynx para todos os componentes de `ui/`
- build de distribuição em duas etapas (`dl` -> `pub` -> `add`), fluxo da CLI e build do site de exibição estático independente

## Configuração de tradução

Ao executar `webc tran` ou passar `--tran` no comando de build, os termos e documentos `.nt` são traduzidos por meio do [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Exemplo de [i18n.nt](../../i18n.nt) na raiz do repositório:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: caractere curinga para o diretório a ser escaneado e traduzido
- do: código da linguagem de origem
- `to`: lista de códigos de idiomas de destino; se omitido, traduz-se para todos os idiomas de destino integrados na ferramenta

Para descrições das interfaces de cada subpacote e a lista completa de parâmetros da linha de comando, consulte a [documentação da CLI](../../pkg/cli/i18n/zh/README.md).
