# @webc.site/cli

`webc` ferramenta de linha de comando responsável pela geração de scaffolds de componentes, depuração com hot reload, construção de componentes Web independentes em duas etapas, sincronização de componentes baseada em Git e links simbólicos com caminhos relativos, compilação de traduções multilíngues e construção de site de exibição estático.

O script de construção utiliza a interface do site através de `@webc.site/site`. A configuração de verificação do projeto é importada de `@webc.site/cli/knip.js`.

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

Compila componentes independentes em duas etapas ou sincroniza componentes com link simbólico a partir do repositório `webc` no diretório pai.

```sh
# Primeiro passo: compilar ui/ num componente descarregável legível, com caminhos relativos e dependências externas necessárias preservadas (dist/dl)
webc dl

# Segunda etapa: a partir de dist/dl, gera artefatos compactados e importáveis por URL online para publicação em CDN/npm (dist/pub)
webc pub

# Clona ou atualiza ../webc no diretório pai, escaneia referências do projeto e cria links simbólicos dos componentes e suas dependências transitivas em ext/webc
webc add

# Cria explicitamente links simbólicos de componentes especificados ou pula o git pull para reutilizar o repositório local
webc add Copy --no-pull
```

Traduz e constrói o site de demonstração ou o pacote de idioma:

```sh
# Valida a sintaxe .nt e executa a tradução incremental via @i18n.site/sdk
webc tran

# Compilar apenas os pacotes de idioma para dist/i18n
webc i18n

# Construir e pré-visualizar o site estático
webc site --preview
```

## Parâmetros de linha de comando

### Criar o site

```sh
webc init demo --pages home,doc,blog,about
cd demo
bun install
bun run add
bun run check
bun run build
```

Utilize `--local /path/to/webc` para associar o pacote de ferramentas local. Os componentes são ligados simbolicamente a partir do mesmo código-fonte; em modo offline, execute `bun run add --no-pull`. Para incluir a lista de componentes e as páginas de detalhes, adicione `ui` a `--pages`. Novos componentes são rascunhos por padrão e podem ser depurados primeiro com `webc dev Alert`.

### `new <name>`

A letra inicial determina o tipo de scaffold. Diretórios existentes não serão sobrescritos.

- `webc new motionCurve` usa nomenclatura camelCase, gerando entrada de script puro `_.js` e `i18n/<from>/README.md` com publicação adiada.
- `webc new Alert` usa nomenclatura PascalCase, gerando entrada do componente, estilos, documentação, termo do componente e demonstração independente.

- `<name>`: argumento posicional obrigatório, nome do componente
- `--ui-dir`: diretório raiz da biblioteca de componentes, padrão `ui`
- `--from`: língua de origem, usa por omissão o `from` do site; se não configurado, usa `zh`
- `--cat`: O nome da categoria escrito em `site/compGroup.js`. Por padrão, ferramentas em camelCase são agrupadas em `cat_js`, e componentes em PascalCase em `cat_ui`. Adaptadores `.api` seguem o componente de mesmo nome.

### `check`

`webc check` e o hook de commit compartilham as verificações de unidades de estilo, normas de código, dependências de componentes, links simbólicos e Knip. O site de demonstração de componentes verifica se os componentes públicos e suas demonstrações dependem de rascunhos. Tanto ao criar quanto ao verificar componentes, o sistema lê o array `GROUP_LI` em `site/compGroup.js`; nomes em comentários não são considerados registrados.

- `import-cycle` lista os ciclos formados por importações estáticas e reexportações. Importações dinâmicas, chamadas de `require` e recursos lidos pelo texto original ou pelo endereço não participam da análise.
- `import-layer` indica referências entre camadas. Componentes não podem referenciar o site, o backend ou as ferramentas de build; o site não pode referenciar diretamente o backend; e os pacotes de utilitários não podem referenciar o projeto do site ou o backend. Importações dinâmicas também respeitam essas fronteiras.

Na raiz do projecto, `knip.config.js` importa a configuração partilhada de `@webc.site/cli/knip.js`. `siteKnip(import.meta.dirname)` regista as entradas de compilação existentes e as vistas activadas pelas rotas. O Knip identifica testes através de `bun test` no `package.json`. Os componentes e as entradas de demonstração só são listados como módulos independentes após a activação da apresentação de componentes. As funções utilitárias devem ainda ter pelo menos um ponto de chamada real.

