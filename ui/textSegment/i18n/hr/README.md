# Podjela teksta riječima i grafemima

Tipografija i animacija po znaku dijele ista pravila segmentiranja i zadržavaju razmake, interpunkcijske znakove i položaje iz izvornog teksta. Povezani tekstovi prikladni su za prikaz po riječima, a kombinacijski dijakritički znakovi i emojiji za prikaz po grafemima.

```js
import { word, grapheme } from '../textSegment/_.js'

const parts = word(text, lang)
const glyphs = grapheme(text, lang)
```

Obje funkcije primaju izvorni tekst i opcionalnu jezičnu oznaku te vraćaju iterabilan rezultat segmentiranja. Kod svakog segmenta, `segment` je odlomak izvornog teksta, a `index` početni položaj. `index + segment.length` daje završni položaj, koji se može izravno proslijediti `Range` čvoru teksta. Kod podjele po riječima, `isWordLike` omogućuje provjeru radi li se o riječi.

Prazna niska rezultira s nula segmenata. Ako je jezična oznaka prazna ili nevažeća, koristi se zadani jezik okruženja izvršavanja. Ako okruženje nema `Intl.Segmenter`, vraća se `undefined`, a pozivnik određuje zamjensko ponašanje. Primjerice, prilagodba veličine pisma prelama po kodnim točkama, a animacija po riječima cijepa po praznim znakovima i izbjegava razdvajanje povezanih tekstova.

Svaka zrnatost ponovno koristi segmenter samo za najnoviji jezik. Prebacivanje jezika ne mijenja već vraćene rezultate. Komponenta ne pohranjuje izvorni tekst, pa nije potrebno čišćenje.
