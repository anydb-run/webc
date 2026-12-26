# webc

Minimalist, framework-free functional web component system and build toolchain.

Cada componente é armazenado em um diretório independente contendo código-fonte, estilos, entradas multilíngue e ponto de entrada para pré-visualização; a etapa de compilação suporta a saída de artefatos ESM nativos com zero dependências npm, diretamente baixáveis para modificação ou importáveis via URL online `import`.

Baseado no [oxc-parser](https://www.npmjs.com/package/oxc-parser) para reescrever chamadas de `$i18n` em tempo de compilação; em desenvolvimento, busca termos por chave; em produção, busca por índice de array; ao alternar idioma, atualiza o texto da interface no local sem recarregar a página.

Em desenvolvimento, as entradas são carregadas sob demanda por componente com suporte a hot-reload; pacotes publicados independentes e demonstrações de componentes carregam preguiçosamente, por componente, o pacote de idioma correspondente; o conteúdo principal do site é consolidado por idioma em arquivos com hash de conteúdo, com upload opcional para armazenamento de objetos ou gravação em diretório local.

## Guia de desenvolvimento

- [Fluxo de desenvolvimento de componentes](./dev.md): arquitetura de reutilização em quatro camadas, criação de scaffolding, elaboração de lógica e processo de aceitação
- [Normas de estilo e design sem emendas](./styl.md): sistema básico `Lg`/`Bg`/`Btn`, prevenção de conflitos de nomes de classe e especificação de vidro líquido
- [Guia de elaboração e depuração de demonstrações](./demo.md): pré-visualização sem backend, multilíngue sob demanda, atualização em tempo real e lista de verificação no navegador
- [Multilíngue em tempo de compilação e normas de documentação](./i18n.md): formato de entradas, macro `$i18n`, atualização reativa de fontes de dados dinâmicas e tradução

## Instalação

Instalação global da ferramenta de linha de comando (requer instalação prévia do [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

Ao desenvolver na árvore de código-fonte deste repositório, após instalar as dependências, é possível executar rapidamente via scripts:

```sh
bun i
bun dev
bun test
```

## Uso

Criar um componente, iniciar a pré-visualização do site de demonstração, compilar em duas etapas o pacote de componente independente e baixá-lo no projeto consumidor:

```sh
# Criar scaffold de novo componente
webc new Alert

# Iniciar pré-visualização do site de demonstração de todos os componentes (acessar http://127.0.0.1:3000 no navegador)
webc dev

# Iniciar depuração isolada de um único componente (acessar http://127.0.0.1:3000 no navegador)
webc dev Copy

# Compilar e pré-visualizar localmente o site de demonstração estático independente (HTML + Islands + pacotes de idioma com carregamento preguiçoso para demonstrações)
webc site --preview

# Etapa 1: compilar componentes legíveis, com zero dependências npm, para download em dist/dl
webc dl

# Etapa 2: compilar a partir de dist/dl um pacote em duas camadas para referência por URL online e publicação no npm em dist/pub
webc pub

# Baixar componentes e suas dependências do CDN ou de um diretório local sem npm para ext/webc (sem alterar package.json)
webc add Copy Toast
```

Também é possível importar diretamente no navegador ou no código front-end, por meio de uma URL online, o artefato da segunda etapa de build (componentes de estilo puro são importados apenas por efeito colateral):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

## Estrutura dos pacotes

- [@webc.site/3d](../../pkg/3d/): compactador de shaders WGSL, carregador do Rspack e ferramenta de referência de validação WebGPU, consulte a [documentação das ferramentas 3D](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): ferramenta de linha de comando, integrando scaffolding, depuração, tradução, compilação em duas etapas, download sem npm e empacotamento de site estático
- [@webc.site/compile](../../pkg/compile/): compilador de AST para `$i18n`, escaneador de dependências de importação e validador de compilação de pacotes de idioma `.nt`
- [@webc.site/pugc](../../pkg/pugc/): Compilador de templates Pug, gera funções de renderização HTML para o servidor e módulos de DOM incremental para o navegador
- [@webc.site/rsbuild](../../pkg/rsbuild/): plugin do [Rsbuild](https://rsbuild.dev/) com validação Stylus, gerador de bootstrap público e transformação de compilação de `$i18n`
- [@webc.site/site](../../pkg/site/): motor de sites estáticos e subpacotes de demonstração baseado em Pug e Markdown, consulte [interface de construção de sites](../../pkg/site/i18n/zh/README.md)

## Diretório de componentes

- `ui/<nome_do_módulo>/`: todos os módulos de primeira classe, referenciáveis e baixáveis independentemente, são dispostos em estrutura plana sob [ui/](../../ui/):
  - Utilitários puros em JS (nominação camelCase, como [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/), etc.): por padrão contêm apenas `_.js` e `i18n/<idioma>/README.md` (módulos que exigem interação, como `dom`, podem incluir `demo/`), sem `_.styl`
  - Componentes de estilo básicos (classe `style`, nomenclatura PascalCase): contêm apenas `_.styl` e um ponto de entrada de efeitos colaterais `_.js` sem nenhuma exportação de JS (importa o próprio estilo e os estilos básicos dependentes), referenciado diretamente via `import 'https://.../Load.js'`
  - Componentes de interação e layout (classe `ui`, nomenclatura PascalCase): incluem `_.js`, `_.styl`, `i18n/<idioma>/README.md` e `demo/`, exportando uma interface de montagem de funções puras
  - `i18n/<idioma>/_.nt`: entradas chave-valor em estrutura plana de um único nível, com suporte a interpolação de templates via [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
  - `demo/`: entrada de pré-visualização independente e entradas exclusivas de demonstração em `demo/i18n/<idioma>/_.nt`; isoladas automaticamente ao compilar pacotes de componentes `dl`/`pub` e pacotes de idioma do site principal, não empacotadas na página inicial
- `site/`: camada de montagem do site de demonstração de componentes, ver [site/](../../site/), montando a estrutura do site e as ilhas interativas com base em [site.nt](../../site/site.nt) e templates Pug

## Componentes embutidos

### Estilos básicos

- [Badge](../../ui/Badge/): selo em vidro líquido
- [Bg](../../ui/Bg/): fundo de canvas em seda com brilho suave e sem emendas
- [Btn](../../ui/Btn/): sistema unificado de botões em vidro líquido
- [DocGrid](../../ui/DocGrid/): estilos de layout em grade de documento com duas e três colunas
- [Hero](../../ui/Hero/): estilos de layout adaptável para a primeira dobra da página inicial
- [Lg](../../ui/Lg/): material básico em vidro líquido e design tokens
- [Load](../../ui/Load/): animação de carregamento circular em CSS puro e contêiner de espaço reservado

### Componentes interativos

- [Bar](../../ui/Bar/) barra de progresso de carregamento superior com exibição diferida
- [Back](../../ui/Back/): botão circular de voltar em vidro fosco
- [Box](../../ui/Box/): modal (suporta overlay, botão de fechar e fechamento por Esc)
- [BoxMd](../../ui/BoxMd/) exibe documentos Markdown multilíngue em uma caixa de diálogo
- [Auth](../../ui/Auth/) gerencia sessões multi-conta, com integração sob demanda de login por e-mail, celular, provedores de terceiros, registro e redefinição de senha
- [Captcha](../../ui/Captcha/) integra captcha de seleção por cliques via callback, com suporte a incorporação, pop-up e demonstração offline
- [Captcha.api](../../ui/Captcha.api/) integra captcha via HTTP binário, acompanhado de exemplo de servidor em Bun
- [Card](../../ui/Card/): cartões e listas em vidro fosco sem emendas
- [CmdTab](../../ui/CmdTab/): contêiner de alternância de abas entre console de comandos e fontes de instalação
- [Copy](../../ui/Copy/): componente de botão de ícone de cópia em um clique (com dica flutuante e reposicionamento automático)
- [Http404](../../ui/Http404/) fornece uma página 404 interativa e um link de retorno
- [I18n](../../ui/I18n/): botão de alternância de idiomas e janela de seleção com rolagem virtual
- [Input](../../ui/Input/): campo de entrada em vidro líquido com rótulo flutuante (suporta RTL e estado de erro)
- [InputCode](../../ui/InputCode/) envia o código de verificação e gerencia o temporizador de reenvio por conta
- [InputPassword](../../ui/InputPassword/) campo de senha com alternância entre exibição e ocultação
- [Menu](../../ui/Menu/): menu de navegação lateral em vidro fosco
- [Nav](../../ui/Nav/): barra de navegação transparente flutuante fixa no topo
- [NavMenu](../../ui/NavMenu/): barra de navegação superior responsiva e menu de gaveta para mobile
- [LinkMenu](../../ui/LinkMenu/) Menu de links externos na barra superior, com suporte a ícones de plataforma e acesso direto por link único
- [Pop](../../ui/Pop/): componente de dica flutuante em vidro leve
- [Scroll](../../ui/Scroll/): contêiner de barra de rolagem virtual sobreposta e leve
- [Search](../../ui/Search/): componente de busca do painel de comandos global (suporta atualização sem recarregar ao alternar idioma)
- [DropMenu](../../ui/DropMenu/) expande ações com um botão triangular, com suporte a navegação por teclado e contêiner de rolagem
- [DropChoice](../../ui/DropChoice/) menu suspenso de seleção única com seta à esquerda indicando a opção atual
- [DropGrid](../../ui/DropGrid/) expande um menu de ícones com disposição automática via botão triangular
- [DropBar](../../ui/DropBar/) recolhe em menu os botões de ícone que não cabem na largura da linha
- [Select](../../ui/Select/): seletor dropdown em vidro líquido (suporta atualização dinâmica de opções)
- [Side](../../ui/Side/): painel de gaveta em vidro fosco deslizante à esquerda e à direita
- [Tab](../../ui/Tab/): componente de alternância de abas (suporta cantos côncavos sem emenda, atualização de abas e persistência)
- [TagFilter](../../ui/TagFilter/) filtra cartões de linha do tempo por etiqueta
- [Timeline](../../ui/Timeline/): barra lateral de linha do tempo do blog agrupada por ano e gaveta para mobile
- [Toast](../../ui/Toast/): barra de mensagem leve empilhável (suporta estado normal e de erro)
- [Toc](../../ui/Toc/): painel flutuante de sumário com destaque que acompanha a rolagem do conteúdo

### Tipografia de conteúdo

- [Code](../../ui/Code/): contêiner de exibição de código em tema claro com cópia em um clique
- [H1](../../ui/H1/): cabeçalho de título centralizado com gradiente metálico
- [Md](../../ui/Md/): componente leve e seguro de renderização Markdown (com botão de cópia em blocos de código hidratados)
- [O](../../ui/O/): subtítulo de seção em anel circular azul

### Ativos 3D

- [Logo3d](../../ui/Logo3d/): logotipo 3D da página inicial do site, com suporte a entrada em diagonal, efeito de resgate ao passar o cursor e reprodução ao clicar
- [Stage3d](../../ui/Stage3d/): contêiner de alternância entre canvas 3D e imagem de fallback estática
- [Text3d](../../ui/Text3d/): renderização de texto 3D multilíngue
- [TextReveal](../../ui/TextReveal/): animações de revelação caractere a caractere e palavra a palavra
- [Word3d](../../ui/Word3d/): logotipo 3D sincronizado com ícones

### Ferramentas puramente em JS

- [$i18n](../../ui/$i18n/) carrega pacotes de idioma, alterna o idioma e assina mudanças de termos, consulte [tempo de execução multilíngue](../../ui/$i18n/i18n/zh/README.md).

- [dom](../../ui/dom/) reutiliza nós, eventos e funções de desmontagem
- [ease](../../ui/ease/): progresso de animação, interpolação e funções de easing
- [key](../../ui/key/): detecção de estado de entrada de teclado e acionamento de acessibilidade
- [lazyMount](../../ui/lazyMount/): montagem preguiçosa ao cruzar a viewport para demonstrações ou módulos de alto custo
- [link](../../ui/link/): interceptação de links da mesma origem e marcação de links externos com `_blank`
- [markdown](../../ui/markdown/): parser e filtro de segurança Markdown de máquina de estados com zero regex
- [math](../../ui/math/): compilador de TeX para MathML com zero regex, carregado sob demanda
- [net](../../ui/net/): configura o prefixo da API do site, a função de transferência e o callback de erro HTTP
- [outTap](../../ui/outTap/): monitoramento de cliques fora do elemento
- [router](../../ui/router/) trata roteamento no cliente, carregamento de páginas e alternância de vistas
- [rx](../../ui/rx/): contêiner de valores reativos minimalista com assinaturas derivadas
- [scrollHide](../../ui/scrollHide/): ocultar ao rolar para baixo, exibir ao rolar para cima
- [scrollSpy](../../ui/scrollSpy/): monitoramento de rolagem nas posições dos títulos do documento
- [store](../../ui/store/): leitura e escrita de pares chave-valor persistidos localmente
- [textFit](../../ui/textFit/): medição em canvas offscreen e autoajuste dinâmico do tamanho da fonte
- [textSegment](../../ui/textSegment/): segmentação de texto por palavras e grafemas
- [wgpu](../../ui/wgpu/): primitivas leves de runtime WebGPU e fragmentos de shader compartilhados

## Testes e verificação

Execute `bun test` na raiz do repositório para rodar a suíte completa de testes, cobrindo:

- reescrita em tempo de compilação do `$i18n`, varredura de dependências, isolamento de fronteiras de entradas em `demo/` e validação de `.nt`
- runtime de componentes headless, parser Markdown/MathML com zero regex e alternância de idiomas em tempo real
- build de distribuição em duas etapas (`dl` -> `pub` -> `add`), fluxo de CLI e construção de site estático de demonstração independente

## Configuração de tradução

Execute `webc tran` ou passe `--tran` no comando de build para traduzir as entradas `.nt` e documentos via [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Exemplo de [i18n.nt](../../i18n.nt) na raiz do repositório:

```nt
-
  dir: ./**/i18n
  from: zh
-
  dir: site/doc
  from: zh
```

- `dir`: curinga de diretórios a serem varridos para tradução
- `from`: código do idioma de origem
- `to`: lista de códigos dos idiomas de destino; se omitido, traduz para todos os idiomas de destino integrados à ferramenta

Para descrições de interfaces dos subpacotes e a lista completa de parâmetros de linha de comando, consulte a [Documentação da CLI](../../pkg/cli/i18n/zh/README.md).
