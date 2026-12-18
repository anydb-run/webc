# Interfaz de construcción del sitio

Construye la configuración del sitio, los documentos Markdown, las demostraciones de componentes y los recursos públicos en un sitio estático desplegable, generando además islas interactivas, paquetes de idioma, mapas del sitio e iconos bajo demanda. Admite los tres modos: `page`, `app` y `s3`.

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
- `setUiDir(dir)` especifica el directorio de componentes; si se omite, se utiliza `ui_dir` o `ui` de la configuración.
- `setFromLang(lang)` especifica el idioma de origen; si se omite, se utiliza `from` o `zh` de la configuración.
- `setMode(mode)` selecciona `page`, `app` o `s3`; el valor predeterminado es `page`.
- `setOut(dir)` especifica el directorio raíz de salida; si se omite, se utiliza `out` de la configuración. La salida real se encuentra en `<out>/<mode>` y, en el modo `s3`, además en `www` dentro de este. La construcción limpia el directorio de salida del modo actual.
- `setCacheDir(dir)` especifica el directorio raíz de la caché; el valor predeterminado es `.cache/webc-site`.
- `setExt(ext)` establece la extensión de las rutas de las páginas; el valor predeterminado es una cadena vacía. El modo `app` nunca añade extensiones.
- `setImportmap(enable = true)` controla si se utiliza el mapeo de importaciones de la configuración; está activado por defecto.
- `setExtensionless(enable)` controla si se omiten los sufijos de los recursos estáticos; si se omite, se utiliza el valor de la configuración. En el modo `s3`, están omitidos por defecto.
- `setTran(enable)` controla si se llama al callback de traducción antes de la construcción; si se omite, se utiliza `tran` de la configuración.
- `setWriteHistory(enable = true)` controla si se escribe el historial de las páginas; al desactivarlo, solo se lee el historial existente.

### Recursos estáticos

- `setCdnOut(dir)` establece el directorio de salida de los recursos.
- `setCdnPrefix(prefix)` establece el prefijo de las direcciones de los recursos y añade una barra al final si es necesario.
- `setSuffix(suffix)` especifica un sufijo unificado. `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` y `setBinSuffix` sobrescriben individualmente el tipo de recurso correspondiente.
- `setEmit(emit)` personaliza la escritura de recursos. `emit(buf, kind, ext, hash)` recibe el contenido del recurso, el número de tipo, la extensión y el hash del contenido, y devuelve la clave del recurso. Si se omite, el recurso se escribe en el directorio de recursos; en el modo `s3`, también se llama a `upload(key, buf, mime)`.
- `setConcurrency(n = 16)` establece el número de escrituras concurrentes de recursos.

### Vista previa y callbacks

- `setPreview(enable)` inicia un servicio de vista previa local tras la construcción.
- `setHost(host)` y `setPort(port)` especifican la dirección y el puerto de escucha de la vista previa; si se omiten, se utilizan `preview.host` y `preview.port` de la configuración.
- `setTranslate(translate)` registra una función de traducción. Si se activa la traducción, se llama a `translate(conf)` antes de la construcción.
- `setPublish(publish)` registra una función de publicación de componentes. En el modo `page`, se llama a `publish(conf, cacheDir, version)`.

## Resultados de la construcción

`await job.build()` devuelve un resumen de la construcción actual:

- `mode`: modo de construcción actual.
- `out_dir` y `cdn_out_dir`: rutas absolutas del directorio raíz del sitio y del directorio de recursos estáticos.
- `comp_li`: lista de nombres de los componentes incluidos en la construcción.
- `lang_li`: lista de idiomas construidos.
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

- `url` es la dirección raíz del sitio; `name` y `author` se utilizan para la metainformación de las páginas.
- `from`, `out`, `ui_dir` y `ext` proporcionan valores predeterminados para la construcción, que pueden ser sobrescritos por los métodos de la tarea.
- `pug`, `view`, `i18n`, `entry`, `history` y `public` son rutas relativas al directorio del sitio o a la raíz del proyecto.
- `doc_comp` especifica los componentes utilizados en los documentos Markdown; por defecto son `Code`, `H1`, `Md` y `O`.
- `css` es una lista de hojas de estilo globales; se ignora en el modo `app`.
- `math.font` es la hoja de estilos de fuentes que se carga en las páginas con fórmulas; `md` controla las direcciones base de los enlaces del documento, el índice y las imágenes, así como el comportamiento de abrir los enlaces externos en una nueva ventana.
- `favicon` controla el archivo fuente del icono del sitio, el color de fondo, el espacio en blanco, el nombre y el color del tema; el modo `app` no genera iconos.
- `preview.host` y `preview.port` son los valores predeterminados del servicio de vista previa.
- `not_found.view` especifica la vista de la página 404; si se omite, se comprueba la existencia de `pug/404.pug`.

