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

Construcción en dos pasos de componentes independientes sin dependencias npm y descarga en el directorio de destino:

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

### `site`

Construir un sitio de demostración de componentes estático publicable, con salida de HTML multilingüe, `/ls/<lang>.json`, paquetes de idioma de demostración independientes por componente en `/i18n/demo/<Comp>/<lang>.js` y paquetes de publicación de componentes en línea en `/c/`.

- `--ui-dir`: directorio raíz de la biblioteca de componentes, predeterminado `ui`
- `--site-dir`: directorio de código fuente del sitio de exposición, predeterminado `site`
- `--conf, -c`: Ruta del archivo de configuración del sitio; por defecto, lee `<site-dir>/site.nt`
- `--from`: código del idioma de origen, predeterminado `zh`
- `--ext`: Extensión de los enlaces de ruta (por ejemplo, `.html` o cadena vacía)
- `--out`: directorio de salida, predeterminado `dist/site`
- `--suffix`: sufijo del nombre de archivo del paquete de idioma con hash de contenido, predeterminado `.js`
- `--s3`: Subir el paquete de idioma de producción del sitio principal al almacenamiento de objetos mediante [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up); por defecto, `false`
- `--tran`: Ejecutar previamente la traducción incremental con `tran` antes de la construcción (si existe `i18n.nt` en el directorio raíz, realiza una traducción completa según sus reglas); por defecto, `false`
- `--preview`: Iniciar un servicio local de vista previa HTTP tras la construcción (incluye reenvío de 404); por defecto, `false`
- `--port`: puerto de vista previa local, predeterminado `4173`
- `--host`: dirección del host de vista previa local, predeterminado `127.0.0.1`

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

Al activar `--s3`, los paquetes de idioma se suben al almacenamiento de objetos mediante [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) con hash de contenido; `--suffix` determina si se escribe un objeto con extensión o sin sufijo.
