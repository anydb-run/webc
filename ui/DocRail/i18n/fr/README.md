# Barre latérale fixée en haut, dont la position et la hauteur s'adaptent à la navigation supérieure

Ajoutez `.DocRail` à la barre latérale pour la placer côte à côte avec le contenu principal. Lors du défilement de la page, la barre latérale reste fixée sous la navigation et peut défiler indépendamment si son contenu est trop long.

```js
import './ui/DocRail/_.js'

const aside = $div('DocRail')
```

- `--nav-top` contrôle la position de fixation, avec une marge par défaut de 82 px.
- `--rail-gap` contrôle l'espace libre en bas, avec une marge par défaut de 20 px. La hauteur maximale est calculée en soustrayant ces deux distances de `100dvh`.
- [Menu](https://webc.site/zh/ui/Menu) et [Timeline](https://webc.site/zh/ui/Timeline) incluent déjà les styles pour la barre latérale. Pour une mise en page à plusieurs colonnes, combinez-les avec [DocGrid](https://webc.site/zh/ui/DocGrid).
