# Cycle de développement des composants

Architecture en quatre couches de composants réutilisables et boucle de développement.

## 1. Stratification et réutilisation du code commun

- Couche de primitives de plateforme [pkg/](../../pkg/) : regroupe les primitives du compilateur, du runtime et les outils de build ; ne contient ni thème visuel ni logique métier
- Couche d'outils JS purs (`ui/<name>/`, nommage en camelCase, ex. [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [outTap](../../ui/outTap/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/)) : regroupe les comportements et logique d'outils JS purs réutilisables entre composants ; ne contient ni `_.styl` ni `demo/`, peut être utilisé en tant que module de premier niveau dans `webc add` et l'import CDN en fichier unique, et est classé sur le site de démonstration selon l'usage dans des catégories comme « Scripts purs » ou « Requêtes et routage »
- Couche de composants de styles de base (classe `style`, nommée en PascalCase) : par exemple [Lg](../../ui/Lg/) (jetons de conception et matériau de verre), [Bg](../../ui/Bg/) (arrière-plan de canevas sans raccord), [Btn](../../ui/Btn/) (système de boutons unifié), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/) ; `_.js` n’exporte aucun JS et se contente d’importer pour leurs effets de bord son propre `_.styl` ainsi que les composants de styles de base
- Couche des composants d'interaction et de contenu (classes `ui`, nommage en PascalCase) : réutilise les composants de base stylés et les modules d'outils JS pur, exporte des interfaces de montage basées sur des fonctions pures et renvoie un descripteur de désinstallation ou un ensemble de contrôle (lors d'un tuple de plusieurs descripteurs, `unmount` est placé en dernier ; 4 éléments ou plus renvoient un objet nommé)
- Couche d'assemblage du site de démonstration [site/](../../site/) : conserve la configuration de la page [site.nt](../../site/site.nt), la structure Pug et les scripts d'entrée ; toutes les interactions génériques, primitives et mises en page sont déplacées vers `ui/` ou `pkg/`
- Mise en page de démo partagée [ui/_demo/](../../ui/_demo/) : le directory préfixé par `_` permet aux `demo/` des composants de réutiliser les fonctions de génération de données d'exemple et les styles de layout communs (ex. `.DemoRow`, `.DemoCol`, `.DemoMsg`) ; le flux de compilation et de distribution ignore automatiquement les directories préfixés par un tiret bas

## 2. Squelette et planification de l'arborescence

- Avant de créer un nouveau composant, consultez les composants existants dans [ui/](../../ui/) ainsi que l’[index des composants](./README.md#composants-intégrés) ; privilégiez la réutilisation ou l’extension des capacités de base réutilisables.
- Enregistrez d'abord le nom dans [groupe de composants](../../site/compGroup.js). À la racine du dépôt, exécutez `bun new motionCurve` pour créer un composant de script pur en camelCase à initiale minuscule. Le générateur ne produit que `_.js` et `i18n/zh/README.md`. Remplacez la fonction d'exemple, puis vérifiez séparément l'import autonome et l'appelant réel. Vous pouvez consulter [ease](../../ui/ease/) et [textSegment](../../ui/textSegment/).
- Les composants avec styles et démonstration sont nommés en PascalCase ; exécutez la commande suivante pour générer le répertoire complet.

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
  - Manipulations et requêtes : `$txt` ; `$cls` ; `$join` ; `$toggle` ; `$attr` ; `$get` ; `$has` ; `$find` ; `$style` ; `$add` ; `$ins` ; `$rm` ; `$clear`
  - Événements et désinstallation : `$on` ; `$esc` ; `$root` ; `$un` (agrège plusieurs fonctions de désinstallation et garantit un nettoyage idempotent) ; `$unPush` (ne collecte que les poignées de désinstallation optionnelles de type fonction)
- L'appel direct à `document.createElement` est interdit ; pour nettoyer ou remplacer des sous-nœuds dans une liste dynamique, utilisez `$rm` ou `$clear` plutôt que `.textContent = ''`, afin d'assurer une cohérence de comportement entre le navigateur et les environnements de test headless.
- Les composants ne sont pas autorisés à envoyer directement des requêtes métier. L'interface requise doit être transmise par position à `init(load, submit)`, et les rappels pour une même fonctionnalité optionnelle doivent être transmis une seule fois par position à `setXxx(a, b, c)` pour l'enregistrement et la désinscription complets. La démonstration fournit des données locales ; le site de production doit injecter lui-même les rappels de requête. Voir [le guide de développement de composants](../../skill/webc.md) pour un exemple complet.
- Les composants acceptant une liste ou des étiquettes externes doivent supporter un chargeur `(lang) => ...` ou fournir des poignées de mise à jour en place telles que `init(title, item_li)` ; l'état indépendant est mis à jour via `setActive`, afin de garantir une synchronisation sans rechargement lors du changement de langue et la préservation de l'état d'interaction utilisateur (voir [Spécifications multilingues et documentation](./i18n.md)).
- Les dépendances inter-composants sont importées via des chemins relatifs (par ex. `import '../Btn/_.js'` ou `import scrollHide from '../scrollHide/_.js'`) ; [dl.js](../../pkg/cli/src/cmd/dl.js) et `webc add` résolvent automatiquement les dépendances transitives.

## 4. Rédaction des styles et icônes (`ui/<Comp>/_.styl`)

- Respectez les [Spécifications de style et de conception transparente](./styl.md) : privilégiez la réutilisation des jetons de variable `Lg` et des classes `Btn`/`Badge`, et interdisez les `@import` entre composants.

## 5. Rédaction de la démonstration et de la documentation

- Voir le [guide de démonstration et de débogage](./demo.md) pour les conventions de démo, et la [convention multilingue et documentation](./i18n.md) pour les entrées de localisation et le README.

## 6. Tests et contrôle visuel

1. Ajouter des tests unitaires pour les nouveaux composants dans [ui.component.test.js](../../test/ui.component.test.js) ; en cas d'ajout ou de suppression dans le répertoire `ui/` ou de modification des dépendances entre composants, mettre à jour en conséquence [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) et [cli.test.js](../../test/cli.test.js).
2. Exécuter `bun test` pour vérifier le comportement des composants, la compilation en deux étapes (`dl` -> `pub`), l'installation des dépendances via `add` et la construction du site de démonstration.
3. Exécuter `bun dev <Comp>` et `bun dev`, ouvrir `http://127.0.0.1:3000` dans le navigateur et vérifier la version bureau (`1280x800`) et la version mobile (`390x844`).

## 7. Revue et traduction multilingue

- Repasser en revue le code en double et les conflits de noms de classe en se référant à la [convention de code JS](../../skill/js.md) et à la [convention de style et de design sans couture](./styl.md).
- Après validation de la documentation et des entrées en chinois, exécuter `bun run tran` pour générer automatiquement les versions des autres langues.
