# Barra lateral fixa que ajusta la posició i l'alçada segons la navegació superior

Afegeix `.DocRail` a la barra lateral perquè es mostri al costat del contingut principal. En desplaçar la pàgina, la barra lateral queda fixada sota la navegació i, si el contingut és massa llarg, es pot desplaçar de manera independent.

```js
import './ui/DocRail/_.js'

const aside = $div('DocRail')
```

- `--nav-top` controla la posició de fixació i reserva per defecte 82 px.
- `--rail-gap` controla el buit inferior i reserva per defecte 20 px. L'alçada màxima es calcula restant aquestes dues distàncies de `100dvh`.
- [Menu](https://webc.site/zh/ui/Menu) i [Timeline](https://webc.site/zh/ui/Timeline) ja inclouen els estils per a la barra lateral. Per a dissenys de diverses columnes, es pot utilitzar juntament amb [DocGrid](https://webc.site/zh/ui/DocGrid).
