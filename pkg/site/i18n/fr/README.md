# Interface de construction de site

Construit des sites statiques multilingues ou des applications hors ligne à partir de documents Markdown et de démonstrations de composants. Le site en ligne propose des pages pré-rendues, des composants interactifs chargés à la demande, un index de documentation lisible par les modèles et un plan du site compressé.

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
- `setUiDir(dir)` spécifie le répertoire des composants, par défaut `ui`.
- `setFromLang(lang)` spécifie la langue source, par défaut utilise `from` ou `zh` dans la configuration.
- `setMode(mode)` sélectionne `page`, `app` ou `s3`, par défaut `page`.
- `setOut(dir)` définit le répertoire racine de sortie pour `page` et `app`. Lors de la construction, l'écriture se fait dans un répertoire temporaire au même niveau ; `<out>/<mode>` n'est remplacé qu'après la finalisation des pages, des ressources et des paquets de composants. Le répertoire de ressources indépendant est basculé conjointement ; en cas d'échec, un retour en arrière est effectué. Le mode S3 ne crée ni ne nettoie le répertoire de sortie.
- `setCacheDir(dir)` spécifie le répertoire racine du cache, par défaut `.cache/webc-site`.
- `setImportmap(enable = true)` contrôle l'utilisation de la carte d'importation définie dans la configuration, activée par défaut.
- `setExtensionless(enable)` détermine si l’extension des ressources statiques est omise ; en cas d’omission, la valeur de la configuration est utilisée et `s3` l’omet par défaut.
- `setTran(enable)` contrôle si le rappel de traduction est appelé avant la construction. Le mode S3 ignore la traduction par défaut, tandis que les autres modes lisent la valeur `tran` dans la configuration.
- `setWriteHistory(enable = true)` contrôle si l'historique des pages est écrit. Le mode S3 ne fait que lire l'historique, toujours en lecture seule.

### Ressources statiques

- `setCdnOut(dir)` définit le répertoire de sortie des ressources pour la construction locale.
- `setCdnPrefix(prefix)` définit le préfixe des URL des ressources et ajoute la barre oblique finale si nécessaire.
- `setSuffix(suffix)` définit un suffixe commun ; `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` et `setBinSuffix` le remplacent individuellement pour les types de ressources correspondants.
- `setEmit(emit)` personnalise l'écriture des ressources statiques. Le rappel reçoit `(buf, kind, ext, hash)` et renvoie la clé de la ressource. Les clés Markdown doivent conserver le suffixe `.md`.
- `setS3Hooks(false)` permet au publiateur externe de prendre le relais sur les deux groupes d'objets et de passer outre les rappels de publication définis dans la configuration.
- `setConcurrency(n = 16)` limite le nombre de traitements simultanés pour les rappels d'écriture de ressources personnalisées. Les écritures en mémoire et sur disque intégrées s'exécutent directement.

### Aperçu et fonctions de rappel

- `setPreview(enable)` démarre un service d’aperçu local après la construction.
- `setHost(host)` et `setPort(port)` spécifient l’adresse et le port d’écoute de l’aperçu ; en cas d’omission, les valeurs `preview.host` et `preview.port` de la configuration sont utilisées.
- `setTranslate(translate)` enregistre la fonction de traduction. Lorsque la traduction est activée, `translate(conf)` est appelée avant la construction.
- `setPublish(publish)` enregistre la fonction de publication des composants. `publish(conf, comp_li, version, dict_map)` n'est appelée que si `page` a activé la vue des composants et dispose de composants officiels. Écrivez dans le `conf.out_dir` de la tâche courante. `dict_map` fournit, par répertoire de composants, le dictionnaire déjà analysé.

## Publication externe

Importez `release` depuis `@webc.site/site`. Utilisez `const [url, compile] = release(cwd)` pour lire l'adresse du site, puis, après avoir fait correspondre le domaine des ressources, appelez `await compile(cdn_prefix, progress)`. Le paramètre optionnel `progress` reçoit le nom et le nombre de phases.

Les deux étapes partagent la même lecture de `site.nt`. Le constructeur renvoie `[assets, pages, lang_li]` ; c'est à l'appelant d'assurer le téléversement, en ignorant le rappel de publication du site.

