# Splitte tekst etter ord og grafemer

Typografi og tegn-for-tegn-animasjon bruker felles segmenteringsregler og bevarer hvitrom, tegn og posisjoner i originalteksten. Sammenskrevet tekst passer til visning etter ord, mens sammensatte fonetiske symboler og emoji-er passer til visning etter grafemer.

```js
import { word, grapheme } from '../textSegment/_.js'

const parts = word(text, lang)
const glyphs = grapheme(text, lang)
```

Begge funksjonene mottar originaltekst og et valgfritt språktagg, og returnerer et iterbart segmenteringsresultat. Hver segments `segment` er et utdrag av originalteksten, og `index` er startposisjon. Bruk `index + segment.length` for å finne sluttposisjon, som kan sendes direkte til en tekstnods `Range`. Ved ordvis segmentering kan man også lese `isWordLike` for å vurdere om segmentet er et ord.

En tom streng gir null segmenter. Når språktaggen er tom eller ugyldig, brukes kjøremiljøets standardspråk. Når miljøet mangler `Intl.Segmenter`, returneres `undefined`, og kalleren bestemmer tilbakefallsoppfølgingen. For eksempel bruker skriftstørrelsistilpasning kodepunkter for linjeskift, og ordvis animasjon deler på hvitrom for å unngå å splitte sammenskrevet tekst.

Hver granulærhet gjenbruker bare segmenteren for det seneste språket. Bytter språk endrer ikke allerede returnerte resultater. Komponenten lagrer ikke originaltekst og krever ingen rydding.
