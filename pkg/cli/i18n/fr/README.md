# @webc.site/cli

Outil en ligne de commande `webc`, chargé de la génération de squelettes de composants, du débogage avec rechargement à chaud, de la construction en deux étapes de composants Web indépendants, de la synchronisation de composants par Git et liens symboliques à chemins relatifs, de la compilation de la traduction multilingue et de la construction de sites de démonstration statiques.

Le script de construction utilise l'interface du site via `@webc.site/site`. La configuration de vérification du projet est importée depuis `@webc.site/cli/knip.js`.

## Installation

Installer l'outil en ligne de commande global (il faut d'abord installer [Bun](https://bun.sh/)) :

```sh
bun i -g @webc.site/cli
```

## Utilisation

Créer et prévisualiser un composant individuel ou un site de démonstration complet :

```sh
# Génère un composant, ses styles, ses entrées i18n et un modèle de démonstration sous ui/Alert
webc new Alert

# Démarrer le serveur de développement du site de démonstration de la bibliothèque complète
webc dev

# Démarrer le serveur de débogage pour un seul composant
webc dev Copy
```

Construire des composants indépendants en deux étapes, ou synchroniser les composants liés symboliquement depuis le dépôt `webc` du répertoire parent.

```sh
# Première étape : compiler ui/ en un composant téléchargeable (dist/dl) lisible, utilisant des chemins relatifs et conservant les dépendances externes nécessaires
webc dl

# Étape 2 : générer depuis dist/dl les artefacts minifiés et importables par URL en ligne destinés à la publication CDN/npm (dist/pub)
webc pub

# Cloner ou mettre à jour ../webc dans le répertoire parent, analyser les références du projet et créer des liens symboliques vers les composants et leurs dépendances transitoires dans ext/webc
webc add

# Créer des liens symboliques vers des composants spécifiés explicitement, ou sauter git pull pour réutiliser le dépôt local
webc add Copy --no-pull
```

Traduire et construire le site de démonstration ou le paquet de localisation :

```sh
# Valider la syntaxe .nt et exécuter une traduction incrémentale via @i18n.site/sdk
webc tran

# Compiler uniquement les paquets de langue dans dist/i18n
webc i18n

# Construire et prévisualiser le site statique
webc site --preview
```

## Arguments en ligne de commande

### Créer le site

```sh
webc init demo --pages home,doc,blog,about
cd demo
bun install
bun run add
bun run check
bun run build
```

Associez le kit d'outils local avec `--local /path/to/webc`. Les composants sont reliés par des liens symboliques à partir de la même base de code ; en mode hors ligne, exécutez `bun run add --no-pull`. Si vous avez besoin de la liste des composants et de leurs pages de détails, ajoutez `ui` à `--pages`. Par défaut, les nouveaux composants sont des brouillons ; vous pouvez d'abord les déboguer avec `webc dev Alert`.

### `new <name>`

La première lettre détermine le type de squelette. Les répertoires existants ne sont pas écrasés.

- `webc new motionCurve` utilise un nom en camelCase, générant un point d'entrée de script pur `_.js` et un `i18n/<from>/README.md` en attente de publication.
- `webc new Alert` utilise un nom en PascalCase, générant le point d'entrée du composant, les styles, la documentation, l'entrée du glossaire du composant et une démo autonome.

- `<name>` : paramètre positionnel obligatoire, nom du composant
- `--ui-dir` : répertoire racine de la bibliothèque de composants, valeur par défaut `ui`
- `--from` : langue source, par défaut hérite du `from` du site, utilise `zh` si non configuré
- `--cat` : écrit le nom de la catégorie dans `site/compGroup.js`. Par défaut, les outils en camelCase sont classés dans `cat_js` et les composants en PascalCase dans `cat_ui`. Les adaptateurs `.api` suivent le composant portant le même nom.

### `check`

`webc check` et les hooks de commit partagent les vérifications des unités de style, des normes de codage, des dépendances de composants, des liens symboliques et de Knip. Le site de démonstration des composants vérifie si les composants publics et leurs démos dépendent de brouillons. Lors de la création et de la vérification de composants, le tableau `GROUP_LI` dans `site/compGroup.js` est lu ; les noms présents dans les commentaires ne sont pas considérés comme enregistrés.

- `import-cycle` répertorie les cycles formés par des importations statiques et des réexportations. Les importations dynamiques, les appels `require` et les ressources lues depuis leur texte source ou leur adresse ne sont pas pris en compte.
- `import-layer` signale les références inter-couches. Un composant ne peut pas référencer le site, le backend ou les outils de build ; le site ne peut pas référencer directement le backend ; une bibliothèque ne peut pas référencer le projet du site ou le backend. Ces limites s'appliquent également aux importations dynamiques.

Le `knip.config.js` à la racine du projet importe la configuration partagée depuis `@webc.site/cli/knip.js`. `siteKnip(import.meta.dirname)` enregistre les entrées de build existantes et les vues activées par les routes. Knip identifie les tests via `bun test` dans `package.json`. Les composants et leurs entrées de démo ne sont listés comme modules indépendants qu'une fois l'affichage des composants activé. Les fonctions utilitaires doivent toujours avoir un appelant réel.

### `dev [comp]`

Démarre le serveur de développement isolé pour le débogage ou la présentation d'un seul composant. Si `--from` n'est pas spécifié, la langue source du site est utilisée ; par défaut, les bibliothèques de composants indépendantes emploient `zh`.

- `[comp]` : nom de composant facultatif, à l'omission le service de démonstration du site entier est démarré
- `--ui-dir` : répertoire racine de la bibliothèque de composants, valeur par défaut `ui`
- `--site-dir` : répertoire source du site de démonstration, valeur par défaut `site`
- `--conf, -c` : chemin du fichier de configuration du site, par défaut lit `<site-dir>/site.nt`
- `--from` : langue source, par défaut hérite du `from` du site, utilise `zh` si non configuré
- `--port` : port de débogage Web, par défaut `3000`
- `--host` : adresse hôte d'écoute, valeur par défaut `127.0.0.1`

### `dl`

L'état de publication est déterminé par `i18n/<from>/README.md` dans la langue source. Les composants dont `publish: false` ne sont pas inclus dans le package téléchargeable. Si un composant public dépend directement ou indirectement d'un brouillon, la commande génère une erreur avant de vider le répertoire de sortie et affiche la chaîne de dépendance.

Compile les composants publiables en un répertoire ESM indépendant lisible, conservant les dépendances externes nécessaires (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, le temps d'exécution partagé `_/` et `manifest.json`).

- `--ui-dir` : répertoire racine de la bibliothèque de composants, valeur par défaut `ui`
- `--from` : langue source, par défaut hérite du `from` du site, utilise `zh` si non configuré
- `--out` : répertoire de sortie, valeur par défaut `dist/dl`
- `--tran` : exécuter d'abord `tran` pour la traduction incrémentale avant la compilation, valeur par défaut `false`

### `pub`

Lit le package téléchargeable en se basant sur les noms de fichiers et les résumés de `dl/manifest.json`, en ignorant les fichiers absents de la liste. Si un fichier manque, si le chemin est invalide ou si le résumé ne correspond pas, l'opération est interrompue. Génère un package de publication à deux niveaux : un répertoire racine contenant les fichiers compressés `<Comp>.js` (avec CSS intégré, `svg/<hash>.js` dédupliqués et divisés, et `i18n/<Comp>/<lang>.js` par composant) ainsi que le sous-répertoire `dl/`.

- `--dl` : répertoire de résultats de la construction en étape 1, valeur par défaut `dist/dl`
- `--out` : répertoire de sortie du paquet de publication, valeur par défaut `dist/pub`
- `--name` : nom du paquet généré dans `package.json`, valeur par défaut `@webc.site/ui`
- `--ver` : spécifier la version du paquet, à l'omission lit `package.json` du répertoire de travail courant ou retombe sur `0.1.0`

### `add [comp..]`

Dans le répertoire parent du projet hôte, le dépôt `webc` est cloné automatiquement ou mis à jour en fast-forward (par défaut `../webc`). Le code source du projet, les styles configurés et les vues intégrées activées sont scannés ; les composants nécessaires et leurs dépendances transitives sont reliés par des liens symboliques en chemin relatif vers le répertoire `ext` de `site.nt`. La même série d'entrées est utilisée pour nettoyer les liens symboliques. Si le workspace contient des modifications non committées, la mise à jour est ignorée. En cas d'échec, une erreur est signalée ; `--no-pull` permet de choisir explicitement la copie locale.

- `[comp..]` : paramètre positionnel facultatif ; lorsqu'il est omis, les références du projet sont analysées automatiquement ; lorsqu'il est spécifié, les liens symboliques sont créés pour les composants donnés et leurs dépendances transitoires
- `--ext, --out` : répertoire cible, écrase l'`ext` du site, utilise `ext/webc` si non configuré
- `--from` : spécifier directement le répertoire `ui` local, en ignorant `git clone` et `git pull`
- `--repo` : adresse du dépôt Git utilisé pour cloner `webc`, par défaut `https://atomgit.com/anydb/webc.git`
- `--site-dir` : répertoire de configuration et d'entrée du site servant à analyser les vues intégrées activées, par défaut `site`
- `--pull` / `--no-pull` : indiquer si `git pull` doit être exécuté lorsque le dépôt `webc` existe déjà dans le répertoire parent, par défaut `true`
- `--list` : lister les composants liés symboliquement et leur état
- `--check` : vérifier la présence de liens symboliques orphelins, erronés ou en conflit ; en cas d'anomalie, quitter avec un code de retour non nul
- `--prune` : supprimer les liens symboliques non référencés par le code source du projet ou par les dépendances transitoires

Les composants utilisant le multilingue dépendent de `$i18n/_.js` par import relatif. `webc dl` compile l'entrée du composant, les modules JS auxiliaires référencés par l'entrée et les macros `$i18n` dans `default.js`. `webc add` relie automatiquement ce module et ses dépendances transitoires ; pour le relier séparément, utiliser `webc add '$i18n'` ; après publication sur le CDN, il correspond à `$i18n.js`.

### `site [mode]`

Sélectionnez le mode de construction avec `webc site app`, `webc site page` ou `webc site s3`. En l'absence de spécification, le mode `page` est utilisé. Au sein du dépôt, `bun site` peut remplacer `webc site`.

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev.html
    zh/doc/dev.md
    llms.txt
    zh/llms.txt
    sitemap.xml
    zh/sitemap.xml.gz
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
```

- Le mode `app` convient aux WebView mobiles. Les entrées utilisent des chemins de routage de la forme `#/zh/doc/dev`. Les données de page, les démonstrations, les entrées de glossaire et les dépendances de code sont regroupées dans un seul fichier JS. Les styles sont intégrés au package et utilisent les polices système. Les interfaces métier restent fournies par l'application.
- `page` déploie l'intégralité de `page/` à la racine du site. Le serveur doit mapper `/zh/doc/dev` vers `/zh/doc/dev.html`. Les redirections internes chargent le JSON à la demande. Les pages 404, le RSS, le plan du site et les icônes sont conservés. Un package de composants `/c/` n'est généré que si la présentation des composants est activée et qu'il existe des composants publiables.
- `s3` n'est construit qu'en mémoire. Le domaine de ressources fournit les ressources hachées et le contenu de `<hash>.md`, le site principal fournit les pages web, les index et les plans de site. Le domaine de ressources doit autoriser la lecture interdomaines par le site principal. La page d'accueil utilise `index.html` ; les autres pages utilisent directement des clés d'objets telles que `zh` et `zh/doc/dev`. Les anciens liens `/zh/` redirigent vers `/zh` via un 301, en conservant les paramètres de requête.

Les deux modes en ligne publient tous deux [llms.txt](https://llmstxt.org/) et `sitemap.xml` à la racine du site. Le modèle sélectionne la langue à partir de `/llms.txt`, puis recherche le corps du texte Markdown correspondant dans `/zh/llms.txt`. Les moteurs de recherche n'ont qu'à soumettre `/sitemap.xml`, qui répertorie les fragments gzip pour chaque langue. L'adresse du corps du texte de `page` est de la forme `/zh/doc/dev.md`, tandis que celle de `s3` est composée de `s3.prefix` et du nom du fichier. Assurez-vous que le corps du texte est accessible en lecture publique.

Écrire les paramètres de publication dans `site/site.nt`, où `url` sert à générer les adresses canoniques et les liens absolus dans l'index.

```nt
url: https://webc.site
out: dist/site
from: zh

lang:
  default: en
  order:
    - en
    - zh

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- `out` spécifie le répertoire racine de sortie pour `page` et `app`. `from` spécifie la langue source utilisée lors de l'analyse des pages et de la traduction.
- `lang.default` est la langue utilisée lorsque la langue du visiteur ne correspond pas ; par défaut `en`, elle doit être une langue prise en charge par le site ; `lang.order` définit l'ordre de priorité du menu des langues.
- Lorsque la traduction d'une page publiée est manquante, vide ou marquée comme brouillon, la compilation liste tous les éléments manquants en une seule fois et conserve le répertoire de publication précédent.
- `page.prefix` spécifie le chemin des ressources, par défaut `/a/`. En le modifiant en `/static/`, les ressources seront également écrites dans `page/static/`.
- Renseignez le domaine et le chemin du domaine de ressources distinct dans `s3.prefix`. Remplacez le domaine d'exemple avant la publication. Si `s3.extensionless` est défini sur `false`, les extensions originales des différents types de fichiers sont conservées.
- `page` peut définir `cdn_out` pour spécifier un répertoire de sortie distinct pour les ressources. Le répertoire de sortie est résolu par rapport au répertoire de travail. Veuillez utiliser un répertoire dédié ; il sera entièrement remplacé après une construction réussie.
- Définir `tran: true` au niveau supérieur permet d'exécuter une traduction incrémentale avant la compilation locale. Le mode S3 ne lit que les traductions existantes.

`publish.js` et `site.nt` se trouvent dans le même répertoire et sont chargés lors de la construction. L'exemple ci-dessous permet à Page d'empaqueter les dépendances et à S3 de charger une version spécifiée de `lang` depuis jsDelivr. Si Page utilise également la même correspondance, ajoutez `page: { importmap }` dans l'objet exporté.

```js
const importmap = {
  '@i18n.site/lang/': 'https://cdn.jsdelivr.net/npm/@i18n.site/lang@0.3.0/'
}

export default {
  s3: { importmap }
}
```

- Les clés d'`importmap` peuvent correspondre exactement à un module ou utiliser un préfixe de package se terminant par `/` pour correspondre à des sous-chemins. Les valeurs des correspondances de préfixe doivent également se terminer par `/`. En l'absence de correspondance, les dépendances locales sont packagées. App package toujours ses dépendances.
- Dans `publish.js`, configurez `s3.publish(assets, pages)`. Le générateur collecte la liste complète en mémoire et attend la fin du rappel de publication. Les deux ensembles d'objets utilisent le chemin comme clé et `[Buffer, type MIME]` comme valeur. En l'absence de rappel, seule la construction est effectuée.
- S3 génère et compresse le HTML par langue. Les pages chargent les styles, les mappages d'importation et les scripts métier via l'endpoint fixe `/B.js`. Les liens multilingues sont inscrits dans le plan du site.
- Lors de la publication, définir `Content-Type` selon le type d'objet. Téléverser d'abord les ressources hachées. Pour la première intégration, écrire d'abord `B.js`, puis les pages courantes et la page d'accueil. Lors des publications ultérieures, basculer vers `B.js` après la page d'accueil. Configurer `Cache-Control: no-store` pour `/B.js` et exiger que le CDN et le service worker contournent le cache.
- `webc site s3 --preview` sert directement les pages et les ressources statiques depuis la mémoire, en omettant le rappel de publication. À l'exception du chemin racine, les adresses se terminant par une barre oblique redirigent via un 301 vers l'adresse sans barre oblique finale, en conservant les paramètres de requête.
- Le nom des ressources est basé sur le hachage du contenu final. Le constructeur traite d'abord les fichiers référencés, puis réécrit les références et calcule le hachage des fichiers de niveau supérieur. En cas de cycle formé par des blocs, la construction échoue et la chaîne de références est affichée.

```sh
webc site app
webc site page --preview
webc site s3
```

- `--conf` ou `-c` spécifie le fichier de configuration du site ; par défaut, `site/site.nt` est lu.
- `--preview` lance un service de prévisualisation après la construction ; l'adresse d'écoute est déterminée par `preview.host` et `preview.port`.

### `i18n`

La build de production filtre les composants locaux et externes selon la langue source déclarée ; les brouillons sont également exclus lors du scan de la racine du projet. Spécifier explicitement un répertoire de brouillons provoque une erreur. Le dictionnaire de développement peut contenir des brouillons, mais ne peut pas être téléversé. La commande affiche le mapping entre les langues et les noms de fichiers.

- `--dir` : tableau de répertoires à scanner, valeur par défaut `['ui']`
- `--from` : langue source, par défaut hérite du `from` du site, utilise `zh` si non configuré
- `--mode` : mode de compilation, prend en charge `prod`, `comp` et `dev`, par défaut `prod`
- `--suffix` : suffixe de nom de fichier des paquets de production, une chaîne vide produit un nom de hachage nu, valeur par défaut `.js`
- `--out` : répertoire de sortie local. Par défaut, il s'agit de `.cache/i18n` en mode développement et de `dist/i18n` dans les autres modes.
- `--s3` : téléverser les paquets de langues de production vers un stockage objet et inscrire le lien retourné dans `lang_map`, valeur par défaut `false`
- `--tran` : appeler `tran` pour traduire les entrées avant compilation, valeur par défaut `false`
- `--include-demo` : inclure les entrées du répertoire `demo`, valeur par défaut `false`

### `tran`

D'abord valider la syntaxe `.nt` monocouche et les variables d'interpolation via [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile), puis appeler [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) pour traduire les entrées et la documentation.

- `--dir` : tableau de répertoires à traduire, s'il est vide et que `i18n.nt` existe, exécuter selon les règles du fichier de configuration
- `-c, --conf` : spécifier le chemin du fichier de configuration de la tâche
- `--from` : code de la langue source, valeur par défaut `zh`
- `-t, --to` : spécifier un tableau de codes de langues cibles, accepte la séparation par virgule ou la répétition de l'argument
- `--api-conf` : chemin du fichier de configuration de l'interface du modèle (lit par défaut `I18N_API_CONF` ou le fichier de configuration système `i18n.site/api.nt`)
- `-j, --jobs` : limite de concurrence globale de la traduction
- `--theirs` : en présence de marqueurs de conflit Git, privilégier le côté fusionné, valeur par défaut `false`
- `--purge` : vider le cache de traductions du répertoire cible et quitter, sans interroger l'interface de traduction, valeur par défaut `false`
- `--check` : exécuter la validation de structure `.nt` avant la traduction, désactivable avec `--no-check`, valeur par défaut `true`
- `--plain`：force l'affichage de la progression de la traduction ligne par ligne, par défaut le terminal rafraîchit automatiquement la barre de progression, valeur par défaut `false`
- `--quiet`：désactive l'affichage de la progression de traduction en temps réel, valeur par défaut `false`
- `--retry` : Nombre de cycles de réessai automatique de traduction en cas d'échec de certains fichiers, valeur par défaut `3`

## Fichiers de configuration

### Configuration de tâche de traduction `i18n.nt`

Lors de l'exécution de `webc tran` sans `--dir` spécifié, rechercher `i18n.nt` dans le répertoire de travail :

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir` : chemin ou motif de joker du répertoire `i18n` à scanner
- `from` : code de la langue source
- `to` : liste des codes de langues cibles, à l'omission traduction vers toutes les langues prises en charge

La configuration de l'interface du modèle `api.nt`, le glossaire `i18n.term.nt` et le mécanisme de cache de traduction sont gérés de manière centralisée par [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

### Variables d'environnement pour le téléversement en stockage objet

Lors de l'exécution de `webc i18n --s3`, les packs de langues sont téléchargés par hachage de contenu via [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up). L'option `--suffix` détermine si les objets sont créés avec ou sans extension.
