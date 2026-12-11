# @webc.site/rsbuild

Plugin de compilación, comprobador de estilos e xerador de inicialización común de [Rsbuild](https://rsbuild.dev/) orientado a webc.

Encárgase de montar a compilación de Stylus e a comprobación de restricións de estilos entre compoñentes, reescribir as macros `$i18n` segundo os límites de compoñente/demostración, ofrecer paquetes de idioma baixo demanda durante o desenvolvemento e unha interface de actualización en quente por SSE, e xerar o mapeo de rutas de tempo de execución e o código de inicialización.

## Uso

A demostración provén de [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Xerar unha configuración cos plugins de compilación de WebC Stylus e `$i18n`
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Valida as regras de estilo dos compoñentes (prohíbe @import entre compoñentes en _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Interfaces

### rsbuildConf

`rsbuildConf(opts)` xera un obxecto de configuración completo de Rsbuild:

- Opcións xerais: `cwd`, `entry`, `out_dir` (por defecto `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- Opcións de saída e páxina: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })` e a ruta do fluxo de eventos `I18N_WATCH_PATH` (`'/_i18n_watch'`), xunto cos funcións auxiliares `compDirFind` e `devLangLoad`, estráense desde a entrada por defecto:

- Executa `stylCheck` antes de converter `.styl`
- Ao converter módulos `.js` que conteñan `$i18n`, localiza cara arriba o ficheiro `i18n/<from_lang>/_.nt` máis próximo (e detense automaticamente nos límites do directorio `demo/`, para evitar que os ficheiros de demostración utilicen por erro termos do propio compoñente)
- No modo de produción, os termos do paquete principal compílanse mediante `manifest` en `i18nReg`, mentres que os do paquete de demostración compílanse mediante `demo_manifest` en `i18nComp`; o servidor de desenvolvemento incorpora unha interface de compilación baixo demanda en `/_i18n/<comp_key>/<lang>.js` e unha transmisión SSE para a supervisión de ficheiros `.nt`

### boot e runtimeMapBuild

Importar desde `@webc.site/rsbuild/boot.js`:

- runtimeMapBuild(): resolve as rutas reais de `@webc.site/i18n` e do inxector CSS integrado, e devolve de forma sincronizada o `alias` de Rsbuild e o `dl_map` para a compilación con `dl`
- `i18nBootCode(opts)`: xera o código compartido de inicialización para `langConf` e a supervisión de desenvolvemento de `/_i18n_watch`

### stylCheck e stylCompile

Importa desde `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: comprueba se en todos os ficheiros que rematan en `/_.styl` aparece a regra `@import`; ao detectar unha referencia entre compoñentes, lanza un erro estruturado e indica importalo en `_.js`
- `stylCompile(code, file_path, compress = false)`: executa primeiro `stylCheck` e despois compila con [Stylus](https://stylus-lang.com/) a unha cadea CSS pura
