# Interfaz de construcción del sitio

Compila documentos Markdown y demostraciones de componentes como sitios estáticos multilingües o aplicaciones para trabajar sin conexión. Los sitios en línea ofrecen páginas pre-renderizadas, componentes interactivos que se cargan bajo demanda, índices de documentación legibles por modelos y mapas del sitio comprimidos.

Importa `init` desde `@webc.site/site` y pásale el directorio raíz del proyecto. Cada llamada a `init(cwd)` crea una tarea independiente. Llama a `setXxx` según sea necesario y, a continuación, ejecuta `await job.build()`. Por defecto, lee `site/site.nt` y utiliza el modo de construcción `page`. Todos los métodos de configuración devuelven la tarea actual, lo que permite encadenar llamadas.

## Uso

La demostración procede de [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/site/examples/basic.js):

```js
import { init } from '@webc.site/site'

// Construye la salida de páginas estáticas sin ejecutar traducciones ni registrar el historial
const job = init(process.cwd())
    .setMode('page')
    .setOut('dist/site')
    .setTran(false)
    .setWriteHistory(false),
  { out_dir, page_count } = await job.build()

console.log(out_dir, page_count)
```

## Métodos de la tarea

### Entrada y modo de construcción

- `init(cwd = process.cwd())` crea una tarea de construcción independiente.
- `setConf(path)` especifica el archivo de configuración del sitio; si se omite, se lee `site/site.nt`.
- `setSiteDir(dir)` especifica el directorio del sitio; el valor predeterminado es `site`.
- `setUiDir(dir)` especifica el directorio de componentes; el valor predeterminado es `ui`.
- `setFromLang(lang)` especifica el idioma de origen; si se omite, se utiliza `from` o `zh` de la configuración.
- `setMode(mode)` selecciona `page`, `app` o `s3`; el valor predeterminado es `page`.
- `setOut(dir)` establece el directorio raíz de salida de `page` y `app`. Antes de compilar, se limpia el correspondiente `<out>/<mode>`. El modo S3 no crea ni limpia el directorio de salida.
- `setCacheDir(dir)` especifica el directorio raíz de la caché; el valor predeterminado es `.cache/webc-site`.
- `setImportmap(enable = true)` controla si se utiliza el mapeo de importaciones de la configuración; está activado por defecto.
- `setExtensionless(enable)` controla si se omiten los sufijos de los recursos estáticos; si se omite, se utiliza el valor de la configuración. En el modo `s3`, están omitidos por defecto.
- `setTran(enable)` controla si se invoca la devolución de llamada de traducción antes de compilar. El modo S3 omite la traducción de forma predeterminada; los demás modos leen `tran` de la configuración.
- `setWriteHistory(enable = true)` controla si se escribe el historial de páginas. El modo S3 siempre lee el historial en modo de solo lectura.

### Recursos estáticos

- `setCdnOut(dir)` establece el directorio de salida de recursos para la compilación local.
- `setCdnPrefix(prefix)` establece el prefijo de las direcciones de los recursos y añade una barra al final si es necesario.
- `setSuffix(suffix)` especifica un sufijo unificado. `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` y `setBinSuffix` sobrescriben individualmente el tipo de recurso correspondiente.
- `setEmit(emit)` personaliza la escritura de recursos estáticos. La devolución de llamada recibe `(buf, kind, ext, hash)` y devuelve la clave del recurso. Las claves Markdown deben conservar la extensión `.md`.
- `setS3Hooks(false)` hace que el publicador externo asuma el control de los dos grupos de objetos y omite las devoluciones de llamada de publicación de la configuración.
- `setConcurrency(n = 16)` limita el nivel de concurrencia de las devoluciones de llamada de escritura de recursos personalizados. Las escrituras integradas en memoria y en disco se ejecutan de forma directa.

### Vista previa y callbacks

- `setPreview(enable)` inicia un servicio de vista previa local tras la construcción.
- `setHost(host)` y `setPort(port)` especifican la dirección y el puerto de escucha de la vista previa; si se omiten, se utilizan `preview.host` y `preview.port` de la configuración.
- `setTranslate(translate)` registra una función de traducción. Si se activa la traducción, se llama a `translate(conf)` antes de la construcción.
- `setPublish(publish)` registra una función de publicación de componentes. En el modo `page`, se llama a `publish(conf, cacheDir, version)`.

