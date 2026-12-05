# @webc.site/rsbuild

Pluginset et middleware du serveur de développement de [Rsbuild](https://rsbuild.dev/) unifiant les builds côté Web et [Lynx](https://lynxjs.org/).

Responsable du montage de la compilation Stylus et de la vérification des contraintes de styles entre composants, de la réécriture en temps réel des macros `$i18n`, de la fourniture d'interfaces de requête pour les packs linguistiques en développement et du rafraîchissement à chaud en cas de modification de fichiers, ainsi que de l'interface d'indexation des ressources du site de démonstration des composants.

## Utilisation

Démonstration tirée de [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) :

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Génère une configuration Rsbuild Web avec middleware de développement pour le site de démonstration
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // Génère une configuration Rsbuild Lynx avec canal de rechargement SSE
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// Valide les règles de style des composants (interdiction d'utiliser @import entre composants dans les fichiers _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## Interfaces

### rsbuildConf

`await rsbuildConf(opts)` génère un objet de configuration Rsbuild complet :

- Options générales : `cwd`, `target` (`'web'` ou `'lynx'`), `entry`, `out_dir` (par défaut `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Options spécifiques à Web : `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- Lorsque `target: 'lynx'` est sélectionné, charge [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin), redirige automatiquement `@webc.site/web`, `clip.js` et `scroll.js` vers leurs implémentations correspondantes dans [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) et configure la stratégie de découpage « all-in-one »

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` et le chemin de flux d'événements persistant `I18N_WATCH_PATH` (`'/_i18n_watch'`) sont exportés depuis l'entrée par défaut :

- `stylCheck` est exécuté avant la conversion des fichiers `.styl`
- Lors de la conversion de modules `.js` contenant `$i18n`, localise vers le haut le fichier `i18n/<from_lang>/_.nt` du composant et appelle `i18nTransform`
- Le serveur de développement intègre l'interface de compilation à la demande `/_i18n/<comp_key>/<lang>.js` et la diffusion SSE pour la surveillance des fichiers `.nt`

### stylCheck et stylCompile

Importer depuis `@webc.site/rsbuild/stylCheck.js` :

- `stylCheck(code, file_path)` : vérifie si les fichiers se terminant par `/_.styl` contiennent des règles `@import` ; en cas de référence inter-composants, lève une erreur structurée et indique d'importer dans `_.js`
- `stylCompile(code, file_path, compress = false)` : exécute d'abord `stylCheck`, puis compile le code en une chaîne CSS pure à l'aide de [Stylus](https://stylus-lang.com/)

### pluginLynxReload et lanIpFind

Importer depuis `@webc.site/rsbuild/lynxReload.js` :

- `pluginLynxReload()` : enregistre le point de terminaison SSE `RELOAD_PATH` (`'/_webc_reload'`) ; après chaque compilation incrémentielle sans erreur de Lynx, envoie `data: reload` au client hôte
- `lanIpFind()` : renvoie la première adresse IPv4 du réseau local non bouclante de la machine, utilisable pour scanner un code QR ou saisir une adresse de débogage depuis un appareil mobile

### Outils et plugins du site de démonstration

Importer depuis `@webc.site/rsbuild/site.js` :

- `pluginSite({ cwd, ui_dir, from_lang })` : en mode développement du site de démonstration, intercepte `/ls/<lang>.json` et `/doc/<Comp>/<lang>.md` pour renvoyer dynamiquement la liste des composants et leur documentation
- Exports complémentaires : `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`
