# @webc.site/cli

Outil en ligne de commande `webc`, chargé de la génération de squelettes de composants, du débogage en recharge à chaud, de la construction de composants Web autonomes en deux étapes, de l'installation de composants sans npm, de la compilation de traductions multilingues et de la construction de sites statiques de démonstration.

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

Exécutez `webc add api` pour installer les configurations par défaut des requêtes de site, des codes de vérification et des fenêtres contextuelles de connexion. Chaque module participant à l'initialisation conserve son propre `default.js` ; les modifications locales sont préservées lors d'installations répétées. L'utilisation de `--force` écrasera les modifications locales. Voir [Initialisation du site complet](https://webc.site/zh/ui/api) pour plus de détails.

Construction en deux étapes d'un composant autonome, puis téléchargement dans le répertoire cible.

```sh
# Étape 1 : compiler ui/ en composants téléchargeables lisibles, à chemins relatifs et sans dépendance npm (dist/dl)
webc dl

# Étape 2 : générer depuis dist/dl les artefacts minifiés et importables par URL en ligne destinés à la publication CDN/npm (dist/pub)
webc pub

# Télécharger Copy et ses composants dépendants depuis le CDN npm par défaut dans src/ui (sans modifier package.json)
webc add Copy

# Télécharger uniquement des langues spécifiées selon les besoins et personnaliser la source ou le répertoire de sortie
webc add I18n --lang zh,en -o public/ui --src https://example.com/c/Copy.js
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

Génère un squelette de composant purement fonctionnel dans le répertoire de composant spécifié et crée simultanément `i18n/<from>/README.md`, `i18n/<from>/_.nt`, `demo/_.js`, `demo/_.styl` et `demo/i18n/<from>/_.nt`.

- `<name>` : paramètre positionnel obligatoire, nom du composant
- `--ui-dir` : répertoire racine de la bibliothèque de composants, valeur par défaut `ui`
- `--from` : code de la langue source, valeur par défaut `zh`

### `dev [comp]`

Démarre un serveur de développement isolé pour le débogage d'un seul composant ou pour le site de démonstration.

- `[comp]` : nom de composant facultatif, à l'omission le service de démonstration du site entier est démarré
- `--ui-dir` : répertoire racine de la bibliothèque de composants, valeur par défaut `ui`
- `--site-dir` : répertoire source du site de démonstration, valeur par défaut `site`
- `--conf, -c` : chemin du fichier de configuration du site, par défaut lit `<site-dir>/site.nt`
- `--from` : code de la langue source, valeur par défaut `zh`
- `--ext` : remplace l'extension des routes du site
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

### `add <comp..>`

Télécharger depuis les artefacts `dl` de l'étape 1 les composants sans npm et leurs dépendances transitives vers le répertoire cible, sans modifier le `package.json` hôte, et maintenir un `cache.csv` dans le répertoire de sortie pour protéger les fichiers modifiés localement (les modifications locales détectées sont ignorées par défaut, sans écrasement).

- `<comp..>` : paramètre positionnel obligatoire, accepte un nom de composant (`Copy`), un nom qualifié de paquet (`@scope/pkg@ver/Comp`) ou une URL en ligne
- `--from, --src` : source du composant, prend en charge un nom de paquet npm, un répertoire local ou une adresse HTTP distante, par défaut `@webc.site/ui`
- `-o, --out` : répertoire cible d'écriture, valeur par défaut `src/ui`
- `--lang` : liste des codes de langues à télécharger (la langue source de repli est toujours conservée ; à l'omission, toutes les langues disponibles sont téléchargées)
- `--force` : forcer l'écrasement en présence de fichiers modifiés localement, valeur par défaut `false`

Les composants multilingues dépendent de `$i18n/_.js` via une importation relative. `webc dl` compile l'entrée du composant, les modules JS auxiliaires référencés par l'entrée et les macros `$i18n` présentes dans `default.js`. `webc add` installe automatiquement ce module ; pour une installation manuelle, utilisez `webc add '$i18n'`. Une fois publié sur un CDN, le fichier correspondant est `$i18n.js`.

### `site [mode]`

Sélectionnez le mode de construction avec `webc site app`, `webc site page` ou `webc site s3`. En l'absence de spécification, le mode `page` est utilisé. Au sein du dépôt, `bun site` peut remplacer `webc site`.

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev/index.html
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
  s3/
    www/
      index.html
      zh/doc/dev/index.html
      favicon.svg
      robots.txt
      sitemap.xml
    assets/<hash>
    mime.json
```

- Le mode `app` convient aux WebView mobiles. Les entrées utilisent des chemins de routage de la forme `#/zh/doc/dev`. Les données de page, les démonstrations, les entrées de glossaire et les dépendances de code sont regroupées dans un seul fichier JS. Les styles sont intégrés au package et utilisent les polices système. Les interfaces métier restent fournies par l'application.
- Le mode `page` déploie l'intégralité du répertoire `page/` à la racine du site. Chaque route génère par défaut un `index.html` dans le répertoire correspondant ; l'accès à `/zh/doc/dev` permet de lire le document pré-rendu. Les navigation internes chargent les fichiers JSON à la demande. Les pages 404, le flux RSS, le plan du site, les icônes et le package de composants `/c/` sont conservés.
- Le mode `s3` télécharge d'abord les objets du répertoire `assets/` vers un domaine de ressources distinct, en utilisant les Content-Type spécifiés dans `mime.json`, puis publie le répertoire `www/`. Le domaine des ressources doit autoriser les requêtes cross-origin depuis le site principal, et le scope des cookies du site principal doit exclure ce domaine. Les fichiers HTML et SEO restent sur le site principal.

