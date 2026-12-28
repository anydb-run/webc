# Komponensfejlesztési folyamat

Négyrétegű, újrahasznosítható komponensarchitektúra és fejlesztési zártkörű folyamat.

## 1. Rétegzés és közös kód újrahasznosítása

- Platform primitív réteg [pkg/](../../pkg/): a fordító, a futtatókörnyezet primitívjei és a build-eszközök helye; nem tartalmaz vizuális témát vagy üzleti logikát
- Tiszta JS-eszközréteg (`ui/<name>/`, alsó camelCase elnevezéssel, pl. [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [outTap](../../ui/outTap/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/)): a komponenseken átívelően újrahasznosítható tiszta JS-es viselkedéseket és eszközlogikát tartalmaz; nem tartalmaz `_.styl` fájlokat és `demo/` mappákat, elsőrangú modulként használható a `webc add` paranccsal és a CDN-en keresztül történő, egyetlen fájlos importnál, a bemutatóoldalon felhasználási célja szerint a „Tiszta szkriptek" vagy „Kérések és útvonalak" kategóriába sorolható
- Alapstílusú komponensréteg (`style` osztályok, CamelCase elnevezés): pl. [Lg](../../ui/Lg/) (tervezési tokenek és üveghatás), [Bg](../../ui/Bg/) (zökkenőmentes vászonháttér), [Btn](../../ui/Btn/) (egységes gombrendszerek), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); a `_.js` semmilyen JS-exportot nem tartalmaz, csupán a saját `_.styl` fájljának és az alapstílusú komponensek mellékhatás-importját végzi
- Interaktív és tartalmi komponensek rétege (`ui` osztály, nagybetűs CamelCase elnevezéssel): újrahasznosítja az alapstílusú komponenseket és a tiszta JS-eszközmodulokat; tiszta függvényekből álló csatolási interfészt exportál, amely visszaadja az eltávolítási kezelőt vagy a vezérlési gyűjteményt (több kezelős tömbnél az `unmount` kerül az utolsó helyre, négy vagy több elem esetén pedig névvel ellátott objektumot ad vissza)
- Bemutatóoldal-összeállítási réteg [site/](../../site/): megőrzi az oldalkonfigurációt [site.nt](../../site/site.nt), a Pug-vázlatot és a belépési szkripteket; az általános interakciókat, primitíveket és tördelést teljes egészében az `ui/` vagy `pkg/` rétegbe helyezi át
- Megosztott bemutatóelrendezés [ui/_demo/](../../ui/_demo/): az aláhúzással kezdődő mappák a komponensek `demo/` mappájában újrahasznosítható példaadat-generáló függvényekhez és közös elrendezési stílusokhoz (pl. `.DemoRow`, `.DemoCol`, `.DemoMsg`) szolgálnak; a fordítási és terjesztési folyamat automatikusan figyelmen kívül hagyja az aláhúzással kezdődő mappákat

## 2. Vázlatkészítés és mappaszervezés

