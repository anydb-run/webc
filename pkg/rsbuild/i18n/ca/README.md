# @webc.site/rsbuild

Plugin de compilació, inspector d'estils i generador d'inicialització compartida de [Rsbuild](https://rsbuild.dev/) per a webc.

S'encarrega de muntar la compilació de Stylus i la comprovació de restriccions d'estils entre components, reescriure les macros `$i18n` segons els límits de component/demostració, proporcionar paquets d'idioma sota demanda durant el desenvolupament i una interfície d'actualització en calent per SSE, i generar mapes de rutes d'execució i codi d'inicialització.

## Ús

La demostració prové de [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Genera una configuració amb els plugins de compilació de WebC Stylus i `$i18n`
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Valida les regles d'estil dels components (prohibit @import entre components a _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Interfície

### rsbuildConf

`rsbuildConf(opts)` genera un objecte de configuració complet de Rsbuild:

- Opcions generals: `cwd`, `entry`, `out_dir` (per defecte `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- Opcions de sortida i pàgina: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })` i la ruta del flux d'esdeveniments `I18N_WATCH_PATH`（`'/_i18n_watch'`）, així com les funcions auxiliars `compDirFind` i `devLangLoad`, s'exporten des del punt d'entrada per defecte：

- Executa `stylCheck` abans de convertir `.styl`
- En convertir mòduls `.js` que contenen `$i18n`, localitza cap amunt el fitxer `i18n/<from_lang>/_.nt` més proper (i s'interromp automàticament al límit del directori `demo/` per evitar que els fitxers de demostració utilitzin incorrectament termes del cos del component)
- En mode de producció, els termes del paquet principal es compilen mitjançant `manifest` a `i18nReg`, mentre que els del paquet de demostració es compilen mitjançant `demo_manifest` a `i18nComp`; el servidor de desenvolupament incorpora una interfície de compilació sota demanda a `/_i18n/<comp_key>/<lang>.js` i una transmissió SSE per supervisar els fitxers `.nt`

### boot i runtimeMapBuild

Importa des de `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`：analitza les rutes reals de `@webc.site/i18n` i del inductor CSS integrat, i retorna de manera síncrona l'`alias` de Rsbuild i el `dl_map` per a la compilació amb `dl`
- `i18nBootCode(opts)`: genera el codi d'inicialització compartit per a `langConf` i la supervisió de desenvolupament de `/_i18n_watch`

### stylCheck i stylCompile

S'importa de `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: comprova si apareixen regles `@import` en tots els fitxers que acaben en `/_.styl`; en detectar referències entre components, llança un error estructurat i indica que s'importi a `_.js`
- `stylCompile(code, file_path, compress = false)`: primer executa `stylCheck` i després compila amb [Stylus](https://stylus-lang.com/) en una cadena de CSS pur
