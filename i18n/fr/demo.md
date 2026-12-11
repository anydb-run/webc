# Guide de rédaction et de débogage des démos

Chaque composant dispose d'un aperçu autonome et auto-contenu sous `ui/<Comp>/demo/`, sans prérequis backend et avec adaptation multilingue, facilitant le débogage indépendant et la validation par automatisation navigateur.

## 1. Conventions de rédaction des démos (`ui/<Comp>/demo/`)

- Le fichier d'entrée `demo/_.js` exporte une fonction pure `(dom) => unmount` ; au démontage, `$un([...], () => $rm(dom, wrap))` est utilisé pour nettoyer le composant, les abonnements `i18n` et les nœuds DOM.
- Les textes de démo sont rédigés dans `demo/i18n/zh/_.nt` et rafraîchis sur place via `$i18n` (il est interdit de coder en dur des chaînes de langue naturelle, et il n'est pas permis de réutiliser le `_.nt` du composant lui-même en l'absence de `demo/i18n/`).
- Pour la mise en page des conteneurs génériques, privilégier la réutilisation de [ui/_demo](../../ui/_demo/_.js) (ex. `DemoRow`, `DemoCol`, `DemoMsg`) ; les styles propres à la démo du composant vont dans `demo/_.styl` ; il est interdit de reporter dans le `_.styl` du composant lui-même des marges, fonds ou cadres destinés uniquement à l'affichage.
- Il est interdit d'écrire `@import '../_.styl'` ou un `@import` inter-composants dans `demo/_.styl` ; le composant à démontrer et ses dépendances sont importés via un `import` JavaScript.
- Utiliser des données simulées pour illustrer les états principaux et les interactions typiques, en évitant les éléments redondants :
  - Ne pas répéter dans la démo les noms des composants, les longues descriptions ou les boutons de bascule de langue « Chinois / English »
  - La barre supérieure du site intègre déjà [I18n](../../ui/I18n/) ; lors du débogage d'un seul composant avec `bun dev <Comp>`, [dev.js](../../pkg/cli/src/cmd/dev.js) monte automatiquement un sélecteur de langue global en haut à droite.
  - Les composants de boîte de dialogue modale (ex. [Box](../../ui/Box/)) sont déclenchés par un clic sur un bouton ; ne pas les ouvrir automatiquement au montage de façon à masquer toute la page.

## 2. Commandes de débogage locale

- Lancer l'aperçu du site de démonstration de toute la bibliothèque (l'index et le rechargement à chaud sont reconstruits automatiquement lors de l'ajout ou de la modification de composants `ui/` ou d'entrées i18n) :

```sh
bun dev
```

- Lancer un aperçu isolé d'un seul composant (prise en charge du HMR et de la mise à jour à chaud des entrées i18n) :

```sh
bun dev Copy
```

- Accéder au site de manière uniforme via `http://127.0.0.1:3000` dans le navigateur (utiliser `127.0.0.1` plutôt que `localhost`).

## 3. Check-list d'acceptation navigateur

- Vérifier que la console et les requêtes réseau ne présentent aucune erreur 4xx/5xx ni exception de script.
- Aucune barre de défilement horizontale ne doit déborder en desktop (`1280x800`) ni en mobile (`390x844`).
- Lors du basculement de langue (ex. zh / en / ja / arabe RTL), les titres de démo, les boutons et les textes d'état se rafraîchissent sur place et en synchronisation.
- Les onglets, les listes déroulantes, l'ouverture/fermeture des modales par Échap/voile, le retour d'information de copie, le filtrage par recherche et la navigation clavier doivent tous fonctionner correctement.
- Les listes de cartes, les champs de saisie, les blocs de code et les bordures des boutons-icône sont alignés, sans écrasement ni retour