- Új komponens létrehozása előtt tekintse meg az [ui/](../../ui/) mappában található meglévő komponenseket, valamint a [komponensindexet](./README.md#beépített-komponensek); az újrahasznosítható alapfunkciókat elsősorban újra kell hasznosítani vagy ki kell bővíteni.
- Elsőként regisztráld a nevet a [komponycsoportban](../../site/compGroup.js). A repozítum gyökérkönyvtárában futtasd a `bun new motionCurve` parancsot egy lowerCamelCase nevű, tisztán szkriptes komponens létrehozásához. A cserép csak a `_.js`-t és az `i18n/zh/README.md`-t generálja. Cseréld ki a példafüggvényt, majd külön ellenőrizd a független importálást és a tényleges hívó oldalt is. Referenciaként lásd: [ease](../../ui/ease/) és [textSegment](../../ui/textSegment/).
- A stílusú és demóval ellátott komponensek PascalCase nevezésmódot használnak; futtasd az alábbi parancsot a teljes könyvtárszerkezet létrehozásához.

```sh
bun new Alert
```

- A mappaszerkezetre vonatkozó megállapodás:
  - `ui/<Comp>/_.js`: a komponens fő belépési pontja
  - `ui/<Comp>/_.styl`: a komponens stílusa
  - `ui/<Comp>/demo/`: önálló előnézeti belépési pont és a `demo/i18n/zh/_.nt` bemutatóbejegyzései (a `dl`/`pub` és az `add` automatikusan figyelmen kívül hagyja őket)
  - `ui/<Comp>/i18n/zh/_.nt`: a komponens kínai nyelvű bejegyzései (csak a komponens saját használatához szükséges szövegeket tartalmazza)
  - `ui/<Comp>/i18n/zh/README.md`: a komponens kínai nyelvű dokumentációja
  - `ui/<Comp>/svg/`: a komponens saját SVG-ikonjai (igény szerint hozza létre)

## 3. A komponenslogika írása (`ui/<Comp>/_.js`)

- Fejlesztés előtt olvassa el a [JS-kódolási szabályzatot](../../skill/js.md) (tiszta függvények, nincs `class`, nyíl-függvények, `const`-deklarációk egyesítése, a listaváltozók `_li` végződése, angol nyelvű megjegyzések).
- Csomópontok, lekérdezések és takarítás egységesen a [dom](../../ui/dom/)（`../dom/_.js`）primitíveiből importálva:
  - Tartályok és címkék: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Műveletek és lekérdezések: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Események és eltávolítás: `$on`, `$esc`, `$root`, `$un` (több eltávolítási függvényt egyesít, és biztosítja az idempotens tisztítást), `$unPush` (kizárólag függvény típusú, opcionális eltávolítási kezelőket gyűjt össze)
- Közvetlenül ne hívja meg a `document.createElement` függvényt; dinamikus listák alcsomópontjainak tisztításakor vagy cseréjekor használja a `$rm` vagy `$clear` függvényt, és ne hagyatkozzon a `.textContent = ''` megoldásra, hogy a böngésző és a fej nélküli tesztkörnyezet viselkedése egyezzen.
- A komponens nem küldhet közvetlenül üzleti kéréseket. A kötelező interfészeket pozíció alapján kell átadni az `init(load, submit)` függvénynek, míg az ugyanahhoz az opcionális funkcióhoz tartozó visszahívásokat egyszerre, pozíció alapján kell átadni a `setXxx(a, b, c)` függvénynek, így teljes egészében regisztrálhatók és deregisztrálhatók. A bemutató helyi adatokat biztosít, a termelési környezetben azonban a kérés-visszahívásokat saját magad kell beinjektálnod. A teljes példa megtalálható a [Komponensfejlesztési útmutatóban](../../skill/webc.md).
- A külső listákat vagy címkéket elfogadó komponensek tartalmazzák a `(lang) => ...` betöltőt, vagy biztosítsák az `init(title, item_li)` típusú helyben frissítő kezelőfüggvényeket; az önálló állapotot az `setActive` segítségével kell frissíteni, hogy a nyelvváltásnél frissítés nélkül szinkronizálódjon a változás, és megmaradjon a felhasználói interakció állapota (részletekért: [Többnyelvűség és dokumentációs szabályzat](./i18n.md)).
- A komponensek közötti függőségeket közvetlenül relatív útvonalakkal importálja (pl. `import '../Btn/_.js'` vagy `import scrollHide from '../scrollHide/_.js'`); a [dl.js](../../pkg/cli/src/cmd/dl.js) és a `webc add` automatikusan feloldja és továbbítja a közvetett függőségeket.

## 4. A stílusok és ikonok írása (`ui/<Comp>/_.styl`)

- A [Stílus- és zökkenőmentes tervezési szabályzathoz](./styl.md) kell igazodni; elsősorban az `Lg` változótokeneket, valamint a `Btn`/`Badge` osztályneveket kell újrahasznosítani; komponensek közötti `@import` tilos.

## 5. Az önálló bemutató és a dokumentáció írása

- A bemutatóra vonatkozó szabályzatot a [Bemutatási és hibakeresési útmutatóban](./demo.md), a bejegyzésekre és a README-re vonatkozó szabályzatot pedig a [Többnyelvűség és dokumentációs szabályzatban](./i18n.md) találja.

## 6. Tesztelés és vizuális elfogadás

1. Az [ui.component.test.js](../../test/ui.component.test.js) fájlban pótolni kell az új komponensek egységtesztjeit; amennyiben a `ui/` könyvtárban törlés vagy hozzáadás történik, vagy komponensek közötti függőségi változás lép fel, szinkronban frissíteni kell a [site.test.js](../../test/site.test.js), a [dist.test.js](../../test/dist.test.js) és a [cli.test.js](../../test/cli.test.js) fájlokat.
2. Futtassa a `bun test` parancsot az összetevők viselkedésének, a kétszintű build (`dl` -> `pub`), az `add` függőségek telepítésének és a bemutatówebhely összeállításának ellenőrzéséhez.
3. Futtassa a `bun dev <Comp>` és a `bun dev` parancsokat, nyissa meg a `http://127.0.0.1:3000` címet a böngészőben, és ellenőrizze az asztali (`1280x800`) valamint a mobilos (`390x844`) nézetet.

## 7. Ellenőrzés és többnyelvű fordítás

- Az [JS-kódolási szabályzat](../../skill/js.md) és a [stílus- és zökkenőmentes tervezési irányelv](./styl.md) alapján ellenőrizze az ismétlődő kódot és az osztálynév-ütközéseket.
- A kínai nyelvű dokumentáció és szócikkek véglegesítése után futtassa a `bun run tran` parancsot a többi nyelvi változat szinkron generálásához.
