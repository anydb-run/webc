# Fond de toile en soie à lumière douce, sans couture

Fournit un fond unifié de soie à lumière douce en gris-blanc clair et une réinitialisation de base de la typographie pour tout le site, réutilisable via `.Bg` pour des conteneurs de toile autonomes.

## Exemple d'utilisation

```js
const canvas = $div('Bg')
```

## Description des styles

- Configure automatiquement le fond de viewport fixe pour `html, body` avec `svg/bg.svg` et une pile de polices sans-serif
- La classe de style `.Bg` peut être utilisée directement pour le remplissage de fond d'un bloc local
