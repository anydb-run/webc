# Cycle de développement des composants

Architecture en quatre couches de composants réutilisables et boucle de développement.

## 1. Stratification et réutilisation du code commun

- Couche de primitives de la plateforme [pkg/](../../pkg/) : contient les primitives DOM, la réactivité, le compilateur et les outils de build ; aucun thème visuel ni logique métier
- Couche d'outils JS pur (`ui/<name>/`, nommage en camelCase, par ex. [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [outTap](../../ui/outTap/), [pjax](../../ui/pjax/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/)) : stocke les comportements et logiques utilitaires en JS pur réutilisables entre composants ; ne contient ni `_.styl` ni `demo/`, et peut participer en tant que module de premier ordre à `webc add`, à l'import en fichier unique via CDN ainsi qu'à l'affichage dans la catégorie « Outils JS purs » du site de démonstration
- Couche de composants de styles de base (classe `style`, nommée en PascalCase) : par exemple [Lg](../../ui/Lg/) (jetons de conception et matériau de verre), [Bg](../../ui/Bg/) (arrière-plan de canevas sans raccord), [Btn](../../ui/Btn/) (système de boutons unifié), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/) ; `_.js` n’exporte aucun JS et se contente d’importer pour leurs effets de bord son propre `_.styl` ainsi que les composants de styles de base
- Couche des composants d'interaction et de contenu (classes `ui`, nommage en PascalCase) : réutilise les composants de base stylés et les modules d'outils JS pur, exporte des interfaces de montage basées sur des fonctions pures et renvoie un descripteur de désinstallation ou un ensemble de contrôle (lors d'un tuple de plusieurs descripteurs, `unmount` est placé en dernier ; 4 éléments ou plus renvoient un objet nommé)
- Couche d'assemblage du site de démonstration [site/](../../site/) : conserve la configuration de la page [site.nt](../../site/site.nt), la structure Pug et les scripts d'entrée ; toutes les interactions génériques, primitives et mises en page sont déplacées vers `ui/` ou `pkg/`
- Mise en page de démonstration partagée [ui/_demo/](../../ui/_demo/) : le répertoire préfixé par `_` est réservé à la réutilisation de styles de mise en page communs par les composants dans `demo/` (par ex. `.DemoRow`, `.DemoCol`, `.DemoMsg`) ; les processus de compilation et de distribution ignorent automatiquement les répertoires préfixés par un tiret bas

## 2. Squelette et planification de l'arborescence

- Avant de créer un nouveau composant, consultez les composants existants dans [ui/](../../ui/) ainsi que l’[index des composants](./README.md#composants-intégrés) ; privilégiez la réutilisation ou l’extension des capacités de base réutilisables.
- Exécuter la commande pour générer le squelette du répertoire, les noms de composants utilisent le PascalCase :

```sh
bun new Alert
```

- Conventions de structure de répertoire :
  - `ui/<Comp>/_.js` : point d'entrée principal du composant
  - `ui/<Comp>/_.styl` : styles du composant
  - `ui/<Comp>/demo/` : point d'accès de prévisualisation autonome et entrées de démonstration dans `demo/i18n/zh/_.nt` (ignorées automatiquement par `dl`/`pub` et `add`)
  - `ui/<Comp>/i18n/zh/_.nt` : entrées en chinois pour le composant (uniquement les textes utilisés par le composant lui-même)
  - `ui/<Comp>/i18n/zh/README.md` : documentation en chinois du composant
  - `ui/<Comp>/svg/` : icônes SVG propres au composant (créer selon besoin)

## 3. Rédaction de la logique du composant (`ui/<Comp>/_.js`)

- Avant de développer, lire la [convention de code JS](../../skill/js.md) (fonctions pures sans `class`, fonctions fléchées, regroupement des déclarations `const`, variables de liste terminées par `_li`, commentaires en anglais).
- Les primitives pour les nœuds, les requêtes et le nettoyage sont toutes importées depuis [dom](../../ui/dom/) (`../dom/_.js`) :
  - Conteneurs et balises : `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Opérations et requêtes : `$txt`, `$cls`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Événements et désinstallation : `$on`, `$esc`, `$root`, `$un` (agrège plusieurs fonctions de désinstallation et garantit un nettoyage idempotent)
- L'appel direct à `document.createElement` est interdit ; pour nettoyer ou remplacer des sous-nœuds dans une liste dynamique, utilisez `$rm` ou `$clear` plutôt que `.textContent = ''`, afin d'assurer une cohérence de comportement entre le navigateur et les environnements de test headless.
- Les interfaces de données sont découplées du backend ; la récupération des données et les rappels d'état sont passés via des paramètres. Les composants acceptant des listes ou des étiquettes externes doivent prendre en charge un chargeur de type `(lang) => ...` ou fournir des descripteurs de mise à jour sur place tels que `setList`/`setLabels`/`setTitle`, afin de garantir une synchronisation sans rechargement lors du changement de langue tout en conservant l'état d'interaction de l'utilisateur (voir [Spécifications multilingues et documentation](./i18n.md)).
- Les dépendances inter-composants sont importées via des chemins relatifs (par ex. `import '../Btn/_.js'` ou `import scrollHide from '../scrollHide/_.js'`) ; [dl.js](../../pkg/cli/src/cmd/dl.js) et `webc add` résolvent automatiquement les dépendances transitives.

## 4. Rédaction des styles et icônes (`ui/<Comp>/_.styl`)

- Respectez les [Spécifications de style et de conception transparente](./styl.md) : privilégiez la réutilisation des jetons de variable `Lg` et des classes `Btn`/`Badge`, et interdisez les `@import` entre composants.

## 5. Rédaction de la démonstration et de la documentation

- Voir le [guide de démonstration et de débogage](./demo.md) pour les conventions de démo, et la [convention multilingue et documentation](./i18n.md) pour les entrées de localisation et le README.

## 6. Tests et contrôle visuel

1. Ajouter les tests unitaires du nouveau composant dans [ui.components.test.js](../../test/ui.components.test.js) ; en cas de création ou suppression dans `ui/` ou de modification de dépendances inter-composants, mettre à jour en parallèle [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) et [cli.test.js](../../test/cli.test.js).
2. Exécuter `bun test` pour vérifier le comportement des composants, la compilation en deux étapes (`dl` -> `pub`), l'installation des dépendances via `add` et la construction du site de démonstration.
3. Exécuter `bun dev <Comp>` et `bun dev`, ouvrir `http://127.0.0.1:3000` dans le navigateur et vérifier la version bureau (`1280x800`) et la version mobile (`390x844`).

## 7. Revue et traduction multilingue

- Repasser en revue le code en double et les conflits de noms de classe en se référant à la [convention de code JS](../../skill/js.md) et à la [convention de style et de design sans couture](./styl.md).
- Après validation de la documentation et des entrées en chinois, exécuter `bun run tran` pour générer automatiquement les versions des autres langues.
