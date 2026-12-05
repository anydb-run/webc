# @webc.site/rsbuild

Conjunt de connectors de [Rsbuild](https://rsbuild.dev/) i middleware del servidor de desenvolupament per a la compilació unificada a Web i [Lynx](https://lynxjs.org/).

S'encarrega de muntar la compilació de Stylus i la verificació de restriccions d'estil entre components, reescriure en temps real la macro `$i18n`, oferir una interfície de peticions de paquets d'idioma durant el desenvolupament i recàrrega en calent en canviar fitxers, així com una interfície d'índex de recursos del lloc de mostra de components.

## Ús

La demostració prové de [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Genera una configuració de Rsbuild per a Web amb el middleware de desenvolupament del lloc de mostra
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // Genera una configuració de Rsbuild per a Lynx amb un canal de recàrrega SSE
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// Valida les regles d'estil dels components (prohibit @import entre components a _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## Interfície

### rsbuildConf

`await rsbuildConf(opts)` genera un objecte de configuració complet de Rsbuild:

- Opcions generals: `cwd`, `target` (`'web'` o `'lynx'`), `entry`, `out_dir` (per defecte `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Opcions específiques de Web: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- Quan se selecciona `target: 'lynx'`, es carrega [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin) i es redirigeixen automàticament `@webc.site/web`, `clip.js` i `scroll.js` a les implementacions corresponents de [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) i es configura l'estratègia de divisió de paquets `all-in-one`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` i la ruta permanent del flux d'esdeveniments `I18N_WATCH_PATH` (`'/_i18n_watch'`) s'exporten des de l'entrada per defecte:

- Executa `stylCheck` abans de convertir `.styl`
- En convertir mòduls `.js` que contenen `$i18n`, localitza cap amunt el fitxer `i18n/<from_lang>/_.nt` del component i crida `i18nTransform`
- El servidor de desenvolupament incorpora la interfície de compilació sota demanda `/_i18n/<comp_key>/<lang>.js` i la transmissió SSE per a la vigilància de fitxers `.nt`

### stylCheck i stylCompile

S'importa de `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: comprova si apareixen regles `@import` en tots els fitxers que acaben en `/_.styl`; en detectar referències entre components, llança un error estructurat i indica que s'importi a `_.js`
- `stylCompile(code, file_path, compress = false)`: primer executa `stylCheck` i després compila amb [Stylus](https://stylus-lang.com/) en una cadena de CSS pur

### pluginLynxReload i lanIpFind

S'importa de `@webc.site/rsbuild/lynxReload.js`:

- `pluginLynxReload()`: registra l'endpoint SSE `RELOAD_PATH` (`'/_webc_reload'`) i, després de cada compilació incremental de Lynx sense errors, envia `data: reload` al client amfitrió
- `lanIpFind()`: retorna la primera adreça IPv4 d'LAN no loopback de la màquina local, perquè els dispositius mòbils puguin escanejar un codi QR o introduir l'adreça de depuració

### Eines i connectors del lloc de mostra

S'importa de `@webc.site/rsbuild/site.js`:

- `pluginSite({ cwd, ui_dir, from_lang })`: en mode de desenvolupament del lloc de mostra, intercepta `/ls/<lang>.json` i `/doc/<Comp>/<lang>.md` i retorna dinàmicament el catàleg de components i la documentació
- Exportacions auxiliars: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`