## Resultados de la construcción

`await job.build()` devuelve un resumen de la construcción actual:

- `mode`: modo de construcción actual.
- `page` y `app` devuelven `out_dir` y `cdn_out_dir`.
- El modo S3 devuelve `s3: [assets, pages]`. Ambos son `Map<clave de objeto, [Buffer, tipo MIME]>`, que corresponden respectivamente al dominio de recursos independiente y al sitio principal. La clave de la página de inicio es `index.html`; las claves de páginas de inicio por idioma y documentos tienen la forma `zh`, `zh/doc/dev`, con tipo `text/html; charset=utf-8`.
- `comp_li`: lista de nombres de los componentes incluidos en la construcción.
- `lang_li`: Lista de idiomas del sitio ordenada según la secuencia del menú de idiomas.
- `route_li`: lista de rutas de salida de las páginas, sin el prefijo del idioma.
- `lang_hash_li`: lista de hashes de recursos `[i18n_hash, data_hash]` para cada idioma.
- `pfx_li`: prefijos de los cuatro tipos de recursos: `[asset, data, i18n, font]`.
- `font_math_key`: dirección de la fuente matemática utilizada en las páginas que contienen fórmulas; es una cadena vacía si no hay fórmulas.
- `emit_cnt` y `dedup_cnt`: número de recursos escritos y tras la deduplicación.
- `page_count`: número de páginas normalizadas, sin contar las copias por idioma ni las páginas de redirección.
- `any_math`: indica si hay páginas que requieren cargar una fuente matemática.
- `favicon_generated`: indica si se ha vuelto a generar el icono del sitio en esta construcción.
- Si se activa la vista previa, se devuelven además `url` y `server`; cierra el servicio con `server.stop()`.

## Configuración del sitio

La configuración predeterminada procede de `site/site.nt`. Campos básicos:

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

