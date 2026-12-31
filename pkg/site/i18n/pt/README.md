# Interface de construção do site

Constrói a documentação Markdown e as demonstrações de componentes como site estático multilíngue ou aplicativo offline. O site online oferece páginas pré-renderizadas, componentes interativos carregados sob demanda, índices de documentação legíveis por modelos e mapas do site compactados.

Importe `init` de `@webc.site/site` e passe o diretório raiz do projeto. Cada chamada a `init(cwd)` cria uma tarefa independente. Chame `setXxx` conforme necessário e, em seguida, execute `await job.build()`. Por padrão, lê `site/site.nt` e usa o modo de construção `page`. Todos os métodos de configuração retornam a tarefa atual, permitindo chamadas encadeadas.

## Uso

Exemplo retirado de [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/site/examples/basic.js):

```js
import { init } from '@webc.site/site'

// Constrói a saída de páginas estáticas, sem executar tradução nem gravação de histórico
const job = init(process.cwd())
    .setMode('page')
    .setOut('dist/site')
    .setTran(false)
    .setWriteHistory(false),
  { out_dir, page_count } = await job.build()

console.log(out_dir, page_count)
```

## Métodos da tarefa

### Entrada e modo de construção

- `init(cwd = process.cwd())` Cria uma tarefa de compilação independente.
- `setConf(path)` Especifica o arquivo de configuração do site; se omitido, lê `site/site.nt`.
- `setSiteDir(dir)` Especifica o diretório do site, padrão `site`.
- `setUiDir(dir)` especifica o diretório de componentes, com valor padrão `ui`.
- `setFromLang(lang)` Especifica o idioma de origem; se omitido, usa `from` ou `zh` da configuração.
- `setMode(mode)` Seleciona `page`, `app` ou `s3`, padrão `page`.
- `setOut(dir)` define a raiz de saída para `page` e `app`. Durante a construção, os arquivos são gravados em um diretório temporário no mesmo nível; a substituição de `<out>/<mode>` só ocorre após a conclusão das páginas, dos recursos e dos pacotes de componentes. Os diretórios de recursos independentes são alternados juntos e, em caso de falha na alternância, executa-se uma reversão. O modo S3 não cria nem limpa o diretório de saída.
- `setCacheDir(dir)` Especifica o diretório raiz de cache, padrão `.cache/webc-site`.
- `setImportmap(enable = true)` Controla se o mapa de importação da configuração é usado, padrão habilitado.
- `setExtensionless(enable)` Controla se os sufixos de recursos estáticos são omitidos; se omitido, usa o valor da configuração; em `s3` é omitido por padrão.
- `setTran(enable)` Controla se o callback de tradução é chamado antes da compilação. O modo S3 ignora a tradução por padrão; os outros modos leem o campo `tran` da configuração.
- `setWriteHistory(enable = true)` Controla se o histórico de páginas é gravado. O modo S3 apenas lê o histórico.

### Recursos estáticos

- `setCdnOut(dir)` Define o diretório de saída dos recursos para a compilação local.
- `setCdnPrefix(prefix)` Define o prefixo do endereço dos recursos, completando a barra no final.
- `setSuffix(suffix)` Especifica um sufixo unificado; `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` e `setBinSuffix` sobrepõem individualmente o sufixo por tipo de recurso.
- `setEmit(emit)` Personaliza a gravação de recursos estáticos. O callback recebe `(buf, kind, ext, hash)` e retorna a chave do recurso. As chaves de Markdown devem manter a extensão `.md`.
- `setS3Hooks(false)` faz o publicador externo assumir o controle de dois grupos de objetos, pulando os callbacks de publicação na configuração.
- `setConcurrency(n = 16)` limita a concorrência dos callbacks de escrita de recursos personalizados. As escritas internas em memória e em disco são executadas diretamente.

### Pré-visualização e callbacks

- `setPreview(enable)` Inicia um serviço local de pré-visualização após a compilação.
- `setHost(host)` e `setPort(port)` Especificam o endereço e a porta de escuta da pré-visualização; se omitidos, usam `preview.host` e `preview.port` da configuração.
- `setTranslate(translate)` Registra uma função de tradução. Quando a tradução é ativada, `translate(conf)` é chamada antes da compilação.
- `setPublish(publish)` registra a função de publicação de componentes. A chamada `publish(conf, comp_li, version, dict_map)` é feita apenas quando `page` tem a visualização de componentes habilitada e existem componentes oficiais. O diretório de saída deve ser gravado em `conf.out_dir` desta tarefa. `dict_map` fornece dicionários já resolvidos, organizados por diretório de componente.

