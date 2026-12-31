# Calque de cotation dimensionnelle pour dessin technique

Calque vectoriel affichant des cotes numériques en temps réel sur le plan de rendu WebGPU. Rendu net sur les écrans haute densité, sans coût supplémentaire en mémoire texture ni en shader. Les nœuds sont automatiquement démontés une fois les règles rétractées.

```js
const [update, unmount] = Dim3d(
  host,
  [
    [40.6, -8.575, 13.85, 0],
    [-40, 37.8, 18, 0, 'Ø ']
  ],
  { span: 128, font_size: 3.1, ink: [0.086, 0.314, 0.761] }
)

update([1, 1], rect.width / 64, 1)
unmount()
```

- `Dim3d(host, spec_li, opt?)` : `host` est le conteneur accueillant le calque superposé ; `spec_li` est un tableau de n-uplets de cotation `[x, y, value_units, align, prefix]`, où `align` prend la valeur `0` (alignement à gauche), `1` (centré) ou `2` (alignement à droite), et `prefix` est facultatif (par ex. le symbole de diamètre `Ø `).
- Options `opt` : `span` (côté de la fenêtre de visualisation, valeur par défaut `128`), `font_size` (taille de police en unités SVG utilisateur, valeur par défaut `3.25`), `ink` (tableau RGB normalisé), `flip_y` (inversion de l'axe Y pour correspondre au repère WebGPU où le haut est positif, valeur par défaut `true`), `count` (décompte incrémental selon la progression, valeur par défaut `true`), `slide` (décalage d'animation de glissement, valeur par défaut `1.6`), `decimals` (nombre de décimales, valeur par défaut `2`).
- `update(prog_li, unit?, alpha?)` : met à jour les chiffres et les positions en fonction de la progression `0..1` de chaque élément et du facteur d'échelle en temps réel ; lorsque la progression approche de `1`, la valeur est automatiquement ajustée à la valeur finale exacte, et l'écriture DOM est omise en l'absence de modification ; renvoie un booléen indiquant si une mise à jour a eu lieu dans cette frame.
- Conditions limites : aucun suffixe d'unité n'est affiché ; des chiffres à chasse fixe sont utilisés pour éviter les scintillements pendant le décompte ; lorsque la transparence de l'ensemble des cotes est inférieure ou égale à `0.002`, le nœud `<svg>` est automatiquement retiré ; `unmount()` peut être appelé de manière idempotente.
