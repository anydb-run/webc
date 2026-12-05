# webc

Système de composants fonctionnels sans framework et chaîne d'outils de construction pour le Web et Lynx.

Chaque composant dispose d'un répertoire indépendant contenant le code source, les styles, les entrées multilingues et un point d'entrée de prévisualisation ; l'étape de construction permet de produire des artefacts ESM natifs sans dépendance npm, directement téléchargeables et modifiables, ou importables via `import` depuis une URL en ligne.

Basé sur [oxc-parser](https://www.npmjs.com/package/oxc-parser), réécrit à la compilation les appels `$i18n` en un accès aux paquets de langue par indice de position, de sorte que le changement de langue actualise les textes de l'interface sur place sans recharger la page.

En développement, chargement à la demande des entrées par composant avec prise en charge du rechargement à chaud ; les paquets publiés indépendamment chargent à la demande la langue correspondante par composant ; la construction du site complet fusionne par langue en fichiers à hash de contenu, avec option d'envoi vers un stockage objet ou d'écriture dans un répertoire local.

## Installation

Installer globalement l'outil en ligne de commande (nécessite d'installer d'abord [Bun](https://bun.sh/)) :

```sh
bun i -g @webc.site/cli
```

## Utilisation

Créer un composant, lancer la prévisualisation du site de démonstration, construire en deux étapes un paquet de composant indépendant et le télécharger dans le projet consommateur :

```sh
# Créer un nouveau squelette de composant
webc new Alert

# Lancer la prévisualisation du site de démonstration de tous les composants
webc dev

# Lancer le débogage isolé d'un seul composant (activer éventuellement le flux de débogage Lynx)
webc dev Copy --lynx

# Première étape : construire des composants lisibles, sans dépendance npm, téléchargeables dans dist/dl
webc dl

# Deuxième étape : construire depuis dist/dl des paquets à double couche pour référence par URL en ligne et publication npm dans dist/pub
webc pub

# Télécharger sans npm un composant et ses dépendances depuis un CDN ou un répertoire local vers src/ui (sans modifier package.json)
webc add Copy Toast -o src/ui

# Construire les ressources de production du site complet et les paquets de langue à hash de contenu
webc build --target all
```

Il est également possible d'importer directement dans le navigateur ou le code front-end les artefacts de la deuxième étape via une URL en ligne :

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
```

## Structure des paquets

- [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli) : outil en ligne de commande, intégrant les processus de squelette, débogage, traduction, construction en deux étapes, téléchargement sans npm et empaquetage du site complet
- [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) : compilateur d'arbre syntaxique abstrait pour `$i18n`, scanner des dépendances d'import et validateur de compilation des paquets de langue `.nt`
- [@webc.site/i18n](https://www.npmjs.com/package/@webc.site/i18n) : gestion d'état multilingue, bus global inter-instances, diffusion entre onglets et chargeur d'exécution double plateforme
- [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) : plugin [Rsbuild](https://rsbuild.dev/) et middleware de site de démonstration unifiant les configurations de construction Web et [Lynx](https://lynxjs.org/)
- [@webc.site/web](https://www.npmjs.com/package/@webc.site/web) : primitives natives de manipulation de nœuds du navigateur, injection de styles, liaison d'événements, presse-papiers et barre de défilement virtuelle
- [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) : primitives de nœuds alignées entre les deux plateformes basées sur Lynx Element PAPI et pont bi-thread principal/arrière-plan
- [@webc.site/rx](https://www.npmjs.com/package/@webc.site/rx) : conteneur de valeurs réactif minimaliste en pur fonctionnel et primitives d'abonnement dérivé

## Répertoire des composants

Chaque composant se trouve sous `ui/<nom-du-composant>/` et contient l'ensemble de ses ressources d'exécution et de documentation :

- `_.js` : point d'entrée principal du composant, exportant la fonction de montage `(dom, ...args) => unmount`
- `_.styl` : styles [Stylus](https://stylus-lang.com/), écrits dans la portée du nom de classe racine du composant, sans `@import` entre composants
- `i18n/<langue>/_.nt` : entrées clé-valeur à plat sur un seul niveau, prenant en charge l'interpolation de modèle [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
- `i18n/<langue>/README.md` : documentation du composant, le titre de la première ligne servant de résumé dans l'index du site de démonstration
- `demo/` : point d'entrée de prévisualisation indépendant, automatiquement ignoré lors de la construction d'un paquet téléchargeable indépendant

## Composants intégrés

- [Box](https://atomgit.com/anydb/webc/tree/main/ui/Box) : carte conteneur avec étiquette et description multiligne
- [Copy](https://atomgit.com/anydb/webc/tree/main/ui/Copy) : bouton de copie en un clic, avec indication d'état et réinitialisation automatique
- [I18n](https://atomgit.com/anydb/webc/tree/main/ui/I18n) : sélecteur de langue déroulant
- [Scroll](https://atomgit.com/anydb/webc/tree/main/ui/Scroll) : conteneur de barre de défilement flottante personnalisée multiplateforme
- [Tab](https://atomgit.com/anydb/webc/tree/main/ui/Tab) : panneau à onglets de commutation d'état
- [Toast](https://atomgit.com/anydb/webc/tree/main/ui/Toast) : notification légère en haut, avec fermeture automatique, remplacement dans la file et sortie par appui sur Esc

## Configuration de traduction

Lors de l'exécution de `webc tran` ou du passage de `--tran` dans la commande de construction, les entrées `.nt` et la documentation sont traduites via [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Exemple de `i18n.nt` à la racine du dépôt :

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir` : caractère générique des répertoires de traduction à analyser
- `from` : code de la langue source
- `to` : liste des codes de langue cibles ; si omise, traduction vers toutes les langues cibles intégrées à l'outil

Pour la description des interfaces de chaque sous-paquet et la liste complète des paramètres de ligne de commande, voir la documentation de [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli).
