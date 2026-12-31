# WebC · Framework de composants web

Écosystème minimaliste de composants web fonctionnels sans framework, accompagné d'une chaîne d'outils pour la construction de sites statiques multilingues.

Chaque module dispose d'un répertoire autonome regroupant code source, styles, entrées multilingues et point d'entrée de prévisualisation ; il peut être compilé en artefacts ESM natifs à zéro dépendance npm, téléchargeables et modifiables à la demande, ou importables via une URL en ligne.

Le compilateur utilise [Yuku](https://www.npmjs.com/package/yuku) pour identifier et réécrire les appels `$i18n`. En développement, les mots sont extraits par nom de clé ; en production, par index. Au changement de langue, le texte de l'interface est actualisé sur place.

## Démarrage rapide

Installer l'outil CLI global (prérequis : [Bun](https://bun.sh/)) :

```sh
bun i -g @webc.site/cli
```

Initialiser un site, créer des composants, prévisualiser en local, introduire des composants communs à la demande et générer un site statique :

```sh
# Initialiser un nouveau site dans le répertoire de l'espace de travail (cloner/mettre à jour en parallèle webc et skill, puis créer automatiquement des liens symboliques relatifs)
webc init my-site

# Créer un nouveau squelette de composant
webc new Alert

# Lancer le site de démonstration ou la prévisualisation d'un composant (accéder à http://127.0.0.1:3000)
webc dev
webc dev Copy

# Télécharger les composants communs et leurs dépendances dans ext/webc (sans modifier package.json)
webc add Copy Toast

# Compilation en deux étapes d'un paquet de composant autonome (dist/dl : source téléchargeable ; dist/pub : import en ligne et paquet npm)
webc dl
webc pub

# Générer et prévisualiser le site statique
webc site --preview
```

Il est également possible d'importer directement l'artefact de la seconde étape dans le navigateur ou dans le code front-end (les composants purement style importés uniquement pour leurs effets de bord) :

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

En développant dans le dépôt source WebC :

```sh
bun i
bun dev
bun test
```

## Navigation documentaire

Prise en main :

- [Créer et développer un site](./start/init.md) : installation des outils, initialisation du site, responsabilités des répertoires et commandes de développement local
- [Configuration du site et organisation de la documentation](./start/site.md) : routage `site.nt`, regroupement de `index.nt` et `name.md` et écrasement de modèles
- [Réutilisation des composants et gestion des liens symboliques](./start/add.md) : réutilisation des composants communs et de leurs dépendances transitives via `webc add`

Développement de composants :

- [Processus de développement de composants](./guide/dev.md) : architecture de réutilisation en quatre couches, création par squelette, rédaction de la logique et processus de validation
- [Styles et conception fluide](./guide/styl.md) : système de base `Lg`/`Bg`/`Btn`, prévention des conflits de classes et normes de verre liquide
- [Guide d'écriture et de débogage des démonstrations](./guide/demo.md) : prévisualisation sans backend, multilingue à la demande, mise à jour à chaud et liste de validation navigateur
- [Multilingue à la compilation et normes de documentation](./guide/i18n.md) : format des entrées, macro `$i18n`, mise à jour des sources de données dynamiques et traduction automatique `webc tran`
- [Page des composants](../../ui/) : parcourir tous les modules publiés et les démonstrations interactives en direct

Compilation et collaboration :

- [Distribution en deux étapes et import en ligne](./ship/pack.md) : `webc dl`, `webc pub`, import par URL en ligne et compilation indépendante des entrées
- [Compilation et déploiement de sites statiques](./ship/deploy.md) : trois modes `page`, `s3`, `app`, génération d'index et contrôle avant commit
- [Collaboration avec l'IA et norme Skill](./ship/skill.md) : connexion automatique `webc.skill`, liste des normes et boucle de collaboration

## Structure des paquets et des répertoires

- [@webc.site/3d](../../pkg/3d/) : compresseur de shaders WGSL, chargeur Rspack et outil de vérification WebGPU ; voir [Documentation des outils 3D](../../pkg/3d/i18n/zh/README.md) pour plus de détails
- [@webc.site/cli](../../pkg/cli/) : squelette, débogage, traduction, distribution en deux étapes, téléchargement de composants et commandes CLI de création de site ; voir [Documentation de la ligne de commande](../../pkg/cli/i18n/zh/README.md) pour plus de détails
- [@webc.site/compile](../../pkg/compile/) : compilateur d'arbre syntaxique `$i18n`, analyseur de dépendances et vérificateur de paquets linguistiques `.nt`
- [@webc.site/pugc](../../pkg/pugc/) : compilateur de modèles isomorphiques Pug, générant du HTML côté serveur et des modules DOM incrémentiels côté navigateur
- [@webc.site/rsbuild](../../pkg/rsbuild/) : plugin [Rsbuild](https://rsbuild.dev/) intégrant la vérification Stylus, le générateur de démarrage et la transformation de compilation `$i18n`
- [@webc.site/site](../../pkg/site/) : moteur de sites statiques et de sous-paquets multilingues basé sur Pug et Markdown ; voir [Interface de construction de site](../../pkg/site/i18n/zh/README.md) pour plus de détails

Responsabilités des répertoires :

- `ui/<模块名>/` : tous les modules de premier ordre pouvant être référencés et téléchargés indépendamment, répartis en outils JS purs (naming camelCase), styles de base (point d'entrée à effet de bord style pur en PascalCase) et composants interactifs / mise en page / 3D (PascalCase, contenant `demo/` et `i18n/<langue>/`). Voir la liste complète sur la [page des composants](../../ui/).
- `site/` : couche d'assemblage du site de démonstration, assemblant le squelette global et les îlots interactifs à partir de [site.nt](../../site/site.nt) et de modèles Pug.

## Norme Skill pour l'intelligence artificielle

Le référentiel de spécifications partagées `webc.skill` rassemble des règles affinées destinées aux agents de programmation. L'exécution de `webc init my-site` ou de `bun i` dans un site descendant (ce qui déclenche `webc hook install`) clone ou met à jour en parallèle les répertoires parents `../webc` et `../skill` et crée automatiquement des liens symboliques relatifs. La liste complète des spécifications et le processus de collaboration figurent dans [Collaboration IA et spécifications Skill](./ship/skill.md). Avant le développement, exécutez [`./misc/compList.js`](../../misc/compList.js) dans le répertoire racine WebC pour consulter les composants existants.

## Tests et validation

Exécuter `bun test` et `bun run check` à la racine du dépôt couvre la réécriture `$i18n` en phase de compilation, l'isolation des frontières de dépendances, le runtime des composants headless, les analyseurs Markdown/MathML, la construction par distribution en deux étapes et la construction de sites statiques. Pour l'utilisation de la traduction et du déploiement, voir [Multilingue à la compilation et normes de documentation](./guide/i18n.md), [Compilation et déploiement de sites statiques](./ship/deploy.md) et [Documentation de la ligne de commande](../../pkg/cli/i18n/zh/README.md).