## Résultat de la construction

Le routage, la démonstration et le dictionnaire partagent le même périmètre de publication. Le site de démonstration scanne les composants officiels et les points d'entrée du site, tandis que le site métier ne collecte les composants qu'en suivant les références du site. Les références directes ou indirectes à des brouillons déclenchent le signalement de la chaîne de dépendances. Le rendu côté serveur et la distribution des composants réutilisent le même lot de dictionnaires. La production fournit directement au packager le code source des entrées et lit les scripts et les styles à partir du graphe de dépendances de l'entrée. Seuls le service de développement et `webc gen` écrivent dans `site/.gen`.

`page` et `s3` partagent le même processus de génération des icônes, des fichiers statiques et des scripts de thread de service. Les fichiers statiques et les styles définis dans la configuration sont vérifiés conjointement ; les liens symboliques pointant vers des ressources de brouillon interrompent la construction. La construction sur disque copie directement les fichiers statiques ordinaires, et les icônes générées ne sont écrites que dans le répertoire de sortie. Le paquet de composants de `page` consomme directement la liste de téléchargement et les fichiers en mémoire. Un site métier ordinaire ne génère ni répertoire de composants ni point d'entrée de démonstration. `app` sérialise les données de page par langue et, une fois le paquetage terminé, écrit ces données comme paramètres dans le script hors ligne, afin d'éviter que le packager n'analyse l'ensemble des données de pages du site.

`await job.build()` renvoie le résumé de cette construction :

- `mode` : mode de construction actuel.
- `page` et `app` retournent `out_dir` et `cdn_out_dir`.
- Le mode S3 renvoie `s3: [assets, pages]`. Ces deux éléments correspondent respectivement à un domaine de ressources indépendant et au site principal ; ils sont stockés par clé d'objet sous la forme `[Buffer, type MIME, résumé complet?]`. L'écriture de ressources intégrée fournit un résumé complet que le publieur peut réutiliser ; pour les pages et les résultats d'écriture personnalisés, le publieur calcule le résumé. La clé de la page d'accueil est `index.html` ; les clés des pages d'accueil par langue et des documents sont de la forme `zh`, `zh/doc/dev`, avec le type `text/html; charset=utf-8`.
- `comp_li` : liste des noms des composants participant à la construction.
- `lang_li` : Liste des langues du site, classée selon l'ordre du menu de langues.
- `route_li` : liste des chemins de sortie des pages, sans préfixe de langue.
- `lang_hash_li` : liste des hachages de ressources `[i18n_hash, data_hash]` pour chaque langue.
- `cdn_prefix` est le préfixe d'adresse des ressources commun aux scripts, aux données, aux dictionnaires et aux polices.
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

lang:
  default: en
  order:
    - en
    - zh
out: dist/site
tran: false
li:
  github: https://github.com/anydb-run/webc
  atomgit: https://atomgit.com/anydb/webc

doc_comp:
  - Code
  - H1
  - Md
  - O

preview:
  host: 127.0.0.1
  port: 4173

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
  bg: #ffffff
  pad: 12
  name: WebC
  short_name: WebC
  theme: #db191f
