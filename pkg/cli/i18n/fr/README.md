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

Construire en deux étapes un composant autonome sans dépendance npm et le télécharger dans le répertoire cible :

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

### `site`

Construit un site statique de démonstration de composants publishable, produisant des pages HTML multilingues, `/ls/<lang>.json`, des paquets de localisation de démonstration indépendants par composant `/i18n/demo/<Comp>/<lang>.js` et le paquet de publication en ligne des composants `/c/`.

- `--ui-dir` : répertoire racine de la bibliothèque de composants, valeur par défaut `ui`
- `--site-dir` : répertoire source du site de démonstration, valeur par défaut `site`
- `--conf, -c` : chemin du fichier de configuration du site, par défaut lit `<site-dir>/site.nt`
- `--from` : code de la langue source, valeur par défaut `zh`
- `--ext` : extension des liens de routage (par ex. `.html` ou une chaîne vide)
- `--out` : répertoire de sortie, valeur par défaut `dist/site`
- `--suffix` : suffixe de nom de fichier des paquets de langues hachés par contenu, valeur par défaut `.js`
- `--s3` : téléverse le paquet de localisation de production du site principal vers un stockage d'objets via [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up), par défaut `false`
- `--tran` : exécute une traduction incrémentielle `tran` avant la construction (si un fichier `i18n.nt` existe à la racine, effectue une traduction complète selon ses règles), par défaut `false`
- `--preview` : lance un service d'aperçu HTTP local après la construction (avec repli 404), par défaut `false`
- `--port` : port d'aperçu local, valeur par défaut `4173`
- `--host` : adresse hôte d'aperçu local, valeur par défaut `127.0.0.1`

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

Lorsque `--s3` est activé, les paquets de langues sont téléversés par hachage de contenu via [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) ; `--suffix` détermine si l'objet écrit porte une extension ou non.
