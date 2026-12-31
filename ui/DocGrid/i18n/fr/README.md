# Ossature de mise en page responsive pour l'alignement des documents et des pages

Système de grille responsive purement stylé, réutilisant les jetons de mise en page `Lg` pour fournir le cadre d'alignement en largeur maximale `.PageW`, ainsi que les règles de disposition pour le document à trois colonnes (`.DocGrid`) et la démonstration à deux colonnes (`.Col2`).

## Points clés d'intégration

Importez les styles à l'entrée de la page et insérez les nœuds existants dans l'ordre : barre latérale gauche, contenu principal, sommaire. En l'absence de sommaire, ajoutez `NoToc` au conteneur ; en l'absence de barre latérale, ajoutez `NoSide`. Le basculement des breakpoints est géré par le CSS, aucun écouteur de taille de fenêtre n'est nécessaire.

## Exemples d'utilisation

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Description des classes de style

- `.PageW`：réutilise `--w-max`（valeur par défaut `1360px`）et `--pad-x`，et maintient un alignement pixel à pixel avec `.Nav`（le contenu tel que la barre latérale n'a plus besoin de compensation par marge négative）
- `.DocGrid` permet au contenu principal d'occuper la largeur restante entre les deux barres latérales. La largeur maximale de la barre latérale est de `236px`, celle du sommaire de `216px`, respectivement limitées à `34 %` et `24 %` de la largeur du conteneur. Lorsque la largeur de la fenêtre ne dépasse pas `1100px`, `.Toc` à droite est masquée ; en dessous de `760px`, la mise en page se réduit à une seule colonne.
- `.DocGrid.NoSide` : mise en page à deux colonnes sans navigation latérale gauche
- `.DocGrid.NoToc` : en l'absence de sommaire à droite, la colonne droite est libérée et la zone de texte principale peut exploiter la largeur restante (compatible avec les combinaisons `.WideSide` et `.NoSide`)
- `.DocGrid.WideSide` porte la largeur maximale de la barre latérale à `252px`, adaptée aux cartes de chronologie. Lorsque la largeur de la fenêtre ne dépasse pas `1180px`, le sommaire est masqué ; en dessous de `860px`, la mise en page se réduit à une seule colonne.
- `.Col2` utilise Flex pour égaliser la largeur des deux sous-colonnes `.Col`. Lorsque la largeur de la fenêtre ne dépasse pas `900px`, les deux colonnes s'empilent verticalement.
