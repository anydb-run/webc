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

`rsbuildConf(opts = {})` génère l'objet de configuration Rsbuild complet :

- `cwd` : répertoire racine du projet, par défaut `process.cwd()`.
- `entry` : objet d'entrée Rsbuild, par exemple `{ index: './ui/Demo/demo/_.js' }`.
- `out_dir` : répertoire de sortie, relatif à `cwd`, par défaut `'dist'`.
- `html_template` : chemin du modèle de page, actif uniquement si le plugin HTML n'est pas désactivé.
- `asset_prefix` : préfixe d'URL des ressources ; en cas d'omission, la valeur par défaut de Rsbuild est utilisée.
- `clean_dist` : indique si le répertoire de sortie est nettoyé avant la compilation ; activé par défaut en mode production.
- `flat_hash` : si défini à `true`, les ressources sont placées à plat dans le répertoire racine de sortie, avec un hash de contenu de 12 caractères et les suffixes spécifiés par `flat_ext_li`. Le mode de prévisualisation de démo et la compilation du site utilisent ce mode.
- `single_bundle` : si défini à `true`, désactive les chunks de code asynchrones, inliné les styles et convertit les images et autres ressources en Data URL, produisant un unique bundle hors ligne.
- `imports` : correspondance des dépendances externes ; les clés sont des noms de module ou des préfixes terminés par `/` ; les imports correspondants sont conservés comme imports ESM externes natifs.
- `flat_ext_li` : liste des suffixes `[js, css, font, svg, png]` en mode `flat_hash`, par défaut `['.js', '.css', '.woff2', '.svg', '.png']`.
- `from_lang` : langue source, par défaut `zh`.
- `is_prod` : indique si le mode production est activé, par défaut `false`. S'il est activé, `mode: 'production'` est configuré et transmis au plugin.
- `manifest` et `demo_manifest` : liste des paquets de langues en mode production, utilisée pour générer `i18nReg` et `i18nDemo`.
- `define` : table de substitution des constantes en phase de compilation.
- `disable_html` : lorsqu'il est réglé sur `true`, désactive le plugin HTML.
- `emit_manifest` : lorsqu'il est réglé sur `true`, génère le fichier de manifeste Rsbuild.
- `onI18n` : callback de mise à jour du dictionnaire `onI18n(comp_key)` ; s'il est omis, le rafraîchissement est diffusé via SSE.
- `extra_plugins` : liste des plugins Rsbuild ajoutés après les plugins WebC.
- `extra_alias` : alias de chemin ajoutés après les alias d'exécution, pouvant écraser les mappings intégrées.

La configuration utilise toujours l'environnement `web` ; lors de la surveillance, `.git`, `node_modules` et tout répertoire `i18n` à n'importe quel niveau sont ignorés.

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest, onI18n })` est exporté depuis l'entrée par défaut ; tous les champs sont optionnels, `cwd` prend `process.cwd()` par défaut, `from_lang` prend `zh` par défaut, `is_prod` prend `false` par défaut, et les manifestes prennent l'objet vide par défaut.

Le préfixe de requêtes de développement `DEV_I18N_PREFIX` et le chemin du flux d'événements `I18N_WATCH_PATH` sont exportés depuis `@webc.site/rsbuild/const.js`, avec pour valeurs respectives `/_i18n/` et `/_i18n_watch`. Les comportements du plugin incluent :

- Exécuter `stylCheck` avant la conversion des `.styl`, puis compiler via `@1-/stylus`.
- Compiler les gabarits `.pug` en modules de mise à jour du DOM côté navigateur.
- Utiliser `i18nFile` de `@webc.site/compile` pour transformer les modules important la macro `$i18n`, localiser le fichier `i18n/<from_lang>/_.nt` le plus proche vers le haut, et tronquer automatiquement à la frontière du répertoire `demo/` afin d'empêcher les fichiers de démonstration de réutiliser à tort des entrées du composant principal.
- En mode production, les entrées du paquet principal sont compilées via `manifest` en `i18nReg`, et celles du paquet de démo via `demo_manifest` en `i18nDemo`.
- Le serveur de développement expose une interface de compilation à la demande `/_i18n/<comp_key>/<lang>.js` et un diff SSE sur `/_i18n_watch`. Après surveillance des modifications des fichiers `.nt`, il appelle `onI18n(comp_key)` ; s'il est omis, une diffusion est effectuée vers les clients SSE.

### boot et runtimeMapBuild

Importé depuis `@webc.site/rsbuild/boot.js` :

- `runtimeMapBuild()` : résout les chemins réels de `@webc.site/rsbuild/css.js` et `@webc.site/pugc/rt.js`, et renvoie `{ alias, dl_map }`. `alias` sert à Rsbuild pour résoudre les imports d'exécution, et `dl_map` associe chaque nom de module au couple `[nom de fichier de téléchargement, chemin absolu]`.
- `i18nBootCode(opts)` : génère la chaîne de code de bootstrap linguistique. `opts` prend en charge les champs suivants :
  - `ui_root` : répertoire du composant, servant à localiser `ui/$i18n/_.js`.
  - `lang_li` : liste des langues disponibles.
  - `from_lang` : langue source, chaîne vide par défaut.
  - `lang_expr` : chaîne d'expression passée comme langue initiale ; si omise, détectée par le runtime.
  - `lang_hash_li` : liste des empreintes des paquets linguistiques du site ; si transmise, génère `setPacks(lang_base, lang_hash_li)`.
  - `lang_base` : préfixe du paquet linguistique, `'/'` par défaut.
  - `dev_watch` : lorsqu'il est réglé sur `true`, importe `devWatch` depuis `$i18n/dev.js` et se connecte au flux d'événements de mise à jour à chaud.

### stylCheck et stylCompile

Importer depuis `@webc.site/rsbuild/stylCheck.js` :

- `stylCheck(code, file_path)` : vérifie si tous les fichiers se terminant par `/_.styl` contiennent des règles `@import` ; en cas de référence inter-composants, lève une erreur structurée `[10, message]` et indique d'importer dans `_.js`.
- `stylCompile(code, file_path)` : exécute d'abord `stylCheck`, puis compile via `@1-/stylus` en une chaîne CSS conservant l'imbrication native. L'aperçu en développement, la construction du site et la distribution des composants partagent ce point d'entrée.

### Injection de styles et flux d'événements

- `css(txt, root = globalThis.document)` : importé depuis `@webc.site/rsbuild/css.js`. Injecte le texte de style dans le document spécifié ou une Shadow Root, en dédupliquant par conteneur. Retourne le `CSSStyleSheet` ou l'élément `<style>` injecté ; retourne `null` en cas de doublon ou d'invalidité.
- `cssLoad(url, doc = globalThis.document)` : injecte dans le document un lien de feuille de style pointant vers `url`, en dédupliquant par adresse. Retourne l'élément `<link>` ou `null`.
- `sseHub()` : importé depuis `@webc.site/rsbuild/sse.js`, retourne `{ serve, broadcast, close }`. `serve(req, res)` prend en charge la réponse SSE, `broadcast(data = 'reload')` diffuse un message, `close()` termine et vide tous les clients.
