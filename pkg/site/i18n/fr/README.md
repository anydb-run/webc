# Interface de construction de site

Construit la configuration du site, les documents Markdown, les démonstrations de composants et les ressources publiques en un site statique déployable, et génère des îles interactives, des packs de localisation, des plans du site et des icônes chargés à la demande. Prend en charge les modes `page`, `app` et `s3`.

Importez `init` depuis `@webc.site/site` en passant le répertoire racine du projet. Chaque appel à `init(cwd)` crée une tâche indépendante. Appelez `setXxx` au besoin, puis exécutez `await job.build()`. Par défaut, lit `site/site.nt`, mode de construction `page`. Toutes les méthodes de configuration renvoient la tâche courante, permettant un enchaînement.

## Utilisation

Démonstration issue de [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/site/examples/basic.js) :

```js
import { init } from '@webc.site/site'

// Construit la sortie des pages statiques, sans exécuter la traduction ni l'écriture de l'historique
const job = init(process.cwd())
    .setMode('page')
    .setOut('dist/site')
    .setTran(false)
    .setWriteHistory(false),
  { out_dir, page_count } = await job.build()

console.log(out_dir, page_count)
```

## Méthodes de tâche

### Entrées et modes de construction

- `init(cwd = process.cwd())` crée une tâche de construction indépendante.
- `setConf(path)` spécifie le fichier de configuration du site, par défaut lit `site/site.nt`.
- `setSiteDir(dir)` spécifie le répertoire du site, par défaut `site`.
- `setUiDir(dir)` spécifie le répertoire des composants, par défaut utilise `ui_dir` ou `ui` dans la configuration.
- `setFromLang(lang)` spécifie la langue source, par défaut utilise `from` ou `zh` dans la configuration.
- `setMode(mode)` sélectionne `page`, `app` ou `s3`, par défaut `page`.
- `setOut(dir)` spécifie le répertoire racine de sortie, par défaut utilise `out` dans la configuration ; la sortie réelle se trouve dans `<out>/<mode>`, le mode `s3` ajoute `www` en dessous. La construction nettoie le répertoire de sortie du mode courant.
- `setCacheDir(dir)` spécifie le répertoire racine du cache, par défaut `.cache/webc-site`.
- `setExt(ext)` définit l'extension de routage des pages, par défaut chaîne vide ; le mode `app` n'ajoute jamais d'extension.
- `setImportmap(enable = true)` contrôle l'utilisation de la carte d'importation définie dans la configuration, activée par défaut.
- `setExtensionless(enable)` détermine si l’extension des ressources statiques est omise ; en cas d’omission, la valeur de la configuration est utilisée et `s3` l’omet par défaut.
- `setTran(enable)` détermine si le rappel de traduction est appelé avant la construction ; en cas d’omission, la valeur `tran` de la configuration est utilisée.
- `setWriteHistory(enable = true)` détermine si l’historique des pages est écrit ; une fois cette option désactivée, seul l’historique existant est lu.

### Ressources statiques

- `setCdnOut(dir)` définit le répertoire de sortie des ressources.
- `setCdnPrefix(prefix)` définit le préfixe des URL des ressources et ajoute la barre oblique finale si nécessaire.
- `setSuffix(suffix)` définit un suffixe commun ; `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` et `setBinSuffix` le remplacent individuellement pour les types de ressources correspondants.
- `setEmit(emit)` personnalise l’écriture des ressources. `emit(buf, kind, ext, hash)` reçoit le contenu de la ressource, le numéro de type, le suffixe et le hachage du contenu, puis renvoie la clé de la ressource. En cas d’omission, la ressource est écrite dans le répertoire des ressources ; en mode `s3`, `upload(key, buf, mime)` est également appelé.
- `setConcurrency(n = 16)` définit le nombre d’écritures simultanées de ressources.

### Aperçu et fonctions de rappel

- `setPreview(enable)` démarre un service d’aperçu local après la construction.
- `setHost(host)` et `setPort(port)` spécifient l’adresse et le port d’écoute de l’aperçu ; en cas d’omission, les valeurs `preview.host` et `preview.port` de la configuration sont utilisées.
- `setTranslate(translate)` enregistre la fonction de traduction. Lorsque la traduction est activée, `translate(conf)` est appelée avant la construction.
- `setPublish(publish)` enregistre la fonction de publication des composants. En mode `page`, `publish(conf, cacheDir, version)` est appelée.

## Résultat de la construction

`await job.build()` renvoie le résumé de cette construction :

