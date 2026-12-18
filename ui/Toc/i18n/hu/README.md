# Cikk tartalomjegyzék navigációja

A `Menu` és a `scrollSpy` kombinációján alapuló, jobb oldalon lebegő tartalomjegyzék-összetevő, amely automatikusan beolvassa a cikk tartályában az `id`-vel ellátott fejléceket, a görgetéshez igazodó kiemelést, valamint SSG statikus tartalomjegyzékek közvetlen hidrolizálását is támogatja.

## Használati példa

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// CSR esetén automatikus beolvasás és renderelés
const [setSource, setTitle, unmount] = Toc(aside, 'Tartalomjegyzék', spyScan(article_el))

// SSG statikus hidrolizálás
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Paraméterek és exportok

- Alapértelmezett export `Toc(dom, title, src, scroll_view = window, offset = 110)`: a `src` rögzítve egy `[[id, label, level, el?], ...]` tömb, megegyezik a `spyScan` kimenetével, és `[setSource, setTitle, unmount]`-t ad vissza; ha a konténerből kell letapogatni, először hívja meg a `spyScan(container)` függvényt.
- Névszintű export: `tocHydrate(root, scroll_view = window, offset = 110)`: átveszi a statikusan renderelt `.Menu.Toc` csomópontokat, összekapcsolja őket a görgetéshez igazodó kiemeléssel, visszatérési értéke az elpusztítási függvény.
