# Bemutatóírás és hibakeresés útmutatója

Minden komponens önálló, zárt előnézettel rendelkezik a `ui/<Comp>/demo/` könyvtár alatt, null háttérfüggvénnyel, így könnyen ellenőrizhető és böngészőalapú automatizált tesztelésre alkalmas.

## 1. Bemutatóírási szabályok (`ui/<Comp>/demo/`)

- A `demo/_.js` belépési fájl egy tiszta `(dom) => unmount` függvényt exportál, amely a leválasztáskor megtisztítja a komponenseket és az esemény-előfizetéseket.
- A bemutató elrendezési stílusait a `demo/_.styl`-ban kell megadni; tiltott a megjelenítési célú távolságok, háttérek vagy keretek visszakerültetése a komponens saját `_.styl` fájljába.
- A `demo/_.styl` fájlban tiltott az `@import '../_.styl'` vagy komponensek közötti `@import` használata; a bemutató komponensét és függőségeit JS `import` utasítással kell betölteni.
- Mintaadatokkal mutasd be a fő állapotokat és a tipikus interakciókat, kerülve az ismétlődő elemeket:
  - A demóban ne ismételd meg a komponensnevet, a hosszú bevezető szöveget vagy a „kínai / angol" nyelvváltó gombot
  - A bemutatóoldal fejlécébe már beépítve van az [I18n](../../ui/I18n/); a `bun dev <Comp>` paranccsal történő egyedi komponens hibakeresésekor a [dev.js](../../pkg/cli/src/cmd/dev.js) automatikusan felszereli a globális nyelvcsere eszközt a jobb felső sarokban
  - A modális felugró ablak komponenseket (pl. [Box](../../ui/Box/)) gombkattintás indítja; ne jelenjenek meg automatikusan a csatoláskor, ne takarják el az egész oldalt

## 2. Helyi hibakeresési parancsok

- A teljes könyvtár bemutatóoldalának előnézetének elindítása:

```sh
bun dev
```

- Egyetlen komponens izolált előnézetének elindítása (HMR és szócikkek forrófrissítése támogatott):

```sh
bun dev Copy
```

- A böngészőben egységesen a `http://127.0.0.1:3000` címet használd (`127.0.0.1`, nem `localhost`).
- Ha a `ui/` alatt komponenskönyvtárat hozol létre vagy törölsz, újra kell indítanod a `bun dev` parancsot, hogy a könyvtárindex gyorsítótára újra beolvassa az összes komponenst.

## 3. Böngészőalapú elfogadási ellenőrzőlista

- Ellenőrizd, hogy a konzol és a hálózati kérések között ne legyen 4xx/5xx hiba vagy szkriptkivétel.
- Asztali (`1280x800`) és mobil (`390x844`) nézetben egyaránt ne jelenjen meg vízszintes görgetősáv.
- A lapfülek, a legördülő menük, a felugró ablak megnyitása és Esc/árnyékolás általi bezárása, a másolás visszajelzése, a keresés és szűrés, valamint a billentyűzetes navigáció mind megfelelően működik.
- A kártyalisták, beviteli mezők, kódblokkok és ikonos gombok széléi legyenek igazítva, a szöveg ne szoruljon össze vagy törődjön sorba.
