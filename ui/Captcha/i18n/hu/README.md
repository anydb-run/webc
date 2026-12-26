# Nebuláns repülési CAPTCHA

Nézze a fehér alapon lévő kártyán a narancssárga dinamikus jelmagyarázatot, húzza az alábbi harci repülőgépet a megfelelő mintázatú űrlemesre, és tartsa nyomva a tüzelést. 300 millisépercnyi folyamatos találat ugyanarra az űrlemesre egy-egy mezőt von le az életerő-sávból. Elengedésnél, elmozduláskor vagy célmegváltáskor a még nem levont sáv-rész visszaugrik. A második levonáskor az űrlemez véletlenszerűen kiválasztott másik négy űrlemez közül az egyikével cserezi meg a pozícióját. Kövesse a világos szegélyt, és célozza újra az eredeti mintázatra – négy levont mező után megsemmísíthető. Jármér 25 másodperc. A visszaszámlálósáv zöldből sárgára, az utolsó 5 másodpercben pirosra vált, enyhén villogva. Rossz cél megsemmisítése, sikertelen ellenőrzés vagy határidő-múlás esetén a fehér alapon lévő kártya „Ellenőrzés sikertelen" feliratot jelenít meg. Csak a „Kattints ide új kórra" gombra kattintva kérhető új feladat.

- Érintőképernyőn két ujjal egyszerre lehet célba venni és tüzelni. Asztali felületen egérrel húzható a harci repülőgép, az F billentyű vagy a tüzelőgomb nyomva tartásával lövethető.
- Ha a feladat letöltése, a jelmagyarázat dekódolása vagy a beküldés várakozása 8 másodpercet meghaladja, a jelenlegi művelet megszakít. Új feladatot csak az „Újra" gombra kattintva lehet kérni. A már beküldött műveletek nem küldődnek újra automatikusan.
- Fókuszcserékor leáll a mintavételezés és a rajzolás. Amíg az ablak aktiválását várja, indító gomb jelenik meg; a fókuszvisszaállítás után automatikusan folytatódik. A visszaszámlálás továbbfut; ha már lejárt a határidő, a visszataláláskor az újrakísérlet-oldalon maradsz.
- A narancssárga nyíl a kétdimenziós SVG jelmagyarázatot jelzi. Az űrlemez belső háromdimenziós részecskemintázata véletlen szögből indulva egy teljes fordulatot végez a függőleges tengely körül, ciklikusan mutatva. A játékot a [Captcha3d](../Captcha3d) rendereli; a nyelvváltáskor az aktuális feladat, a célzási pozíció és a haladás megmarad.

## Beépítés

```js
const [mount, open] = init(load, submit)
const unmount = mount(dom, onDone)
const passed = await open(signal)
```

- A `load(signal)` a(z) `[id, hint, field]` értéket adja vissza. A feladat azonosító 16 bájtos, a jelmagyarázat SVG Blob, a játékadatok pedig Uint8Array.
- A `submit(id, commands, trace, signal)` `[PASS]`-t vagy `[RETRY]`-t ad vissza. A sikertelen válasz nem tartalmaz új feladatot. A hálózati kivételek közvetlenül dobódnak.
- A `commands` 50 ms-onként egy bájtot tartalmaz. A nyomvonal `[bemeneti típus, eltelt idő (ms), mintavételi pont]` formátumú; minden pont tartalmazza a beküldéstől eltelt millimásodpercet, a vászonhoz viszonyított x- és y-koordinátát, valamint a töréspont-jelölést. A teljes oldal mutatóját csak az aktuális feladat aktív ideje alatt rögzítjük, legfeljebb 63 pontot. Mozgásesemény hiányában a pontlista üres.
- A `unmount()` hívása során felszabadítjuk a figyelőket, az animációkat, a jelmagyarázat URL-jét és a befejezetlen kéréseket. Az ablak bezárásakor `false`-t, sikeres átjutásnál `true`-t ad vissza.

A helyi bemutató a Worker-ben hívja meg a Wasmot, így a működés kipróbálására alkalmas. Szerveroldali ellenőrzéshez a [Captcha.api](../Captcha.api) használata szükséges.
