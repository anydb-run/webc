# Tekst in woorden en grafemen segmenteren

Typografie en letter-voor-letter-animatie delen dezelfde segmentatieregels, waarbij de witruimte, leestekens en posities uit de brontekst behouden blijven. Doorlopende tekst is het beste per woord weer te geven; samengestelde klanktekens en emoji's zijn het beste per grafeme weer te geven.

```js
import { word, grapheme } from '../textSegment/_.js'

const parts = word(text, lang)
const glyphs = grapheme(text, lang)
```

Beide functies accepteren de brontekst en een optioneel taalcriterium en retourneren een iterable reeks segmenten. Per segment is `segment` een fragment van de brontekst en `index` de startpositie. De eindpositie wordt berekend met `index + segment.length` en kan rechtstreeks aan de `Range` van een tekstnode worden doorgegeven. Bij segmentatie per woord kan ook `isWordLike` worden gelezen om te bepalen of het om een woord gaat.

Een lege string levert nul segmenten op. Als het taalcriterium leeg of ongeldig is, wordt de standaardtaal van de uitvoeringsomgeving gebruikt. Als de omgeving `Intl.Segmenter` niet heeft, wordt `undefined` geretourneerd en beslist de aanroeper over de fallback-gedraging. Bijvoorbeeld: bij lettergrootte-aanpassing worden regels afgebroken op codepunten, en bij per-woord-animatie wordt op witruimte gesplitst om te voorkomen dat doorlopende woorden worden gescheurd.

Per granulariteit wordt alleen de meest recente segmenteerder voor de betreffende taal hergebruikt. Een taalwisseling verandert geen reeds geretourneerde resultaten. De component slaat de brontekst niet op, dus opruiming is niet nodig.
