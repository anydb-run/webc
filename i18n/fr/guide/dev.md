# Processus de développement des composants

Architecture de composants réutilisables en quatre couches et boucle de développement itérative.

## 1. Stratification et réutilisation du code commun

- Couche de primitives de la plateforme [pkg/](../../../pkg/) : regroupe les primitives du compilateur, du temps d'exécution et les outils de construction ; ni thèmes visuels, ni logique métier ne sont définis ici
- Couche d'outils en JS pur (`ui/<name>/`, nommage en camelCase, ex. [dom](../../../ui/dom/), [key](../../../ui/key/), [lazyMount](../../../ui/lazyMount/), [link](../../../ui/link/), [outTap](../../../ui/outTap/), [router](../../../ui/router/), [rx](../../../ui/rx/), [scrollHide](../../../ui/scrollHide/), [scrollSpy](../../../ui/scrollSpy/), [store](../../../ui/store/)) : regroupe les comportements et logiques d'outils en JS pur réutilisables entre composants ; ne contient ni `_.styl` ni `demo/` ; peut être utilisée comme module de premier ordre avec `webc add` ou importée en fichier unique via CDN ; sur le site de démonstration, elle est classée selon son usage dans des catégories comme « Scripts purs » ou « Requêtes et routage »
- Couche de composants de style de base (catégorie `style`, nommage en PascalCase) : par ex. [Lg](../../../ui/Lg/) (jetons de conception et effet verre), [Bg](../../../ui/Bg/) (fond de canevas ininterrompu), [Btn](../../../ui/Btn/) (système de boutons unifié), [Badge](../../../ui/Badge/), [DocGrid](../../../ui/DocGrid/), [Load](../../../ui/Load/) ; le fichier `_.js` n'effectue aucun export JS et se contente d'importer en tant qu'effet de bord son propre `_.styl` et les composants de style de base
- Couche de composants d'interaction et de contenu (catégorie `ui`, nommage en PascalCase) : réutilise les composants de style de base et les modules d'outils en JS pur ; exporte des interfaces de montage basées sur des fonctions pures et renvoie un descripteur de désinstallation ou un ensemble de contrôles (en cas de tuple multi-descripteurs, `unmount` est placé en dernier ; à partir de 4 éléments, un objet nommé est renvoyé)
- Couche d'assemblage du site de démonstration [site/](../../../site/) : conserve la configuration des pages [site.nt](../../../site/site.nt), les squelettes Pug et les scripts d'entrée ; toutes les interactions génériques, primitives et mises en page sont déplacées vers `ui/` ou `pkg/`
- Mise en page de démonstration partagée [ui/_demo/](../../../ui/_demo/) : les répertoires préfixés par `_` servent à réutiliser dans `demo/` des composants les fonctions de génération de données d'exemple et les styles de mise en page communs (tels que `.DemoRow`, `.DemoCol`, `.DemoMsg`) ; le processus de compilation et de distribution ignore automatiquement les répertoires préfixés par un tiret bas

## 2. Générateur de structure et planification des répertoires

- Avant de créer un nouveau composant, consultez d'abord les composants existants dans [ui/](../../../ui/) et le [Guide rapide des composants](../../../skill/ls.md) ; privilégiez la réutilisation ou l'extension des capacités de base déjà disponibles.
- Le générateur met automatiquement à jour [les groupes de composants](../../../site/compGroup.js). Les outils en camelCase sont classés dans `cat_js`, les composants en PascalCase dans `cat_ui` ; un groupe existant peut également être spécifié via `--cat`. Exécutez `bun new motionCurve` à la racine du dépôt pour créer un composant de script pur en camelCase. Le générateur ne produit que `_.js` et `i18n/zh/README.md`. Remplacez les fonctions d'exemple, puis vérifiez séparément l'importation autonome et l'appel depuis le code client. Vous pouvez vous référer à [ease](../../../ui/ease/) et [textSegment](../../../ui/textSegment/).
- Les composants comportant des styles et une démonstration utilisent le nommage en PascalCase ; exécutez la commande suivante pour générer l'arborescence complète.

```sh
bun new Alert
```

- Convention d'organisation des répertoires :
  - `ui/<Comp>/_.js` : point d'entrée principal du composant
  - `ui/<Comp>/_.styl` : styles du composant
  - `ui/<Comp>/demo/` : point d'entrée d'aperçu autonome et entrées de démonstration dans `demo/i18n/zh/_.nt` (ignorées automatiquement par `dl`/`pub` et `add`)
  - `ui/<Comp>/i18n/zh/_.nt` : entrées en chinois du composant (ne contenir que le texte utilisé par le composant lui-même)
  - `ui/<Comp>/i18n/zh/README.md` : documentation en chinois du composant
  - `ui/<Comp>/svg/` : icônes SVG propres au composant (à créer selon les besoins)

