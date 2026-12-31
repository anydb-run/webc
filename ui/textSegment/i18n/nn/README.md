# Del tekst i ord og grafem

Tekstsetting og teikn-for-teikn-animasjon deler dei same segmenteringsreglane og bevarar kvithet, skiljetikn og posisjonar i opphavsteksten. Samansette ord egnar seg til vising per ord, medan kombinerte fonetiske symbol og emoji egnar seg til vising per grafem.

```js
import { word, grapheme } from '../textSegment/_.js'

const parts = word(text, lang)
const glyphs = grapheme(text, lang)
```

Båe funksjonane tek imot opphavstekst og eit valfritt språkmerke, og gjev att eit itererbart segmenteringsresultat. For kvart segment er `segment` eit utsnitt av opphavsteksten, og `index` er startposisjonen. Med `index + segment.length` finn ein sluttposisjonen, som kan brukast direkte i `Range` for ein tekstknude. Ved segmentering per ord kan ein òg lese `isWordLike` for å bestemme om det er eit ord.

Ei tom streng gjev null segment. Når språkmerket er tomt eller ugyldig, vert føresette språken i køyremiljøet brukt. Når miljøet manglar `Intl.Segmenter`, vert `undefined` gjeve att, og kallarparten bestemmer fallback-atferda. Til dømes bryt skriftstorleikspassing linje per kodepunkt, og ordvis animasjon deler per kvithet, slik at samansette ord ikkje blir kløyvde.

For kvart kornstorleik vert berre ordsegmentararen for det nyaste språket gjenbrukt. Bytjing av språk endrar ikkje allereie returnerte resultat. Komponanten lagrar ikkje opphavsteksten, så det krevst inga rydding.
