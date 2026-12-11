# @webc.site/cli

A ferramenta de linha de comando `webc` é responsável pela geração de scaffolding de componentes, depuração com atualização a quente, construção de componentes Web independentes em duas etapas, download e instalação de componentes sem npm, compilação de traduções multilíngues e construção de sites de demonstração estáticos.

Cada subcomando é também exportado como módulo por caminho e pode ser chamado programaticamente em scripts Node ou Bun.

## Instalação

Instale a ferramenta de linha de comando global (é necessário instalar primeiro o [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

## Uso

Crie e visualize um único componente ou o site de showcase completo:

```sh
# Gera componentes, estilos, entradas e modelos de demonstração em ui/Alert
webc new Alert

# Inicia o servidor de desenvolvimento do site de showcase da biblioteca completa
webc dev

# Iniciar o servidor de depuração de um único componente
webc dev Copy
```

Constraue componentes independentes com zero dependências npm em duas etapas e baixa-os no diretório de destino:

```sh
# Primeira etapa: compila ui/ em componentes legíveis, com caminhos relativos, zero dependências npm, baixáveis (dist/dl)
webc dl

# Segunda etapa: a partir de dist/dl, gera artefatos compactados e importáveis por URL online para publicação em CDN/npm (dist/pub)
webc pub

# Baixa Copy e seus componentes dependentes do CDN npm padrão para src/ui (não altera package.json)
webc add Copy

# Baixa apenas as línguas especificadas conforme necessário, com origem ou diretório de saída personalizados
webc add I18n --lang zh,en -o public/ui --src https://example.com/c/Copy.js
```

Traduz e constrói o site de demonstração ou o pacote de idioma:

```sh
# Valida a sintaxe .nt e executa a tradução incremental via @i18n.site/sdk
webc tran

# Compilar apenas os pacotes de idioma para dist/i18n
webc i18n

# Constrói um site de demonstração independente (exporta simultaneamente o pacote de componentes online em /c/ e o pacote de idioma de demonstração com carregamento preguiçoso por componente), podendo iniciar a visualização local
webc site --preview
```

## Parâmetros de linha de comando

### `new <name>`

Gera o scaffolding de um componente puramente funcional no diretório de componente especificado, criando simultaneamente `i18n/<from>/README.md`, `i18n/<from>/_.nt`, `demo/_.js`, `demo/_.styl` e `demo/i18n/<from>/_.nt`.

- `<name>`: argumento posicional obrigatório, nome do componente
- `--ui-dir`: diretório raiz da biblioteca de componentes, padrão `ui`
- `--from`: código da língua de origem, padrão `zh`

### `dev [comp]`

Inicia o servidor de desenvolvimento para depuração isolada de um único componente ou para o site de demonstração.

- `[comp]`: nome de componente opcional; quando omitido, inicia o serviço de showcase do site inteiro
- `--ui-dir`: diretório raiz da biblioteca de componentes, padrão `ui`
- `--site-dir`: diretório-fonte do site de showcase, padrão `site`
- `--conf, -c`: Caminho do arquivo de configuração do site; por padrão, lê `<site-dir>/site.nt`
- `--from`: código da língua de origem, padrão `zh`
- `--ext`: Substitui a extensão de roteamento do site
- `--port`: porta de depuração da Web, padrão `3000`
- `--host`: endereço do host de escuta, padrão `127.0.0.1`

### `dl`

Construção da primeira etapa: compila o diretório de componentes em um diretório ESM independente, legível, com zero dependências npm (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, runtime compartilhado `_/` e `manifest.json`).

- `--ui-dir`: diretório raiz da biblioteca de componentes, padrão `ui`
- `--from`: código da língua de origem, padrão `zh`
- `--out`: diretório de saída, padrão `dist/dl`
- `--tran`: executa a tradução incremental `tran` antes da construção, padrão `false`

### `pub`

Construção da segunda etapa: lê apenas o diretório de saída `dl` e gera um pacote de publicação em dois níveis com `<Comp>.js` compactado na raiz (CSS inline, deduplicação e separação em `svg/<hash>.js`, diretório de componente único `i18n/<Comp>/<lang>.js`) e subdiretório `dl/`.

- `--dl`: diretório de resultado da construção da primeira etapa, padrão `dist/dl`
- `--out`: diretório de saída do pacote de publicação, padrão `dist/pub`
- `--name`: nome do pacote gerado no `package.json`, padrão `@webc.site/ui`
- `--ver`: especifica a versão do pacote; quando omitido, lê o `package.json` do diretório de trabalho atual ou usa `0.1.0` como fallback

### `add <comp..>`

Baixa componentes zero-npm e dependências transitivas dos artefatos `dl` da primeira etapa para o diretório de destino, sem modificar o `package.json` do host, e mantém um `cache.csv` no diretório de saída para proteger arquivos editados manualmente localmente (ao detectar modificações locais, salta por padrão, não sobrescreve).

- `<comp..>`: argumento posicional obrigatório, aceita nome de componente (`Copy`), nome qualificado de pacote (`@scope/pkg@ver/Comp`) ou URL online
- `--from, --src`: Origem do componente, suportando nomes de pacotes npm, diretórios locais ou endereços HTTP remotos; por padrão, `@webc.site/ui`
- `-o, --out`: diretório de destino para escrita, padrão `src/ui`
- `--lang`: lista de códigos de língua a baixar (a língua de origem de fallback é sempre mantida; quando omitido, baixa todos os idiomas disponíveis)
- `--force`: força a sobrescrita quando existem arquivos editados manualmente localmente, padrão `false`

### `site`

Constrói um site de demonstração de componentes estático publicável, gerando HTML multilíngue, `/ls/<lang>.json`, pacotes de idioma de demonstração independentes por componente em `/i18n/demo/<Comp>/<lang>.js` e o pacote de publicação de componentes online em `/c/`.

- `--ui-dir`: diretório raiz da biblioteca de componentes, padrão `ui`
- `--site-dir`: diretório-fonte do site de showcase, padrão `site`
- `--conf, -c`: Caminho do arquivo de configuração do site; por padrão, lê `<site-dir>/site.nt`
- `--from`: código da língua de origem, padrão `zh`
- `--ext`: Extensão dos links de roteamento (por exemplo, `.html` ou uma string vazia)
- `--out`: diretório de saída, padrão `dist/site`
- `--suffix`: sufixo de nome de arquivo de pacote de idioma por hash de conteúdo, padrão `.js`
- `--s3`: Faz upload do pacote de idioma de produção do site principal para um armazenamento de objetos usando [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up); por padrão, `false`
- `--tran`: Executa a tradução incremental com `tran` antes da construção (se houver um arquivo `i18n.nt` no diretório raiz, realiza uma tradução completa conforme suas regras); por padrão, `false`
- `--preview`: Inicia um serviço de visualização HTTP local após a construção (incluindo fallback 404); por padrão, `false`
- `--port`: porta de preview local, padrão `4173`
- `--host`: endereço do host de preview local, padrão `127.0.0.1`

### `i18n`

Varre todas as entradas de componentes nos diretórios e compila pacotes de idioma agrupados por módulo de componente (modo de desenvolvimento) ou por hash de conteúdo (modo de produção).

- `--dir`: array de diretórios a varrer, padrão `['ui']`
- `--from`: código da língua de origem de fallback, padrão `zh`
- `--mode`: modo de compilação, suporta `prod` e `dev`, padrão `prod`
- `--suffix`: sufixo de nome de arquivo do pacote de produção; quando definido como string vazia, emite o nome com hash puro, padrão `.js`
- `--out`: diretório de saída local, padrão `dist/i18n`
- `--s3`: faz upload dos pacotes de idioma de produção para armazenamento de objetos e grava o link retornado em `lang_map`, padrão `false`
- `--tran`: chama `tran` para traduzir as entradas antes da compilação, padrão `false`
- `--include-demo`: inclui ou não as entradas do diretório `demo`, padrão `false`

### `tran`

Primeiro valida a sintaxe `.nt` de nível único e as variáveis de interpolação via [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile), em seguida chama [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) para traduzir entradas e documentos.

- `--dir`: array de diretórios a traduzir; quando vazio e `i18n.nt` existir, executa segundo as regras do arquivo de configuração
- `-c, --conf`: especifica o caminho do arquivo de configuração da tarefa
- `--from`: código da língua de origem, padrão `zh`
- `-t, --to`: especifica um array de códigos de língua de destino, suporta separação por vírgula ou repetição do parâmetro
- `--api-conf`: caminho do arquivo de configuração da interface do modelo (por padrão lê `I18N_API_CONF` ou o diretório de configuração do sistema `i18n.site/api.nt`)
- `-j, --jobs`: limite global de concorrência de tradução
- `--theirs`: ao existirem marcadores de conflito Git, prioriza o lado de mesclagem, padrão `false`
- `--purge`: limpa o cache de traduções no diretório de destino e encerra, sem solicitar a interface de tradução, padrão `false`
- `--check`: executa validação estrutural de `.nt` antes da tradução; pode ser ignorado com `--no-check`, padrão `true`
- `--plain`：Força a exibição do progresso da tradução linha a linha; por padrão, a barra de progresso é atualizada automaticamente no terminal; padrão: `false`
- `--quiet`: desativa a exibição do progresso de tradução em tempo real, padrão `false`
- `--retry`: número de rodadas de nova tentativa de tradução automática quando alguns arquivos falham, padrão `3`

## Arquivos de configuração

### Configuração da tarefa de tradução `i18n.nt`

Ao executar `webc tran` sem especificar `--dir`, busca `i18n.nt` no diretório de trabalho:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: caminho ou padrão de correspondência de diretórios `i18n` a varrer
- `from`: código da língua de origem
- `to`: lista de códigos de língua de destino; quando omitida, traduz para todos os idiomas suportados

A configuração da interface do modelo `api.nt`, a tabela de termos `i18n.term.nt` e o mecanismo de cache de tradução são gerenciados de forma unificada pelo [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

### Variáveis de ambiente para upload em armazenamento de objetos

Ao habilitar `--s3`, os pacotes de idioma são enviados para armazenamento de objetos via [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) com base em hash de conteúdo; `--suffix` determina se se escreve um objeto com extensão ou sem sufixo.
