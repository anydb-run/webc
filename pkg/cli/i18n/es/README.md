# @webc.site/cli

Herramienta de línea de comandos `webc`, encargada de la generación de andamiaje de componentes, la depuración con recarga en caliente, la compilación de componentes web independientes en dos pasos, la sincronización de componentes basada en Git y enlaces simbólicos con rutas relativas, la compilación de traducciones multilingües y la compilación del sitio de exposición estático.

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

Compila componentes independientes en dos pasos o sincroniza componentes mediante enlaces simbólicos desde el repositorio `webc` del directorio padre.

```sh
# Paso 1: compila ui/ en componentes descargables legibles, con rutas relativas y sin dependencias npm (dist/dl)
webc dl

# Paso 2: desde dist/dl, genera artefactos comprimidos y con importación por URL en línea para publicación en CDN/npm (dist/pub)
webc pub

# Clona o actualiza ../webc en el directorio padre, escanea las referencias del proyecto y enlaza simbólicamente los componentes y sus dependencias transitivas en ext/webc
webc add

# Enlaza simbólicamente componentes concretos de forma explícita, u omite git pull para reutilizar el repositorio local
webc add Copy --no-pull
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

La letra inicial determina el tipo de andamiaje. No se sobrescribirán los directorios existentes.

- `webc new motionCurve` usa nomenclatura camelCase minúscula, genera la entrada de script puro `_.js` y el `i18n/<from>/README.md` pendiente de publicación.
- `webc new Alert` usa nomenclatura camelCase mayúscula, genera la entrada del componente, los estilos, la documentación de referencia, la entrada de glosario del componente y una demostración independiente.

- `<name>`: argumento posicional obligatorio, nombre del componente
- `--ui-dir`: directorio raíz de la biblioteca de componentes, predeterminado `ui`
- `--from`: código del idioma de origen, predeterminado `zh`
- `--cat`: nombre de la categoría escrito en `site/compGroup.js` (lowerCamelCase se asigna por defecto a `cat_js`)

### `check`

Ejecución unificada de la verificación de unidades de estilo, el guardián de normas estáticas del repositorio, la validación del enlace simbólico de `ext/webc` (si existe, se valida contra el directorio padre `../webc/ui`) y `knip`. Ante una excepción, se finaliza con un estado de salida no nulo.

### `dev [comp]`

Iniciar el servidor de desarrollo aislado para un solo componente o para el sitio de demostración.

- `[comp]`: nombre de componente opcional; si se omite, se inicia el servicio de exposición del sitio completo
- `--ui-dir`: directorio raíz de la biblioteca de componentes, predeterminado `ui`
- `--site-dir`: directorio de código fuente del sitio de exposición, predeterminado `site`
- `--conf, -c`: Ruta del archivo de configuración del sitio; por defecto, lee `<site-dir>/site.nt`
- `--from`: código del idioma de origen, predeterminado `zh`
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

### `add [comp..]`

Clona o actualiza mediante fast-forward el repositorio `webc` en el directorio padre del proyecto anfitrión (por defecto, `../webc`); tras escanear el código fuente del proyecto y las vistas integradas habilitadas en `site.nt`, enlaza simbólicamente los componentes necesarios y sus dependencias transitivas con rutas relativas en `ext/webc`. Si el árbol de trabajo tiene cambios sin confirmar o no hay conexión, se conserva la copia local y se continúa sincronizando los enlaces simbólicos.

- `[comp..]`: parámetro posicional opcional; si se omite, escanea automáticamente las referencias del proyecto; si se especifica, crea enlaces simbólicos según los componentes indicados y sus dependencias transitivas
- `--ext, --out`: directorio de destino de componentes externos; por defecto, `ext/webc`
- `--from`: especifica directamente el directorio local `ui`, omitiendo `git clone` y `git pull`
- `--repo`: URL del repositorio Git que se utiliza al clonar `webc`; por defecto, `https://atomgit.com/anydb/webc.git`
- `--site-dir`: directorio de configuración y entrada del sitio que se usa para escanear las vistas integradas habilitadas; por defecto, `site`
- `--pull` / `--no-pull`: indica si se debe ejecutar `git pull` cuando el repositorio `webc` ya existe en el directorio padre; por defecto, `true`
- `--list`: enumera los componentes enlazados simbólicamente y su estado
- `--check`: comprueba si existen enlaces simbólicos colgantes, erróneos o en conflicto; si hay anomalías, termina con un estado distinto de cero
- `--prune`: elimina los enlaces simbólicos que ya no están referenciados por el código fuente del proyecto ni por las dependencias transitivas

