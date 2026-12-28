# Mennyezeti, matt oldalsó navigációs menü

Zökkenőmentes, folyékony üveg hatást keltő, felül és oldalról navigáló panel (külső árnyék nélkül), amely a `var(--nav-top, 68px)` segítségével simán összehúzódik vagy megjelenik a felső navigációs sávval együtt; pontosan pozicionálja magát, miközben korlátozza a látható terület magasságát. Beépített címvonalat, többszintű behúzást (`.L3`), valamint a jelenlegi állapotot balról jelző kék sávot kínál. Támogatja a CSR dinamikus renderelését és az SSG fokozatos hidratálását.

## Beépítési tudnivalók

A `[label, href, active, level]` lista átadása elegendő ahhoz, hogy a linkek eredeti viselkedése megmaradjon. Belső navigációhoz az `onPick(href, index, label)` függvényt kell átadni; a kiválasztott elemet előbb frissíti. A már meglévő statikus menüt közvetlenül a `menuHydrate`-tal lehet bekötni. Elbontáskor a megfelelő tisztítófüggvényt kell meghívni.

## Használati példa

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { init, setActive, unmount } = Menu(host, navigate)
init('Dokumentáció', [
  ['Gyors kezdés', '#start', true],
  ['Könyvtárszerkezet', '#tree', false, 3]
])

// A fokozatosan hidratált, statikusan renderelt DOM
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Paraméterek és exportok

- A `Menu(dom, onPick = null, cls = '')` felszereli az oldalsávot, és `{ root, init, setActive, unmount }` objektumot ad vissza. A `cls` értéke hozzáadódik a gyökércsomópont osztályneveihez.
- Az `init(title, item_li)` szinkronban frissíti a címet és a hivatkozási listát. Minden elem `[label, href, active?, level?]` formátumú; ha a `level` értéke 2-nél nagyobb, az `.L3` és hasonló behúzási osztályokat használja, hiányában pedig első szintű elemként kezeli. Üres cím esetén a címsor elrejtésre kerül.
- A `setActive(indexOrHref)` a nulláról kezdődő index vagy a hivatkozás címe alapján frissíti az aktuális elemet, majd a látható területig görget.
- `onPick(href, index, label)` függvény átadása után a hivatkozás megnyomása előtt frissül az aktuális elem, megakadályozódik az eredeti átirányítás, és meghívásra kerül a callback; annak visszaérkezte után az alkalmazás dönti el a navigációt.
- Név szerinti export: `menuHydrate(root, onPick = null)` – közvetlenül átveszi az előrenderelt `.Menu` csomópontot, és `[setActive, unmount]` párost ad vissza. Ha a csomópontban nincs `.MenuList`, üres műveleti függvényt ad vissza.
