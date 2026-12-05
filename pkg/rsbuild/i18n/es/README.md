# @webc.site/rsbuild

Conjunto de plugins de [Rsbuild](https://rsbuild.dev/) y middleware del servidor de desarrollo para la compilación dual en Web y [Lynx](https://lynxjs.org/).

Encarga de montar la compilación de Stylus y la validación de restricciones de estilos entre componentes, reescribir en tiempo real la macro `$i18n`, proporcionar la interfaz de solicitud de paquetes de idioma en desarrollo y el recarga en caliente ante cambios de archivos, así como la interfaz de índice de recursos del sitio de demostración de componentes.

## Uso

Demostración tomada de [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Genera la configuración de Rsbuild para Web con middleware de desarrollo del sitio de demostración
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // Genera la configuración de Rsbuild para Lynx con canal de recarga SSE
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// Valida las reglas de estilos de componentes (prohíbe @import entre componentes en _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## API

### rsbuildConf

`await rsbuildConf(opts)` genera un objeto de configuración completo de Rsbuild:

- Opciones generales: `cwd`, `target` (`'web'` o `'lynx'`), `entry`, `out_dir` (por defecto `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Opciones específicas de Web: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- Al seleccionar `target: 'lynx'` se carga [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin), redirigiendo automáticamente `@webc.site/web`, `clip.js` y `scroll.js` a las implementaciones correspondientes de [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) y configurando la estrategia de separación de paquetes `all-in-one`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` y la ruta de flujo de eventos persistente `I18N_WATCH_PATH` (`'/_i18n_watch'`) se exportan desde el punto de entrada predeterminado:

- Ejecuta `stylCheck` antes de transformar `.styl`
- Al transformar módulos `.js` que contienen `$i18n`, localiza hacia arriba el archivo `i18n/<from_lang>/_.nt` del componente y llama a `i18nTransform`
- El servidor de desarrollo incluye una interfaz de compilación bajo demanda en `/_i18n/<comp_key>/<lang>.js` y un empuje SSE de escucha de archivos `.nt`

### stylCheck y stylCompile

Importar desde `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: verifica si algún archivo que termina en `/_.styl` contiene reglas de `@import`; al detectar una referencia entre componentes, lanza un error estructurado y sugiere importar en `_.js`
- `stylCompile(code, file_path, compress = false)`: primero ejecuta `stylCheck` y luego compila con [Stylus](https://stylus-lang.com/) a una cadena CSS pura

### pluginLynxReload y lanIpFind

Importar desde `@webc.site/rsbuild/lynxReload.js`:

- `pluginLynxReload()`: registra el endpoint SSE de `RELOAD_PATH` (`'/_webc_reload'`) y, tras cada compilación incremental sin errores de Lynx, empuja `data: reload` al cliente host
- `lanIpFind()`: devuelve la primera dirección IPv4 de LAN no loopback del host, para que los dispositivos móviles puedan escanear un código QR o introducir la dirección de depuración

### Herramientas y plugin del sitio de demostración

Importar desde `@webc.site/rsbuild/site.js`:

- `pluginSite({ cwd, ui_dir, from_lang })`: en el modo de desarrollo del sitio de demostración, intercepta `/ls/<lang>.json` y `/doc/<Comp>/<lang>.md` para devolver dinámicamente el listado de componentes y la documentación
- Exportaciones auxiliares: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`
