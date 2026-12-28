# Adaptation automatique de la taille de police

Mesure sur canvas hors-écran et césure par programmation dynamique pour calculer automatiquement la taille de police la plus équilibrée et la mieux ajustée à la largeur du conteneur, sans aucun reflow du DOM.

## Points d'intégration

Export par défaut `textFit(el, min_size = 16, max_size = 26, prop = '', max_lines = 4)`. Retourne `[sync, stop]`. Si `prop` est fourni, écrit dans la variable CSS spécifiée (p. ex. `'--hero-size'`) ; s'il est omis, écrit directement dans `fontSize`.

Le composant effectue immédiatement un calcul au montage et réutilise `watchLayout` de `dom/resize.js` pour écouter simultanément `ResizeObserver`, `document.fonts.ready` et `loadingdone` ; après un changement de texte ou de langue, il appelle `sync()` pour actualiser. La mise à jour est ignorée si le contenu est vide ou si la largeur du conteneur est `0`. L’appel à `stop()` déconnecte les écouteurs et supprime les styles en ligne ou les variables écrits.

L'entrée algorithmique pure `ui/textFit/fit.js` ne dépend pas du DOM ; elle peut être importée indépendamment et réutilisée lors des tests ou du build.

## Exemple d'utilisation

```js
const [sync, stop] = textFit(brief_el, 16, 26, '--hero-size')
// Déclencher manuellement après un changement de contenu
sync()
// Nettoyage au démontage
stop()
```

## Paramètres et valeur de retour

- `el` : élément texte dont la taille de police doit s'adapter
- `min_size = 16` : taille de police minimale (px)
- `max_size = 26` : taille de police maximale (px)
- `prop = ''` : nom de la variable CSS cible ; si vide, écrit dans `el.style.fontSize`
- `max_lines = 4` : nombre maximal de lignes autorisé
- Retourne `[sync, stop]` : fonction de recalculation manuelle et fonction de nettoyage idempotent
