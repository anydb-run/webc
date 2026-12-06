# Barre de navigation transparente flottante, épinglée en haut

Barre de navigation transparente sans bordure avec emplacements sur les deux côtés, qui se réduit automatiquement lors du défilement vers le bas du conteneur et réapparaît lors du défilement vers le haut.

## Exemple d'utilisation

```js
const [left, right, unmount] = Nav(scroll_inner, scroll_view)
```

## Paramètres et valeurs de retour

- `dom` : nœud hôte de montage
- `scroll_view` : conteneur optionnel pour l'écoute du défilement ; lorsqu'il est fourni, la réduction au défilement vers le bas et l'affichage au défilement vers le haut sont activés
- Retourne `[left, right, unmount]` : conteneurs des emplacements gauche et droit, ainsi que la fonction de nettoyage pour la désinstallation
