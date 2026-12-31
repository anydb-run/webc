# Szavas és grafémás alapú szegmensezés

A tipográfia és a karakterenkénti animáció közös szegmensezési szabályokat használ, megőrizve az eredeti szöveg szóközeit, írásjeleit és pozícióit. Az összevonva írt szövegek szavas megjelenítéshez illenek, a kombinált hangjelzések és az emoji-jeles szövegek grafémás megjelenítéshez.

```js
import { word, grapheme } from '../textSegment/_.js'

const parts = word(text, lang)
const glyphs = grapheme(text, lang)
```

Mindkét függvény az eredeti szöveget és egy opcionális nyelv-etikettét fogadja, és iterálható szegmensezési eredményt ad vissza. Minden szegmens `segment` mezője az eredeti szöveg egy szakasza, az `index` pedig a kezdőpozíció. A zárópozíciót az `index + segment.length` kifejezéssel kapjuk meg, amely közvetlenül átadható a szövegcsomópont `Range` objektumának. Szavas szegmensezésnél az `isWordLike` mező olvasásával megállapítható, hogy a szegmens szó-e.

Az üres szöveg nulla szegmenst eredményez. Ha a nyelv-etikett üres vagy érvénytelen, a futtatási környezet nyelvi alapértéke használatba. Ha a környezet nem tartalmaz `Intl.Segmenter` objektumot, a függvény `undefined`-et ad vissza, és a felhívó oldalon áll a döntés a tartalék működésről. Például a betűnagyság-illesztés kódpont-alapon tör, a szavas animáció pedig szóközök mentén szegmensez, hogy elkerülje az összevonva írt szövegek szétszedését.

Minden granularitásnál csak a legutóbb használt nyelv szegmensezőjét újrahasznosítja. A nyelv váltása nem módosítja a már visszaadott eredményeket. A komponens nem tárolja az eredeti szöveget, ezért nincs szükség takarításra.