### Configuración de destino y publicación

Los bloques `page`, `app` y `s3` sobrescriben, respectivamente, la configuración de los modos correspondientes. El módulo JS apuntado por `publish` exporta por defecto un objeto `{ page, app, s3 }`, que se fusiona con la configuración del destino correspondiente.

- `prefix` establece el prefijo de las direcciones de los recursos estáticos; `page` usa por defecto `/a/`, mientras que `s3` debe configurarse con una dirección de un origen distinto al del sitio.
- `cdn_out` establece el directorio de salida de los recursos estáticos, `suffix` establece el sufijo de los recursos y `ext` establece la extensión de las rutas de las páginas.
- `extensionless` controla si se omite el sufijo de los recursos.
- `importmap` establece el mapeo de dependencias externas. Tanto los nombres como las direcciones deben terminar en `/` o no terminar en `/`. En el modo `app` es necesario empaquetar previamente todas las dependencias; no se pueden conservar los mapeos de importación.
- `s3.upload` recibe la clave, el contenido y el tipo MIME de los recursos para subirlos; si se omite, solo se escriben en el directorio local.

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

Las páginas Markdown que incluyan `publish: false` en el Frontmatter se omiten. Las páginas se ordenan de forma estable según su ruta de salida y, para una misma salida, solo se conserva el primer origen que coincide.

## Archivos públicos

El directorio `public/` situado en la raíz del proyecto corresponde a la raíz del sitio web. Durante el desarrollo, Rsbuild proporciona los archivos directamente; al compilar `page` y `s3`, se copian a la raíz del sitio. La versión `app` sin conexión no incluye estos archivos.

- Por defecto, el icono del sitio se lee desde `site/logo.svg`; se puede especificar una ruta relativa al archivo de configuración del sitio mediante `favicon.src`. Durante la compilación, el archivo fuente se copia tal cual como `public/favicon.svg` y se generan `favicon.ico`, PNG y el manifiesto de la aplicación. El navegador obtiene el icono de la pestaña desde `/favicon.ico`.
- El servidor de desarrollo supervisa el archivo fuente del icono. Al guardarlo, se regenera automáticamente el icono y se notifica a la página para que se actualice. Si el SVG no puede analizarse temporalmente, se conserva la versión anterior del icono y se reanuda la actualización una vez corregido.
- El manifiesto de la aplicación proporciona iconos transparentes y recortables de 192 y 512 píxeles, respectivamente. El icono recortable y el icono táctil de Apple utilizan `favicon.bg` como color de fondo. `favicon.pad` indica el espacio en blanco de un solo lado en un lienzo de 64 unidades; por defecto es 12. El icono recortable debe reservar al menos 14 unidades para garantizar que las cuatro esquinas del diseño cuadrado queden dentro de la [zona de seguridad circular](https://www.w3.org/TR/appmanifest/#icon-masks).
- Envíe el archivo fuente del icono, la configuración del sitio y los archivos públicos mantenidos manualmente. No es necesario enviar los iconos y el manifiesto de la aplicación generados automáticamente en `public/`; los nombres de los archivos se indican en el `.gitignore` de la raíz del proyecto.
- Al iniciar por primera vez, se crea el `robots.txt` que falte; posteriormente, se conservan las modificaciones manuales. Si cambia el dominio, actualice también la dirección del mapa del sitio que contiene.
- Puede colocar el archivo de verificación del dominio en `public/`. El mapa del sitio y el RSS se generan a partir de las rutas, por lo que no es necesario mantenerlos manualmente.

## Exportaciones auxiliares

Al importar por ruta, también se exponen las siguientes interfaces auxiliares de compilación:

- `confLoad(options)` de `@webc.site/site/conf.js`: los parámetros incluyen `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `ext`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless` e `importmap`; devuelve la configuración del sitio normalizada.
- El archivo `@webc.site/site/dev.js` exporta por defecto la función de inicio del servidor de desarrollo; los parámetros incluyen `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `ext`, `cache_dir`, `port` y `host`.
- `routeScan(conf)` de `@webc.site/site/route.js`: devuelve `{ comp_li, lang_li, page_li }`.
- `publicCopy({ public_dir, out_dir, worker_file })` de `@webc.site/site/public.js` copia los archivos públicos y compila el Service Worker; `faviconWatch(conf, cache_dir, reload)` supervisa el archivo fuente del icono.
- `historyRead(csv_path)` de `@webc.site/site/history.js` lee el historial de páginas; `historySync(csv_path, item_li, cwd, now_iso?)` lo fusiona y lo escribe.
- La [herramienta de línea de comandos](https://www.npmjs.com/package/@webc.site/cli) ya está configurada con los callbacks de traducción y publicación de componentes.
