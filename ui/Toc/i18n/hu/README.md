# Cikk tartalomjegyzék navigációja

A `Menu` és a `scrollSpy` kombinációján alapuló, jobb oldalon lebegő tartalomjegyzék-összetevő, amely automatikusan beolvassa a cikk tartályában az `id`-vel ellátott fejléceket, a görgetéshez igazodó kiemelést, valamint SSG statikus tartalomjegyzékek közvetlen hidrolizálását is támogatja.

## Beépítési tudnivalók

Először csatolja be a törzsszöveget, majd adja át a `spyScan(article)` eredményét a tartalomjegyzéknek. Cikkváltás után hívja meg az `init(title, src)` függvényt, az összetevő ekkor lecseréli a régi görgetési figyelőt. Egyéni görgetési tartály használatakor ugyanazt a tartályt adja át a tartalomjegyzéknek. Eltávolításkor hívja meg az `unmount()` függvényt.

## Használati példa

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// CSR esetén automatikus beolvasás és renderelés
const [init, unmount] = Toc(aside)
init('Tartalomjegyzék', spyScan(article_el))

// SSG statikus hidrolizálás
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Paraméterek és exportok

- A `Toc(dom, scroll_view = window, offset = 110)` az `[init, unmount]` párost adja vissza.
- Az `init(title, src)` szinkronban frissíti a címet és a tartalomjegyzéket. A `src` egy `[[id, label, level, el?], ...]` tömb, amely megegyezik a `spyScan` kimenetével.
- Névszintű export: `tocHydrate(root, scroll_view = window, offset = 110)`: átveszi a statikusan renderelt `.Menu.Toc` csomópontokat, összekapcsolja őket a görgetéshez igazodó kiemeléssel, visszatérési értéke az elpusztítási függvény.
