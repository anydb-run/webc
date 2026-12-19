# Fényáramlásos kiválasztásos hitelesítő kód

A fenti utasítások sorrendjében kattintson egymás után három alakra a mozgó csillagködben. A már megjelölt számok kattintásával visszavonható az adott és az azt követő kattintás; a frissítés gombbal új feladat kérhető.

Futtassa a `webc add Captcha` parancsot az összetevő telepítéséhez, majd hívásfüggvényen keresztül adja meg a feladatot és az ellenőrzés eredményét. Ha [hix](https://crates.io/crates/hix) háttérrendszert használ, közvetlenül futtassa a `webc add Captcha.hix` parancsot; lásd: [Hitelesítő kód integrálása](https://webc.site/zh/ui/Captcha.hix).

## Alapértelmezett integrálás

Miután az [api](https://webc.site/zh/ui/api) segítségével inicializálta az egész webhely kéréseit, a `Captcha.hix/default.js` automatikusan lekéri a feladatot, megnyitja a [Box](https://webc.site/zh/ui/Box) ablakot, majd a válaszzal újrapróbálja az eredeti kérést. Az oldalon többé nem kell felugró ablakot létrehozni vagy beküldési függvényt regisztrálni.

## Önálló integrálás

A feladat lekérése és beküldése egyaránt kötelező; minden hitelesítést külön kell inicializálni.

```js
import { init } from './ui/Captcha/_.js'

const [mount, open] = init(load, submit),
  passed = await open()
```

## A feladat lekérésének és ellenőrzésének visszaértékei

A két hívásfüggvény közvetlenül is visszaadhat tömböt, vagy aszinkron módon is visszaadhatja ugyanezt a tömböt. A konstansokat a `./ui/Captcha/_.js` fájlból kell importálni.

- A `load(signal)` egy feladatot ad vissza: `[seed, round_li, width, height]`. A `seed` a feladat azonosítója, amelyet beküdéskor változatlanul vissza kell adni; a szélességet és a magasságot az eredeti kép pixelei alapján kell megadni.
- A `round_li` minden fordulata `[kind, hint_li, image]` formátumú. A kiválasztandó feladat `kind` értéke `KIND_ICON` (1-es azonosító). A `hint_li` SVG Blob-okat tartalmaz a kattintások sorrendjében, a kattintások száma pedig `hint_li.length`. Az `image` egy animált WebP Blob.
- A `submit(seed, click_li, signal)` a fordulatonként összevont eredeti kép koordinátáit veszi át: `[[x, y], ...]`. Sikeres ellenőrzés esetén `[PASS]` adja vissza. Hibás válasz esetén a `[RETRY]` visszaadása után az összetevő ismét meghívja a `load` függvényt; ha `[RETRY, next]` kerül visszaadásra, közvetlenül a következő feladat jelenik meg. A `next` ugyanabban a formátumban ad vissza értéket, mint a `load`.
- Kérési hiba esetén kivétel kerül kidobásra; a még csatolt összetevő 3 másodperc múlva új feladatot kér. Mindkét hívásfüggvény kap egy `AbortSignal` objektumot, amely a leválás esetén megszakítja az aktuális kérést.

## Csatolás és felugró ablak

- A `mount(dom, onDone?, challenge?)` egy leválási függvényt ad vissza. Sikeres művelet után meghívódik az `onDone()`.
- A `open(signal?, challenge?, dom?)` megnyitja a csatolt felugró ablakot. Sikeres megnyitás esetén `true`-t, bezárás vagy megszakítás esetén `false`-t ad vissza. Megadható egy már meglévő feladat és a felugró ablak célkontenere is.
- Bekapcsoláskor használja a `const unmount = mount(dom, onDone)` kódot, majd az oldal elhagyásakor hívja meg az `unmount()` függvényt.
- Bekapcsolás esetén az alapértelmezett export is használható: `Captcha(dom, load, submit, onDone?, challenge?)`. Itt is a megfelelő helyen kell átadni a feladat lekérésének és beküldésének függvényeit.
- A már dekódolt `challenge` átadásával kihagyható az első feladatkérés.

## Helyi bemutató

A bemutató a webhely `/captcha/` könyvtárából tölti be a statikus fájlokat, és egy Web Workerben futtatja a szerveroldali kóddal közös Rust-kódot. A elrendezés, a részecskék rajzolása, az animált WebP kódolása és a kiválasztásos ellenőrzés mind a böngészőben történik, így nem szükséges integrálni a szolgáltatási interfészeket.

A bekapcsolt és a felugró ablak külön-külön őrzi az aktuális feladatot. A frissítés felcseréli a régi feladatot, hibás válasz vagy lejárat esetén pedig új feladat jön létre. A felugró ablak bezárásakor vagy az összetevő leválásakor a kapcsolódó Worker is leáll.

A bemutató frissítéséhez futtassa a `captcha_verify` könyvtárban a `./wasm.sh` és a `bun tests/wasm.js` parancsot, majd a `npm/` könyvtárban található `captcha_verify.js` és `captcha_verify_bg.wasm` fájlokat másolja át a webhely `public/captcha/` könyvtárába.

Hivatalos integrálás esetén a szerveroldal állítja elő a feladatot és az ellenőrzéshez szükséges választ, a böngésző pedig közvetlenül lejátsza a megkapott animációt. Az összetevő csak a feladat képének területének megfelelően számítja át az eredeti kép koordinátáit; a méretezés vagy a sortörés esetén a súgósáv nem kerül bele a kattintási pozíciókba.
