# @webc.site/cli

Herramienta de línea de comandos `webc`, encargada de generar esqueletos de componentes, depuración con actualización en caliente, construcción de componentes web independientes en dos pasos, descarga e instalación de componentes sin npm, compilación de traducciones multilingües y construcción de sitios de demostración estáticos.

Cada subcomando también se exporta como módulo por ruta y puede invocarse de forma programática en scripts de Node o Bun.

## Instalación

Instala la herramienta de línea de comandos global (requiere instalar previamente [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

## Uso

Crea y previsualiza un componente individual o el sitio de exposición completo:

```sh
# Generar el componente, los estilos, las entradas de traducción y la plantilla de demostración en ui/Alert
webc new Alert

# Inicia el servidor de desarrollo del sitio de exposición de la biblioteca completa
webc dev

# Iniciar el servidor de depuración de un solo componente
webc dev Copy
```

Ejecute `webc add api` para instalar la configuración predeterminada de solicitudes del sitio, códigos de verificación y ventanas emergentes de inicio de sesión. Cada módulo que participa en la inicialización conserva su propio `default.js`; si se reinstala tras realizar modificaciones locales, estos cambios se mantendrán. El uso de `--force` sobrescribirá las modificaciones locales. Consulte [Inicialización completa del sitio](https://webc.site/zh/ui/api) para más detalles.

Construya un componente independiente en dos pasos y descárguelo en el directorio de destino.

```sh
# Paso 1: compila ui/ en componentes descargables legibles, con rutas relativas y sin dependencias npm (dist/dl)
webc dl

# Paso 2: desde dist/dl, genera artefactos comprimidos y con importación por URL en línea para publicación en CDN/npm (dist/pub)
webc pub

# Descarga Copy y sus componentes dependientes desde el CDN de npm predeterminado a src/ui (sin modificar package.json)
webc add Copy

# Descarga solo los idiomas especificados según necesidad y personaliza la fuente o el directorio de salida
webc add I18n --lang zh,en -o public/ui --src https://example.com/c/Copy.js
```

Traducir y construir el sitio de demostración o el paquete de idioma:

```sh
# Valida la sintaxis de .nt y ejecuta la traducción incremental a través de @i18n.site/sdk
webc tran

# Compilar únicamente los paquetes de idioma a dist/i18n
webc i18n

# Construir un sitio de demostración independiente (exporta simultáneamente el paquete de componentes en línea de /c/ y el paquete de idioma de demostración con carga diferida por componente); se puede iniciar la vista previa local
webc site --preview
```

## Argumentos de línea de comandos

### `new <name>`

Generar un esqueleto de componente puramente funcional en el directorio de componente especificado, y crear al mismo tiempo `i18n/<from>/README.md`, `i18n/<from>/_.nt`, `demo/_.js`, `demo/_.styl` y `demo/i18n/<from>/_.nt`.

- `<name>`: argumento posicional obligatorio, nombre del componente
- `--ui-dir`: directorio raíz de la biblioteca de componentes, predeterminado `ui`
- `--from`: código del idioma de origen, predeterminado `zh`

### `dev [comp]`

Iniciar el servidor de desarrollo aislado para un solo componente o para el sitio de demostración.

- `[comp]`: nombre de componente opcional; si se omite, se inicia el servicio de exposición del sitio completo
- `--ui-dir`: directorio raíz de la biblioteca de componentes, predeterminado `ui`
- `--site-dir`: directorio de código fuente del sitio de exposición, predeterminado `site`
- `--conf, -c`: Ruta del archivo de configuración del sitio; por defecto, lee `<site-dir>/site.nt`
- `--from`: código del idioma de origen, predeterminado `zh`
- `--ext`: Sobrescribir la extensión de las rutas del sitio
- `--port`: puerto de depuración de Web, valor predeterminado `3000`
- `--host`: dirección del host de escucha, predeterminado `127.0.0.1`

### `dl`

Construcción en el paso 1: compila el directorio de componentes en un directorio ESM independiente, legible y sin dependencias npm (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, tiempo de ejecución compartido `_/` y `manifest.json`).

- `--ui-dir`: directorio raíz de la biblioteca de componentes, predeterminado `ui`
- `--from`: código del idioma de origen, predeterminado `zh`
- `--out`: directorio de salida, predeterminado `dist/dl`
- `--tran`: ejecuta la traducción incremental `tran` antes de la compilación, predeterminado `false`

### `pub`

Construcción en el paso 2: lee únicamente el directorio de salida `dl` y genera un paquete de publicación de doble capa con el directorio raíz que contiene `<Comp>.js` comprimido (CSS en línea, SVG desduplicado y separado en `svg/<hash>.js`, directorio de componente único `i18n/<Comp>/<lang>.js`) y el subdirectorio `dl/`.

- `--dl`: directorio de resultado de la compilación del paso 1, predeterminado `dist/dl`
- `--out`: directorio de salida del paquete de publicación, predeterminado `dist/pub`
- `--name`: nombre del paquete en el `package.json` generado, predeterminado `@webc.site/ui`
- `--ver`: especifica la versión del paquete; si se omite, se lee el `package.json` del directorio de trabajo actual o se usa el valor predeterminado `0.1.0`

### `add <comp..>`

Descarga componentes sin dependencias npm y dependencias transitivas desde los artefactos `dl` del paso 1 al directorio de destino, sin modificar el `package.json` del host, y mantiene `cache.csv` en el directorio de salida para proteger archivos modificados manualmente localmente (si se detectan modificaciones locales, se omite por defecto y no se sobrescribe).

- `<comp..>`: argumento posicional obligatorio; admite nombre de componente (`Copy`), nombre de paquete calificado (`@scope/pkg@ver/Comp`) o URL en línea
- `--from, --src`: Origen del componente; admite nombres de paquetes npm, directorios locales o direcciones HTTP remotas; por defecto, `@webc.site/ui`
- `-o, --out`: directorio de destino para la escritura, predeterminado `src/ui`
- `--lang`: lista de códigos de idioma a descargar (el idioma de origen de reserva siempre se conserva; si se omite, se descargan todos los idiomas disponibles)
- `--force`: fuerza la sobrescritura cuando existen archivos modificados manualmente localmente, predeterminado `false`

Los componentes multilingües dependen de la importación relativa `$i18n/_.js`. `webc dl` compila el punto de entrada del componente, los módulos JS auxiliares referenciados por dicho punto de entrada y las macros `$i18n` presentes en `default.js`. `webc add` instala automáticamente este módulo; para una instalación independiente, use `webc add '$i18n'`. Una vez publicado en un CDN, el archivo correspondiente será `$i18n.js`.

### `site [mode]`

Elija el modo de construcción con `webc site app`, `webc site page` o `webc site s3`. Si se omite, se construye `page`. Dentro del repositorio, puede sustituir `webc site` por `bun site`.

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

- `app` es adecuado para WebView en móviles. El punto de entrada utiliza rutas en el formato `#/zh/doc/dev`. Los datos de la página, las demostraciones, las entradas de glosario y las dependencias de código se empaquetan en un único JS. Los estilos se incrustan en el paquete y se utilizan las fuentes del sistema. Las interfaces de negocio siguen siendo proporcionadas por la aplicación.
- `page` despliega todo el directorio `page/` en el directorio raíz del sitio. Por defecto, cada ruta genera un `index.html` en el subdirectorio correspondiente; al acceder a `/zh/doc/dev` se puede leer el documento prerenderizado. Los enlaces internos cargan JSON bajo demanda. Se conservan las páginas 404, RSS, el mapa del sitio, los iconos y el paquete de componentes `/c/`.
- `s3` primero sube los objetos de `assets/` a un dominio de recursos independiente según el Content-Type especificado en `mime.json`, y después publica `www/`. El dominio de recursos debe permitir lecturas cruzadas desde el sitio principal, y el ámbito de las cookies del sitio principal debe excluir dicho dominio. Los archivos HTML y SEO permanecen en el sitio principal.

Escriba la configuración de publicación en `site/site.nt`; al cambiar de modo, solo se transmite el nombre del modo.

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

- `out` es el directorio raíz de salida compartido por los tres modos. `ui_dir` especifica el directorio de la biblioteca de componentes, y `from` indica el idioma de origen.
- `page.prefix` especifica la ruta de los recursos, con `/a/` como valor predeterminado. Si se cambia a `/static/`, los recursos también se escribirán en `page/static/`.
- En `s3.prefix` introduzca el dominio y la ruta de los recursos independientes. Sustituya el dominio de ejemplo antes de la publicación. Si `s3.extensionless` se establece en `false`, se conservarán las extensiones originales de los distintos tipos de archivos.
- En ambos modos web se puede establecer `ext: .html` para conservar la extensión de las páginas, y `cdn_out` para especificar un directorio de salida separado para los recursos. El directorio de salida se resuelve con respecto al directorio de trabajo y se limpia durante la construcción; utilice un directorio específico para ello.
- Establecer `tran: true` en el nivel superior permite ejecutar una traducción incremental antes de la construcción; por defecto está desactivada.

`publish` apunta a un archivo de configuración JS situado en el mismo directorio que `site.nt` y se carga durante la construcción. El siguiente ejemplo hace que Page empaquete las dependencias y que S3 cargue una versión específica de `icode` desde jsDelivr. Si Page también utiliza el mismo mapeo, añada `page: { importmap }` al objeto de exportación.

```js
const importmap = {
  '@i18n.site/icode/': 'https://cdn.jsdelivr.net/npm/@i18n.site/icode@0.1.5/'
}

export default {
  s3: { importmap }
}
```

- Las claves de `importmap` pueden coincidir exactamente con un módulo o con subrutas mediante prefijos de paquete que terminen en `/`. El valor del mapeo de prefijo también debe terminar en `/`. Si se omite el mapeo, se empaquetan las dependencias locales. App siempre empaqueta las dependencias.
- Por defecto, solo se guardan los archivos en disco. Para subirlos durante la construcción, añada `async upload(key, buf, mime)` a la configuración `s3` del JS. Escriba `buf` tal cual en el objeto correspondiente a `prefix + key`, y establezca el Content-Type en `mime`. El constructor espera a que finalice la subida; si esta falla, debe lanzarse una excepción. El valor devuelto no interviene en la generación de nombres.
- El nombre de los recursos se obtiene del hash del contenido final. El constructor procesa primero los archivos referenciados, luego reescribe las referencias y calcula el hash de los archivos de nivel superior. Si se forma un bucle al dividir en fragmentos, la construcción falla y se muestra la cadena de referencias.

```sh
webc site app
webc site page --preview
webc site s3
```

- `--conf` o `-c` especifica el archivo de configuración del sitio; por defecto se lee `site/site.nt`.
- `--preview` inicia un servicio de vista previa tras la construcción. La dirección de escucha la determinan `preview.host` y `preview.port`.

### `i18n`

Escanea todos los términos de los componentes en el directorio y compila paquetes de idioma agrupados por módulo de componente en modo de desarrollo o por hash de contenido en modo de producción.

- `--dir`: arreglo de directorios a escanear, predeterminado `['ui']`
- `--from`: código del idioma de origen de reserva, predeterminado `zh`
- `--mode`: modo de compilación; admite `prod` y `dev`, predeterminado `prod`
- `--suffix`: sufijo del nombre de archivo del paquete de producción; si se establece como cadena vacía, se emite el nombre de hash sin sufijo, predeterminado `.js`
- `--out`: directorio de salida local, predeterminado `dist/i18n`
- `--s3`: sube los paquetes de idioma de producción al almacenamiento de objetos y escribe el enlace devuelto en `lang_map`, predeterminado `false`
- `--tran`: invoca `tran` para traducir los términos antes de la compilación, predeterminado `false`
- `--include-demo`: si incluye o no los términos del directorio `demo`, predeterminado `false`

### `tran`

Primero valida la sintaxis de `.nt` de una sola capa y las variables de interpolación con [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile), y luego invoca [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) para traducir términos y documentación.

- `--dir`: arreglo de directorios a traducir; si está vacío y existe `i18n.nt`, se ejecuta según las reglas del archivo de configuración
- `-c, --conf`: especifica la ruta del archivo de configuración de tareas
- `--from`: código del idioma de origen, predeterminado `zh`
- `-t, --to`: especifica el arreglo de códigos de idioma de destino; admite separación por coma o repetición del parámetro
- `--api-conf`: ruta del archivo de configuración de la interfaz de modelos (por defecto lee `I18N_API_CONF` o el directorio de configuración del sistema `i18n.site/api.nt`)
- `-j, --jobs`: límite global de concurrencia para la traducción
- `--theirs`: ante la presencia de marcas de conflicto de Git, prioriza el lado de la fusión, predeterminado `false`
- `--purge`: vacía la caché de traducción en el directorio de destino y termina sin solicitar la interfaz de traducción, predeterminado `false`
- `--check`: ejecuta la validación estructural de `.nt` antes de traducir; puede omitirse con `--no-check`, predeterminado `true`
- `--plain`: Fuerza la salida del progreso de traducción línea por línea. Por defecto, la barra de progreso se actualiza automáticamente en la terminal. Valor por defecto: `false`
- `--quiet`：desactiva la salida de progreso de traducción en tiempo real, valor predeterminado `false`
- `--retry`: Número de rondas de reintento automático de traducción complementaria cuando algunos archivos fallan, por defecto `3`

## API de programación

Los módulos de cada subcomando se encuentran en `@webc.site/cli/cmd/`. La función de exportación por defecto recibe un objeto de opciones o parámetros posicionales, cuyos nombres corresponden a la forma snake_case de las opciones de línea de comandos.

- `cmd/new.js`: `new(name, cwd = process.cwd(), ui_dir = 'ui', from_lang = 'zh')` genera el directorio del componente y devuelve su ruta absoluta.
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, ext, cache_dir, port, host })`. Por defecto, `comp` es vacío, `port` es `3000` y `host` es `127.0.0.1`. Devuelve `{ web, url }`; en el modo de sitio completo también incluye el objeto `conf` normalizado.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })`. Por defecto, la salida es `dist/dl` y devuelve `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })`. Por defecto, lee `dist/dl` y genera la salida en `dist/pub`. El nombre del paquete es `@webc.site/ui` y devuelve `{ out_dir, name, version, comp_li }`.
- `cmd/add.js`: `add({ comp_li, cwd, from, out, lang_li, force, fetchFn, cdn_li })`. Por defecto, la fuente es `@webc.site/ui` y la salida es `src/ui`. `fetchFn` permite reemplazar las solicitudes de red y `cdn_li` especifica la lista de hosts del CDN. Devuelve `{ comp_li, written_li, skipped_li, kept_li, pkg_path, pkg_added, pkg_upgraded, out_dir }`.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`. Por defecto, escanea `['ui']`, utiliza el modo `prod` y genera la salida en `dist/i18n`. Devuelve `{ manifest, lang_map, asset_li, diag_li }`.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. Si `clear` es verdadero, devuelve `{ cleared }`; en caso contrario, devuelve los resultados de traducción del SDK. `on_progress(ev)` recibe eventos de progreso cuyos campos incluyen `kind`, `done`, `total`, `hit`, `fail`, `out` y `msg`. El módulo también exporta `progressRender(plain, out)`, que devuelve un callback para renderizar el progreso.
- `cmd/site.js`: `site(cwd)` devuelve una tarea de construcción del sitio con los callbacks de traducción y de publicación de componentes ya configurados; puede seguir encadenando configuraciones y llamar a `build()`.

Los valores predeterminados de las opciones se concentran en `@webc.site/cli/const.js`, e incluyen `DEFAULT_UI_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_DEST`, `DEFAULT_PKG`, `DEFAULT_SUFFIX` y `DEFAULT_RETRY`.

## Archivos de configuración

### Configuración de tareas de traducción `i18n.nt`

Al ejecutar `webc tran` sin especificar `--dir`, se busca `i18n.nt` en el directorio de trabajo:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: ruta o patrón de comodín del directorio `i18n` a escanear
- `from`: código del idioma de origen
- `to`: lista de códigos de idioma de destino; si se omite, se traduce a todos los idiomas admitidos

La configuración de la interfaz de modelos `api.nt`, el glosario de términos `i18n.term.nt` y el mecanismo de caché de traducción se gestionan de forma unificada por [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

### Variables de entorno para carga en almacenamiento de objetos

Al ejecutar `webc i18n --s3`, los paquetes de idioma se suben según el hash del contenido mediante [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up). `--suffix` determina si se escriben objetos con extensión o sin ella.
