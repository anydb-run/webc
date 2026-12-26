# Cartes et listes en verre dépoli sans couture

Cartes de liens/opérations au rendu vitré semi-transparent et listes en grille adaptative ; au survol, une fine flèche apparaît à droite, avec mise en évidence de l'état actif.

## Points clés d'intégration

Appelez `Card(dom)` pour monter le composant, puis utilisez `init(item_li, index?)` pour afficher un lien ordinaire — le navigateur gère la redirection. Si vous transmettez `onPick(item, index)`, le clic sélectionne d'abord l'élément, puis passe l'entrée d'origine et son index au rappel pour que l'application gère la navigation. Utilisez `setActive(-1)` pour effacer la mise en surbrillance, et appelez `unmount()` en quittant la page.

## Exemples d'utilisation

```js
const [init, setActive, unmount] = Card(host, openCard)
init([['Copy', 'Composant de copie en un clic', '/Copy']], 0)
```

## Paramètres et exports

- `Card(dom, onPick?)` renvoie `[init, setActive, unmount]`. Chaque élément est de la forme `[name, brief, href?]`. Si `init` omet l'index, la position de sélection encore valide est conservée.
- Export nommé `cardOne(dom, name, brief, href, onTap)` : monte une carte unique et renvoie `unmount()`
- `.Card > .Name` utilise une disposition flexible horizontale et autorise le retour à la ligne, facilitant l'affichage des étiquettes d'état côte à côte à côté du titre
- `.Card.Draft` : variante d'état brouillon, avec une fine bordure ambre en pointillés et un fond en verre chaud et clair, pour distinguer les entrées non publiées en mode développement
