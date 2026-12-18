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

Execute `webc add api` para instalar as configurações padrão de requisições do site, captchas e pop-ups de login. Cada módulo envolvido na inicialização mantém seu próprio `default.js`; após modificações locais, reinstalar preservará essas alterações. O uso de `--force` sobrescreve as modificações locais. Consulte [Inicialização do site completo](https://webc.site/zh/ui/api) para mais detalhes.

Construa componentes independentes em duas etapas e baixe-os no diretório de destino.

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

Componentes multilíngues dependem de `$i18n/_.js` por meio de importação relativa. O `webc dl` compila a entrada do componente, os módulos JS auxiliares referenciados pela entrada e as macros `$i18n` em `default.js`. O `webc add` instala automaticamente esse módulo; para instalação individual, use `webc add '$i18n'`. Após publicação em CDN, o arquivo correspondente é `$i18n.js`.

### `site [mode]`

Use `webc site app`, `webc site page` ou `webc site s3` para escolher o modo de construção. Se omitido, o modo `page` é usado. Dentro do repositório, `bun site` pode substituir `webc site`.

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev/index.html
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
  s3/
    www/
      index.html
      zh/doc/dev/index.html
      favicon.svg
      robots.txt
      sitemap.xml
    assets/<hash>
    mime.json
```

- O modo `app` é adequado para WebViews em dispositivos móveis. A rota de entrada usa o formato `#/zh/doc/dev`. Dados da página, demonstrações, verbetes e dependências de código são agregados em um único JS. Os estilos são incorporados ao pacote, utilizando fontes do sistema. As APIs de negócio continuam a ser fornecidas pela aplicação.
- O modo `page` implanta todo o diretório `page/` na raiz do site. Cada rota gera por padrão um `index.html` no diretório correspondente; ao acessar `/zh/doc/dev`, é possível ler o documento pré-renderizado. Navegações internas carregam JSON sob demanda. São mantidos os arquivos 404, RSS, sitemap, ícones e o pacote de componentes `/c/`.
- O modo `s3` primeiro faz upload dos objetos em `assets/` para um domínio de recursos independente, conforme os Content-Type indicados em `mime.json`, e depois publica `www/`. O domínio de recursos deve permitir leitura cross-origin pelo site principal, e o escopo dos cookies do site principal deve excluir esse domínio. Os arquivos HTML e de SEO permanecem no site principal.

Escreva as configurações de publicação em `site/site.nt`. Ao alternar de modo, basta passar o nome do modo.

```nt
out: dist/site
ui_dir: ui
from: zh
publish: publish.js

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- `out` é o diretório raiz de saída compartilhado pelos três modos. `ui_dir` especifica o diretório da biblioteca de componentes, e `from` define o idioma de origem.
- `page.prefix` define o caminho dos recursos, com `/a/` como padrão. Ao alterá-lo para `/static/`, os recursos também são gravados em `page/static/`.
- Preencha `s3.prefix` com o domínio e o caminho dos recursos independentes. Substitua o domínio de exemplo antes da publicação. Definir `s3.extensionless` como `false` preserva as extensões originais dos diversos tipos de arquivo.
- Ambos os modos de página permitem definir `ext: .html` para manter a extensão das páginas, e `cdn_out` para especificar um diretório de saída separado para recursos. O diretório de saída é resolvido em relação ao diretório de trabalho e será limpo durante a construção; use um diretório dedicado.
- Definir `tran: true` no nível superior executa uma tradução incremental antes da construção; o padrão é desativado.

`publish` aponta para um arquivo de configuração JS no mesmo diretório de `site.nt`, carregado durante a construção. O exemplo abaixo faz com que o Page empacote dependências e que o S3 carregue uma versão específica do `icode` do jsDelivr. Se o Page também usar o mesmo mapeamento, adicione `page: { importmap }` ao objeto de exportação.

```js
const importmap = {
  '@i18n.site/icode/': 'https://cdn.jsdelivr.net/npm/@i18n.site/icode@0.1.5/'
}

export default {
  s3: { importmap }
}
```

- As chaves de `importmap` podem corresponder exatamente a módulos ou usar prefixos de pacote terminados em `/` para corresponder a subcaminhos. Os valores dos mapeamentos de prefixo também devem terminar em `/`. Se nenhum mapeamento for fornecido, as dependências locais são empacotadas. O App sempre empacota dependências.
- Por padrão, os arquivos são apenas gravados no disco. Para fazer upload durante a construção, adicione `async upload(key, buf, mime)` à configuração `s3` do JS. Escreva `buf` inalterado no objeto correspondente a `prefix + key`, definindo o Content-Type como `mime`. O construtor aguarda a conclusão do upload; em caso de falha, deve-se lançar uma exceção. O valor de retorno não participa da geração de nomes.
- Os nomes dos recursos são derivados do hash do conteúdo final. O construtor processa primeiro os arquivos referenciados, depois reescreve as referências e calcula o hash dos arquivos de nível superior. Se um ciclo for formado durante a divisão em blocos, a construção falha e a cadeia de referências é listada.

```sh
webc site app
webc site page --preview
webc site s3
```

- `--conf` ou `-c` especifica o arquivo de configuração do site; o padrão é ler `site/site.nt`.
- `--preview` inicia um serviço de visualização após a construção; o endereço de escuta é definido por `preview.host` e `preview.port`.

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

## Interfaces de programação

Os módulos de subcomando estão em `@webc.site/cli/cmd/`. As funções exportadas por padrão recebem um objeto de opções ou parâmetros posicionais, com nomes na forma snake-case das opções de linha de comando correspondentes.

- `cmd/new.js`: `new(name, cwd = process.cwd(), ui_dir = 'ui', from_lang = 'zh')` gera o diretório do componente e retorna seu caminho absoluto.
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, ext, cache_dir, port, host })`. Por padrão, `comp` é vazio, `port` é `3000` e `host` é `127.0.0.1`. Retorna `{ web, url }`; no modo de site completo, inclui também o `conf` normalizado.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })`. A saída padrão é `dist/dl` e retorna `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })`. Por padrão, lê de `dist/dl` e escreve em `dist/pub`. O nome do pacote é `@webc.site/ui` e retorna `{ out_dir, name, version, comp_li }`.
- `cmd/add.js`: `add({ comp_li, cwd, from, out, lang_li, force, fetchFn, cdn_li })`. A origem padrão é `@webc.site/ui` e a saída padrão é `src/ui`. `fetchFn` permite substituir as requisições de rede, e `cdn_li` especifica a lista de hosts do CDN. Retorna `{ comp_li, written_li, skipped_li, kept_li, pkg_path, pkg_added, pkg_upgraded, out_dir }`.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`. Por padrão, escaneia `['ui']`, usa o modo `prod` e escreve em `dist/i18n`. Retorna `{ manifest, lang_map, asset_li, diag_li }`.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. Se `clear` for verdadeiro, retorna `{ cleared }`; caso contrário, retorna os resultados de tradução do SDK. `on_progress(ev)` recebe eventos de progresso cujos campos incluem `kind`, `done`, `total`, `hit`, `fail`, `out` e `msg`. O módulo também exporta `progressRender(plain, out)`, que retorna um callback de renderização de progresso.
- `cmd/site.js`: `site(cwd)` retorna uma tarefa de construção de site com os callbacks de tradução e de publicação de componentes já configurados, permitindo encadeamento adicional e chamada de `build()`.

Os valores padrão das opções estão concentrados em `@webc.site/cli/const.js`, incluindo `DEFAULT_UI_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_DEST`, `DEFAULT_PKG`, `DEFAULT_SUFFIX` e `DEFAULT_RETRY`.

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

Ao executar `webc i18n --s3`, os pacotes de idioma são enviados com upload com base no hash do conteúdo através de [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up). Use `--suffix` para determinar se os objetos serão gravados com extensão ou sem extensão.
