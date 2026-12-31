# Aszinkron modulcsatolási és újratöltési betöltő

Betöltéskor azonnal megjelenik a [Load](../Load/), hiba esetén pedig újrapróbálási gomb jelenik meg. Leszerelés után a késői eredményeket figyelmen kívül hagyjuk.

## Bekötési szempontok

A kötelező paraméterek a gazda és a `loader(signal)`. A betöltő modult ad vissza; a modul alapértelmezett függvénye a gazdát kapja meg, és visszaadhat egy leszerelési függvényt. Sikeres betöltés vagy újrapróbálási gomb megjelenése után az opcionális `onReady()` is lefut. Az `errTextGet()` biztosítja az újrapróbáláshoz használt szöveget. A leszerelési függvény meghívása után a késői modulok már nem kerülnek csatolásra.

## Használati példa

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Betöltési hiba, kattintson az újratöltéshez'
)
```

## Paraméterek és visszatérési érték

- `host`: csatolási tartályelem
- `loader`: Promise-t visszaadó modulbetöltő függvény `() => import(...)`, amelynek alapértelmezett exportjának `(dom) => unmount` formát kell visszaadnia
- `onReady`: opcionális befejezési visszahívás (sikeres csatolás vagy az újratöltési gomb megjelenítése után fut le)
- `errTextGet`: opcionális hibaszöveg-olvasó függvény `() => string`
- Visszatér az `unmount()` takarítófüggvénnyel, amely megszakítja a befejezetlen betöltést és eltávolítja a már csatolt alnézeteket

## Modulok és adatok egyidejű betöltése

A `lazyView(host, load, render, failed?, onReady?, target?)` egy dedikált tartályban jeleníti meg a várakozási állapotot. Minden próbálkozáskor egy új `AbortSignal` kerül átadásra a `load` számára. Sikeres betöltés után a `render(result)` kerül meghívásra; ez visszaadhat egy tisztítási függvényt. Egyéni újrapróbálási gomb esetén a `failed(button, host)` függvényt kell átadni. A `target` megadja azt a csomópontot, amelyre a foglaltsági állapotot kell jelölni.

A [Box](../Box/) renderelési visszahívásában hívja meg a `lazyDialog(card, load, render, failed?)` függvényt; ez azonnal fókuszt helyez a párbeszédpanelre, és beállítja az `aria-busy` jelölést. A visszaadott tisztítási függvényt adja át a párbeszédpanelnek, így bezáráskor a kérés is megszakítható.

```js
const close = Box((card) =>
  lazyDialog(
    card,
    (signal) => Promise.all([import('./detail.js'), readDetail(signal)]),
    ([{ default: detail }, data]) => detail(card, data)
  )
)
```

## Meglévő tartalomra igény szerinti csatolás

`lazyCached(host, un_li, [load, peek], render)` a [preload](../preload/) használatával. Ha már létezik a gyorsítótár, szinkronban rendereli; első betöltéskor egy ideiglenes csomópontban jeleníti meg a haladást. Betöltési hiba esetén az újrapróbálkozás kattintása újra meghívja a betöltő függvényt. A résznézet tisztítási függvényét tegye ugyanabba a `un_li`-be, hogy az oldal elhagyásakor együtt felszabaduljon. Ha nem szükséges a gyorsítótár szinkron olvasása, közvetlenül a `lazySlot(host, un_li, load, render)` használható.

## Párhuzamos betöltés

A `lazyGroup(host, un_li, load_li, render)` egyszerre hívja meg az egyes betöltési függvényeket, és közös betöltési jelzést használ. Miután minden eredmény elkészült, a `render` az eredeti sorrendben kapja meg az eredménytömböt. Ha az összes betöltési függvény szinkronosan tér vissza, közvetlenül megjeleníti az eredményeket. Ha bármely elem meghiúsul, az egész csoport újrapróbálható; a [loadCached](../preload/) segítségével a már sikeres eredmények újra felhasználhatók. Elbontás után a késő eredményeket figyelmen kívül hagyja.

A `lazyCached` és a `lazySlot` utolsó opcionális paramétere, a `progress`, alapértelmezés szerint `true`. Olyan kiegészítő tartalom esetén, amely nem befolyásolja a fő műveletet, `false` értéket adhat át a betöltési jelzés elhagyásához; hiba esetén az újrapróbálkozási gomb továbbra is megjelenik.