## Publicação externa

Importa `release` de `@webc.site/site`. Use `const [url, compile] = release(cwd)` para ler o endereço do site e, após corresponder ao domínio de recursos, chame `await compile(cdn_prefix, progress)`. O `progress` opcional recebe o nome da fase e a quantidade.

Ambas as etapas compartilham a mesma leitura de `site.nt`. O construtor retorna `[assets, pages, lang_li]`; o chamador é responsável pelo upload, pulando o callback de publicação do site.

## Resultados da compilação

Roteamento, demonstração e dicionário compartilham o mesmo escopo de publicação. O site de exibição é escaneado a partir de componentes oficiais e do ponto de entrada do site; o site de negócios coleta componentes apenas seguindo referências do site. Referências diretas ou indiretas a rascunhos reportam a cadeia de dependências. A renderização no servidor e a distribuição de componentes reutilizam o mesmo conjunto de dicionários. A construção de produção fornece diretamente ao empacotador o código-fonte de entrada, lendo scripts e estilos do grafo de dependências da entrada. Apenas o serviço de desenvolvimento e `webc gen` gravam em `site/.gen`.

`page` e `s3` compartilham o fluxo de geração de ícones, arquivos estáticos e scripts de threads de serviço. Os arquivos estáticos são verificados junto com os estilos da configuração; links simbólicos que apontam para recursos de rascunho interrompem a construção. A construção em disco copia diretamente os arquivos estáticos comuns; os ícones gerados são gravados apenas no diretório de saída. O pacote de componentes de `page` consome diretamente a lista de downloads e os arquivos em memória. Sites de negócios comuns não geram diretórios de componentes nem pontos de entrada de demonstração. `app` serializa os dados das páginas por idioma e, após o empacotamento, grava os dados como parâmetros no script offline, evitando que o empacotador processe os dados de todas as páginas do site.

`await job.build()` retorna o resumo desta compilação:

- `mode`: modo de compilação atual.
- `page` e `app` retornam `out_dir` e `cdn_out_dir`.
- O modo S3 retorna `s3: [assets, pages]`. Eles correspondem, respectivamente, a um domínio de recursos independente e ao site principal, sendo salvos por chave de objeto como `[Buffer, tipo MIME, resumo completo?]`. O gravador de recursos embutido fornece o resumo completo para o publicador reutilizar; os resumos de páginas e resultados de gravação personalizados são calculados pelo publicador. A chave da página inicial é `index.html`; as chaves das páginas iniciais por idioma e de documentos têm formato como `zh`, `zh/doc/dev`, com tipo `text/html; charset=utf-8`.
- `comp_li`: lista de nomes dos componentes incluídos na compilação.
- `lang_li`：Lista de idiomas deste site, na ordem do menu de idiomas.
- `route_li`: lista de caminhos de saída das páginas, sem o prefixo do idioma.
- `lang_hash_li`: lista de hashes de recursos `[i18n_hash, data_hash]` por idioma.
- `cdn_prefix` é o prefixo de endereço de recurso compartilhado por scripts, dados, dicionários e fontes.
- `font_math_key`: endereço da fonte matemática usada em páginas com fórmulas; se não houver fórmulas, é uma string vazia.
- `emit_cnt` e `dedup_cnt`: quantidade de recursos gravados e após a deduplicação.
- `page_count`: número de páginas normalizadas, sem contar cópias por idioma e páginas de redirecionamento.
- `any_math`: indica se há páginas que precisam carregar a fonte matemática.
- `favicon_generated`: indica se o ícone do site foi regenerado nesta compilação.
- Ao ativar a visualização prévia, são retornados adicionalmente `url` e `server`; use `server.stop()` para encerrar o serviço.

## Configurações do site

A configuração padrão vem de `site/site.nt`. Campos básicos:

