# Şopandina ronîkirina ankora skrolê

Guhertoyeke sivik a tenê bi JS ya guhdarîkera skrolê; bi rastdemî indeksa sernavê ya niha tê xwendin di çarçova dîtinê an jî di konteynera skrolê de hesab dike û ronîkirina xweber a naveroka kêlekê dikişîne; herwiha amûra skanîna xweber a sernavan `spyScan` jî pêşkêş dike.

## Mînakên bikaranînê

```js
import scrollSpy, { spyScan } from './ui/scrollSpy/_.js'

const heading_li = spyScan(article_el),
  un = scrollSpy(
    heading_li.map(([, , , el]) => el),
    (idx) => setActive(idx)
  )
```

## Parametre û derxistin

- Derxetina standard `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`: bûyerên skrolê yên `scroll_view` dişopîne; dema ku indeksa hêmana têkildar diguhere, `onActive(idx, el)` tê bangkirin û fonksiyona paqijkirinê `unmount()` vedigerîne
- Derxetina bi nav `spyScan(container, sel = 'h2[id], h3[id]')`: di nav konteynerê de hêmanên sernavê yên xwedî `id` skan dike û `[[id, text, level, el], ...]` vedigerîne
