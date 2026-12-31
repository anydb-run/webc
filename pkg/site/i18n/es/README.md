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
- `setOut(dir)` Establece el directorio raíz de salida para `page` y `app`. Durante la construcción se escribe en un directorio temporal del mismo nivel; solo se reemplaza `<out>/<mode>` cuando se completan las páginas, los recursos y los paquetes de componentes. El directorio de recursos independientes se conmuta junto con el resto; si el conmutado falla, se revierte. En modo S3 no se crea ni se limpia el directorio de salida.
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
- `setPublish(publish)` Registra la función de publicación de componentes. Solo si `page` tiene activada la vista de componentes y existen componentes oficiales, se llama a `publish(conf, comp_li, version, dict_map)`. Escriba en `conf.out_dir` de esta tarea. `dict_map` proporciona el diccionario ya resuelto según el directorio de cada componente.

## Publicación externa

Importa `release` desde `@webc.site/site`. Usa `const [url, compile] = release(cwd)` para leer la dirección del sitio y, tras hacer coincidir el dominio de los recursos, llama a `await compile(cdn_prefix, progress)`. La `progress` opcional recibe el nombre de la fase y la cantidad.

Ambos pasos comparten la misma lectura de `site.nt`. El constructor devuelve `[assets, pages, lang_li]`, y el llamador se encarga de la carga, omitiendo el callback de publicación del sitio.

## Resultados de la construcción

El enrutamiento, la demostración y el diccionario comparten el mismo ámbito de publicación. El sitio de presentación se escanea a partir de los componentes oficiales y del punto de entrada del sitio, mientras que el sitio de negocio solo recopila componentes siguiendo las referencias del sitio. Las referencias directas o indirectas a borradores generarán un informe de la cadena de dependencias. La renderización en el servidor y la distribución de componentes reutilizan el mismo conjunto de diccionarios. La construcción de producción proporciona directamente al empaquetador el código fuente de entrada y lee los scripts y estilos a partir del grafo de dependencias de entrada. Solo el servicio de desarrollo y `webc gen` escriben en `site/.gen`.

`page` y `s3` comparten el mismo proceso de generación de iconos, archivos estáticos y scripts de hilos de servicio. Los archivos estáticos se comprueban junto con los estilos de la configuración; los enlaces simbólicos que apunten a recursos de borrador interrumpirán la construcción. La construcción desde disco copia directamente los archivos estáticos ordinarios, y los iconos generados solo se escriben en el directorio de salida. El paquete de componentes de `page` consume directamente el manifiesto de descargas y los archivos en memoria. Los sitios de negocio ordinarios no generan directorios de componentes ni puntos de entrada de demostración. `app` serializa los datos de las páginas por idioma y, una vez finalizado el empaquetado, escribe los datos como parámetros en el script sin conexión, evitando que el empaquetador analice todos los datos de las páginas del sitio.

`await job.build()` devuelve un resumen de la construcción actual:

- `mode`: modo de construcción actual.
- `page` y `app` devuelven `out_dir` y `cdn_out_dir`.
- El modo S3 devuelve `s3: [assets, pages]`. Ambos corresponden, respectivamente, a un dominio de recursos independiente y al sitio principal, y se guardan por clave de objeto como `[Buffer, tipo MIME, resumen completo?]`. El escritor de recursos integrado proporciona el resumen completo para que lo reutilice el publicador; los resúmenes de las páginas y de los resultados de escritura personalizados los calcula el publicador. La clave de la página de inicio es `index.html`; las claves de las páginas de inicio por idioma y de los documentos tienen formatos como `zh` o `zh/doc/dev`, y su tipo es `text/html; charset=utf-8`.
- `comp_li`: lista de nombres de los componentes incluidos en la construcción.
- `lang_li`: Lista de idiomas del sitio ordenada según la secuencia del menú de idiomas.
- `route_li`: lista de rutas de salida de las páginas, sin el prefijo del idioma.
- `lang_hash_li`: lista de hashes de recursos `[i18n_hash, data_hash]` para cada idioma.
- `cdn_prefix` es el prefijo de la dirección de recursos compartido por scripts, datos, diccionarios y fuentes.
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

