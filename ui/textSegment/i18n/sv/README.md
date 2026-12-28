# Segmentera text per ord och grafem

Typografi och karaktär-för-karaktär-animationer delar segmenteringsregler och bevarar blanksteg, interpunktion och positioner i originaltexten. Sammanskrivna ord är bäst att visa per ord, medan sammanställda diakritiska tecken och emoji är bäst att visa per grafem.

```js
import { word, grapheme } from '../textSegment/_.js'

const parts = word(text, lang)
const glyphs = grapheme(text, lang)
```

Båda funktionerna tar emot originaltexten och en valfri språketikett och returnerar ett itererbart segmenteringsresultat. Varje segments `segment` är ett urval av originaltexten, och `index` är startpositionen. Använd `index + segment.length` för att få slutpositionen, som kan skickas direkt till en textnods `Range`. Vid segmentering per ord kan man även läsa `isWordLike` för att avgöra om det är ett ord.

Tom sträng ger noll segment. När språketiketten är tom eller ogiltig används körmiljöns standardspråk. Om miljö saknar `Intl.Segmenter` returneras `undefined`, och det är upp till anropande sida att bestämma reservbeteendet. Till exempel använder teckenstorleksanpassning radbrott vid kodpunkter, och ord-för-ord-animation delar på blanksteg för att undvika att bryta sammanskrivna ord.

Varje segmenteringsnivå återanvänder endast den senast använda språketikettens segmenterare. Att byta språk påverkar inte redan returnerade resultat. Komponenten sparar inte originaltexten, så ingen rensning krävs.