## 3. Écriture de la logique du composant (`ui/<Comp>/_.js`)

- Avant de développer, lisez les [Conventions de codage JS](../../../skill/js.md) (fonctions pures sans `class`, fonctions fléchées, regroupement des déclarations `const`, variables de liste se terminant par `_li`, commentaires en anglais).
- Les nœuds, les requêtes et le nettoyage doivent être importés uniformément depuis [dom](../../../ui/dom/) (via `../dom/_.js`) :
  - Conteneurs et balises : `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Opérations et requêtes : `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Événements et désinstallation : `$on`, `$esc`, `$root`, `$un` (agrège plusieurs fonctions de désinstallation et garantit un nettoyage idempotent), `$unPush` (ne collecte que les descripteurs de désinstallation de type fonction, optionnels)
- Il est interdit d'appeler directement `document.createElement` ; pour nettoyer ou remplacer les sous-nœuds d'une liste dynamique, utilisez `$rm` ou `$clear` au lieu de compter sur `.textContent = ''`, afin de garantir une cohérence de comportement entre le navigateur et les environnements de test headless.
- Les composants ne doivent pas effectuer directement de requêtes métier. Les interfaces obligatoires sont transmises par position à `init(load, submit)` ; les rappels d'une même fonctionnalité optionnelle sont transmis en une seule fois par position à `setXxx(a, b, c)`, avec enregistrement et désenregistrement groupés. La démonstration fournit des données locales ; le site en production injecte lui-même les rappels de requête. Pour un exemple complet, consultez le [Guide de développement des composants](../../../skill/webc.md).
- Les composants acceptant des listes ou des tags externes doivent prendre en charge un chargeur `(lang) => ...` ou fournir un gestionnaire de mise à jour sur place tel que `init(title, item_li)`. L'état indépendant est mis à jour via `setActive`, afin de garantir une synchronisation sans rafraîchissement lors du changement de langue et de conserver l'état des interactions utilisateur (voir [Spécifications multilingues et documentation](./i18n.md)).
- Les dépendances inter-composants s'importent directement via des chemins relatifs (par exemple `import '../Btn/_.js'` ou `import scrollHide from '../scrollHide/_.js'`). [dl.js](../../../pkg/cli/src/cmd/dl.js) et `webc add` résolvent et transmettent automatiquement les dépendances.

## 4. Rédiger les styles et les icônes (`ui/<Comp>/_.styl`)

- Suivre les [Spécifications de style et de conception sans couture](./styl.md), en réutilisant en priorité les jetons de variable `Lg` et les classes `Btn`/`Badge`. L'utilisation de `@import` entre composants est interdite.

## 5. Rédiger la démonstration indépendante et la documentation

- Les spécifications de démonstration sont détaillées dans le [Guide de démonstration et de débogage](./demo.md) ; celles relatives aux entrées et au README figurent dans les [Spécifications multilingues et documentation](./i18n.md).

## 6. Tests et validation visuelle

1. Ajouter les tests unitaires du nouveau composant dans [ui.component.test.js](../../../test/ui.component.test.js). En cas d'ajout, de suppression ou de modification de dépendances inter-composants dans le répertoire `ui/`, mettre à jour simultanément [site.test.js](../../../test/site.test.js), [dist.test.js](../../../test/dist.test.js) et [cli.test.js](../../../test/cli.test.js).
2. Exécuter `bun test` pour vérifier le comportement du composant, la construction en deux étapes (`dl` -> `pub`), l'installation des dépendances via `add` ainsi que la construction du site de démonstration.
3. Exécuter `bun dev <Comp>` et `bun dev`, puis ouvrir `http://127.0.0.1:3000` dans le navigateur pour vérifier l'affichage sur ordinateur (`1280x800`) et mobile (`390x844`).

## 7. Revue et traduction multilingue

- Vérifier la présence de code dupliqué et les conflits de noms de classes en se référant aux [Spécifications de codage JS](../../../skill/js.md) et aux [Spécifications de style et de conception sans couture](./styl.md).
- Une fois la documentation et les entrées en chinois finalisées, exécuter `bun run tran` pour générer simultanément les versions dans les autres langues.