- `mode` : mode de construction actuel.
- `out_dir` et `cdn_out_dir` : chemins absolus du répertoire racine du site et du répertoire des ressources statiques.
- `comp_li` : liste des noms des composants participant à la construction.
- `lang_li` : liste des langues incluses dans la construction.
- `route_li` : liste des chemins de sortie des pages, sans préfixe de langue.
- `lang_hash_li` : liste des hachages de ressources `[i18n_hash, data_hash]` pour chaque langue.
- `pfx_li` : préfixes des quatre types de ressources `[asset, data, i18n, font]`.
- `font_math_key` : adresse de la police mathématique utilisée par les pages contenant des formules ; chaîne vide en l’absence de formules.
- `emit_cnt` et `dedup_cnt` : nombre de ressources écrites et nombre de ressources après déduplication.
- `page_count` : nombre de pages canoniques, hors copies linguistiques et pages de redirection.
- `any_math` : indique s’il existe des pages nécessitant le chargement d’une police mathématique.
- `favicon_generated` : indique si l’icône du site a été régénérée lors de cette construction.
- Lorsque l’aperçu est activé, `url` et `server` sont également renvoyés ; utilisez `server.stop()` pour arrêter le service.

## Configuration du site

La configuration par défaut provient de `site/site.nt`. Champs de base :

```nt
url: https://webc.site
name: WebC
author: WebC
from: zh
out: dist/site
ui_dir: ui
pug: pug
view: view
i18n: i18n
entry: entry
history: history.csv
public: public
publish: publish.js
tran: false
doc_comp:
  - Code
  - H1
  - Md
  - O

preview:
  host: 127.0.0.1
  port: 4173

not_found:
  view: http404

css:
  - https://cdn.jsdmirror.com/npm/18s@0.2.26/_.css

math:
  font: https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css

md:
  href_base: https://atomgit.com/anydb/webc/blob/main/
  dir_base: https://atomgit.com/anydb/webc/tree/main/
  img_base: https://atomgit.com/anydb/webc/raw/main/
  ext_blank: true

favicon:
  src: logo.svg
  bg: #ffffff
  pad: 12
  name: WebC
  short_name: WebC
  theme: #db191f
```

- `url` est l’adresse racine du site ; `name` et `author` sont utilisés pour les métadonnées des pages.
- `from`, `out`, `ui_dir` et `ext` fournissent les valeurs de construction par défaut, qui peuvent être remplacées par les méthodes de tâche.
- `pug`, `view`, `i18n`, `entry`, `history` et `public` sont des emplacements relatifs au répertoire du site ou à la racine du projet.
- `doc_comp` spécifie les composants utilisés par les documents Markdown ; par défaut : `Code`, `H1`, `Md`, `O`.
- `css` est la liste des feuilles de style globales, ignorée en mode `app`.
- `math.font` est la feuille de style de police chargée pour les pages contenant des formules, et `md` contrôle l'adresse de référence des liens documentaires, du sommaire et des images, ainsi que le comportement d'ouverture des liens externes dans une nouvelle fenêtre.
- `favicon` contrôle le fichier source de l'icône du site, sa couleur de fond, les marges, son nom et sa couleur thématique ; le mode `app` ne génère pas d'icône.
- `preview.host` et `preview.port` sont les valeurs par défaut du service d'aperçu.
- `not_found.view` spécifie la vue de la page 404 ; en l'absence de cette valeur, le système vérifie l'existence de `pug/404.pug`.

### Configuration cible et publication

Les sections `page`, `app` et `s3` écrasent respectivement la configuration du mode correspondant. Le module JS pointé par `publish` exporte par défaut l'objet `{ page, app, s3 }`, qui est fusionné dans la configuration cible correspondante.

- `prefix` définit le préfixe de l'adresse des ressources statiques : `/a/` par défaut pour `page` ; pour `s3`, il doit être défini sur une adresse d'une origine différente de celle du site.
- `cdn_out` définit le répertoire de sortie des ressources statiques, `suffix` leur suffixe et `ext` l'extension des chemins de routage des pages.
- `extensionless` détermine si le suffixe des ressources doit être omis.
- `importmap` définit la cartographie des dépendances externes. Les noms et les adresses doivent soit tous se terminer par `/`, soit ne se terminer aucunement par `/`. En mode `app`, toutes les dépendances doivent être préalablement packagées ; la cartographie des importations ne peut pas être conservée.
- `s3.upload` reçoit la clé, le contenu et le type MIME des ressources pour les télécharger sur S3. S'il est omis, les écritures se limitent au répertoire local.

### Navigation et routage

`nav` définit les éléments de navigation ; chacun contient `key`, `href` et le facultatif `match`. `key` correspond à la clé de traduction, `href` est le chemin de sortie de la page cible et `match` détermine si l'élément courant est mis en surbrillance.

