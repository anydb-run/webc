# Seguiment i ressaltat d'ancoratges en desplaçament

Un monitor de desplaçament lleuger i purament en JS que calcula en temps real l'índex del títol actualment llegit dins de la finestra o d'un contenidor desplaçable, activant el ressaltat automàtic del índex lateral; també ofereix l'eina d'escaneig automàtic de títols `spyScan`.

## Punts clau d'integració

Transmeteu els nodes de títol ordenats segons l'ordre de lectura i `onActive(index, el)`. En enllaçar, es sincronitza immediatament l'element actual; posteriorment, la funció de retorn només es crida quan canvia l'element actiu. Després de reconstruir el cos del text, primer es cancel·len els escoltadors antics i després es torna a enllaçar amb la nova llista de títols.

## Exemples d'ús

```js
import scrollSpy, { spyScan } from './ui/scrollSpy/_.js'

const heading_li = spyScan(article_el),
  un = scrollSpy(
    heading_li.map(([, , , el]) => el),
    (idx) => setActive(idx)
  )
```

## Paràmetres i exportacions

- Per defecte, s'exporta `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`: `target_li` es manté fix com a un array d'elements, escolta l'esdeveniment de desplaçament de `scroll_view` i, quan canvia l'índex de l'element coincident, crida `onActive(idx, el)`; retorna la funció de neteja `unmount()`.
- Exportació amb nom `spyScan(container, sel = 'h2[id], h3[id]')`: escaneja els elements de títol amb `id` dins del contenidor i retorna `[[id, text, level, el], ...]`
