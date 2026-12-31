# Bemutatóírás és hibakeresési útmutató

Minden komponens a `ui/<Comp>/demo/` könyvtár alatt önálló, teljesen integrált előnézettel rendelkezik, így nincs szükség háttérrendszeri előlapi kapcsolatra, és több nyelvhez is adaptálható, ami megkönnyíti az önálló hibakeresést és a böngészőalapú elfogadási teszteket.

## 1. Bemutatóírási szabályzat (`ui/<Comp>/demo/`)

- A belépési fájl, a `demo/_.js` egy tiszta függvényt exportál: `(dom) => unmount`. Az eltávolításkor a `$unRoot(wrap, [...])` segítségével törölni kell a komponenshez tartozó elemeket, az `i18n`-feliratkozásokat és a DOM-csomópontokat.
- A bemutató szövegét a `demo/i18n/zh/_.nt` fájlban kell megírni, és a `$i18n` segítségével helyben frissíteni. Tilos természetes nyelvű sztringeket hardcode-ként beírni; továbbá a `demo/i18n/` mappák hiányában a komponens saját `_.nt` fájlja sem használható át más kontextusban.
- A közös konténerek elrendezésénél elsősorban az [ui/_demo](../../../ui/_demo/_.js) komponenseit (például `DemoRow`, `DemoCol`, `DemoMsg`) kell újrahasznosítani. A komponensbemutatóhoz tartozó egyedi stílusokat a `demo/_.styl` fájlban kell megírni; a megjelenítési célokat szolgáló távolságokat, háttérelemeket vagy kereteket tilos visszafelé beépíteni a komponens saját `_.styl` fájljába.
- Tilos a `demo/_.styl` fájlban `@import '../_.styl'` vagy komponensek közötti `@import` használatát; a bemutatandó komponens és a hozzá tartozó függő komponenseket JS `import` segítségével kell betölteni.
- A fő állapotokat és a tipikus interakciókat szimulált adatokkal kell bemutatni, a ismétlődő, fölösleges elemek elkerülésével:
  - A bemutatóban tilos újra megírni a komponens nevét, hosszú bemutatásokat, illetve „Kínai / English" nyelvcsere-gombot elhelyezni.
  - A webhely felső sávjában már integrálva van az [I18n](../../../ui/I18n/); ha egyedi komponens hibakereséséhez a `bun dev <Comp>` parancsot használjuk, a [dev.js](../../../pkg/cli/src/cmd/dev.js) automatikusan felszereli a jobb felső sarokban a globális nyelvcsere-vezérlőt.
  - A modális felugró ablakokat (például a [Box](../../../ui/Box/)) gombkattintással kell aktiválni; telepítéskor nem jelenhetnek meg automatikusan, és nem takarhatják el az egész oldalt.

## 2. Helyi hibakeresési parancsok

- A teljes könyvtár bemutatóoldalának elindítása (új vagy módosított `ui/` komponensek és szövegelemek esetén az index automatikusan újjáépül, a frissítések pedig forróan érvényesülnek):

```sh
bun dev
```

- Egyedi komponens izolált előnézetének elindítása (HMR-t és szövegelemek forró frissítését támogatja):

```sh
bun dev Copy
```

- A böngészőben egységesen a `http://127.0.0.1:3000` címet kell használni (a `localhost` helyett `127.0.0.1`).

## 3. Böngészőalapú elfogadási ellenőrzőlista

- Ellenőrizni kell, hogy a konzolon és a hálózati kérések között ne legyen 4xx/5xx hiba vagy szkriptkivétel.
- Asztali (`1280x800`) és mobil (`390x844`) nézeten egyaránt nem jelenhet meg vízszintes görgetősáv vagy tartalomkiszorulás.
- A különböző nyelvek (például Kínai / Angol / Japán / arab RTL) közötti váltáskor a bemutató címe, a gombok és az állapotleírások helyben, szinkronizáltan frissüljenek.
- A lapfülek, a legördülő választások, a felugró ablakok megnyitása és Esc/árnyékoló általi bezárása, a másolási visszajelzés, a keresés és szűrés, valamint a billentyűzetes navigáció mind megfelelően működjenek.
- A kártyalisták, a beviteli mezők, a kódablakok és az ikonos gombok élei legyenek igazítva, a szöveg pedig ne szoruljon össze vagy törődjön át.
