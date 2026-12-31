# Interfaz de construción do sitio

Constrúe documentos Markdown e demostracións de compoñentes nun sitio estático multilingüe ou nunha aplicación sen conexión. O sitio en liña ofrece páxinas prerenderizadas, compoñentes interactivos cargados baixo demanda, un índice de documentación lexible por modelos e un mapa do sitio comprimido.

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
- `setUiDir(dir)` especifica o directorio de compoñentes; o valor predeterminado é `ui`.
- `setFromLang(lang)` especifica o idioma de orixe; se se omite, utilízase `from` ou `zh` da configuración.
- `setMode(mode)` selecciona `page`, `app` ou `s3`; por defecto é `page`.
- `setOut(dir)` Configura os directorios raíz de saída para `page` e `app`. Durante a compilación, escríbese nun directorio temporal do mesmo nivel e só se substitúe `<out>/<mode>` despois de completar as páxinas, os recursos e os paquetes de compoñentes. O directorio de recursos independentes tamén cambia xunto con eles; se o cambio falla, revértese. O modo S3 non crea nin limpa o directorio de saída.
- `setCacheDir(dir)` especifica o directorio raíz da caché; por defecto é `.cache/webc-site`.
- `setImportmap(enable = true)` controla se se utiliza o mapeo de importación da configuración; por defecto está activado.
- `setExtensionless(enable)` controla se se omite a extensión dos recursos estáticos; se se omite, utilízase o valor da configuración. En `s3` omítense por defecto.
- `setTran(enable)` controla se se chama á función de tradución antes da compilación. O modo S3 omite a tradución por defecto; os demais modos leen `tran` da configuración.
- `setWriteHistory(enable = true)` controla se se escribe o historial das páxinas. O modo S3 mantén sempre o historial en modo só de lectura.

### Recursos estáticos

- `setCdnOut(dir)` establece o directorio de saída dos recursos para a compilación local.
- `setCdnPrefix(prefix)` establece o prefixo das URLs dos recursos e engade unha barra final se non a hai.
- `setSuffix(suffix)` especifica un sufixo común. `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` e `setBinSuffix` sobreescriben por separado o sufixo correspondente a cada tipo de recurso.
- `setEmit(emit)` personaliza a gravación de recursos estáticos. A función de devolución de chamadas recibe `(buf, kind, ext, hash)` e devolve a clave do recurso. As claves de Markdown deben conservar a extensión `.md`.
- `setS3Hooks(false)` fai que o publicador externo asuma o control de dous grupos de obxectos e omite as devolucións de chamada de publicación na configuración。
- `setConcurrency(n = 16)` limita o grao de concorrencia das devolucións de chamada de escritura de recursos personalizados。As escrituras integradas en memoria e en disco execútanse directamente。

### Vista previa e devolucións de chamadas

- `setPreview(enable)` inicia un servizo local de vista previa despois da construción.
- `setHost(host)` e `setPort(port)` especifican o enderezo e o porto de escoita da vista previa; se se omiten, utilízanse `preview.host` e `preview.port` da configuración.
- `setTranslate(translate)` rexistra unha función de tradución. Se a tradución está activada, chámase a `translate(conf)` antes da construción.
- `setPublish(publish)` Rexistra a función de publicación de compoñentes. Só se chama a `publish(conf, comp_li, version, dict_map)` cando `page` ten activada a vista de compoñentes e existen compoñentes oficiais. Escriba o `conf.out_dir` desta tarefa. `dict_map` proporciona os dicionarios xa procesados segundo o directorio dos compoñentes.

## Publicación externa

Importa `release` desde `@webc.site/site`. Usa `const [url, compile] = release(cwd)` para ler o enderezo do sitio; despois de facer coincidir o dominio dos recursos, chama a `await compile(cdn_prefix, progress)`. O `progress` opcional recibe o nome da fase e a cantidade.

Os dous pasos comparten o mesmo `site.nt` lido unha soa vez. O construtor devolve `[assets, pages, lang_li]`, e é o chamador quen se encarga da subida, omitindo o callback de publicación do sitio.

