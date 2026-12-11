# Fond de toile en soie à lumière douce, sans couture

Fournit un fond unifié de soie à lumière douce en gris-blanc clair et une réinitialisation de base de la typographie pour tout le site, réutilisable via `.Bg` pour des conteneurs de toile autonomes.

## Exemple d'utilisation

```js
const canvas = $div('Bg')
```

## Description des styles

- Dans `@layer base`, définir de manière unifiée pour `html, :host` la police variable sans empattement globale `t`, le défilement fluide et l'ajustement fin de la police, afin d'éviter d'écraser la priorité locale des composants
- Définir automatiquement pour `html, body` l'arrière-plan fixe du viewport `svg/bg.svg` et la couleur d'encre principale `var(--c-ink, #111)`
- Configurer uniformément la police monospace `c` pour `code, kbd, samp, pre` et la classe utilitaire `.Mono` (y compris `.Mono > input` / `.Mono > textarea`), et activer `font-family: inherit` pour les contrôles de formulaire
- La classe de style `.Bg` peut être utilisée directement pour le remplissage de fond d'un bloc local
