# @webc.site/cli

Herramienta de línea de comandos `webc` responsable de la generación de andamiaje de componentes, depuración con recarga en caliente, construcción en dos pasos de componentes web independientes, descarga e instalación de componentes sin dependencias npm, compilación de traducciones multilenguaje y empaquetado de producción para Web y Lynx.

Cada subcomando también se exporta como módulo por ruta y puede invocarse de forma programática en scripts de Node o Bun.

## Instalación

Instala la herramienta de línea de comandos global (requiere instalar previamente [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

## Uso

Crea y previsualiza un componente individual o el sitio de exposición completo:

```sh
# Genera el componente, estilos, términos y plantilla de vista previa en ui/Alert
webc new Alert

# Inicia el servidor de desarrollo del sitio de exposición de la biblioteca completa
webc dev

# Inicia el servidor de depuración de un componente, junto con el servicio de bundle Lynx y el contenedor de escritorio
webc dev Copy --lynx --desktop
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
webc add I18n --lang zh,en -o public/ui --from https://example.com/c/Copy.js
```

Traduce y compila el sitio completo o la aplicación de doble plataforma:

```sh
# Valida la sintaxis de .nt y ejecuta la traducción incremental a través de @i18n.site/sdk
webc tran

# Compila solo los paquetes de idioma de doble plataforma en dist/i18n
webc i18n --target all

# Compila los paquetes de idioma y genera los artefactos de producción para Web y Lynx
webc build --target all

# Compila el sitio de exposición independiente (con exportación sincronizada del paquete de componentes en línea en /c/); puede iniciarse simultáneamente el servicio de vista previa local
webc site --preview
```

## Argumentos de línea de comandos

### `new <name>`

Genera un andamiaje de componente puramente funcional en el directorio de componente especificado.

- `<name>`: argumento posicional obligatorio, nombre del componente
- `--ui-dir`: directorio raíz de la biblioteca de componentes, predeterminado `ui`
- `--from`: código del idioma de origen, predeterminado `zh`

### `dev [comp]`

Inicia el servidor de desarrollo de un componente individual o del sitio de exposición completo.

- `[comp]`: nombre de componente opcional; si se omite, se inicia el servicio de exposición del sitio completo
- `--ui-dir`: directorio raíz de la biblioteca de componentes, predeterminado `ui`
- `--from`: código del idioma de origen, predeterminado `zh`
- `--port`: puerto de depuración Web, predeterminado `3000` (el servicio Lynx usa `port + 1`)
- `--host`: dirección del host de escucha, predeterminado `127.0.0.1`
- `--lynx`: inicia simultáneamente el servidor de desarrollo de compilación Lynx y el canal de recarga automática `/_webc_reload`, predeterminado `false`
- `--desktop`: habilita la depuración de Lynx e inicia el host de depuración de escritorio `desktop/lynxtron`, predeterminado `false`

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
- `--from`: origen del componente; admite nombre de paquete npm, directorio local o dirección HTTP remota, predeterminado `@webc.site/ui`
- `-o, --out`: directorio de destino para la escritura, predeterminado `src/ui`
- `--lang`: lista de códigos de idioma a descargar (el idioma de origen de reserva siempre se conserva; si se omite, se descargan todos los idiomas disponibles)
- `--force`: fuerza la sobrescritura cuando existen archivos modificados manualmente localmente, predeterminado `false`

### `site`

Compila un sitio estático de exposición de componentes publicable, genera la lista de componentes en JSON y documentación Markdown en cada idioma, y monta el paquete de publicación independiente en `/c/` (incluye `/c/dl/`).

- `--ui-dir`: directorio raíz de la biblioteca de componentes, predeterminado `ui`
- `--site-dir`: directorio de código fuente del sitio de exposición, predeterminado `site`
- `--from`: código del idioma de origen, predeterminado `zh`
- `--out`: directorio de salida, predeterminado `dist/site`
- `--suffix`: sufijo del nombre de archivo del paquete de idioma con hash de contenido, predeterminado `.js`
- `--s3`: sube los paquetes de idioma de producción al almacenamiento de objetos mediante [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up), predeterminado `false`
- `--tran`: ejecuta la traducción incremental `tran` antes de la compilación, predeterminado `false`
- `--preview`: inicia un servicio de vista previa HTTP local tras la compilación (con reenvío SPA), predeterminado `false`
- `--port`: puerto de vista previa local, predeterminado `4173`
- `--host`: dirección del host de vista previa local, predeterminado `127.0.0.1`

### `i18n`

Escanea todos los términos de los componentes en el directorio y compila paquetes de idioma agrupados por módulo de componente en modo de desarrollo o por hash de contenido en modo de producción.

- `--dir`: arreglo de directorios a escanear, predeterminado `['ui']`
- `--from`: código del idioma de origen de reserva, predeterminado `zh`
- `--target`: destino de compilación; admite `web`, `lynx` o `all`, predeterminado `web`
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

### `build`

Ejecuta la compilación de paquetes de idioma de producción, la sustitución de AST `$i18n` y la compilación de doble plataforma con Rsbuild.

- `--entry`: ruta del archivo de entrada; si se omite, se busca automáticamente `demo/_.js` o `_.js` bajo el primer componente
- `--dir`: arreglo de directorios para el escaneo de términos, predeterminado `['ui']`
- `--from`: código del idioma de origen, predeterminado `zh`
- `--target`: destino de compilación; admite `web`, `lynx` o `all`, predeterminado `web`
- `--suffix`: sufijo del paquete de idioma de producción, predeterminado `.js`
- `--out`: directorio raíz de salida, predeterminado `dist`
- `--s3`: sube los paquetes de idioma al almacenamiento de objetos e inyecta la URL en línea en la configuración de entrada, predeterminado `false`
- `--tran`: ejecuta automáticamente `tran` antes de la compilación, predeterminado `false`
- `--desktop`: compila simultáneamente los artefactos Lynx y copia `main.lynx.bundle` a `desktop/lynxtron`, predeterminado `false`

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
