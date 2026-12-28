# VirtualList Liste virtuelle

À utiliser avec `Scroll` pour rendre une longue liste selon la zone visible, avec prise en charge des retours à la ligne et des lignes en grille de hauteur égale. La démo inclut dix mille enregistrements.

`VirtualList(view, list, estimate, render, grid = false)` renvoie `{ init, reveal, unmount }`.

- `view` reçoit `scrollView(inner)` ; `list` est l'élément contenant les options, généralement `inner` lui-même.
- `estimate` correspond à la hauteur estimée de chaque ligne, en pixels, sans compter l'espacement de la grille. Pour une grille à plusieurs colonnes, passez `grid = true`.
- `render(start, end)` met à jour de manière synchrone les éléments enfants directs ; la plage inclut `start` mais exclut `end`. Lors d'un clic, il faut ajouter `start` au numéro d'index local.
- `init(count)` réinitialise la position après une modification des données. Lorsque le nombre d'éléments est inférieur ou égal à 32, tous sont rendus directement.
- `reveal(index, block)` positionne la vue sur l'élément spécifié ; par défaut, seule la distance nécessaire est parcourue. On peut également passer `'center'` pour centrer l'élément.
- `unmount()` supprime les écouteurs et restaure le style des espaces réservés ; les éléments enfants de la liste sont gérés par l'appelant.
