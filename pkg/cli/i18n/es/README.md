# @webc.site/cli

Herramienta de línea de comandos `webc`, encargada de la generación de andamiaje de componentes, la depuración con recarga en caliente, la compilación de componentes web independientes en dos pasos, la sincronización de componentes basada en Git y enlaces simbólicos con rutas relativas, la compilación de traducciones multilingües y la compilación del sitio de exposición estático.

Los scripts de compilación utilizan la interfaz del sitio a través de `@webc.site/site`. La configuración de verificación del proyecto se importa desde `@webc.site/cli/knip.js`.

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
# Primer paso: compilar ui/ en componentes descargables, legibles, con rutas relativas y conservando las dependencias externas necesarias (dist/dl)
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

# Compilar y previsualizar el sitio estático
webc site --preview
```

## Argumentos de línea de comandos

### Crear sitio

```sh
webc init demo --pages home,doc,blog,about
cd demo
bun install
bun run add
bun run check
bun run build
```

Usa `--local /path/to/webc` para asociar un toolkit local. Los componentes se vinculan por enlace simbólico desde la misma base de código; en modo sin conexión, ejecuta `bun run add --no-pull`. Si se necesita la lista de componentes y las páginas de detalle, añade `ui` a `--pages`. Los nuevos componentes son borradores por defecto; puedes depurar primero con `webc dev Alert`.

### `new <name>`

La letra inicial determina el tipo de andamiaje. No se sobrescribirán los directorios existentes.

- `webc new motionCurve` usa nomenclatura camelCase minúscula, genera la entrada de script puro `_.js` y el `i18n/<from>/README.md` pendiente de publicación.
- `webc new Alert` usa nomenclatura camelCase mayúscula, genera la entrada del componente, los estilos, la documentación de referencia, la entrada de glosario del componente y una demostración independiente.

- `<name>`: argumento posicional obligatorio, nombre del componente
- `--ui-dir`: directorio raíz de la biblioteca de componentes, predeterminado `ui`
- `--from`: idioma de origen; por defecto, utiliza el valor `from` del sitio y, si no está configurado, usa `zh`
- `--cat`: Escribe el nombre de la categoría en `site/compGroup.js`. Por defecto, las utilidades en camelCase minúsculo se asignan a `cat_js` y los componentes en CamelCase mayúsculo a `cat_ui`. Los adaptadores `.api` siguen al componente del mismo nombre.

### `check`

`webc check` y el hook de commit comparten la comprobación de unidades de estilo, normas de código, dependencias de componentes, enlaces simbólicos y Knip. El sitio de demostración de componentes verifica si los componentes públicos y sus demos dependen de borradores. Tanto al crear como al comprobar componentes, se lee el array `GROUP_LI` en `site/compGroup.js`; los nombres que aparecen en comentarios no se consideran registrados.

- `import-cycle` enumera los ciclos cerrados formados por importaciones estáticas y reexportaciones. Las importaciones dinámicas, las llamadas a `require` y los recursos leídos por texto original o por dirección no participan en la evaluación.
- `import-layer` señala referencias entre capas. Los componentes no pueden hacer referencia al sitio, al backend ni a las herramientas de construcción; el sitio no puede hacer referencia directa al backend, y los paquetes de utilidades no pueden hacer referencia al proyecto del sitio ni al backend. Las importaciones dinámicas también respetan estos límites.

El archivo `knip.config.js` del directorio raíz del proyecto importa la configuración compartida desde `@webc.site/cli/knip.js`. `siteKnip(import.meta.dirname)` registra las entradas de construcción realmente existentes y las vistas habilitadas mediante rutas. Knip identifica las pruebas a través de `bun test` en `package.json`. Solo después de habilitar la visualización de los componentes, estos y sus entradas de demostración se consideran módulos independientes. Las funciones utilitarias siguen necesitando un llamador real.

### `dev [comp]`

Inicia el servidor de desarrollo para depuración aislada de un solo componente o para el sitio de exposición. Si no se pasa `--from`, se conserva el idioma de origen del sitio; una librería de componentes independiente usa `zh` por defecto.

- `[comp]`: nombre de componente opcional; si se omite, se inicia el servicio de exposición del sitio completo
- `--ui-dir`: directorio raíz de la biblioteca de componentes, predeterminado `ui`
- `--site-dir`: directorio de código fuente del sitio de exposición, predeterminado `site`
- `--conf, -c`: Ruta del archivo de configuración del sitio; por defecto, lee `<site-dir>/site.nt`
- `--from`: idioma de origen; por defecto, utiliza el valor `from` del sitio y, si no está configurado, usa `zh`
- `--port`: puerto de depuración de Web, valor predeterminado `3000`
- `--host`: dirección del host de escucha, predeterminado `127.0.0.1`

### `dl`

Determina el estado de publicación según el `i18n/<from>/README.md` del idioma de origen. Los componentes con `publish: false` no se incluyen en el paquete de descarga. Si un componente público depende directa o indirectamente de un borrador, el comando emitirá un error antes de limpiar el directorio de salida e imprimirá la cadena de dependencias.

Compila los componentes publicables como un directorio ESM independiente, legible y con las dependencias externas necesarias conservadas (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, el tiempo de ejecución compartido `_/` y `manifest.json`).

- `--ui-dir`: directorio raíz de la biblioteca de componentes, predeterminado `ui`
- `--from`: idioma de origen; por defecto, utiliza el valor `from` del sitio y, si no está configurado, usa `zh`
- `--out`: directorio de salida, predeterminado `dist/dl`
- `--tran`: ejecuta la traducción incremental `tran` antes de la compilación, predeterminado `false`

### `pub`

Lee el paquete de descarga según los nombres de archivo y resúmenes de `dl/manifest.json`, ignorando los archivos no incluidos en el manifiesto. Se detiene si falta un archivo, la ruta es inválida o el resumen no coincide. Genera un paquete de publicación de dos niveles: el directorio raíz contiene un `<Comp>.js` minificado (con CSS en línea, SVG desduplicados y extraídos como `svg/<hash>.js`, y el directorio por componente `i18n/<Comp>/<lang>.js`) junto con un subdirectorio `dl/`.

- `--dl`: directorio de resultado de la compilación del paso 1, predeterminado `dist/dl`
- `--out`: directorio de salida del paquete de publicación, predeterminado `dist/pub`
- `--name`: nombre del paquete en el `package.json` generado, predeterminado `@webc.site/ui`
- `--ver`: especifica la versión del paquete; si se omite, se lee el `package.json` del directorio de trabajo actual o se usa el valor predeterminado `0.1.0`

### `add [comp..]`

En el directorio padre del proyecto anfitrión, clona automáticamente o realiza un fast-forward del repositorio `webc` (por defecto, `../webc`). Escanea el código fuente del proyecto, los estilos configurados y las vistas integradas habilitadas, y crea enlaces simbólicos con rutas relativas de los componentes necesarios y sus dependencias transitivas al directorio `ext` de `site.nt`. Al limpiar los enlaces simbólicos, se utiliza el mismo conjunto de entradas. Si hay cambios no confirmados en el área de trabajo, se omite la descarga. Un fallo en la descarga genera un error; se puede usar `--no-pull` para seleccionar explícitamente la copia local.

- `[comp..]`: parámetro posicional opcional; si se omite, escanea automáticamente las referencias del proyecto; si se especifica, crea enlaces simbólicos según los componentes indicados y sus dependencias transitivas
- `--ext, --out`: directorio de destino; sobrescribe el `ext` del sitio y, si no está configurado, usa `ext/webc`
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
- `page` despliega todo el directorio `page/` en la raíz del sitio. El servidor debe mapear `/zh/doc/dev` a `/zh/doc/dev.html`. Las transiciones internas cargan JSON bajo demanda. Se conservan la página 404, el feed RSS, el mapa del sitio y los iconos. El paquete de componentes `/c/` solo se genera si la vista de componentes está habilitada y existen componentes publicables.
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
- `page` permite configurar `cdn_out` para designar un directorio de salida de recursos independiente. El directorio de salida se resuelve en relación con el directorio de trabajo. Use un directorio dedicado, ya que se reemplaza por completo tras una construcción exitosa.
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

La construcción oficial filtra los componentes locales y externos según el idioma de origen y, al escanear el directorio raíz del proyecto, también excluye los borradores. Especificar explícitamente un directorio de borradores genera un error. El diccionario de desarrollo puede incluir borradores, pero no se pueden subir. Mapea el idioma de salida del comando con los nombres de archivo.

- `--dir`: arreglo de directorios a escanear, predeterminado `['ui']`
- `--from`: idioma de origen; por defecto, utiliza el valor `from` del sitio y, si no está configurado, usa `zh`
- `--mode`: modo de compilación; admite `prod`, `comp` y `dev`, con `prod` como valor predeterminado
- `--suffix`: sufijo del nombre de archivo del paquete de producción; si se establece como cadena vacía, se emite el nombre de hash sin sufijo, predeterminado `.js`
- `--out`: directorio de salida local; en modo de desarrollo, el valor predeterminado es `.cache/i18n`; en los demás modos, `dist/i18n`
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
