# Minimális natív Web DOM primitívkönyvtár

Zéró harmadik féltől származó függőséget igénylő, böngészőben natív DOM-műveleteket, eseménykötést és idempotens tisztítást biztosító eszközkészlet, amely kiváltja a kézzel írt sablonkódot, és kompatibilis a fej nélküli DOM-tesztekkel.

## Bekapcsolási tudnivalók

Csomópont létrehozása után az `$on` segítségével mentse el az egyes események leválasztási függvényeit. Az `$un(un_li, onDone)` függvénnyel egyesítse őket egyetlen eltávolítási függvénnyé, amely végrehajtásukkor fordított sorrendben szabadítja fel őket, majd meghívja az `onDone` függvényt. Ha helyi nézetet kell cserélni, az `$unClear(un_li)` csak az aktuális listát tisztítja meg; az elemek ezután továbbra is gyűjthetők.

## Használati példa

```js
import { $add, $btn, $div, $on, $txt, $unRoot } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Megerősítés')
$add(box, btn)
$add(dom, box)

const unmount = $unRoot(box, [$on(btn, 'tap', () => {})])
```

## Exportált interfészek

- Csomópontok létrehozása: `$new(tag, cls)`, `$svg(tag)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (automatikusan beállítja a `type="button"`-t), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Csomópontok olvasása és írása: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$one(root, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Fa műveletek: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(el)`, `$clear(el)`, `$root()`
- Események és tisztítás: `$on(el, evt, fn, opt)` (támogatja a `tap -> click` leképezést és a passzív görgetésfigyelést), `$hub(target, evt, fn)` (a `WeakMap + Set` alapján egyetlen natív figyelőt oszt meg a cél szerinti eseményekhez, és automatikusan leválasztja, amikor a referencia eléri a nullát), `$esc(fn)`, `un = $un(un_li, onDone)`
- Az `$unRoot(root, un_li = [])` függvény ismételten meghívható eltávolítási függvényt ad vissza. Az első eltávolításkor először fordított sorrendben végrehajtja a tisztítási függvényeket, majd eltávolítja a gyökércsomópontot.
- Az `$trimChildren(el, count)` függvény megtartja az első `count` gyermekelemet, és eltávolítja a felesleges, végén lévő elemeket. A lista frissítése után a meglévő csomópontok újra felhasználhatók.
- Az `$onEsc(el, close, enabled?)` függvény az Esc billentyű elengedésekor megakadályozza az esemény buborékolását, és meghívja a `close()` függvényt; a szövegbeviteli eszköz írás közbeni használatakor figyelmen kívül hagyja az eseményt. Ha egy ellenőrző függvényt ad át, csak akkor dolgozza fel az eseményt, ha az `enabled()` függvény `true` értéket ad vissza; ellenkező esetben hagyja, hogy a külső réteg továbbra is reagáljon rá. A függvény leválasztási függvényt ad vissza.
- A `dom/resize.js` fájlból alapértelmezés szerint importálva: `resizeBind`. A `resizeBind(resize, ...el_li)` függvény egyetlen `ResizeObserver` segítségével figyel több csomópontot, és visszaadja a figyelés megszakítására szolgáló függvényt.
- A `dom/resize.js`-ből a `watchLayout` nevesített importja történik. A `watchLayout(onChange, ...el_li)` egyszerre figyel az elem méretváltozásaira és a `document.fonts` betöltés befejezésére, idempotens takarítási függvényt ad vissza.
- Név szerinti import a `dom/detach.js`-ből: `onDetach` és `onLeave`. Az `onDetach(el, onRemove)` egy megosztott, laza töltésű `MutationObserver` révén hívja meg a callback-ot egyszer, amikor egy már csatolt csomópont elhagyja a dokumentumot; az `onLeave(el, onRemove)` a csomópont-leszerelést és a nem BFCache oldalak `pagehide` eseményét egyesíti, biztosítva, hogy csak egyszer aktiválódjon.

## Görgetés, várakozás és réteges zárás

