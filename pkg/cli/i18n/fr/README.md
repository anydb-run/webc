# @webc.site/cli

Outil en ligne de commande `webc`, chargé de la génération de squelettes de composants, du débogage avec rechargement à chaud, de la construction en deux étapes de composants Web indépendants, de la synchronisation de composants par Git et liens symboliques à chemins relatifs, de la compilation de la traduction multilingue et de la construction de sites de démonstration statiques.

Chaque sous-commande est également exportée en tant que module par chemin et peut être appelée de manière programmatique dans des scripts Node ou Bun.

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
# Étape 1 : compiler ui/ en composants téléchargeables lisibles, à chemins relatifs et sans dépendance npm (dist/dl)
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

# Construire un site de démonstration autonome (exporte simultanément le paquet de composants en ligne /c/ et les paquets de localisation de démonstration chargés paresseusement par composant), possibilité de lancer un aperçu local
webc site --preview
```

## Arguments en ligne de commande

### `new <name>`

La première lettre détermine le type de squelette. Les répertoires existants ne sont pas écrasés.

- `webc new motionCurve` utilise un nom en camelCase, générant un point d'entrée de script pur `_.js` et un `i18n/<from>/README.md` en attente de publication.
- `webc new Alert` utilise un nom en PascalCase, générant le point d'entrée du composant, les styles, la documentation, l'entrée du glossaire du composant et une démo autonome.

- `<name>` : paramètre positionnel obligatoire, nom du composant
- `--ui-dir` : répertoire racine de la bibliothèque de composants, valeur par défaut `ui`
- `--from` : code de la langue source, valeur par défaut `zh`
- `--cat` : nom de la catégorie écrit dans `site/compGroup.js` (le camelCase bas est par défaut classé sous `cat_js`)

### `check`

Exécute de manière unifiée la vérification des unités de style, le gardien des normes statiques du dépôt, la validation du lien symbolique `ext/webc` (si présent, contrôlé par rapport au répertoire parent `../webc/ui`) et `knip`. En cas d'anomalie, se termine avec un code de retour non nul.

### `dev [comp]`

Démarre un serveur de développement isolé pour le débogage d'un seul composant ou pour le site de démonstration.

- `[comp]` : nom de composant facultatif, à l'omission le service de démonstration du site entier est démarré
- `--ui-dir` : répertoire racine de la bibliothèque de composants, valeur par défaut `ui`
- `--site-dir` : répertoire source du site de démonstration, valeur par défaut `site`
- `--conf, -c` : chemin du fichier de configuration du site, par défaut lit `<site-dir>/site.nt`
- `--from` : code de la langue source, valeur par défaut `zh`
- `--port` : port de débogage Web, par défaut `3000`
- `--host` : adresse hôte d'écoute, valeur par défaut `127.0.0.1`

### `dl`

Construction en étape 1 : compiler le répertoire de composants en un répertoire ESM autonome lisible, sans dépendance npm (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, runtime partagé `_/` et `manifest.json`).

- `--ui-dir` : répertoire racine de la bibliothèque de composants, valeur par défaut `ui`
- `--from` : code de la langue source, valeur par défaut `zh`
- `--out` : répertoire de sortie, valeur par défaut `dist/dl`
- `--tran` : exécuter d'abord `tran` pour la traduction incrémentale avant la compilation, valeur par défaut `false`

### `pub`

Construction en étape 2 : lire uniquement le répertoire de sortie `dl` pour générer un paquet de publication à double niveau : le répertoire racine contient `<Comp>.js` minifié (CSS en ligne, SVG dédoublonnés et séparés en `svg/<hash>.js`, répertoire de composant individuel `i18n/<Comp>/<lang>.js`) ainsi que le sous-répertoire `dl/`.

- `--dl` : répertoire de résultats de la construction en étape 1, valeur par défaut `dist/dl`
- `--out` : répertoire de sortie du paquet de publication, valeur par défaut `dist/pub`
- `--name` : nom du paquet généré dans `package.json`, valeur par défaut `@webc.site/ui`
- `--ver` : spécifier la version du paquet, à l'omission lit `package.json` du répertoire de travail courant ou retombe sur `0.1.0`

### `add [comp..]`

Dans le répertoire parent du projet hôte, le dépôt `webc` est automatiquement cloné ou mis à jour par fast-forward (par défaut `../webc`). Après analyse du code source du projet et des vues intégrées activées dans `site.nt`, les composants nécessaires et leurs dépendances transitoires sont liés symboliquement par chemins relatifs vers `ext/webc`. En présence de modifications non committées dans l'espace de travail ou en mode hors ligne, la copie locale est conservée et la synchronisation des liens symboliques se poursuit.

- `[comp..]` : paramètre positionnel facultatif ; lorsqu'il est omis, les références du projet sont analysées automatiquement ; lorsqu'il est spécifié, les liens symboliques sont créés pour les composants donnés et leurs dépendances transitoires
- `--ext, --out` : répertoire cible des composants externes, par défaut `ext/webc`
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
- `page` déploie tout `page/` à la racine du site. Le serveur doit mapper `/zh/doc/dev` vers `/zh/doc/dev.html`. Les navigations internes chargent le JSON à la demande. Conserver les 404, le RSS, le sitemap, les icônes et le paquet de composants `/c/`.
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
- `page` peut définir `cdn_out` pour spécifier un répertoire de sortie des ressources dédié. Le répertoire de sortie est résolu par rapport au répertoire de travail et est vidé lors de la compilation ; utilisez un répertoire dédié.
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

Scanner toutes les entrées de composant dans le répertoire, compiler et générer des paquets de langues regroupés par module de composant en mode développement ou par hachage de contenu en mode production.

- `--dir` : tableau de répertoires à scanner, valeur par défaut `['ui']`
- `--from` : code de la langue source de repli, valeur par défaut `zh`
- `--mode` : mode de compilation, accepte `prod` et `dev`, valeur par défaut `prod`
- `--suffix` : suffixe de nom de fichier des paquets de production, une chaîne vide produit un nom de hachage nu, valeur par défaut `.js`
- `--out` : répertoire de sortie local, valeur par défaut `dist/i18n`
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

## API de programmation

Les modules de sous-commandes se trouvent dans `@webc.site/cli/cmd/`. Par défaut, ils exportent des fonctions acceptant soit un objet d'options, soit des arguments positionnels dont les noms correspondent à la forme snake_case des options en ligne de commande.

- `cmd/new.js` : `new(name, cwd = process.cwd(), ui_dir = 'ui', from_lang = 'zh')` génère un répertoire de composant et renvoie son chemin absolu.
- `cmd/dev.js` : `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, cache_dir, port, host })`, avec par défaut `comp` vide, `port` à `3000` et `host` à `127.0.0.1`. Retourne `{ web, url }` ; en mode site complet, inclut aussi `conf` normalisé.
- `cmd/dl.js` : `dl({ ui_dir, cwd, from_lang, out, tran })`. Par défaut, la sortie est `dist/dl`. Renvoie `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js` : `pub({ dl_dir, cwd, out, name, version })`. Par défaut, lit depuis `dist/dl` et produit une sortie dans `dist/pub`. Le nom du paquet est `@webc.site/ui`. Renvoie `{ out_dir, name, version, comp_li }`.
- `cmd/add.js` : `add(name_li = [], { cwd, ext, from, repo, site_dir, pull, spawnFn })` clone ou met à jour le dépôt `webc` du répertoire parent et crée des liens symboliques par chemins relatifs pour les composants et leurs dépendances transitoires ; renvoie `{ created, skipped, repo, action }` ; exporte également `addCheck(cwd, ext_dir, from)`, `addPrune(cwd, ext_dir, from, site_dir)` et les constantes d'état `ST_OK`, `ST_WRONG`, `ST_REAL`, `ST_BROKEN`.
- `cmd/i18n.js` : `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`. Par défaut, scanne `['ui']`, mode `prod`, sortie `dist/i18n`. Renvoie `{ manifest, lang_map, asset_li, diag_li }`.
- `cmd/tran.js` : `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. Si `clear` est vrai, renvoie `{ cleared }` ; sinon, renvoie les résultats de traduction du SDK. `on_progress(ev)` reçoit des événements de progression dont les champs incluent `kind`, `done`, `total`, `hit`, `fail`, `out` et `msg`. Le module exporte également `progressRender(plain, out)`, qui renvoie un rappel de rendu de progression.
- `cmd/site.js` : `site(cwd)` renvoie une tâche de construction de site intégrant des rappels de traduction et de publication de composants déjà configurés. On peut enchaîner d'autres configurations puis appeler `build()`.

Les valeurs par défaut des options sont regroupées dans `@webc.site/cli/const.js`, notamment `DEFAULT_UI_DIR`, `DEFAULT_SITE_DIR`, `DEFAULT_EXT_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_PKG`, `DEFAULT_WEBC_REPO`, `DEFAULT_SUFFIX` et `DEFAULT_RETRY`.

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
