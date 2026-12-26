---
publish: false
---

# A repülős captcha bináris interfésze

A WebC gyökérkönyvtárában futtassa a `bun run captcha` parancsot a helyi Bun-szerver indításához. A bemutató ugyanazt a Wasm-modult használja, mint a szerver.

```js
const [mount, open] = captcha('/captcha')
const drop = mount(dom, onDone)
```

- Feladatkérés: POST-kérés indul a `/captcha` útvonalra. A válaszban sorrendben: 16 bájtos feladatszám, 2 bájtos SVG-hossz, SVG és 4333 bájtos játékadat. A játékadat 8 bájtos mozgásmagból, 5 bájtos kezdeti tájolásból és 4320 bájtos, összefonott részecskeadathoz áll. Minden UFO 288 részecskéből áll, és minden részecskét három bájt kódol: háromdimenziós helyzet és fényerő. A szerver a jegyben tárolt mag alapján visszajátsza a közlekedést, a folyamatos találatokat és a teleportálást; az ügyfélnek nem kell pozíciót vagy szállítás-eseményt beküldenie.
- Az ellenőrzéshez a feladatszámot, a 2 bájtos operandust, a 4 bájtos pályaleírást, a keretenkénti műveleteket és a pályát POST-kérésben továbbítjuk a `/captcha/verify` útvonalra. Rögzített 20 lépés/mp, maximum 500 lépés és 63 pályapont. 22 bájtos fejléc, a műveletekkel és pályával együtt; az egész csomag legfeljebb 837 bájt. Az ügyfél tömörítetlen bináris kérés törzset küld, amelyhez `Content-Length` mező szükséges. Minden művelet legfelső biti a lövést jelzi, a többi 7 bit a csúszka helyzetét.
- A többbájtos egész számok kis-vegyes sorrendűek, az üzenettípus `application/octet-stream`. A válasz gzip-tömörítéssel is elérhető. Sikeres ellenőrzésnél 204, sikertelennél 422 státuszjelzés; mindkét esetben nincs választest. Az ügyfél csak újrapróbálkozás kattintása után tölt új feladatot. Minden jegyet egyszer ellenőrzünk.
- A Bun-szolgáltatás a `maxRequestBodySize` értékét 837-re állítja. Az ellenőrzési útvonal elutasítja a hiányzó tartalomhosszúsággal érkezett kérést (411), a túlméretes kérést (413) és a tartalombenkódolással érkezőt (415). A Wasm a visszajátszás előtt ellenőrzi a lépésszámot, az időtartamot és az összhosszt.
- A szerver az `onTrace` opcionális visszahíváson keresztül olvashatja ki a `{ id, commands, trace, passed }` objektumot. A bemutató a jegyeket a folyamat belső tárolójában őrzi, és nem kapcsolja őket az üzleti munkamenethez.
