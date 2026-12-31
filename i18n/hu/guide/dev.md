# Komponens-fejlesztési folyamat

Negyetszintű újrahasznosítható komponensarchitektúra és fejlesztési zárt ciklus.

## 1. Rétegezés és közös kód újrahasznosítása

- Platform-primerek rétege [pkg/](../../../pkg/): fordító, futási idejű primerek és build-eszközök tárolása; nem tartalmaz vizuális témát vagy üzleti logikát
- Tisztán JS eszközi réteg (`ui/<name>/`, kis kamelbetűs elnevezés, pl. [dom](../../../ui/dom/), [key](../../../ui/key/), [lazyMount](../../../ui/lazyMount/), [link](../../../ui/link/), [outTap](../../../ui/outTap/), [router](../../../ui/router/), [rx](../../../ui/rx/), [scrollHide](../../../ui/scrollHide/), [scrollSpy](../../../ui/scrollSpy/), [store](../../../ui/store/)): komponensek közti közös, tisztán JS viselkedési és eszközi logika tárolása; nem tartalmaz `_.styl`-t és `demo/`-t, elsőrendű modulként részt vehet a `webc add`-ban és a CDN egyetlen fájl importban; a bemutatóoldalon célja szerint a „tisztákript" vagy „kérések és útválasztás" stb. kategóriákba sorolva
- Alap stíluskomponens réteg (`style` típus, nagy kamelbetűs elnevezés): pl. [Lg](../../../ui/Lg/) (tervezési tokenek és üveghatás), [Bg](../../../ui/Bg/) (varratlan vásznháttér), [Btn](../../../ui/Btn/) (egyetlen gombrendszer), [Badge](../../../ui/Badge/), [DocGrid](../../../ui/DocGrid/), [Load](../../../ui/Load/); a `_.js` nem tartalmaz JS exportot, kizárólag a saját `_.styl` és az alap stíluskomponensek mellékhatásos importját végzi
- Interakciós és tartalmi komponens réteg (`ui` típus, nagy kamelbetűs elnevezés): újrahasznosítja az alap stíluskomponenseket és a tisztán JS eszközi modulokat, tisztán funkcionális mount interfészt exportál, és lecsatoló kézet vagy kontrollkészletet ad vissza (több kézes tuple esetén az `unmount` kerül utolsó helyre, 4 vagy több elemben nevett objektum visszaadása)
- Bemutatóoldal összeszerelő réteg [site/](../../../site/): oldalbeállítás [site.nt](../../../site/site.nt), Pug váz és belépési script megőrzése; az általános interakció, primerek és tipográfia teljes egészében az `ui/` vagy `pkg/` alá kerül
- Közös demo tipográfia [ui/_demo/](../../../ui/_demo/): a `_` prefixű könyvtár a komponensek `demo/` mappájának újrahasznosítható mintaadat-generáló függvényeihez és közös elrendezési stílusaihoz (pl. `.DemoRow`, `.DemoCol`, `.DemoMsg`) szolgál; a fordítási és szétosztási folyamat automatikusan kihagyja az aláhúzás-prefixű könyvtárat

## 2. Vázlet és könyvtárszerkezet tervezése

- Új komponens létrehozása előtt tekintse meg a [ui/](../../../ui/) meglévő komponenseit és a [Komponens gyorskeresőt](../../../skill/ls.md); az újrahasznosítható alapképességeket először újrahasznosítsa vagy bővítse.
- A vázlet automatikusan frissíti a [komponenscsoportokat](../../../site/compGroup.js). A kis kamelbetűs eszközök a `cat_js`-ba, a nagy kamelbetűs komponensek a `cat_ui`-ba kerülnek, de a `--cat` kapcsolóval meglévő csoport is megadható. A repository gyökérkönyvtárában a `bun new motionCurve` parancs futtatásával kis kamelbetűs tiszta szkript komponens hozható létre. A vázlet csak a `_.js`-t és az `i18n/zh/README.md`-t generálja. Cserélje ki a minta függvényt, és külön-külön ellenőrizze az független importot és a tényleges hívó oldalt. Lásd még: [ease](../../../ui/ease/) és [textSegment](../../../ui/textSegment/).
- Stílussal és demóval rendelkező komponenseknél nagy kamelbetűs elnevezést használjon; a teljes könyvtárszerkezet létrehozásához futtassa az alábbi parancsot.

```sh
bun new Alert
```

- Könyvtárszerkezet konvenciók:
  - `ui/<Comp>/_.js`: komponens fő belépési pont
  - `ui/<Comp>/_.styl`: komponens stílusok
  - `ui/<Comp>/demo/`: független előnézeti belépési pont és a `demo/i18n/zh/_.nt` demo szójegyzék (`dl`/`pub` és `add` automatikusan kihagyva)
  - `ui/<Comp>/i18n/zh/_.nt`: komponens kínai szójegyzéke (kizárólag a komponens önmagában használt szövegek)
  - `ui/<Comp>/i18n/zh/README.md`: komponens kínai útmutatója
  - `ui/<Comp>/svg/`: komponens saját SVG ikonjai (szükség szerint létrehozva)

