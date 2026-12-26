# Système unifié de boutons en verre liquide

Basé sur les jetons de conception `Lg`, il fournit des boutons standards, des boutons d'action principale, des boutons d'avertissement, des boutons d'outils circulaires et des boutons d'icônes en ligne aux spécifications unifiées.

## Points clés d'intégration

Importez `./ui/Btn/_.js` dans le point d'entrée du composant. Les événements du bouton sont liés par l'appelant. Lors de l'envoi d'une requête, définissez `button.disabled = true`, puis rétablissez l'état en fonction de la logique métier une fois la requête terminée. Le bouton doit rester désactivé tant que le compte à rebours du code de vérification est en cours. Les boutons à icône doivent fournir une étiquette lisible.

## Exemples d'utilisation

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Description des classes de style

- `.Btn` : bouton capsule en verre standard, prenant en charge les modificateurs `.Main` (bleu principal), `.Err` (rouge d'avertissement) et `.Pill` (pilule en verre liquide aux bords arrondis)
- `.Btn.Add` affiche un signe plus dont la couleur suit celle du texte, qui reste visible au survol et à l'appui. Il peut être combiné avec `.Main` et `.LgBtn`.
- `.Btn.Multiline` : le texte long se renvoie automatiquement à la ligne et la hauteur du bouton s'adapte au contenu, adapté aux opérations côte à côte sur écran étroit.
- `.BtnC` : bouton d'outil flottant circulaire de `44x44px`, prenant en charge `.Sm` (petit bouton circulaire compact de `28x28px`), avec emplacement intégré pour icône `.Ico`
- `.BtnP` : Bouton pastille textuel partageant la même base de capsule en verre que `.BtnC` (hauteur de `44px`, largeur adaptative), où `.A` indique l'élément actif (ombre creusée)
- `.BtnIco` : bouton à icône en ligne de `32x32px` (anti-écrasement automatique)