Écrivez les paramètres de publication dans `site/site.nt` ; lors du changement de mode, transmettez uniquement le nom du mode.

```nt
out: dist/site
ui_dir: ui
from: zh
publish: publish.js

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- `out` est le répertoire racine de sortie commun aux trois modes. `ui_dir` spécifie le répertoire de la bibliothèque de composants, et `from` indique la langue source.
- `page.prefix` spécifie le chemin des ressources, par défaut `/a/`. En le modifiant en `/static/`, les ressources seront également écrites dans `page/static/`.
- Renseignez le domaine et le chemin du domaine de ressources distinct dans `s3.prefix`. Remplacez le domaine d'exemple avant la publication. Si `s3.extensionless` est défini sur `false`, les extensions originales des différents types de fichiers sont conservées.
- Les deux modes web permettent de définir `ext: .html` pour conserver l'extension des pages, ainsi que `cdn_out` pour spécifier un répertoire de sortie dédié aux ressources. Ce répertoire est résolu par rapport au répertoire de travail et nettoyé lors de la construction ; veuillez utiliser un répertoire dédié.
- Définir `tran: true` au niveau supérieur active la traduction incrémentielle avant la construction ; cette option est désactivée par défaut.

`publish` pointe vers un fichier de configuration JS situé dans le même répertoire que `site.nt`, chargé lors de la construction. L'exemple ci-dessous permet à Page de packager ses dépendances et à S3 de charger une version spécifiée de `icode` depuis jsDelivr. Si Page utilise également cette même correspondance, ajoutez `page: { importmap }` dans l'objet exporté.

```js
const importmap = {
  '@i18n.site/icode/': 'https://cdn.jsdelivr.net/npm/@i18n.site/icode@0.1.5/'
}

export default {
  s3: { importmap }
}
```

- Les clés d'`importmap` peuvent correspondre exactement à un module ou utiliser un préfixe de package se terminant par `/` pour correspondre à des sous-chemins. Les valeurs des correspondances de préfixe doivent également se terminer par `/`. En l'absence de correspondance, les dépendances locales sont packagées. App package toujours ses dépendances.
- Par défaut, les fichiers sont uniquement écrits sur le disque. Pour les télécharger lors de la construction, ajoutez `async upload(key, buf, mime)` à la configuration `s3` du fichier JS. Écrivez `buf` tel quel dans l'objet correspondant à `prefix + key`, avec `Content-Type` défini sur `mime`. Le constructeur attend la fin du téléchargement ; une erreur de téléchargement doit lever une exception. La valeur retournée ne participe pas à la génération du nom.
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
- `cmd/dev.js` : `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, ext, cache_dir, port, host })`. Par défaut, `comp` est vide, `port` est `3000` et `host` est `127.0.0.1`. Renvoie `{ web, url }` ; en mode site complet, inclut également un `conf` normalisé.
- `cmd/dl.js` : `dl({ ui_dir, cwd, from_lang, out, tran })`. Par défaut, la sortie est `dist/dl`. Renvoie `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js` : `pub({ dl_dir, cwd, out, name, version })`. Par défaut, lit depuis `dist/dl` et produit une sortie dans `dist/pub`. Le nom du paquet est `@webc.site/ui`. Renvoie `{ out_dir, name, version, comp_li }`.
- `cmd/add.js` : `add({ comp_li, cwd, from, out, lang_li, force, fetchFn, cdn_li })`. Par défaut, la source est `@webc.site/ui` et la destination est `src/ui`. `fetchFn` permet de remplacer les requêtes réseau ; `cdn_li` spécifie la liste des hôtes CDN. Renvoie `{ comp_li, written_li, skipped_li, kept_li, pkg_path, pkg_added, pkg_upgraded, out_dir }`.
- `cmd/i18n.js` : `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`. Par défaut, scanne `['ui']`, mode `prod`, sortie `dist/i18n`. Renvoie `{ manifest, lang_map, asset_li, diag_li }`.
- `cmd/tran.js` : `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. Si `clear` est vrai, renvoie `{ cleared }` ; sinon, renvoie les résultats de traduction du SDK. `on_progress(ev)` reçoit des événements de progression dont les champs incluent `kind`, `done`, `total`, `hit`, `fail`, `out` et `msg`. Le module exporte également `progressRender(plain, out)`, qui renvoie un rappel de rendu de progression.
- `cmd/site.js` : `site(cwd)` renvoie une tâche de construction de site intégrant des rappels de traduction et de publication de composants déjà configurés. On peut enchaîner d'autres configurations puis appeler `build()`.

Les valeurs par défaut des options sont regroupées dans `@webc.site/cli/const.js` et incluent `DEFAULT_UI_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_DEST`, `DEFAULT_PKG`, `DEFAULT_SUFFIX` et `DEFAULT_RETRY`.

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
