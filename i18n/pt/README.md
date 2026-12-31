# WebC · Framework de componentes web

Sistema minimalista de componentes web funcionais sem framework, com cadeia de ferramentas para sites estáticos multilíngues.

Cada módulo é armazenado em um diretório independente com código-fonte, estilos, termos multilíngues e pontos de pré-visualização, e pode ser compilado como um artefato ESM nativo com zero dependências npm, diretamente baixável e modificável, ou importável por endereço online.

Com base no [oxc-parser](https://www.npmjs.com/package/oxc-parser), as chamadas `$i18n` são reescritas em tempo de compilação: no desenvolvimento, os termos são obtidos por chave; na publicação, por índice. Ao alternar o idioma, o texto da interface é atualizado no local.

## Início rápido

Instale a ferramenta de linha de comando global (requer instalação prévia do [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

Inicialize o site, crie componentes, visualize localmente, importe componentes públicos conforme necessário e construa o site estático:

```sh
# Inicializar novo site no diretório do workspace (clona/atualiza webc e skill em paralelo e cria links simbólicos automaticamente)
webc init my-site

# Criar scaffold de novo componente
webc new Alert

# Iniciar a pré-visualização do site de demonstração ou de um único componente (acesse http://127.0.0.1:3000)
webc dev
webc dev Copy

# Baixar componentes públicos e suas dependências para ext/webc (sem alterar o package.json)
webc add Copy Toast

# Construir em duas etapas um pacote de componentes independente (dist/dl: código-fonte baixável; dist/pub: importação online e pacote npm)
webc dl
webc pub

# Construir e visualizar o site estático
webc site --preview
```

Também é possível importar diretamente no navegador ou no código front-end o artefato da segunda etapa de construção (componentes de estilo puro devem ser importados apenas por seus efeitos colaterais):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

Ao desenvolver no repositório de código-fonte do WebC:

```sh
bun i
bun dev
bun test
```

## Navegação da documentação

Início rápido:

- [Criar e desenvolver um site](./start/init.md): instalação da ferramenta, inicialização do site, responsabilidades dos diretórios e comandos de desenvolvimento local
- [Configuração do site e organização da documentação](./start/site.md): roteamento com `site.nt`, agrupamento com `index.nt` e `name.md` e substituição de modelos
- [Reutilização de componentes e gerenciamento de links simbólicos](./start/add.md): reutilizar componentes públicos por meio de links simbólicos e propagar dependências com `webc add`

Desenvolvimento de componentes:

- [Fluxo de desenvolvimento de componentes](./guide/dev.md): arquitetura de reutilização em quatro camadas, criação com scaffolding, escrita da lógica e processo de validação
- [Padrões de estilo e design contínuo](./guide/styl.md): sistemas básicos `Lg`/`Bg`/`Btn`, prevenção de conflitos de nomes de classe e especificação de vidro líquido
- [Guia de escrita e depuração de demonstrações](./guide/demo.md): pré-visualização sem back-end, multilíngue sob demanda, atualização a quente e checklist de validação no navegador
- [Multilíngue em tempo de compilação e especificações de documentação](./guide/i18n.md): formato dos termos, macro `$i18n`, atualização dinâmica de fontes de dados e tradução automática com `webc tran`
- [Página de componentes](../../ui/): navegar por todos os módulos publicados e interagir com demonstrações em tempo real

Compilação e colaboração:

- [Distribuição de componentes em duas etapas e importação online](./ship/pack.md): `webc dl`, `webc pub`, importação por URL online e compilação independente de termos
- [Construção e implantação de sites estáticos](./ship/deploy.md): os três modos `page`, `s3` e `app`, geração de índice e verificações pré-commit
- [Colaboração com inteligência artificial e especificação Skill](./ship/skill.md): integração automática com `webc.skill`, lista de especificações e ciclo fechado de colaboração

## Estrutura de pacotes e diretórios

- [@webc.site/3d](../../pkg/3d/): compressor de shaders WGSL, carregador Rspack e ferramenta de verificação WebGPU. Consulte a [documentação de ferramentas 3D](../../pkg/3d/i18n/zh/README.md) para mais detalhes.
- [@webc.site/cli](../../pkg/cli/): scaffolding, depuração, tradução, distribuição em duas etapas, download de componentes e linha de comando para criação de sites. Consulte a [documentação da linha de comando](../../pkg/cli/i18n/zh/README.md) para mais detalhes.
- [@webc.site/compile](../../pkg/compile/): compilador de árvore de sintaxe `$i18n`, scanner de dependências e verificador de pacotes de idioma `.nt`
- [@webc.site/pugc](../../pkg/pugc/): compilador de modelos isomórficos Pug que gera HTML para o servidor e módulos de DOM incremental para o navegador
- [@webc.site/rsbuild](../../pkg/rsbuild/): plugin do [Rsbuild](https://rsbuild.dev/) que integra verificação de Stylus, gerador de guias e conversão de compilação `$i18n`
- [@webc.site/site](../../pkg/site/): motor de sites estáticos e pacotes multilíngues baseado em Pug e Markdown. Consulte a [interface de construção de sites](../../pkg/site/i18n/zh/README.md) para mais detalhes.

Responsabilidades dos diretórios:

- `ui/<nome-do-módulo>/`: todos os módulos de primeira classe que podem ser referenciados e baixados de forma independente, divididos em ferramentas puramente JS (nomenclatura camelCase), estilos básicos (nomenclatura PascalCase com ponto de entrada de efeitos colaterais puramente estilísticos) e componentes interativos, de layout e 3D (nomenclatura PascalCase, incluindo `demo/` e `i18n/<idioma>/`). A lista completa está disponível na [página de componentes](../../ui/).
- `site/`: camada de montagem do site de demonstração, que utiliza [site.nt](../../site/site.nt) e modelos Pug para montar a estrutura geral e as ilhas interativas de todo o site.

## Especificação Skill para inteligência artificial

O repositório compartilhado de normas `webc.skill` reúne regras refinadas destinadas a agentes de programação; a execução de `webc init my-site` ou de `bun i` em um site downstream (que aciona `webc hook install`) clona/atualiza em paralelo os diretórios-pais `../webc` e `../skill` e cria automaticamente links simbólicos relativos. A lista completa de normas e o fluxo de colaboração estão em [Colaboração com IA e Especificação de Skill](./ship/skill.md); antes de desenvolver, consulte diretamente [Referência Rápida de Componentes Integrados](../../skill/ls.md).

## Testes e verificação

Execute `bun test` e `bun run check` no diretório raiz do repositório para cobrir a reescrita de `$i18n` em tempo de compilação, o isolamento de fronteiras de dependência, o tempo de execução de componentes headless, os parsers de Markdown/MathML, a construção em duas etapas para distribuição e a construção de sites estáticos. Para detalhes sobre tradução e implantação, consulte [Multilíngue em tempo de compilação e especificações de documentação](./guide/i18n.md), [Construção e implantação de sites estáticos](./ship/deploy.md) e a [documentação da linha de comando](../../pkg/cli/i18n/zh/README.md).