- A `dom/point.js`-ből alapértelmezett importálva: `pointOn`. A `pointOn(document, fn)` az egész oldalon belüli mutatómozgásra iratkozik fel. Ha elemet adunk át a `document` helyett, csak az adott elemen és annak gyermekkövetőin belüli mozgásokat kapjuk. Az egész oldal egy közös bemeneti forrást használ. Amennyiben az eredeti pointer-frissítések támogatottak, egyetlen figyelést indítunk; más környezetekben a közös réteg egységesítve konvertálja az egér- és érintési bemenetet. A visszahívás ugyanazon koordinátákat, pointer-azonosítókat, típust és célelemet olvassa. A hívás által visszatérített függvénnyel lemondható a feliratkozás; az utolsó feliratkozó kilépésekor felszámoljuk a figyelést.
- `$lang(el)` A saját vagy a legközelebbi ős elem nyelvi címkéjét olvassa ki. Ha nincs bejelentve, vagy a címke üres, akkor `undefined`-t ad vissza, így alkalmas tokenizálónak való átadásra.
- `$pointX(rect, event, width = 1)` és `$pointY(rect, event, height = 1)` Közvetlenül a már lemért téglalapot használja, és külön visszaadja a vízszintes vagy a függőleges koordinátát, anélkül, hogy újra elolvasná az elrendezést.
- Az `$point(el, event, width = 1, height = 1)` függvény a mutató helyzetét az elem belső koordinátáira, `[x, y]` értékre alakítja át. Alapértelmezés szerint relatív pozíciót ad vissza; a kép szélességének és magasságának megadásával képi koordináták is kaphatók. A függvény megtartja a tizedesjegyeket és a tartományon túli értékeket, így a húzás során folyamatos számításokat lehet végezni.
- Az `$motionReduce()` függvény visszaadja a rendszer „dinamikus hatások csökkentése" beállításához tartozó médialekérdezési objektumot. A `.matches` tulajdonság lekérésével meghatározható az aktuális beállítás, a `change` esemény figyelésével pedig reagálni lehet a változásra. Ha a környezet nem rendelkezik `matchMedia` funkcióval, a függvény `undefined` értéket ad vissza.
- Az `$reveal(view, item, block = 'nearest')` függvény csak az adott függőleges tartályt görgeti úgy, hogy az aktuális opció látható területre kerüljön. Az `'center'` érték átadásával
- A `$busy(el, active)` beállítja vagy eltávolítja az `aria-busy` attribútumot. A `$loadBox(host, target?)` a gazdaelemen belül [Load](https://webc.site/zh/ui/Load) várakozási animációt jelenít meg, és visszatéríti a helyőrző csomópontot. Alapértelmezés szerint a helyőrző csomópontot jelöli meg elfoglaltként; ha `target` értéket adunk meg, akkor a megadott tartályt jelöli meg helyette. A betöltés befejezésekor eltávolítja a helyőrző csomópontot, és a `$busy(target, false)` hívással megszünteti a külső tartály állapotát.
- A `$loadWait(task, signal)` a felugró ablak moduljának betöltése közben lebegő `Load` animációt jelenít meg, és visszatéríti az eredeti feladat eredményét. Használat előtt importálja a `../Load/_.js` fájlt. A feladat befejezésekor vagy a megszakítási jel beérkeztekor eltávolítja az animációt. A dinamikus importálás továbbra is befejeződik; csatolás előtt ellenőrizni kell a `signal.aborted` állapotát.
- A `dom/layer.js` fájlból alapértelmezés szerint importálva elérhető a `layerBind`. A réteg megnyitásakor hívja meg a `layerBind(mask, close)` függvényt; bezáráskor vagy leolvasztáskor futtassa az általa visszaadott tisztítási függvényt. A [Box](https://webc.site/zh/ui/Box) és a [Side](https://webc.site/zh/ui/Side) ugyanazt a bezárási sorrendet követi: az Esc billentyű minden alkalommal csak a legutóbb megnyitott réteget kezeli. A `close` elhagyása rögzíti a réteget, és megakadályozza, hogy véletlenül az alatta lévő réteg csukódjon be.
