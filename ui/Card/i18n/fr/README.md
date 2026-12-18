# Cartes et listes en verre dépoli sans couture

Cartes de liens/opérations au rendu vitré semi-transparent et listes en grille adaptative ; au survol, une fine flèche apparaît à droite, avec mise en évidence de l'état actif.

## Exemples d'utilisation

```js
const [setList, setActive, unmount] = Card(
  host,
  [['Copy', 'Copier le composant en un clic', '/Copy']],
  ([name]) => console.log(name)
)
```

## Paramètres et exports

- Par défaut, exporte `Card(dom, item_li, onPick)` : monte la grille de cartes, chaque élément étant `[name, brief, href?]`, et renvoie `[setList, setActive, unmount]`
- Export nommé `cardOne(dom, name, brief, href, onTap)` : monte une carte unique et renvoie `unmount()`
