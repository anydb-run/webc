# Système unifié de boutons en verre liquide

Basé sur les jetons de conception `Lg`, il fournit des boutons standards, des boutons d'action principale, des boutons d'avertissement, des boutons d'outils circulaires et des boutons d'icônes en ligne aux spécifications unifiées.

## Exemples d'utilisation

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Description des classes de style

- `.Btn` : Bouton capsule en verre standard, prenant en charge les modificateurs `.Main` (bleu principal) et `.Err` (rouge d'avertissement)
- `.BtnC` : Bouton d'outil flottant circulaire de `44x44px`, intégrant un espace réservé pour l'icône `.Ico`
- `.BtnIco` : Bouton d'icône compact en ligne de `32x32px` (protection automatique contre l'écrasement)