## Resultados da construción

Rutas, demostracións e dicionarios comparten o ámbito de publicación. O sitio de presentación escanea desde os compoñentes oficiais e a entrada do sitio; os sitios de negocio só recollen compoñentes seguindo as referencias do sitio. Referenciar borradores directa ou indirectamente informa da cadea de dependencias. A renderización no servidor e a distribución de compoñentes reutilizan o mesmo conxunto de dicionarios. A construción de produción fornece directamente ao empaquetador o código fonte de entrada e le scripts e estilos do grafo de dependencias de entrada. Só o servizo de desenvolvemento e `webc gen` escriben en `site/.gen`.

`page` e `s3` comparten o fluxo de xeración de ícones, ficheiros estáticos e scripts de service worker. Os ficheiros estáticos revísanse xunto cos estilos da configuración; unha ligazón simbólica a un recurso borrador aborta a construción. A construción en disco copia directamente os ficheiros estáticos normais, e os ícones xerados só se escriben no directorio de saída. O paquete de compoñentes de `page` consome directamente en memoria a lista de descargas e os ficheiros. Os sitios de negocio normais non xeran directorios de compoñentes nin entradas de demostración. `app` serializa os datos das páxinas por idioma e, despois de rematar o empaquetado, escribe eses datos como parámetros nun script offline, evitando que o empaquetador analice os datos das páxinas de todo o sitio.

`await job.build()` devolve un resumo da construción actual:

- `mode`: modo de construción actual.
- `page` e `app` devolven `out_dir` e `cdn_out_dir`.
- O modo S3 devolve `s3: [assets, pages]`. Ambos corresponden respectivamente ao dominio independente de recursos e ao sitio principal, e gárdanse por clave de obxecto como `[Buffer, tipo MIME, resumo completo?]`. O escritor de recursos integrado fornece o resumo completo para que o publicador o reutilice; o publicador calcula o resumo das páxinas e dos resultados de escritura personalizados. A clave da páxina de inicio é `index.html`; as claves da páxina de inicio por idioma e dos documentos teñen a forma `zh`, `zh/doc/dev`, e o tipo é `text/html; charset=utf-8`.
- `comp_li`: lista dos nomes dos compoñentes incluídos na construción.
- `lang_li`: Lista dos idiomas deste sitio ordenados segundo a orde do menú de idiomas.
- `route_li`: lista das rutas de saída das páxinas, sen o prefixo do idioma.
- `lang_hash_li`: lista de hashes dos recursos `[i18n_hash, data_hash]` para cada idioma.
- `cdn_prefix` é o prefixo común para os enderezos dos recursos de scripts, datos, dicionarios e tipos de letra.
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

