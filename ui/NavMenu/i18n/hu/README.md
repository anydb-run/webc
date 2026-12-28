# NavMenu reszponzív felső navigációs menü

Asztali nézetben egymástól független, üvegkapszula-szerű navigációs hivatkozásokat jelenít vízszintesen (a `Btn` `.BtnP` osztályát újrahasznosítja, így ugyanolyan magasságú és felületű, mint a jobb oldali `.BtnC`; az aktuális elemet a `.A` bevont árnyékkal jelöli). Ha a nézet szélessége `<= 700px`, automatikusan kör alakú menügombra csukódik. Első kattintáskor szükség szerint betölti az `ui/Side` oldalsó fióknavigációt, és támogatja a progresszív hidratálással statikusan renderelt HTML `<a>` hivatkozási listákat is.

## Bekapcsolási tudnivalók

A `NavMenu(dom, pop_dom?, onPick?)` hívásával csatolható; a visszatérített érték `[init, setActive, unmount]`. Az `init(items, active?)` egyszerre állítja be a hivatkozásokat és az aktuális oldalt; minden elemhez csak `[label, href]` szükséges. Az aktuális oldalt megadható hivatkozásként vagy 0-tól kezdődő indexként; elhagyásakor az előző választás marad érvényben. Az aktuális oldal külön beállításához használjuk a `setActive(key)`-t.

Az asztali navigáció és a mobil fiók egyaránt használhatja az opcionális `onPick(href, index, label)` függvényt, amelynek nem kell értéket visszaadnia. Visszahívás megadása esetén az alkalmazás kezeli az átirányítást. A statikus navigációhoz a `navMenuHydrate`-t használjuk a már meglévő hivatkozásokhoz való kapcsolódáshoz; az eltávolításkor a visszaadott tisztítófüggvényt kell meghívni.

## Használat

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Kliensoldali renderelés
const [init, setActive, unmount] = NavMenu(nav_left, document.body)
init([
  ['Kezdőlap', '/zh/'],
  ['Dokumentáció', '/zh/doc/dev'],
  ['Komponensek', '/zh/ui/']
], '/zh/')

// SSG statikus HTML-fokozatos hidratálás (megőrzi a közvetlenül kiszolgált, SEO-barát <a> címkéket)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Jellemzők

- Az asztali nézet `.NavList > .NavLink.BtnP` elemei és a mobilos fiók `.NavDrawer > .NavLink` elemei ugyanazt az állapotot használják.
- Az asztali hivatkozások stílusa teljes egészében a `.BtnP` osztályból származik; nincs hozzá tartozó keret, bal széle pedig egy vonalba áll az oldal tartalmát határoló `.PageW` elemmel, így nincs szükség negatív margóval történő kompenzálásra.
- Támogatja az SSG-előre renderelt közvetlen kiszolgálást és a webes kliensoldali renderelést is.

## Paraméterek és exportok

- Az alapértelmezett export a `NavMenu(dom, pop_dom = null, onPick = null)` függvény, amely `[init, setActive, unmount]` értéket ad vissza. A `pop_dom` a mobil fiók csatolási konténere; elhagyásakor a menü gyökércsomópontja használatos.
- Az `init(items, active = legutóbbi választás)` beállítja a hivatkozási listát és az aktuális elemet. Minden elem `[label, href]` formátumú, az `active` pedig megadható hivatkozásként vagy 0-tól kezdődő indexként.
- A `setActive(indexOrHref)` frissíti az aktuális elemet, és bezárja a mobil fiókot. Az `onPick(href, index, label)` asztali vagy fiókkattintáskor fut le; ezt megelőzően már frissült az aktuális elem, és az eredeti böngészőátirányítást is blokkolták.
- Név szerinti export: `navMenuHydrate(root, pop_dom = $root(), onPick = null)` – átveszi az előzetesen renderelt `.NavMenu` kezelését; a `pop_dom` alapértelmezés szerint az oldal gyökércsomópontja, a függvény eltávolítási függvényt ad vissza. Ha hiányoznak a gombok vagy a lista, üres műveletet végző függvényt ad vissza.
