# Guide de rédaction et de débogage des démos

Chaque composant dispose d'un aperçu autonome dans `ui/<Comp>/demo/`, sans dépendre d'un backend ni d'une chaîne d'outils préalable, et compatible avec plusieurs langues, ce qui facilite le débogage indépendant ainsi que la validation automatisée via navigateur.

## 1. Règles de rédaction des démos (`ui/<Comp>/demo/`)

- Le fichier d'entrée `demo/_.js` exporte une fonction pure `(dom) => unmount` ; lors de la désinstallation, utilisez `$unRoot(wrap, [...])` pour nettoyer le composant, les abonnements `i18n` et les nœuds DOM.
- Le texte de la démo s'écrit dans `demo/i18n/zh/_.nt` et s'actualise sur place via `$i18n` (il est interdit de coder en dur des chaînes dans une langue naturelle, tout comme de réutiliser le fichier `_.nt` du composant lui-même lorsque `demo/i18n/` n'existe pas).
- Pour la mise en page des conteneurs génériques, privilégiez la réutilisation de [ui/_demo](../../../ui/_demo/_.js) (comme `DemoRow`, `DemoCol` et `DemoMsg`) ; les styles spécifiques à la démo du composant s'écrivent dans `demo/_.styl`. Il est interdit de réintégrer dans le fichier `_.styl` du composant des espacements, des arrière-plans ou des bordures destinés uniquement à la présentation.
- Il est interdit d'écrire `@import '../_.styl'` ou d'effectuer des `@import` entre composants dans `demo/_.styl` ; le composant à démontrer et ses dépendances doivent être importés via JS.
- Utilisez des données simulées pour illustrer les états principaux et les interactions typiques, en évitant les éléments redondants :
  - Ne répétez pas dans la démo le nom du composant, de longs paragraphes explicatifs ou un bouton de commutation de langue « Chinois / English ».
  - La barre supérieure du site intègre déjà [I18n](../../../ui/I18n/) ; lors du débogage d'un composant unique avec `bun dev <Comp>`, [dev.js](../../../pkg/cli/src/cmd/dev.js) ajoute automatiquement un sélecteur de langue global en haut à droite.
  - Les composants de type fenêtre modale (comme [Box](../../../ui/Box/)) doivent être déclenchés par un clic sur un bouton ; ne les affichez pas automatiquement au montage, au risque de masquer toute la page.

## 2. Commandes de débogage local

- Démarre l'aperçu de l'ensemble de la bibliothèque (la reconstruction de l'index et l'actualisation à chaud s'effectuent automatiquement lors de l'ajout ou de la modification de composants ou d'entrées dans `ui/`) :

```sh
bun dev
```

- Démarre l'aperçu isolé d'un composant unique (prend en charge le HMR et l'actualisation à chaud des entrées) :

```sh
bun dev Copy
```

- Accédez toujours à `http://127.0.0.1:3000` depuis le navigateur (utilisez `127.0.0.1` et non `localhost`).

## 3. Liste de contrôle pour la validation dans le navigateur

- Vérifiez qu'aucune erreur 4xx/5xx ni exception de script n'apparaît dans la console ni dans les requêtes réseau.
- Assurez-vous qu'aucun débordement horizontal ne survient, ni sur ordinateur (`1280x800`), ni sur mobile (`390x844`).
- Lors du changement de langue (par exemple entre le chinois, l'anglais, le japonais ou l'arabe en RTL), le titre de la démo, les boutons et les textes d'état doivent s'actualiser synchroniquement sur place.
- Les onglets, les sélecteurs déroulants, l'ouverture des fenêtres pop-up, la fermeture via Échap ou le masque, les retours d'action pour la copie, le filtrage par recherche et la navigation au clavier doivent tous fonctionner correctement.
- Les listes de cartes, les champs de saisie, les blocs de code et les boutons à icônes doivent être alignés, sans texte écrasé ni retour à la ligne intempestif.
