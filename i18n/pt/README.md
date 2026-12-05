# webc

Sistema de componentes funcionais sem framework e cadeia de ferramentas de construção que abrange a Web e o Lynx.

Cada componente é armazenado em um diretório independente com código-fonte, estilos, termos multilíngues e ponto de entrada de pré-visualização; na fase de construção, suporta a geração de produtos ESM nativos sem dependências do npm, que podem ser baixados e modificados diretamente ou importados online via URL com `import`.

Com base no [oxc-parser](https://www.npmjs.com/package/oxc-parser), reescreve em tempo de compilação as chamadas `$i18n` para acesso a pacotes de idioma por índice posicional; ao trocar o idioma, o texto da interface é atualizado in place, sem necessidade de recarregar a página.

Durante o desenvolvimento, os termos são carregados sob demanda por componente e suportam atualização a quente; pacotes publicados de forma independente carregam sob demanda o idioma correspondente por componente; na construção do site completo, os termos são mesclados por idioma em arquivos com hash de conteúdo, que podem ser opcionalmente enviados para armazenamento de objetos ou gravados em um diretório local.

## Instalação

Instalação global da ferramenta de linha de comando (exige a instalação prévia de [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

## Utilização

Criar componentes, iniciar a pré-visualização do site de demonstração, compilar pacotes de componentes independentes em duas etapas e baixá-los no projeto consumidor:

```sh
# Criar novo esqueleto de componente
webc new Alert

# Iniciar pré-visualização do site de demonstração com todos os componentes
webc dev

# Iniciar depuração isolada de um único componente (opcional: ativar o fluxo de depuração Lynx)
webc dev Copy --lynx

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

## Estrutura de Pacotes

- [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli): ferramenta de linha de comando que integra scaffolding, depuração, tradução, compilação em duas etapas, download zero do npm e fluxo de empacotamento do site completo
- [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile): compilador de árvore de sintaxe abstrata para `$i18n`, scanner de dependências de importação e validador de compilação de pacotes de idioma `.nt`
- [@webc.site/i18n](https://www.npmjs.com/package/@webc.site/i18n): gestão de estado multilíngue, barramento global entre instâncias, broadcast entre abas e carregador de runtime para ambos os contextos
- [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild): plugin [Rsbuild](https://rsbuild.dev/) de configuração unificada de build para Web e [Lynx](https://lynxjs.org/) e middleware para site de demonstração
- [@webc.site/web](https://www.npmjs.com/package/@webc.site/web): primitivas de operação de nós nativos do navegador, injeção de estilos, vinculação de eventos, clipboard e barra de rolagem virtual
- [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx): primitiva de nó de alinhamento de ponta a ponta baseada no Lynx Element PAPI e ponte de threads duplos entre o frontend e o backend
- [@webc.site/rx](https://www.npmjs.com/package/@webc.site/rx): Contêiner de valor reativo com funções puras e primitivas de assinatura derivada, de forma minimalista

## Diretório de componentes

Cada componente está localizado em `ui/<nome_do_componente>/` e contém todos os recursos de tempo de execução e documentação:

- `_.js`: Entrada principal do componente, exporta a função de montagem `(dom, ...args) => unmount`
- `_.styl`：Estilo [Stylus](https://stylus-lang.com/), escrito no escopo da classe raiz do componente, sem `@import` entre componentes
- Entradas de chave-valor planas de camada única, com suporte a interpolação de templates [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
- Documentação de descrição do componente, com o título da primeira linha exibido como resumo no índice do site
- Ponto de entrada para pré-visualização independente, ignorado automaticamente ao construir pacotes de download independentes

## Componentes integrados

- [Box](https://atomgit.com/anydb/webc/tree/main/ui/Box): cartão de contêiner com rótulo e descrição de várias linhas
- [Copy](https://atomgit.com/anydb/webc/tree/main/ui/Copy)：Botão de copiar com um clique, incluindo indicação de estado e redefinição automática
- [I18n](https://atomgit.com/anydb/webc/tree/main/ui/I18n): seletor de idioma suspenso
- [Scroll](https://atomgit.com/anydb/webc/tree/main/ui/Scroll): Contêiner multiplataforma de barra de rolagem flutuante personalizada
- [Tab](https://atomgit.com/anydb/webc/tree/main/ui/Tab): Painel de abas para troca de estados
- [Toast](https://atomgit.com/anydb/webc/tree/main/ui/Toast)：notificação leve no topo, com suporte a fechamento automático, substituição em fila e encerramento pela tecla Esc

## Configuração de tradução

Ao executar `webc tran` ou passar `--tran` no comando de build, os termos e documentos `.nt` são traduzidos por meio do [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Exemplo do arquivo `i18n.nt` no diretório raiz do repositório:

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

Para uma descrição detalhada das interfaces de cada subpacote e uma lista completa dos parâmetros da linha de comando, consulte a documentação em [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli).
