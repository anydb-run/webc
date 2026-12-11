# Bemutatóírás és hibakeresési útmutató

Minden komponens a `ui/<Comp>/demo/` könyvtár alatt önálló, teljesen integrált előnézettel rendelkezik, háttérrendszeri előlapi kapcsolatok nélkül és több nyelvre adaptálható, ami megkönnyíti az önálló hibakeresést és a böngészőalapú automatizált elfogadást.

## 1. Bemutatóírási szabályzat (`ui/<Comp>/demo/`)

- A belépési fájl, a `demo/_.js` egy tiszta függvényt exportál: `(dom) => unmount`. Az eltávolításkor a `$un([...], () => $rm(dom, wrap))` segítségével törölni kell a komponens, az `i18n`-feliratkozások és a DOM-csomópontok erőforrásait.
- A bemutató szövegét a `demo/i18n/zh/_.nt` fájlban kell megírni, és a `$i18n` segítségével helyben frissíteni (a természetes nyelvű sztringek kemény kódolása tilos, és akkor sem használható át a komponens saját `_.nt` fájlja, ha nincs jelen a `demo/i18n/` könyvtár).
- A közös konténerek elrendezésénél elsősorban az [ui/_demo](../../ui/_demo/_.js) komponenseit kell újrahasznosítani (például a `DemoRow`, a `DemoCol` és a `DemoMsg` komponenseket); a komponensbemutatóhoz tartozó egyedi stílusokat a `demo/_.styl` fájlban kell megírni. A megjelenítési célokat szolgáló távolságokat, háttérelemeket vagy kereteket tilos visszahelyezni a komponens saját `_.styl` fájljába.
- A `demo/_.styl` fájlban tilos `@import '../_.styl'` vagy komponensek közötti `@import` használatát; a bemutatandó komponens és a hozzá tartozó függő komponensek JS `import` segítségével kerüljenek bevitelre.
- Mintaadatokkal mutassa be a fő állapotokat és a tipikus interakciókat, kerülve a ismétlődő, fölösleges elemeket:
  - A bemutatóban ne ismételd a komponens nevét, a hosszú bemutatásokat vagy a «kínai / angol» nyelvcsere-gombot
  - A bemutatóoldal felső sávjában már integrálva van az [I18n](../../ui/I18n/); ha egyedi komponens hibakereséséhez a `bun dev <Comp>` parancsot használjuk, a [dev.js](../../pkg/cli/src/cmd/dev.js) automatikusan felszereli a jobb felső sarokban a globális nyelvcsere eszközt
  - A modális felugró ablakos komponenseket (például a [Box](../../ui/Box/)) gombkattintással kell aktiválni; telepítéskor ne jelenjenek meg automatikusan, ne takarják el az egész oldalt

## 2. Helyi hibakeresési parancsok

- A teljes könyvtár bemutatóoldalának elindítása (új vagy módosított `ui/` komponensek és szójegyek esetén az index automatikusan újjáépül, a frissítés forró):

```sh
bun dev
```

- Egyedi komponens izolált előnézetének elindítása (HMR-t és a szójegyek forró frissítését támogatja):

```sh
bun dev Copy
```

- A böngészőben egységesen a `http://127.0.0.1:3000` címet kell használni (a `localhost` helyett `127.0.0.1`).

## 3. Böngészőalapú elfogadási ellenőrzőlista

- Ellenőrizni kell, hogy a konzolon és a hálózati kérések között ne legyen 4xx/5xx hiba vagy szkriptkivétel.
- Asztali (`1280x800`) és mobil (`390x844`) nézeten egyaránt ne jelenjen meg vízszintes görgetősáv vagy tartalomkiszorulás.
- A különböző nyelvek (például kínai / angol / japán / arab RTL) közötti váltáskor a bemutató címe, a gombok és az állapotleírások helyben, szinkronizáltan frissüljenek.
- A lapok, a legördülő választások, a felugró ablakok megnyitása és az Esc/árnyékoló általi bezárás, a másolási visszajelzés, a keresés és szűrés, valamint a billentyűzetes navigáció mind megfelelően működjenek.
- A kártyalisták, a beviteli mezők, a kódblokkok és az ikonos gombok szélei igazodjanak; a szöveg ne présődjön össze, és ne kerüljön sorváltásra.
