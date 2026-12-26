# Testua hitz eta grafema arabera zatitzea

Maketazioak eta letra-animazioak zatiketa-arauak partekatzen dituzte, jatorri-testuko zuriuneak, puntuazioa eta kokapena mantenduz. Testu jarraituak hitz arabera erakusteko egokiak dira, eta konbinatutako ikur fonetikoak eta emotikoak grafema arabera.

```js
import { word, grapheme } from '../textSegment/_.js'

const parts = word(text, lang)
const glyphs = grapheme(text, lang)
```

Bi funtzioek jatorri-testua eta aukerako hizkuntza-etiketa jasotzen dituzte, eta zatiketa-emaitza iteragarria itzultzen dute. Segmentu bakoitzean, `segment` jatorri-testuaren zati bat da, eta `index` hasierako kokapena. `index + segment.length` erabiliz lortzen da amaierako kokapena, testu-nodoko `Range`-ri zuzenean pasatzeko. Hitz arabera zatitzean, `isWordLike` ere irakur daiteke hitz bat den zehazteko.

Kate hutsak zero segmentu sortzen ditu. Hizkuntza-etiketa hutsa edo baliogabea denean, exekuzio-ingurunearen lehen hizkuntza erabiltzen da. Inguruneak `Intl.Segmenter` ez badu, `undefined` itzultzen da, eta deitzaileak erabakitzen du jokabide ordezkoa. Adibidez, tamaina-egokitzapenak lerroak kode-puntu arabera apaltzen ditu, eta hitz bidezko animazioak zuriuneen arabera zatitzen du, testu jarraituak ez hasteko.

Zehaztasun-maila bakoitzak azken hizkuntzako segmentatzailea berriz erabiltzen du. Hizkuntza aldatzeak ez du itzuli diren emaitzak aldatzen. Osagaiak ez du jatorri-testua gordetzen, ez da garbiketarik behar.
