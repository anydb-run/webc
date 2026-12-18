# Système unifié de boutons en verre liquide

Basé sur les jetons de conception `Lg`, il fournit des boutons standards, des boutons d'action principale, des boutons d'avertissement, des boutons d'outils circulaires et des boutons d'icônes en ligne aux spécifications unifiées.

## Exemples d'utilisation

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Description des classes de style

- `.Btn` : bouton capsule en verre standard, prenant en charge les modificateurs `.Main` (bleu principal), `.Err` (rouge d'avertissement) et `.Pill` (pilule en verre liquide aux bords arrondis)
- `.BtnC` : bouton d'outil flottant circulaire de `44x44px`, prenant en charge `.Sm` (petit bouton circulaire compact de `28x28px`), avec emplacement intégré pour icône `.Ico`
- `.BtnP` : Bouton pastille textuel partageant la même base de capsule en verre que `.BtnC` (hauteur de `44px`, largeur adaptative), où `.A` indique l'élément actif (ombre creusée)
- `.BtnIco` : bouton à icône en ligne de `32x32px` (anti-écrasement automatique)
