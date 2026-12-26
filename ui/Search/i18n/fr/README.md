# Composant de recherche du panneau de commandes global

Bouton de recherche circulaire en verre dépoli associé à un panneau de filtrage contextuel, avec prise en charge des raccourcis clavier `/` et `Cmd+K`, mise à jour sans rechargement de la source de données de recherche lors du changement de langue, navigation clavier (haut/bas) et mise en page adaptative du clavier virtuel sur mobile.

## Points clés d'intégration

Ouvrez le panneau pour commencer à saisir. Le composant charge simultanément le module de liste de recherche et les données ; un indicateur `Load` s'affiche pendant l'attente, et en cas d'échec une nouvelle tentative est possible. Lors de la sélection d'un résultat, `onPick(item)` reçoit l'entrée complète et c'est à l'application de déterminer la navigation. Pour ouvrir le panneau une seule fois, appelez `searchOpen` et conservez la fonction de fermeture qu'il renvoie.

## Exemple d'utilisation

```js
const [init, unmount] = Search(
  nav_right,
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)
init(fetchCatalog)
```

Si les données proviennent du dictionnaire du composant, l'initialisation peut se faire directement dans le rappel du dictionnaire. En cas de changement de langue, rappelez `init` : le panneau déjà ouvert actualisera les résultats avec la nouvelle liste tout en conservant le terme de recherche.

```js
const un_i18n = $i18n((copy_title, copy_brief) => {
  init(() => [[copy_title, copy_brief, '/Copy']])
})
```

À la fermeture de la page, appelez d'abord `un_i18n()` pour annuler les abonnements externes, puis `unmount()` pour fermer le panneau et libérer les raccourcis clavier.

## Paramètres et exportations

- Appelez `Search(dom, pop_dom, onPick?)` pour monter le bouton de recherche et les raccourcis clavier ; la fonction renvoie `[init, unmount]`. Utilisez `init(sourceGet)` pour définir ou remplacer la fonction de chargement.
- Exportation nommée `searchOpen(pop_dom, sourceGet, onPick, onClose, onPushSub)` : ouvre directement le panneau de recherche et renvoie la fonction de fermeture
- `sourceGet(lang, signal)` reçoit un code de langue et un signal d'annulation optionnel, et renvoie un tableau d'entrées ou une Promise qui se résout en ce tableau. Chaque entrée est de la forme `[name, brief, href?]`, représentant respectivement le nom, le descriptif bref et un lien optionnel. En l'absence de résultats, `[]` est renvoyé. Le changement de langue, le remplacement de la source de données ou la fermeture du panneau interrompt les anciens signaux ; les résultats tardifs ne remplacent pas la nouvelle liste.
- `onPick(item)` reçoit l'entrée complète sélectionnée et ne nécessite aucune valeur de retour. Le composant ferme le panneau immédiatement après l'appel.
