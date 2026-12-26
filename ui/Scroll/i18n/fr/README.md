# Conteneur léger de barre de défilement virtuelle superposée

Masque la barre de défilement native et dessine des curseurs flottants et déplaçables sur les axes horizontal et vertical.

## Points clés d'intégration

Allouez d'abord à l'hôte une hauteur ou une largeur défilable, puis attachez le contenu enfant à l'`inner` retourné. Après une insertion ou une suppression asynchrone de contenu, ou lors du passage d'un état masqué à visible, appelez `sync()` pour mettre à jour la barre de défilement. Lors de la désinstallation, nettoyez d'abord le contenu enfant, puis appelez `unmount()`.

## Exemple d'utilisation

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Paramètres et valeurs de retour

- `dom` : nœud hôte externe de hauteur ou largeur fixe
- `axis` : direction du défilement, `'v'` (vertical) ou `'h'` (horizontal)
- `cls` correspond au nom de la classe de style additionnelle. Pour les listes verticales à hauteur variable, comme les menus déroulants, utilisez `Scroll(container, 'v', 'Fit')` et définissez `max-height` sur le nœud racine du composant de défilement `.Scroll.V.Fit`. Lorsque le contenu est limité, la hauteur se réduit en fonction de celui-ci ; lorsqu'elle dépasse le seuil défini, un espace est automatiquement réservé pour la barre de défilement.
- Retourne `[inner, sync, unmount]` : conteneur de contenu, fonction de recalcul des dimensions et fonction de démontage
- Pour écouter les événements de défilement, de positionnement ou de réinitialisation, utilisez l'export nommé `scrollView(inner)` afin d'obtenir le nœud de défilement effectif.