Los componentes multilingües dependen, mediante importación relativa, de `$i18n/_.js`. `webc dl` compila la entrada del componente, los módulos JS auxiliares referenciados por la entrada y la macro `$i18n` en `default.js`. `webc add` enlaza automáticamente ese módulo y sus dependencias transitivas; para enlazarlo por separado, usa `webc add '$i18n'`; tras publicarlo en CDN, se corresponde con `$i18n.js`.

### `site [mode]`

Elija el modo de construcción con `webc site app`, `webc site page` o `webc site s3`. Si se omite, se construye `page`. Dentro del repositorio, puede sustituir `webc site` por `bun site`.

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

- `app` es adecuado para WebView en móviles. El punto de entrada utiliza rutas en el formato `#/zh/doc/dev`. Los datos de la página, las demostraciones, las entradas de glosario y las dependencias de código se empaquetan en un único JS. Los estilos se incrustan en el paquete y se utilizan las fuentes del sistema. Las interfaces de negocio siguen siendo proporcionadas por la aplicación.
- `page` despliega todo `page/` en la raíz del sitio. El servidor debe mapear `/zh/doc/dev` a `/zh/doc/dev.html`. Las transiciones internas cargan JSON bajo demanda. Se conservan 404, RSS, el mapa del sitio, los iconos y el paquete de componentes `/c/`.
- `s3` solo se construye en memoria. El dominio de recursos sirve recursos con hash y el contenido de `<hash>.md`; el sitio principal sirve las páginas, los índices y el mapa del sitio. El dominio de recursos debe permitir la lectura cross-origin desde el sitio principal. La página de inicio usa `index.html`; las demás páginas usan directamente claves de objeto como `zh`, `zh/doc/dev`, etc. Los enlaces antiguos a `/zh/` redirigen con 301 a `/zh`, conservando los parámetros de consulta.

