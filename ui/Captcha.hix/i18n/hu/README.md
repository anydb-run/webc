# Hix-kéréshez ellenőrző kód beillesztése

A [hix](https://crates.io/crates/hix) Rust-alapú backendje a [hix_captcha](https://crates.io/crates/hix_captcha) segítségével kezeli az ellenőrző kód kéréseit, a feladatok létrehozását és ellenőrzését pedig a [captcha_verify](https://crates.io/crates/captcha_verify) végzi. A frontenden a `webc add Captcha.hix` parancs egyszerre telepíti az ellenőrző kód komponensét és a hálózati függőségeket.

## Helyi bemutató

A Hix-tár `demo` könyvtárában futtassa a `./build.sh` parancsot, majd indítsa el a `PORT=18762 ./target/debug/hix_demo` programot. Az oldal interaktív bemutatója a `POST /captcha` kéréssel szerez valódi feladatokat, és megjeleníti a feladatkép méretét, valamint a WebP-fájl méretét. A pontok kitöltése után a `todo.verify` hívás aktiválódik, amelyet a Rust hajt végre. Hibás válasz esetén új feladat érkezik, a teendők adatai azonban változatlanok maradnak.

Ha csak böngészőben szeretné kipróbálni, nyissa meg a [Captcha](https://webc.site/zh/ui/Captcha) offline bemutatóját.

## Alapértelmezett konfiguráció az egész webhelyen

A `webc add api` parancs futtatása után hívja meg az [init(url)](https://webc.site/zh/ui/api) függvényt. Az `ui/Captcha.hix/default.js` már hozzá van rendelve az ellenőrző kód felugró ablakához. Ez csupán a feladatszerző függvényt konfigurálja, a választ pedig az adapter továbbítja az eredeti RPC-nek.

A hitelesítést igénylő kérések sorba rendeződnek. A felugró ablak és az ellenőrző kód komponensének betöltése csak az aktuális kérés sorra kerülésekor történik, ez idő alatt a `Load` jelzés jelenik meg. A kérés törlése vagy a webhelyről való kijelentkezés után a már érvényét vesztett ellenőrző kód nem kerül felszerelésre.

## Az ellenőrző kód külön bekapcsolása

```js
import http from './ui/net/default.js'
import rpc from './ui/hix/default.js'
import captcha from './ui/Captcha.hix/default.js'
import { $un } from './ui/dom/_.js'

const url = 'https://api.example.com/v1',
  [send, offHttp] = http(url),
  unset = $un([offHttp, rpc(url, send), captcha()])
```

## Egyéni feladatszerzés

Szerkeszd az `ui/Captcha.hix/default.js` fájlt. Az `init(fetchChallenge)` regisztrálja a feladatszerző függvényt, és visszaadja a felmondó függvényt. Az alapértelmezett `load(signal)` függvény `AbortSignal`-t fogad, és `Promise<Uint8Array>`-t ad vissza.

```js
import { fBin } from '../net/_.js'
import { init } from './_.js'

const load = (signal) => fBin('/captcha', { method: 'POST', signal })

export default () => init(load)
```

## Mozgó pontok kiválasztása

Alapértelmezés szerint minden feladat egy-egy körből áll. A komponens közvetlenül a böngészőnek adja át a szerver által visszaadott animált WebP-fájlt, amely sorban mutatja a három jelzőikont. Miután a felhasználó kitöltötte a pontokat, az adapter a feladat azonosítóját és az eredeti képen lévő koordinátákat kódolja válaszként, majd újrapróbálja az aktuális hívást. A feladat cseréjénél az előző animáció és jelzőkép ideiglenes címei felszabadulnak.

## A feladatszerzés és -beküldés eredménye

- A `POST /captcha` választeste a hix bináris feladata. Az adapter ezt `[seed, round_li, width, height]` formátumra dekódolja, és átadja a [Captcha](https://webc.site/zh/ui/Captcha) komponensnek. Sikertelen kérés esetén hiba kerül kiváltásra.
- A `send(answer)` a kódolt választ felhasználva újrapróbálja az eredeti RPC-hívást. Ha ismét ellenőrző kódba ütközik, a feladat bájtkódját adja vissza; az üres bájtköteget az jelzi, hogy új feladatot kell szerezni. A `true` visszatérési értéke azt jelzi, hogy az ellenőrző kód folyamata befejeződött; az eredeti RPC üzleti eredményét vagy hibáját továbbra is az eredeti hívó fél kapja meg.
- Normál vagy folyamatos kérés esetén az első válaszkeret `STATE_CAPTCHA` értékénél automatikusan megnyílik a felugró ablak. Ha már van feladat, azt közvetlenül megjeleníti; csak feladat hiányában vagy frissítésnél kéri le a `POST https://api.example.com/v1/captcha` kérést.
- A kliens külön megismétli az eredeti hívást, és a választ az igénylőtest `extra_li` mezőjébe írja, `EXTRA_CAPTCHA_ANSWER` típussal. A válasz közvetlenül bináris formában kerül felhasználásra, a többi bővítési mező változatlan marad. Hibás válasz esetén ugyanabban a felugró ablakban új feladat jelenik meg. Ha az üzleti kérés előtt előzetes hitelesítés szükséges, hívja meg a `reqCap` vagy a `streamCap` függvényt.
- Több kérés esetén a felugró ablak sorban jelenik meg, és mindegyik saját válaszát küldi be. Az ablak bezárásakor a kapcsolódó kérés `AbortError` hibával ér véget. A webhely váltása előtt hívja meg az `unset()` függvényt a felugró ablak bezárásához, a sorbaállás törléséhez és a konfiguráció felmondásához.