- `url` é a URL raíz do sitio; `name` e `author` utilízanse para a metainformación das páxinas.
- `from` especifica o idioma de orixe. O construtor detecta as páxinas no directorio correspondente a ese idioma, lê o estado de publicación e rexistra a hora da última modificación do texto orixinal.
- `lang.default` especifica o idioma que se emprega cando o visitante non ten ningún idioma correspondente; o valor por defecto é `en`, e debe estar incluído na lista de idiomas do sitio. Ao acceder a páxinas sen prefixo de idioma, primeiro búcase unha selección gardada, despois o idioma do navegador, e por último úsase `lang.default`.
- `lang.order` especifica os idiomas destacados segundo a orde da lista. No exemplo anterior, o inglés e o chinés simplificado están destacados; un mesmo idioma só pode especificarse unha vez e os idiomas non activados omítense.
- Os demais idiomas ordéanse segundo a orde integrada; os idiomas personalizados colócanse ao final, por código. Se se omite `lang.order`, todos os idiomas manteñen a orde integrada. O construtor xera directamente `LANG_LI` ordenado; a ordenación non modifica `lang.default`.
- `out` especifica o directorio raíz de saída.
- `li` Configura as ligazóns externas da barra superior segundo a orde de escritura. O nome da clave comeza cunha letra minúscula e pode conter letras minúsculas, díxitos, guións e subliñados; corresponde ao nome da clase de icona de [LinkMenu](https://webc.site/zh/ui/LinkMenu). O valor é unha dirección HTTP ou HTTPS completa. Se se deixa baleiro, ocúltase a entrada; se só hai un elemento, ábrese directamente a ligazón.
- As plantillas, os dicionarios, os puntos de entrada e o historial atópanse, respectivamente, en `pug/`, `i18n/`, `entry/` e `history.csv` dentro do directorio do sitio.
- `doc_comp` especifica os compoñentes utilizados nos documentos Markdown; por defecto son `Code`, `H1`, `Md` e `O`.
- `css` é unha lista de follas de estilo globais, que se ignora no modo `app`.
- `math.font` é a folla de estilos de fontes cargada nas páxinas con fórmulas; `md` controla os enderezos base das ligazóns do documento, do índice e das imaxes, e o comportamento das ligazóns externas en nova fiestra.
- `favicon` controla o ficheiro orixe do icono do sitio, a cor de fondo, o baleiro, o nome e a cor temática; o modo `app` non xera iconos.
- `preview.host` e `preview.port` son os valores predeterminados do servizo de vista previa.
- Por defecto, a páxina 404 represéntase co `pug/404.pug` e o `view/http404.js` integrados; poden sobrescribirse localmente en `site/pug/404.pug` ou `site/view/http404.js`, ou desactivarse establecendo `not_found: false` en `site.nt`.

### Configuración de destino e publicación

As seccións `page`, `app`, `s3` respectivamente sobrescriben os axustes do modo correspondente; o `publish.js` no directorio do sitio exporta por omisión o obxecto `{ page, app, s3 }`, que se combina cos axustes do obxectivo correspondente.

- `prefix` establece o prefixo dos enderezos dos recursos estáticos; `page` usa por defecto `/a/`, mentres que `s3` debe configurarse cun enderezo dunha orixe distinta á do sitio.
- `cdn_out` establece o directorio local de recursos, usado só para a saída local. `suffix` establece a extensión dos recursos. O Markdown conserva sempre `.md`.
- `extensionless` controla se se omite o sufixo dos recursos.
- `importmap` establece o mapeo das dependencias externas. Tanto os nomes como os enderezos deben rematar en `/` ou non rematar en `/`. O modo `app` debe empaquetar previamente todas as dependencias e non pode conservar o mapeo de importacións.
- En `publish.js`, configúrese `s3.publish(assets, pages)`。O construtor recolle o inventario completo en memoria e agarda a que finalicen as devolucións de chamada de publicación。Dous grupos de obxectos usan a ruta como clave e `[Buffer, tipo MIME]` como valor。Se non se configura unha devolución de chamada, só se executa a construción。
- S3 xera e comprime o HTML por idioma。As ligazóns multilingües escríbense no mapa do sitio。
- O gráfico da primeira pantalla mantense en [wait.svg](../../src/svg/wait.svg). Na compilación só se incrusta unha copia da SVG, e `.W:before` e `.W:after` comparten o mesmo enderezo `data:`, sen necesidade de solicitar imaxes adicionais. Dúas anillas rotan a distinta velocidade, de modo que a beira interior presenta unha sensación de fluidez. Modificar o gráfico altera todo o HTML que o emprega.
- O punto de entrada fixo `/B.js` rexistra primeiro o mapa de importacións e despois carga os estilos e os scripts de módulos en paralelo. Unha vez completadas todas as solicitudes, retírase a clase `W` de `body`. Cando o sistema está configurado para reducir o movemento, o gráfico permanece estático; se os scripts están desactivados, amósase directamente o texto estático do corpo.
- Ao publicar, configure `Content-Type` segundo o tipo de obxecto. Primeiro, suba os recursos de hash. Na primeira conexión, escriba primeiro `B.js` e, despois, a páxina normal e a páxina principal. Nas publicacións posteriores, cambie `B.js` despois da páxina principal. Configure `Cache-Control: no-store` para `/B.js` e faga que o CDN e os fíos de traballo do servidor omitan a caché.
- `webc site s3 --preview` serve directamente desde a memoria as páxinas e os recursos estáticos, omitindo as devolucións de chamada de publicación。Agás a ruta raíz, os enderezos que rematan en barra rediríxense mediante 301 aos enderezos sen barra final, conservando os parámetros de consulta。

### Navegación e enrutamento

A navegación interna determina a barra lateral necesaria en función da ruta; o corpo e a barra lateral léense en paralelo. A barra lateral e a busca dunha mesma dirección comparten as solicitudes en curso, que só se cancelan cando o último lector as abandona. As aplicacións sen conexión leen directamente os datos integrados.

`nav` e `route` usan ambos a ruta de saída `out` como clave; as entradas de `nav` aparecen na barra superior na orde de escritura, e o realce de coincidencia toma o prefixo estático de `out` (por exemplo, `doc/{path}` coincide con `doc` e `doc/*`). As entradas de `nav` con colocador deben especificar explicitamente `href` (por exemplo, `href: doc`).

Os campos admitidos por cada entrada son os seguintes:

- `i18n`: úsase só en `nav`, corresponde á clave de tradución e, por defecto, tómase de `out`.
- `href`: úsase só en `nav`, é a ruta de saída obxectivo da ligazón de navegación e, por defecto, tómase de `out`.
- `src`: modelo do ficheiro orixe, admite `{lang}`, `{name}` e `{path}`. Se se omite, considérase unha páxina virtual que só ten saída.
- `view`: nome da vista de renderizado; por defecto, `doc`.
- `ignore`: lista de nomes de ficheiros ou rutas relativas que se ignoran.
- `rss`: se se establece en `true`, inclúese no RSS predeterminado; tamén se pode indicar o nome dun canle.
- `back`: obxectivo de retorno, inclúe `out`, a clave de tradución `i18n` e `mode` (`all` ou `mob`).
- `href_base`, `dir_base` e `img_base`: sobreescriben os enderezos base das ligazóns do documento, do índice e das imaxes.
- `ext_blank`: sobreescribe se as ligazóns externas se abren en nova fiestra.

As rotas de documentación usan de forma unificada `doc/{path}` e `href: doc`:

- `README.md` agrúpase na rota de directorio (`README.md` no directorio raíz xera `doc`, e `<dir>/README.md` en subdirectorios xera `doc/<dir>`).
- Sempre que o sitio defina unha rota `doc/*` que conteña `{lang}`, é obrigatorio declarar en `<doc_root>/index.nt` unha orde non baleira da barra lateral (admítese unha lista aplanada ou un mapa anidado; as entradas poden omitir a extensión `.md`). Se falta ou está baleira, a construción interrumpe se directamente.
- Se `index.nt` omite `README`, a páxina inicial de documentación `doc` mantense fixa na primeira posición; as páxinas non listadas engádense ao final en orde alfabética por ruta.
- Un `name.md` nun subdirectorio, se despois de quitar o frontmatter contén só un título de nivel un (`# Título`), actúa como etiqueta de agrupación dese directorio e non xera unha páxina independente; se falta a tradución, acúdese ao título da lingua orixe. Un `name.md` que contén corpo de texto trátase aínda como páxina normal.

As páxinas ordénanse de forma estable segundo a ruta de saída, e para cada saída só se conserva a primeira correspondencia de orixe.

- Durante a publicación, `publish: false` no cabeceiro do texto fonte exclúe as rutas, compoñentes, dicionarios e índices multilingües correspondentes. Se un compoñente publicado ou a súa demostración fai referencia directa ou indirecta a un borrador, a compilación mostra a cadea de dependencias e detense.
- Cando a tradución dunha páxina publicada estea ausente, baleira ou estea marcada por separado como borrador, a compilación recopila os erros e conserva o directorio publicado orixinal. A falta de palabras no dicionario tamén impide a publicación.
- Modo de desenvolvemento (`webc dev`): as páxinas e compoñentes marcados como `publish: false` amosan aínda o resumo, o contido e a demostración, e inclúen a etiqueta «Sen publicar» na tarxeta e no título, pero non entran en `llms.txt`, `sitemap.xml` nin no RSS. As traducións que faltan non afectan á visualización dos idiomas dispoñibles; ao acceder a rutas de documento ou blogue sen traducir, devólvese un 404.

## Índice multilingüe

En `site.nt`, estableza `url` coa dirección completa do sitio oficial, por exemplo `https://webc.site`. Tanto `page` como `s3` publican o índice de idiomas e o mapa do sitio no sitio principal. O servidor de desenvolvemento emprega as rutas de `page`. As aplicacións sen conexión só xeran `index.html` e `app.js`.

- `/llms.txt` enumera os puntos de entrada do índice por idioma; o idioma predeterminado de acceso aparece en primeiro lugar.
- `/zh/llms.txt` agrupa o contido por documentos, blogue e compoñentes, e mostra o título, a introdución e o enderezo Markdown. Noutros idiomas, substitúese `zh` polo código de idioma correspondente.
- `/sitemap.xml` é o índice xeral que se presenta aos motores de busca. Cada idioma comeza cun ficheiro como `/zh/sitemap.xml.gz`; cando se superan 50.000 enderezos ou 50 MiB tras descomprimir, xéranse fragmentos adicionais como `sitemap-2.xml.gz`. Na implantación, os ficheiros gzip deben servirse tal cal para evitar recompresión.
- Cada entrada do mapa do sitio só inclúe o enderezo canónico da páxina web, e lista as traducións dispoñibles xunto cun `x-default` que apunta a `lang.default`. Cando o texto orixinal ten un histórico de modificacións, escríbese `lastmod`. As traducións non teñen un rexistro de modificacións propio, polo que se omite ese campo.

### Contido principal de Markdown

Só se exporta o contido principal das páxinas que teñan un ficheiro de orixe. Durante a compilación elimínanse os metadatos do cabeceiro, e os ficheiros do repositorio e as imaxes reutilizan a dirección base de `md`.

- `page` proporciona directamente ficheiros como `/zh/index.md` e `/zh/doc/dev.md`. Os contidos principais poden enlazarse entre si mediante estas rutas.
- No modo S3, o contido principal colócase no conxunto de recursos, coa clave `<hash>.md` e o tipo `text/markdown; charset=utf-8`。O construtor determina primeiro a dirección do contido principal e, a continuación, xera as páxinas e o índice que fan referencia a esa dirección。
- No modo `s3`, as interligacións entre documentos no contido principal apuntan ás páxinas web do idioma correspondente, evitando que os nomes de ficheiro de dous documentos dependan un do outro. A páxina web proporciona a dirección do Markdown da versión actual.

A pantalla inicial e as navegacións seguintes comparten a tarefa de carga de módulos segundo o número de vista. Ao cambiar de artigo, réutilízase o código de vista xa cargado; o contido da páxina e o estado de montaxe seguen a estar xestionados pola páxina actual. Despois dun fallo de carga, a seguinte navegación volverá a solicitar o módulo.

As páxinas web apuntan ao índice de idioma mediante `rel="describedby"` e ao contido principal mediante `rel="alternate" type="text/markdown"`. Ao cambiar de páxina ou de idioma, actualízanse de forma sincronizada o enderezo canónico, os enlaces entre idiomas, o resumo para compartir e os datos estruturados. A páxina 404 márcase como `noindex`.

Como referencia de formato, véxase a [proposta de llms.txt](https://llmstxt.org/), o [protocolo de mapas do sitio](https://www.sitemaps.org/protocol.html) e as [directrices de Google para páxinas web multilingües](https://developers.google.com/search/docs/specialty/international/localized-versions).

## Ficheiros públicos

O directorio `public/` na raíz do proxecto corresponde ao directorio raíz do sitio web. En desenvolvemento, Rsbuild proporciona os ficheiros; `page` cópiaos ao directorio de saída, e o modo S3 inclúeos no conxunto de obxectos do sitio principal. As aplicacións sen conexión non inclúen estes ficheiros.

- O icono do sitio obtense de `logo.svg` no directorio do sitio. Nunha compilación local, o ficheiro orixinal cópiase como `public/favicon.svg`. O modo S3 xera en memoria un obxecto co mesmo nome. Ambos os modos xeran tamén `favicon.ico`, unha imaxe PNG e a lista de aplicación. O navegador obtén o icono da pestaña desde `/favicon.ico`.
- Cando o servidor de desenvolvemento examina as rutas, só le o texto orixinal; só ao acceder a unha páxina, un directorio ou un índice se le a tradución do idioma correspondente. Tanto as traducións como os resultados de tradución ausente almacénanse en caché ata o seguinte exame. Antes da publicación, compróbase a tradución de todas as páxinas.
- O servidor de desenvolvemento agrupa nunha única exploración as gardas realizadas nun curto espazo de tempo no sitio, nos compoñentes e no directorio de extensións. A exploración execúase en orde secuencial e, ao completarse con éxito, cambia a ruta. Se hai un erro de configuración, consérvase a páxina actual; corríxase e gardese de novo para reintentar.
- O servidor de desenvolvemento supervisa o ficheiro orixe do icono. Despois de gardalo, rexéranse os iconos automaticamente e notifícase á páxina para que se actualice. Se o SVG non se pode analizar provisionalmente, consérvase a versión anterior do icono; unha vez corrixido, continúan as actualizacións.
- A lista de aplicacións fornece iconas transparentes e iconas recortables a 192 e 512 píxeles, respectivamente. As iconas recortables e as iconas táctiles de Apple usan `favicon.bg` como cor de fondo. `favicon.pad` representa o baleiro dun só lado nunha canva de 64 unidades; por defecto é 12. As iconas recortables deben deixar polo menos 14 para garantir que as catro esquinas do deseño cadrado estean tamén dentro da [zona segura circular](https://www.w3.org/TR/appmanifest/#icon-masks).
- Suba o ficheiro orixe do icono, a configuración do sitio e os ficheiros públicos mantidos manualmente. Os iconos e a lista de aplicacións xerados automaticamente en `public/` non requiren suba; os nomes dos ficheiros figuran no `.gitignore` da raíz do proxecto.
- Na primeira execución créase o `robots.txt` ausente; despois consérvanse as modificacións manuais. Ao cambiar o dominio, actualice tamén o enderezo do mapa do sitio nel.
- Pódese colocar o ficheiro de verificación do dominio en `public/`. O mapa do sitio e o RSS xéranse segundo as rutas, polo que non requiren mantemento manual.

## Exportacións auxiliares

Ao importar por ruta, tamén se expoñen as seguintes interfaces auxiliares de compilación:

- En `@webc.site/site/conf.js`, `confLoad(options)`: os parámetros inclúen `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless` e `importmap`; devolve a configuración do sitio normalizada.
- `@webc.site/site/dev.js` exporta por defecto a función de inicio do servidor de desenvolvemento, cuxos parámetros inclúen `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `cache_dir`, `port` e `host`.
- En `@webc.site/site/route.js`, `routeScan(conf)` devolve `{ use_ui, dict_dir_li, lang_li, comp_li, page_li, doc_groups, doc_order }`. As páxinas con ficheiro de orixe leen o corpo mediante `page.source.text(lang)`. Os lugares que chamaban a `text.get(lang)` deben cambiar a esta función; para comprobar se existe tradución, compárase con `undefined`.
- A [ferramenta de liña de comandos](https://www.npmjs.com/package/@webc.site/cli) xa ten configuradas as devolucións de chamada para a tradución e a publicación de compoñentes.