```

- `url` est l’adresse racine du site ; `name` et `author` sont utilisés pour les métadonnées des pages.
- `from` spécifie la langue source. Le constructeur détecte les pages dans le répertoire de cette langue, lit leur statut de publication et enregistre l'heure de modification du texte original.
- `lang.default` désigne la langue utilisée lorsque le visiteur n'a aucune langue correspondante ; valeur par défaut : `en`, et cette langue doit figurer dans la liste des langues du site. Lors de l'accès à une page sans préfixe de langue, le système procède d'abord à la correspondance avec la sélection enregistrée, puis avec la langue du navigateur, et recourt enfin à `lang.default`.
- `lang.order` définit les langues à épingler en tête, dans l'ordre de la liste. Dans l'exemple ci-dessus, l'anglais et le chinois simplifié sont épinglés ; une même langue ne peut être spécifiée qu'une fois, et les langues non activées sont ignorées.
- Les autres langues sont classées selon l'ordre intégré ; les langues personnalisées sont placées à la fin, ordonnées par code. En l'absence de `lang.order`, toutes les langues suivent l'ordre intégré. Le générateur produit directement le `LANG_LI` trié ; le tri ne modifie pas `lang.default`.
- `out` spécifie le répertoire racine de sortie.
- `li` Configure les liens externes de la barre supérieure dans l'ordre d'écriture. Le nom de la clé commence par une lettre minuscule et peut contenir des lettres minuscules, des chiffres, des tirets et des tirets bas, correspondant au nom de la classe d'icône de [LinkMenu](https://webc.site/zh/ui/LinkMenu). La valeur correspond à une adresse HTTP ou HTTPS complète. Si elle est laissée vide, l'entrée est masquée ; s'il n'y a qu'un seul élément, le lien s'ouvre directement.
- Les modèles, dictionnaires, points d'entrée et historique se trouvent respectivement dans `pug/`, `i18n/`, `entry/` et `history.csv` sous le répertoire du site.
- `doc_comp` spécifie les composants utilisés par les documents Markdown ; par défaut : `Code`, `H1`, `Md`, `O`.
- `css` est la liste des feuilles de style globales, ignorée en mode `app`.
- `math.font` est la feuille de style de police chargée pour les pages contenant des formules, et `md` contrôle l'adresse de référence des liens documentaires, du sommaire et des images, ainsi que le comportement d'ouverture des liens externes dans une nouvelle fenêtre.
- `favicon` contrôle le fichier source de l'icône du site, sa couleur de fond, les marges, son nom et sa couleur thématique ; le mode `app` ne génère pas d'icône.
- `preview.host` et `preview.port` sont les valeurs par défaut du service d'aperçu.
- Par défaut, le rendu de la page 404 repose sur les fichiers intégrés `pug/404.pug` et `view/http404.js` ; il est possible de les remplacer par des versions locales dans `site/pug/404.pug` ou `site/view/http404.js`, ou de désactiver cette fonction en définissant `not_found: false` dans `site.nt`.

### Configuration cible et publication

Les sections `page`, `app` et `s3` remplacent respectivement la configuration de chaque mode correspondant. Le fichier `publish.js` situé dans le répertoire du site exporte par défaut l'objet `{ page, app, s3 }`, qui est fusionné dans la configuration cible correspondante.

- `prefix` définit le préfixe de l'adresse des ressources statiques : `/a/` par défaut pour `page` ; pour `s3`, il doit être défini sur une adresse d'une origine différente de celle du site.
- `cdn_out` définit le répertoire de ressources local, utilisé uniquement pour la sortie locale. `suffix` définit le suffixe des ressources. Les fichiers Markdown conservent toujours le suffixe `.md`.
- `extensionless` détermine si le suffixe des ressources doit être omis.
- `importmap` définit la cartographie des dépendances externes. Les noms et les adresses doivent soit tous se terminer par `/`, soit ne se terminer aucunement par `/`. En mode `app`, toutes les dépendances doivent être préalablement packagées ; la cartographie des importations ne peut pas être conservée.
- Configurer `s3.publish(assets, pages)` dans `publish.js`. Le constructeur collecte la liste complète en mémoire et attend la fin du rappel de publication. Les deux groupes d'objets utilisent le chemin comme clé et `[Buffer, type MIME]` comme valeur. En l'absence de rappel configuré, seule la compilation est effectuée.
- S3 génère et compresse le HTML par langue. Les liens multilingues sont inscrits dans la carte du site.
- Le graphique de l'écran initial est maintenu dans [wait.svg](../../src/svg/wait.svg). Lors de la compilation, une seule copie du SVG est inlinée ; `.W:before` et `.W:after` partagent la même adresse `data:`, sans requête d'image supplémentaire. Deux anneaux concentriques tournent à des vitesses différentes, ce qui donne à la bordure intérieure un aspect fluide. Toute modification du graphique se répercute sur le HTML de tous les éléments qui l'utilisent.
- Le point d'entrée fixe `/B.js` enregistre d'abord la carte d'imports, puis charge en parallèle les feuilles de style et les scripts de modules. Une fois toutes les requêtes terminées, la classe `W` est retirée de `body`. Lorsque le système est réglé sur la réduction des animations, le graphique reste statique ; si les scripts sont désactivés, le contenu statique est affiché directement.
- Lors de la publication, définissez `Content-Type` en fonction du type d'objet. Téléchargez d'abord les ressources hachées. Lors de la première intégration, écrivez d'abord `B.js`, puis la page ordinaire et la page d'accueil. Pour les publications ultérieures, basculez `B.js` après la page d'accueil. Définissez `Cache-Control: no-store` pour `/B.js` et faites en sorte que le CDN et les threads de travail du serveur ignorent le cache.
- `webc site s3 --preview` sert directement les pages et ressources statiques depuis la mémoire, en passant outre les rappels de publication. À l'exception du chemin racine, les adresses avec un slash final redirigent en 301 vers l'adresse sans slash final, en conservant les paramètres de requête.

### Navigation et routage

Pour les navigations internes, la barre latérale requise est déterminée par la route ; le contenu principal et la barre latérale sont lus en parallèle. Pour une même adresse, la barre latérale et la recherche partagent les requêtes en cours ; la requête n'est interrompue qu'après le départ du dernier lecteur. Les applications hors ligne lisent directement les données intégrées.

`nav` et `route` utilisent tous deux le chemin de sortie `out` comme clé ; les entrées de `nav` s'affichent dans la barre supérieure dans leur ordre de déclaration, et le surlignage correspond au préfixe statique de `out` (par ex. `doc/{path}` correspond à `doc` et à `doc/*`). Les entrées `nav` contenant des en-têtes doivent spécifier explicitement `href` (par ex. `href: doc`).

Les champs pris en charge pour chaque entrée sont les suivants :

- `i18n` : champ utilisé uniquement dans `nav`, clé de traduction associée, valeur par défaut `out`.
- `href` : champ utilisé uniquement dans `nav`, chemin de sortie cible du lien de navigation, valeur par défaut `out`.
- `src` : modèle du fichier source, prend en charge `{lang}`, `{name}` et `{path}`. En l'absence de ce champ, il s'agit d'une page virtuelle ne produisant qu'une sortie.
- `view` : nom de la vue à rendre, par défaut `doc`.
- `ignore` : liste des noms de fichiers ou chemins relatifs à ignorer.
- `rss` : si défini sur `true`, le flux RSS par défaut est inclus ; un nom de canal peut également être spécifié.
- `back` : cible de retour, incluant `out`, la clé de traduction `i18n` et `mode` (`all` ou `mob`).
- `href_base`, `dir_base`, `img_base` : remplacent les adresses de base des liens du document, du répertoire et des images.
- `ext_blank` : remplace le paramètre déterminant si les liens externes s'ouvrent dans une nouvelle fenêtre.

Les routes de documentation utilisent uniformément `doc/{path}` et `href: doc` :

- `README.md` est fusionné dans la route du répertoire (le fichier `README.md` à la racine produit `doc`, et `<dir>/README.md` dans un sous-répertoire produit `doc/<dir>`).
- Dès lors qu'un site définit une route `doc/*` contenant `{lang}`, il est obligatoire de déclarer dans `<doc_root>/index.nt` un ordre de barre latérale non vide (liste à plat ou mappings imbriqués ; les suffixes `.md` sont facultatifs sur les entrées). En l'absence de cette déclaration ou si elle est vide, la compilation est immédiatement interrompue.
- Lorsque `index.nt` omet `README`, la page d'accueil de la documentation `doc` reste fixée en tête ; les pages non listées sont ajoutées à la fin par ordre alphabétique de leur chemin.
- Dans un sous-répertoire, si `name.md` ne contient qu'un seul titre de niveau 1 (`# Titre`) après suppression du frontmatter, il sert d'étiquette de groupe pour ce répertoire sans générer de page autonome ; en l'absence de traduction, le titre de la langue source est utilisé. Un `name.md` contenant du contenu est traité comme une page ordinaire.

Les pages sont triées de manière stable par chemin de sortie ; pour un même chemin de sortie, seule la première source correspondante est conservée.

- Lors de la publication, `publish: false` dans l'en-tête du texte source exclut la route, le composant, le dictionnaire et l'index multilingue correspondants. Si un composant public ou sa démonstration référence directement ou indirectement une ébauche, la construction liste la chaîne de dépendances et s'arrête.
- Si la traduction d'une page publiée est manquante, vide ou marquée individuellement comme ébauche, la construction compile les erreurs et conserve le répertoire de publication initial. L'absence de mots dans le dictionnaire empêche également la publication.
- Mode développement (`webc dev`) : les pages et composants marqués `publish: false` affichent toujours leur résumé, leur corps de texte et leurs démos, avec l'étiquette « Non publié » sur la carte et le titre, mais n'apparaissent ni dans `llms.txt`, ni dans `sitemap.xml`, ni dans le flux RSS. L'absence de traductions n'affecte pas la consultation des langues existantes ; l'accès à un chemin de langue non traduit pour un document ou un billet de blog renvoie une erreur 404.

## Index multilingue

Dans `site.nt`, définir `url` avec l'adresse complète du site officiel, par exemple `https://webc.site`. Les modes `page` et `s3` publient tous deux l'index de langues et la carte du site sur le site principal. Le serveur de développement utilise les chemins de `page`. L'application hors ligne ne produit que `index.html` et `app.js`.

- `/llms.txt` liste les points d'entrée de l'index par langue, la langue de visite par défaut étant en tête.
- `/zh/llms.txt` regroupe les contenus par document, blog et composant, et affiche le titre, le résumé et l'adresse Markdown. Pour les autres langues, remplacez `zh` par le code de langue correspondant.
- `/sitemap.xml` est l'index général soumis aux moteurs de recherche. Pour chaque langue, la génération commence à partir d'un fichier tel que `/zh/sitemap.xml.gz` ; lorsque le nombre d'URL dépasse 50 000 ou que la taille décompressée atteint 50 MiB, des fragments supplémentaires comme `sitemap-2.xml.gz` sont créés. Lors du déploiement, les fichiers gzip sont fournis tels quels afin d'éviter toute recompression.
- Chaque enregistrement du plan du site ne contient que l'URL canonique de la page web, répertorie les traductions disponibles et inclut un attribut `x-default` pointant vers `lang.default`. Si le texte source dispose d'un historique, le champ `lastmod` est renseigné. En l'absence d'historique de modification indépendant pour une traduction, ce champ est omis.

### Corps Markdown

Seules les pages disposant d'un fichier source exportent le corps. La construction supprime les métadonnées en en-tête ; les fichiers du dépôt et les images réutilisent l'adresse de base de `md`.

- Le mode `page` fournit directement des fichiers tels que `/zh/index.md`, `/zh/doc/dev.md`. Les corps peuvent s'interlier via ces chemins.
- En mode S3, le contenu est placé dans la collection de ressources sous la clé `<hash>.md`, avec le type `text/markdown; charset=utf-8`. Le constructeur détermine d'abord l'adresse du contenu, puis génère les pages et index qui y font référence.
- En mode `s3`, les interliens entre documents dans le corps pointent vers les pages web de la langue correspondante, évitant ainsi que les noms de fichiers de deux documents soient mutuellement dépendants. Les pages web fournissent l'adresse Markdown de la version actuelle.

Le premier écran et la navigation ultérieure partagent les tâches de chargement de modules par numéro de vue. Lors du changement d'article, le code de vue déjà chargé est réutilisé, tandis que le contenu de la page et l'état de montage restent gérés par la page actuelle. En cas d'échec du chargement, la navigation suivante redemandera le module.

Les pages web pointent vers l'index de langue via `rel="describedby"` et vers le corps du texte via `rel="alternate" type="text/markdown"`. Lors du changement de page ou de langue, l'URL canonique, les liens interlingues, le résumé de partage et les données structurées sont mis à jour simultanément. La page 404 est marquée `noindex`.

Pour le formatage, consultez la [proposition llms.txt](https://llmstxt.org/), le [protocole des plans du site](https://www.sitemaps.org/protocol.html) et le [guide Google sur les pages multilingues](https://developers.google.com/search/docs/specialty/international/localized-versions).

## Fichiers publics

Le répertoire `public/` à la racine du projet correspond au chemin racine du site. En développement, les fichiers sont servis par Rsbuild ; `page` les copie dans le répertoire de sortie, et le mode S3 les charge dans l'ensemble d'objets du site principal. L'application hors ligne ne contient pas ces fichiers.

- L'icône du site est lue à partir du fichier `logo.svg` dans le répertoire du site. La construction locale copie le fichier source vers `public/favicon.svg`. Le mode S3 génère un objet homonyme en mémoire. Les deux modes génèrent un `favicon.ico`, un PNG et un manifeste d'application. Le navigateur lit l'icône de l'onglet depuis `/favicon.ico`.
- Lorsque le serveur de développement balaye les routes, seul le texte source est lu ; la traduction dans la langue correspondante n'est lue que lors de l'accès à une page, un répertoire ou un index. Les traductions et les résultats de traduction manquante sont mis en cache jusqu'au prochain balayage. Avant la publication, les traductions de toutes les pages sont tout de même vérifiées.
- Le serveur de développement regroupe les sauvegardes récentes dans les répertoires du site, des composants et des extensions en une seule analyse. L'analyse s'exécute séquentiellement et, en cas de succès, la route est changée. En cas d'erreur de configuration, la page actuelle est conservée ; il suffit de corriger puis d'enregistrer à nouveau pour réessayer.
- Le serveur de développement surveille le fichier source de l'icône. Après enregistrement, les icônes sont automatiquement régénérées et la page est notifiée d'actualiser. Si le SVG ne peut pas être analysé temporairement, la version précédente de l'icône est conservée et les mises à jour reprennent une fois la correction effectuée.
- La liste d'application fournit des icônes transparentes et des icônes recadrables pour les tailles 192 et 512 pixels respectivement. Les icônes recadrables et les icônes pour l'écran tactile Apple utilisent `favicon.bg` comme couleur de fond. `favicon.pad` indique la marge latérale sur un canevas de 64 unités, valeur par défaut 12. Les icônes recadrables prévoient au moins 14 de marge, garantissant que les quatre coins du motif carré se situent également dans la [zone de sécurité circulaire](https://www.w3.org/TR/appmanifest/#icon-masks).
- Soumettez les fichiers sources des icônes, la configuration du site et les fichiers publics maintenus manuellement. Les icônes et la liste d'application générées automatiquement dans `public/` n'ont pas besoin d'être soumises ; les noms de fichiers sont listés dans le `.gitignore` à la racine du projet.
- Au premier lancement, le fichier `robots.txt` manquant est créé ; les modifications manuelles ultérieures sont conservées. En cas de changement de domaine, mettez à jour simultanément l'adresse du plan du site qu'il contient.
- Les fichiers de vérification du domaine peuvent être placés dans `public/`. Le plan du site et le flux RSS sont générés à partir des routes et ne nécessitent aucune maintenance manuelle.

## Exportation auxiliaire

Lors de l'importation par chemin, les interfaces auxiliaires de construction suivantes sont également exposées :

- `confLoad(options)` de `@webc.site/site/conf.js` : les paramètres comprennent `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless` et `importmap` ; la fonction renvoie la configuration du site normalisée.
- `@webc.site/site/dev.js` exporte par défaut la fonction de démarrage du serveur de développement ; les paramètres comprennent `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `cache_dir`, `port` et `host`.
- `routeScan(conf)` dans `@webc.site/site/route.js` : renvoie `{ use_ui, dict_dir_li, lang_li, comp_li, page_li, doc_groups, doc_order }`. Pour les pages disposant d'un fichier source, le contenu principal est lu via `page.source.text(lang)`. Remplacez les anciens appels à `text.get(lang)` par cet appel de fonction ; pour déterminer si une traduction existe, comparez avec `undefined`.
- L'[outil en ligne de commande](https://www.npmjs.com/package/@webc.site/cli) a les rappels de traduction et de publication de composants déjà configurés.
