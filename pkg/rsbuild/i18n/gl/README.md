# @webc.site/rsbuild

Conxunto de plugins de [Rsbuild](https://rsbuild.dev/) e middleware do servidor de desenvolvemento que unifica a compilación para Web e [Lynx](https://lynxjs.org/).

Encárgase de montar a compilación de Stylus e a comprobación de restricións de estilo entre compoñentes, reescribir en tempo real a macro `$i18n`, prover interfaces de solicitude de paquetes de idioma en desenvolvemento e recarga en quente por cambios de ficheiro, así como unha interface de índice de recursos do sitio de demostración de compoñentes.

## Uso

A demostración provén de [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Xera unha configuración de Rsbuild para Web con middleware de desenvolvemento do sitio de demostración
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // Xera unha configuración de Rsbuild para Lynx con canle de recarga vía SSE
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// Valida as regras de estilo dos compoñentes (prohíbe @import entre compoñentes en _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## Interfaces

### rsbuildConf

`await rsbuildConf(opts)` xera un obxecto de configuración completo de Rsbuild:

- Opcións xerais: `cwd`, `target` (`'web'` ou `'lynx'`), `entry`, `out_dir` (por defecto `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Opcións exclusivas de Web: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- Cando se selecciona `target: 'lynx'`, carga [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin) e redirixe automaticamente `@webc.site/web`, `clip.js` e `scroll.js` ás súas implementacións correspondentes en [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx), configurando a estratexia de división `all-in-one`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` e a ruta persistente de fluxo de eventos `I18N_WATCH_PATH` (`'/_i18n_watch'`) estráense desde a entrada por defecto:

- Executa `stylCheck` antes de converter `.styl`
- Cando se convirte un módulo `.js` que contén `$i18n`, localiza cara arriba o `i18n/<from_lang>/_.nt` do compoñente e chama a `i18nTransform`
- O servidor de desenvolvemento inclúe a interface de compilación sob demanda `/_i18n/<comp_key>/<lang>.js` e o envío SSE de notificacións de cambios en ficheiros `.nt`

### stylCheck e stylCompile

Importa desde `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: comprueba se en todos os ficheiros que rematan en `/_.styl` aparece a regra `@import`; ao detectar unha referencia entre compoñentes, lanza un erro estruturado e indica importalo en `_.js`
- `stylCompile(code, file_path, compress = false)`: executa primeiro `stylCheck` e despois compila con [Stylus](https://stylus-lang.com/) a unha cadea CSS pura

### pluginLynxReload e lanIpFind

Importa desde `@webc.site/rsbuild/lynxReload.js`:

- `pluginLynxReload()`: rexistra o endpoint SSE `RELOAD_PATH` (`'/_webc_reload'`) e, despois de cada compilación incremental sen erros de Lynx, emite `data: reload` ao cliente anfitrión
- `lanIpFind()`: devolve a primeira dirección IPv4 de LAN non de bucle do equipo, para escanear un código QR ou introducir a dirección de depuración desde un dispositivo móbil

### Ferramentas e plugins do sitio de demostración

Importa desde `@webc.site/rsbuild/site.js`:

- `pluginSite({ cwd, ui_dir, from_lang })`: no modo de desenvolvemento do sitio de demostración, intercepta `/ls/<lang>.json` e `/doc/<Comp>/<lang>.md` para devolver dinamicamente a lista de compoñentes e a documentación
- Exportacións auxiliares: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`
