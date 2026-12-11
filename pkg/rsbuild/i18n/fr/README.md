# @webc.site/rsbuild

Plugin de compilation, vérificateur de styles et générateur d'amorçage public pour webc, basé sur [Rsbuild](https://rsbuild.dev/).

Prend en charge la compilation Stylus et la vérification des contraintes de styles inter-composants, la réécriture des macros `$i18n` selon les limites composant/démo, la fourniture de packs linguistiques à la demande en phase de développement et d'une interface de rafraîchissement à chaud SSE, ainsi que la génération de la mappage des chemins d'exécution et du code d'amorçage.

## Utilisation

Démonstration tirée de [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) :

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Génère une configuration avec les plugins de compilation WebC Stylus et $i18n
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Valide les règles de style des composants (interdiction d'utiliser @import entre composants dans les fichiers _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Interfaces

### rsbuildConf

`rsbuildConf(opts)` génère un objet de configuration Rsbuild complet :

- Options générales : `cwd`, `entry`, `out_dir` (par défaut `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- Options de sortie et de page : `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })`, le chemin de flux d'événements `I18N_WATCH_PATH` (`'/_i18n_watch'`) et les fonctions utilitaires `compDirFind`, `devLangLoad` sont exportés depuis l'entrée par défaut :

- `stylCheck` est exécuté avant la conversion des fichiers `.styl`
- Lors de la conversion de modules `.js` contenant `$i18n`, localise le fichier `i18n/<from_lang>/_.nt` le plus proche en remontant dans l'arborescence (avec coupure automatique aux limites du répertoire `demo/`, afin d'empêcher les fichiers de démo d'utiliser par erreur des termes du composant lui-même)
- En mode production, les termes du paquet principal sont compilés via `manifest` en `i18nReg` ; ceux du paquet de démo sont compilés via `demo_manifest` en `i18nComp` ; le serveur de développement intègre une interface de compilation à la demande `/_i18n/<comp_key>/<lang>.js` ainsi qu'une diffusion SSE de surveillance des fichiers `.nt`

### boot et runtimeMapBuild

Importé depuis `@webc.site/rsbuild/boot.js` :

- `runtimeMapBuild()` : analyse les chemins réels de `@webc.site/i18n` et de l'injecteur CSS intégré, puis renvoie de manière synchrone les `alias` de Rsbuild et le `dl_map` utilisé pour la construction `dl`
- `i18nBootCode(opts)` : génère le code d'amorçage partagé pour `langConf` et la surveillance en développement de `/_i18n_watch`

### stylCheck et stylCompile

Importer depuis `@webc.site/rsbuild/stylCheck.js` :

- `stylCheck(code, file_path)` : vérifie si les fichiers se terminant par `/_.styl` contiennent des règles `@import` ; en cas de référence inter-composants, lève une erreur structurée et indique d'importer dans `_.js`
- `stylCompile(code, file_path, compress = false)` : exécute d'abord `stylCheck`, puis compile le code en une chaîne CSS pure à l'aide de [Stylus](https://stylus-lang.com/)