- `url` es la dirección raíz del sitio; `name` y `author` se utilizan para la metainformación de las páginas.
- `from` especifica el idioma de origen. El compilador descubre páginas desde el directorio de ese idioma, lee el estado de publicación y registra la hora de modificación del texto original.
- `lang.default` especifica el idioma que se usa cuando el visitante no tiene un idioma coincidente. El valor predeterminado es `en` y debe figurar en la lista de idiomas del sitio. Al acceder a una página sin prefijo de idioma, primero se busca una selección guardada, luego el idioma del navegador y, por último, se aplica `lang.default`.
- `lang.order` especifica los idiomas destacados en el orden de la lista. En el ejemplo anterior se destacan el inglés y el chino simplificado; un mismo idioma solo puede indicarse una vez y los idiomas deshabilitados se omiten.
- Los demás idiomas se ordenan según la secuencia integrada y los personalizados se colocan al final en orden alfabético por código. Si se omite `lang.order`, todos los idiomas conservan la secuencia integrada. El generador produce directamente `LANG_LI` ya ordenado; el orden no modifica `lang.default`.
- `out` especifica el directorio raíz de salida.
- `li` Configura los enlaces externos de la barra superior en el orden de escritura. El nombre de la clave debe comenzar con una letra minúscula y puede contener letras minúsculas, números, guiones y guiones bajos; corresponde al nombre de la clase de icono de [LinkMenu](https://webc.site/zh/ui/LinkMenu). El valor debe ser una dirección HTTP o HTTPS completa. Si se deja en blanco, la entrada se oculta; si solo hay un elemento, el enlace se abre directamente.
- Las plantillas, el diccionario, la entrada y el historial se encuentran en `pug/`, `i18n/`, `entry/` y `history.csv` dentro del directorio del sitio, respectivamente.
- `doc_comp` especifica los componentes utilizados en los documentos Markdown; por defecto son `Code`, `H1`, `Md` y `O`.
- `css` es una lista de hojas de estilo globales; se ignora en el modo `app`.
- `math.font` es la hoja de estilos de fuentes que se carga en las páginas con fórmulas; `md` controla las direcciones base de los enlaces del documento, el índice y las imágenes, así como el comportamiento de abrir los enlaces externos en una nueva ventana.
- `favicon` controla el archivo fuente del icono del sitio, el color de fondo, el espacio en blanco, el nombre y el color del tema; el modo `app` no genera iconos.
- `preview.host` y `preview.port` son los valores predeterminados del servicio de vista previa.
- Por defecto, la página 404 se renderiza con los archivos integrados `pug/404.pug` y `view/http404.js`. Puede sobrescribirse localmente en `site/pug/404.pug` o `site/view/http404.js`, o desactivarse estableciendo `not_found: false` en `site.nt`.

### Configuración de destino y publicación

Las secciones `page`, `app` y `s3` sobrescriben respectivamente la configuración del modo correspondiente. El archivo `publish.js` en el directorio del sitio exporta por defecto el objeto `{ page, app, s3 }`, que se fusiona en la configuración de destino correspondiente.

- `prefix` establece el prefijo de las direcciones de los recursos estáticos; `page` usa por defecto `/a/`, mientras que `s3` debe configurarse con una dirección de un origen distinto al del sitio.
- `cdn_out` establece el directorio de recursos locales, utilizado solo para la salida local. `suffix` establece el sufijo de los recursos. Markdown siempre conserva `.md`.
- `extensionless` controla si se omite el sufijo de los recursos.
- `importmap` establece el mapeo de dependencias externas. Tanto los nombres como las direcciones deben terminar en `/` o no terminar en `/`. En el modo `app` es necesario empaquetar previamente todas las dependencias; no se pueden conservar los mapeos de importación.
- En `publish.js`, configure `s3.publish(assets, pages)`. El generador recopila el manifiesto completo en memoria y espera a que finalicen las devoluciones de llamada de publicación. Ambos grupos de objetos usan rutas como claves y `[Buffer, tipo MIME]` como valores. Si no hay devoluciones de llamada configuradas, solo se realiza la construcción.
- S3 genera y comprime HTML por idioma. Los enlaces multilingües se escriben en el mapa del sitio.
- El gráfico de la primera pantalla se mantiene en [wait.svg](../../src/svg/wait.svg). Durante la construcción, solo se incrusta una copia del SVG; `.W:before` y `.W:after` comparten la misma dirección `data:`, por lo que no se requieren solicitudes adicionales de imágenes. Los dos anillos giran a velocidades distintas, generando una sensación de fluidez en el borde interior. Cualquier modificación del gráfico afectará a todo el HTML que lo utilice.
- El punto de entrada fijo `/B.js` primero registra el mapeo de importaciones y luego carga en paralelo los estilos y los scripts de los módulos. Una vez finalizadas todas las solicitudes, elimina la clase `W` del `body`. Cuando el sistema está configurado para reducir los efectos dinámicos, el gráfico permanece inmóvil; si se desactivan los scripts, se muestra directamente el texto estático.
- Al publicar, establezca `Content-Type` según el tipo de objeto. Primero, suba los recursos de hash. En la primera conexión, escriba primero `B.js`, luego las páginas normales y la página de inicio. En publicaciones posteriores, cambie `B.js` después de la página de inicio. Establezca `Cache-Control: no-store` para `/B.js` y haga que el CDN y los hilos de trabajo del servidor omitan la caché.
- `webc site s3 --preview` sirve páginas y recursos estáticos directamente desde memoria, omitiendo la devolución de llamada de publicación. Salvo la ruta raíz, las direcciones que terminan en barra redirigen con un 301 a la dirección sin barra final, conservando los parámetros de consulta.

### Navegación y enrutamiento

`nav` define los elementos de navegación; cada uno incluye `key`, `href` y, opcionalmente, `match`. `key` corresponde a la clave de traducción, `href` es la ruta de salida de la página de destino y `match` se utiliza para determinar si el elemento actual debe resaltarse.

`route` define el origen y la salida de las páginas; cada elemento tiene los siguientes campos:

- `src`: plantilla del archivo de origen, que admite `{lang}`, `{name}` y `{path}`. Si se omite, se considera que la página solo tiene salida.
- `out`: plantilla de la ruta de salida, que puede utilizar los mismos marcadores de posición que `src`.
- `view`: nombre de la vista de renderizado; por defecto es `doc`.
- `ignore`: lista de nombres de archivos o rutas relativas que se ignoran.
- `rss`: si se establece en `true`, se incluye el RSS predeterminado; también se puede indicar el nombre del canal.
- `back`: destino de retorno, que incluye `out`, la clave de traducción `label` y `mode` (`all` o `mob`).
- `href_base`, `dir_base` e `img_base`: sobrescriben las direcciones base de los enlaces del documento, el índice y las imágenes.
- `ext_blank`: sobrescribe si los enlaces externos deben abrirse en una nueva ventana.

Las páginas se ordenan de forma estable por ruta de salida; para una misma salida solo se conserva el primer origen que coincida.

- Modo de publicación (`page`, `app`, `s3`): si en el encabezado del documento de origen se establece `publish: false`, se omite la ruta completa y se excluye por completo del catálogo de componentes, del glosario de demostraciones, del índice multilingüe y de los artefactos de salida. Las páginas publicadas deben contar con traducciones en todos los idiomas objetivo; si falta una traducción, está vacía o está marcada individualmente como borrador, la compilación se detiene antes de limpiar el directorio de publicación y emite un resumen de errores. Antes de la compilación también se verifican términos ausentes en los paquetes de idioma y en los glosarios.
- Modo de desarrollo (`webc dev`): las páginas y componentes marcados como `publish: false` siguen mostrando su resumen, cuerpo y demostraciones, con la etiqueta «Sin publicar» en tarjetas y títulos, pero no se incluyen en `llms.txt`, `sitemap.xml` ni en el feed RSS. Las traducciones ausentes no impiden ver los idiomas ya disponibles; al acceder a rutas de idioma sin traducir en documentación o blogs se devuelve 404.

## Índice multilingüe

En `site.nt`, establezca `url` con la dirección completa del sitio oficial, por ejemplo, `https://webc.site`. Tanto `page` como `s3` publican el índice de idioma y el mapa del sitio en el dominio principal. El servidor de desarrollo utiliza las rutas de `page`. Las aplicaciones sin conexión solo generan `index.html` y `app.js`.

- `/llms.txt` enumera las entradas del índice por idioma; el idioma predeterminado de acceso aparece en primer lugar.
- `/zh/llms.txt` agrupa el contenido por documentos, blog y componentes, y lista títulos, resúmenes y direcciones Markdown. En otros idiomas, sustituya `zh` por el código de idioma correspondiente.
- `/sitemap.xml` es el índice general que se envía a los motores de búsqueda. Cada idioma parte de un archivo como `/zh/sitemap.xml.gz`; al superar 50 000 URLs o 50 MiB descomprimidos, se generan fragmentos adicionales como `sitemap-2.xml.gz`. En el despliegue se sirven los archivos gzip tal cual para evitar recomprimirlos.
- Cada registro del mapa del sitio solo incluye la URL canónica de la página, enumera las traducciones disponibles y un `x-default` que apunta a `lang.default`. Si el documento fuente tiene historial, se escribe `lastmod`. Las traducciones carecen de un registro de modificación propio, por lo que se omite ese campo.

### Contenido principal de Markdown

Solo las páginas que disponen de un archivo fuente exportan el contenido principal. Durante la construcción se elimina el metadato del encabezado, y los archivos del repositorio y las imágenes reutilizan la dirección base de `md`.

- `page` proporciona directamente archivos como `/zh/index.md` y `/zh/doc/dev.md`. Los contenidos principales pueden enlazarse entre sí mediante estas rutas.
- El modo S3 coloca el cuerpo en la colección de recursos, con la clave `<hash>.md` y el tipo `text/markdown; charset=utf-8`. El constructor determina primero la dirección del cuerpo y luego genera las páginas y los índices que hacen referencia a esa dirección.
- En el modo `s3`, los enlaces entre documentos del contenido principal apuntan a las páginas web del idioma correspondiente, evitando que los nombres de archivo de dos documentos dependan el uno del otro. La página web proporciona la dirección del Markdown de la versión actual.

Las páginas web apuntan al índice de idioma mediante `rel="describedby"` y al contenido principal mediante `rel="alternate" type="text/markdown"`. Al cambiar de página o de idioma, se actualizan a la vez la dirección canónica, los enlaces entre idiomas, el resumen para compartir y los datos estructurados. La página 404 se marca como `noindex`.

Como referencia de formato, consulte la [propuesta de llms.txt](https://llmstxt.org/), el [protocolo de mapas del sitio](https://www.sitemaps.org/protocol.html) y las [guías de Google sobre páginas web multilingües](https://developers.google.com/search/docs/specialty/international/localized-versions).

## Archivos públicos

El directorio `public/` en la raíz del proyecto corresponde a la ruta raíz del sitio. En desarrollo, Rsbuild sirve los archivos; `page` los copia al directorio de salida; el modo S3 los carga en el conjunto de objetos del sitio principal. Las aplicaciones sin conexión no incluyen estos archivos.

- El icono del sitio lee `logo.svg` del directorio del sitio. La compilación local copia el archivo de origen a `public/favicon.svg`. El modo S3 genera un objeto con el mismo nombre en memoria. Ambos modos generan `favicon.ico`, PNG y el manifiesto de la aplicación. El navegador lee el icono de la pestaña desde `/favicon.ico`.
- El servidor de desarrollo supervisa el archivo fuente del icono. Al guardarlo, se regenera automáticamente el icono y se notifica a la página para que se actualice. Si el SVG no puede analizarse temporalmente, se conserva la versión anterior del icono y se reanuda la actualización una vez corregido.
- El manifiesto de la aplicación proporciona iconos transparentes y recortables de 192 y 512 píxeles, respectivamente. El icono recortable y el icono táctil de Apple utilizan `favicon.bg` como color de fondo. `favicon.pad` indica el espacio en blanco de un solo lado en un lienzo de 64 unidades; por defecto es 12. El icono recortable debe reservar al menos 14 unidades para garantizar que las cuatro esquinas del diseño cuadrado queden dentro de la [zona de seguridad circular](https://www.w3.org/TR/appmanifest/#icon-masks).
- Envíe el archivo fuente del icono, la configuración del sitio y los archivos públicos mantenidos manualmente. No es necesario enviar los iconos y el manifiesto de la aplicación generados automáticamente en `public/`; los nombres de los archivos se indican en el `.gitignore` de la raíz del proyecto.
- Al iniciar por primera vez, se crea el `robots.txt` que falte; posteriormente, se conservan las modificaciones manuales. Si cambia el dominio, actualice también la dirección del mapa del sitio que contiene.
- Puede colocar el archivo de verificación del dominio en `public/`. El mapa del sitio y el RSS se generan a partir de las rutas, por lo que no es necesario mantenerlos manualmente.

## Exportaciones auxiliares

Al importar por ruta, también se exponen las siguientes interfaces auxiliares de compilación:

- `confLoad(options)` de `@webc.site/site/conf.js`: los parámetros incluyen `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless` e `importmap`; devuelve la configuración del sitio normalizada.
- `@webc.site/site/dev.js` exporta por defecto la función de inicio del servidor de desarrollo; los parámetros incluyen `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `cache_dir`, `port` y `host`.
- `routeScan(conf)` en `@webc.site/site/route.js`: devuelve `{ comp_li, lang_li, page_li, draft_comp_li }`.
- `publicCopy({ public_dir, out_dir, worker_file })` de `@webc.site/site/public.js` copia los archivos públicos y compila el Service Worker; `faviconWatch(conf, cache_dir, reload)` supervisa el archivo fuente del icono.
- `historyRead(csv_path)` de `@webc.site/site/history.js` lee el historial de páginas; `historySync(csv_path, item_li, cwd, now_iso?)` lo fusiona y lo escribe.
- La [herramienta de línea de comandos](https://www.npmjs.com/package/@webc.site/cli) ya está configurada con los callbacks de traducción y publicación de componentes.
