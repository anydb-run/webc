# Composant léger de bulle d'indication flottante en verre

Monte une bulle d'indication flottante dans les quatre directions (haut, bas, gauche, droite) autour de l'élément déclencheur, qui s'affiche en douceur lors du survol, de la mise au point ou d'une activation contrôlée.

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
- `pos` : direction d'affichage, prend en charge `'top'`, `'bottom'`, `'left'`, `'right'`, par défaut `'top'`
- `cls` : classe supplémentaire ajoutée au nœud racine
- renvoie `[setOpen, unmount]` : `setOpen(open, extra_cls)` sert à l'activation/désactivation contrôlée et à l'ajout de classes d'état supplémentaires (comme `'Done'`), `unmount()` sert au nettoyage lors du démontage