En las navegaciones internas, la barra lateral necesaria se determina según la ruta, y el contenido principal y la barra lateral se leen en paralelo. La barra lateral y la búsqueda de una misma dirección comparten las solicitudes en curso; la solicitud solo se cancela cuando el último lector termina de usarla. Las aplicaciones sin conexión leen directamente los datos incrustados.

Tanto `nav` como `route` utilizan la ruta de salida `out` como clave; las entradas de `nav` aparecen en la barra superior en el orden en que se escriben, y la coincidencia resaltada corresponde al prefijo estático de `out` (por ejemplo, `doc/{path}` coincide con `doc` y `doc/*`). Las entradas de `nav` que contienen marcadores de posición deben especificar explícitamente `href` (por ejemplo, `href: doc`).

Los campos compatibles para cada elemento son los siguientes:

- `i18n`: solo se usa en `nav`; corresponde a la clave de traducción y por defecto toma el valor de `out`.
- `href`: solo se usa en `nav`; especifica la ruta de salida de destino del enlace de navegación y por defecto toma el valor de `out`.
- `src`: plantilla del archivo de origen, compatible con `{lang}`, `{name}` y `{path}`. Si se omite, se considera una página virtual que solo produce salida.
- `view`: nombre de la vista de renderizado; por defecto es `doc`.
- `ignore`: lista de nombres de archivos o rutas relativas que se ignoran.
- `rss`: si se establece en `true`, se incluye el RSS predeterminado; también se puede indicar el nombre del canal.
- `back`: destino de retorno, que incluye `out`, la clave de traducción `i18n` y `mode` (`all` o `mob`).
- `href_base`, `dir_base` e `img_base`: sobrescriben las direcciones base de los enlaces del documento, el índice y las imágenes.
- `ext_blank`: sobrescribe si los enlaces externos deben abrirse en una nueva ventana.

El enrutamiento de documentación utiliza de forma unificada `doc/{path}` y `href: doc`:

- `README.md` se fusiona en la ruta de directorio (el `README.md` del directorio raíz se exporta como `doc`, y el `<dir>/README.md` de un subdirectorio se exporta como `doc/<dir>`).
- Siempre que el sitio defina una ruta `doc/*` que contenga `{lang}`, es obligatorio declarar en `<doc_root>/index.nt` un orden no vacío para la barra lateral (se admiten listas planas o mapas anidados, y las entradas pueden omitir el sufijo `.md`). Si falta o está vacío, la construcción se abortará inmediatamente.
- Cuando `index.nt` omite `README`, la página principal de documentación `doc` sigue apareciendo fija al inicio; las páginas no incluidas se añaden al final en orden alfabético por ruta.
- Si un `name.md` en un subdirectorio, tras eliminar el frontmatter, solo contiene un encabezado de primer nivel (`# Título`), se utilizará como etiqueta de grupo de ese directorio y no generará una página independiente; si falta la traducción, se recurrirá al título en el idioma de origen. Los archivos `name.md` que contengan cuerpo de texto seguirán tratándose como páginas normales.

Las páginas se ordenan de forma estable por ruta de salida; para una misma salida solo se conserva el primer origen que coincida.

- Al publicar, `publish: false` en el encabezado del texto original excluye la ruta, el componente, el diccionario y el índice multilingüe correspondientes. Si un componente público o su demostración hace referencia directa o indirecta a un borrador, la construcción enumera la cadena de dependencias y se detiene.
- Si la traducción de una página ya publicada falta, está vacía o se marca individualmente como borrador, la construcción recopila los errores y conserva el directorio de publicación original. La falta de entradas en el diccionario también impide la publicación.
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

La primera pantalla y las navegaciones posteriores comparten las tareas de carga de módulos según el número de vista. Al alternar artículos, se reutiliza el código de vista ya cargado; el contenido de la página y el estado de montaje los gestiona la página actual. Si la carga falla, la siguiente navegación vuelve a solicitar el módulo.

Las páginas web apuntan al índice de idioma mediante `rel="describedby"` y al contenido principal mediante `rel="alternate" type="text/markdown"`. Al cambiar de página o de idioma, se actualizan a la vez la dirección canónica, los enlaces entre idiomas, el resumen para compartir y los datos estructurados. La página 404 se marca como `noindex`.

