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

`rsbuildConf(opts)` genera un objeto de configuración completo de Rsbuild:

- Opciones generales: `cwd`, `entry`, `out_dir` (por defecto `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- Opciones de salida y de página: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })` y la ruta del flujo de eventos `I18N_WATCH_PATH` (`'/_i18n_watch'`), junto con las funciones auxiliares `compDirFind` y `devLangLoad`, se exportan desde la entrada predeterminada:

- Ejecuta `stylCheck` antes de transformar `.styl`
- Al transformar módulos `.js` que contienen `$i18n`, se localiza hacia arriba el `i18n/<from_lang>/_.nt` más cercano (y se trunca automáticamente en el límite del directorio `demo/`, para evitar que los archivos de demostración usen por error entradas del propio componente fuera de su ámbito)
- En modo de producción, las entradas del paquete principal se compilan mediante `manifest` en `i18nReg`, y las del paquete de demostración mediante `demo_manifest` en `i18nComp`; el servidor de desarrollo incorpora una interfaz de compilación bajo demanda en `/_i18n/<comp_key>/<lang>.js` y notificaciones SSE por monitoreo de archivos `.nt`

### boot y runtimeMapBuild

Importar desde `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`：resuelve las rutas reales de `@webc.site/i18n` y del inyector CSS integrado, y devuelve de forma síncrona el `alias` de Rsbuild y el `dl_map` para la construcción de `dl`
- `i18nBootCode(opts)`: genera el código de arranque compartido de `langConf` y de monitoreo de desarrollo en `/_i18n_watch`

### stylCheck y stylCompile

Importar desde `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: verifica si algún archivo que termina en `/_.styl` contiene reglas de `@import`; al detectar una referencia entre componentes, lanza un error estructurado y sugiere importar en `_.js`
- `stylCompile(code, file_path, compress = false)`: primero ejecuta `stylCheck` y luego compila con [Stylus](https://stylus-lang.com/) a una cadena CSS pura
