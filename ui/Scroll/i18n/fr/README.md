# Conteneur léger de barre de défilement virtuelle superposée

Masque la barre de défilement native et dessine des curseurs flottants et déplaçables sur les axes horizontal et vertical.

## Exemple d'utilisation

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Paramètres et valeurs de retour

- `dom` : nœud hôte externe de hauteur ou largeur fixe
- `axis` : direction du défilement, `'v'` (vertical) ou `'h'` (horizontal)
- `cls` : classe de style supplémentaire
- Retourne `[inner, sync, unmount]` : conteneur de contenu, fonction de recalcul des dimensions et fonction de démontage