`route` définit la source et la sortie des pages ; les champs de chaque élément sont les suivants :

- `src` : modèle du fichier source, prenant en charge `{lang}`, `{name}` et `{path}`. S'il est omis, la page est considérée comme n'ayant que la sortie.
- `out` : modèle du chemin de sortie, pouvant utiliser les mêmes substituts que `src`.
- `view` : nom de la vue à rendre, par défaut `doc`.
- `ignore` : liste des noms de fichiers ou chemins relatifs à ignorer.
- `rss` : si défini sur `true`, le flux RSS par défaut est inclus ; un nom de canal peut également être spécifié.
- `back` : cible du retour, comprenant `out`, la clé de traduction `label` et `mode` (`all` ou `mob`).
- `href_base`, `dir_base`, `img_base` : remplacent les adresses de base des liens du document, du répertoire et des images.
- `ext_blank` : remplace le paramètre déterminant si les liens externes s'ouvrent dans une nouvelle fenêtre.

Les pages Markdown dont le front matter contient `publish: false` sont ignorées. Les pages sont triées de manière stable selon leur chemin de sortie ; pour une même sortie, seule la première source correspondante est conservée.

## Fichiers publics

Le répertoire `public/` à la racine du projet correspond au chemin racine du site. En développement, Rsbuild sert directement les fichiers ; lors de la construction pour `page` et `s3`, ils sont copiés dans le répertoire racine du site. L'application `app` hors ligne n'inclut pas ces fichiers.

- L'icône du site lit par défaut `site/logo.svg` ; on peut utiliser `favicon.src` pour spécifier un chemin relatif au fichier de configuration du site. Lors de la construction, le fichier source est copié tel quel sous `public/favicon.svg`, et les fichiers `favicon.ico`, PNG ainsi que le manifeste d'application sont générés. Le navigateur charge l'icône de l'onglet depuis `/favicon.ico`.
- Le serveur de développement surveille le fichier source de l'icône. Après enregistrement, les icônes sont automatiquement régénérées et la page est notifiée d'actualiser. Si le SVG ne peut pas être analysé temporairement, la version précédente de l'icône est conservée et les mises à jour reprennent une fois la correction effectuée.
- La liste d'application fournit des icônes transparentes et des icônes recadrables pour les tailles 192 et 512 pixels respectivement. Les icônes recadrables et les icônes pour l'écran tactile Apple utilisent `favicon.bg` comme couleur de fond. `favicon.pad` indique la marge latérale sur un canevas de 64 unités, valeur par défaut 12. Les icônes recadrables prévoient au moins 14 de marge, garantissant que les quatre coins du motif carré se situent également dans la [zone de sécurité circulaire](https://www.w3.org/TR/appmanifest/#icon-masks).
- Soumettez les fichiers sources des icônes, la configuration du site et les fichiers publics maintenus manuellement. Les icônes et la liste d'application générées automatiquement dans `public/` n'ont pas besoin d'être soumises ; les noms de fichiers sont listés dans le `.gitignore` à la racine du projet.
- Au premier lancement, le fichier `robots.txt` manquant est créé ; les modifications manuelles ultérieures sont conservées. En cas de changement de domaine, mettez à jour simultanément l'adresse du plan du site qu'il contient.
- Les fichiers de vérification du domaine peuvent être placés dans `public/`. Le plan du site et le flux RSS sont générés à partir des routes et ne nécessitent aucune maintenance manuelle.

## Exportation auxiliaire

Lors de l'importation par chemin, les interfaces auxiliaires de construction suivantes sont également exposées :

- `confLoad(options)` de `@webc.site/site/conf.js` : les paramètres comprennent `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `ext`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless`, `importmap` ; renvoie la configuration du site normalisée.
- `@webc.site/site/dev.js` exporte par défaut la fonction de démarrage du serveur de développement, les paramètres comprennent `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `ext`, `cache_dir`, `port`, `host`.
- `routeScan(conf)` de `@webc.site/site/route.js` : renvoie `{ comp_li, lang_li, page_li }`.
- `publicCopy({ public_dir, out_dir, worker_file })` de `@webc.site/site/public.js` copie les fichiers publics et construit le Service Worker ; `faviconWatch(conf, cache_dir, reload)` surveille les fichiers sources des icônes.
- `historyRead(csv_path)` de `@webc.site/site/history.js` lit l'historique des pages ; `historySync(csv_path, item_li, cwd, now_iso?)` fusionne et écrit l'historique.
- L'[outil en ligne de commande](https://www.npmjs.com/package/@webc.site/cli) a les rappels de traduction et de publication de composants déjà configurés.
