# Interfaz de construción do sitio

Constrúe a configuración do sitio, os documentos Markdown, as demostracións de compoñentes e os recursos públicos nun sitio estático desplegable, xerando ademais illas interactivas cargadas baixo demanda, paquetes de idioma, mapas do sitio e iconas. Admite os tres modos `page`, `app` e `s3`.

Impórtase `init` desde `@webc.site/site` e pásase o directorio raíz do proxecto. Cada chamada a `init(cwd)` crea unha tarefa independente. Despois de chamar baixo demanda a `setXxx`, executa `await job.build()`. Por defecto, léese `site/site.nt` e o modo de construción é `page`. Todos os métodos de configuración devolven a tarefa actual, polo que se poden encadear.

## Uso

Demostración extraída de [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/site/examples/basic.js):

```js
import { init } from '@webc.site/site'

// Xera a saída de páxinas estáticas sen executar traducións nin gravar o historial
const job = init(process.cwd())
    .setMode('page')
    .setOut('dist/site')
    .setTran(false)
    .setWriteHistory(false),
  { out_dir, page_count } = await job.build()

console.log(out_dir, page_count)
```

## Métodos da tarefa

### Entrada e modo de construción

- `init(cwd = process.cwd())` crea unha tarefa de construción independente.
- `setConf(path)` especifica o ficheiro de configuración do sitio; se se omite, léese `site/site.nt`.
- `setSiteDir(dir)` especifica o directorio do sitio; por defecto é `site`.
- `setUiDir(dir)` especifica o directorio dos compoñentes; se se omite, utilízase `ui_dir` ou `ui` da configuración.
- `setFromLang(lang)` especifica o idioma de orixe; se se omite, utilízase `from` ou `zh` da configuración.
- `setMode(mode)` selecciona `page`, `app` ou `s3`; por defecto é `page`.
- `setOut(dir)` especifica o directorio raíz de saída; se se omite, utilízase `out` da configuración. A saída real sitúase en `<out>/<mode>` e, en `s3`, ademais en `www` dentro del. A construción limpa o directorio de saída do modo actual.
- `setCacheDir(dir)` especifica o directorio raíz da caché; por defecto é `.cache/webc-site`.
- `setExt(ext)` establece a extensión das rutas das páxinas; por defecto é unha cadea baleira. O modo `app` nunca engade extensións.
- `setImportmap(enable = true)` controla se se utiliza o mapeo de importación da configuración; por defecto está activado.
- `setExtensionless(enable)` controla se se omite a extensión dos recursos estáticos; se se omite, utilízase o valor da configuración. En `s3` omítense por defecto.
- `setTran(enable)` controla se se chama á devolución de chamadas de tradución antes da construción; se se omite, utilízase `tran` da configuración.
- `setWriteHistory(enable = true)` controla se se escribe o historial das páxinas; ao desactivalo, só se le o historial existente.

### Recursos estáticos

- `setCdnOut(dir)` establece o directorio de saída dos recursos.
- `setCdnPrefix(prefix)` establece o prefixo das URLs dos recursos e engade unha barra final se non a hai.
- `setSuffix(suffix)` especifica un sufixo común. `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` e `setBinSuffix` sobreescriben por separado o sufixo correspondente a cada tipo de recurso.
- `setEmit(emit)` permite personalizar a gravación de recursos. `emit(buf, kind, ext, hash)` recibe o contido do recurso, o número do tipo, a extensión e o hash do contido, e devolve a clave do recurso. Se se omite, grava os recursos no directorio correspondente; no modo `s3` tamén chama a `upload(key, buf, mime)`.
- `setConcurrency(n = 16)` establece o número de recursos que se gravan en paralelo.

### Vista previa e devolucións de chamadas

- `setPreview(enable)` inicia un servizo local de vista previa despois da construción.
- `setHost(host)` e `setPort(port)` especifican o enderezo e o porto de escoita da vista previa; se se omiten, utilízanse `preview.host` e `preview.port` da configuración.
- `setTranslate(translate)` rexistra unha función de tradución. Se a tradución está activada, chámase a `translate(conf)` antes da construción.
- `setPublish(publish)` rexistra unha función de publicación de compoñentes. No modo `page` chámase a `publish(conf, cacheDir, version)`.

## Resultados da construción