```nt
url: https://webc.site
name: WebC
author: WebC
from: zh

lang:
  default: en
  order:
    - en
    - zh
out: dist/site
tran: false
li:
  github: https://github.com/anydb-run/webc
  atomgit: https://atomgit.com/anydb/webc

doc_comp:
  - Code
  - H1
  - Md
  - O

preview:
  host: 127.0.0.1
  port: 4173

css:
  - https://cdn.jsdmirror.com/npm/18s@0.2.26/_.css

math:
  font: https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css

md:
  href_base: https://atomgit.com/anydb/webc/blob/main/
  dir_base: https://atomgit.com/anydb/webc/tree/main/
  img_base: https://atomgit.com/anydb/webc/raw/main/
  ext_blank: true

favicon:
  bg: #ffffff
  pad: 12
  name: WebC
  short_name: WebC
  theme: #db191f
```

- `url` é o endereço raiz do site; `name` e `author` são usados nas metainformações das páginas.
- `from` especifica o idioma de origem. O construtor descobre páginas a partir do diretório desse idioma, lê o estado de publicação e registra a data de modificação do texto original.
- `lang.default` especifica o idioma utilizado quando o visitante não possui um idioma correspondente, com valor padrão `en`, e deve estar presente na lista de idiomas do site. Ao acessar páginas sem prefixo de idioma, primeiro verifica a seleção salva, depois o idioma do navegador e, por último, utiliza `lang.default`.
- `lang.order` define os idiomas destacados no topo conforme a ordem da lista. No exemplo anterior, inglês e chinês simplificado são destacados no topo; um mesmo idioma só pode ser indicado uma vez e idiomas desativados são ignorados.
- Os demais idiomas seguem a ordem embutida; idiomas personalizados aparecem ordenados por código no final. Ao omitir `lang.order`, todos os idiomas mantêm a ordem embutida. O compilador gera diretamente a lista `LANG_LI` ordenada; a ordenação não altera `lang.default`.
- `out` especifica o diretório raiz de saída.
- `li` Configura os links externos da barra superior em ordem de escrita. O nome da chave começa com uma letra minúscula e pode conter letras minúsculas, números, hífens e sublinhados, correspondendo ao nome da classe de ícone do [LinkMenu](https://webc.site/zh/ui/LinkMenu). O valor deve ser um endereço HTTP ou HTTPS completo. Se estiver em branco, a entrada é ocultada; se houver apenas um item, o link é aberto diretamente.
- Modelos, dicionários, pontos de entrada e histórico estão localizados, respectivamente, em `pug/`, `i18n/`, `entry/` e `history.csv` no diretório do site.
- `doc_comp` especifica os componentes usados em documentos Markdown; os padrões são `Code`, `H1`, `Md` e `O`.
- `css` é a lista de folhas de estilo globais; o modo `app` as ignora.
- `math.font` é a folha de estilos de fontes carregada em páginas com fórmulas; `md` controla o endereço base dos links do documento, do diretório e das imagens, bem como o comportamento de abrir links externos em nova janela.
- `favicon` controla o arquivo de origem do ícone do site, a cor de fundo, o preenchimento, o nome e a cor do tema; o modo `app` não gera ícones.
- `preview.host` e `preview.port` são os valores padrão do serviço de pré-visualização.
- Por padrão, a página 404 é renderizada com os embutidos `pug/404.pug` e `view/http404.js`; é possível sobrescrever localmente com `site/pug/404.pug` ou `site/view/http404.js`, ou desativar definindo `not_found: false` em `site.nt`.

### Configuração e publicação do destino

Os blocos `page`, `app` e `s3` sobrescrevem respectivamente a configuração do modo correspondente; o `publish.js` no diretório do site exporta por padrão o objeto `{ page, app, s3 }`, que é mesclado na configuração de destino correspondente.

- `prefix` define o prefixo do endereço dos recursos estáticos; `page` usa `/a/` por padrão, e `s3` deve ser configurado com um endereço de origem distinta da do site.
- `cdn_out` Define o diretório de recursos locais, usado apenas na saída local. `suffix` Define a extensão dos recursos. Markdown sempre mantém `.md`.
- `extensionless` controla se o sufixo dos recursos deve ser omitido.
- `importmap` define o mapeamento de dependências externas. Tanto os nomes quanto os endereços devem terminar com `/` ou nenhum dos dois deve terminar com `/`. No modo `app`, todas as dependências devem ser empacotadas antecipadamente; não se pode manter o mapeamento de importação.
- Configure `s3.publish(assets, pages)` no `publish.js`. O construtor coleta o inventário completo em memória e aguarda a conclusão dos callbacks de publicação. Ambos os grupos de objetos usam o caminho como chave e `[Buffer, tipo MIME]` como valor. Sem callbacks configurados, apenas o build é realizado.
- O S3 gera e comprime HTML por idioma. Os links multilíngue são escritos no sitemap.
- A figura da tela inicial é mantida em [wait.svg](../../src/svg/wait.svg). Na compilação, apenas uma instância da SVG é incorporada inline; `.W:before` e `.W:after` compartilham o mesmo endereço `data:`, sem necessidade de requisições adicionais de imagem. Os dois anéis giram em velocidades diferentes, conferindo à borda interna uma sensação de fluxo. Modificar a figura altera todo o HTML que a utiliza.
- A entrada fixa `/B.js` primeiro registra os mapeamentos de importação e, em seguida, carrega em paralelo os estilos e os scripts de módulo. Ao final de todas as requisições, a classe `W` é removida de `body`. Quando o sistema está configurado para reduzir efeitos dinâmicos, a figura permanece estática; com scripts desativados, o conteúdo estático é exibido diretamente.
- Ao publicar, defina o `Content-Type` com base no tipo de objeto. Primeiro, faça o upload dos recursos de hash. Na primeira integração, escreva primeiro o `B.js`, depois a página normal e a página inicial. Em publicações subsequentes, alterne o `B.js` após a página inicial. Defina `Cache-Control: no-store` para `/B.js` e faça com que o CDN e as threads de trabalho do servidor ignorem o cache.
- `webc site s3 --preview` serve as páginas e recursos estáticos diretamente da memória, pulando os callbacks de publicação. Exceto pela raiz, URLs com barra no final redirecionam com 301 para a versão sem barra, preservando os parâmetros de consulta.

### Navegação e roteamento

Navegações internas determinam a barra lateral necessária com base na rota; o conteúdo principal e a barra lateral são lidos em paralelo. A barra lateral e a busca de um mesmo endereço compartilham a solicitação em andamento, que só é abortada após a saída do último leitor. O aplicativo offline lê diretamente os dados incorporados.

Os campos `nav` e `route` usam o caminho de saída `out` como chave; as entradas em `nav` aparecem na barra superior na ordem de escrita, e a correspondência de destaque usa o prefixo estático de `out` (ex.: `doc/{path}` corresponde a `doc` e `doc/*`). Entradas de `nav` com placeholders devem especificar explicitamente `href` (ex.: `href: doc`).

Os campos suportados por cada entrada são:

- `i18n`: usado apenas em `nav`, é a chave de tradução; o valor padrão é `out`.
- `href`: usado apenas em `nav`, é o caminho de saída do destino do link de navegação; o valor padrão é `out`.
- `src`: template do arquivo de origem, suporta `{lang}`, `{name}` e `{path}`. Se omitido, é tratado como página virtual com apenas saída.
- `view`: nome da visualização a renderizar, com `doc` como padrão.
- `ignore`: lista de nomes de arquivos ou caminhos relativos a ignorar.
- `rss`: ao definir como `true`, inclui o RSS padrão; também é possível especificar o nome do canal.
- `back`: destino de retorno, contém `out`, chave de tradução `i18n` e `mode` (`all` ou `mob`).
- `href_base`, `dir_base`, `img_base`: sobrepõem os endereços base dos links do documento, do diretório e das imagens.
- `ext_blank`: sobrepõe a definição de abrir links externos em nova janela.

As rotas de documentação usam uniformemente `doc/{path}` e `href: doc`:

- O `README.md` é consolidado na rota do diretório (o `README.md` na raiz gera `doc`; o `<dir>/README.md` em subdiretórios gera `doc/<dir>`).
- Sempre que o site definir uma rota `doc/*` que contenha `{lang}`, é obrigatório declarar uma ordem de sidebar não vazia em `<doc_root>/index.nt` (aceita lista plana ou mapa aninhado; os itens podem omitir o sufixo `.md`). Se ausente ou vazio, a construção é interrompida imediatamente.
- Quando o `index.nt` omite o `README`, a página inicial de documentação `doc` permanece fixada no topo; páginas não listadas são adicionadas ao final em ordem alfabética por caminho.
- Se um `name.md` em subdiretório, após remover o frontmatter, contiver apenas um título de nível 1 (`# Título`), ele funciona como rótulo de grupo do diretório e não gera página independente; quando a tradução não existe, usa-se o título na língua de origem como fallback. Um `name.md` com corpo de texto é tratado como página comum.

As páginas são classificadas de forma estável pelo caminho de saída; para cada saída, somente a primeira origem correspondente é preservada.

- Na publicação, `publish: false` no cabeçalho do arquivo-fonte exclui a rota, o componente, o dicionário e o índice multilíngue correspondentes. Se um componente público ou sua demonstração referenciar um rascunho direta ou indiretamente, a construção enumerará a cadeia de dependências e será interrompida.
- Quando a tradução de uma página já publicada estiver ausente, vazia ou marcada individualmente como rascunho, a construção agregará os erros e manterá o diretório de publicação original. Palavras ausentes no dicionário também impedem a publicação.
- Modo de desenvolvimento (`webc dev`): páginas e componentes marcados com `publish: false` continuam exibindo descrição, corpo e demonstrações, e recebem a etiqueta "Não publicado" no cartão e no título, mas não são incluídos em `llms.txt`, `sitemap.xml` nem no RSS. A ausência de traduções não afeta a navegação pelos idiomas já disponíveis; ao acessar um caminho de idioma não traduzido de documento ou blog, a resposta é 404.

## Índice multilíngue

Em `site.nt`, defina `url` como o endereço completo do site oficial, por exemplo `https://webc.site`. Tanto `page` quanto `s3` publicam o índice de idiomas e o mapa do site no site principal. O servidor de desenvolvimento usa o caminho de `page`. Aplicações offline geram apenas `index.html` e `app.js`.

- `/llms.txt` lista as entradas de índice por idioma, com o idioma padrão de acesso em primeiro lugar.
- `/zh/llms.txt` agrupa por documentação, blog e componentes, listando títulos, resumos e endereços Markdown. Para outros idiomas, substitua `zh` pelo código de idioma correspondente.
- `/sitemap.xml` é o índice geral submetido aos mecanismos de busca. Cada idioma parte de um arquivo como `/zh/sitemap.xml.gz` e, ao ultrapassar 50.000 URLs ou 50 MiB após descompressão, continua gerando shards como `sitemap-2.xml.gz`. Na implantação, os arquivos gzip são fornecidos como estão, evitando compressão adicional.
- Cada registro do mapa do site inclui apenas endereços canônicos de páginas web, listando as traduções disponíveis e o `x-default` apontando para `lang.default`. Quando o texto original possui histórico, o campo `lastmod` é preenchido. Traduções sem registro de modificação próprio omitem esse campo.

### Conteúdo principal do Markdown

Apenas páginas com arquivos de origem exportam o conteúdo principal. A compilação remove os metadados do cabeçalho; arquivos do repositório e imagens reutilizam o endereço base do `md`.

- `page` fornece diretamente arquivos como `/zh/index.md`, `/zh/doc/dev.md` etc. O conteúdo principal pode se interligar por meio desses caminhos.
- No modo S3, o conteúdo é colocado na coleção de recursos com a chave `<hash>.md` e o tipo `text/markdown; charset=utf-8`. O construtor determina primeiro o endereço do conteúdo e, em seguida, gera as páginas e o índice que referenciam esse endereço.
- No modo `s3`, as interligações entre documentos no conteúdo principal apontam para as páginas web do idioma correspondente, evitando que os nomes de arquivo de dois documentos dependam um do outro. A página web fornece o endereço do Markdown da versão atual.

A primeira tela e as navegações subsequentes compartilham as tarefas de carregamento de módulos pelo número de visão. Ao alternar entre artigos, o código da visão já carregado é reaproveitado, enquanto o conteúdo da página e o estado de montagem continuam sendo gerenciados pela página atual. Em caso de falha no carregamento, a próxima navegação solicitará novamente o módulo.

As páginas web apontam para o índice de idioma via `rel="describedby"` e para o conteúdo via `rel="alternate" type="text/markdown"`. Ao alternar entre páginas ou idiomas, o endereço canônico, os cross-links de idioma, os resumos de compartilhamento e os dados estruturados são atualizados em sincronia. Páginas 404 são marcadas como `noindex`.

Referências de formato: [proposta llms.txt](https://llmstxt.org/), [protocolo de mapas do site](https://www.sitemaps.org/protocol.html) e [guia do Google para páginas web multilíngue](https://developers.google.com/search/docs/specialty/international/localized-versions).

## Arquivos públicos

O diretório `public/` na raiz do projeto corresponde ao caminho raiz do site. Durante o desenvolvimento, o Rsbuild fornece os arquivos; `page` os copia para o diretório de saída, e o modo S3 os lê para o conjunto de objetos do site principal. Aplicativos offline não incluem esses arquivos.

- O ícone do site lê `logo.svg` no diretório do site. A compilação local copia o arquivo de origem para `public/favicon.svg`. O modo S3 gera um objeto com o mesmo nome em memória. Ambos os modos geram `favicon.ico`, PNG e o manifesto do aplicativo. O navegador lê o ícone da aba a partir de `/favicon.ico`.
- Ao varrer as rotas, o servidor de desenvolvimento lê apenas o texto-fonte; as traduções do idioma correspondente só são lidas ao acessar uma página, diretório ou índice. Tanto as traduções quanto os resultados de tradução ausente ficam em cache até a próxima varredura. Antes da publicação, as traduções de todas as páginas ainda são verificadas.
- O servidor de desenvolvimento consolida os salvamentos realizados em um intervalo breve nas pastas de site, componentes e extensões em uma única varredura. A varredura é executada sequencialmente e, ao concluir com êxito, as rotas são alternadas. Em caso de erro de configuração, as páginas atuais são mantidas; após a correção, basta salvar novamente para reexecutar a varredura.
- O servidor de desenvolvimento monitora o arquivo de origem do ícone. Após o salvamento, os ícones são regenerados automaticamente e a página é notificada para atualizar. Se o SVG não puder ser analisado temporariamente, a versão anterior do ícone é mantida; após a correção, a atualização retoma.
- O manifesto do aplicativo fornece ícones transparentes e recortáveis de 192 e 512 pixels, respectivamente. O ícone recortável e o ícone de toque da Apple usam `favicon.bg` como cor de fundo. `favicon.pad` representa o preenchimento unilateral em uma tela de 64 unidades, com valor padrão de 12. O ícone recortável deve ter pelo menos 14 de preenchimento para garantir que os quatro cantos do padrão quadrado permaneçam dentro da [área de segurança circular](https://www.w3.org/TR/appmanifest/#icon-masks).
- Envie o arquivo de origem do ícone, a configuração do site e os arquivos públicos mantidos manualmente. Os ícones e o manifesto do aplicativo gerados automaticamente em `public/` não precisam ser enviados; os nomes dos arquivos estão descritos no `.gitignore` da raiz do projeto.
- Na primeira inicialização, um `robots.txt` ausente será criado; posteriormente, as alterações manuais serão mantidas. Ao alterar o domínio, atualize simultaneamente o endereço do mapa do site nele contido.
- É possível colocar o arquivo de verificação de domínio em `public/`. O mapa do site e o RSS são gerados com base no roteamento e não exigem manutenção manual.

## Exportação auxiliar

Ao importar por caminho, as seguintes interfaces auxiliares de compilação também são expostas:

- `confLoad(options)` de `@webc.site/site/conf.js`: os parâmetros incluem `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless`, `importmap`, retornando a configuração do site normalizada.
- `@webc.site/site/dev.js` exporta por padrão a função de inicialização do servidor de desenvolvimento, com parâmetros que incluem `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `cache_dir`, `port`, `host`.
- `routeScan(conf)` em `@webc.site/site/route.js`: retorna `{ use_ui, dict_dir_li, lang_li, comp_li, page_li, doc_groups, doc_order }`. Páginas com arquivo-fonte leem o conteúdo principal por meio de `page.source.text(lang)`. Os locais que antes chamavam `text.get(lang)` passam a chamar essa função; para verificar se há tradução, compara com `undefined`.
- A [ferramenta de linha de comando](https://www.npmjs.com/package/@webc.site/cli) já está configurada com os callbacks de tradução e publicação de componentes.
