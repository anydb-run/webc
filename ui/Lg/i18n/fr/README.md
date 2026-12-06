# Matériau de base en verre liquide et jetons de design

Fournit des jetons de variables de design CSS `:root` unifiés pour l'ensemble du site ainsi que la classe de surface `.Lg` en verre liquide semi-transparent, avec prise en charge de la surcharge de variables par l'hôte pour personnaliser le thème.

## Exemple d'utilisation

```js
const panel = $div('Lg')
```

## Variables et styles intégrés

- Jetons de couleur : `--c-ink`, `--c-title`, `--c-txt`, `--c-sub`, `--c-muted`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`, `--c-line-h`
- Dégradés de surface : `--bg-glass`, `--bg-card`, `--bg-card-h`, `--bg-pop`, `--bg-code`, `--bg-main`, `--bg-err`
- Ombres et polices : `--sh-in`, `--sh-card`, `--sh-pop`, `--font-mono`
- Classe de style `.Lg` : fond en verre dépoli semi-transparent, fine bordure et reflet intérieur supérieur