Como referencia de formato, consulte la [propuesta de llms.txt](https://llmstxt.org/), el [protocolo de mapas del sitio](https://www.sitemaps.org/protocol.html) y las [guías de Google sobre páginas web multilingües](https://developers.google.com/search/docs/specialty/international/localized-versions).

## Archivos públicos

El directorio `public/` en la raíz del proyecto corresponde a la ruta raíz del sitio. En desarrollo, Rsbuild sirve los archivos; `page` los copia al directorio de salida; el modo S3 los carga en el conjunto de objetos del sitio principal. Las aplicaciones sin conexión no incluyen estos archivos.

- El icono del sitio lee `logo.svg` del directorio del sitio. La compilación local copia el archivo de origen a `public/favicon.svg`. El modo S3 genera un objeto con el mismo nombre en memoria. Ambos modos generan `favicon.ico`, PNG y el manifiesto de la aplicación. El navegador lee el icono de la pestaña desde `/favicon.ico`.
- Al escanear rutas, el servidor de desarrollo solo lee el texto original; las traducciones del idioma correspondiente se leen únicamente al acceder a una página, un directorio o un índice. Tanto las traducciones como los resultados de traducciones faltantes se almacenan en caché hasta el siguiente escaneo. Antes de publicar se comprueban las traducciones de todas las páginas.
- El servidor de desarrollo agrupa en un único barrido los guardados que se producen en un intervalo breve en los directorios del sitio, de los componentes y de las extensiones. El barrido se ejecuta en secuencia y, al completarse con éxito, se cambia la ruta. Si la configuración tiene errores, se conserva la página actual; al corregirlos y guardar de nuevo, se reintenta.
- El servidor de desarrollo supervisa el archivo fuente del icono. Al guardarlo, se regenera automáticamente el icono y se notifica a la página para que se actualice. Si el SVG no puede analizarse temporalmente, se conserva la versión anterior del icono y se reanuda la actualización una vez corregido.
- El manifiesto de la aplicación proporciona iconos transparentes y recortables de 192 y 512 píxeles, respectivamente. El icono recortable y el icono táctil de Apple utilizan `favicon.bg` como color de fondo. `favicon.pad` indica el espacio en blanco de un solo lado en un lienzo de 64 unidades; por defecto es 12. El icono recortable debe reservar al menos 14 unidades para garantizar que las cuatro esquinas del diseño cuadrado queden dentro de la [zona de seguridad circular](https://www.w3.org/TR/appmanifest/#icon-masks).
- Envíe el archivo fuente del icono, la configuración del sitio y los archivos públicos mantenidos manualmente. No es necesario enviar los iconos y el manifiesto de la aplicación generados automáticamente en `public/`; los nombres de los archivos se indican en el `.gitignore` de la raíz del proyecto.
- Al iniciar por primera vez, se crea el `robots.txt` que falte; posteriormente, se conservan las modificaciones manuales. Si cambia el dominio, actualice también la dirección del mapa del sitio que contiene.
- Puede colocar el archivo de verificación del dominio en `public/`. El mapa del sitio y el RSS se generan a partir de las rutas, por lo que no es necesario mantenerlos manualmente.

## Exportaciones auxiliares

Al importar por ruta, también se exponen las siguientes interfaces auxiliares de compilación:

- `confLoad(options)` de `@webc.site/site/conf.js`: los parámetros incluyen `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless` e `importmap`; devuelve la configuración del sitio normalizada.
- `@webc.site/site/dev.js` exporta por defecto la función de inicio del servidor de desarrollo; los parámetros incluyen `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `cache_dir`, `port` y `host`.
- En `@webc.site/site/route.js`, `routeScan(conf)` devuelve `{ use_ui, dict_dir_li, lang_li, comp_li, page_li, doc_groups, doc_order }`. Las páginas con archivo fuente leen el contenido principal mediante `page.source.text(lang)`. Los sitios que antes llamaban a `text.get(lang)` ahora llaman a esta función; para determinar si existe una traducción, se compara con `undefined`.
- La [herramienta de línea de comandos](https://www.npmjs.com/package/@webc.site/cli) ya está configurada con los callbacks de traducción y publicación de componentes.
