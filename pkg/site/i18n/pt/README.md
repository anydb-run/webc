# Interface de construção do site

Constrói a configuração do site, documentos Markdown, demonstrações de componentes e recursos públicos em um site estático implantável, gerando também ilhas interativas carregadas sob demanda, pacotes de idioma, mapas do site e ícones. Suporta os três modos: `page`, `app` e `s3`.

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
- `setUiDir(dir)` Especifica o diretório de componentes; se omitido, usa `ui_dir` ou `ui` da configuração.
- `setFromLang(lang)` Especifica o idioma de origem; se omitido, usa `from` ou `zh` da configuração.
- `setMode(mode)` Seleciona `page`, `app` ou `s3`, padrão `page`.
- `setOut(dir)` Especifica o diretório raiz de saída; se omitido, usa `out` da configuração. A saída real fica em `<out>/<mode>` e, no `s3`, adicionalmente em `www` sob ele. A compilação limpa o diretório de saída do modo atual.
- `setCacheDir(dir)` Especifica o diretório raiz de cache, padrão `.cache/webc-site`.
- `setExt(ext)` Define a extensão de roteamento de páginas, padrão string vazia; o modo `app` nunca adiciona extensão.
- `setImportmap(enable = true)` Controla se o mapa de importação da configuração é usado, padrão habilitado.
- `setExtensionless(enable)` Controla se os sufixos de recursos estáticos são omitidos; se omitido, usa o valor da configuração; em `s3` é omitido por padrão.
- `setTran(enable)` Controla se o callback de tradução é chamado antes da compilação; se omitido, usa `tran` da configuração.
- `setWriteHistory(enable = true)` Controla se o histórico de páginas é gravado; ao desativar, apenas o histórico existente é lido.

### Recursos estáticos

- `setCdnOut(dir)` Define o diretório de saída de recursos.
- `setCdnPrefix(prefix)` Define o prefixo do endereço dos recursos, completando a barra no final.
- `setSuffix(suffix)` Especifica um sufixo unificado; `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` e `setBinSuffix` sobrepõem individualmente o sufixo por tipo de recurso.
- `setEmit(emit)` Personaliza a gravação de recursos. `emit(buf, kind, ext, hash)` recebe o conteúdo do recurso, o número do tipo, a extensão e o hash do conteúdo, retornando a chave do recurso. Se omitido, grava no diretório de recursos; no modo `s3` também chama `upload(key, buf, mime)`.
- `setConcurrency(n = 16)` Define o número de gravações simultâneas de recursos.

### Pré-visualização e callbacks

- `setPreview(enable)` Inicia um serviço local de pré-visualização após a compilação.
- `setHost(host)` e `setPort(port)` Especificam o endereço e a porta de escuta da pré-visualização; se omitidos, usam `preview.host` e `preview.port` da configuração.
- `setTranslate(translate)` Registra uma função de tradução. Quando a tradução é ativada, `translate(conf)` é chamada antes da compilação.
- `setPublish(publish)` Registra uma função de publicação de componentes. No modo `page`, chama `publish(conf, cacheDir, version)`.

## Resultados da compilação

`await job.build()` retorna o resumo desta compilação:

- `mode`: modo de compilação atual.
- `out_dir` e `cdn_out_dir`: caminhos absolutos do diretório raiz do site e do diretório de recursos estáticos.
- `comp_li`: lista de nomes dos componentes incluídos na compilação.
- `lang_li`: lista de idiomas da compilação.
- `route_li`: lista de caminhos de saída das páginas, sem o prefixo do idioma.
- `lang_hash_li`: lista de hashes de recursos `[i18n_hash, data_hash]` por idioma.
- `pfx_li`: prefixos dos quatro tipos de recursos `[asset, data, i18n, font]`.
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
out: dist/site
ui_dir: ui
pug: pug
view: view
i18n: i18n
entry: entry
history: history.csv
public: public
publish: publish.js
tran: false
doc_comp:
  - Code
  - H1
  - Md
  - O

preview:
  host: 127.0.0.1
  port: 4173

not_found:
  view: http404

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
  src: logo.svg
  bg: #ffffff
  pad: 12
  name: WebC
  short_name: WebC
  theme: #db191f
