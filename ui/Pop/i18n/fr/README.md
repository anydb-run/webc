# Composant léger de bulle d'indication flottante en verre

L'infobulle peut être positionnée au-dessus, en dessous, à gauche ou à droite de l'élément déclencheur. Elle s'affiche au survol de la souris ou à la mise au focus clavier, et se masque dès que le curseur quitte après un clic. Pour la maintenir visible ou interagir avec son contenu, appelez `setOpen(true)` ; une fois terminé, appelez `setOpen(false)` pour lever le verrouillage.

## Points clés d'intégration

Deux fonctions de rendu sont nécessaires, l'une pour créer la zone déclencheur et l'autre pour le contenu de l'infobulle. Chacune peut renvoyer une fonction de nettoyage. En contrôle manuel, utilisez `setOpen(true, cls)` pour ouvrir et appliquer les styles d'état, `setOpen(false)` pour fermer, et `unmount()` pour libérer les deux zones.

## Exemple d'utilisation

```js
const [setOpen, unmount] = Pop(
  container,
  (trig) => $txt(trig, 'Hover me'),
  (tip) => $txt(tip, 'Tooltip content'),
  'top'
)
```

## Paramètres et valeurs de retour

- `dom` : nœud hôte de montage
- `triggerRender(trig)` : monte le contenu de la zone de déclenchement et peut renvoyer une fonction de nettoyage
- `popRender(tip)` : monte le contenu de la bulle et peut renvoyer une fonction de nettoyage
- `pos` : direction de l'infobulle, prend en charge `'top'`, `'bottom'`, `'left'`, `'right'`, avec `'top'` par défaut. Avec `'start'` ou `'end'`, l'infobulle change de côté automatiquement selon le sens d'écriture de la page.
- `cls` : classe supplémentaire ajoutée au nœud racine
- renvoie `[setOpen, unmount]` : `setOpen(open, extra_cls)` sert à l'activation/désactivation contrôlée et à l'ajout de classes d'état supplémentaires (comme `'Done'`), `unmount()` sert au nettoyage lors du démontage