`await job.build()` devolve un resumo da construción actual:

- `mode`: modo de construción actual.
- `out_dir` e `cdn_out_dir`: rutas absolutas do directorio raíz do sitio e do directorio de recursos estáticos.
- `comp_li`: lista dos nomes dos compoñentes incluídos na construción.
- `lang_li`: lista dos idiomas construídos.
- `route_li`: lista das rutas de saída das páxinas, sen o prefixo do idioma.
- `lang_hash_li`: lista de hashes dos recursos `[i18n_hash, data_hash]` para cada idioma.
- `pfx_li`: prefixos dos catro tipos de recursos `[asset, data, i18n, font]`.
- `font_math_key`: URL da fonte matemática utilizada nas páxinas con fórmulas; se non hai fórmulas, é unha cadea baleira.
- `emit_cnt` e `dedup_cnt`: número de recursos gravados e tras eliminar duplicados.
- `page_count`: número de páxinas canónicas, sen contar as copias por idioma nin as de redirección.
- `any_math`: indica se hai páxinas que requiren cargar fontes matemáticas.
- `favicon_generated`: indica se se rexenerou a icona do sitio nesta construción.
- Cando a vista previa está activada, devólvense ademais `url` e `server`; para deter o servizo, chámase a `server.stop()`.

## Configuración do sitio

A configuración por defecto provén de `site/site.nt`. Campos básicos:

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

- `url` é a URL raíz do sitio; `name` e `author` utilízanse para a metainformación das páxinas.
- `from`, `out`, `ui_dir` e `ext` proporcionan valores predeterminados para a construción, que poden ser sobreescritos polos métodos da tarefa.
- `pug`, `view`, `i18n`, `entry`, `history` e `public` son rutas relativas ao directorio do sitio ou á raíz do proxecto.
- `doc_comp` especifica os compoñentes utilizados nos documentos Markdown; por defecto son `Code`, `H1`, `Md` e `O`.
- `css` é unha lista de follas de estilo globais, que se ignora no modo `app`.
- `math.font` é a folla de estilos de fontes cargada nas páxinas con fórmulas; `md` controla os enderezos base das ligazóns do documento, do índice e das imaxes, e o comportamento das ligazóns externas en nova fiestra.
- `favicon` controla o ficheiro orixe do icono do sitio, a cor de fondo, o baleiro, o nome e a cor temática; o modo `app` non xera iconos.
- `preview.host` e `preview.port` son os valores predeterminados do servizo de vista previa.
- `not_found.view` especifica a vista da páxina 404; se se omite, compróbase a existencia de `pug/404.pug`.

### Configuración de destino e publicación

As seccións `page`, `app` e `s3` sobreescriben a configuración do modo correspondente; o módulo JS ao que apunta `publish` exporta por defecto o obxecto `{ page, app, s3 }`, que se fusiona coa configuración de destino correspondente.

- `prefix` establece o prefixo dos enderezos dos recursos estáticos; `page` usa por defecto `/a/`, mentres que `s3` debe configurarse cun enderezo dunha orixe distinta á do sitio.
- `cdn_out` establece o directorio de saída dos recursos estáticos, `suffix` establece o sufixo dos recursos e `ext` establece a extensión da ruta da páxina.
- `extensionless` controla se se omite o sufixo dos recursos.
- `importmap` establece o mapeo das dependencias externas. Tanto os nomes como os enderezos deben rematar en `/` ou non rematar en `/`. O modo `app` debe empaquetar previamente todas as dependencias e non pode conservar o mapeo de importacións.
- `s3.upload` recibe a clave, o contido e o tipo MIME dos recursos para subilos; se se omite, só se escriben no directorio local.

### Navegación e enrutamento

`nav` define os elementos de navegación; cada un inclúe `key`, `href` e, opcionalmente, `match`. `key` corresponde á clave de tradución, `href` é a ruta de saída da páxina de destino e `match` emprégase para determinar se o elemento actual está destacado.

`route` define a orixe e a saída das páxinas; cada campo é o seguinte:

- `src`: modelo do ficheiro de orixe, que admite `{lang}`, `{name}` e `{path}`. Se se omite, considérase unha páxina que só ten saída.
- `out`: modelo da ruta de saída, no que se poden usar os mesmos marcadores de posición que en `src`.
- `view`: nome da vista de renderizado; por defecto, `doc`.
- `ignore`: lista de nomes de ficheiros ou rutas relativas que se ignoran.
- `rss`: se se establece en `true`, inclúese no RSS predeterminado; tamén se pode indicar o nome dun canle.
- `back`: destino de retorno; inclúe `out`, a clave de tradución `label` e `mode` (`all` ou `mob`).
- `href_base`, `dir_base` e `img_base`: sobreescriben os enderezos base das ligazóns do documento, do índice e das imaxes.
- `ext_blank`: sobreescribe se as ligazóns externas se abren en nova fiestra.

As páxinas Markdown con `publish: false` no Frontmatter omítese. As páxinas ordénanse de maneira estable segundo a ruta de saída; para unha mesma saída só se conserva a primeira orixe que coincide.

## Ficheiros públicos

O directorio `public/` na raíz do proxecto corresponde á ruta raíz do sitio web. Durante o desenvolvemento, Rsbuild serve os ficheiros directamente; ao compilar `page` e `s3`, cópianse ao directorio raíz do sitio. O modo `app` sen conexión non inclúe estes ficheiros.

- O icono do sitio léese por defecto de `site/logo.svg`; pódese usar `favicon.src` para especificar unha ruta relativa ao ficheiro de configuración do sitio. Na compilación, o ficheiro orixe cópase tal cal como `public/favicon.svg` e xéranse `favicon.ico`, unha versión PNG e a lista de aplicacións. O navegador obtén o icono da pestana de `/favicon.ico`.
- O servidor de desenvolvemento supervisa o ficheiro orixe do icono. Despois de gardalo, rexéranse os iconos automaticamente e notifícase á páxina para que se actualice. Se o SVG non se pode analizar provisionalmente, consérvase a versión anterior do icono; unha vez corrixido, continúan as actualizacións.
- A lista de aplicacións fornece iconas transparentes e iconas recortables a 192 e 512 píxeles, respectivamente. As iconas recortables e as iconas táctiles de Apple usan `favicon.bg` como cor de fondo. `favicon.pad` representa o baleiro dun só lado nunha canva de 64 unidades; por defecto é 12. As iconas recortables deben deixar polo menos 14 para garantir que as catro esquinas do deseño cadrado estean tamén dentro da [zona segura circular](https://www.w3.org/TR/appmanifest/#icon-masks).
- Suba o ficheiro orixe do icono, a configuración do sitio e os ficheiros públicos mantidos manualmente. Os iconos e a lista de aplicacións xerados automaticamente en `public/` non requiren suba; os nomes dos ficheiros figuran no `.gitignore` da raíz do proxecto.
- Na primeira execución créase o `robots.txt` ausente; despois consérvanse as modificacións manuais. Ao cambiar o dominio, actualice tamén o enderezo do mapa do sitio nel.
- Pódese colocar o ficheiro de verificación do dominio en `public/`. O mapa do sitio e o RSS xéranse segundo as rutas, polo que non requiren mantemento manual.

## Exportacións auxiliares

Ao importar por ruta, tamén se expoñen as seguintes interfaces auxiliares de compilación:

- `confLoad(options)` de `@webc.site/site/conf.js`: os parámetros inclúen `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `ext`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless` e `importmap`; devolve a configuración do sitio normalizada.
- O módulo `@webc.site/site/dev.js` exporta por defecto a función de inicio do servidor de desenvolvemento; os parámetros inclúen `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `ext`, `cache_dir`, `port` e `host`.
- `routeScan(conf)` de `@webc.site/site/route.js`: devolve `{ comp_li, lang_li, page_li }`.
- `publicCopy({ public_dir, out_dir, worker_file })` de `@webc.site/site/public.js` copia os ficheiros públicos e compila o Service Worker; `faviconWatch(conf, cache_dir, reload)` supervisa o ficheiro orixe do icono.
- `historyRead(csv_path)` de `@webc.site/site/history.js` lê o historial de páxinas; `historySync(csv_path, item_li, cwd, now_iso?)` fusiona e escribe o historial.
- A [ferramenta de liña de comandos](https://www.npmjs.com/package/@webc.site/cli) xa ten configuradas as devolucións de chamada para a tradución e a publicación de compoñentes.
