# Navîgasyona Pêşniyara Naverê ya Gotarê

Pêkhateya pêşniyara naverokê ya li aliyê rastê ku bi kombînasyona `Menu` û `scrollSpy` tê avakirin; ji konteynera gotarê bi awayekî xweber sernavên xwedî `id` vedikole, bi skrolê re nîşankirina çalak têkildar dike û kataloga statîk a SSG rasterast hydrate dike.

## Mînaka Bikaranînê

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'

// Skankirin û renderkirina xweber a CSR
const [setSource, setTitle, unmount] = Toc(aside, 'Pêşniya', article_el)

// Hydratekirina statîk a SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parametre û Derxistin

- Derxistina standard `Toc(dom, title, src, scroll_view = window, offset = 110)` e: `src` dikare elementeke konteynerê an jî `[[label, id, level], ...]` be; vedigerîne `[setSource, setTitle, unmount]`
- Derxistina bi nav `tocHydrate(root, scroll_view = window, offset = 110)` e: xwebata `.Menu.Toc` ya ku bi awayekî statîk hatiye renderkirin digire û nîşankirina bi skrolê têkildar dike; fonksiyona rakirinê vedigerîne.
