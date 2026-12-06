# Cycle de développement des composants

Architecture en quatre couches de composants réutilisables, pour les plateformes Web et Lynx, et boucle de développement complète.

## 1. Stratification et réutilisation du code commun

- Couche de primitives plateforme [pkg/](../../pkg/) : contient les mappages de nœuds inter-plateformes, le réactif et le compilateur ; aucun thème visuel ni logique métier
- Couche d'utilitaires JS purs (`ui/<name>/`, en camelCase, par ex. [scrollHide](../../ui/scrollHide/), [outTap](../../ui/outTap/), [key](../../ui/key/), [store](../../ui/store/), [rx](../../ui/rx/), [route](../../ui/route/)) : contient les comportements et la logique d'utilitaires JS purs réutilisables entre composants ; ne contient ni `_.styl` ni `demo/`, peut participer en tant que module de premier niveau à `webc add`, à l'import CDN en fichier unique ainsi qu'à l'affichage dans la catégorie « Outils JS purs » du site de démonstration (la page de détail n'affiche que les modes d'installation et la documentation)
- Couche de composants de styles de base (catégorie `style`, en PascalCase) : par ex. [Lg](../../ui/Lg/) (jetons de design et matériaux en verre), [Bg](../../ui/Bg/) (fond de toile sans couture), [Btn](../../ui/Btn/) (système de boutons unifié), `_.js` n'importe que son propre `_.styl` et les composants de base dépendants
- Couche de composants d'interaction et de contenu (catégorie `ui`, en PascalCase) : réutilise les composants de styles de base et les modules d'utilitaires JS purs, exporte une interface de montage en fonction pure et renvoie `unmount`
- Couche de montage du site de démonstration [site/](../../site/) : ne conserve que le routage, la récupération de données `/ls` et `/doc` ainsi que le squelette à deux colonnes ; toutes les interactions et utilitaires génériques sont déplacés vers `ui/`

## 2. Squelette et planification de l'arborescence

- Avant de créer un nouveau composant, consultez les composants existants dans [ui/](../../ui/) ainsi que l’[index des composants](./README.md#composants-intégrés) ; privilégiez la réutilisation ou l’extension des capacités de base réutilisables.
- Exécuter la commande pour générer le squelette du répertoire, les noms de composants utilisent le PascalCase :

```sh
bun new Alert
```

- Conventions de structure de répertoire :
  - `ui/<Comp>/_.js` : point d'entrée principal du composant
  - `ui/<Comp>/_.styl` : styles du composant
  - `ui/<Comp>/demo/` : point d'entrée de prévisualisation autonome (ignoré automatiquement lors de `webc add`)
  - `ui/<Comp>/i18n/zh/_.nt` : entrées de localisation en chinois (créer si du texte est présent)
  - `ui/<Comp>/i18n/zh/README.md` : documentation descriptive en chinois
  - `ui/<Comp>/svg/` : icônes SVG propres au composant (créer selon besoin)

## 3. Rédaction de la logique du composant (`ui/<Comp>/_.js`)

- Avant de développer, lire la [convention de code JS](../../skill/js.md) (fonctions pures sans `class`, fonctions fléchées, regroupement des déclarations `const`, variables de liste terminées par `_li`, commentaires en anglais).
- Les primitives de nœuds et d'événements sont importées uniformément depuis `@webc.site/web` :
  - Conteneurs et balises : `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Opérations et liaisons : `$txt`, `$cls`, `$toggle`, `$attr`, `$style`, `$add`, `$ins`, `$rm`, `$on`, `$root`, `$esc`
- L'appel direct de `document.createElement` est interdit ; pour nettoyer ou remplacer les sous-nœuds d'une liste dynamique, utiliser `$rm` plutôt que de s'appuyer sur `.textContent = ''`, afin de garantir un comportement cohérent sur Web, Lynx et les environnements de tests sans navigateur.
- Les interfaces de données sont découplées du back-end ; la récupération des données et les callbacks d'état sont passés en paramètre. Les composants acceptant des listes ou options externes doivent prendre en charge un chargeur `(lang) => ...` ou fournir des poignées de mise à jour `setList`/`setOpts`, afin de garantir une synchronisation sans rechargement lors du changement de langue (voir [convention multilingue et documentation](./i18n.md)).
- Les dépendances inter-composants sont importées via des chemins relatifs (par ex. `import '../Btn/_.js'` ou `import scrollHide from '../scrollHide/_.js'`) ; [dl.js](../../pkg/cli/src/cmd/dl.js) et `webc add` résolvent automatiquement les dépendances transitives.

## 4. Rédaction des styles et icônes (`ui/<Comp>/_.styl`)

- Suivre la [convention de style et de design sans couture](./styl.md), privilégier la réutilisation des jetons de variables `Lg` et des noms de classe `Btn` ; l'`@import` inter-composants est interdit.

## 5. Rédaction de la démonstration et de la documentation

- Voir le [guide de démonstration et de débogage](./demo.md) pour les conventions de démo, et la [convention multilingue et documentation](./i18n.md) pour les entrées de localisation et le README.

## 6. Tests et contrôle visuel

1. Ajouter les tests unitaires du nouveau composant dans [ui.components.test.js](../../test/ui.components.test.js) ; en cas de création ou suppression dans `ui/` ou de modification de dépendances inter-composants, mettre à jour en parallèle [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) et [cli.test.js](../../test/cli.test.js).
2. Exécuter `bun test` pour vérifier le comportement des composants, la compilation en deux étapes (`dl` -> `pub`), l'installation des dépendances via `add` et la construction du site de démonstration.
3. Exécuter `bun dev <Comp>` et `bun dev`, ouvrir `http://127.0.0.1:3000` dans un navigateur pour vérifier le bureau (`1280x800`) et le mobile (`390x844`) ; pour vérifier le côté Lynx, suivre le [guide de débogage inter-plateformes Lynx](./lynx.md).

## 7. Revue et traduction multilingue

- Repasser en revue le code en double et les conflits de noms de classe en se référant à la [convention de code JS](../../skill/js.md) et à la [convention de style et de design sans couture](./styl.md).
- Après validation de la documentation et des entrées en chinois, exécuter `bun run tran` pour générer automatiquement les versions des autres langues.
