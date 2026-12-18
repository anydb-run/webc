# Ossature de mise en page responsive pour l'alignement des documents et des pages

Système de grille responsive purement stylé, réutilisant les jetons de mise en page `Lg` pour fournir le cadre d'alignement en largeur maximale `.PageW`, ainsi que les règles de disposition pour le document à trois colonnes (`.DocGrid`) et la démonstration à deux colonnes (`.Col2`).

## Exemples d'utilisation

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Description des classes de style

- `.PageW`：réutilise `--w-max`（valeur par défaut `1360px`）et `--pad-x`，et maintient un alignement pixel à pixel avec `.Nav`（le contenu tel que la barre latérale n'a plus besoin de compensation par marge négative）
- `.DocGrid` : les trois colonnes occupent toute la largeur de `.PageW` (`--w-side` + `minmax(0, 1fr)` + `--w-toc`) ; sur écran étroit, la colonne `.Toc` de droite se replie automatiquement et l'ensemble se réduit en une seule colonne
- `.DocGrid.NoSide` : mise en page à deux colonnes sans navigation latérale gauche
- `.DocGrid.NoToc` : en l'absence de sommaire à droite, la colonne droite est libérée et la zone de texte principale peut exploiter la largeur restante (compatible avec les combinaisons `.WideSide` et `.NoSide`)
- `.DocGrid.WideSide` : élargit la colonne de gauche (`--w-side-wide`, adapté aux sommaires en cartes de type chronologie) ; en dessous de `860px`, l'ensemble se réduit en une seule colonne
- `.Col2` : conteneur à deux colonnes de largeur égale (à utiliser avec les sous-colonnes `.Col`), repli en une seule colonne en dessous de `900px`
