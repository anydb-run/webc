# Tekstsegmentasie per woord en grafem

Opskakeling en karakter-vir-karakter-animasie deel die segmentasiereëls en behou spasie, interpunksie en posisie in die bronneks. Saamgeskrywe teks is geskik om per woord te vertoon; kombineerde fonetiese tekens en emojies is geskik om per grafem te vertoon.

```js
import { word, grapheme } from '../textSegment/_.js'

const parts = word(text, lang)
const glyphs = grapheme(text, lang)
```

Beide funksies aanvaar die bronneks en 'n opsionele taalletiket en lewer 'n itererbare segmentasieresultaat terug. Vir elke segment is `segment` die bronneks-fragment en `index` die beginposisie. Gebruik `index + segment.length` om die eindposisie te verkry; dit kan direk aan die `Range` van 'n teksnode oorgedra word. By segmentasie per woord kan `isWordLike` ook gespoor word om te bepaal of 'n segment 'n woord is.

'n Leë string lewer nul segmente. As die taalletiket leeg of ongeldig is, word die omgewing se verstekte taal gebruik. As die omgewing `Intl.Segmenter` ontbeer, word `undefined` terugekeer en die aanroeper bepaal die terugsvalgedrag. Byvoorbeeld: lettergrootte-aanpassing breek reëls by kodepunte, en woord-vir-woord-animasie skeur per witruimte sodat saamgeskrywe teks nie onnodig ontmantel word nie.

Elke korrelgrootte hergebruik slegs die nuutste taal se segmenter. Om van taal te skakel, verander die reeds terugekere resultate nie. Die komponent stoor nie die bronneks nie, dus is geen opruiming nodig nie.