Los dos modos en línea publican [llms.txt](https://llmstxt.org/) y `sitemap.xml` en la raíz del sitio. El modelo selecciona el idioma desde `/llms.txt` y luego busca el cuerpo Markdown correspondiente en `/zh/llms.txt`. Los motores de búsqueda solo necesitan enviar `/sitemap.xml`, que enumera las piezas gzip de cada idioma. La dirección del cuerpo en `page` tiene la forma `/zh/doc/dev.md`, mientras que la dirección del cuerpo en `s3` se compone de `s3.prefix` y el nombre del archivo. Asegúrese de que los cuerpos sean de lectura pública.

Escribe la configuración de publicación en `site/site.nt`, donde `url` se usa para generar la dirección canónica y los enlaces absolutos en el índice.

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

- `out` especifica el directorio raíz de salida de `page` y `app`. `from` especifica el idioma de origen que se utiliza al escanear páginas y traducir.
- `lang.default` es el idioma utilizado cuando el idioma del visitante no coincide, predeterminado `en`, y debe ser un idioma admitido por el sitio; `lang.order` especifica el orden de prioridad del menú de idiomas.
- Cuando las traducciones de páginas publicadas faltan, están vacías o están marcadas como borrador, la compilación enumera todas las omisiones de una vez y conserva el directorio de publicación anterior.
- `page.prefix` especifica la ruta de los recursos, con `/a/` como valor predeterminado. Si se cambia a `/static/`, los recursos también se escribirán en `page/static/`.
- En `s3.prefix` introduzca el dominio y la ruta de los recursos independientes. Sustituya el dominio de ejemplo antes de la publicación. Si `s3.extensionless` se establece en `false`, se conservarán las extensiones originales de los distintos tipos de archivos.
- `page` puede configurar `cdn_out` para especificar un directorio de salida de recursos independiente. El directorio de salida se resuelve con respecto al directorio de trabajo y se limpia en cada construcción; utilice un directorio dedicado.
- Establecer `tran: true` en el nivel superior permite ejecutar una traducción incremental antes de la construcción local. El modo S3 solo lee las traducciones existentes.

`publish.js` y `site.nt` se encuentran en el mismo directorio y se cargan durante la construcción. En el siguiente ejemplo, Page empaqueta las dependencias y S3 carga `lang` desde jsDelivr en una versión específica. Si Page también usa el mismo mapa de importaciones, añade `page: { importmap }` al objeto exportado.

```js
const importmap = {
  '@i18n.site/lang/': 'https://cdn.jsdelivr.net/npm/@i18n.site/lang@0.3.0/'
}

export default {
  s3: { importmap }
}
```

- Las claves de `importmap` pueden coincidir exactamente con un módulo o con subrutas mediante prefijos de paquete que terminen en `/`. El valor del mapeo de prefijo también debe terminar en `/`. Si se omite el mapeo, se empaquetan las dependencias locales. App siempre empaqueta las dependencias.
- Configure `s3.publish(assets, pages)` en `publish.js`. El builder recopila el manifiesto completo en memoria y espera a que finalice la callback de publicación. Ambos conjuntos de objetos usan la ruta como clave y `[Buffer, tipo MIME]` como valor. Si no se configura callback, solo se compila.
- S3 genera y comprime HTML por idioma. Las páginas cargan estilos, mapas de importación y scripts de negocio mediante el fijo `/B.js`. Los enlaces multilingües se escriben en el mapa del sitio.
- Al publicar, establezca el `Content-Type` según el tipo de objeto. Suba primero los recursos con hash. En la primera integración, escriba primero `B.js` y luego las páginas normales y la página de inicio. En las publicaciones posteriores, cambie `B.js` después de la página de inicio. Configure `Cache-Control: no-store` para `/B.js` y haga que el CDN y el service worker omitan la caché.
- `webc site s3 --preview` sirve páginas y recursos estáticos directamente desde memoria, omitiendo la callback de publicación. Excepto en la ruta raíz, las URLs con barra final redirigen con 301 a la versión sin barra, preservando los parámetros de consulta.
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
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, cache_dir, port, host })`, por defecto `comp` está vacío, `port` es `3000` y `host` es `127.0.0.1`. Devuelve `{ web, url }`; el modo de sitio completo también incluye `conf` normalizado.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })`. Por defecto, la salida es `dist/dl` y devuelve `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })`. Por defecto, lee `dist/dl` y genera la salida en `dist/pub`. El nombre del paquete es `@webc.site/ui` y devuelve `{ out_dir, name, version, comp_li }`.
- `cmd/add.js`: `add(name_li = [], { cwd, ext, from, repo, site_dir, pull, spawnFn })`, clona o actualiza mediante pull el repositorio `webc` del directorio padre y crea enlaces simbólicos con rutas relativas para los componentes y sus dependencias transitivas; devuelve `{ created, skipped, repo, action }`; además, exporta `addCheck(cwd, ext_dir, from)`, `addPrune(cwd, ext_dir, from, site_dir)` y las constantes de estado `ST_OK`, `ST_WRONG`, `ST_REAL`, `ST_BROKEN`.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`. Por defecto, escanea `['ui']`, utiliza el modo `prod` y genera la salida en `dist/i18n`. Devuelve `{ manifest, lang_map, asset_li, diag_li }`.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. Si `clear` es verdadero, devuelve `{ cleared }`; en caso contrario, devuelve los resultados de traducción del SDK. `on_progress(ev)` recibe eventos de progreso cuyos campos incluyen `kind`, `done`, `total`, `hit`, `fail`, `out` y `msg`. El módulo también exporta `progressRender(plain, out)`, que devuelve un callback para renderizar el progreso.
- `cmd/site.js`: `site(cwd)` devuelve una tarea de construcción del sitio con los callbacks de traducción y de publicación de componentes ya configurados; puede seguir encadenando configuraciones y llamar a `build()`.

Los valores predeterminados de las opciones se concentran en `@webc.site/cli/const.js`, e incluyen `DEFAULT_UI_DIR`, `DEFAULT_SITE_DIR`, `DEFAULT_EXT_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_PKG`, `DEFAULT_WEBC_REPO`, `DEFAULT_SUFFIX` y `DEFAULT_RETRY`.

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
