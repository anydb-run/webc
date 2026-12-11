# Cikk tartalomjegyzék navigációja

A `Menu` és a `scrollSpy` kombinációján alapuló, jobb oldalon lebegő tartalomjegyzék-összetevő, amely automatikusan beolvassa a cikk tartályában az `id`-vel ellátott fejléceket, a görgetéshez igazodó kiemelést, valamint SSG statikus tartalomjegyzékek közvetlen hidrolizálását is támogatja.

## Használati példa

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'

// CSR esetén automatikus beolvasás és renderelés
const [setSource, setTitle, unmount] = Toc(aside, 'Tartalomjegyzék', article_el)

// SSG statikus hidrolizálás
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Paraméterek és exportok

- Alapértelmezett export: `Toc(dom, title, src, scroll_view = window, offset = 110)`: a `src` tartályelemet vagy `[[label, id, level], ...]` formátumú tömböt is elfogad, visszatérési értéke: `[setSource, setTitle, unmount]`
- Névszintű export: `tocHydrate(root, scroll_view = window, offset = 110)`: átveszi a statikusan renderelt `.Menu.Toc` csomópontokat, összekapcsolja őket a görgetéshez igazodó kiemeléssel, visszatérési értéke az elpusztítási függvény.