### `dev [comp]`

Iniciar o servidor de depuração isolada de um único componente ou o servidor de desenvolvimento do site de exibição. Se `--from` não for passado, é utilizada a língua de origem do site; as bibliotecas de componentes independentes usam `zh` por padrão.

- `[comp]`: nome de componente opcional; quando omitido, inicia o serviço de showcase do site inteiro
- `--ui-dir`: diretório raiz da biblioteca de componentes, padrão `ui`
- `--site-dir`: diretório-fonte do site de showcase, padrão `site`
- `--conf, -c`: Caminho do arquivo de configuração do site; por padrão, lê `<site-dir>/site.nt`
- `--from`: língua de origem, usa por omissão o `from` do site; se não configurado, usa `zh`
- `--port`: porta de depuração da Web, padrão `3000`
- `--host`: endereço do host de escuta, padrão `127.0.0.1`

### `dl`

O estado de publicação é determinado pelo `i18n/<from>/README.md` da língua de origem. Componentes com `publish: false` não são incluídos no pacote de descarregamento. Se um componente público depender direta ou indiretamente de um rascunho, o comando gera um erro antes de limpar o diretório de saída e lista a cadeia de dependências.

Compilar componentes publicáveis num diretório ESM independente, legível e com as dependências externas necessárias preservadas (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, o tempo de execução partilhado `_/` e `manifest.json`).

- `--ui-dir`: diretório raiz da biblioteca de componentes, padrão `ui`
- `--from`: língua de origem, usa por omissão o `from` do site; se não configurado, usa `zh`
- `--out`: diretório de saída, padrão `dist/dl`
- `--tran`: executa a tradução incremental `tran` antes da construção, padrão `false`

### `pub`

Ler o pacote de descarregamento com base no nome de ficheiro e no resumo de `dl/manifest.json`, ignorando ficheiros fora da lista. Se algum ficheiro faltar, o caminho for inválido ou o resumo não corresponder, a operação é interrompida. Gerar um pacote de publicação de duas camadas, com um diretório raiz contendo `<Comp>.js` comprimido (CSS inline, `svg/<hash>.js` deduplicado e dividido, e `i18n/<Comp>/<lang>.js` por componente) e um subdiretório `dl/`.

- `--dl`: diretório de resultado da construção da primeira etapa, padrão `dist/dl`
- `--out`: diretório de saída do pacote de publicação, padrão `dist/pub`
- `--name`: nome do pacote gerado no `package.json`, padrão `@webc.site/ui`
- `--ver`: especifica a versão do pacote; quando omitido, lê o `package.json` do diretório de trabalho atual ou usa `0.1.0` como fallback

### `add [comp..]`

Clona ou actualiza por fast-forward automaticamente o repositório `webc` na pasta-pai do projecto anfitrião (por omissão `../webc`), varre o código-fonte do projecto, os estilos configurados e as vistas integradas activadas, e cria ligações simbólicas com caminhos relativos para os componentes necessários e as suas dependências transitivas no directório `ext` de `site.nt`. O mesmo conjunto de entradas é utilizado ao limpar as ligações simbólicas. A actualização é omitida quando há alterações não comprometidas no espaço de trabalho. Um erro de actualização gera uma mensagem de erro; `--no-pull` permite seleccionar explicitamente a cópia local.

- `[comp..]`: parâmetro posicional opcional; se omitido, escaneia automaticamente as referências do projeto; se especificado, cria links simbólicos conforme os componentes fornecidos e suas dependências transitivas
- `--ext, --out`: directório de destino, sobrepõe o `ext` do site; se não configurado, usa `ext/webc`
- `--from`: especifica diretamente o diretório local `ui`, pulando `git clone` e `git pull`
- `--repo`: endereço do repositório Git usado ao clonar `webc`, padrão `https://atomgit.com/anydb/webc.git`
- `--site-dir`: diretório de configuração e entrada do site usado para escanear visualizações integradas habilitadas, padrão `site`
- `--pull` / `--no-pull`: indica se deve executar `git pull` quando o repositório `webc` já existe no diretório pai, padrão `true`
- `--list`: lista os componentes com link simbólico e seus estados
- `--check`: verifica a existência de links simbólicos pendentes, incorretos ou conflitantes; sai com status diferente de zero em caso de anomalia
- `--prune`: limpa links simbólicos que não são mais referenciados pelo código-fonte do projeto ou por dependências transitivas

