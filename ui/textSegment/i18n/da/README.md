# Opdeling af tekst i ord og grafemer

Typografiering og animation pr. bogstav f deles fælles opdelingsregler, der bevarer mellemrum, tegnsætning og positioner i teksten. Sammensatte ord egner sig til visning pr. ord, mens kombinerede diakritiske tegn og emoji egner sig til visning pr. grafem.

```js
import { word, grapheme } from '../textSegment/_.js'

const parts = word(text, lang)
const glyphs = grapheme(text, lang)
```

Begge funktioner tager teksten og et valgfrit sprogtag og returnerer et itererbart opdelingsresultat. Hver segments `segment` er det tilhørende tekststykke, og `index` er startpositionen. Brug `index + segment.length` for at beregne slutpositionen, som kan overgives direkte til en tekstnodes `Range`. Ved ord-baseret opdeling kan du også læse `isWordLike` for at vurdere, om stykket er et ord.

En tom streng giver nul segmenter. Er sprogtaget tomt eller ugyldigt, anvendes miljøets standardsprog. Mangler miljøet `Intl.Segmenter`, returneres `undefined`, og det er opkaldenden, der bestemmer fallback-adfærden. Eksempelvis opdeles linjebrud ved fontstørrelsespasning pr. kodeskridt, mens ord-baseret animation opdeles efter hvidt rum for at undgå at opdele sammensatte ord.

For hvert opdelingsniveau genbruges kun den seneste sprogsegmentering. Skift af sprog påvirker ikke allerede returnerede resultater. Komponenten gemmer ikke teksten, så oprydning er ikke nødvendig.