```

- `url` é o endereço raiz do site; `name` e `author` são usados nas metainformações das páginas.
- `from`, `out`, `ui_dir` e `ext` fornecem valores padrão para a compilação, que podem ser substituídos pelos métodos da tarefa.
- `pug`, `view`, `i18n`, `entry`, `history` e `public` são caminhos relativos ao diretório do site ou à raiz do projeto.
- `doc_comp` especifica os componentes usados em documentos Markdown; os padrões são `Code`, `H1`, `Md` e `O`.
- `css` é a lista de folhas de estilo globais; o modo `app` as ignora.
- `math.font` é a folha de estilos de fontes carregada em páginas com fórmulas; `md` controla o endereço base dos links do documento, do diretório e das imagens, bem como o comportamento de abrir links externos em nova janela.
- `favicon` controla o arquivo de origem do ícone do site, a cor de fundo, o preenchimento, o nome e a cor do tema; o modo `app` não gera ícones.
- `preview.host` e `preview.port` são os valores padrão do serviço de pré-visualização.
- `not_found.view` especifica a visualização da página 404; se omitido, verifica-se se `pug/404.pug` existe.

### Configuração e publicação do destino

As seções `page`, `app` e `s3` sobrepõem a configuração do modo correspondente; o módulo JS apontado por `publish` exporta por padrão o objeto `{ page, app, s3 }`, que é mesclado à configuração do destino correspondente.

- `prefix` define o prefixo do endereço dos recursos estáticos; `page` usa `/a/` por padrão, e `s3` deve ser configurado com um endereço de origem distinta da do site.
- `cdn_out` define o diretório de saída dos recursos estáticos; `suffix` define o sufixo dos recursos; `ext` define a extensão do roteamento das páginas.
- `extensionless` controla se o sufixo dos recursos deve ser omitido.
- `importmap` define o mapeamento de dependências externas. Tanto os nomes quanto os endereços devem terminar com `/` ou nenhum dos dois deve terminar com `/`. No modo `app`, todas as dependências devem ser empacotadas antecipadamente; não se pode manter o mapeamento de importação.
- `s3.upload` recebe a chave do recurso, o conteúdo e o tipo MIME para enviar recursos estáticos. Se omitido, apenas grava no diretório local.

### Navegação e roteamento

`nav` define os itens de navegação, cada um contendo `key`, `href` e o opcional `match`. `key` corresponde à chave de tradução, `href` é o caminho de saída da página de destino e `match` serve para determinar se o item atual deve ser destacado.

`route` define a origem e a saída das páginas; os campos de cada item são os seguintes:

- `src`: modelo do arquivo de origem, com suporte a `{lang}`, `{name}` e `{path}`. Se omitido, a página é considerada como tendo apenas saída.
- `out`: modelo do caminho de saída, que pode usar os mesmos marcadores de posição de `src`.
- `view`: nome da visualização a renderizar, com `doc` como padrão.
- `ignore`: lista de nomes de arquivos ou caminhos relativos a ignorar.
- `rss`: ao definir como `true`, inclui o RSS padrão; também é possível especificar o nome do canal.
- `back`: destino de retorno, contendo `out`, a chave de tradução `label` e `mode` (`all` ou `mob`).
- `href_base`, `dir_base`, `img_base`: sobrepõem os endereços base dos links do documento, do diretório e das imagens.
- `ext_blank`: sobrepõe a definição de abrir links externos em nova janela.

Páginas Markdown com `publish: false` no Frontmatter são ignoradas. As páginas são ordenadas de forma estável pelo caminho de saída; para o mesmo caminho de saída, apenas a primeira origem correspondente é mantida.

## Arquivos públicos

O diretório `public/` na raiz do projeto corresponde ao caminho raiz do site. Em desenvolvimento, os arquivos são fornecidos diretamente pelo Rsbuild; ao compilar para `page` e `s3`, são copiados para o diretório raiz do site. O modo `app` offline não inclui esses arquivos.

- O ícone do site lê por padrão `site/logo.svg`; é possível usar `favicon.src` para especificar um caminho relativo ao arquivo de configuração do site. Em tempo de compilação, o arquivo de origem é copiado como `public/favicon.svg`, e são gerados `favicon.ico`, PNG e o manifesto do aplicativo. O navegador lê o ícone da aba a partir de `/favicon.ico`.
- O servidor de desenvolvimento monitora o arquivo de origem do ícone. Após o salvamento, os ícones são regenerados automaticamente e a página é notificada para atualizar. Se o SVG não puder ser analisado temporariamente, a versão anterior do ícone é mantida; após a correção, a atualização retoma.
- O manifesto do aplicativo fornece ícones transparentes e recortáveis de 192 e 512 pixels, respectivamente. O ícone recortável e o ícone de toque da Apple usam `favicon.bg` como cor de fundo. `favicon.pad` representa o preenchimento unilateral em uma tela de 64 unidades, com valor padrão de 12. O ícone recortável deve ter pelo menos 14 de preenchimento para garantir que os quatro cantos do padrão quadrado permaneçam dentro da [área de segurança circular](https://www.w3.org/TR/appmanifest/#icon-masks).
- Envie o arquivo de origem do ícone, a configuração do site e os arquivos públicos mantidos manualmente. Os ícones e o manifesto do aplicativo gerados automaticamente em `public/` não precisam ser enviados; os nomes dos arquivos estão descritos no `.gitignore` da raiz do projeto.
- Na primeira inicialização, um `robots.txt` ausente será criado; posteriormente, as alterações manuais serão mantidas. Ao alterar o domínio, atualize simultaneamente o endereço do mapa do site nele contido.
- É possível colocar o arquivo de verificação de domínio em `public/`. O mapa do site e o RSS são gerados com base no roteamento e não exigem manutenção manual.

## Exportação auxiliar

Ao importar por caminho, as seguintes interfaces auxiliares de compilação também são expostas:

- `confLoad(options)` em `@webc.site/site/conf.js`: os parâmetros incluem `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `ext`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless` e `importmap`; retorna a configuração do site normalizada.
- `@webc.site/site/dev.js` exporta por padrão a função de inicialização do servidor de desenvolvimento; os parâmetros incluem `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `ext`, `cache_dir`, `port` e `host`.
- `routeScan(conf)` em `@webc.site/site/route.js`: retorna `{ comp_li, lang_li, page_li }`.
- `publicCopy({ public_dir, out_dir, worker_file })` em `@webc.site/site/public.js` copia os arquivos públicos e compila o Service Worker; `faviconWatch(conf, cache_dir, reload)` monitora o arquivo de origem do ícone.
- `historyRead(csv_path)` em `@webc.site/site/history.js` lê o histórico das páginas; `historySync(csv_path, item_li, cwd, now_iso?)` mescla e grava o histórico.
- A [ferramenta de linha de comando](https://www.npmjs.com/package/@webc.site/cli) já está configurada com os callbacks de tradução e publicação de componentes.