Componentes multilíngues dependem de `$i18n/_.js` por meio de importação relativa. `webc dl` compila a entrada do componente, os módulos JS auxiliares referenciados pela entrada e a macro `$i18n` em `default.js`. `webc add` conecta automaticamente esse módulo e suas dependências transitivas; para conectar separadamente, use `webc add '$i18n'`; após publicar no CDN, corresponde a `$i18n.js`.

### `site [mode]`

Use `webc site app`, `webc site page` ou `webc site s3` para escolher o modo de construção. Se omitido, o modo `page` é usado. Dentro do repositório, `bun site` pode substituir `webc site`.

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev.html
    zh/doc/dev.md
    llms.txt
    zh/llms.txt
    sitemap.xml
    zh/sitemap.xml.gz
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
```

- O modo `app` é adequado para WebViews em dispositivos móveis. A rota de entrada usa o formato `#/zh/doc/dev`. Dados da página, demonstrações, verbetes e dependências de código são agregados em um único JS. Os estilos são incorporados ao pacote, utilizando fontes do sistema. As APIs de negócio continuam a ser fornecidas pela aplicação.
- `page` implementa toda a pasta `page/` na raiz do site. O servidor deve mapear `/zh/doc/dev` para `/zh/doc/dev.html`. As ligações internas carregam JSON sob demanda. São mantidos os ficheiros 404, RSS, mapa do site e ícones. O pacote de componentes em `/c/` só é gerado se a exibição de componentes estiver ativada e existirem componentes publicáveis.
- `s3` é construído apenas em memória. O domínio de recursos fornece recursos em hash e o conteúdo de `<hash>.md`, enquanto o site principal fornece páginas da web, índices e mapas do site. O domínio de recursos deve permitir a leitura cruzada de origem pelo site principal. A página inicial usa `index.html`, e outras páginas usam diretamente chaves de objeto como `zh` e `zh/doc/dev`. Links antigos para `/zh/` são redirecionados com 301 para `/zh`, mantendo os parâmetros de consulta.

