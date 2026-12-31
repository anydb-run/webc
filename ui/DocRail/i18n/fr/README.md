# Barre latérale fixée en haut, dont la position et la hauteur s'adaptent à la navigation supérieure

Ajoutez `.DocRail` à la barre latérale pour la placer côte à côte avec le contenu principal. Lors du défilement de la page, la barre latérale reste fixée sous la navigation et peut défiler indépendamment si son contenu est trop long.

```js
import './ui/DocRail/_.js'

const aside = $div('DocRail')
```

- Pour la navigation dans les documents, le sommaire des articles et la chronologie des blogs, utilisez la liste à défilement [Scroll](https://webc.site/zh/ui/Scroll) : le titre et la barre de filtrage restent alors fixés en haut. Lorsque la liste dépasse la hauteur disponible, faites-la défiler ou déplacez le pointeur dans la zone du curseur pour afficher la barre de défilement. Lors du passage à un autre article, l'élément courant défile automatiquement pour apparaître dans la zone visible.
- `--nav-top` contrôle la position de fixation, avec une marge par défaut de 82 px.
- `--rail-gap` contrôle l'espace libre en bas, avec une marge par défaut de 20 px. La hauteur maximale est calculée en soustrayant ces deux distances de `100dvh`.
- [Menu](https://webc.site/zh/ui/Menu) et [Timeline](https://webc.site/zh/ui/Timeline) incluent déjà les styles pour la barre latérale. Pour une mise en page à plusieurs colonnes, combinez-les avec [DocGrid](https://webc.site/zh/ui/DocGrid).
