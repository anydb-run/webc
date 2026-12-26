# Év szerinti csoportosított dátumkártyás idővonalas navigáció

Blogbejegyzéslista- és verziósnapló-évekre csoportosított dátumkártya-lista; asztali nézetben rögzített oldalsáv, szűk képernyőn (`<= 860px`) pedig az oldal teljes szélességű, hagyományos listává egyszerűsödik. Támogatja a CSR-kiszolgálást és az SSG-szegetes statikus hidratálást.

## Integrációs kulcspontok

A timeline csoportosított listát használ adatforrásként. Az `onPick(href, name)` átadása után az alkalmazás kezeli a navigációt. Az `init(title, group_li)` szinkronban frissíti a címet, az évcsoportokat és az összesített számot. A `setActive(indexOrHref)` külön frissíti az aktuális elemet. Statikus oldalakon elég a `timelineHydrate(root)` hívása, hogy átvegye a címkeszűrést.

## Használati példa

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const [init, setActive, unmount] = Timeline(host, navigate)
init('Blog', [
  ['2026', [['Motor kiadása', '12-06', '/blog/release', true, '2026-12-06']]]
])

// Fokozatos hidratálás a statikus DOM-on (címkék legördülő szűrőjének rögzítése)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Paraméterek és exportok

- A `Timeline(dom, onPick = null, extraRender = null)` a következőt adja vissza: `[init, setActive, unmount]`.
- Az `init(title, group_li)` frissíti a címet, a csoportokat és a darabszámot. Minden csoport `[év, cikklista]`, minden cikk `[cím, dátum, link, kiválasztva, ISO dátum]`; a link alapértelmezés szerint üres karakterlánc, a kiválasztás alapértelmezés szerint hamis, az ISO dátum elhagyásakor a megjelenített dátum szövegét használja.
- A `setActive(indexOrHref)` nulla alapú index vagy linkcím szerint frissíti az aktuális elemet. Az `onPick(href, name)` átadása után a kártyára kattintás megakadályozza a natív navigációt, és visszahívást indít; a visszahívás visszatérése után az alkalmazás dönt a navigációról.
- Az `extraRender(act)` az első mountoláskor megkapja a műveleti terület csomópontját, gombokat vagy komponenseket fűzhet hozzá, és egy takarítófüggvényt ad vissza.
- Névvel exportált `timelineHydrate(root)`: az SSR-ből közvetlenül kikerülő `.TagFilter` legördülőt `ui/TagFilter`-ré hidratálja, a kártyák `data-tag` értéke alapján elrejti a nem illeszkedő kártyákat és az üres éveket, majd egy leválasztófüggvényt ad vissza.