## 3. Komponenslogika írás (`ui/<Comp>/_.js`)

- Fejlesztés előtt olvassa el a [JS kódkonvenciókat](../../../skill/js.md) (tisztán függvények `class` nélkül, nyílfüggvények, összevont `const` nyilatkozatok, listaelemek `_li`-val végződő változókkal, angol nyelvű kommentek).
- Elemek, lekérdezések és takarítás – a primereket egységesen a [dom](../../../ui/dom/) (`../dom/_.js`) modulból importáljuk:
  - Konténerek és címkék: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Műveletek és lekérdezések: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Események és lecsatolás: `$on`, `$esc`, `$root`, `$un` (több lecsatoló függvény aggregálása idempotens takarítással), `$unPush` (kizárólag függvény típusú opcionális lecsatolók gyűjtése)
- A `document.createElement` közvetlen meghívása tilos; dinamikus lista gyerekelemek takarításánál vagy cseréjénél a `$rm`-t vagy a `$clear`-t használja, ne támaszkodjon a `.textContent = ''`-ra, így a böngésző és a headless tesztkörnyezet viselkedése megegyezik.
- Komponensek közvetlenül üzleti kéréseket nem küldhetnek. Kötelező interfészeket pozíció szerint adjon át az `init(load, submit)`-nek, az opcionális funkció callbackjeit egyben, pozíció szerint adja át a `setXxx(a, b, c)`-nek, és csoportként regisztrálja vagy jelöltöli. A demo helyi adatot biztosít; az éles site maga injektálja a kérés callbackjeit. Teljes példa: [Komponens-fejlesztési útmutató](../../../skill/webc.md).
- A külső listákat vagy címkéket fogadó komponenseknek támogatniuk kell a `(lang) => ...` betöltőt vagy alternatívként helyi frissítési kezeletet, például az `init(title, item_li)` stb. nyújtását; az önálló állapot a `setActive` által frissül. Így nyelvkapcsoláskor frissítés nélkül szinkronban marad a tartalom, és megőrződik a felhasználói interakció állapota (részletek a [Többnyelvűség és dokumentációs szabvány](./i18n.md) dokumentumban).
- A komponensek közti függőségeket közvetlenül relatív útvonallal importáljuk (pl. `import '../Btn/_.js'` vagy `import scrollHide from '../scrollHide/_.js'`); a [dl.js](../../../pkg/cli/src/cmd/dl.js) és a `webc add` automatikusan feloldja az átterjesztett függőségeket.

## 4. Stílusok és ikonok készítése (`ui/<Comp>/_.styl`)

- Kövessük a [Stílus- és varratmentes tervezési szabvány](./styl.md) előírásait; a `Lg` változótokenek és a `Btn`/`Badge` osztálynevek újrafelhasználása elsődleges, a komponensek közti `@import` tilos.

## 5. Önálló demó és dokumentáció készítése

- A demó szabványáról lásd a [Demó és hibakeresési útmutató](./demo.md) dokumentumot, a szójegyek és a README szabványáról pedig a [Többnyelvűség és dokumentációs szabvány](./i18n.md) lapot.

## 6. Tesztelés és vizuális elfogadás

1. A [ui.component.test.js](../../../test/ui.component.test.js) fájlba tegyük be az új komponens egységtesztjeit; ha az `ui/` könyvtárban hozzáadást vagy törlést végzünk, vagy a komponensek közti függőség változik, szinkronban frissítsük a [site.test.js](../../../test/site.test.js), a [dist.test.js](../../../test/dist.test.js) és a [cli.test.js](../../../test/cli.test.js) fájlokat is.
2. Futtassuk a `bun test` parancsot a komponensek viselkedésének, a kétlépcsős build (`dl` -> `pub`), az `add` függőségtelepítés és a bemutató webhely buildjének ellenőrzésére.
3. Végezzük el a `bun dev <Comp>` és a `bun dev` parancsokat, nyissuk meg a `http://127.0.0.1:3000` címet böngészőben, és ellenőrizzük az asztali nézetet (`1280x800`) és a mobil nézetet (`390x844`).

## 7. Visszaellenőrzés és többnyelvű fordítás

- Ellenőrizzük a kódbeli ismétlődéseket és az osztálynév-ütközéseket a [JS kódszabvány](../../../skill/js.md) és a [Stílus- és varratmentes tervezési szabvány](./styl.md) tükrében.
- Miután megerősítjük a kínai dokumentumok és szójegyek végleges formáját, futtassuk a `bun run tran` parancsot a többi nyelvű változatok szinkron generálásához.
