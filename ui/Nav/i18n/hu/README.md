# Áttetsző, lebegő mennyezeti navigációs sáv

Átlátszó, keret nélküli, kétoldalas foglalatú navigációs sáv, amely megosztja az `Lg` elrendezési tokenekből származó `--w-max` és `--pad-x` értékeket, így balra és jobbra igazodik az alatta lévő tartalomhoz. Automatikusan összecsukódik a görgetési tartály lefelé történő görgetésekor, és előbukkan felfelé görgetéskor. Emellett az `rx.hook(true)` alapján létrehozott `[onNav, navEmit]` értékeket is exportálja, amelyek lehetővé teszik az egész oldalon belüli összekapcsolást a `--nav-top` és más külső állapotokkal.

## Beillesztési szempontok

A `dom` a navigáció elhelyezésére szolgál, a `scroll_view` pedig az a konténer, ahol a görgetés ténylegesen megtörténik. A bal- és jobb oldali tartalmat külön-külön csatoljuk a visszaadott két csomóponthoz. A választható `onState(hidden, floated)` fogadja el az elrejtés/megjelenítés és a lebegő állapotot. Az oldal ürítésekor sorra tisztítsuk meg az alkomponenseket, a külső előfizetéseket és a navigációt.

## Használati példa

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## Paraméterek és exportok

- Alapértelmezés szerint exportálja a `Nav(dom, scroll_view, onState)` függvényt: csatlakoztatja a bal- és jobb oldali foglalatokat, valamint figyeli a görgetés szerinti megjelenítést és elrejtést, majd visszaadja a `[left, right, unmount]` értéket.
- Név szerinti exportok: `navBind(root, scroll_view, onState)`, `onNav(fn)`, `navEmit(hide, floated)` – lekötik a meglévő navigációs csomópontokat, és megosztják a megjelenítési/eltitkolási állapotértesítéseket.
