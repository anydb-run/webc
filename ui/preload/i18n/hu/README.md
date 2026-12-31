# A preload modul előbetöltése

`preload(loader)` a `[load, peek]` értéket adja vissza. A betöltés csak az első `load()` meghívásakor indul el, és az ugyanahhoz a modulhoz érkező egyidejű meghívások ugyanazt a Promise-t használják. Sikertelenség esetén a következő meghívás újra betölti. A `peek()` szinkron módon adja vissza a már betöltött modult, ha pedig a betöltés még nem fejeződött be, `undefined` értéket ad vissza.

`onIntent(button, load)` előbetöltést indít, amikor a kurzor belép az elemre, az elemet megnyomják, vagy billentyűzettel éri el, és visszaadja a figyelő eltávolítására szolgáló függvényt. Ajánlott csak a modult előbetölteni, az üzleti adatokat pedig csak a felhasználó kattintása után lekérdezni; a várakozás és az újrapróbálkozás megjelenítéséhez használjon `lazyView` vagy `lazyDialog` komponenst.

## Paraméterek és exportálás

- `loadCached(loader)` egy betöltési függvényt ad vissza. Az első és az egyidejű hívások ugyanazt a Promise-t osztják meg; sikeres betöltés esetén szinkron módon adja vissza a gyorsítótárazott értéket, sikertelenség esetén pedig újra megpróbálható. Alkalmas olyan esetekre, amikor a már betöltött komponenseket szinkronosan kell csatolni.
- `loadOnce(loader)` kizárólag a betöltési függvényt adja vissza, ezért olyan gombokhoz és pop-up ablakokhoz alkalmas, amelyeknél nem szükséges szinkron módon elolvasni az eredményt. Az egyidejű meghívások ugyanazt a Promise-t használják, és sikertelenség esetén újra megpróbálható.
- `preload(loader)`: a `loader()` Promise-et vagy egy várható modulimport eredményét adja vissza. A `load()` a megosztott betöltési Promise-t adja vissza; betöltési hiba esetén törli a gyorsítótárat, hogy a következő újrapróbálkozás új betöltést indítson, míg a `peek()` a már betöltött modult adja vissza.
- `onIntent(el, load)`: figyeli az `el` elem `pointerenter`, `pointerdown` és `focus` eseményeit, és meghívja a `load()` függvényt; visszaadja a figyelő eltávolítására szolgáló függvényt. Az esemény kiváltásakor a betöltési hibákat figyelmen kívül hagyja, a hivatalos betöltés során azonban továbbra is meghívható a `load()`, és kezelhetők a hibák.
