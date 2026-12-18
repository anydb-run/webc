# Többrondas bináris kattintós captcha

Az `@i18n.site/icode` bináris kódolási protokollon alapuló kattintásos hitelesítő komponens; beépített `POST /captcha` kihíváslekérés, helyszíni sikertelenségi frissítés, többnyelvű valós idejű nyelvváltás és FIFO sorrendű, egymás után megjelenő ablak-sorozat; kompatibilis a `hix` keretrendszer szerveroldali hitelesítő középszoftverével és az `reqCap` aktív hitelesítéssel.

- Bekötés: a `Captcha(dom, onSubmit, opt_li?)` visszatéríti az eltávolító függvényt. A `POST` kéréssel a `CAP_PATH` (alapértelmezés: `/captcha`) elérési úton lekérhető a `Challenge` képkocka; a kattintás befejezése után a `(Seed, Vec<(u16, u16)>)` kódolásával meghívásra kerül az `onSubmit(frame, signal)`: `Uint8Array` visszatérése esetén helyszíni kihívás-frissítés, `false` visszatérése esetén új kihívás-lekérés, `true` vagy `undefined` visszatérése esetén befejezett állapotba lépés és `CAP_DONE` kiváltása
- Felugró ablak: a `captchaOpen(onSubmit, opt_li?)` üveghatású felugró ablakban futtatja a hitelesítőt, és áteszi az `onSubmit`-et; befejezéskor `true`-t ad vissza, az ablak bezárásakor vagy külső `CAP_SIGNAL` által történő megszakításkor `undefined`-et ad vissza
- Integráció: a `captchaSolver(opt_li?)` visszatéríti a `[handler, abort]` FIFO sorrendű, egymás után megjelenő ablakkezelőt; a `captchaSolve` az alapértelmezett példány, közvetlenül átadható: `netConf([[NET_ON_CAPTCHA, captchaSolve]])`. Több hitelesítő kérés egyidejű kiváltásakor az ablakok első beérkezési sorrendben jelennek meg; ha a sorban várakozó hívást `AbortSignal` megszakítja, a folyamat azonnal kilép anélkül, hogy a jelenlegi ablakot megzavarná; a jelenlegi hívás megszakítása vagy az ablak bezárása esetén a következő várakozó elemre vált
- Kódolás-dekódolás: a `js/codec.js` újrahasznosítja az `@i18n.site/icode` által exportált `challengeDecode` és `clickEncode` függvényeket; a koordináták közvetlenül számok tömbjeként kerülnek átadásra

## Opciókonstansok (`[[kulcs, érték], ...]`)

- `CAP_PATH`: a kihívásképkocka lekéréséhez használt `POST` elérési út vagy cím, alapértelmezés szerint `/captcha`
- `CAP_CHALLENGE`: opcionális, előre betöltött bináris kihívásképkocka `Uint8Array` formájában; dekódolási hiba esetén automatikusan visszatér a `CAP_PATH` használatához
- `CAP_DOM`: opcionális, a felugró ablak bekötéséhez használt tartályelem
- `CAP_SIGNAL`: opcionális `AbortSignal`; megszakításkor bezárja a felugró ablakot és lemondja a folyamatban lévő kéréseket
- `CAP_DONE`: opcionális befejezési visszahívás; a sikeres állapot megjelenítésének befejezése után kerül kiváltásra
- `SOLVER_FN` / `SOLVER_ABORT`: a `captchaSolver()` által visszaadott tuple indexeinek konstansai