Ambos os modos online publicam [llms.txt](https://llmstxt.org/) e `sitemap.xml` no diretório raiz do site. O modelo seleciona o idioma a partir de `/llms.txt` e, em seguida, busca o corpo Markdown correspondente em `/zh/llms.txt`. Os mecanismos de busca precisam apenas submeter `/sitemap.xml`, que lista os fragmentos gzip de cada idioma. O endereço do corpo de uma `page` tem o formato `/zh/doc/dev.md`, enquanto o endereço do corpo no `s3` é composto por `s3.prefix` e o nome do arquivo. Certifique-se de que o corpo esteja acessível publicamente.

Escreva as configurações de publicação em `site/site.nt`, onde `url` é usado para gerar endereços canônicos e links absolutos no índice.

```nt
url: https://webc.site
out: dist/site
from: zh

lang:
  default: en
  order:
    - en
    - zh

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- `out` especifica o diretório raiz de saída de `page` e `app`. `from` especifica o idioma de origem usado ao escanear páginas e traduzir.
- `lang.default` é o idioma utilizado quando o idioma do visitante não corresponde, padrão `en`, deve ser um idioma suportado pelo site; `lang.order` especifica a ordem de prioridade do menu de idiomas.
- Quando a tradução de páginas publicadas estiver ausente, vazia ou marcada como rascunho, o build listará todos os itens pendentes de uma só vez e manterá o diretório de publicação anterior.
- `page.prefix` define o caminho dos recursos, com `/a/` como padrão. Ao alterá-lo para `/static/`, os recursos também são gravados em `page/static/`.
- Preencha `s3.prefix` com o domínio e o caminho dos recursos independentes. Substitua o domínio de exemplo antes da publicação. Definir `s3.extensionless` como `false` preserva as extensões originais dos diversos tipos de arquivo.
- `page` pode definir `cdn_out` para especificar um diretório de saída de recursos separado. O diretório de saída é resolvido em relação ao diretório de trabalho. Utilize um diretório dedicado, pois, após a conclusão da construção, este será totalmente substituído.
- Definir `tran: true` no nível superior permite executar tradução incremental antes do build local. O modo S3 lê apenas traduções existentes.

`publish.js` e `site.nt` estão no mesmo diretório e são carregados durante a compilação. O exemplo abaixo faz com que a Page empacote as dependências e que o S3 carregue a versão especificada de `lang` a partir do jsDelivr. Se a Page também utilizar o mesmo mapeamento, adicione `page: { importmap }` ao objeto exportado.

```js
const importmap = {
  '@i18n.site/lang/': 'https://cdn.jsdelivr.net/npm/@i18n.site/lang@0.3.0/'
}

export default {
  s3: { importmap }
}
```

- As chaves de `importmap` podem corresponder exatamente a módulos ou usar prefixos de pacote terminados em `/` para corresponder a subcaminhos. Os valores dos mapeamentos de prefixo também devem terminar em `/`. Se nenhum mapeamento for fornecido, as dependências locais são empacotadas. O App sempre empacota dependências.
- Configure `s3.publish(assets, pages)` em `publish.js`. O builder coleta o manifesto completo em memória e aguarda a conclusão do callback de publicação. Ambos os objetos usam o caminho como chave e `[Buffer, tipo MIME]` como valor. Sem callback configurado, apenas executa o build.
- O S3 gera e compacta o HTML por idioma. As páginas carregam estilos, import maps e scripts de negócio pelo `/B.js` fixo. Os links multilíngues são gravados no sitemap.
- Ao publicar, configure o `Content-Type` conforme o tipo de objeto. Faça primeiro o upload dos recursos com hash. Na primeira integração, escreva `B.js` antes, depois as páginas regulares e a página inicial. Em publicações subsequentes, alterne `B.js` após a página inicial. Configure `Cache-Control: no-store` para `/B.js` e faça com que o CDN e os service workers ignorem a cache.
- `webc site s3 --preview` serve páginas e recursos estáticos diretamente da memória, pulando o callback de publicação. Exceto pelo caminho raiz, endereços com barra no final redirecionam com 301 para o endereço sem barra final, preservando os parâmetros de consulta.
- Os nomes dos recursos são derivados do hash do conteúdo final. O construtor processa primeiro os arquivos referenciados, depois reescreve as referências e calcula o hash dos arquivos de nível superior. Se um ciclo for formado durante a divisão em blocos, a construção falha e a cadeia de referências é listada.

```sh
webc site app
webc site page --preview
webc site s3
```

- `--conf` ou `-c` especifica o arquivo de configuração do site; o padrão é ler `site/site.nt`.
- `--preview` inicia um serviço de visualização após a construção; o endereço de escuta é definido por `preview.host` e `preview.port`.

### `i18n`

As compilações de produção seleccionam componentes locais e externos conforme a especificação da língua de origem; os rascunhos são igualmente excluídos ao varrer a raiz do projecto. Especificar explicitamente um directório de rascunhos gera um erro. Os dicionários de desenvolvimento podem conter rascunhos, mas não podem ser carregados. O comando devolve a correspondência entre línguas e nomes de ficheiro.

- `--dir`: array de diretórios a varrer, padrão `['ui']`
- `--from`: língua de origem, usa por omissão o `from` do site; se não configurado, usa `zh`
- `--mode`: modo de compilação, suporta `prod`, `comp` e `dev`, por omissão `prod`
- `--suffix`: sufixo de nome de arquivo do pacote de produção; quando definido como string vazia, emite o nome com hash puro, padrão `.js`
- `--out`: diretório de saída local; o padrão para o modo de desenvolvimento é `.cache/i18n`, e para os outros modos é `dist/i18n`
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

Ao executar `webc i18n --s3`, os pacotes de idioma são enviados com upload com base no hash do conteúdo através de [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up). Use `--suffix` para determinar se os objetos serão gravados com extensão ou sem extensão.
