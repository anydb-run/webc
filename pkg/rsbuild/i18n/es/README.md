# @webc.site/rsbuild

Complemento de compilación, verificador de estilos y generador de arranque común de [Rsbuild](https://rsbuild.dev/) para webc.

Se encarga de integrar la compilación de Stylus y la comprobación de restricciones de estilos entre componentes, reescribir las macros `$i18n` según los límites de componente/demostración, ofrecer paquetes de idioma bajo demanda y una interfaz de recarga en caliente por SSE durante el desarrollo, y generar el mapeo de rutas en tiempo de ejecución y el código de arranque.

## Uso

Demostración tomada de [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Genera una configuración con los complementos de compilación de WebC Stylus y $i18n
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Valida las reglas de estilos de componentes (prohíbe @import entre componentes en _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## API

### rsbuildConf

`rsbuildConf(opts = {})` genera un objeto de configuración completo de Rsbuild:

- `cwd`: directorio raíz del proyecto; por defecto `process.cwd()`.
- `entry`: objeto de entrada de Rsbuild, por ejemplo `{ index: './ui/Demo/demo/_.js' }`.
- `out_dir`: directorio de salida, relativo a `cwd`; por defecto `'dist'`.
- `html_template`: ruta de la plantilla de página; solo surte efecto si el plugin de HTML no está desactivado.
- `asset_prefix`: prefijo de las direcciones de recursos; si se omite, se usa el valor por defecto de Rsbuild.
- `clean_dist`: indica si se limpia el directorio de salida antes de la compilación; por defecto está activado en modo producción.
- `flat_hash`: si se establece en `true`, los recursos se colocan directamente en la raíz del directorio de salida, con un hash de contenido de 12 caracteres y los sufijos indicados en `flat_ext_li`. La vista previa de demostración y la compilación del sitio usan este modo.
- `single_bundle`: si se establece en `true`, desactiva los bloques de código asíncronos y los estilos en línea, y convierte imágenes y otros recursos en Data URL para generar un único paquete sin conexión.
- `imports`: mapa de dependencias externas; las claves son nombres de módulos o prefijos que terminan en `/`, y las importaciones coincidentes se conservan como importaciones externas ESM nativas.
- `flat_ext_li`: lista de sufijos `[js, css, font, svg, png]` en el modo `flat_hash`; por defecto `['.js', '.css', '.woff2', '.svg', '.png']`.
- `from_lang`: idioma de origen; por defecto `zh`.
- `is_prod`: indica si se activa el modo producción; por defecto `false`. Al activarse, se establece `mode: 'production'` y se pasa a los plugins.
- `manifest` y `demo_manifest`: manifiestos de paquetes de idioma en modo producción, usados para generar `i18nReg` e `i18nDemo`.
- `define`: tabla de sustitución de constantes en tiempo de compilación.
- `disable_html`: si se establece en `true`, desactiva el plugin de HTML.
- `emit_manifest`: si se establece en `true`, genera el archivo de manifiesto de Rsbuild.
- `onI18n`: callback de actualización del diccionario `onI18n(comp_key)`; si se omite, se difunde la actualización mediante SSE.
- `extra_plugins`: lista de plugins de Rsbuild que se añaden después de los plugins de WebC.
- `extra_alias`: alias de rutas que se añaden después de los alias de tiempo de ejecución y pueden sobrescribir las asignaciones integradas.

la configuración usa siempre el entorno `web`; al vigilar, se ignoran `.git`, `node_modules` y los directorios `i18n` en cualquier nivel.

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest, onI18n })` se exporta desde la entrada predeterminada; todos los campos se pueden omitir: `cwd` es `process.cwd()` por defecto, `from_lang` es `zh` por defecto, `is_prod` es `false` por defecto y los manifiestos son objetos vacíos por defecto.

el prefijo de solicitudes de desarrollo `DEV_I18N_PREFIX` y la ruta del flujo de eventos `I18N_WATCH_PATH` se exportan desde `@webc.site/rsbuild/const.js` y son `/_i18n/` y `/_i18n_watch`, respectivamente. El comportamiento del plugin incluye:

- antes de transformar `.styl`, se ejecuta `stylCheck` y después se compila mediante `@1-/stylus`.
- compila las plantillas `.pug` en módulos de actualización del DOM del lado del navegador.
- mediante `i18nFile` de `@webc.site/compile`, transforma los módulos que importan la macro `$i18n`, localiza hacia arriba el `i18n/<from_lang>/_.nt` más cercano y se detiene automáticamente en el límite del directorio `demo/` para evitar que los archivos de demostración usen indebidamente términos del propio componente fuera de su ámbito.
- en modo producción, los términos del paquete principal se compilan a partir de `manifest` como `i18nReg`, y los del paquete de demostración a partir de `demo_manifest` como `i18nDemo`.
- el servidor de desarrollo ofrece la interfaz de compilación bajo demanda `/_i18n/<comp_key>/<lang>.js` y el envío SSE `/_i18n_watch`. Tras detectar cambios en archivos `.nt`, llama a `onI18n(comp_key)`; si se omite, difunde el evento a los clientes SSE.

### boot y runtimeMapBuild

Importar desde `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`: resuelve las rutas reales de `@webc.site/rsbuild/css.js` y `@webc.site/pugc/rt.js` y devuelve `{ alias, dl_map }`. `alias` sirve para que Rsbuild resuelva las importaciones en tiempo de ejecución, y `dl_map` asigna cada nombre de módulo a `[nombre de archivo de descarga, ruta absoluta]`.
- `i18nBootCode(opts)`: genera una cadena de código de arranque de idioma. `opts` admite los siguientes campos:
  - `ui_root`: directorio de componentes, usado para localizar `ui/$i18n/_.js`.
  - `lang_li`: lista de idiomas disponibles.
  - `from_lang`: idioma de origen; por defecto, una cadena vacía.
  - `lang_expr`: cadena de expresión que se pasa como idioma inicial; si se omite, el tiempo de ejecución la detecta.
  - `lang_hash_li`: lista de hashes de los paquetes de idioma de todo el sitio; si se pasa, genera `setPacks(lang_base, lang_hash_li)`.
  - `lang_base`: prefijo de los paquetes de idioma; por defecto `'/'`.
  - `dev_watch`: si se establece en `true`, importa `devWatch` desde `$i18n/dev.js` y se conecta al flujo de eventos de recarga en caliente.

### stylCheck y stylCompile

Importar desde `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: comprueba si en todos los archivos terminados en `/_.styl` aparecen reglas `@import`; si detecta referencias entre componentes, lanza un error estructurado `[10, message]` y sugiere importarlo en `_.js`.
- `stylCompile(code, file_path)`: primero ejecuta `stylCheck` y después compila mediante `@1-/stylus` en una cadena CSS que conserva el anidamiento nativo. La vista previa de desarrollo, la compilación del sitio y la distribución de componentes comparten este punto de entrada.

### Inyección de estilos y flujo de eventos

- `css(txt, root = globalThis.document)`: Importado desde `@webc.site/rsbuild/css.js`. Inyecta el texto de estilos en el documento o Shadow Root especificado, elimina duplicados según el contenedor, devuelve el `CSSStyleSheet` inyectado o el elemento `<style>`; devuelve `null` si hay duplicados o si es inválido.
- `cssLoad(url, doc = globalThis.document)`: Inyecta en el documento un enlace a la hoja de estilos que apunta a `url`, elimina duplicados según la dirección, devuelve el elemento `<link>` o `null`.
- `sseHub()`: Importado desde `@webc.site/rsbuild/sse.js`, devuelve `{ serve, broadcast, close }`. `serve(req, res)` gestiona la respuesta SSE, `broadcast(data = 'reload')` transmite un mensaje a todos los clientes, y `close()` finaliza y limpia todos los clientes.
