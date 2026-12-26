# Navîgasyona Pêşniyara Naverê ya Gotarê

Pêkhateya pêşniyara naverokê ya li aliyê rastê ku bi kombînasyona `Menu` û `scrollSpy` tê avakirin; ji konteynera gotarê bi awayekî xweber sernavên xwedî `id` vedikole, bi skrolê re nîşankirina çalak têkildar dike û kataloga statîk a SSG rasterast hydrate dike.

## Xalên girêdanê

Pêşî naveroka sereke bar bike, paşê encama `spyScan(article)` bişîne katalogê. Piştî guherandina gotarê `init(title, src)` bang bike; pêkhate guhdariya skrolê ya kevn diguhezîne. Dema ku konteynereke skrolê ya taybet tê bikaranîn, heman konteynerê bişîne katalogê. Di dema rakirinê de `unmount()` bang bike.

## Mînaka Bikaranînê

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Skankirin û renderkirina xweber a CSR
const [init, unmount] = Toc(aside)
init('Katalog', spyScan(article_el))

// Hydratekirina statîk a SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parametre û Derxistin

- `Toc(dom, scroll_view = window, offset = 110)` `[init, unmount]` vedigerîne.
- `init(title, src)` sernav û katalogê bi hevdemî nû dike. `src` rêzikek `[[id, label, level, el?], ...]` e, bi encama `spyScan` re yek e.
- Derxistina bi nav `tocHydrate(root, scroll_view = window, offset = 110)` e: xwebata `.Menu.Toc` ya ku bi awayekî statîk hatiye renderkirin digire û nîşankirina bi skrolê têkildar dike; fonksiyona rakirinê vedigerîne.
