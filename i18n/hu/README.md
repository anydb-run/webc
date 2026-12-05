# webc

Web és Lynx platformokon működő, keret nélküli, függvényes komponens- és build-eszközlánc.

Minden komponens saját könyvtárában tartalmazza a forráskódot, a stílusokat, a többnyelvű szövegeket és az előnézeti belépési pontot; a build-fázis nulla npm-függőséggel rendelkező, közvetlenül letölthető és módosítható, illetve online URL-vel `import`-álható natív ESM kimenetet generál.

Az [oxc-parser](https://www.npmjs.com/package/oxc-parser) alapú fordítási idejű átirattal a `$i18n` hívások pozíciós index szerinti nyelvi csomag-olvasásokra alakulnak, így a nyelv váltásakor a felület szövegei helyben frissülnek, oldal újratöltése nélkül.

Fejlesztési fázisban komponensenként, igény szerint töltődnek be a szövegek, és forró frissítést támogatnak; az önálló kiadási csomagok komponensenként töltik be a megfelelő nyelvet; a teljes oldal buildje nyelvenként összecsomagolja a tartalom-hash fájlba, opcionálisan felküldhető objektumtárhelyre vagy írható helyi mappába.

## Telepítés

Globális parancssori eszköz telepítése (először a [Bun](https://bun.sh/) telepítése szükséges):

```sh
bun i -g @webc.site/cli
```

## Használat

Komponens létrehozása, bemutató-webhely előnézetének indítása, két lépéses önálló komponens-csomag buildelése és letöltése a fogyasztó projektbe:

```sh
# Új komponens vázletének készítése
webc new Alert

# Az összes komponenst bemutató webhely előnézetének indítása
webc dev

# Egyszeri komponens izolált hibakeresésének indítása (opcionálisan Lynx hibakereső áram megnyitása)
webc dev Copy --lynx

# 1. lépés: Olvasóbarát, nulla npm-függőségű letölthető komponens buildelése a dist/dl mappába
webc dl

# 2. lépés: A dist/dl alapján online URL-hivatkozással és npm-kiadással rendelkező kétrétegű csomag buildelése a dist/pub mappába
webc pub

# Komponens és függőségek nulla npm-mel való letöltése CDN-ről vagy helyi mappából a src/ui mappába (a package.json módosítása nélkül)
webc add Copy Toast -o src/ui

# Teljes oldal produkciós erőforrásainak és tartalom-hash nyelvi csomagjainak buildelése
webc build --target all
```

A második lépés kimenetét közvetlenül online URL-vel importálhatod böngészőben vagy elülső réteg kódban is:

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
```

## Csomagszerkezet

- [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli): Parancssori eszköz, amely egységesíti a vázletkészítést, hibakeresést, fordítást, két lépéses buildet, nulla npm letöltést és az egész oldal buildelését
- [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile): `$i18n` absztrakt szintaktikus fa fordító, import-függőség-szkenner és `.nt` nyelvi csomag fordító-ellenőrző
- [@webc.site/i18n](https://www.npmjs.com/package/@webc.site/i18n): Többnyelvű állapotkezelés, globális, példányok közti busz, fülok közti közvetítés és két oldali runtime töltő
- [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild): Web és [Lynx](https://lynxjs.org/) build-konfigurációt egységesítő [Rsbuild](https://rsbuild.dev/) bővítmény és bemutató-webhely köztesréteg
- [@webc.site/web](https://www.npmjs.com/package/@webc.site/web): Böngésző natív csomópont-műveletek, stílusinjekció, eseménycsatolás, vágólap és virtuális görgetősáv primitívek
- [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx): Lynx Element PAPI alapú, két platformon egyező csomópont-primitívek és fő-háttér szálak közti híd
- [@webc.site/rx](https://www.npmjs.com/package/@webc.site/rx): Minimális, tisztán függvényes reaktív érték-konténer és levezetett előfizetés primitívek

## Komponenskönyvtár

Minden komponens a `ui/<komponensnév>/` alatt található, és magában foglalja az összes futtási idejű és dokumentációs erőforrást:

- `_.js`: A komponens fő belépési pontja, exportálja a rögzítő függvényt: `(dom, ...args) => unmount`
- `_.styl`: [Stylus](https://stylus-lang.com/) stílusok, a komponens gyökérelem-scope-án belül írva, komponensek közötti `@import` nélkül
- `i18n/<nyelv>/_.nt`: Egyrétegű, lapos kulcs-érték szövegek, [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) sabloninterpolációval
- `i18n/<nyelv>/README.md`: Komponens dokumentáció, az első sor címét a bemutató-webhely index-ben összefoglalásként használja
- `demo/`: Önálló előnézeti belépési pont, az önálló letölthető csomag buildelésekor automatikusan figyelmen kívül hagyva

## Beépített komponensek

- [Box](https://atomgit.com/anydb/webc/tree/main/ui/Box): Címkés, több soros leírással rendelkező konténerkártya
- [Copy](https://atomgit.com/anydb/webc/tree/main/ui/Copy): Egy kattintásos másolás gomb, állapotszöveggel és automatikus visszaállítással
- [I18n](https://atomgit.com/anydb/webc/tree/main/ui/I18n): Lenyíló nyelvállító
- [Scroll](https://atomgit.com/anydb/webc/tree/main/ui/Scroll): Platformok közti egyedi lebegő görgetősáv-konténer
- [Tab](https://atomgit.com/anydb/webc/tree/main/ui/Tab): Állapotváltó fülpánt
- [Toast](https://atomgit.com/anydb/webc/tree/main/ui/Toast): Felsőn megjelenő könnyű értesítés, automatikus bezárásra, soros helycserére és az Esc lenyomásával való kilépésre

## Fordítási konfiguráció

A `webc tran` végrehajtásakor vagy a build-parancsba adott `--tran` kapcsolóval a [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) fordítja a `.nt` szövegeket és dokumentumokat.

A tartórepo gyökérkönyvtárában lévő `i18n.nt` mintapélda:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: A fordítandó könyvtárak wildcard-keresője
- `from`: Forrásnyelv kóda
- `to`: Célnyelv kódlistája; elhagyásakor az eszköz beépített összes célnyelvre fordít

Az egyes alcsomagok interfészleírása és a parancssori eszköz teljes paramétersorozata a [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli) dokumentációjában található.
