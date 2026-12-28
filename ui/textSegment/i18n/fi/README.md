# Tekstin jakaminen sanoiksi ja grafeemiksi

Tyypittely ja merkki kerrallaan -animaatiot käyttävät samaa segmentointisääntöä, joka säilyttää alkuperäisen tekstin välilyönnit, välimerkit ja sijainnit. Liittos sanat sopivat parhaiten sanajakoon, ja yhdistetyt transkriptaatiomerkit sekä emojit sopivat grafeemajakoon.

```js
import { word, grapheme } from '../textSegment/_.js'

const parts = word(text, lang)
const glyphs = grapheme(text, lang)
```

Molemmat funktiot ottavat vastaan alkuperäisen tekstin ja valinnaisen kielen tunnisteen ja palauttavat iteroitavan segmentointituloksen. Jokaisessa segmentissä `segment` on alkuperäisen tekstin osuus ja `index` aloitusasema. Loppuasema saadaan lausekkeella `index + segment.length`, jonka voi syöttää suoraan tekstimuotojen `Range`-olioon. Sanajakon yhteydessä voi lukea `isWordLike`-ominaisuuden määrittämään, onko kyseessä sana.

Tyhjä merkkijono tuottaa nolla segmenttiä. Kun kielentunniste on tyhjä tai virheellinen, käytetään ajotoimintoympäristön oletuskielet. Jos ympäristössä ei ole `Intl.Segmenter`-olioita, palautetaan `undefined`, ja kutsuja määrittää varavalinnon. Esimerkiksi fonttikoon mukautus katkaisee rivit merkkikoodeilla, ja sanajoko animaatiot segmentoi tekstiä välilyöntejä pitkin, jotta liittos sanat eivät katkea.

Jokainen hienosarvuus käyttää vain viimeisimmän kielen segmentoijaa. Kielesvaihto ei muuta jo palautettuja tuloksia. Komponentti ei tallenna alkuperäistä tekstiä, joten siivous on turha.
